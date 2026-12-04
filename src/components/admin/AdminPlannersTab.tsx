"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  Edit3,
  PauseCircle,
  PlayCircle,
  Plus,
  Save,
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
import { SUBJECTS } from "@/src/data/curriculum";
import {
  MAX_DAILY_STUDY_MINUTES,
  getSubjectDisplayName,
  validateDailyAllocations,
  type PlannerTask,
  type StudentAccount,
  type StudentPlanner,
  type SubjectAllocation,
  type WeeklyGoal,
} from "@/src/utils/plannerEngine";

interface AdminPlannersTabProps {
  students: StudentAccount[];
  planners: StudentPlanner[];
  adminEmail: string;
  initialStudentId?: string;
  onSavePlanner: (planner: StudentPlanner) => Promise<StudentPlanner>;
  onDeletePlanner: (plannerId: string) => Promise<void>;
  onNotifyStudent: (
    studentId: string,
    title: string,
    message: string,
    actionSection?: "planner" | "goals",
  ) => Promise<void>;
  onShowToast: (msg: string) => void;
}

export function AdminPlannersTab({
  students,
  planners,
  adminEmail,
  initialStudentId,
  onSavePlanner,
  onDeletePlanner,
  onNotifyStudent,
  onShowToast,
}: AdminPlannersTabProps) {
  const todayKey = new Date().toISOString().slice(0, 10);
  const twoWeeksOut = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    return d.toISOString().slice(0, 10);
  }, []);

  const [selectedStudentId, setSelectedStudentId] = useState<string>(
    initialStudentId || students[0]?.studentId || "marie",
  );
  const [editingPlannerId, setEditingPlannerId] = useState<string | null>(null);
  const [title, setTitle] = useState("Personalized Daily Study Plan");
  const [status, setStatus] = useState<"active" | "paused" | "completed">("active");
  const [startDate, setStartDate] = useState(todayKey);
  const [endDate, setEndDate] = useState(twoWeeksOut);
  const [allocations, setAllocations] = useState<SubjectAllocation[]>([
    { subjectId: "mathematics", subjectName: "Mathematics", dailyMinutes: 45 },
    { subjectId: "science", subjectName: "Science", dailyMinutes: 30 },
    { subjectId: "english", subjectName: "English Language Arts", dailyMinutes: 30 },
    { subjectId: "computer-science", subjectName: "Computer Science", dailyMinutes: 45 },
    { subjectId: "french", subjectName: "French", dailyMinutes: 30 },
  ]);
  const [tasks, setTasks] = useState<PlannerTask[]>([]);
  const [weeklyGoals, setWeeklyGoals] = useState<WeeklyGoal[]>([
    {
      id: "wg-default-1",
      title: "Complete 5 Daily Study Schedules",
      targetSessions: 5,
      targetMinutes: 600,
      completedSessions: 0,
    },
  ]);

  // Add Subject Allocation State
  const [newAllocSubjectId, setNewAllocSubjectId] = useState<string>("biology");
  const [newAllocMinutes, setNewAllocMinutes] = useState<number>(30);

  // Add Task State
  const [taskSubjectId, setTaskSubjectId] = useState<string>("mathematics");
  const [taskTitle, setTaskTitle] = useState("");
  const [taskObjective, setTaskObjective] = useState("");
  const [taskDuration, setTaskDuration] = useState<number>(30);
  const [taskDueDate, setTaskDueDate] = useState(todayKey);

  // Add Weekly Goal State
  const [goalTitle, setGoalTitle] = useState("");
  const [goalSessions, setGoalSessions] = useState<number>(4);
  const [goalMinutes, setGoalMinutes] = useState<number>(180);

  const [isSaving, setIsSaving] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const loadPlannerIntoEditor = (p: StudentPlanner) => {
    setEditingPlannerId(p.id);
    setSelectedStudentId(p.studentId);
    setTitle(p.title);
    setStatus(p.status);
    setStartDate(p.startDate);
    setEndDate(p.endDate);
    setAllocations(p.subjectAllocations.map((a) => ({ ...a })));
    setTasks(p.tasks.map((t) => ({ ...t })));
    setWeeklyGoals(p.weeklyGoals.map((g) => ({ ...g })));
  };

  const [hydratedKey, setHydratedKey] = useState<string>("");

  useEffect(() => {
    const targetId = initialStudentId || selectedStudentId;
    if (!targetId) return;
    const existing = planners.find((p) => p.studentId === targetId);
    const key = `${targetId}::${existing?.id || "none"}`;
    if (initialStudentId && initialStudentId !== selectedStudentId) {
      setSelectedStudentId(initialStudentId);
    }
    if (existing && hydratedKey !== key && editingPlannerId === null) {
      loadPlannerIntoEditor(existing);
      setHydratedKey(key);
    }
  }, [initialStudentId, selectedStudentId, planners, hydratedKey, editingPlannerId]);

  const validation = useMemo(
    () => validateDailyAllocations(allocations, startDate, endDate),
    [allocations, startDate, endDate],
  );

  const handleSelectStudentChange = (newStudentId: string) => {
    setSelectedStudentId(newStudentId);
    const existing = planners.find((p) => p.studentId === newStudentId);
    if (existing) {
      loadPlannerIntoEditor(existing);
    } else {
      setEditingPlannerId(null);
      const stu = students.find((s) => s.studentId === newStudentId);
      setTitle(`${stu?.name || "Student"}'s Personalized Study Plan`);
      setStatus("active");
      setStartDate(todayKey);
      setEndDate(twoWeeksOut);
      setTasks([]);
    }
  };

  const handleUpdateAllocationMinutes = (index: number, minutes: number) => {
    setAllocations((prev) =>
      prev.map((item, idx) =>
        idx === index ? { ...item, dailyMinutes: Math.max(0, Math.round(minutes || 0)) } : item,
      ),
    );
  };

  const handleAddSubjectAllocation = () => {
    if (allocations.some((a) => a.subjectId === newAllocSubjectId)) {
      onShowToast("That subject is already in today's distribution table.");
      return;
    }
    const mins = Math.max(5, Math.round(newAllocMinutes || 15));
    setAllocations((prev) => [
      ...prev,
      {
        subjectId: newAllocSubjectId,
        subjectName: getSubjectDisplayName(newAllocSubjectId),
        dailyMinutes: mins,
      },
    ]);
  };

  const handleAddTask = () => {
    if (!taskTitle.trim()) {
      onShowToast("Enter a study task title.");
      return;
    }
    setTasks((prev) => [
      ...prev,
      {
        id: `ptask-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        subjectId: taskSubjectId,
        subjectName: getSubjectDisplayName(taskSubjectId),
        title: taskTitle.trim(),
        learningObjective:
          taskObjective.trim() || "Complete assigned topic exercises and self-check.",
        durationMinutes: Math.max(5, Math.min(180, Math.round(taskDuration || 30))),
        scheduledDate: startDate || todayKey,
        dueDate: taskDueDate || endDate,
        completed: false,
      },
    ]);
    setTaskTitle("");
    setTaskObjective("");
  };

  const handleAddWeeklyGoal = () => {
    if (!goalTitle.trim()) {
      onShowToast("Enter a weekly study goal description.");
      return;
    }
    setWeeklyGoals((prev) => [
      ...prev,
      {
        id: `wgoal-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        title: goalTitle.trim(),
        targetSessions: Math.max(1, Math.round(goalSessions || 3)),
        targetMinutes: Math.max(15, Math.round(goalMinutes || 120)),
        completedSessions: 0,
      },
    ]);
    setGoalTitle("");
  };

  const handleSavePlannerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validation.valid) {
      onShowToast(validation.error || "Please resolve daily study duration limits.");
      return;
    }
    const student =
      students.find((s) => s.studentId === selectedStudentId) || students[0];
    const plannerId = editingPlannerId || `planner-${student?.studentId || selectedStudentId}`;
    const now = new Date().toISOString();

    setIsSaving(true);
    try {
      const saved = await onSavePlanner({
        id: plannerId,
        studentId: student?.studentId || selectedStudentId,
        studentName: student?.name || "Marie",
        studentEmail: student?.email,
        title: title.trim() || "Personalized Daily Study Plan",
        status,
        startDate,
        endDate,
        maxDailyMinutes: MAX_DAILY_STUDY_MINUTES,
        totalDailyMinutes: validation.totalMinutes,
        subjectAllocations: allocations,
        tasks,
        weeklyGoals,
        assignedBy: adminEmail,
        createdAt: planners.find((p) => p.id === plannerId)?.createdAt || now,
        updatedAt: now,
        lastUpdatedSummary: `Updated ${validation.totalMinutes} min/day across ${allocations.length} subjects (${tasks.length} tasks).`,
      });
      setEditingPlannerId(saved.id);
      await onNotifyStudent(
        saved.studentId,
        "Study Planner Updated",
        `Your educator updated "${saved.title}" (${saved.totalDailyMinutes} min/day across ${saved.subjectAllocations.length} subjects).`,
        "planner",
      );
      onShowToast(`Saved planner for ${saved.studentName} (${saved.totalDailyMinutes}/180 min/day).`);
    } catch (err: any) {
      onShowToast(err?.message || "Failed to save study planner.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleTogglePlannerPause = async (planner: StudentPlanner) => {
    const nextStatus = planner.status === "paused" ? "active" : "paused";
    const updated = await onSavePlanner({
      ...planner,
      status: nextStatus,
      lastUpdatedSummary:
        nextStatus === "paused" ? "Planner paused by educator." : "Planner resumed by educator.",
    });
    await onNotifyStudent(
      updated.studentId,
      nextStatus === "paused" ? "Study Planner Paused" : "Study Planner Resumed",
      `Your planner "${updated.title}" is now ${nextStatus}.`,
      "planner",
    );
    onShowToast(`${updated.studentName}'s planner marked ${nextStatus}.`);
  };

  const budgetPercent = Math.min(
    100,
    Math.round((validation.totalMinutes / MAX_DAILY_STUDY_MINUTES) * 100),
  );
  const isOverLimit = validation.totalMinutes > MAX_DAILY_STUDY_MINUTES;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white tracking-tight">
          Student Planners & Daily Study Goals
        </h2>
        <p className="text-xs text-zinc-400 mt-1">
          Assign personalized daily study plans, distribute up to 180 minutes (3 hours) per day across subjects, and set weekly goals.
        </p>
      </div>

      {/* Planner Editor Card */}
      <Card className="bg-zinc-950 border-zinc-800 text-zinc-100 shadow-lg">
        <CardHeader className="border-b border-zinc-900 pb-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <CardTitle className="text-sm font-semibold text-white flex items-center gap-2">
                <CalendarClock className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                <span>
                  {editingPlannerId ? "Edit Assigned Study Planner" : "Create Student Study Planner"}
                </span>
              </CardTitle>
              <CardDescription className="text-xs text-zinc-400 mt-0.5">
                Daily maximum is strictly capped at 180 minutes (3 hours). Students cannot override admin goals.
              </CardDescription>
            </div>
            <div className="text-right tabular-nums">
              <span
                className={`text-sm font-mono font-bold ${
                  isOverLimit ? "text-rose-400" : "text-emerald-400"
                }`}
              >
                {validation.totalMinutes} / {MAX_DAILY_STUDY_MINUTES} min/day
              </span>
              <p className="text-[11px] text-zinc-400">
                {isOverLimit
                  ? `${validation.totalMinutes - MAX_DAILY_STUDY_MINUTES} min over limit`
                  : `${validation.remainingMinutes} min remaining`}
              </p>
            </div>
          </div>

          <div className="h-2 rounded-full bg-zinc-900 overflow-hidden mt-3">
            <div
              className={`h-full rounded-full transition-all ${
                isOverLimit ? "bg-rose-500" : "bg-emerald-500"
              }`}
              style={{ width: `${budgetPercent}%` }}
            />
          </div>
        </CardHeader>

        <CardContent className="p-6">
          <form onSubmit={handleSavePlannerSubmit} className="space-y-6">
            {/* Student, Title, Dates, Status */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              <div className="space-y-1.5">
                <label htmlFor="planner-student" className="text-xs font-medium text-zinc-300">
                  Student
                </label>
                <select
                  id="planner-student"
                  value={selectedStudentId}
                  onChange={(e) => handleSelectStudentChange(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                >
                  {students.map((s) => (
                    <option key={s.studentId} value={s.studentId}>
                      {s.name} ({s.grade})
                    </option>
                  ))}
                </select>
              </div>

              <div className="lg:col-span-2 space-y-1.5">
                <label htmlFor="planner-title" className="text-xs font-medium text-zinc-300">
                  Planner Title
                </label>
                <input
                  id="planner-title"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="planner-start" className="text-xs font-medium text-zinc-300">
                  Start Date
                </label>
                <input
                  id="planner-start"
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-white text-xs tabular-nums focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="planner-end" className="text-xs font-medium text-zinc-300">
                  End Date
                </label>
                <input
                  id="planner-end"
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-white text-xs tabular-nums focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            {/* Subject Time Distribution */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                  Daily Subject Time Distribution (Max 180 Minutes)
                </h3>
                <div className="flex items-center gap-2">
                  <select
                    value={newAllocSubjectId}
                    onChange={(e) => setNewAllocSubjectId(e.target.value)}
                    aria-label="Subject to add"
                    className="px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-white text-xs focus:outline-none focus:border-emerald-500"
                  >
                    {SUBJECTS.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    min={5}
                    max={180}
                    value={newAllocMinutes}
                    onChange={(e) => setNewAllocMinutes(Number(e.target.value))}
                    aria-label="Minutes for new subject"
                    className="w-20 px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-white text-xs tabular-nums focus:outline-none focus:border-emerald-500"
                  />
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={handleAddSubjectAllocation}
                    className="bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-zinc-200 text-xs h-8 whitespace-nowrap"
                  >
                    <Plus className="w-3.5 h-3.5 mr-1" aria-hidden="true" />
                    Add Subject
                  </Button>
                </div>
              </div>

              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {allocations.map((alloc, index) => (
                  <div
                    key={alloc.subjectId}
                    className="p-3 rounded-xl bg-zinc-900/70 border border-zinc-800 flex items-center justify-between gap-2"
                  >
                    <span className="text-xs font-medium text-white truncate">
                      {alloc.subjectName}
                    </span>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <input
                        type="number"
                        min={1}
                        max={180}
                        aria-label={`Daily minutes for ${alloc.subjectName}`}
                        value={alloc.dailyMinutes}
                        onChange={(e) =>
                          handleUpdateAllocationMinutes(index, Number(e.target.value))
                        }
                        className="w-16 px-2 py-1 rounded-lg bg-zinc-950 border border-zinc-700 text-white text-xs text-right tabular-nums focus:outline-none focus:border-emerald-500"
                      />
                      <span className="text-[11px] text-zinc-400">min</span>
                      <button
                        type="button"
                        aria-label={`Remove ${alloc.subjectName}`}
                        onClick={() =>
                          setAllocations((prev) => prev.filter((_, idx) => idx !== index))
                        }
                        className="p-1 text-zinc-500 hover:text-rose-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Study Tasks & Learning Objectives */}
            <div className="space-y-3 pt-2 border-t border-zinc-900">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                Study Tasks & Learning Objectives ({tasks.length})
              </h3>
              <div className="grid gap-2.5 sm:grid-cols-12 items-end p-3.5 rounded-xl bg-zinc-900/40 border border-zinc-800/80">
                <div className="sm:col-span-3 space-y-1">
                  <label className="text-[11px] text-zinc-400">Subject</label>
                  <select
                    value={taskSubjectId}
                    onChange={(e) => setTaskSubjectId(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-white text-xs"
                  >
                    {SUBJECTS.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-3 space-y-1">
                  <label className="text-[11px] text-zinc-400">Task Title</label>
                  <input
                    type="text"
                    value={taskTitle}
                    onChange={(e) => setTaskTitle(e.target.value)}
                    placeholder="e.g. Linear Equations Set"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 text-xs"
                  />
                </div>
                <div className="sm:col-span-3 space-y-1">
                  <label className="text-[11px] text-zinc-400">Learning Objective</label>
                  <input
                    type="text"
                    value={taskObjective}
                    onChange={(e) => setTaskObjective(e.target.value)}
                    placeholder="Solve 10 two-step equations"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 text-xs"
                  />
                </div>
                <div className="sm:col-span-2 space-y-1">
                  <label className="text-[11px] text-zinc-400">Due & Mins</label>
                  <div className="flex gap-1">
                    <input
                      type="number"
                      min={5}
                      max={180}
                      value={taskDuration}
                      onChange={(e) => setTaskDuration(Number(e.target.value))}
                      className="w-14 px-2 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-white text-xs tabular-nums"
                    />
                    <input
                      type="date"
                      value={taskDueDate}
                      onChange={(e) => setTaskDueDate(e.target.value)}
                      className="flex-1 min-w-0 px-2 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-white text-xs tabular-nums"
                    />
                  </div>
                </div>
                <div className="sm:col-span-1">
                  <Button
                    type="button"
                    size="sm"
                    onClick={handleAddTask}
                    className="w-full bg-zinc-800 hover:bg-zinc-700 text-white text-xs h-8"
                  >
                    Add
                  </Button>
                </div>
              </div>

              {tasks.length > 0 && (
                <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                  {tasks.map((t) => (
                    <div
                      key={t.id}
                      className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="font-medium text-white truncate">
                          {t.subjectName}: {t.title}{" "}
                          <span className="font-mono text-emerald-400">({t.durationMinutes}m)</span>
                        </p>
                        <p className="text-[11px] text-zinc-400 truncate">
                          Objective: {t.learningObjective} · Due {t.dueDate || t.scheduledDate}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setTasks((prev) => prev.filter((item) => item.id !== t.id))}
                        className="text-zinc-500 hover:text-rose-400 p-1 shrink-0"
                        aria-label={`Remove task ${t.title}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Weekly Study Goals */}
            <div className="space-y-3 pt-2 border-t border-zinc-900">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-300">
                Weekly Study Goals ({weeklyGoals.length})
              </h3>
              <div className="grid gap-2.5 sm:grid-cols-12 items-end p-3.5 rounded-xl bg-zinc-900/40 border border-zinc-800/80">
                <div className="sm:col-span-6 space-y-1">
                  <label className="text-[11px] text-zinc-400">Weekly Goal Description</label>
                  <input
                    type="text"
                    value={goalTitle}
                    onChange={(e) => setGoalTitle(e.target.value)}
                    placeholder="e.g. Finish 4 Mathematics practice sets"
                    className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 text-xs"
                  />
                </div>
                <div className="sm:col-span-2 space-y-1">
                  <label className="text-[11px] text-zinc-400">Sessions/Wk</label>
                  <input
                    type="number"
                    min={1}
                    max={21}
                    value={goalSessions}
                    onChange={(e) => setGoalSessions(Number(e.target.value))}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-white text-xs tabular-nums"
                  />
                </div>
                <div className="sm:col-span-2 space-y-1">
                  <label className="text-[11px] text-zinc-400">Target Mins/Wk</label>
                  <input
                    type="number"
                    min={15}
                    max={1260}
                    value={goalMinutes}
                    onChange={(e) => setGoalMinutes(Number(e.target.value))}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-white text-xs tabular-nums"
                  />
                </div>
                <div className="sm:col-span-2">
                  <Button
                    type="button"
                    size="sm"
                    onClick={handleAddWeeklyGoal}
                    className="w-full bg-zinc-800 hover:bg-zinc-700 text-white text-xs h-8 whitespace-nowrap"
                  >
                    Add Goal
                  </Button>
                </div>
              </div>

              {weeklyGoals.length > 0 && (
                <div className="space-y-2">
                  {weeklyGoals.map((g) => (
                    <div
                      key={g.id}
                      className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800 flex items-center justify-between gap-3 text-xs"
                    >
                      <span className="text-white font-medium truncate">
                        {g.title} — {g.targetSessions} sessions / {g.targetMinutes} min per week
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setWeeklyGoals((prev) => prev.filter((item) => item.id !== g.id))
                        }
                        className="text-zinc-500 hover:text-rose-400 p-1 shrink-0"
                        aria-label={`Remove goal ${g.title}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {!validation.valid && validation.error && (
              <div
                role="alert"
                className="p-3 rounded-xl bg-rose-950/60 border border-rose-800 text-xs text-rose-200 flex items-center gap-2"
              >
                <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" aria-hidden="true" />
                <span>{validation.error}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-2 text-xs text-zinc-400">
                <span>Status:</span>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as "active" | "paused" | "completed")}
                  aria-label="Planner status"
                  className="px-2.5 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-white text-xs"
                >
                  <option value="active">Active</option>
                  <option value="paused">Paused</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              <Button
                type="submit"
                disabled={isSaving || !validation.valid}
                className="bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs rounded-xl gap-2 px-5 whitespace-nowrap"
              >
                <Save className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isSaving ? "Saving..." : "Save & Assign Study Planner"}</span>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Assigned Student Planners Table */}
      <Card className="bg-zinc-950 border-zinc-800 text-zinc-100 shadow-lg">
        <CardHeader className="border-b border-zinc-900 pb-4">
          <CardTitle className="text-sm font-semibold text-white">
            Assigned Student Planners ({planners.length})
          </CardTitle>
          <CardDescription className="text-xs text-zinc-400">
            Edit, pause, resume, or delete personalized planners assigned to students.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0 divide-y divide-zinc-900">
          {planners.length === 0 ? (
            <div className="p-8 text-center text-xs text-zinc-500">
              No student planners assigned yet. Use the planner builder above to create one.
            </div>
          ) : (
            planners.map((p) => {
              const completedTasks = p.tasks.filter((t) => t.completed).length;
              const isConfirming = confirmDeleteId === p.id;
              return (
                <div
                  key={p.id}
                  className="p-4 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-zinc-900/35"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-sm font-semibold text-white">{p.studentName}</h3>
                      <span className="text-xs text-zinc-400">{p.title}</span>
                      <span
                        className={`inline-flex items-center gap-1 text-[11px] font-medium ${
                          p.status === "active"
                            ? "text-emerald-400"
                            : p.status === "paused"
                              ? "text-amber-400"
                              : "text-cyan-400"
                        }`}
                      >
                        {p.status === "paused" ? (
                          <PauseCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span className="capitalize">{p.status}</span>
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400 tabular-nums">
                      Daily Load:{" "}
                      <strong className="text-zinc-200">{p.totalDailyMinutes}/180 min</strong> ·{" "}
                      {p.subjectAllocations.length} subjects · {completedTasks}/{p.tasks.length}{" "}
                      tasks · {p.startDate} to {p.endDate}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => loadPlannerIntoEditor(p)}
                      className="bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-zinc-200 text-xs gap-1.5 whitespace-nowrap"
                    >
                      <Edit3 className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Edit</span>
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => handleTogglePlannerPause(p)}
                      className="bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-zinc-200 text-xs gap-1.5 whitespace-nowrap"
                    >
                      {p.status === "paused" ? (
                        <>
                          <PlayCircle className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                          <span>Resume</span>
                        </>
                      ) : (
                        <>
                          <PauseCircle className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                          <span>Pause</span>
                        </>
                      )}
                    </Button>

                    {isConfirming ? (
                      <div className="flex items-center gap-1.5">
                        <Button
                          type="button"
                          size="sm"
                          onClick={async () => {
                            await onDeletePlanner(p.id);
                            setConfirmDeleteId(null);
                            if (editingPlannerId === p.id) setEditingPlannerId(null);
                            onShowToast(`Deleted planner for ${p.studentName}.`);
                          }}
                          className="bg-rose-700 hover:bg-rose-600 text-white text-xs h-8 px-2.5 whitespace-nowrap"
                        >
                          Confirm Delete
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
                        onClick={() => setConfirmDeleteId(p.id)}
                        aria-label={`Delete planner for ${p.studentName}`}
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
    </div>
  );
}
