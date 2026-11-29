"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  MailCheck,
  Search,
  Trash2,
  UserPlus,
  Users,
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
  isValidEmailAddress,
  normalizeEmail,
  type StudentAccount,
  type StudentPlanner,
  type TrackedEmailAccount,
} from "@/src/utils/plannerEngine";
import { SUPERADMIN_EMAIL } from "@/src/lib/firebase";

interface AdminStudentManagementTabProps {
  students: StudentAccount[];
  planners: StudentPlanner[];
  trackedEmails: TrackedEmailAccount[];
  adminEmail: string;
  onSaveStudent: (student: StudentAccount) => Promise<void>;
  onDeleteStudent: (studentId: string) => Promise<void>;
  onOpenPlannerForStudent: (studentId: string) => void;
  onOpenEmailTrackingForStudent: (student: StudentAccount) => void;
  onShowToast: (msg: string) => void;
}

export function AdminStudentManagementTab({
  students,
  planners,
  trackedEmails,
  adminEmail,
  onSaveStudent,
  onDeleteStudent,
  onOpenPlannerForStudent,
  onOpenEmailTrackingForStudent,
  onShowToast,
}: AdminStudentManagementTabProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [grade, setGrade] = useState("Grade 7");
  const [isSaving, setIsSaving] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const authorizedStudents = useMemo(() => {
    const cleanAdmin = normalizeEmail(adminEmail);
    const isSuper = cleanAdmin === normalizeEmail(SUPERADMIN_EMAIL);
    return students.filter((s) => {
      if (isSuper) return true;
      return (
        !s.authorizedAdminEmails?.length ||
        s.authorizedAdminEmails.map(normalizeEmail).includes(cleanAdmin)
      );
    });
  }, [students, adminEmail]);

  const filteredStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return authorizedStudents;
    return authorizedStudents.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        s.grade.toLowerCase().includes(q),
    );
  }, [authorizedStudents, searchQuery]);

  const handleAddStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      onShowToast("Enter the student's full name.");
      return;
    }
    if (!isValidEmailAddress(email)) {
      onShowToast("Enter a valid student email address.");
      return;
    }

    const cleanEmail = normalizeEmail(email);
    const slug =
      name
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") || `student-${Date.now()}`;
    const studentId = students.some((s) => s.studentId === slug)
      ? `${slug}-${Date.now().toString(36).slice(-4)}`
      : slug;
    const now = new Date().toISOString();

    setIsSaving(true);
    try {
      await onSaveStudent({
        id: studentId,
        studentId,
        name: name.trim(),
        email: cleanEmail,
        grade: grade.trim() || "Grade 7",
        status: "active",
        authorizedAdminEmails: Array.from(
          new Set([normalizeEmail(adminEmail), normalizeEmail(SUPERADMIN_EMAIL)]),
        ),
        createdAt: now,
        updatedAt: now,
      });
      setName("");
      setEmail("");
      setGrade("Grade 7");
      onShowToast(`Added student ${name.trim()} (${cleanEmail}).`);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white tracking-tight">Student Management</h2>
        <p className="text-xs text-zinc-400 mt-1">
          Manage registered student profiles, assign personalized study planners, and control email tracking eligibility.
        </p>
      </div>

      {/* Register Student Form */}
      <Card className="bg-zinc-950 border-zinc-800 text-zinc-100 shadow-lg">
        <CardHeader>
          <CardTitle className="text-sm font-semibold text-white flex items-center gap-2">
            <UserPlus className="w-4 h-4 text-emerald-400" aria-hidden="true" />
            <span>Register Student Account</span>
          </CardTitle>
          <CardDescription className="text-xs text-zinc-400">
            Student profiles only store contact details and educator authorization—never passwords.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAddStudent} className="grid gap-4 sm:grid-cols-4 items-end">
            <div className="space-y-1.5">
              <label htmlFor="stu-name" className="text-xs font-medium text-zinc-300">
                Student Name
              </label>
              <input
                id="stu-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Alex Rivera"
                className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="sm:col-span-2 space-y-1.5">
              <label htmlFor="stu-email" className="text-xs font-medium text-zinc-300">
                Student Email Address
              </label>
              <input
                id="stu-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="alex.student@gmail.com"
                className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 text-xs focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="flex gap-2">
              <div className="flex-1 space-y-1.5">
                <label htmlFor="stu-grade" className="text-xs font-medium text-zinc-300">
                  Grade
                </label>
                <input
                  id="stu-grade"
                  type="text"
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  placeholder="Grade 7"
                  className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                />
              </div>
              <Button
                type="submit"
                disabled={isSaving}
                className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs rounded-xl px-4 h-9 whitespace-nowrap shrink-0"
              >
                {isSaving ? "Adding..." : "Add Student"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Searchable Students List */}
      <Card className="bg-zinc-950 border-zinc-800 text-zinc-100 shadow-lg">
        <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-zinc-900 pb-4">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-emerald-400" aria-hidden="true" />
            <div>
              <CardTitle className="text-sm font-semibold text-white">
                Registered Students ({filteredStudents.length})
              </CardTitle>
              <CardDescription className="text-xs text-zinc-400">
                Select any student to create a 180-min daily planner or manage email tracking.
              </CardDescription>
            </div>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-2.5" aria-hidden="true" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name, email, grade..."
              className="w-full pl-8 pr-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 text-xs focus:outline-none focus:border-emerald-500"
            />
          </div>
        </CardHeader>

        <CardContent className="p-0 divide-y divide-zinc-900">
          {filteredStudents.length === 0 ? (
            <div className="p-8 text-center text-xs text-zinc-500">
              No student profiles matched your search.
            </div>
          ) : (
            filteredStudents.map((student) => {
              const planner = planners.find((p) => p.studentId === student.studentId);
              const tracked = trackedEmails.find(
                (t) => t.studentId === student.studentId || t.email === student.email,
              );
              const isConfirming = confirmDeleteId === student.studentId;

              return (
                <div
                  key={student.studentId}
                  className="p-4 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-zinc-900/35 transition-colors"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-sm font-semibold text-white">{student.name}</h3>
                      <span className="text-xs text-zinc-400 font-mono">{student.email}</span>
                      <span className="text-xs text-zinc-500">{student.grade}</span>
                      <button
                        type="button"
                        onClick={() =>
                          onSaveStudent({
                            ...student,
                            status: student.status === "active" ? "needs-support" : "active",
                          })
                        }
                        className={`inline-flex items-center gap-1 text-[11px] font-medium ${
                          student.status === "needs-support"
                            ? "text-amber-400 hover:text-amber-300"
                            : "text-emerald-400 hover:text-emerald-300"
                        }`}
                      >
                        {student.status === "needs-support" ? (
                          <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>
                          {student.status === "needs-support" ? "Needs Support" : "On Track"}
                        </span>
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400 tabular-nums">
                      <span>
                        Planner:{" "}
                        <strong className="text-zinc-200 font-medium">
                          {planner
                            ? `${planner.totalDailyMinutes}/180 min/day (${planner.status})`
                            : "Not Assigned"}
                        </strong>
                      </span>
                      <span>
                        Email Tracking:{" "}
                        <strong className="text-zinc-200 font-medium">
                          {tracked ? tracked.status : "Not Selected"}
                        </strong>
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => onOpenPlannerForStudent(student.studentId)}
                      className="bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-zinc-200 text-xs gap-1.5 whitespace-nowrap"
                    >
                      <CalendarClock className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                      <span>{planner ? "Edit Planner" : "Assign Planner"}</span>
                    </Button>

                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => onOpenEmailTrackingForStudent(student)}
                      className="bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-zinc-200 text-xs gap-1.5 whitespace-nowrap"
                    >
                      <MailCheck className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                      <span>Email Tracking</span>
                    </Button>

                    {student.studentId !== "marie" &&
                      (isConfirming ? (
                        <div className="flex items-center gap-1.5">
                          <Button
                            type="button"
                            size="sm"
                            onClick={async () => {
                              await onDeleteStudent(student.studentId);
                              setConfirmDeleteId(null);
                              onShowToast(`Removed student ${student.name}.`);
                            }}
                            className="bg-rose-700 hover:bg-rose-600 text-white text-xs h-8 px-2.5 whitespace-nowrap"
                          >
                            Confirm
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            onClick={() => setConfirmDeleteId(null)}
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
                          onClick={() => setConfirmDeleteId(student.studentId)}
                          aria-label={`Remove student ${student.name}`}
                          className="text-zinc-500 hover:text-rose-400 hover:bg-rose-950/30 h-8 px-2"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </Button>
                      ))}
                  </div>
                </div>
              );
            })
          )}
        </CardContent>
      </Card>
    </div>
  );
}
