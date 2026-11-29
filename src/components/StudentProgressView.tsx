import { Award, BookOpen, CheckCircle2, ClipboardCheck, Flame } from 'lucide-react';
import { SUBJECTS, LESSONS } from '../data/curriculum';
import type { Lesson, UserProgressState } from '../types/study';
import { computeStudentPlannerMetrics, type StudentPlanner } from '../utils/plannerEngine';
import { computeSubjectProgress } from '../utils/studyEngine';
import type { StudentAuditLog } from '../lib/firebase';

interface StudentProgressViewProps {
  progress: UserProgressState;
  overrideLessons?: Lesson[];
  assignedPlanner?: StudentPlanner | null;
  todayStudyMinutes: number;
  auditLogs?: StudentAuditLog[];
}

export function StudentProgressView({
  progress,
  overrideLessons,
  assignedPlanner,
  todayStudyMinutes,
  auditLogs = [],
}: StudentProgressViewProps) {
  const publishedBaseLessons = (overrideLessons ?? LESSONS).filter(
    (l) => l.published !== false,
  );
  const weeklyMinutesTotal = Object.values(progress.weeklyMinutesByDay).reduce(
    (sum, m) => sum + (m || 0),
    0,
  );
  const metrics = computeStudentPlannerMetrics(
    assignedPlanner,
    todayStudyMinutes,
    weeklyMinutesTotal,
  );

  const quizScores = Object.values(progress.quizHighScores);
  const avgQuiz = quizScores.length
    ? Math.round(quizScores.reduce((a, b) => a + b, 0) / quizScores.length)
    : 0;
  const knownCards = Object.values(progress.flashcardStatus).filter((s) => s === 'known').length;

  return (
    <div className="space-y-8 max-w-5xl">
      <header className="space-y-2">
        <p className="text-xs font-medium text-pink-700 dark:text-pink-300">
          Marie’s Study Plan · Learning & Mastery Overview
        </p>
        <h1 className="font-display font-bold text-3xl text-rose-950 dark:text-pink-50">
          Progress
        </h1>
        <p className="text-sm sm:text-base text-rose-900/80 dark:text-pink-100/80 max-w-2xl">
          See your subject mastery across Grade 7, planner completion rate, quiz scores, and educator feedback.
        </p>
      </header>

      {/* Top Progress Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 tabular-nums">
        <div className="liquid-glass rounded-2xl p-4 space-y-1">
          <p className="text-xs text-rose-800/80 dark:text-pink-200/80 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-pink-600 dark:text-pink-300" aria-hidden="true" />
            <span>Lessons Completed</span>
          </p>
          <p className="font-display font-bold text-2xl text-rose-950 dark:text-pink-50">
            {progress.completedLessonIds.length} / {publishedBaseLessons.length + progress.customLessons.length}
          </p>
        </div>

        <div className="liquid-glass rounded-2xl p-4 space-y-1">
          <p className="text-xs text-rose-800/80 dark:text-pink-200/80 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            <span>Planner Tasks</span>
          </p>
          <p className="font-display font-bold text-2xl text-rose-950 dark:text-pink-50">
            {metrics.completedTasksCount} / {metrics.totalTasksCount}
          </p>
        </div>

        <div className="liquid-glass rounded-2xl p-4 space-y-1">
          <p className="text-xs text-rose-800/80 dark:text-pink-200/80 flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-pink-600 dark:text-pink-300" aria-hidden="true" />
            <span>Quiz High Score Avg</span>
          </p>
          <p className="font-display font-bold text-2xl text-rose-950 dark:text-pink-50">
            {avgQuiz > 0 ? `${avgQuiz}%` : '—'}
          </p>
        </div>

        <div className="liquid-glass rounded-2xl p-4 space-y-1">
          <p className="text-xs text-rose-800/80 dark:text-pink-200/80 flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-amber-500" aria-hidden="true" />
            <span>Flashcards Mastered</span>
          </p>
          <p className="font-display font-bold text-2xl text-rose-950 dark:text-pink-50">
            {knownCards}
          </p>
        </div>
      </div>

      {/* Subject-by-Subject Progress */}
      <section className="liquid-glass rounded-3xl p-6 space-y-4">
        <h2 className="font-display font-bold text-xl text-rose-950 dark:text-pink-50">
          Mastery by Subject (9 Core Subjects)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SUBJECTS.map((subj) => {
            const sp = computeSubjectProgress(progress, subj.id, publishedBaseLessons);
            return (
              <div
                key={subj.id}
                className="p-4 rounded-2xl bg-white/75 dark:bg-rose-950/55 border border-rose-200/70 dark:border-pink-400/20 space-y-2"
              >
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-rose-950 dark:text-pink-50">{subj.name}</span>
                  <span className="font-medium text-pink-700 dark:text-pink-300 tabular-nums">
                    {sp.lessonsCompleted}/{sp.totalLessons} ({sp.masteryPercent}%)
                  </span>
                </div>
                <div className="h-2 rounded-full bg-rose-100 dark:bg-rose-950 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-pink-600 transition-all"
                    style={{ width: `${sp.masteryPercent}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Verified Study Sign-Offs */}
      {auditLogs.length > 0 && (
        <section className="liquid-glass rounded-3xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <ClipboardCheck className="w-5 h-5 text-pink-600 dark:text-pink-300" aria-hidden="true" />
            <h2 className="font-display font-bold text-xl text-rose-950 dark:text-pink-50">
              Verified Study Checkpoints
            </h2>
          </div>
          <div className="space-y-2.5">
            {auditLogs.slice(0, 6).map((log) => (
              <div
                key={log.id}
                className="p-3.5 rounded-xl bg-white/75 dark:bg-rose-950/55 border border-rose-200/70 dark:border-pink-400/20 flex flex-wrap items-center justify-between gap-2 text-xs"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-rose-950 dark:text-pink-50 truncate">
                    {log.title}
                  </p>
                  <p className="text-rose-800/80 dark:text-pink-200/80">
                    {log.adminFeedback || log.verificationBadge || log.detail}
                  </p>
                </div>
                <span className="text-pink-700 dark:text-pink-300 font-medium capitalize shrink-0">
                  {log.adminApproved ? 'Educator Approved' : log.verificationStatus || 'Logged'}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
