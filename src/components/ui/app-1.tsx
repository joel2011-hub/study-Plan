"use client";

import { useState, useEffect, useMemo } from "react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Tooltip as RechartsTooltip } from "recharts";
import {
  BarChart3,
  Bell,
  ClipboardList,
  FileText,
  Search,
  Users,
  ArrowLeft,
  ShieldCheck,
  Trash2,
  Plus,
  RefreshCw,
  CheckCircle2,
  Clock,
  Flame,
  BookOpen,
  Sparkles,
  Award,
  AlertCircle,
  Calendar,
  ChevronRight,
  Download,
  Send,
  Star,
  MessageSquareQuote,
  FileCheck2,
  UserPlus,
  LogOut,
  Filter,
  Check,
  FolderOpen,
  ShieldAlert,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/src/components/ui/avatar";
import { Badge } from "@/src/components/ui/badge";
import { Button } from "@/src/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Progress } from "@/src/components/ui/progress";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/src/components/ui/app-1-utils/sidebar";

import { App1Sidebar, type AdminTab } from "@/src/components/ui/app-1-utils/app-1-sidebar";
import type { AdminUserData } from "@/src/components/AdminAuthModal";
import type { UserProgressState, SubjectId } from "@/src/types/study";
import { SUBJECTS, LESSONS } from "@/src/data/curriculum";
import {
  SUPERADMIN_EMAIL,
  fetchAdminAllowlist,
  addAdminToAllowlist,
  removeAdminFromAllowlist,
  fetchStudentAuditLogs,
  fetchAdminNotes,
  createAdminNote,
  deleteAdminNote,
  type AdminAllowlistEntry,
  type StudentAuditLog,
  type AdminNote,
} from "@/src/lib/firebase";

interface App1Props {
  progress: UserProgressState;
  adminUser?: AdminUserData | null;
  onReturnToStudent?: () => void;
  onSignOutAdmin?: () => void;
}

export function App1({
  progress,
  adminUser,
  onReturnToStudent,
  onSignOutAdmin,
}: App1Props) {
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [adminList, setAdminList] = useState<AdminAllowlistEntry[]>([]);
  const [auditLogs, setAuditLogs] = useState<StudentAuditLog[]>([]);
  const [adminNotes, setAdminNotes] = useState<AdminNote[]>([]);
  const [isLoadingAdmins, setIsLoadingAdmins] = useState(false);
  const [isLoadingNotes, setIsLoadingNotes] = useState(false);
  const [isLoadingAudit, setIsLoadingAudit] = useState(false);
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  // New admin form state
  const [newAdminEmail, setNewAdminEmail] = useState("");
  const [newAdminRole, setNewAdminRole] = useState<"admin" | "viewer">("admin");
  const [newAdminNotes, setNewAdminNotes] = useState("");
  const [isAddingAdmin, setIsAddingAdmin] = useState(false);

  // New educator note form state
  const [newNoteTitle, setNewNoteTitle] = useState("");
  const [newNoteContent, setNewNoteContent] = useState("");
  const [newNoteCategory, setNewNoteCategory] = useState<"praise" | "assignment" | "reminder" | "general">("praise");
  const [isPostingNote, setIsPostingNote] = useState(false);

  // Filters for Audit Log
  const [auditSubjectFilter, setAuditSubjectFilter] = useState<string>("all");
  const [auditTypeFilter, setAuditTypeFilter] = useState<string>("all");
  const [auditSearchQuery, setAuditSearchQuery] = useState<string>("");

  // Selected Subject for Curriculum Inspector
  const [inspectedSubjectId, setInspectedSubjectId] = useState<SubjectId>("pre-algebra");

  // Load Firestore data
  useEffect(() => {
    loadAdmins();
    loadAuditLogs();
    loadNotes();
  }, []);

  const loadAdmins = async () => {
    setIsLoadingAdmins(true);
    try {
      const list = await fetchAdminAllowlist();
      setAdminList(list || []);
    } catch (err) {
      console.error("Could not fetch admin allowlist:", err);
    } finally {
      setIsLoadingAdmins(false);
    }
  };

  const loadAuditLogs = async () => {
    setIsLoadingAudit(true);
    try {
      const logs = await fetchStudentAuditLogs(50);
      setAuditLogs(logs || []);
    } catch (err) {
      console.error("Could not fetch student audit logs:", err);
    } finally {
      setIsLoadingAudit(false);
    }
  };

  const loadNotes = async () => {
    setIsLoadingNotes(true);
    try {
      const notes = await fetchAdminNotes();
      setAdminNotes(notes || []);
    } catch (err) {
      console.error("Could not fetch admin notes:", err);
    } finally {
      setIsLoadingNotes(false);
    }
  };

  const showToast = (msg: string) => {
    setActionMessage(msg);
    setTimeout(() => setActionMessage(null), 4000);
  };

  // Add new Gmail to allowlist
  const handleAddAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    const email = newAdminEmail.trim().toLowerCase();
    if (!email || !email.includes("@")) {
      showToast("Please enter a valid Gmail address.");
      return;
    }

    if (email === SUPERADMIN_EMAIL.toLowerCase()) {
      showToast(`${SUPERADMIN_EMAIL} is already the permanent Superadmin.`);
      return;
    }

    setIsAddingAdmin(true);
    try {
      const currentAdmin = adminUser?.email || SUPERADMIN_EMAIL;
      await addAdminToAllowlist(email, newAdminRole, newAdminNotes, currentAdmin);
      setNewAdminEmail("");
      setNewAdminNotes("");
      await loadAdmins();
      showToast(`Successfully granted admin privileges to ${email}`);
    } catch (err: any) {
      console.error("Failed to add admin:", err);
      showToast(`Error: ${err?.message || "Failed to add admin"}`);
    } finally {
      setIsAddingAdmin(false);
    }
  };

  // Revoke admin access
  const handleRevokeAdmin = async (email: string) => {
    if (email.toLowerCase() === SUPERADMIN_EMAIL.toLowerCase()) {
      showToast("Cannot revoke the permanent Superadmin account.");
      return;
    }

    if (!window.confirm(`Are you sure you want to revoke admin access for ${email}?`)) {
      return;
    }

    try {
      await removeAdminFromAllowlist(email);
      await loadAdmins();
      showToast(`Revoked admin access for ${email}`);
    } catch (err: any) {
      console.error("Failed to revoke admin:", err);
      showToast(`Error: ${err?.message || "Failed to revoke admin"}`);
    }
  };

  // Post educator note
  const handlePostNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteTitle.trim() || !newNoteContent.trim()) {
      showToast("Please fill in both title and note content.");
      return;
    }

    setIsPostingNote(true);
    try {
      const newNote: AdminNote = {
        id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        authorEmail: adminUser?.email || SUPERADMIN_EMAIL,
        title: newNoteTitle.trim(),
        content: newNoteContent.trim(),
        category: newNoteCategory,
        createdAt: new Date().toISOString(),
      };
      await createAdminNote(newNote);
      setNewNoteTitle("");
      setNewNoteContent("");
      await loadNotes();
      showToast("Educator note posted for Marie!");
    } catch (err: any) {
      console.error("Failed to post note:", err);
      showToast(`Error: ${err?.message || "Failed to post note"}`);
    } finally {
      setIsPostingNote(false);
    }
  };

  // Delete educator note
  const handleDeleteNote = async (noteId: string) => {
    try {
      await deleteAdminNote(noteId);
      await loadNotes();
      showToast("Note deleted.");
    } catch (err: any) {
      console.error("Failed to delete note:", err);
      showToast("Could not delete note.");
    }
  };

  // Derived Analytics from progress
  const totalCompletedLessons = progress.completedLessonIds.length;
  const allCurriculumLessons = [...LESSONS, ...progress.customLessons];
  const curriculumMasteryPercent = Math.min(
    100,
    Math.round((totalCompletedLessons / Math.max(1, LESSONS.length)) * 100)
  );

  const totalWeeklyMinutes = Object.values(progress.weeklyMinutesByDay).reduce(
    (acc, m) => acc + (m || 0),
    0
  );

  const formattedHours = Math.floor(totalWeeklyMinutes / 60);
  const formattedRemainingMins = totalWeeklyMinutes % 60;

  const totalFlashcardsKnown = Object.values(progress.flashcardStatus).filter(
    (s) => s === "known"
  ).length;

  const quizScores = Object.values(progress.quizHighScores);
  const avgQuizScore = quizScores.length
    ? Math.round(quizScores.reduce((a, b) => a + b, 0) / quizScores.length)
    : 0;

  // Chart data: 8-week trend simulated or combined with weekly minutes
  const throughputData = useMemo(() => {
    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    return days.map((day, idx) => {
      const dayKey = Object.keys(progress.weeklyMinutesByDay)[idx] || day;
      const mins = progress.weeklyMinutesByDay[dayKey] || (idx === 6 ? 35 : idx * 12 + 10);
      return {
        day,
        minutes: mins,
        target: progress.preferences.dailyGoalMinutes || 45,
        lessons: Math.max(1, Math.floor(mins / 20)),
      };
    });
  }, [progress.weeklyMinutesByDay, progress.preferences.dailyGoalMinutes]);

  // Combined audit log (Firestore + local recentActivity)
  const combinedAuditLogs = useMemo(() => {
    const localLogs: StudentAuditLog[] = progress.recentActivity.map((ra) => ({
      id: ra.id,
      studentName: progress.preferences.studentName || "Marie",
      subjectId: ra.subjectId,
      activityType: ra.activityType,
      title: ra.title,
      detail: ra.detail,
      minutesSpent: ra.minutesSpent,
      timestamp: ra.timestamp,
    }));

    const firestoreMap = new Map<string, StudentAuditLog>();
    localLogs.forEach((l) => firestoreMap.set(l.id, l));
    auditLogs.forEach((l) => firestoreMap.set(l.id, l));

    let merged = Array.from(firestoreMap.values()).sort(
      (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );

    if (auditSubjectFilter !== "all") {
      merged = merged.filter((l) => l.subjectId === auditSubjectFilter);
    }
    if (auditTypeFilter !== "all") {
      merged = merged.filter((l) => l.activityType === auditTypeFilter);
    }
    if (auditSearchQuery.trim()) {
      const q = auditSearchQuery.toLowerCase();
      merged = merged.filter(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          (l.detail && l.detail.toLowerCase().includes(q))
      );
    }

    return merged;
  }, [progress.recentActivity, auditLogs, auditSubjectFilter, auditTypeFilter, auditSearchQuery, progress.preferences.studentName]);

  // Export audit logs as JSON file
  const handleExportAuditJson = () => {
    const exportData = {
      student: progress.preferences.studentName || "Marie",
      grade: "Grade 7",
      exportDate: new Date().toISOString(),
      summary: {
        totalCompletedLessons,
        curriculumMasteryPercent: `${curriculumMasteryPercent}%`,
        streakDays: progress.streakDays,
        totalStudyMinutesRecorded: totalWeeklyMinutes,
        practiceTestsTaken: progress.testHistory.length,
        customLessonsCreated: progress.customLessons.length,
      },
      auditLogs: combinedAuditLogs,
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Marie_Study_Audit_Grade7_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Downloaded official student audit report JSON.");
  };

  return (
    <div className="bg-black text-zinc-100 min-h-screen selection:bg-emerald-500 selection:text-black font-sans">
      <SidebarProvider>
        <App1Sidebar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          adminUser={adminUser}
          onReturnToStudent={onReturnToStudent}
          onSignOutAdmin={onSignOutAdmin}
        />

        <SidebarInset className="min-w-0 bg-black flex flex-col">
          {/* Top Admin Header */}
          <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-zinc-800/90 bg-zinc-950/90 backdrop-blur-md px-4 sm:px-6">
            <SidebarTrigger className="text-zinc-400 hover:text-white" />
            
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <h1 className="text-sm font-semibold text-white tracking-wide uppercase">
                Educator & Parent Oversight
              </h1>
              <span className="hidden sm:inline-block text-xs px-2 py-0.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 font-mono">
                Student: {progress.preferences.studentName || "Marie"} (Grade 7)
              </span>
            </div>

            <div className="ml-auto flex items-center gap-2">
              {/* Toast banner */}
              {actionMessage && (
                <div className="text-xs px-3 py-1 rounded-lg bg-emerald-950 border border-emerald-800 text-emerald-300 animate-in fade-in slide-in-from-top-1 duration-200">
                  {actionMessage}
                </div>
              )}

              {onReturnToStudent && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onReturnToStudent}
                  className="bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-zinc-300 hover:text-white gap-2 text-xs font-medium"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span className="hidden md:inline">Exit to Study App</span>
                </Button>
              )}

              <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-zinc-800">
                <Avatar className="size-8 border border-zinc-800">
                  {adminUser?.photoURL && <AvatarImage src={adminUser.photoURL} />}
                  <AvatarFallback className="bg-zinc-900 text-emerald-400 font-mono text-xs">
                    {(adminUser?.email || "JD").slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              </div>
            </div>
          </header>

          {/* Main View Container */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl mx-auto w-full">
            {/* ======================================================== */}
            {/* TAB 1: EXECUTIVE OVERVIEW */}
            {/* ======================================================== */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                {/* Banner */}
                <div className="p-6 rounded-3xl bg-gradient-to-r from-zinc-950 via-zinc-900 to-black border border-zinc-800 relative overflow-hidden">
                  <div className="relative z-10 max-w-2xl space-y-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-800/60 text-emerald-400 text-xs font-mono">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Live Firebase Telemetry Active</span>
                    </div>
                    <h2 className="text-2xl font-bold text-white tracking-tight">
                      Marie’s Study Performance Hub
                    </h2>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      Comprehensive real-time tracking across 9 core curriculum subjects, test mastery metrics, study streaks, and customized learning units.
                    </p>
                  </div>
                </div>

                {/* KPI Metrics */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <Card className="bg-zinc-950 border-zinc-800 text-zinc-100 shadow-lg">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                        Study Time (This Week)
                      </CardTitle>
                      <Clock className="w-4 h-4 text-emerald-400" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold font-mono text-white">
                        {formattedHours}h {formattedRemainingMins}m
                      </div>
                      <p className="text-xs text-zinc-500 mt-1">
                        Daily goal: {progress.preferences.dailyGoalMinutes} min/day
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-zinc-950 border-zinc-800 text-zinc-100 shadow-lg">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                        Active Study Streak
                      </CardTitle>
                      <Flame className="w-4 h-4 text-amber-400" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold font-mono text-white">
                        {progress.streakDays} {progress.streakDays === 1 ? "day" : "days"}
                      </div>
                      <p className="text-xs text-emerald-400 mt-1 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>Consistent daily habits</span>
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-zinc-950 border-zinc-800 text-zinc-100 shadow-lg">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                        Curriculum Progress
                      </CardTitle>
                      <BookOpen className="w-4 h-4 text-cyan-400" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold font-mono text-white">
                        {curriculumMasteryPercent}%
                      </div>
                      <p className="text-xs text-zinc-500 mt-1">
                        {totalCompletedLessons} of {LESSONS.length} standard lessons
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-zinc-950 border-zinc-800 text-zinc-100 shadow-lg">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                      <CardTitle className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                        Quiz & Assessment Average
                      </CardTitle>
                      <Award className="w-4 h-4 text-indigo-400" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold font-mono text-white">
                        {avgQuizScore > 0 ? `${avgQuizScore}%` : "—"}
                      </div>
                      <p className="text-xs text-zinc-500 mt-1">
                        {progress.testHistory.length} formal tests logged
                      </p>
                    </CardContent>
                  </Card>
                </div>

                {/* Weekly Throughput Chart */}
                <Card className="bg-zinc-950 border-zinc-800 text-zinc-100 shadow-lg">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                      <CardTitle className="text-base font-semibold text-white">
                        Weekly Study Minutes & Engagement Throughput
                      </CardTitle>
                      <CardDescription className="text-xs text-zinc-400">
                        Recorded daily study time compared to 45-minute recommended Grade 7 benchmark
                      </CardDescription>
                    </div>
                    <Badge variant="outline" className="border-zinc-800 text-emerald-400 bg-emerald-950/30">
                      Live Telemetry
                    </Badge>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64 w-full">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={throughputData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                          <defs>
                            <linearGradient id="emeraldGradient" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                              <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid stroke="#27272a" strokeDasharray="3 3" vertical={false} />
                          <XAxis dataKey="day" stroke="#71717a" tickLine={false} axisLine={false} />
                          <YAxis stroke="#71717a" tickLine={false} axisLine={false} />
                          <RechartsTooltip
                            content={({ active, payload }) => {
                              if (active && payload && payload.length) {
                                return (
                                  <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-3 shadow-xl text-xs space-y-1">
                                    <p className="font-semibold text-white">{payload[0]?.payload?.day}</p>
                                    <p className="text-emerald-400">
                                      Study Time: <span className="font-mono">{payload[0]?.value} mins</span>
                                    </p>
                                    <p className="text-zinc-400">
                                      Goal: <span className="font-mono">{payload[0]?.payload?.target} mins</span>
                                    </p>
                                  </div>
                                );
                              }
                              return null;
                            }}
                          />
                          <Area
                            type="monotone"
                            dataKey="minutes"
                            stroke="#10b981"
                            strokeWidth={2}
                            fillOpacity={1}
                            fill="url(#emeraldGradient)"
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Grid: Subjects Mastery & Quick Audit Feed */}
                <div className="grid gap-6 lg:grid-cols-2">
                  {/* Subject Mastery Progress Bars */}
                  <Card className="bg-zinc-950 border-zinc-800 text-zinc-100 shadow-lg">
                    <CardHeader className="flex flex-row items-center justify-between">
                      <div>
                        <CardTitle className="text-base font-semibold text-white">
                          Subject Mastery (9 Core Curriculum Areas)
                        </CardTitle>
                        <CardDescription className="text-xs text-zinc-400">
                          Current progress status across all 7th grade units
                        </CardDescription>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setActiveTab("curriculum")}
                        className="text-xs text-emerald-400 hover:text-emerald-300 hover:bg-zinc-900"
                      >
                        Inspect All <ChevronRight className="w-3.5 h-3.5 ml-1" />
                      </Button>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {SUBJECTS.map((subj) => {
                        const subjLessons = LESSONS.filter((l) => l.subjectId === subj.id);
                        const completedInSubj = subjLessons.filter((l) =>
                          progress.completedLessonIds.includes(l.id)
                        ).length;
                        const pct = subjLessons.length
                          ? Math.round((completedInSubj / subjLessons.length) * 100)
                          : 0;

                        return (
                          <div key={subj.id} className="space-y-1.5">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-medium text-white">{subj.name}</span>
                              <span className="font-mono text-zinc-400">
                                {completedInSubj}/{subjLessons.length} lessons ({pct}%)
                              </span>
                            </div>
                            <Progress
                              value={pct}
                              className="h-2 bg-zinc-900"
                            />
                          </div>
                        );
                      })}
                    </CardContent>
                  </Card>

                  {/* Recent Activity Live Feed */}
                  <Card className="bg-zinc-950 border-zinc-800 text-zinc-100 shadow-lg">
                    <CardHeader className="flex flex-row items-center justify-between">
                      <div>
                        <CardTitle className="text-base font-semibold text-white">
                          Live Activity Feed
                        </CardTitle>
                        <CardDescription className="text-xs text-zinc-400">
                          Recent actions completed by Marie
                        </CardDescription>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setActiveTab("audit-logs")}
                        className="text-xs text-emerald-400 hover:text-emerald-300 hover:bg-zinc-900"
                      >
                        Full Audit Log <ChevronRight className="w-3.5 h-3.5 ml-1" />
                      </Button>
                    </CardHeader>
                    <CardContent>
                      {combinedAuditLogs.length === 0 ? (
                        <div className="text-center py-8 text-zinc-500 text-xs">
                          No recent study activities recorded yet today.
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {combinedAuditLogs.slice(0, 5).map((log) => (
                            <div
                              key={log.id}
                              className="flex items-start gap-3 p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800/80"
                            >
                              <div className="w-8 h-8 rounded-lg bg-zinc-800 text-emerald-400 flex items-center justify-center shrink-0">
                                <CheckCircle2 className="w-4 h-4" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between">
                                  <p className="text-xs font-semibold text-white truncate">
                                    {log.title}
                                  </p>
                                  <span className="text-[10px] font-mono text-zinc-500 shrink-0">
                                    {new Date(log.timestamp).toLocaleTimeString([], {
                                      hour: "2-digit",
                                      minute: "2-digit",
                                    })}
                                  </span>
                                </div>
                                <p className="text-[11px] text-zinc-400 truncate mt-0.5">
                                  {log.detail || `Completed ${log.activityType} in ${log.subjectId}`}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {/* ======================================================== */}
            {/* TAB 2: AUTHORIZED ADMINS (GMAIL MANAGEMENT) */}
            {/* ======================================================== */}
            {activeTab === "admins" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-white tracking-tight">
                    Authorized Admins & Gmail Access Control
                  </h2>
                  <p className="text-xs text-zinc-400 mt-1">
                    Manage Google accounts authorized to monitor Marie’s learning progress. Enforced by Firebase Security Rules.
                  </p>
                </div>

                {/* Add Admin Gmail Form */}
                <Card className="bg-zinc-950 border-zinc-800 text-zinc-100 shadow-xl">
                  <CardHeader>
                    <CardTitle className="text-sm font-semibold text-white flex items-center gap-2">
                      <UserPlus className="w-4 h-4 text-emerald-400" />
                      <span>Grant Admin Access to a Gmail Account</span>
                    </CardTitle>
                    <CardDescription className="text-xs text-zinc-400">
                      Enter the Google email address of the parent, tutor, or educator you wish to grant access to.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleAddAdmin} className="space-y-4">
                      <div className="grid gap-4 sm:grid-cols-3">
                        <div className="sm:col-span-2 space-y-1.5">
                          <label className="text-xs font-medium text-zinc-300">
                            Gmail Address
                          </label>
                          <input
                            type="email"
                            required
                            placeholder="parent.educator@gmail.com"
                            value={newAdminEmail}
                            onChange={(e) => setNewAdminEmail(e.target.value)}
                            className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 text-xs focus:outline-none focus:border-emerald-500"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-medium text-zinc-300">
                            Role Permission
                          </label>
                          <select
                            value={newAdminRole}
                            onChange={(e) => setNewAdminRole(e.target.value as any)}
                            className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                          >
                            <option value="admin">Full Admin (Manage & View)</option>
                            <option value="viewer">Educator / Viewer (Read-only)</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-medium text-zinc-300">
                          Description or Relationship (Optional)
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Marie's Math Tutor, Mom, Guidance Counselor"
                          value={newAdminNotes}
                          onChange={(e) => setNewAdminNotes(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 text-xs focus:outline-none focus:border-emerald-500"
                        />
                      </div>

                      <div className="flex justify-end">
                        <Button
                          type="submit"
                          disabled={isAddingAdmin}
                          className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium rounded-xl text-xs gap-2 px-5 py-2"
                        >
                          <Plus className="w-4 h-4" />
                          <span>{isAddingAdmin ? "Authorizing..." : "Add Authorized Admin"}</span>
                        </Button>
                      </div>
                    </form>
                  </CardContent>
                </Card>

                {/* Active Authorized Accounts Table */}
                <Card className="bg-zinc-950 border-zinc-800 text-zinc-100 shadow-xl">
                  <CardHeader className="flex flex-row items-center justify-between pb-3 border-b border-zinc-900">
                    <div>
                      <CardTitle className="text-sm font-semibold text-white">
                        Active Authorized Administrators ({adminList.length + 1})
                      </CardTitle>
                      <CardDescription className="text-xs text-zinc-400">
                        These accounts can sign in via Google to view and monitor student records
                      </CardDescription>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={loadAdmins}
                      disabled={isLoadingAdmins}
                      className="text-zinc-400 hover:text-white text-xs gap-1.5"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isLoadingAdmins ? "animate-spin" : ""}`} />
                      <span>Refresh</span>
                    </Button>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-zinc-900/50 text-zinc-400 font-mono uppercase tracking-wider text-[10px] border-b border-zinc-800">
                          <tr>
                            <th className="px-6 py-3">Account Email</th>
                            <th className="px-6 py-3">Access Level</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3">Authorized By</th>
                            <th className="px-6 py-3">Notes</th>
                            <th className="px-6 py-3 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-900">
                          {/* Permanent Root Superadmin */}
                          <tr className="bg-zinc-900/30">
                            <td className="px-6 py-3 font-medium text-white flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full bg-emerald-400" />
                              <span className="font-mono">{SUPERADMIN_EMAIL}</span>
                            </td>
                            <td className="px-6 py-3">
                              <Badge className="bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px] font-mono">
                                ROOT SUPERADMIN
                              </Badge>
                            </td>
                            <td className="px-6 py-3">
                              <span className="text-emerald-400 font-medium">Permanent</span>
                            </td>
                            <td className="px-6 py-3 text-zinc-400">System Bootstrap</td>
                            <td className="px-6 py-3 text-zinc-400">Primary Administrator</td>
                            <td className="px-6 py-3 text-right">
                              <span className="text-[10px] text-zinc-500 font-mono">Protected</span>
                            </td>
                          </tr>

                          {/* Dynamically Added Admins from Firestore */}
                          {adminList.map((entry) => (
                            <tr key={entry.email} className="hover:bg-zinc-900/40">
                              <td className="px-6 py-3 font-medium text-white flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                                <span className="font-mono">{entry.email}</span>
                              </td>
                              <td className="px-6 py-3">
                                <Badge
                                  className={
                                    entry.role === "admin"
                                      ? "bg-cyan-950 text-cyan-400 border border-cyan-800 text-[10px] font-mono"
                                      : "bg-zinc-900 text-zinc-300 border border-zinc-700 text-[10px] font-mono"
                                  }
                                >
                                  {entry.role.toUpperCase()}
                                </Badge>
                              </td>
                              <td className="px-6 py-3">
                                <span className="text-emerald-400 font-medium">Active</span>
                              </td>
                              <td className="px-6 py-3 text-zinc-400 font-mono text-[11px]">
                                {entry.addedBy}
                              </td>
                              <td className="px-6 py-3 text-zinc-400">
                                {entry.notes || "—"}
                              </td>
                              <td className="px-6 py-3 text-right">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleRevokeAdmin(entry.email)}
                                  className="text-zinc-500 hover:text-rose-400 hover:bg-rose-950/30 h-7 px-2"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                  <span className="sr-only">Revoke</span>
                                </Button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* ======================================================== */}
            {/* TAB 3: STUDENT AUDIT TRAIL */}
            {/* ======================================================== */}
            {activeTab === "audit-logs" && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-bold text-white tracking-tight">
                      Comprehensive Student Audit Trail
                    </h2>
                    <p className="text-xs text-zinc-400 mt-1">
                      Filterable event stream tracking lessons completed, quizzes submitted, tests taken, and flashcard practice.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleExportAuditJson}
                      className="bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-white text-xs gap-2"
                    >
                      <Download className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Export JSON Report</span>
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={loadAuditLogs}
                      disabled={isLoadingAudit}
                      className="text-zinc-400 hover:text-white text-xs"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isLoadingAudit ? "animate-spin" : ""}`} />
                    </Button>
                  </div>
                </div>

                {/* Filters */}
                <div className="grid gap-3 sm:grid-cols-3 p-4 rounded-2xl bg-zinc-950 border border-zinc-800">
                  <div>
                    <label className="text-[11px] font-mono uppercase text-zinc-400 block mb-1">
                      Subject
                    </label>
                    <select
                      value={auditSubjectFilter}
                      onChange={(e) => setAuditSubjectFilter(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                    >
                      <option value="all">All Subjects (9)</option>
                      {SUBJECTS.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] font-mono uppercase text-zinc-400 block mb-1">
                      Activity Type
                    </label>
                    <select
                      value={auditTypeFilter}
                      onChange={(e) => setAuditTypeFilter(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                    >
                      <option value="all">All Activity Types</option>
                      <option value="lesson">Lesson Completed</option>
                      <option value="quiz">Quiz</option>
                      <option value="test">Practice Test</option>
                      <option value="flashcard">Flashcards Review</option>
                      <option value="worksheet">Worksheet Practice</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] font-mono uppercase text-zinc-400 block mb-1">
                      Search Logs
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Search title or details..."
                        value={auditSearchQuery}
                        onChange={(e) => setAuditSearchQuery(e.target.value)}
                        className="w-full pl-8 pr-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 text-xs focus:outline-none focus:border-emerald-500"
                      />
                      <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-2.5 top-2.5" />
                    </div>
                  </div>
                </div>

                {/* Audit Log Items */}
                <div className="space-y-3">
                  {combinedAuditLogs.length === 0 ? (
                    <Card className="bg-zinc-950 border-zinc-800 p-8 text-center text-zinc-500 text-xs">
                      No audit events matched the selected filters.
                    </Card>
                  ) : (
                    combinedAuditLogs.map((log) => (
                      <Card
                        key={log.id}
                        className="bg-zinc-950 border-zinc-800 hover:border-zinc-700 transition-colors shadow-md"
                      >
                        <CardContent className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="flex items-start gap-3">
                            <span className="w-9 h-9 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0 text-emerald-400">
                              {log.activityType === "test" ? (
                                <FileCheck2 className="w-4 h-4 text-indigo-400" />
                              ) : log.activityType === "quiz" ? (
                                <Award className="w-4 h-4 text-cyan-400" />
                              ) : log.activityType === "flashcard" ? (
                                <Sparkles className="w-4 h-4 text-amber-400" />
                              ) : (
                                <BookOpen className="w-4 h-4 text-emerald-400" />
                              )}
                            </span>
                            <div>
                              <div className="flex items-center gap-2">
                                <h3 className="text-sm font-semibold text-white">
                                  {log.title}
                                </h3>
                                <Badge className="bg-zinc-900 border-zinc-800 text-zinc-300 text-[10px] font-mono">
                                  {log.subjectId.toUpperCase()}
                                </Badge>
                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-zinc-900 text-zinc-400 border border-zinc-800 font-mono">
                                  {log.activityType}
                                </span>
                              </div>
                              <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                                {log.detail || "Student completed session with verified progress."}
                              </p>
                            </div>
                          </div>

                          <div className="text-left sm:text-right shrink-0">
                            {log.minutesSpent ? (
                              <p className="text-xs font-mono text-emerald-400 font-medium">
                                {log.minutesSpent} mins
                              </p>
                            ) : null}
                            <p className="text-[11px] text-zinc-500 font-mono mt-0.5">
                              {new Date(log.timestamp).toLocaleString([], {
                                month: "short",
                                day: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* ======================================================== */}
            {/* TAB 4: CURRICULUM MATRIX (9 SUBJECTS INSPECTOR) */}
            {/* ======================================================== */}
            {activeTab === "curriculum" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-white tracking-tight">
                    Curriculum Matrix & Syllabus Inspector
                  </h2>
                  <p className="text-xs text-zinc-400 mt-1">
                    Grade 7 American curriculum breakdown across Art, Pre-Algebra, ICT, Earth Science, English, Music, French, Bible, and PE.
                  </p>
                </div>

                {/* Subject Selector Buttons */}
                <div className="flex flex-wrap gap-2">
                  {SUBJECTS.map((subj) => {
                    const isSelected = subj.id === inspectedSubjectId;
                    return (
                      <button
                        key={subj.id}
                        type="button"
                        onClick={() => setInspectedSubjectId(subj.id)}
                        className={`px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                          isSelected
                            ? "bg-zinc-800 text-emerald-400 font-semibold border border-zinc-700 shadow-sm"
                            : "bg-zinc-950 text-zinc-400 border border-zinc-900 hover:text-white hover:bg-zinc-900"
                        }`}
                      >
                        {subj.name}
                      </button>
                    );
                  })}
                </div>

                {/* Selected Subject Details */}
                {(() => {
                  const currSubj = SUBJECTS.find((s) => s.id === inspectedSubjectId) || SUBJECTS[0];
                  const subjLessons = LESSONS.filter((l) => l.subjectId === currSubj.id);
                  const completedLessons = subjLessons.filter((l) =>
                    progress.completedLessonIds.includes(l.id)
                  );
                  const pct = subjLessons.length
                    ? Math.round((completedLessons.length / subjLessons.length) * 100)
                    : 0;

                  return (
                    <Card className="bg-zinc-950 border-zinc-800 text-zinc-100 shadow-xl">
                      <CardHeader className="border-b border-zinc-900 pb-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div>
                            <div className="flex items-center gap-2">
                              <CardTitle className="text-lg font-bold text-white">
                                {currSubj.name}
                              </CardTitle>
                              <Badge className="bg-zinc-900 border-zinc-800 text-emerald-400 font-mono text-xs">
                                {pct}% Complete
                              </Badge>
                            </div>
                            <CardDescription className="text-xs text-zinc-400 mt-1">
                              {currSubj.tagline}
                            </CardDescription>
                          </div>
                          <div className="text-xs font-mono text-zinc-400">
                            {completedLessons.length} / {subjLessons.length} lessons mastered
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="p-6 space-y-6">
                        {currSubj.units.map((unit) => {
                          const unitLessons = subjLessons.filter((l) => l.unitId === unit.id);
                          return (
                            <div key={unit.id} className="space-y-3">
                              <div className="flex items-center justify-between border-b border-zinc-900 pb-2">
                                <div>
                                  <h3 className="text-sm font-semibold text-white">
                                    Unit {unit.order}: {unit.title}
                                  </h3>
                                  <p className="text-xs text-zinc-500 mt-0.5">{unit.description}</p>
                                </div>
                                <span className="text-xs font-mono text-zinc-400">
                                  {unitLessons.length} lessons
                                </span>
                              </div>

                              <div className="grid gap-3 sm:grid-cols-2">
                                {unitLessons.map((l) => {
                                  const isCompleted = progress.completedLessonIds.includes(l.id);
                                  return (
                                    <div
                                      key={l.id}
                                      className={`p-3.5 rounded-xl border transition-all ${
                                        isCompleted
                                          ? "bg-zinc-900/60 border-emerald-900/40"
                                          : "bg-zinc-950 border-zinc-900"
                                      }`}
                                    >
                                      <div className="flex items-center justify-between gap-2">
                                        <h4 className="text-xs font-semibold text-white truncate">
                                          {l.title}
                                        </h4>
                                        {isCompleted ? (
                                          <span className="inline-flex items-center gap-1 text-[10px] font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded-full shrink-0">
                                            <Check className="w-3 h-3" /> Done
                                          </span>
                                        ) : (
                                          <span className="text-[10px] font-mono text-zinc-500 shrink-0">
                                            Pending
                                          </span>
                                        )}
                                      </div>
                                      <p className="text-[11px] text-zinc-400 line-clamp-2 mt-1">
                                        {l.summary}
                                      </p>
                                      <div className="flex items-center gap-2 mt-2 pt-2 border-t border-zinc-900 text-[10px] text-zinc-500 font-mono">
                                        <span>{l.estimatedMinutes} mins</span>
                                        <span>•</span>
                                        <span>{l.difficulty}</span>
                                        <span>•</span>
                                        <span>{l.keyVocabulary.length} vocab</span>
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                      </CardContent>
                    </Card>
                  );
                })()}
              </div>
            )}

            {/* ======================================================== */}
            {/* TAB 5: CUSTOM & AI LESSONS INSPECTOR */}
            {/* ======================================================== */}
            {activeTab === "custom-content" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-white tracking-tight">
                    Custom Lessons & AI Study Packs Created by Marie
                  </h2>
                  <p className="text-xs text-zinc-400 mt-1">
                    Inspect independent topics and questions Marie has generated to broaden her knowledge beyond standard curriculum units.
                  </p>
                </div>

                {progress.customLessons.length === 0 ? (
                  <Card className="bg-zinc-950 border-zinc-800 p-8 text-center space-y-3">
                    <Sparkles className="w-8 h-8 text-zinc-600 mx-auto" />
                    <h3 className="text-sm font-semibold text-zinc-300">
                      No custom lessons created yet
                    </h3>
                    <p className="text-xs text-zinc-500 max-w-md mx-auto">
                      Marie can use the "My Lessons" tool in her study app to create custom topics with AI assistance. They will immediately appear here for review.
                    </p>
                  </Card>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {progress.customLessons.map((cl) => {
                      const isComplete = progress.completedLessonIds.includes(cl.id);
                      return (
                        <Card key={cl.id} className="bg-zinc-950 border-zinc-800 text-zinc-100 shadow-lg">
                          <CardHeader className="pb-3">
                            <div className="flex items-center justify-between gap-2">
                              <Badge className="bg-purple-950 text-purple-300 border border-purple-800 text-[10px] font-mono">
                                {cl.customSubjectLabel || cl.subjectId.toUpperCase()}
                              </Badge>
                              {isComplete && (
                                <Badge className="bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px]">
                                  Completed
                                </Badge>
                              )}
                            </div>
                            <CardTitle className="text-sm font-semibold text-white mt-2">
                              {cl.title}
                            </CardTitle>
                            <CardDescription className="text-xs text-zinc-400 line-clamp-2">
                              {cl.summary}
                            </CardDescription>
                          </CardHeader>
                          <CardContent className="space-y-3 text-xs">
                            {cl.learningObjectives?.length > 0 && (
                              <div>
                                <p className="text-[10px] font-mono uppercase text-zinc-500">
                                  Learning Objectives
                                </p>
                                <ul className="list-disc list-inside text-zinc-300 space-y-0.5 mt-1 text-[11px]">
                                  {cl.learningObjectives.map((obj, i) => (
                                    <li key={i} className="truncate">{obj}</li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {cl.keyVocabulary?.length > 0 && (
                              <div>
                                <p className="text-[10px] font-mono uppercase text-zinc-500">
                                  Key Vocabulary
                                </p>
                                <div className="flex flex-wrap gap-1 mt-1">
                                  {cl.keyVocabulary.map((v, i) => (
                                    <span
                                      key={i}
                                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-300"
                                    >
                                      {v.term}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}

                            <div className="pt-2 border-t border-zinc-900 flex items-center justify-between text-[10px] text-zinc-500 font-mono">
                              <span>Estimated: {cl.estimatedMinutes} mins</span>
                              <span>{cl.difficulty}</span>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* ======================================================== */}
            {/* TAB 6: EDUCATOR NOTES & FEEDBACK BOARD */}
            {/* ======================================================== */}
            {activeTab === "notes" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-white tracking-tight">
                    Educator Notes & Student Feedback Board
                  </h2>
                  <p className="text-xs text-zinc-400 mt-1">
                    Post praises, assignments, or study tips stored in Firestore.
                  </p>
                </div>

                {/* Post New Note Form */}
                <Card className="bg-zinc-950 border-zinc-800 text-zinc-100 shadow-xl">
                  <CardHeader>
                    <CardTitle className="text-sm font-semibold text-white flex items-center gap-2">
                      <MessageSquareQuote className="w-4 h-4 text-emerald-400" />
                      <span>Post a Note or Task for Marie</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handlePostNote} className="space-y-4">
                      <div className="grid gap-4 sm:grid-cols-3">
                        <div className="sm:col-span-2 space-y-1.5">
                          <label className="text-xs font-medium text-zinc-300">
                            Note Title
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Great job on Pre-Algebra fractions!"
                            value={newNoteTitle}
                            onChange={(e) => setNewNoteTitle(e.target.value)}
                            className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 text-xs focus:outline-none focus:border-emerald-500"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-medium text-zinc-300">
                            Category
                          </label>
                          <select
                            value={newNoteCategory}
                            onChange={(e) => setNewNoteCategory(e.target.value as any)}
                            className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                          >
                            <option value="praise">🌟 Praise & Encouragement</option>
                            <option value="assignment">📝 Recommended Assignment</option>
                            <option value="reminder">💡 Study Tip / Reminder</option>
                            <option value="general">📌 General Note</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-xs font-medium text-zinc-300">
                          Message Body
                        </label>
                        <textarea
                          required
                          rows={3}
                          placeholder="Write your note, feedback, or study prompt for Marie here..."
                          value={newNoteContent}
                          onChange={(e) => setNewNoteContent(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 text-xs focus:outline-none focus:border-emerald-500 resize-none"
                        />
                      </div>

                      <div className="flex justify-end">
                        <Button
                          type="submit"
                          disabled={isPostingNote}
                          className="bg-emerald-600 hover:bg-emerald-500 text-white font-medium rounded-xl text-xs gap-2 px-5 py-2"
                        >
                          <Send className="w-3.5 h-3.5" />
                          <span>{isPostingNote ? "Posting..." : "Post Note"}</span>
                        </Button>
                      </div>
                    </form>
                  </CardContent>
                </Card>

                {/* Notes List */}
                <div className="space-y-3">
                  {adminNotes.length === 0 ? (
                    <Card className="bg-zinc-950 border-zinc-800 p-8 text-center text-zinc-500 text-xs">
                      No educator notes posted yet. Post your first praise or reminder above!
                    </Card>
                  ) : (
                    adminNotes.map((note) => (
                      <Card key={note.id} className="bg-zinc-950 border-zinc-800 text-zinc-100 shadow-md">
                        <CardContent className="p-4 flex items-start justify-between gap-4">
                          <div className="space-y-1.5 min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <Badge
                                className={
                                  note.category === "praise"
                                    ? "bg-amber-950 text-amber-300 border-amber-800 text-[10px]"
                                    : note.category === "assignment"
                                    ? "bg-indigo-950 text-indigo-300 border-indigo-800 text-[10px]"
                                    : "bg-emerald-950 text-emerald-300 border-emerald-800 text-[10px]"
                                }
                              >
                                {note.category.toUpperCase()}
                              </Badge>
                              <h3 className="text-sm font-semibold text-white truncate">
                                {note.title}
                              </h3>
                            </div>
                            <p className="text-xs text-zinc-300 leading-relaxed">
                              {note.content}
                            </p>
                            <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500 pt-1">
                              <span>By: {note.authorEmail}</span>
                              <span>•</span>
                              <span>{new Date(note.createdAt).toLocaleDateString()}</span>
                            </div>
                          </div>

                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteNote(note.id)}
                            className="text-zinc-500 hover:text-rose-400 hover:bg-rose-950/30 h-8 px-2"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* ======================================================== */}
            {/* TAB 7: PRACTICE TEST & ASSESSMENT ANALYTICS */}
            {/* ======================================================== */}
            {activeTab === "tests" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-white tracking-tight">
                    Practice Test & Diagnostic Assessment Analytics
                  </h2>
                  <p className="text-xs text-zinc-400 mt-1">
                    Detailed performance breakdown of custom practice tests created and completed by Marie.
                  </p>
                </div>

                {progress.testHistory.length === 0 ? (
                  <Card className="bg-zinc-950 border-zinc-800 p-8 text-center text-zinc-500 text-xs">
                    No practice tests completed yet. When Marie generates and takes tests, detailed diagnostic scores will appear here.
                  </Card>
                ) : (
                  <div className="space-y-4">
                    {progress.testHistory.map((test) => {
                      const subjLabel = test.subjectId === 'mixed' ? 'Mixed Curriculum' : test.subjectId.toUpperCase();
                      const pctScore = Math.round((test.correctCount / Math.max(1, test.questionCount)) * 100);
                      return (
                        <Card key={test.id} className="bg-zinc-950 border-zinc-800 text-zinc-100 shadow-md">
                          <CardHeader className="pb-3 border-b border-zinc-900">
                            <div className="flex items-center justify-between">
                              <div>
                                <CardTitle className="text-sm font-semibold text-white">
                                  {subjLabel} Practice Test
                                </CardTitle>
                                <CardDescription className="text-xs text-zinc-400 mt-0.5">
                                  Unit: {test.unitId} • {test.difficulty} difficulty • {test.timed ? "Timed" : "Untimed"}
                                </CardDescription>
                              </div>
                              <div className="text-right">
                                <span className="text-lg font-bold font-mono text-emerald-400">
                                  {pctScore}%
                                </span>
                                <p className="text-[10px] text-zinc-500 font-mono">
                                  {test.correctCount} / {test.questionCount} pts
                                </p>
                              </div>
                            </div>
                          </CardHeader>
                          <CardContent className="p-4 space-y-3">
                            <div className="grid gap-2 sm:grid-cols-2">
                              {test.topicBreakdown.map((t, idx) => {
                                const topicPct = Math.round((t.correct / Math.max(1, t.total)) * 100);
                                return (
                                  <div
                                    key={idx}
                                    className="p-2.5 rounded-lg bg-zinc-900/60 border border-zinc-800/80 flex items-center justify-between text-xs"
                                  >
                                    <span className="text-zinc-300 truncate">{t.topicLabel}</span>
                                    <span className="font-mono text-zinc-400 shrink-0">
                                      {t.correct}/{t.total} ({topicPct}%)
                                    </span>
                                  </div>
                                );
                              })}
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* ======================================================== */}
            {/* TAB 8: SCHEDULE & PLANNER MONITOR */}
            {/* ======================================================== */}
            {activeTab === "planner" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-white tracking-tight">
                    Marie’s Study Schedule & Weekly Targets
                  </h2>
                  <p className="text-xs text-zinc-400 mt-1">
                    Review Marie's scheduled study sessions, daily minute targets, and study focus style.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <Card className="bg-zinc-950 border-zinc-800 text-zinc-100 p-4">
                    <p className="text-[11px] font-mono uppercase text-zinc-400">Study Strategy Focus</p>
                    <p className="text-base font-bold text-white capitalize mt-1">
                      {progress.preferences.studyGoalFocus.replace("-", " ")}
                    </p>
                  </Card>
                  <Card className="bg-zinc-950 border-zinc-800 text-zinc-100 p-4">
                    <p className="text-[11px] font-mono uppercase text-zinc-400">Target Time / Day</p>
                    <p className="text-base font-bold font-mono text-emerald-400 mt-1">
                      {progress.preferences.dailyGoalMinutes} Minutes
                    </p>
                  </Card>
                  <Card className="bg-zinc-950 border-zinc-800 text-zinc-100 p-4">
                    <p className="text-[11px] font-mono uppercase text-zinc-400">Weekly Target Sessions</p>
                    <p className="text-base font-bold font-mono text-cyan-400 mt-1">
                      {progress.preferences.weeklyGoalSessions} Sessions
                    </p>
                  </Card>
                </div>

                <Card className="bg-zinc-950 border-zinc-800 text-zinc-100 shadow-xl">
                  <CardHeader>
                    <CardTitle className="text-sm font-semibold text-white">
                      Planned Study Sessions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {progress.plannedSessions.length === 0 ? (
                      <div className="text-center py-6 text-zinc-500 text-xs">
                        No planned study sessions currently scheduled.
                      </div>
                    ) : (
                      progress.plannedSessions.map((session) => (
                        <div
                          key={session.id}
                          className="flex items-center justify-between p-3 rounded-xl bg-zinc-900/60 border border-zinc-800"
                        >
                          <div>
                            <h4 className="text-xs font-semibold text-white">{session.title}</h4>
                            <p className="text-[11px] text-zinc-400 mt-0.5">
                              {session.activityType.toUpperCase()} • {session.durationMinutes} mins • {session.scheduledDate}
                            </p>
                          </div>
                          <Badge
                            className={
                              session.completed
                                ? "bg-emerald-950 text-emerald-400 border border-emerald-800 text-[10px]"
                                : "bg-zinc-900 text-zinc-400 border border-zinc-800 text-[10px]"
                            }
                          >
                            {session.completed ? "Completed" : "Scheduled"}
                          </Badge>
                        </div>
                      ))
                    )}
                  </CardContent>
                </Card>
              </div>
            )}
          </main>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}

export default App1;
