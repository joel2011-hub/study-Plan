import { CheckCircle2, Clock, Flame, Lock, Target } from 'lucide-react';
import type { UserProgressState } from '../types/study';
import {
  MAX_DAILY_STUDY_MINUTES,
  computeStudentPlannerMetrics,
  type StudentPlanner,
} from '../utils/plannerEngine';

interface StudentGoalsViewProps {
  progress: UserProgressState;
  assignedPlanner?: StudentPlanner | null;
  todayStudyMinutes: number;
  onOpenPlanner: () => void;
}

export function StudentGoalsView({
  progress,
  assignedPlanner,
  todayStudyMinutes,
  onOpenPlanner,
}: StudentGoalsViewProps) {
  const weeklyMinutesTotal = Object.values(progress.weeklyMinutesByDay).reduce(
    (sum, m) => sum + (m || 0),
    0,
  );
  const metrics = computeStudentPlannerMetrics(
    assignedPlanner,
    todayStudyMinutes,
    weeklyMinutesTotal,
  );

  const dailyTarget = assignedPlanner
    ? metrics.dailyAllocatedMinutes
    : Math.min(MAX_DAILY_STUDY_MINUTES, progress.preferences.dailyGoalMinutes);
  const dailyDone = assignedPlanner ? metrics.completedMinutesToday : todayStudyMinutes;
  const dailyPct =
    dailyTarget > 0 ? Math.min(100, Math.round((dailyDone / dailyTarget) * 100)) : 0;

  return (
    <div className="space-y-8 max-w-5xl">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-medium text-pink-700 dark:text-pink-300">
            Marie’s Study Plan · Daily & Weekly Targets
          </p>
          <h1 className="font-display font-bold text-3xl text-rose-950 dark:text-pink-50">
            My Goals
          </h1>
          <p className="text-sm sm:text-base text-rose-900/80 dark:text-pink-100/80 max-w-2xl">
            Track your educator-assigned daily study target and weekly milestones. Daily goals are managed by your educator up to 180 minutes per day.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenPlanner}
          className="liquid-btn-primary px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0"
        >
          Open My Planner
        </button>
      </header>

      {/* Daily Goal Summary */}
      <section className="liquid-glass rounded-3xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Target className="w-5 h-5 text-pink-600 dark:text-pink-300" aria-hidden="true" />
            <h2 className="font-display font-bold text-xl text-rose-950 dark:text-pink-50">
              Daily Study Duration Goal
            </h2>
          </div>
          {assignedPlanner && (
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-800 dark:text-pink-200">
              <Lock className="w-3.5 h-3.5 text-pink-600 dark:text-pink-300" aria-hidden="true" />
              <span>Locked by Educator ({dailyTarget} / 180 min max)</span>
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 tabular-nums">
          <div className="p-4 rounded-2xl bg-white/75 dark:bg-rose-950/55 border border-rose-200/70 dark:border-pink-400/20">
            <p className="text-xs text-rose-800/80 dark:text-pink-200/80 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-pink-600 dark:text-pink-300" aria-hidden="true" />
              <span>Today’s Progress</span>
            </p>
            <p className="font-display font-bold text-2xl text-rose-950 dark:text-pink-50 mt-1">
              {dailyDone} / {dailyTarget} min
            </p>
            <div className="h-2 rounded-full bg-rose-100 dark:bg-rose-950 overflow-hidden mt-2.5">
              <div
                className="h-full rounded-full bg-pink-600 transition-all"
                style={{ width: `${dailyPct}%` }}
              />
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/75 dark:bg-rose-950/55 border border-rose-200/70 dark:border-pink-400/20">
            <p className="text-xs text-rose-800/80 dark:text-pink-200/80">Remaining Today</p>
            <p className="font-display font-bold text-2xl text-rose-950 dark:text-pink-50 mt-1">
              {Math.max(0, dailyTarget - dailyDone)} min
            </p>
            <p className="text-xs text-rose-700/80 dark:text-pink-300/80 mt-1">
              {dailyDone >= dailyTarget && dailyTarget > 0
                ? 'Daily goal achieved!'
                : 'Keep going at a steady pace'}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white/75 dark:bg-rose-950/55 border border-rose-200/70 dark:border-pink-400/20">
            <p className="text-xs text-rose-800/80 dark:text-pink-200/80 flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
              <span>Active Study Streak</span>
            </p>
            <p className="font-display font-bold text-2xl text-rose-950 dark:text-pink-50 mt-1">
              {progress.streakDays} {progress.streakDays === 1 ? 'day' : 'days'}
            </p>
            <p className="text-xs text-rose-700/80 dark:text-pink-300/80 mt-1">
              {weeklyMinutesTotal} minutes logged this week
            </p>
          </div>
        </div>
      </section>

      {/* Weekly Goals Assigned by Admin */}
      <section className="liquid-glass rounded-3xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display font-bold text-xl text-rose-950 dark:text-pink-50">
            Weekly Study Goals
          </h2>
          <span className="text-xs font-semibold text-pink-700 dark:text-pink-300 tabular-nums">
            {metrics.weeklyGoalCompletionPct}% overall weekly progress
          </span>
        </div>

        {!assignedPlanner || assignedPlanner.weeklyGoals.length === 0 ? (
          <p className="text-sm text-rose-800/80 dark:text-pink-200/80 py-3">
            No weekly study goals have been assigned yet. Check back after your educator updates your planner.
          </p>
        ) : (
          <div className="space-y-3">
            {assignedPlanner.weeklyGoals.map((goal) => {
              const sessPct = Math.min(
                100,
                Math.round(
                  (Math.max(goal.completedSessions, metrics.completedTasksCount) /
                    Math.max(1, goal.targetSessions)) *
                    100,
                ),
              );
              return (
                <div
                  key={goal.id}
                  className="p-4 rounded-2xl bg-white/75 dark:bg-rose-950/55 border border-rose-200/70 dark:border-pink-400/20 space-y-2.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-sm font-semibold text-rose-950 dark:text-pink-50">
                        {goal.title}
                      </span>
                    </div>
                    <span className="text-xs text-rose-800 dark:text-pink-200 tabular-nums">
                      Target: {goal.targetSessions} sessions · {goal.targetMinutes} min/week
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-rose-100 dark:bg-rose-950 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-emerald-600 transition-all"
                      style={{ width: `${sessPct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
