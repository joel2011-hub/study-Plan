import { useState } from 'react';
import {
  Bell,
  CalendarClock,
  CalendarPlus,
  CheckCircle2,
  Circle,
  Clock,
  Lock,
  Plus,
  Trash2,
} from 'lucide-react';
import { SUBJECTS } from '../data/curriculum';
import type {
  ActivityType,
  PlannedSession,
  StudyGoalFocus,
  SubjectId,
  UserProgressState,
} from '../types/study';
import { buildBalancedReviewPlan, getSubjectById } from '../utils/studyEngine';
import {
  computeStudentPlannerMetrics,
  type StudentPlanner,
} from '../utils/plannerEngine';
import { SubjectBadge } from './SubjectBadge';

interface PlannerViewProps {
  progress: UserProgressState;
  assignedPlanner?: StudentPlanner | null;
  todayStudyMinutes?: number;
  unreadNotificationsCount?: number;
  onToggleAssignedTask?: (taskId: string) => void;
  onOpenNotifications?: () => void;
  onUpdateGoal: (
    studyGoalFocus: StudyGoalFocus,
    dailyGoalMinutes: number,
    weeklyGoalSessions: number,
  ) => void;
  onAddSession: (session: PlannedSession) => void;
  onToggleSessionComplete: (sessionId: string) => void;
  onDeleteSession: (sessionId: string) => void;
}

const GOAL_OPTIONS: { id: StudyGoalFocus; label: string; description: string }[] = [
  {
    id: 'steady-daily',
    label: 'Steady Daily Habit',
    description: 'Short 15-minute sessions to build confidence gradually.',
  },
  {
    id: 'balanced-review',
    label: 'Balanced Subject Mix',
    description: 'Rotate smoothly across core academics, arts, languages, and PE.',
  },
  {
    id: 'exam-prep',
    label: 'Upcoming Check-In Prep',
    description: 'Extra focus on quizzes and topics marked for extra practice.',
  },
];

export function PlannerView({
  progress,
  assignedPlanner,
  todayStudyMinutes = 0,
  unreadNotificationsCount = 0,
  onToggleAssignedTask,
  onOpenNotifications,
  onUpdateGoal,
  onAddSession,
  onToggleSessionComplete,
  onDeleteSession,
}: PlannerViewProps) {
  const [subjectId, setSubjectId] = useState<SubjectId>('pre-algebra');
  const [activityType, setActivityType] = useState<ActivityType>('lesson');
  const [title, setTitle] = useState('');
  const [scheduledDate, setScheduledDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [durationMinutes, setDurationMinutes] = useState(15);
  const [note, setNote] = useState('');
  const [formError, setFormError] = useState('');

  const recommendations = buildBalancedReviewPlan(progress, 4);
  const weeklyMinutesTotal = Object.values(progress.weeklyMinutesByDay).reduce(
    (sum, m) => sum + (m || 0),
    0,
  );
  const metrics = computeStudentPlannerMetrics(
    assignedPlanner,
    todayStudyMinutes,
    weeklyMinutesTotal,
  );

  const handleCreateSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setFormError('Please enter a short session title (for example, "Fractions practice").');
      return;
    }
    if (!scheduledDate) {
      setFormError('Please choose a date for your study session.');
      return;
    }
    if (!Number.isFinite(durationMinutes) || durationMinutes < 5 || durationMinutes > 60) {
      setFormError('Short study sessions work best between 5 and 60 minutes.');
      return;
    }

    setFormError('');
    onAddSession({
      id: `plan-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      subjectId,
      title: title.trim(),
      activityType,
      scheduledDate,
      durationMinutes,
      completed: false,
      note: note.trim() || undefined,
    });
    setTitle('');
    setNote('');
  };

  const completedSessionsCount = progress.plannedSessions.filter((s) => s.completed).length;

  return (
    <div className="space-y-8 max-w-5xl">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-medium text-pink-700 dark:text-pink-300">
            Marie’s Study Plan · My Planner
          </p>
          <h1 className="font-display font-bold text-3xl text-rose-950 dark:text-pink-50">
            My Planner
          </h1>
          <p className="text-sm sm:text-base text-rose-900/80 dark:text-pink-100/80 max-w-2xl">
            Follow your educator-assigned daily study schedule, track remaining minutes today, and mark off assigned tasks as you finish them.
          </p>
        </div>

        {unreadNotificationsCount > 0 && onOpenNotifications && (
          <button
            type="button"
            onClick={onOpenNotifications}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-pink-600 hover:bg-pink-700 text-white text-xs font-semibold shadow-sm whitespace-nowrap shrink-0"
          >
            <Bell className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="tabular-nums">
              {unreadNotificationsCount} Planner Update{unreadNotificationsCount === 1 ? '' : 's'}
            </span>
          </button>
        )}
      </header>

      {/* Admin-Assigned Daily Study Plan */}
      {assignedPlanner && (
        <section
          aria-labelledby="assigned-planner-heading"
          className="liquid-glass rounded-3xl p-6 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-rose-200/60 dark:border-pink-400/15 pb-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-pink-700 dark:text-pink-300">
                <CalendarClock className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Assigned by {assignedPlanner.assignedBy}</span>
                <span>·</span>
                <span className="capitalize">{assignedPlanner.status}</span>
                <span>·</span>
                <span className="tabular-nums">
                  {assignedPlanner.startDate} to {assignedPlanner.endDate}
                </span>
              </div>
              <h2
                id="assigned-planner-heading"
                className="font-display font-bold text-xl text-rose-950 dark:text-pink-50"
              >
                {assignedPlanner.title}
              </h2>
              {assignedPlanner.lastUpdatedSummary && (
                <p className="text-xs text-rose-800/80 dark:text-pink-200/80">
                  {assignedPlanner.lastUpdatedSummary}
                </p>
              )}
            </div>

            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-rose-900 dark:text-pink-100 bg-white/75 dark:bg-rose-950/65 border border-rose-200/80 dark:border-pink-400/25 rounded-xl px-3 py-2 shrink-0">
              <Lock className="w-3.5 h-3.5 text-pink-600 dark:text-pink-300" aria-hidden="true" />
              <span className="tabular-nums">
                Admin Cap: {assignedPlanner.totalDailyMinutes}/180 min/day
              </span>
            </div>
          </div>

          {/* Remaining Study Time & Task Completion Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 tabular-nums">
            <div className="p-4 rounded-2xl bg-white/75 dark:bg-rose-950/55 border border-rose-200/70 dark:border-pink-400/20">
              <p className="text-xs text-rose-800/80 dark:text-pink-200/80 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-pink-600 dark:text-pink-300" aria-hidden="true" />
                <span>Remaining Study Time Today</span>
              </p>
              <p className="font-display font-bold text-2xl text-rose-950 dark:text-pink-50 mt-1">
                {metrics.remainingDailyMinutes} min
              </p>
              <p className="text-xs text-rose-700/80 dark:text-pink-300/80 mt-0.5">
                {metrics.completedMinutesToday} of {metrics.dailyAllocatedMinutes} min completed today
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/75 dark:bg-rose-950/55 border border-rose-200/70 dark:border-pink-400/20">
              <p className="text-xs text-rose-800/80 dark:text-pink-200/80">Assigned Tasks Done</p>
              <p className="font-display font-bold text-2xl text-rose-950 dark:text-pink-50 mt-1">
                {metrics.completedTasksCount} / {metrics.totalTasksCount}
              </p>
              <p className="text-xs text-rose-700/80 dark:text-pink-300/80 mt-0.5">
                {metrics.incompleteTasksCount} upcoming task{metrics.incompleteTasksCount === 1 ? '' : 's'}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/75 dark:bg-rose-950/55 border border-rose-200/70 dark:border-pink-400/20">
              <p className="text-xs text-rose-800/80 dark:text-pink-200/80">Weekly Goal Pace</p>
              <p className="font-display font-bold text-2xl text-rose-950 dark:text-pink-50 mt-1">
                {metrics.weeklyGoalCompletionPct}%
              </p>
              <p className="text-xs text-rose-700/80 dark:text-pink-300/80 mt-0.5">
                {assignedPlanner.weeklyGoals.length} active weekly goal{assignedPlanner.weeklyGoals.length === 1 ? '' : 's'}
              </p>
            </div>
          </div>

          {/* Assigned Subject Time Breakdown (Read-Only) */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-rose-900 dark:text-pink-200">
              Daily Subject Schedule ({assignedPlanner.totalDailyMinutes} minutes total)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {assignedPlanner.subjectAllocations.map((alloc) => (
                <div
                  key={alloc.subjectId}
                  className="p-3 rounded-xl bg-white/75 dark:bg-rose-950/55 border border-rose-200/70 dark:border-pink-400/20 flex items-center justify-between gap-2 text-sm"
                >
                  <span className="font-medium text-rose-950 dark:text-pink-50 truncate">
                    {alloc.subjectName}
                  </span>
                  <span className="font-semibold text-pink-700 dark:text-pink-300 tabular-nums shrink-0">
                    {alloc.dailyMinutes} min
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Assigned Tasks Checklist & Upcoming Deadlines */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-rose-900 dark:text-pink-200">
              Assigned Study Tasks & Upcoming Deadlines
            </h3>
            {assignedPlanner.tasks.length === 0 ? (
              <p className="text-sm text-rose-800/80 dark:text-pink-200/80">
                No specific tasks attached to this planner yet.
              </p>
            ) : (
              <ul className="space-y-2.5">
                {assignedPlanner.tasks.map((task) => (
                  <li
                    key={task.id}
                    className={`p-4 rounded-2xl border flex items-start justify-between gap-3 transition-colors ${
                      task.completed
                        ? 'bg-emerald-50/75 dark:bg-emerald-950/45 border-emerald-200 dark:border-emerald-500/35'
                        : 'bg-white/80 dark:bg-rose-950/55 border-rose-200/70 dark:border-pink-400/20'
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <button
                        type="button"
                        onClick={() => onToggleAssignedTask?.(task.id)}
                        aria-label={
                          task.completed
                            ? `Mark assigned task "${task.title}" incomplete`
                            : `Mark assigned task "${task.title}" complete`
                        }
                        className="mt-0.5 text-pink-600 dark:text-pink-300 hover:text-pink-700 shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
                      >
                        {task.completed ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-700 dark:text-emerald-300" />
                        ) : (
                          <Circle className="w-5 h-5" />
                        )}
                      </button>
                      <div className="min-w-0 space-y-1">
                        <p
                          className={`text-sm font-semibold ${
                            task.completed
                              ? 'line-through text-rose-800/65 dark:text-pink-200/60'
                              : 'text-rose-950 dark:text-pink-50'
                          }`}
                        >
                          {task.subjectName}: {task.title}
                        </p>
                        <p className="text-xs text-rose-800/85 dark:text-pink-200/85">
                          Objective: {task.learningObjective}
                        </p>
                        <p className="text-xs text-rose-700/80 dark:text-pink-300/80 tabular-nums">
                          {task.durationMinutes} min · Scheduled {task.scheduledDate}
                          {task.dueDate ? ` · Due ${task.dueDate}` : ''}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      )}

      {/* Personal Study Rhythm Preferences */}
      <section aria-labelledby="goal-heading" className="liquid-glass rounded-3xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2
            id="goal-heading"
            className="font-display font-bold text-xl text-rose-950 dark:text-pink-50"
          >
            Personal Study Focus & Practice Rhythm
          </h2>
          <span className="text-xs text-rose-800/80 dark:text-pink-200/80 tabular-nums">
            {completedSessionsCount} of {progress.plannedSessions.length} scheduled sessions completed
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {GOAL_OPTIONS.map((opt) => {
            const active = progress.preferences.studyGoalFocus === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  onUpdateGoal(
                    opt.id,
                    progress.preferences.dailyGoalMinutes,
                    progress.preferences.weeklyGoalSessions,
                  )
                }
                className={`text-left p-4 rounded-2xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 ${
                  active
                    ? 'bg-pink-600 text-white border-pink-600 shadow-sm'
                    : 'bg-white/75 dark:bg-rose-950/55 text-rose-950 dark:text-pink-50 border-rose-200/80 dark:border-pink-400/25 hover:bg-white dark:hover:bg-rose-900/60'
                }`}
              >
                <p className="font-display font-semibold text-sm">{opt.label}</p>
                <p
                  className={`text-xs mt-1 leading-relaxed ${
                    active ? 'text-pink-50' : 'text-rose-800/80 dark:text-pink-200/80'
                  }`}
                >
                  {opt.description}
                </p>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-6 pt-1">
          <div className="flex items-center gap-2.5">
            <label
              htmlFor="daily-goal-select"
              className="text-xs font-medium text-rose-900 dark:text-pink-100"
            >
              Daily target:
            </label>
            <select
              id="daily-goal-select"
              value={progress.preferences.dailyGoalMinutes}
              onChange={(e) =>
                onUpdateGoal(
                  progress.preferences.studyGoalFocus,
                  Number(e.target.value),
                  progress.preferences.weeklyGoalSessions,
                )
              }
              className="px-3 py-1.5 rounded-xl bg-white/85 dark:bg-rose-950/75 border border-rose-200/80 dark:border-pink-400/30 text-sm text-rose-950 dark:text-pink-50 tabular-nums focus:outline-none focus:ring-2 focus:ring-pink-600"
            >
              <option value={15}>15 min / day</option>
              <option value={20}>20 min / day</option>
              <option value={30}>30 min / day</option>
              <option value={45}>45 min / day</option>
            </select>
          </div>

          <div className="flex items-center gap-2.5">
            <label
              htmlFor="weekly-sessions-select"
              className="text-xs font-medium text-rose-900 dark:text-pink-100"
            >
              Weekly rhythm:
            </label>
            <select
              id="weekly-sessions-select"
              value={progress.preferences.weeklyGoalSessions}
              onChange={(e) =>
                onUpdateGoal(
                  progress.preferences.studyGoalFocus,
                  progress.preferences.dailyGoalMinutes,
                  Number(e.target.value),
                )
              }
              className="px-3 py-1.5 rounded-xl bg-white/85 dark:bg-rose-950/75 border border-rose-200/80 dark:border-pink-400/30 text-sm text-rose-950 dark:text-pink-50 tabular-nums focus:outline-none focus:ring-2 focus:ring-pink-600"
            >
              <option value={3}>3 sessions / week</option>
              <option value={5}>5 sessions / week</option>
              <option value={7}>7 sessions / week</option>
            </select>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Schedule Short Session Form */}
        <section
          aria-labelledby="schedule-form-heading"
          className="lg:col-span-5 liquid-glass rounded-2xl p-6 space-y-4 self-start"
        >
          <h2
            id="schedule-form-heading"
            className="font-display font-bold text-lg text-rose-950 dark:text-pink-50"
          >
            Schedule a Short Session
          </h2>

          <form onSubmit={handleCreateSession} noValidate className="space-y-3.5">
            <div>
              <label
                htmlFor="plan-subject"
                className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
              >
                Subject
              </label>
              <select
                id="plan-subject"
                value={subjectId}
                onChange={(e) => setSubjectId(e.target.value as SubjectId)}
                className="w-full px-3 py-2 rounded-xl bg-white/85 dark:bg-rose-950/75 border border-rose-200/80 dark:border-pink-400/30 text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
              >
                {SUBJECTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="plan-activity"
                  className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
                >
                  Activity
                </label>
                <select
                  id="plan-activity"
                  value={activityType}
                  onChange={(e) => setActivityType(e.target.value as ActivityType)}
                  className="w-full px-3 py-2 rounded-xl bg-white/85 dark:bg-rose-950/75 border border-rose-200/80 dark:border-pink-400/30 text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
                >
                  <option value="lesson">Lesson</option>
                  <option value="flashcard">Flashcards</option>
                  <option value="quiz">Quiz</option>
                  <option value="worksheet">Worksheet</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="plan-duration"
                  className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
                >
                  Minutes (5–60)
                </label>
                <input
                  id="plan-duration"
                  type="number"
                  min={5}
                  max={60}
                  value={durationMinutes}
                  onChange={(e) => setDurationMinutes(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-white/85 dark:bg-rose-950/75 border border-rose-200/80 dark:border-pink-400/30 text-sm text-rose-950 dark:text-pink-50 tabular-nums focus:outline-none focus:ring-2 focus:ring-pink-600"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="plan-title"
                className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
              >
                Session focus
              </label>
              <input
                id="plan-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Review French vocabulary cards"
                className="w-full px-3.5 py-2 rounded-xl bg-white/85 dark:bg-rose-950/75 border border-rose-200/80 dark:border-pink-400/30 text-sm text-rose-950 dark:text-pink-50 placeholder:text-rose-500/70 dark:placeholder:text-pink-300/60 focus:outline-none focus:ring-2 focus:ring-pink-600"
              />
            </div>

            <div>
              <label
                htmlFor="plan-date"
                className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
              >
                Date
              </label>
              <input
                id="plan-date"
                type="date"
                value={scheduledDate}
                onChange={(e) => setScheduledDate(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-white/85 dark:bg-rose-950/75 border border-rose-200/80 dark:border-pink-400/30 text-sm text-rose-950 dark:text-pink-50 tabular-nums focus:outline-none focus:ring-2 focus:ring-pink-600"
              />
            </div>

            <div>
              <label
                htmlFor="plan-note"
                className="block text-xs font-medium text-rose-900 dark:text-pink-100 mb-1"
              >
                Optional note
              </label>
              <input
                id="plan-note"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g. Try two worked examples first"
                className="w-full px-3.5 py-2 rounded-xl bg-white/85 dark:bg-rose-950/75 border border-rose-200/80 dark:border-pink-400/30 text-sm text-rose-950 dark:text-pink-50 placeholder:text-rose-500/70 dark:placeholder:text-pink-300/60 focus:outline-none focus:ring-2 focus:ring-pink-600"
              />
            </div>

            {formError && (
              <p
                role="alert"
                className="text-xs font-medium text-rose-700 dark:text-rose-200 bg-rose-50 dark:bg-rose-950/80 border border-rose-300 dark:border-rose-500/50 rounded-xl px-3 py-2"
              >
                {formError}
              </p>
            )}

            <button
              type="submit"
              className="liquid-btn-primary w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>Add to Study Plan</span>
            </button>
          </form>
        </section>

        {/* Scheduled Sessions & Balanced Review Suggestions */}
        <div className="lg:col-span-7 space-y-6">
          <section
            aria-labelledby="planned-sessions-heading"
            className="liquid-glass rounded-2xl p-6 space-y-4"
          >
            <h2
              id="planned-sessions-heading"
              className="font-display font-bold text-lg text-rose-950 dark:text-pink-50"
            >
              Scheduled Sessions
            </h2>

            {progress.plannedSessions.length === 0 ? (
              <p className="text-sm text-rose-800/80 dark:text-pink-200/80 py-4">
                No sessions scheduled yet. Add a short session on the left or pick one of the balanced suggestions below.
              </p>
            ) : (
              <ul className="space-y-3">
                {progress.plannedSessions.map((session) => {
                  const subj = getSubjectById(session.subjectId);
                  return (
                    <li
                      key={session.id}
                      className={`p-4 rounded-xl border flex items-start justify-between gap-3 transition-colors ${
                        session.completed
                          ? 'bg-emerald-50/70 dark:bg-emerald-950/45 border-emerald-200 dark:border-emerald-500/35'
                          : 'bg-white/75 dark:bg-rose-950/55 border-rose-200/70 dark:border-pink-400/20'
                      }`}
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <button
                          type="button"
                          onClick={() => onToggleSessionComplete(session.id)}
                          aria-label={
                            session.completed
                              ? `Mark "${session.title}" as not completed`
                              : `Mark "${session.title}" as completed`
                          }
                          className="mt-0.5 text-pink-600 dark:text-pink-300 hover:text-pink-700 dark:hover:text-pink-200 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 rounded-full"
                        >
                          {session.completed ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-700 dark:text-emerald-300" />
                          ) : (
                            <Circle className="w-5 h-5" />
                          )}
                        </button>
                        <div className="min-w-0 space-y-0.5">
                          <p
                            className={`text-sm font-semibold ${
                              session.completed
                                ? 'line-through text-rose-800/65 dark:text-pink-200/60'
                                : 'text-rose-950 dark:text-pink-50'
                            }`}
                          >
                            {session.title}
                          </p>
                          <p className="text-xs text-rose-800/80 dark:text-pink-200/80 tabular-nums">
                            {subj.name} · {session.activityType} · {session.scheduledDate} ·{' '}
                            {session.durationMinutes} min
                          </p>
                          {session.note && (
                            <p className="text-xs text-rose-700/80 dark:text-pink-300/80 italic">
                              {session.note}
                            </p>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onDeleteSession(session.id)}
                        aria-label={`Remove session "${session.title}"`}
                        className="p-2 rounded-lg text-rose-700 dark:text-pink-300 hover:bg-rose-100 dark:hover:bg-rose-900/60 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>

          <section
            aria-labelledby="balanced-plan-heading"
            className="liquid-glass rounded-2xl p-6 space-y-4"
          >
            <div>
              <h2
                id="balanced-plan-heading"
                className="font-display font-bold text-lg text-rose-950 dark:text-pink-50"
              >
                Suggested Balanced Review
              </h2>
              <p className="text-xs text-rose-800/80 dark:text-pink-200/80 mt-0.5">
                Picked calmly from topics you haven’t visited lately or cards marked “Need practice.”
              </p>
            </div>

            <div className="space-y-2.5">
              {recommendations.map((rec) => (
                <div
                  key={rec.id}
                  className="p-3.5 rounded-xl bg-white/75 dark:bg-rose-950/55 border border-rose-200/70 dark:border-pink-400/20 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <SubjectBadge subjectId={rec.subjectId} size="sm" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-rose-950 dark:text-pink-50 truncate">
                        {rec.title}
                      </p>
                      <p className="text-xs text-rose-800/75 dark:text-pink-200/75 truncate">
                        {rec.subjectName} · {rec.durationMinutes} min · {rec.reason}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onAddSession({
                        id: `plan-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                        subjectId: rec.subjectId,
                        unitId: rec.unitId,
                        title: rec.title,
                        activityType: rec.activityType,
                        scheduledDate: new Date().toISOString().slice(0, 10),
                        durationMinutes: rec.durationMinutes,
                        completed: false,
                        note: rec.reason,
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-pink-700 dark:text-pink-200 bg-rose-50 dark:bg-rose-900/60 hover:bg-rose-100 dark:hover:bg-rose-800/70 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
                  >
                    <CalendarPlus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Schedule</span>
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
