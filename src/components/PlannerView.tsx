import { useState } from 'react';
import { CalendarPlus, CheckCircle2, Circle, Plus, Trash2 } from 'lucide-react';
import { SUBJECTS } from '../data/curriculum';
import type {
  ActivityType,
  PlannedSession,
  StudyGoalFocus,
  SubjectId,
  UserProgressState,
} from '../types/study';
import { buildBalancedReviewPlan, getSubjectById } from '../utils/studyEngine';
import { SubjectBadge } from './SubjectBadge';

interface PlannerViewProps {
  progress: UserProgressState;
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
      <header className="space-y-2">
        <p className="text-xs font-medium text-pink-700 dark:text-pink-300">
          Marie’s Study Plan · Gentle Scheduling
        </p>
        <h1 className="font-display font-bold text-3xl text-rose-950 dark:text-pink-50">
          Study Planner
        </h1>
        <p className="text-sm sm:text-base text-rose-900/80 dark:text-pink-100/80 max-w-2xl">
          Set a comfortable goal, plan short sessions, and explore balanced suggestions based on what you studied recently—always at your own pace.
        </p>
      </header>

      {/* Study Goal Selector */}
      <section aria-labelledby="goal-heading" className="liquid-glass rounded-3xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2
            id="goal-heading"
            className="font-display font-bold text-xl text-rose-950 dark:text-pink-50"
          >
            Your Study Goal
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
