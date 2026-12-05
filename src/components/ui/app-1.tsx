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
  Printer,
  Eye,
  EyeOff,
  BookmarkCheck,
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
import { AdminStudentManagementTab } from "@/src/components/admin/AdminStudentManagementTab";
import { AdminEmailTrackingTab } from "@/src/components/admin/AdminEmailTrackingTab";
import { AdminPlannersTab } from "@/src/components/admin/AdminPlannersTab";
import { AdminProgressMonitoringTab } from "@/src/components/admin/AdminProgressMonitoringTab";
import { AdminCurriculumManagerTab } from "@/src/components/admin/AdminCurriculumManagerTab";
import type { AdminUserData } from "@/src/components/AdminAuthModal";
import type {
  CurriculumTopic,
  Difficulty,
  GeneratedWorksheet,
  Lesson,
  UserProgressState,
  SubjectId,
} from "@/src/types/study";
import type {
  EmailActivityItem,
  StudentAccount,
  StudentPlanner,
  TrackedEmailAccount,
} from "@/src/utils/plannerEngine";
import { CURRICULUM_TOPICS, SUBJECTS, LESSONS } from "@/src/data/curriculum";
import { generateWorksheet, getSubjectById } from "@/src/utils/studyEngine";
import {
  SUPERADMIN_EMAIL,
  fetchAdminAllowlist,
  addAdminToAllowlist,
  removeAdminFromAllowlist,
  fetchStudentAuditLogs,
  subscribeToStudentAuditLogs,
  updateStudentAuditVerification,
  fetchAdminNotes,
  createAdminNote,
  deleteAdminNote,
  subscribeToStudentAccounts,
  upsertStudentAccount,
  deleteStudentAccount,
  subscribeToTrackedEmails,
  upsertTrackedEmail,
  deleteTrackedEmail,
  subscribeToEmailActivity,
  subscribeToStudentPlanners,
  upsertStudentPlanner,
  deleteStudentPlanner,
  createStudentNotification,
  type AdminAllowlistEntry,
  type StudentAuditLog,
  type AdminNote,
} from "@/src/lib/firebase";

type ReportsSubTab = "audit-logs" | "tests" | "curriculum" | "custom-content" | "worksheets";
type SettingsSubTab = "admins" | "notes";

interface App1Props {
  progress: UserProgressState;
  adminUser?: AdminUserData | null;
  curriculumTopics?: CurriculumTopic[];
  curriculumLessons?: Lesson[];
  persistedCurriculumTopics?: CurriculumTopic[];
  persistedCurriculumLessons?: Lesson[];
  onSaveCurriculumTopic?: (topic: CurriculumTopic) => Promise<CurriculumTopic>;
  onDeleteCurriculumTopic?: (topicId: string) => Promise<void>;
  onSaveCurriculumLesson?: (lesson: Lesson) => Promise<Lesson>;
  onDeleteCurriculumLesson?: (lessonId: string) => Promise<void>;
  onSaveWorksheet?: (worksheet: GeneratedWorksheet) => void;
  onDeleteWorksheet?: (worksheetId: string) => void;
  onReturnToStudent?: () => void;
  onSignOutAdmin?: () => void;
}

export function App1({
  progress,
  adminUser,
  curriculumTopics,
  curriculumLessons,
  persistedCurriculumTopics,
  persistedCurriculumLessons,
  onSaveCurriculumTopic,
  onDeleteCurriculumTopic,
  onSaveCurriculumLesson,
  onDeleteCurriculumLesson,
  onSaveWorksheet,
  onDeleteWorksheet,
  onReturnToStudent,
  onSignOutAdmin,
}: App1Props) {
  const effectiveTopics = curriculumTopics ?? CURRICULUM_TOPICS;
  const effectiveLessons = curriculumLessons ?? LESSONS;
  const publishedCurriculumLessons = useMemo(
    () => effectiveLessons.filter((l) => l.published !== false && !l.isCustom),
    [effectiveLessons],
  );
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [reportsSubTab, setReportsSubTab] = useState<ReportsSubTab>("audit-logs");
  const [settingsSubTab, setSettingsSubTab] = useState<SettingsSubTab>("admins");
  const [students, setStudents] = useState<StudentAccount[]>([]);
  const [trackedEmails, setTrackedEmails] = useState<TrackedEmailAccount[]>([]);
  const [emailActivity, setEmailActivity] = useState<EmailActivityItem[]>([]);
  const [studentPlanners, setStudentPlanners] = useState<StudentPlanner[]>([]);
  const [plannerTargetStudentId, setPlannerTargetStudentId] = useState<string | undefined>(undefined);
  const [emailTargetCandidate, setEmailTargetCandidate] = useState<string | undefined>(undefined);
  const [confirmRevokeEmail, setConfirmRevokeEmail] = useState<string | null>(null);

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
  const [auditVerificationFilter, setAuditVerificationFilter] = useState<"all" | "flagged" | "verified" | "reviewed">("all");
  const [auditSearchQuery, setAuditSearchQuery] = useState<string>("");
  const [feedbackByLogId, setFeedbackByLogId] = useState<Record<string, string>>({});

  // Selected Subject for Curriculum Inspector
  const [inspectedSubjectId, setInspectedSubjectId] = useState<SubjectId>("mathematics");

  // Admin Worksheet Studio State
  const [wsSubjectId, setWsSubjectId] = useState<SubjectId>("mathematics");
  const [wsUnitId, setWsUnitId] = useState<string>("all");
  const [wsDifficulty, setWsDifficulty] = useState<Difficulty | "mixed">("mixed");
  const [wsQuestionCount, setWsQuestionCount] = useState<number>(6);
  const [wsStudentName, setWsStudentName] = useState<string>(
    progress.preferences.studentName || "Marie"
  );
  const [wsShowAnswerKey, setWsShowAnswerKey] = useState<boolean>(true);
  const [activeWorksheet, setActiveWorksheet] = useState<GeneratedWorksheet>(() =>
    generateWorksheet({
      subjectId: "mathematics",
      unitId: "all",
      difficulty: "mixed",
      questionCount: 6,
      studentNameLine: progress.preferences.studentName || "Marie",
      seed: 202,
      extraQuestions: progress.customQuestions,
    })
  );

  // Auto-regenerate admin worksheet when parameters change
  useEffect(() => {
    const ws = generateWorksheet({
      subjectId: wsSubjectId,
      unitId: wsUnitId,
      difficulty: wsDifficulty,
      questionCount: Math.max(3, Math.min(12, wsQuestionCount)),
      studentNameLine: wsStudentName,
      seed: 101,
      extraQuestions: progress.customQuestions,
    });
    setActiveWorksheet(ws);
  }, [wsSubjectId, wsUnitId, wsDifficulty, wsQuestionCount, wsStudentName, progress.customQuestions?.length]);

  // Load Firestore data + live audit, student, email tracking & planner streams
  useEffect(() => {
    loadAdmins();
    loadNotes();
    const unsubscribeAudit = subscribeToStudentAuditLogs((logs) => {
      setAuditLogs(logs || []);
    }, 50);
    const unsubscribeStudents = subscribeToStudentAccounts(setStudents);
    const unsubscribeEmails = subscribeToTrackedEmails(setTrackedEmails);
    const unsubscribeActivity = subscribeToEmailActivity(setEmailActivity);
    const unsubscribePlanners = subscribeToStudentPlanners(setStudentPlanners);
    return () => {
      unsubscribeAudit();
      unsubscribeStudents();
      unsubscribeEmails();
      unsubscribeActivity();
      unsubscribePlanners();
    };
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

    try {
      await removeAdminFromAllowlist(email);
      setConfirmRevokeEmail(null);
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

  // Sign off or flag student work verification
  const handleVerifyAuditLog = async (logId: string, status: "reviewed" | "flagged") => {
    const adminEmail = adminUser?.email || SUPERADMIN_EMAIL;
    const feedback = feedbackByLogId[logId]?.trim();
    try {
      await updateStudentAuditVerification(logId, adminEmail, status, feedback);
      setAuditLogs((prev) =>
        prev.map((item) =>
          item.id === logId
            ? {
                ...item,
                verificationStatus: status,
                adminApproved: status === "reviewed",
                adminApprovedBy: adminEmail,
                ...(feedback ? { adminFeedback: feedback } : {}),
              }
            : item
        )
      );
      setFeedbackByLogId((prev) => {
        const next = { ...prev };
        delete next[logId];
        return next;
      });
      showToast(
        status === "reviewed"
          ? "Work signed off as verified for Marie."
          : "Activity flagged for Marie to review."
      );
    } catch {
      showToast("Could not update verification status.");
    }
  };

  const handleGenerateAdminWorksheet = (e: React.FormEvent) => {
    e.preventDefault();
    const count = Math.min(12, Math.max(3, Number(wsQuestionCount) || 6));
    setWsQuestionCount(count);
    const ws = generateWorksheet({
      subjectId: wsSubjectId,
      unitId: wsUnitId,
      difficulty: wsDifficulty,
      questionCount: count,
      studentNameLine: wsStudentName.trim() || progress.preferences.studentName || "Marie",
      seed: Date.now(),
      extraQuestions: progress.customQuestions,
    });
    setActiveWorksheet(ws);
    showToast(`Generated ${count}-question worksheet.`);
  };

  const handleDownloadWorksheetTxt = (ws: GeneratedWorksheet) => {
    const lines: string[] = [
      `MARIE'S STUDY PLAN — CLASSROOM WORKSHEET`,
      `${ws.title}`,
      `Student: ${ws.studentNameLine}    Date: _______________`,
      `Difficulty: ${ws.difficulty}    Source: ${ws.sourceNote}`,
      ``,
      `Instructions: ${ws.instructions}`,
      `------------------------------------------------------------`,
      ``,
    ];
    for (const q of ws.questions) {
      lines.push(`${q.number}. [${q.topicLabel}] ${q.prompt}`);
      if (q.options) {
        q.options.forEach((opt, i) => {
          lines.push(`   ${String.fromCharCode(65 + i)}) ${opt}`);
        });
      }
      if (q.pairs) {
        q.pairs.forEach((p, i) => {
          lines.push(`   ${i + 1}. ${p.left}   [ ___ ]`);
        });
        lines.push(`   Choices: ${q.pairs.map((p) => p.right).join(" | ")}`);
      }
      for (let l = 0; l < q.writingLines; l++) {
        lines.push(`   ____________________________________________________________`);
      }
      lines.push("");
    }
    lines.push(`==================== ANSWER KEY ====================`);
    for (const q of ws.questions) {
      lines.push(`${q.number}. ${q.answerText}`);
      lines.push(`   Explanation: ${q.explanation}`);
    }
    const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${ws.subjectId}-worksheet.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Downloaded worksheet .txt file.");
  };

  // Derived Analytics from progress
  const totalCompletedLessons = progress.completedLessonIds.length;
  const curriculumMasteryPercent = Math.min(
    100,
    Math.round((totalCompletedLessons / Math.max(1, publishedCurriculumLessons.length)) * 100)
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
    if (auditVerificationFilter !== "all") {
      merged = merged.filter((l) => {
        const isApproved = Boolean(l.adminApproved || l.verificationStatus === "reviewed");
        if (auditVerificationFilter === "reviewed") return isApproved;
        if (auditVerificationFilter === "flagged") return l.verificationStatus === "flagged" && !isApproved;
        if (auditVerificationFilter === "verified") return !isApproved && l.verificationStatus !== "flagged";
        return true;
      });
    }
    if (auditSearchQuery.trim()) {
      const q = auditSearchQuery.toLowerCase();
      merged = merged.filter(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          (l.detail && l.detail.toLowerCase().includes(q)) ||
          (l.studentWorkNotes && l.studentWorkNotes.toLowerCase().includes(q))
      );
    }

    return merged;
  }, [
    progress.recentActivity,
    auditLogs,
    auditSubjectFilter,
    auditTypeFilter,
    auditVerificationFilter,
    auditSearchQuery,
    progress.preferences.studentName,
  ]);

  const flaggedAuditCount = useMemo(() => {
    const localMap = new Map<string, StudentAuditLog>();
    auditLogs.forEach((l) => localMap.set(l.id, l));
    return Array.from(localMap.values()).filter(
      (l) => l.verificationStatus === "flagged" && !l.adminApproved
    ).length;
  }, [auditLogs]);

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
    <div className="bg-black text-zinc-100 print:bg-white print:text-slate-900 min-h-screen selection:bg-emerald-500 selection:text-black font-sans">
      <SidebarProvider>
        <App1Sidebar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          adminUser={adminUser}
          onReturnToStudent={onReturnToStudent}
          onSignOutAdmin={onSignOutAdmin}
        />

        <SidebarInset className="min-w-0 bg-black print:bg-white flex flex-col">
          {/* Top Admin Header */}
          <header className="no-print sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-zinc-800/90 bg-zinc-950/90 backdrop-blur-md px-4 sm:px-6">
            <SidebarTrigger className="text-zinc-400 hover:text-white" />
            
            <div className="flex items-center gap-2 min-w-0">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
              <h1 className="text-xs sm:text-sm font-semibold text-white tracking-wide uppercase truncate">
                Educator Oversight
              </h1>
              <span className="hidden md:inline-block text-xs px-2 py-0.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 font-mono shrink-0">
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
          <main className="flex-1 p-4 sm:p-6 lg:p-8 print:p-0 space-y-6 max-w-7xl print:max-w-none mx-auto w-full">
            {/* ======================================================== */}
            {/* TAB 1: EXECUTIVE OVERVIEW */}
            {/* ======================================================== */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                {/* Banner */}
                <div className="p-6 rounded-3xl bg-gradient-to-r from-zinc-950 via-zinc-900 to-black border border-zinc-800 relative overflow-hidden">
                  <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="max-w-2xl space-y-2">
                      <div className="inline-flex items-center gap-2 text-emerald-400 text-xs font-mono">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>Live Firestore Study & Proof-of-Work Sync</span>
                      </div>
                      <h2 className="text-2xl font-bold text-white tracking-tight">
                        Marie’s Study Performance Hub
                      </h2>
                      <p className="text-sm text-zinc-400 leading-relaxed">
                        Real-time tracking across 8 core subjects, written reflections, focus verification, and printable classroom worksheets.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {flaggedAuditCount > 0 && (
                        <Button
                          type="button"
                          size="sm"
                          onClick={() => {
                            setAuditVerificationFilter("flagged");
                            setReportsSubTab("audit-logs");
                            setActiveTab("reports");
                          }}
                          className="bg-amber-950/80 hover:bg-amber-900 text-amber-300 border border-amber-800/70 text-xs gap-1.5"
                        >
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span className="tabular-nums">{flaggedAuditCount} Needs Review</span>
                        </Button>
                      )}
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => setActiveTab("email-tracking")}
                        className="bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-zinc-200 text-xs gap-1.5"
                      >
                        <span>
                          Email Tracking ({trackedEmails.filter((e) => e.status === "Active").length} Active)
                        </span>
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setReportsSubTab("curriculum");
                          setActiveTab("reports");
                        }}
                        className="bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-zinc-200 text-xs gap-1.5"
                      >
                        <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Grade 7 Curriculum ({publishedCurriculumLessons.length})</span>
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setReportsSubTab("worksheets");
                          setActiveTab("reports");
                        }}
                        className="bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-zinc-200 text-xs gap-1.5"
                      >
                        <Printer className="w-3.5 h-3.5 text-emerald-400" />
                        <span>Print Worksheet</span>
                      </Button>
                    </div>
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
                        {totalCompletedLessons} of {publishedCurriculumLessons.length} Grade 7 lessons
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
                          Subject Mastery (8 Core Curriculum Areas)
                        </CardTitle>
                        <CardDescription className="text-xs text-zinc-400">
                          Current progress status across all 7th grade units
                        </CardDescription>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setReportsSubTab("curriculum");
                          setActiveTab("reports");
                        }}
                        className="text-xs text-emerald-400 hover:text-emerald-300 hover:bg-zinc-900"
                      >
                        Inspect All <ChevronRight className="w-3.5 h-3.5 ml-1" />
                      </Button>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {SUBJECTS.map((subj) => {
                        const subjLessons = publishedCurriculumLessons.filter((l) => l.subjectId === subj.id);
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
                        onClick={() => {
                          setReportsSubTab("audit-logs");
                          setActiveTab("reports");
                        }}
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

                {/* Email Tracking & Active Planners Executive Strip */}
                <div className="grid gap-6 lg:grid-cols-2">
                  <Card className="bg-zinc-950 border-zinc-800 text-zinc-100 shadow-lg">
                    <CardHeader className="flex flex-row items-center justify-between">
                      <div>
                        <CardTitle className="text-base font-semibold text-white">
                          Email Activity Notifications ({emailActivity.length})
                        </CardTitle>
                        <CardDescription className="text-xs text-zinc-400">
                          {trackedEmails.filter((e) => e.status === "Active").length} Active ·{" "}
                          {trackedEmails.filter((e) => e.status === "Paused").length} Paused ·{" "}
                          {trackedEmails.filter((e) => e.status === "Not Connected").length} Not Connected
                        </CardDescription>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setActiveTab("email-tracking")}
                        className="text-xs text-emerald-400 hover:text-emerald-300 hover:bg-zinc-900"
                      >
                        Manage <ChevronRight className="w-3.5 h-3.5 ml-1" />
                      </Button>
                    </CardHeader>
                    <CardContent className="space-y-2.5">
                      {emailActivity.length === 0 ? (
                        <p className="text-xs text-zinc-400 py-4 text-center">
                          No email alerts synced. Select a student email in Email Tracking and authorize Gmail to view activity.
                        </p>
                      ) : (
                        emailActivity.slice(0, 4).map((item) => (
                          <div
                            key={item.id}
                            className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800 text-xs flex items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <p className="font-medium text-white truncate">{item.subject}</p>
                              <p className="text-[11px] text-zinc-400 truncate">
                                {item.sender} · {item.accountEmail}
                              </p>
                            </div>
                            <span className="text-[10px] font-mono text-cyan-400 capitalize shrink-0">
                              {item.category}
                            </span>
                          </div>
                        ))
                      )}
                    </CardContent>
                  </Card>

                  <Card className="bg-zinc-950 border-zinc-800 text-zinc-100 shadow-lg">
                    <CardHeader className="flex flex-row items-center justify-between">
                      <div>
                        <CardTitle className="text-base font-semibold text-white">
                          Assigned Student Planners ({studentPlanners.length})
                        </CardTitle>
                        <CardDescription className="text-xs text-zinc-400">
                          Daily study schedules capped at 180 minutes (3 hours) per student
                        </CardDescription>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setActiveTab("planners")}
                        className="text-xs text-emerald-400 hover:text-emerald-300 hover:bg-zinc-900"
                      >
                        Open Planners <ChevronRight className="w-3.5 h-3.5 ml-1" />
                      </Button>
                    </CardHeader>
                    <CardContent className="space-y-2.5">
                      {studentPlanners.length === 0 ? (
                        <p className="text-xs text-zinc-400 py-4 text-center">
                          No student planners assigned yet.
                        </p>
                      ) : (
                        studentPlanners.slice(0, 4).map((p) => (
                          <div
                            key={p.id}
                            className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800 text-xs flex items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <p className="font-medium text-white truncate">
                                {p.studentName}: {p.title}
                              </p>
                              <p className="text-[11px] text-zinc-400 tabular-nums">
                                {p.totalDailyMinutes}/180 min/day · {p.tasks.filter((t) => t.completed).length}/{p.tasks.length} tasks done
                              </p>
                            </div>
                            <span className="text-[11px] font-mono capitalize text-emerald-400 shrink-0">
                              {p.status}
                            </span>
                          </div>
                        ))
                      )}
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {/* ======================================================== */}
            {/* TAB 2: STUDENT MANAGEMENT */}
            {/* ======================================================== */}
            {activeTab === "students" && (
              <AdminStudentManagementTab
                students={students}
                planners={studentPlanners}
                trackedEmails={trackedEmails}
                adminEmail={adminUser?.email || SUPERADMIN_EMAIL}
                onSaveStudent={upsertStudentAccount}
                onDeleteStudent={deleteStudentAccount}
                onOpenPlannerForStudent={(studentId) => {
                  setPlannerTargetStudentId(studentId);
                  setActiveTab("planners");
                }}
                onOpenEmailTrackingForStudent={(student) => {
                  setEmailTargetCandidate(student.email);
                  setActiveTab("email-tracking");
                }}
                onShowToast={showToast}
              />
            )}

            {/* ======================================================== */}
            {/* TAB 3: EMAIL TRACKING */}
            {/* ======================================================== */}
            {activeTab === "email-tracking" && (
              <AdminEmailTrackingTab
                students={students}
                trackedEmails={trackedEmails}
                emailActivity={emailActivity}
                adminEmail={adminUser?.email || SUPERADMIN_EMAIL}
                initialCandidateEmail={emailTargetCandidate}
                onSaveTrackedEmail={upsertTrackedEmail}
                onDeleteTrackedEmail={deleteTrackedEmail}
                onNotifyStudent={async (studentId, title, message) => {
                  await createStudentNotification({
                    studentId,
                    title,
                    message,
                    type: "email_tracking",
                    actionSection: "email-activity",
                  });
                }}
                onShowToast={showToast}
              />
            )}

            {/* ======================================================== */}
            {/* TAB 4: STUDENT PLANNERS */}
            {/* ======================================================== */}
            {activeTab === "planners" && (
              <AdminPlannersTab
                students={students}
                planners={studentPlanners}
                adminEmail={adminUser?.email || SUPERADMIN_EMAIL}
                initialStudentId={plannerTargetStudentId}
                onSavePlanner={upsertStudentPlanner}
                onDeletePlanner={deleteStudentPlanner}
                onNotifyStudent={async (studentId, title, message, actionSection) => {
                  await createStudentNotification({
                    studentId,
                    title,
                    message,
                    type: "planner_update",
                    actionSection: actionSection || "planner",
                  });
                }}
                onShowToast={showToast}
              />
            )}

            {/* ======================================================== */}
            {/* TAB 5: PROGRESS MONITORING */}
            {/* ======================================================== */}
            {activeTab === "progress-monitoring" && (
              <AdminProgressMonitoringTab
                students={students}
                planners={studentPlanners}
                trackedEmails={trackedEmails}
                marieProgress={progress}
                onOpenPlannerForStudent={(studentId) => {
                  setPlannerTargetStudentId(studentId);
                  setActiveTab("planners");
                }}
                onSendSupportReminder={async (student) => {
                  await createStudentNotification({
                    studentId: student.studentId,
                    title: "Educator Check-In & Support Reminder",
                    message: `Hi ${student.name}, your educator sent a friendly reminder to review your upcoming study planner tasks.`,
                    type: "educator_note",
                    actionSection: "planner",
                  });
                  showToast(`Sent support reminder notification to ${student.name}.`);
                }}
              />
            )}

            {/* ======================================================== */}
            {/* TAB 6: SETTINGS (ADMINS & EDUCATOR NOTES) */}
            {/* ======================================================== */}
            {activeTab === "settings" && (
              <div className="space-y-6">
                <div className="no-print flex flex-wrap items-center gap-2 border-b border-zinc-800 pb-3">
                  <button
                    type="button"
                    onClick={() => setSettingsSubTab("admins")}
                    className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-colors whitespace-nowrap ${
                      settingsSubTab === "admins"
                        ? "bg-emerald-600 text-white"
                        : "bg-zinc-900 text-zinc-300 hover:bg-zinc-800"
                    }`}
                  >
                    Authorized Admins
                  </button>
                  <button
                    type="button"
                    onClick={() => setSettingsSubTab("notes")}
                    className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-colors whitespace-nowrap ${
                      settingsSubTab === "notes"
                        ? "bg-emerald-600 text-white"
                        : "bg-zinc-900 text-zinc-300 hover:bg-zinc-800"
                    }`}
                  >
                    Educator Notes
                  </button>
                </div>

                {settingsSubTab === "admins" && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-xl font-bold text-white tracking-tight">
                        Authorized Admins & Gmail Access Control
                      </h2>
                      <p className="text-xs text-zinc-400 mt-1">
                        Manage Google accounts authorized to monitor learning progress. Enforced by Firebase Security Rules.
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
                                {confirmRevokeEmail === entry.email ? (
                                  <div className="inline-flex items-center gap-1.5">
                                    <Button
                                      variant="default"
                                      size="sm"
                                      onClick={() => handleRevokeAdmin(entry.email)}
                                      className="bg-rose-700 hover:bg-rose-600 text-white h-7 px-2 text-[11px]"
                                    >
                                      Confirm
                                    </Button>
                                    <Button
                                      variant="ghost"
                                      size="sm"
                                      onClick={() => setConfirmRevokeEmail(null)}
                                      className="text-zinc-400 hover:text-white h-7 px-2 text-[11px]"
                                    >
                                      Cancel
                                    </Button>
                                  </div>
                                ) : (
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => setConfirmRevokeEmail(entry.email)}
                                    className="text-zinc-500 hover:text-rose-400 hover:bg-rose-950/30 h-7 px-2"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                    <span className="sr-only">Revoke</span>
                                  </Button>
                                )}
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

                {settingsSubTab === "notes" && (
                  <div className="space-y-6">
                    <div>
                      <h2 className="text-xl font-bold text-white tracking-tight">
                        Educator Notes & Student Feedback Board
                      </h2>
                      <p className="text-xs text-zinc-400 mt-1">
                        Post praise, study reminders, or custom encouragement stored in Firestore.
                      </p>
                    </div>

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
                              <label className="text-xs font-medium text-zinc-300">Note Title</label>
                              <input
                                type="text"
                                required
                                placeholder="e.g. Great job on Grade 7 Mathematics ratios!"
                                value={newNoteTitle}
                                onChange={(e) => setNewNoteTitle(e.target.value)}
                                className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 text-xs focus:outline-none focus:border-emerald-500"
                              />
                            </div>

                            <div className="space-y-1.5">
                              <label className="text-xs font-medium text-zinc-300">Category</label>
                              <select
                                value={newNoteCategory}
                                onChange={(e) => setNewNoteCategory(e.target.value as any)}
                                className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                              >
                                <option value="praise">Praise & Encouragement</option>
                                <option value="assignment">Recommended Assignment</option>
                                <option value="reminder">Study Tip / Reminder</option>
                                <option value="general">General Note</option>
                              </select>
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-xs font-medium text-zinc-300">Message Body</label>
                            <textarea
                              required
                              rows={3}
                              placeholder="Write your note, feedback, or study prompt here..."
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

                    <div className="space-y-3">
                      {adminNotes.length === 0 ? (
                        <Card className="bg-zinc-950 border-zinc-800 p-8 text-center text-zinc-500 text-xs">
                          No educator notes posted yet.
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
                                <p className="text-xs text-zinc-300 leading-relaxed">{note.content}</p>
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
              </div>
            )}

            {/* ======================================================== */}
            {/* TAB 7: REPORTS & ANALYTICS (AUDIT, CURRICULUM, TESTS, PRINT) */}
            {/* ======================================================== */}
            {activeTab === "reports" && (
              <div className="space-y-6">
                <div className="no-print flex flex-wrap items-center gap-2 border-b border-zinc-800 pb-3">
                  {(
                    [
                      { id: "audit-logs", label: "Audit Trail" },
                      { id: "tests", label: "Test Analytics" },
                      { id: "curriculum", label: "Curriculum Matrix" },
                      { id: "custom-content", label: "Custom & AI Lessons" },
                      { id: "worksheets", label: "Worksheets & Print" },
                    ] as { id: ReportsSubTab; label: string }[]
                  ).map((sub) => (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => setReportsSubTab(sub.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-colors whitespace-nowrap ${
                        reportsSubTab === sub.id
                          ? "bg-emerald-600 text-white"
                          : "bg-zinc-900 text-zinc-300 hover:bg-zinc-800"
                      }`}
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>

                {reportsSubTab === "audit-logs" && (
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
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 p-4 rounded-2xl bg-zinc-950 border border-zinc-800">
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
                      Verification Status
                    </label>
                    <select
                      value={auditVerificationFilter}
                      onChange={(e) => setAuditVerificationFilter(e.target.value as any)}
                      className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                    >
                      <option value="all">All Statuses</option>
                      <option value="flagged">Needs Review / Flagged</option>
                      <option value="verified">Auto-Verified Work</option>
                      <option value="reviewed">Admin Approved</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] font-mono uppercase text-zinc-400 block mb-1">
                      Search Logs
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Search title, details, or notes..."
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
                    combinedAuditLogs.map((log) => {
                      const focusSecs = typeof log.activeSeconds === "number" ? log.activeSeconds : null;
                      const switches = typeof log.tabSwitches === "number" ? log.tabSwitches : null;
                      const isFlagged = log.verificationStatus === "flagged";
                      const isApproved = Boolean(log.adminApproved || log.verificationStatus === "reviewed");

                      return (
                        <Card
                          key={log.id}
                          className="bg-zinc-950 border-zinc-800 hover:border-zinc-700 transition-colors shadow-md"
                        >
                          <CardContent className="p-4 flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                            <div className="flex items-start gap-3 min-w-0 flex-1">
                              <span className="w-9 h-9 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0 text-emerald-400">
                                {log.activityType === "test" ? (
                                  <FileCheck2 className="w-4 h-4 text-indigo-400" />
                                ) : log.activityType === "quiz" ? (
                                  <Award className="w-4 h-4 text-cyan-400" />
                                ) : log.activityType === "flashcard" ? (
                                  <Sparkles className="w-4 h-4 text-amber-400" />
                                ) : log.activityType === "worksheet" ? (
                                  <Printer className="w-4 h-4 text-emerald-400" />
                                ) : (
                                  <BookOpen className="w-4 h-4 text-emerald-400" />
                                )}
                              </span>
                              <div className="min-w-0 flex-1 space-y-1.5">
                                <div className="flex flex-wrap items-center gap-2 text-xs">
                                  <h3 className="text-sm font-semibold text-white">
                                    {log.title}
                                  </h3>
                                  <span className="text-zinc-500">·</span>
                                  <span className="font-mono text-zinc-400 uppercase text-[11px]">
                                    {log.subjectId}
                                  </span>
                                  <span className="text-zinc-500">·</span>
                                  <span
                                    className={`inline-flex items-center gap-1 font-medium text-[11px] ${
                                      isFlagged
                                        ? "text-amber-400"
                                        : isApproved
                                          ? "text-emerald-400"
                                          : "text-cyan-400"
                                    }`}
                                  >
                                    {isFlagged ? (
                                      <AlertCircle className="w-3.5 h-3.5" />
                                    ) : (
                                      <CheckCircle2 className="w-3.5 h-3.5" />
                                    )}
                                    <span>
                                      {isApproved
                                        ? "Admin Approved"
                                        : isFlagged
                                          ? "Needs Review"
                                          : "Verified Work"}
                                    </span>
                                  </span>
                                </div>

                                <p className="text-xs text-zinc-300 leading-relaxed">
                                  {log.detail || "Student completed session with recorded progress."}
                                </p>

                                {/* Proof-of-work telemetry line */}
                                {(focusSecs !== null || switches !== null || log.verificationBadge) && (
                                  <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono tabular-nums text-zinc-400 pt-0.5">
                                    {focusSecs !== null && (
                                      <span>
                                        Active focus: {Math.floor(focusSecs / 60)}m{" "}
                                        {String(focusSecs % 60).padStart(2, "0")}s
                                      </span>
                                    )}
                                    {switches !== null && (
                                      <span className={switches > 2 ? "text-amber-400" : "text-zinc-400"}>
                                        Tab switches: {switches}
                                      </span>
                                    )}
                                    {log.verificationBadge && (
                                      <span className="text-zinc-500">{log.verificationBadge}</span>
                                    )}
                                  </div>
                                )}

                                {/* Marie's own written work / reflection */}
                                {log.studentWorkNotes && (
                                  <div className="mt-2 p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-xs text-zinc-200">
                                    <span className="text-[11px] font-medium text-zinc-400 block mb-0.5">
                                      Student Reflection:
                                    </span>
                                    “{log.studentWorkNotes}”
                                  </div>
                                )}

                                {/* Existing Admin Feedback */}
                                {log.adminFeedback && (
                                  <div className="mt-2 p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-800/50 text-xs text-emerald-200">
                                    <span className="text-[11px] font-medium text-emerald-400 block mb-0.5">
                                      Educator Sign-Off Note:
                                    </span>
                                    {log.adminFeedback}
                                  </div>
                                )}
                              </div>
                            </div>

                            <div className="flex flex-col items-stretch lg:items-end justify-between gap-2.5 shrink-0 lg:w-64">
                              <div className="flex items-center justify-between lg:flex-col lg:items-end gap-1">
                                {log.minutesSpent ? (
                                  <p className="text-xs font-mono tabular-nums text-emerald-400 font-medium">
                                    {log.minutesSpent} mins logged
                                  </p>
                                ) : null}
                                <p className="text-[11px] text-zinc-500 font-mono tabular-nums">
                                  {new Date(log.timestamp).toLocaleString([], {
                                    month: "short",
                                    day: "numeric",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  })}
                                </p>
                              </div>

                              <input
                                type="text"
                                value={feedbackByLogId[log.id] ?? ""}
                                onChange={(e) =>
                                  setFeedbackByLogId((prev) => ({
                                    ...prev,
                                    [log.id]: e.target.value,
                                  }))
                                }
                                placeholder="Optional feedback for Marie..."
                                className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-[11px] text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500"
                              />

                              <div className="flex items-center justify-end gap-1.5">
                                <Button
                                  type="button"
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleVerifyAuditLog(log.id, "reviewed")}
                                  className={`h-7 px-2.5 text-[11px] border-zinc-800 ${
                                    isApproved
                                      ? "bg-emerald-950/70 text-emerald-300 border-emerald-800"
                                      : "bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white"
                                  }`}
                                >
                                  <Check className="w-3 h-3 mr-1" />
                                  {isApproved ? "Signed Off" : "Approve"}
                                </Button>
                                <Button
                                  type="button"
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => handleVerifyAuditLog(log.id, "flagged")}
                                  className={`h-7 px-2 text-[11px] ${
                                    isFlagged
                                      ? "text-amber-300 bg-amber-950/40"
                                      : "text-zinc-400 hover:text-amber-300 hover:bg-zinc-900"
                                  }`}
                                >
                                  Flag
                                </Button>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })
                  )}
                </div>
              </div>
                )}

                {reportsSubTab === "curriculum" && (
                  <AdminCurriculumManagerTab
                    topics={effectiveTopics}
                    lessons={effectiveLessons}
                    persistedTopics={persistedCurriculumTopics ?? []}
                    persistedLessons={persistedCurriculumLessons ?? []}
                    progress={progress}
                    students={students}
                    planners={studentPlanners}
                    auditLogs={combinedAuditLogs}
                    adminEmail={adminUser?.email || SUPERADMIN_EMAIL}
                    onSaveTopic={async (topic) =>
                      onSaveCurriculumTopic ? onSaveCurriculumTopic(topic) : topic
                    }
                    onDeleteTopic={async (id) => {
                      if (onDeleteCurriculumTopic) await onDeleteCurriculumTopic(id);
                    }}
                    onSaveLesson={async (lesson) =>
                      onSaveCurriculumLesson ? onSaveCurriculumLesson(lesson) : lesson
                    }
                    onDeleteLesson={async (id) => {
                      if (onDeleteCurriculumLesson) await onDeleteCurriculumLesson(id);
                    }}
                    onSavePlanner={upsertStudentPlanner}
                    onNotifyStudent={async (studentId, title, message, actionSection) => {
                      await createStudentNotification({
                        studentId,
                        title,
                        message,
                        type: "planner_update",
                        actionSection: actionSection || "planner",
                      });
                    }}
                    onShowToast={showToast}
                  />
                )}

                {reportsSubTab === "custom-content" && (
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

                {reportsSubTab === "tests" && (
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

                {reportsSubTab === "worksheets" && (() => {
              const selectedWsSubject = getSubjectById(wsSubjectId);
              const isWsSaved = progress.savedWorksheets.some((w) => w.id === activeWorksheet.id);
              return (
                <div className="space-y-6">
                  <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-bold text-white tracking-tight">
                        Printable Worksheets & Classroom Sheets
                      </h2>
                      <p className="text-xs text-zinc-400 mt-1">
                        Generate, save to Marie’s library, or print clean paper worksheets with optional answer keys.
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setWsShowAnswerKey((v) => !v)}
                        className="bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-zinc-200 text-xs gap-1.5"
                      >
                        {wsShowAnswerKey ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        <span>{wsShowAnswerKey ? "Hide Answer Key" : "Show Answer Key"}</span>
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => window.print()}
                        className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs gap-1.5"
                      >
                        <Printer className="w-3.5 h-3.5" />
                        <span>Print Worksheet</span>
                      </Button>
                    </div>
                  </div>

                  {/* Generator Controls */}
                  <Card className="no-print bg-zinc-950 border-zinc-800 text-zinc-100">
                    <CardContent className="p-4 sm:p-5">
                      <form onSubmit={handleGenerateAdminWorksheet} className="space-y-4">
                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                          <div>
                            <label className="text-[11px] font-mono uppercase text-zinc-400 block mb-1">
                              Subject
                            </label>
                            <select
                              value={wsSubjectId}
                              onChange={(e) => {
                                setWsSubjectId(e.target.value as SubjectId);
                                setWsUnitId("all");
                              }}
                              className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                            >
                              {SUBJECTS.map((s) => (
                                <option key={s.id} value={s.id}>
                                  {s.name}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="text-[11px] font-mono uppercase text-zinc-400 block mb-1">
                              Unit
                            </label>
                            <select
                              value={wsUnitId}
                              onChange={(e) => setWsUnitId(e.target.value)}
                              className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                            >
                              <option value="all">All {selectedWsSubject.name} Units</option>
                              {selectedWsSubject.units.map((u) => (
                                <option key={u.id} value={u.id}>
                                  {u.title}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="text-[11px] font-mono uppercase text-zinc-400 block mb-1">
                              Difficulty
                            </label>
                            <select
                              value={wsDifficulty}
                              onChange={(e) => setWsDifficulty(e.target.value as Difficulty | "mixed")}
                              className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                            >
                              <option value="mixed">Mixed</option>
                              <option value="foundational">Foundational</option>
                              <option value="grade-level">Grade-Level</option>
                              <option value="challenge">Challenge</option>
                            </select>
                          </div>

                          <div>
                            <label className="text-[11px] font-mono uppercase text-zinc-400 block mb-1">
                              Questions (3–12)
                            </label>
                            <input
                              type="number"
                              min={3}
                              max={12}
                              value={wsQuestionCount}
                              onChange={(e) => setWsQuestionCount(Number(e.target.value))}
                              className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-white text-xs tabular-nums focus:outline-none focus:border-emerald-500"
                            />
                          </div>

                          <div>
                            <label className="text-[11px] font-mono uppercase text-zinc-400 block mb-1">
                              Student Name
                            </label>
                            <input
                              type="text"
                              value={wsStudentName}
                              onChange={(e) => setWsStudentName(e.target.value)}
                              placeholder="Marie"
                              className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                            />
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                          <span className="text-xs text-zinc-400">{activeWorksheet.sourceNote}</span>
                          <div className="flex flex-wrap items-center gap-2">
                            <Button
                              type="submit"
                              size="sm"
                              className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs gap-1.5"
                            >
                              <FileText className="w-3.5 h-3.5" />
                              <span>Generate Worksheet</span>
                            </Button>
                            {onSaveWorksheet && (
                              <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                disabled={isWsSaved}
                                onClick={() => {
                                  onSaveWorksheet(activeWorksheet);
                                  showToast("Saved worksheet to Marie's library.");
                                }}
                                className="bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-zinc-200 text-xs gap-1.5"
                              >
                                <BookmarkCheck className="w-3.5 h-3.5 text-emerald-400" />
                                <span>{isWsSaved ? "Saved for Marie" : "Save to Library"}</span>
                              </Button>
                            )}
                            <Button
                              type="button"
                              size="sm"
                              variant="outline"
                              onClick={() => handleDownloadWorksheetTxt(activeWorksheet)}
                              className="bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-zinc-200 text-xs gap-1.5"
                            >
                              <Download className="w-3.5 h-3.5 text-cyan-400" />
                              <span>Download .txt</span>
                            </Button>
                          </div>
                        </div>
                      </form>
                    </CardContent>
                  </Card>

                  {/* Printable Paper Preview */}
                  <section
                    aria-label="Printable classroom worksheet"
                    className="print-sheet bg-white text-slate-900 rounded-2xl border border-zinc-800 p-8 sm:p-10 space-y-6"
                  >
                    <div className="border-b-2 border-slate-800 pb-4 space-y-3">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-xs font-semibold tracking-wide text-slate-600">
                          Marie’s Study Plan · Grade 7 Practice Sheet
                        </span>
                        <span className="text-xs text-slate-600 capitalize">
                          Level: {activeWorksheet.difficulty.replace("-", " ")}
                        </span>
                      </div>
                      <h3 className="font-bold text-2xl text-slate-900">
                        {activeWorksheet.title}
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-sm">
                        <div className="border-b border-slate-400 pb-1">
                          <span className="font-semibold">Name:</span> {activeWorksheet.studentNameLine}
                        </div>
                        <div className="border-b border-slate-400 pb-1">
                          <span className="font-semibold">Date:</span> __________________________
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-3.5">
                      <strong className="font-semibold text-slate-900">Instructions:</strong>{" "}
                      {activeWorksheet.instructions}
                    </p>

                    <ol className="space-y-6">
                      {activeWorksheet.questions.map((q) => (
                        <li key={q.number} className="print-avoid-break space-y-3">
                          <div className="flex items-baseline justify-between gap-2">
                            <p className="font-medium text-base text-slate-900">
                              <span className="font-bold mr-1.5">{q.number}.</span>
                              {q.prompt}
                            </p>
                            <span className="text-xs text-slate-500 shrink-0">{q.topicLabel}</span>
                          </div>

                          {q.type === "multiple-choice" && q.options && (
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pl-6 text-sm text-slate-800">
                              {q.options.map((opt, idx) => (
                                <li key={idx} className="flex items-start gap-2">
                                  <span className="inline-block w-4 h-4 rounded-full border border-slate-500 shrink-0 mt-0.5" />
                                  <span>
                                    <strong>{String.fromCharCode(65 + idx)}.</strong> {opt}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          )}

                          {q.type === "true-false" && (
                            <div className="flex items-center gap-8 pl-6 text-sm text-slate-800">
                              <span className="inline-flex items-center gap-2">
                                <span className="inline-block w-4 h-4 rounded-full border border-slate-500" />
                                <span>True</span>
                              </span>
                              <span className="inline-flex items-center gap-2">
                                <span className="inline-block w-4 h-4 rounded-full border border-slate-500" />
                                <span>False</span>
                              </span>
                            </div>
                          )}

                          {q.type === "matching" && q.pairs && (
                            <div className="pl-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-slate-800">
                              <div className="space-y-2">
                                {q.pairs.map((p, i) => (
                                  <div key={p.left} className="flex items-center gap-2">
                                    <span className="w-8 border-b border-slate-500 inline-block text-center">
                                      &nbsp;
                                    </span>
                                    <span>
                                      {i + 1}. {p.left}
                                    </span>
                                  </div>
                                ))}
                              </div>
                              <div className="space-y-2">
                                {[...q.pairs]
                                  .sort((a, b) => a.right.localeCompare(b.right))
                                  .map((p, i) => (
                                    <div key={p.right}>
                                      <strong>{String.fromCharCode(65 + i)}.</strong> {p.right}
                                    </div>
                                  ))}
                              </div>
                            </div>
                          )}

                          {q.writingLines > 0 && (
                            <div className="pl-6 space-y-5 pt-2" aria-hidden="true">
                              {Array.from({ length: q.writingLines }).map((_, lineIdx) => (
                                <div key={lineIdx} className="border-b border-slate-400 h-5" />
                              ))}
                            </div>
                          )}
                        </li>
                      ))}
                    </ol>

                    {wsShowAnswerKey && (
                      <div className="print-page-break border-t-2 border-dashed border-slate-300 pt-6 mt-8 space-y-4">
                        <div className="flex items-center justify-between">
                          <h4 className="font-bold text-lg text-slate-900">
                            Answer Key — {activeWorksheet.title}
                          </h4>
                          <span className="text-xs text-slate-500">Educator & Self-Check Reference</span>
                        </div>
                        <ol className="space-y-2.5 text-sm text-slate-800">
                          {activeWorksheet.questions.map((q) => (
                            <li key={q.number}>
                              <p>
                                <strong className="text-slate-900">{q.number}. {q.answerText}</strong>
                              </p>
                              <p className="text-xs text-slate-600">{q.explanation}</p>
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}
                  </section>

                  {/* Saved Worksheets Library */}
                  {progress.savedWorksheets.length > 0 && (
                    <Card className="no-print bg-zinc-950 border-zinc-800 text-zinc-100">
                      <CardHeader>
                        <CardTitle className="text-sm font-semibold text-white">
                          Marie’s Saved Worksheets ({progress.savedWorksheets.length})
                        </CardTitle>
                        <CardDescription className="text-xs text-zinc-400">
                          Open or directly print any worksheet saved in Marie’s study library.
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="divide-y divide-zinc-900">
                        {progress.savedWorksheets.map((ws) => (
                          <div
                            key={ws.id}
                            className="py-3 first:pt-0 last:pb-0 flex flex-wrap items-center justify-between gap-3"
                          >
                            <div>
                              <p className="text-xs font-semibold text-white">{ws.title}</p>
                              <p className="text-[11px] text-zinc-400 tabular-nums">
                                {ws.questions.length} questions · Saved {new Date(ws.createdAt).toLocaleDateString()}
                              </p>
                            </div>
                            <div className="flex items-center gap-2">
                              <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                onClick={() => setActiveWorksheet(ws)}
                                className="h-7 px-3 text-[11px] bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-zinc-200"
                              >
                                Preview
                              </Button>
                              <Button
                                type="button"
                                size="sm"
                                onClick={() => {
                                  setActiveWorksheet(ws);
                                  window.requestAnimationFrame(() => window.print());
                                }}
                                className="h-7 px-3 text-[11px] bg-emerald-600 hover:bg-emerald-500 text-white gap-1"
                              >
                                <Printer className="w-3 h-3" />
                                <span>Print</span>
                              </Button>
                              {onDeleteWorksheet && (
                                <Button
                                  type="button"
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => onDeleteWorksheet(ws.id)}
                                  className="h-7 px-2 text-zinc-500 hover:text-rose-400 hover:bg-rose-950/30"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </Button>
                              )}
                            </div>
                          </div>
                        ))}
                      </CardContent>
                    </Card>
                  )}
                </div>
              );
            })()}
              </div>
            )}
          </main>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}

export default App1;
