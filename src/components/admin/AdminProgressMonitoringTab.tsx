"use client";

import { useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  AlertTriangle,
  BellPlus,
  CalendarClock,
  CheckCircle2,
  Clock,
  ListChecks,
  TrendingUp,
} from "lucide-react";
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
  computeStudentPlannerMetrics,
  type StudentAccount,
  type StudentPlanner,
  type TrackedEmailAccount,
} from "@/src/utils/plannerEngine";
import type { UserProgressState } from "@/src/types/study";

interface AdminProgressMonitoringTabProps {
  students: StudentAccount[];
  planners: StudentPlanner[];
  trackedEmails: TrackedEmailAccount[];
  marieProgress: UserProgressState;
  onOpenPlannerForStudent: (studentId: string) => void;
  onSendSupportReminder: (student: StudentAccount) => Promise<void>;
}

export function AdminProgressMonitoringTab({
  students,
  planners,
  trackedEmails,
  marieProgress,
  onOpenPlannerForStudent,
  onSendSupportReminder,
}: AdminProgressMonitoringTabProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const todayKey = new Date().toISOString().slice(0, 10);

  const marieDailyMins = marieProgress.weeklyMinutesByDay[todayKey] ?? 0;
  const marieWeeklyMins = Object.values(marieProgress.weeklyMinutesByDay).reduce(
    (sum, m) => sum + (m || 0),
    0,
  );

  const studentReports = useMemo(() => {
    return students.map((student) => {
      const planner = planners.find((p) => p.studentId === student.studentId);
      const tracked = trackedEmails.find(
        (t) => t.studentId === student.studentId || t.email === student.email,
      );
      const isMarie = student.studentId === "marie";
      const dailyMins = isMarie ? marieDailyMins : 0;
      const weeklyMins = isMarie ? marieWeeklyMins : 0;
      const metrics = computeStudentPlannerMetrics(planner, dailyMins, weeklyMins, todayKey);
      const flaggedByAdmin = student.status === "needs-support";

      return {
        student,
        planner,
        tracked,
        weeklyMins,
        metrics,
        needsSupport: metrics.needsSupport || flaggedByAdmin,
      };
    });
  }, [students, planners, trackedEmails, marieDailyMins, marieWeeklyMins, todayKey]);

  const filteredReports = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return studentReports;
    return studentReports.filter(
      (r) =>
        r.student.name.toLowerCase().includes(q) ||
        r.student.email.toLowerCase().includes(q),
    );
  }, [studentReports, searchQuery]);

  const activePlannersCount = planners.filter((p) => p.status === "active").length;
  const dailyGoalsCompletedCount = studentReports.filter((r) => r.metrics.dailyGoalCompleted).length;
  const avgWeeklyPct = studentReports.length
    ? Math.round(
        studentReports.reduce((sum, r) => sum + r.metrics.weeklyGoalCompletionPct, 0) /
          studentReports.length,
      )
    : 0;
  const totalStudyMinutesAll = studentReports.reduce((sum, r) => sum + r.weeklyMins, 0);
  const totalIncompleteTasks = studentReports.reduce(
    (sum, r) => sum + r.metrics.incompleteTasksCount,
    0,
  );
  const studentsNeedingSupport = studentReports.filter((r) => r.needsSupport);

  const chartData = studentReports.map((r) => ({
    name: r.student.name,
    dailyGoalPct: r.metrics.dailyGoalCompletionPct,
    weeklyGoalPct: r.metrics.weeklyGoalCompletionPct,
  }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight">
            Student Progress Monitoring
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Real-time overview of active planners, daily/weekly goal completion, study hours, incomplete tasks, and support alerts.
          </p>
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Filter student reports..."
          className="px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-500 text-xs focus:outline-none focus:border-emerald-500 sm:w-56"
        />
      </div>

      {/* 6 Summary Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card className="bg-zinc-950 border-zinc-800 text-zinc-100">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-medium uppercase tracking-wider text-zinc-400">
              Active Planners
            </CardTitle>
            <CalendarClock className="w-4 h-4 text-emerald-400" aria-hidden="true" />
          </CardHeader>
          <CardContent className="tabular-nums">
            <p className="text-2xl font-bold font-mono text-white">{activePlannersCount}</p>
            <p className="text-xs text-zinc-400 mt-1">Across {students.length} registered students</p>
          </CardContent>
        </Card>

        <Card className="bg-zinc-950 border-zinc-800 text-zinc-100">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-medium uppercase tracking-wider text-zinc-400">
              Daily Goals Completed
            </CardTitle>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" aria-hidden="true" />
          </CardHeader>
          <CardContent className="tabular-nums">
            <p className="text-2xl font-bold font-mono text-white">
              {dailyGoalsCompletedCount} / {studentReports.length}
            </p>
            <p className="text-xs text-zinc-400 mt-1">Students meeting daily study allocation today</p>
          </CardContent>
        </Card>

        <Card className="bg-zinc-950 border-zinc-800 text-zinc-100">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-medium uppercase tracking-wider text-zinc-400">
              Weekly Goal Completion
            </CardTitle>
            <TrendingUp className="w-4 h-4 text-cyan-400" aria-hidden="true" />
          </CardHeader>
          <CardContent className="tabular-nums">
            <p className="text-2xl font-bold font-mono text-white">{avgWeeklyPct}%</p>
            <p className="text-xs text-zinc-400 mt-1">Average completion against weekly target</p>
          </CardContent>
        </Card>

        <Card className="bg-zinc-950 border-zinc-800 text-zinc-100">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-medium uppercase tracking-wider text-zinc-400">
              Total Study Time Recorded
            </CardTitle>
            <Clock className="w-4 h-4 text-indigo-400" aria-hidden="true" />
          </CardHeader>
          <CardContent className="tabular-nums">
            <p className="text-2xl font-bold font-mono text-white">
              {Math.floor(totalStudyMinutesAll / 60)}h {totalStudyMinutesAll % 60}m
            </p>
            <p className="text-xs text-zinc-400 mt-1">Logged across active study sessions</p>
          </CardContent>
        </Card>

        <Card className="bg-zinc-950 border-zinc-800 text-zinc-100">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-medium uppercase tracking-wider text-zinc-400">
              Incomplete Tasks
            </CardTitle>
            <ListChecks className="w-4 h-4 text-amber-400" aria-hidden="true" />
          </CardHeader>
          <CardContent className="tabular-nums">
            <p className="text-2xl font-bold font-mono text-white">{totalIncompleteTasks}</p>
            <p className="text-xs text-zinc-400 mt-1">Open assigned planner tasks pending completion</p>
          </CardContent>
        </Card>

        <Card className="bg-zinc-950 border-zinc-800 text-zinc-100">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-medium uppercase tracking-wider text-zinc-400">
              Needs Additional Support
            </CardTitle>
            <AlertTriangle className="w-4 h-4 text-rose-400" aria-hidden="true" />
          </CardHeader>
          <CardContent className="tabular-nums">
            <p className="text-2xl font-bold font-mono text-white">
              {studentsNeedingSupport.length}
            </p>
            <p className="text-xs text-zinc-400 mt-1">
              {studentsNeedingSupport.length > 0
                ? "Overdue tasks, low weekly pace, or educator-flagged"
                : "All students currently progressing well"}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Visual Chart */}
      <Card className="bg-zinc-950 border-zinc-800 text-zinc-100 shadow-lg">
        <CardHeader>
          <CardTitle className="text-sm font-semibold text-white">
            Daily & Weekly Goal Progress by Student (%)
          </CardTitle>
          <CardDescription className="text-xs text-zinc-400">
            Compares today’s completed study percentage against overall weekly goal progress.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 16, left: -16, bottom: 0 }}>
                <CartesianGrid stroke="#27272a" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" stroke="#a1a1aa" tickLine={false} axisLine={false} />
                <YAxis stroke="#a1a1aa" domain={[0, 100]} tickLine={false} axisLine={false} />
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: "#18181b",
                    border: "1px solid #27272a",
                    borderRadius: "12px",
                    fontSize: "12px",
                  }}
                />
                <Legend wrapperStyle={{ fontSize: "12px" }} />
                <Bar
                  dataKey="dailyGoalPct"
                  name="Daily Goal %"
                  fill="#10b981"
                  radius={[6, 6, 0, 0]}
                  minPointSize={6}
                />
                <Bar
                  dataKey="weeklyGoalPct"
                  name="Weekly Goal %"
                  fill="#06b6d4"
                  radius={[6, 6, 0, 0]}
                  minPointSize={6}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Individual Student Progress Reports */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-white">
          Individual Student Progress Reports ({filteredReports.length})
        </h3>
        <div className="grid gap-4 lg:grid-cols-2">
          {filteredReports.map(({ student, planner, tracked, weeklyMins, metrics, needsSupport }) => (
            <Card key={student.studentId} className="bg-zinc-950 border-zinc-800 text-zinc-100">
              <CardHeader className="pb-3 border-b border-zinc-900">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <CardTitle className="text-base font-bold text-white flex items-center gap-2">
                      <span>{student.name}</span>
                      <span className="text-xs font-normal text-zinc-400">{student.grade}</span>
                    </CardTitle>
                    <CardDescription className="text-xs font-mono text-zinc-400 mt-0.5">
                      {student.email}
                    </CardDescription>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-medium ${
                      needsSupport ? "text-amber-400" : "text-emerald-400"
                    }`}
                  >
                    {needsSupport ? (
                      <AlertTriangle className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>{needsSupport ? "Needs Support" : "On Track"}</span>
                  </span>
                </div>
              </CardHeader>

              <CardContent className="p-4 space-y-4 text-xs">
                <div className="grid grid-cols-3 gap-3 tabular-nums">
                  <div className="p-2.5 rounded-xl bg-zinc-900/70 border border-zinc-800">
                    <p className="text-[10px] text-zinc-400 uppercase">Daily Plan</p>
                    <p className="text-sm font-mono font-semibold text-white mt-0.5">
                      {metrics.completedMinutesToday}/{metrics.dailyAllocatedMinutes || 0}m
                    </p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-zinc-900/70 border border-zinc-800">
                    <p className="text-[10px] text-zinc-400 uppercase">Tasks Done</p>
                    <p className="text-sm font-mono font-semibold text-white mt-0.5">
                      {metrics.completedTasksCount}/{metrics.totalTasksCount}
                    </p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-zinc-900/70 border border-zinc-800">
                    <p className="text-[10px] text-zinc-400 uppercase">Total Time</p>
                    <p className="text-sm font-mono font-semibold text-white mt-0.5">
                      {weeklyMins} mins
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-300 font-medium">Weekly Goal Progress</span>
                    <span className="font-mono text-emerald-400 tabular-nums">
                      {metrics.weeklyGoalCompletionPct}%
                    </span>
                  </div>
                  <Progress value={metrics.weeklyGoalCompletionPct} className="h-2 bg-zinc-900" />
                </div>

                {planner ? (
                  <p className="text-zinc-400">
                    Planner: <strong className="text-zinc-200">{planner.title}</strong> ({planner.status}) ·{" "}
                    {metrics.incompleteTasksCount} incomplete task
                    {metrics.incompleteTasksCount === 1 ? "" : "s"}
                  </p>
                ) : (
                  <p className="text-zinc-400">No study planner currently assigned.</p>
                )}

                <p className="text-zinc-400">
                  Email Tracking:{" "}
                  <strong className="text-zinc-200">
                    {tracked ? `${tracked.status} (${tracked.email})` : "Not Configured"}
                  </strong>
                </p>

                {needsSupport && metrics.supportReasons.length > 0 && (
                  <div className="p-2.5 rounded-xl bg-amber-950/35 border border-amber-800/50 text-amber-200">
                    Support Indicators: {metrics.supportReasons.join(" · ")}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => onOpenPlannerForStudent(student.studentId)}
                    className="bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-zinc-200 text-xs gap-1.5 whitespace-nowrap"
                  >
                    <CalendarClock className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                    <span>{planner ? "Adjust Planner" : "Assign Planner"}</span>
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => onSendSupportReminder(student)}
                    className="bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-zinc-200 text-xs gap-1.5 whitespace-nowrap"
                  >
                    <BellPlus className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                    <span>Send Support Reminder</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
