import { useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock,
  Flame,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { LESSONS, SUBJECTS } from '../data/curriculum';
import { FLASHCARDS } from '../data/flashcards';
import type { StudentAuditLog } from '../lib/firebase';
import type { Lesson, NavSection, SubjectId, UserProgressState } from '../types/study';
import {
  buildBalancedReviewPlan,
  computeSubjectProgress,
  getSubjectById,
  getWeeklyMinutesTotal,
  getWeeklyStudyBars,
} from '../utils/studyEngine';
import { SubjectBadge } from './SubjectBadge';

interface DashboardViewProps {
  progress: UserProgressState;
  overrideLessons?: Lesson[];
  auditLogs?: StudentAuditLog[];
  onContinueStudying: () => void;
  onOpenSubject: (subjectId: SubjectId) => void;
  onOpenLesson: (lessonId: string) => void;
  onOpenFlashcards: (subjectId: SubjectId, unitId?: string) => void;
  onOpenQuiz: (subjectId: SubjectId, unitId?: string) => void;
  onNavigate: (section: NavSection) => void;
}

export function DashboardView({
  progress,
  overrideLessons,
  auditLogs = [],
  onContinueStudying,
  onOpenSubject,
  onOpenLesson,
  onOpenFlashcards,
  onOpenQuiz,
  onNavigate,
}: DashboardViewProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [workFilter, setWorkFilter] = useState<'all' | 'flagged' | 'approved'>('all');

  const publishedBaseLessons = (overrideLessons ?? LESSONS).filter(
    (l) => l.published !== false,
  );
  const allLessonsMap = new Map<string, Lesson>();
  for (const l of publishedBaseLessons) allLessonsMap.set(l.id, l);
  for (const l of progress.customLessons) allLessonsMap.set(l.id, l);
  const allLessons = Array.from(allLessonsMap.values());

  const studentName = progress.preferences.studentName.trim() || 'Marie';
  const weeklyMinutes = getWeeklyMinutesTotal(progress.weeklyMinutesByDay);
  const completedLessonsCount = progress.completedLessonIds.length;
  const totalLessonsCount = allLessons.length;
  const knownCardsCount = Object.values(progress.flashcardStatus).filter(
    (status) => status === 'known',
  ).length;
  const totalFlashcardsCount = FLASHCARDS.length + progress.customFlashcards.length;

  const continueLesson =
    allLessons.find((l) => l.id === progress.lastVisited.lessonId) ??
    allLessons[0] ??
    LESSONS[0];
  const continueSubject = getSubjectById(continueLesson.subjectId);

  const recommendations = buildBalancedReviewPlan(progress, 3, publishedBaseLessons);
  const subjectSummaries = SUBJECTS.map((s) =>
    computeSubjectProgress(progress, s.id, publishedBaseLessons),
  );
  const weeklyBars = getWeeklyStudyBars(progress.weeklyMinutesByDay);
  const dailyGoal = Math.max(10, progress.preferences.dailyGoalMinutes);
  const maxBarMinutes = Math.max(dailyGoal, ...weeklyBars.map((b) => b.minutes), 1);

  return (
    <div className="space-y-8">
      {/* Welcome Split Hero + Single Primary CTA */}
      <section
        aria-labelledby="dashboard-heading"
        className="liquid-glass rounded-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch"
      >
        <div className="lg:col-span-7 flex flex-col justify-between gap-6">
          <div className="space-y-3">
            <p className="text-xs font-medium text-pink-700 dark:text-pink-300 tracking-wide">
              Marie’s Study Plan · Grade 7 American Curriculum
            </p>
            <h1
              id="dashboard-heading"
              className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-rose-950 dark:text-pink-50 text-balance"
            >
              Welcome back, {studentName}. Ready for a calm, focused study session?
            </h1>
            <p className="text-base text-rose-900/80 dark:text-pink-100/80 leading-relaxed max-w-2xl">
              Pick up right where you left off in{' '}
              <span className="font-semibold text-rose-950 dark:text-pink-50">
                {continueLesson.customSubjectLabel || continueSubject.name}
              </span>
              : {continueLesson.title}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onContinueStudying}
              className="liquid-btn-primary inline-flex items-center gap-2.5 px-6 py-3 rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 focus-visible:ring-offset-2"
            >
              <span>Continue studying</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('subjects')}
              className="px-5 py-3 rounded-xl text-sm font-medium text-rose-900 dark:text-pink-100 bg-white/75 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 hover:bg-white dark:hover:bg-rose-900/75 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
            >
              Browse all 11 subjects
            </button>

            <button
              type="button"
              onClick={() => onNavigate('custom-lessons')}
              className="px-4 py-3 rounded-xl text-sm font-medium text-pink-700 dark:text-pink-200 hover:underline whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
            >
              + My Custom Lessons ({progress.customLessons.length})
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-white/80 dark:border-pink-400/20 bg-gradient-to-br from-rose-100 via-pink-50 to-amber-50 dark:from-rose-950 dark:via-pink-950 dark:to-purple-950 min-h-[200px]">
          {!imgFailed ? (
            <img
              src="/src/assets/images/study_desk_welcome_1795877792191.jpg"
              alt="Neatly arranged student study desk with an open notebook, pink fountain pen, prism, and botanical leaves"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full lg:h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-pink-100 via-rose-50 to-white dark:from-rose-950 dark:via-pink-950 dark:to-purple-950">
              <BookOpen className="w-10 h-10 text-pink-600 dark:text-pink-300 mb-2" aria-hidden="true" />
              <p className="font-display font-semibold text-rose-950 dark:text-pink-50">
                Marie’s Study Plan
              </p>
              <p className="text-xs text-rose-800/80 dark:text-pink-200/80 mt-1">
                Eleven Grade 7 subjects ready to explore
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 4-Column KPI Strip (Tabular Numerals) */}
      <section aria-label="Study overview metrics" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="liquid-glass-subtle rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-medium text-rose-800/80 dark:text-pink-200/80">
            <span>Study Streak</span>
            <Flame className="w-4 h-4 text-pink-600 dark:text-pink-400" aria-hidden="true" />
          </div>
          <p className="mt-2 font-display font-bold text-2xl sm:text-3xl text-rose-950 dark:text-pink-50 tabular-nums">
            {progress.streakDays} {progress.streakDays === 1 ? 'day' : 'days'}
          </p>
          <p className="mt-1 text-xs text-rose-700/80 dark:text-pink-300/75">Steady daily habit</p>
        </div>

        <div className="liquid-glass-subtle rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-medium text-rose-800/80 dark:text-pink-200/80">
            <span>Weekly Study Time</span>
            <Clock className="w-4 h-4 text-pink-600 dark:text-pink-400" aria-hidden="true" />
          </div>
          <p className="mt-2 font-display font-bold text-2xl sm:text-3xl text-rose-950 dark:text-pink-50 tabular-nums">
            {weeklyMinutes} min
          </p>
          <p className="mt-1 text-xs text-rose-700/80 dark:text-pink-300/75 tabular-nums">
            Goal: {progress.preferences.dailyGoalMinutes} min/day
          </p>
        </div>

        <div className="liquid-glass-subtle rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-medium text-rose-800/80 dark:text-pink-200/80">
            <span>Lessons Completed</span>
            <CheckCircle2 className="w-4 h-4 text-pink-600 dark:text-pink-400" aria-hidden="true" />
          </div>
          <p className="mt-2 font-display font-bold text-2xl sm:text-3xl text-rose-950 dark:text-pink-50 tabular-nums">
            {completedLessonsCount} / {totalLessonsCount}
          </p>
          <p className="mt-1 text-xs text-rose-700/80 dark:text-pink-300/75">
            {progress.customLessons.length > 0
              ? `11 subjects + ${progress.customLessons.length} custom`
              : 'Across 11 subjects'}
          </p>
        </div>

        <div className="liquid-glass-subtle rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-medium text-rose-800/80 dark:text-pink-200/80">
            <span>Flashcards Mastered</span>
            <Layers className="w-4 h-4 text-pink-600 dark:text-pink-400" aria-hidden="true" />
          </div>
          <p className="mt-2 font-display font-bold text-2xl sm:text-3xl text-rose-950 dark:text-pink-50 tabular-nums">
            {knownCardsCount} / {totalFlashcardsCount}
          </p>
          <p className="mt-1 text-xs text-rose-700/80 dark:text-pink-300/75">Marked “Know it”</p>
        </div>
      </section>

      {/* 7-Day Weekly Study Momentum */}
      <section
        aria-labelledby="weekly-momentum-heading"
        className="liquid-glass rounded-2xl p-5 sm:p-6 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2
              id="weekly-momentum-heading"
              className="font-display font-bold text-lg text-rose-950 dark:text-pink-50"
            >
              7-Day Study Momentum
            </h2>
            <p className="text-xs text-rose-800/80 dark:text-pink-200/80">
              Daily focused minutes compared to your {dailyGoal}-minute daily target.
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs tabular-nums text-rose-800/80 dark:text-pink-200/80">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-pink-600 dark:bg-pink-400 inline-block" aria-hidden="true" />
              <span>Today</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500 dark:bg-emerald-400 inline-block" aria-hidden="true" />
              <span>Goal met ({dailyGoal}+ min)</span>
            </span>
          </div>
        </div>

        <div className="relative pt-2">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 right-0 border-t border-dashed border-pink-400/55 dark:border-pink-400/35"
            style={{
              bottom: `${Math.round((dailyGoal / maxBarMinutes) * 88) + 28}px`,
            }}
          />
          <div className="grid grid-cols-7 gap-2 sm:gap-4 items-end">
            {weeklyBars.map((bar) => {
              const heightPx =
                bar.minutes === 0 ? 6 : Math.max(12, Math.round((bar.minutes / maxBarMinutes) * 88));
              const metGoal = bar.minutes >= dailyGoal;
              return (
                <div
                  key={bar.key}
                  className="flex flex-col items-center gap-1.5"
                  title={`${bar.shortLabel} (${bar.key}): ${bar.minutes} min`}
                >
                  <span className="text-[11px] font-semibold tabular-nums text-rose-800/85 dark:text-pink-200/85">
                    {bar.minutes > 0 ? `${bar.minutes}m` : '0m'}
                  </span>
                  <div className="w-full max-w-[44px] h-[92px] rounded-xl bg-rose-100/75 dark:bg-rose-950/60 border border-rose-200/60 dark:border-pink-400/15 flex items-end justify-center p-1">
                    <div
                      className={`w-full rounded-lg transition-all ${
                        bar.isToday
                          ? 'bg-pink-600 dark:bg-pink-400'
                          : metGoal
                            ? 'bg-emerald-500 dark:bg-emerald-400'
                            : bar.minutes > 0
                              ? 'bg-rose-400 dark:bg-pink-500/70'
                              : 'bg-rose-200/80 dark:bg-pink-900/50'
                      }`}
                      style={{ height: `${heightPx}px` }}
                    />
                  </div>
                  <span
                    className={`text-xs font-medium tabular-nums ${
                      bar.isToday
                        ? 'text-pink-700 dark:text-pink-300 font-bold'
                        : 'text-rose-800/80 dark:text-pink-200/80'
                    }`}
                  >
                    {bar.isToday ? 'Today' : bar.shortLabel}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Progress by Subject */}
      <section aria-labelledby="subjects-progress-heading" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="subjects-progress-heading"
              className="font-display font-bold text-2xl text-rose-950 dark:text-pink-50"
            >
              Progress by Subject
            </h2>
            <p className="text-sm text-rose-800/80 dark:text-pink-200/80 mt-0.5">
              Select any subject to open units, lessons, flashcards, quizzes, or worksheets.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('subjects')}
            className="text-sm font-semibold text-pink-700 dark:text-pink-300 hover:text-pink-800 dark:hover:text-pink-200 hover:underline whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 rounded-md px-1"
          >
            Search & filter curriculum
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {SUBJECTS.map((subject, idx) => {
            const summary = subjectSummaries[idx];
            return (
              <button
                key={subject.id}
                type="button"
                onClick={() => onOpenSubject(subject.id)}
                className="liquid-glass text-left rounded-2xl p-5 hover:bg-white/90 dark:hover:bg-rose-950/85 transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <SubjectBadge subjectId={subject.id} size="md" />
                    <div className="min-w-0">
                      <h3 className="font-display font-semibold text-base text-rose-950 dark:text-pink-50 truncate group-hover:text-pink-700 dark:group-hover:text-pink-300 transition-colors">
                        {subject.name}
                      </h3>
                      <p className="text-xs text-rose-800/75 dark:text-pink-200/75 truncate">
                        {subject.units.map((u) => u.title).join(' · ')}
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-rose-950 dark:text-pink-50 tabular-nums shrink-0">
                    {summary.masteryPercent}%
                  </span>
                </div>

                <div className="mt-4 h-2 rounded-full bg-rose-100/90 dark:bg-rose-950 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all"
                    style={{
                      width: `${summary.masteryPercent}%`,
                      backgroundColor: subject.accentHex,
                    }}
                  />
                </div>

                <div className="mt-3 flex items-center gap-2 text-xs text-rose-800/80 dark:text-pink-200/80 tabular-nums">
                  <span>
                    {summary.lessonsCompleted}/{summary.totalLessons} lessons
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {summary.flashcardsKnown}/{summary.totalFlashcards} cards
                  </span>
                  {summary.bestQuizScore !== null && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>Best quiz {summary.bestQuizScore}%</span>
                    </>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Bottom 2-Column Split: Recent Activity + Gentle Balanced Suggestions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent Activity */}
        <section
          aria-labelledby="recent-activity-heading"
          className="lg:col-span-7 liquid-glass rounded-2xl p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2
              id="recent-activity-heading"
              className="font-display font-bold text-lg text-rose-950 dark:text-pink-50"
            >
              Recent Activity
            </h2>
            <span className="text-xs text-rose-700/80 dark:text-pink-300/80 tabular-nums">
              {progress.recentActivity.length} logged
            </span>
          </div>

          {progress.recentActivity.length === 0 ? (
            <div className="py-8 text-center space-y-3">
              <p className="text-sm text-rose-800/80 dark:text-pink-200/80">
                No study sessions logged yet. Open any subject or click “Continue studying” to begin.
              </p>
              <button
                type="button"
                onClick={onContinueStudying}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-pink-700 dark:text-pink-200 bg-rose-50 dark:bg-pink-950/60 hover:bg-rose-100 dark:hover:bg-pink-900/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
              >
                Start first lesson
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-rose-200/50 dark:divide-pink-400/15">
              {progress.recentActivity.slice(0, 5).map((item) => {
                const subj = getSubjectById(item.subjectId);
                const dateLabel = new Date(item.timestamp).toLocaleDateString(undefined, {
                  month: 'short',
                  day: 'numeric',
                });
                return (
                  <li key={item.id} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <SubjectBadge subjectId={item.subjectId} size="sm" />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-rose-950 dark:text-pink-50 truncate">
                          {item.title}
                        </p>
                        <p className="text-xs text-rose-800/75 dark:text-pink-200/75 truncate">
                          {subj.name} · {item.detail}
                        </p>
                      </div>
                    </div>
                    <div className="text-right shrink-0 text-xs text-rose-800/75 dark:text-pink-200/75 tabular-nums">
                      <span className="block font-medium text-rose-900 dark:text-pink-100">
                        {item.minutesSpent} min
                      </span>
                      <span>{dateLabel}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* Balanced Review Suggestions */}
        <section
          aria-labelledby="suggestions-heading"
          className="lg:col-span-5 liquid-glass rounded-2xl p-6 space-y-4"
        >
          <div className="flex items-center justify-between gap-2">
            <h2
              id="suggestions-heading"
              className="font-display font-bold text-lg text-rose-950 dark:text-pink-50"
            >
              Suggested Next Steps
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('planner')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-pink-700 dark:text-pink-300 hover:underline whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 rounded"
            >
              <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Open planner</span>
            </button>
          </div>
          <p className="text-xs text-rose-800/80 dark:text-pink-200/80">
            Gentle ideas balanced across topics you haven’t reviewed recently.
          </p>

          <div className="space-y-2.5">
            {recommendations.map((rec) => (
              <div
                key={rec.id}
                className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white/70 dark:bg-rose-950/55 border border-rose-200/60 dark:border-pink-400/20"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-rose-950 dark:text-pink-50 truncate">
                    {rec.title}
                  </p>
                  <p className="text-xs text-rose-800/75 dark:text-pink-200/75 truncate">
                    {rec.subjectName} · {rec.durationMinutes} min · {rec.reason}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (rec.activityType === 'lesson') {
                      const target = allLessons.find(
                        (l) => l.subjectId === rec.subjectId && l.unitId === rec.unitId,
                      );
                      if (target) onOpenLesson(target.id);
                      else onOpenSubject(rec.subjectId);
                    } else if (rec.activityType === 'flashcard') {
                      onOpenFlashcards(rec.subjectId, rec.unitId);
                    } else {
                      onOpenQuiz(rec.subjectId, rec.unitId);
                    }
                  }}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold text-pink-700 dark:text-pink-100 bg-rose-50 dark:bg-pink-950/70 hover:bg-rose-100 dark:hover:bg-pink-900/70 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
                >
                  Start
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Verified Work & Parent/Admin Sign-Off Section for Marie */}
      <section
        aria-labelledby="verified-work-heading"
        className="liquid-glass rounded-2xl p-6 space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2
              id="verified-work-heading"
              className="font-display font-bold text-lg text-rose-950 dark:text-pink-50 flex items-center gap-2"
            >
              <ShieldCheck className="w-5 h-5 text-pink-600 dark:text-pink-400" aria-hidden="true" />
              <span>My Verified Work & Educator Sign-Off</span>
            </h2>
            <p className="text-xs text-rose-800/80 dark:text-pink-200/80 mt-0.5">
              See your active focus times, written reflections, and whether an item is verified, approved, or needs another review.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter verified work"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-rose-100/80 dark:bg-rose-950/70 border border-rose-200/60 dark:border-pink-400/20 self-start"
          >
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'flagged', label: 'Needs Review' },
                { id: 'approved', label: 'Admin Approved' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={workFilter === tab.id}
                onClick={() => setWorkFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  workFilter === tab.id
                    ? 'bg-white dark:bg-pink-600 text-rose-950 dark:text-white shadow-xs'
                    : 'text-rose-800/80 dark:text-pink-200/80 hover:text-rose-950 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {(() => {
          const filteredLogs = auditLogs.filter((log) => {
            const isApproved = Boolean(log.adminApproved || log.verificationStatus === 'reviewed');
            const isFlagged = log.verificationStatus === 'flagged';
            if (workFilter === 'flagged') return isFlagged;
            if (workFilter === 'approved') return isApproved;
            return true;
          });

          if (filteredLogs.length === 0) {
            return (
              <div className="py-6 text-center text-xs text-rose-800/80 dark:text-pink-200/80 border border-dashed border-rose-200/80 dark:border-pink-400/20 rounded-xl">
                {workFilter === 'flagged'
                  ? 'Great job — none of your completed work is currently flagged for review.'
                  : workFilter === 'approved'
                    ? 'No items have an educator sign-off yet.'
                    : 'Complete a lesson, quiz, flashcard deck, or practice test with a short reflection to see your verified record here.'}
              </div>
            );
          }

          return (
            <div className="divide-y divide-rose-200/50 dark:divide-pink-400/15">
              {filteredLogs.slice(0, 6).map((log) => {
                const isApproved = Boolean(log.adminApproved || log.verificationStatus === 'reviewed');
                const isFlagged = log.verificationStatus === 'flagged';
                const focusSecs = typeof log.activeSeconds === 'number' ? log.activeSeconds : null;

                return (
                  <div
                    key={log.id}
                    className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
                  >
                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="font-semibold text-sm text-rose-950 dark:text-pink-50">
                          {log.title}
                        </span>
                        <span aria-hidden="true" className="text-rose-400">·</span>
                        <span
                          className={`inline-flex items-center gap-1 font-semibold ${
                            isFlagged
                              ? 'text-amber-700 dark:text-amber-300'
                              : isApproved
                                ? 'text-emerald-700 dark:text-emerald-300'
                                : 'text-pink-700 dark:text-pink-300'
                          }`}
                        >
                          {isFlagged ? (
                            <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : (
                            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                          <span>
                            {isApproved
                              ? 'Admin Approved'
                              : isFlagged
                                ? 'Needs Review'
                                : 'Verified Work'}
                          </span>
                        </span>
                        {focusSecs !== null && (
                          <>
                            <span aria-hidden="true" className="text-rose-400">·</span>
                            <span className="font-mono tabular-nums text-rose-800/75 dark:text-pink-200/75">
                              {Math.floor(focusSecs / 60)}m {String(focusSecs % 60).padStart(2, '0')}s focus
                            </span>
                          </>
                        )}
                      </div>

                      <p className="text-xs text-rose-900/80 dark:text-pink-100/80">
                        {log.detail}
                        {log.verificationBadge ? ` · ${log.verificationBadge}` : ''}
                      </p>

                      {log.studentWorkNotes && (
                        <p className="text-xs italic text-rose-950/90 dark:text-pink-100/90 bg-white/70 dark:bg-rose-950/50 border border-rose-200/60 dark:border-pink-400/20 rounded-xl px-3 py-2 mt-1.5">
                          Your note: “{log.studentWorkNotes}”
                        </p>
                      )}

                      {log.adminFeedback && (
                        <p className="text-xs font-medium text-emerald-900 dark:text-emerald-200 bg-emerald-50/90 dark:bg-emerald-950/45 border border-emerald-200 dark:border-emerald-500/30 rounded-xl px-3 py-2 mt-1.5">
                          Educator Note: {log.adminFeedback}
                        </p>
                      )}
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                      <span className="text-xs font-mono tabular-nums text-rose-700/80 dark:text-pink-300/80">
                        {new Date(log.timestamp).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                      {isFlagged && (
                        <button
                          type="button"
                          onClick={() => {
                            if (log.activityType === 'quiz') {
                              onOpenQuiz(log.subjectId as SubjectId);
                            } else if (log.activityType === 'test') {
                              onNavigate('tests');
                            } else if (log.activityType === 'flashcard') {
                              onOpenFlashcards(log.subjectId as SubjectId);
                            } else {
                              onOpenSubject(log.subjectId as SubjectId);
                            }
                          }}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-700/60 hover:bg-amber-200/80 transition-colors whitespace-nowrap"
                        >
                          Review again
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })()}
      </section>
    </div>
  );
}
