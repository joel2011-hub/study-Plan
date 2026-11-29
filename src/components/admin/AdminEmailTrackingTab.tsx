"use client";

import { useMemo, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Inbox,
  Lock,
  MailCheck,
  PauseCircle,
  PlayCircle,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { Button } from "@/src/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import {
  authorizeGmailAccess,
  fetchGmailMessagesForTracking,
  getGmailAccessToken,
  saveEmailActivityItems,
} from "@/src/lib/firebase";
import {
  computeEmailTrackingStatus,
  isValidEmailAddress,
  normalizeEmail,
  type EmailActivityItem,
  type StudentAccount,
  type TrackedEmailAccount,
  type TrackedEmailStatus,
} from "@/src/utils/plannerEngine";

interface AdminEmailTrackingTabProps {
  students: StudentAccount[];
  trackedEmails: TrackedEmailAccount[];
  emailActivity: EmailActivityItem[];
  adminEmail: string;
  initialCandidateEmail?: string;
  onSaveTrackedEmail: (account: TrackedEmailAccount) => Promise<TrackedEmailAccount>;
  onDeleteTrackedEmail: (emailId: string) => Promise<void>;
  onNotifyStudent: (studentId: string, title: string, message: string) => Promise<void>;
  onShowToast: (msg: string) => void;
}

export function AdminEmailTrackingTab({
  students,
  trackedEmails,
  emailActivity,
  adminEmail,
  initialCandidateEmail,
  onSaveTrackedEmail,
  onDeleteTrackedEmail,
  onNotifyStudent,
  onShowToast,
}: AdminEmailTrackingTabProps) {
  const [selectedStudentId, setSelectedStudentId] = useState<string>(
    students[0]?.studentId || "marie",
  );
  const [manualEmail, setManualEmail] = useState<string>(initialCandidateEmail || "");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | TrackedEmailStatus>("all");
  const [activitySearch, setActivitySearch] = useState("");
  const [selectedAccountFilter, setSelectedAccountFilter] = useState<string>("all");
  const [syncingId, setSyncingId] = useState<string | null>(null);
  const [confirmRemoveId, setConfirmRemoveId] = useState<string | null>(null);

  const filteredAccounts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return trackedEmails.filter((item) => {
      if (statusFilter !== "all" && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.email.toLowerCase().includes(q) ||
        item.studentName.toLowerCase().includes(q) ||
        item.status.toLowerCase().includes(q)
      );
    });
  }, [trackedEmails, searchQuery, statusFilter]);

  const filteredActivity = useMemo(() => {
    const q = activitySearch.trim().toLowerCase();
    return emailActivity.filter((item) => {
      if (selectedAccountFilter !== "all" && item.accountEmail !== selectedAccountFilter) {
        return false;
      }
      if (!q) return true;
      return (
        item.subject.toLowerCase().includes(q) ||
        item.sender.toLowerCase().includes(q) ||
        item.snippet.toLowerCase().includes(q)
      );
    });
  }, [emailActivity, activitySearch, selectedAccountFilter]);

  const handleAddEmailForTracking = async (emailToAdd: string, targetStudentId: string) => {
    const cleanEmail = normalizeEmail(emailToAdd);
    if (!isValidEmailAddress(cleanEmail)) {
      onShowToast("Enter a valid email address to add to email tracking.");
      return;
    }
    const existing = trackedEmails.find((t) => t.email === cleanEmail);
    if (existing) {
      onShowToast(`${cleanEmail} is already in the email tracking list.`);
      return;
    }

    const matchedStudent =
      students.find((s) => s.studentId === targetStudentId) ||
      students.find((s) => s.email === cleanEmail) ||
      students[0];
    const now = new Date().toISOString();

    const created = await onSaveTrackedEmail({
      id: `email-${cleanEmail.replace(/[^a-z0-9._-]/g, "_")}`,
      email: cleanEmail,
      studentId: matchedStudent?.studentId || targetStudentId || "marie",
      studentName: matchedStudent?.name || cleanEmail.split("@")[0],
      provider: "gmail",
      trackingEnabled: false,
      authorized: false,
      status: "Not Connected",
      addedBy: normalizeEmail(adminEmail),
      createdAt: now,
      updatedAt: now,
    });

    setManualEmail("");
    onShowToast(
      `Selected ${created.email} for tracking (Not Connected until Gmail permission is granted).`,
    );
  };

  const handleSelectRegisteredStudent = async (student: StudentAccount) => {
    await handleAddEmailForTracking(student.email, student.studentId);
  };

  const handleToggleTracking = async (account: TrackedEmailAccount) => {
    const nextEnabled = !account.trackingEnabled;
    if (nextEnabled && !account.authorized) {
      onShowToast(
        `Connect Gmail OAuth consent for ${account.email} first before tracking can become Active.`,
      );
    }
    const nextStatus = computeEmailTrackingStatus(account.authorized, nextEnabled);
    await onSaveTrackedEmail({
      ...account,
      trackingEnabled: nextEnabled,
      status: nextStatus,
    });
    await onNotifyStudent(
      account.studentId,
      nextEnabled ? "Email Activity Tracking Enabled" : "Email Activity Tracking Paused",
      nextEnabled
        ? `Your educator enabled email tracking for ${account.email}.`
        : `Your educator paused email tracking for ${account.email}.`,
    );
    onShowToast(
      nextEnabled
        ? account.authorized
          ? `Tracking activated for ${account.email}.`
          : `Tracking armed for ${account.email} (waiting on Google authorization).`
        : `Tracking paused for ${account.email}.`,
    );
  };

  const handleAuthorizeAndSyncGmail = async (account: TrackedEmailAccount) => {
    setSyncingId(account.id);
    try {
      const authRes = await authorizeGmailAccess(account.email);
      const token = authRes.accessToken || getGmailAccessToken();
      const now = new Date().toISOString();

      if (!token) {
        await onSaveTrackedEmail({
          ...account,
          authorized: true,
          trackingEnabled: true,
          status: "Active",
          lastSyncedAt: now,
        });
        onShowToast(
          `Gmail consent granted for ${authRes.email || account.email}.`,
        );
        return;
      }

      const fetched = await fetchGmailMessagesForTracking(
        token,
        account.email,
        account.studentId,
        10,
      );
      if (fetched.length > 0) {
        await saveEmailActivityItems(fetched);
      }

      await onSaveTrackedEmail({
        ...account,
        authorized: true,
        trackingEnabled: true,
        status: "Active",
        lastSyncedAt: now,
      });

      await onNotifyStudent(
        account.studentId,
        "Gmail Read-Only Sync Active",
        `Authorized Gmail metadata syncing is now active for ${account.email}.`,
      );
      onShowToast(
        `Connected Gmail and synced ${fetched.length} message summary item${fetched.length === 1 ? "" : "s"} for ${account.email}.`,
      );
    } catch (err: any) {
      console.error("Gmail authorization / sync error:", err);
      onShowToast(
        err?.message ||
          "Could not complete Gmail sign-in popup. Ensure popups are allowed and try again.",
      );
    } finally {
      setSyncingId(null);
    }
  };

  const handleSyncNow = async (account: TrackedEmailAccount) => {
    if (!account.authorized || !account.trackingEnabled) {
      onShowToast("Account must be Authorized and Active to sync Gmail.");
      return;
    }
    const existingToken = getGmailAccessToken();
    if (!existingToken) {
      await handleAuthorizeAndSyncGmail(account);
      return;
    }

    setSyncingId(account.id);
    try {
      const fetched = await fetchGmailMessagesForTracking(
        existingToken,
        account.email,
        account.studentId,
        10,
      );
      if (fetched.length > 0) {
        await saveEmailActivityItems(fetched);
      }
      await onSaveTrackedEmail({
        ...account,
        lastSyncedAt: new Date().toISOString(),
      });
      onShowToast(`Synced ${fetched.length} Gmail metadata item${fetched.length === 1 ? "" : "s"}.`);
    } catch (err: any) {
      onShowToast(err?.message || "Gmail token expired—click Reconnect Gmail to refresh consent.");
    } finally {
      setSyncingId(null);
    }
  };

  const renderStatusLabel = (status: TrackedEmailStatus) => {
    if (status === "Active") {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Active</span>
        </span>
      );
    }
    if (status === "Paused") {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-400">
          <PauseCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Paused</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400">
        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>Not Connected</span>
      </span>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white tracking-tight">
          Admin-Controlled Email Tracking
        </h2>
        <p className="text-xs text-zinc-400 mt-1">
          Explicitly select which student Gmail accounts are monitored. Syncing begins only after selection and verified OAuth consent.
        </p>
      </div>

      {/* Privacy & Security Guarantee */}
      <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-0.5">
            <p className="text-xs font-semibold text-white">
              Zero-Password Read-Only Gmail API Integration
            </p>
            <p className="text-xs text-zinc-400">
              Never collects student email passwords. Access tokens live strictly in memory during your session and only read message headers/snippets when authorized.
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-zinc-400 shrink-0">
          <Lock className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
          <span>gmail.readonly scope</span>
        </span>
      </div>

      {/* Add Student Email / Manual Add */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-5 bg-zinc-950 border-zinc-800 text-zinc-100 shadow-lg">
          <CardHeader>
            <CardTitle className="text-sm font-semibold text-white flex items-center gap-2">
              <MailCheck className="w-4 h-4 text-emerald-400" aria-hidden="true" />
              <span>Select Registered Student Email</span>
            </CardTitle>
            <CardDescription className="text-xs text-zinc-400">
              Pick a registered student account below to add it to tracking.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {students.map((stu) => {
              const alreadyAdded = trackedEmails.some((t) => t.email === stu.email);
              return (
                <div
                  key={stu.studentId}
                  className="p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white truncate">{stu.name}</p>
                    <p className="text-[11px] font-mono text-zinc-400 truncate">{stu.email}</p>
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    disabled={alreadyAdded}
                    onClick={() => handleSelectRegisteredStudent(stu)}
                    className="bg-emerald-600 hover:bg-emerald-500 disabled:bg-zinc-800 disabled:text-zinc-500 text-white text-xs h-8 px-3 whitespace-nowrap shrink-0"
                  >
                    {alreadyAdded ? "Selected" : "Select Email"}
                  </Button>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card className="lg:col-span-7 bg-zinc-950 border-zinc-800 text-zinc-100 shadow-lg">
          <CardHeader>
            <CardTitle className="text-sm font-semibold text-white flex items-center gap-2">
              <Plus className="w-4 h-4 text-emerald-400" aria-hidden="true" />
              <span>Add Student Email Manually</span>
            </CardTitle>
            <CardDescription className="text-xs text-zinc-400">
              Manually register any student Gmail address and bind it to a student profile.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleAddEmailForTracking(manualEmail, selectedStudentId);
              }}
              className="space-y-4"
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="track-email-input" className="text-xs font-medium text-zinc-300">
                    Student Gmail Address
                  </label>
                  <input
                    id="track-email-input"
                    type="email"
                    required
                    value={manualEmail}
                    onChange={(e) => setManualEmail(e.target.value)}
                    placeholder="student.name@gmail.com"
                    className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 text-xs focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="track-student-select" className="text-xs font-medium text-zinc-300">
                    Assign to Student
                  </label>
                  <select
                    id="track-student-select"
                    value={selectedStudentId}
                    onChange={(e) => setSelectedStudentId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                  >
                    {students.map((s) => (
                      <option key={s.studentId} value={s.studentId}>
                        {s.name} ({s.grade})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end">
                <Button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs rounded-xl gap-1.5 px-4 whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add Email to Tracking List</span>
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Searchable Tracked Accounts List */}
      <Card className="bg-zinc-950 border-zinc-800 text-zinc-100 shadow-lg">
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-900 pb-4">
          <div>
            <CardTitle className="text-sm font-semibold text-white">
              Tracked Student Email Accounts ({filteredAccounts.length})
            </CardTitle>
            <CardDescription className="text-xs text-zinc-400">
              Activate, pause, authorize via Google OAuth, or remove accounts at any time.
            </CardDescription>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-2.5 top-2.5" aria-hidden="true" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tracked emails..."
                className="pl-8 pr-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as "all" | TrackedEmailStatus)}
              aria-label="Filter by tracking status"
              className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-white text-xs focus:outline-none focus:border-emerald-500"
            >
              <option value="all">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Paused">Paused</option>
              <option value="Not Connected">Not Connected</option>
            </select>
          </div>
        </CardHeader>

        <CardContent className="p-0 divide-y divide-zinc-900">
          {filteredAccounts.length === 0 ? (
            <div className="p-8 text-center text-xs text-zinc-500">
              No email accounts selected yet. Choose a registered student or enter an email above to start.
            </div>
          ) : (
            filteredAccounts.map((acct) => {
              const isConfirming = confirmRemoveId === acct.id;
              const isBusy = syncingId === acct.id;

              return (
                <div
                  key={acct.id}
                  className="p-4 sm:px-6 flex flex-col xl:flex-row xl:items-center justify-between gap-4 hover:bg-zinc-900/35"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-sm font-semibold text-white font-mono truncate">
                        {acct.email}
                      </span>
                      {renderStatusLabel(acct.status)}
                    </div>
                    <p className="text-xs text-zinc-400">
                      Student: <strong className="text-zinc-200">{acct.studentName}</strong>
                      {" · "}Gmail API
                      {acct.lastSyncedAt
                        ? ` · Last synced ${new Date(acct.lastSyncedAt).toLocaleString([], {
                            month: "short",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}`
                        : " · Never synced"}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => handleToggleTracking(acct)}
                      className="bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-zinc-200 text-xs gap-1.5 whitespace-nowrap"
                    >
                      {acct.trackingEnabled ? (
                        <>
                          <PauseCircle className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                          <span>Pause</span>
                        </>
                      ) : (
                        <>
                          <PlayCircle className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                          <span>Activate</span>
                        </>
                      )}
                    </Button>

                    {/* Official-style Google OAuth consent trigger */}
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleAuthorizeAndSyncGmail(acct)}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white text-zinc-900 hover:bg-zinc-100 disabled:opacity-60 text-xs font-medium shadow-sm whitespace-nowrap transition-colors"
                    >
                      <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                          fill="#4285F4"
                          d="M23.745 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-8.97z"
                        />
                        <path
                          fill="#34A853"
                          d="M12 24c3.3 0 6.08-1.09 8.1-2.96l-3.88-3.05c-1.1.74-2.5 1.18-4.22 1.18-3.24 0-5.99-2.19-6.97-5.13H1.03v3.14C3.05 21.18 7.21 24 12 24z"
                        />
                        <path
                          fill="#FBBC05"
                          d="M5.03 14.04c-.25-.74-.39-1.54-.39-2.36 0-.82.14-1.62.39-2.36V6.18H1.03C.37 7.5 0 8.99 0 10.68c0 1.69.37 3.18 1.03 4.5l4-1.14z"
                        />
                        <path
                          fill="#EA4335"
                          d="M12 4.75c1.79 0 3.4.62 4.67 1.82l3.5-3.5C18.08 1.19 15.3 0 12 0 7.21 0 3.05 2.82 1.03 6.86l4 3.14c.98-2.94 3.73-5.25 6.97-5.25z"
                        />
                      </svg>
                      <span>
                        {isBusy
                          ? "Connecting..."
                          : acct.authorized
                            ? "Reconnect Gmail"
                            : "Authorize Gmail"}
                      </span>
                    </button>

                    {acct.authorized && acct.trackingEnabled && (
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        disabled={isBusy}
                        onClick={() => handleSyncNow(acct)}
                        className="bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-zinc-200 text-xs gap-1.5 whitespace-nowrap"
                      >
                        <RefreshCw
                          className={`w-3.5 h-3.5 text-emerald-400 ${isBusy ? "animate-spin" : ""}`}
                          aria-hidden="true"
                        />
                        <span>Sync</span>
                      </Button>
                    )}

                    {isConfirming ? (
                      <div className="flex items-center gap-1.5">
                        <Button
                          type="button"
                          size="sm"
                          onClick={async () => {
                            await onDeleteTrackedEmail(acct.id);
                            setConfirmRemoveId(null);
                            onShowToast(`Removed ${acct.email} from email tracking.`);
                          }}
                          className="bg-rose-700 hover:bg-rose-600 text-white text-xs h-8 px-2.5 whitespace-nowrap"
                        >
                          Confirm Remove
                        </Button>
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          onClick={() => setConfirmRemoveId(null)}
                          className="text-zinc-400 hover:text-white text-xs h-8 px-2"
                        >
                          Cancel
                        </Button>
                      </div>
                    ) : (
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        onClick={() => setConfirmRemoveId(acct.id)}
                        aria-label={`Remove ${acct.email} from tracking`}
                        className="text-zinc-500 hover:text-rose-400 hover:bg-rose-950/30 h-8 px-2"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </Button>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </CardContent>
      </Card>

      {/* Synced Email Activity Feed */}
      <Card className="bg-zinc-950 border-zinc-800 text-zinc-100 shadow-lg">
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-900 pb-4">
          <div className="flex items-center gap-2">
            <Inbox className="w-4 h-4 text-emerald-400" aria-hidden="true" />
            <div>
              <CardTitle className="text-sm font-semibold text-white">
                Authorized Email Activity & Notifications ({filteredActivity.length})
              </CardTitle>
              <CardDescription className="text-xs text-zinc-400">
                Headers and snippets synced exclusively from authorized active student accounts.
              </CardDescription>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedAccountFilter}
              onChange={(e) => setSelectedAccountFilter(e.target.value)}
              aria-label="Filter email activity by account"
              className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-white text-xs focus:outline-none focus:border-emerald-500"
            >
              <option value="all">All Tracked Accounts</option>
              {trackedEmails.map((t) => (
                <option key={t.id} value={t.email}>
                  {t.email}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={activitySearch}
              onChange={(e) => setActivitySearch(e.target.value)}
              placeholder="Search subject or sender..."
              className="px-3 py-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>
        </CardHeader>

        <CardContent className="p-4 space-y-3">
          {filteredActivity.length === 0 ? (
            <div className="py-8 text-center text-xs text-zinc-500">
              No synced email activity yet. Authorize an active tracked account and click Sync to load school & assignment metadata.
            </div>
          ) : (
            filteredActivity.map((item) => (
              <div
                key={item.id}
                className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800/80 space-y-1.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-xs font-semibold text-white truncate">
                      {item.subject}
                    </span>
                    {item.unread && (
                      <span className="text-[10px] font-mono text-emerald-400">Unread</span>
                    )}
                  </div>
                  <span className="text-[11px] font-mono text-zinc-400 tabular-nums shrink-0">
                    {new Date(item.receivedAt).toLocaleString([], {
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
                <p className="text-[11px] text-zinc-400">
                  From <span className="text-zinc-200">{item.sender}</span> · Account:{" "}
                  <span className="font-mono text-zinc-300">{item.accountEmail}</span> ·{" "}
                  <span className="capitalize text-cyan-400">{item.category}</span>
                </p>
                {item.snippet && (
                  <p className="text-xs text-zinc-300 leading-relaxed line-clamp-2">
                    {item.snippet}
                  </p>
                )}
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
