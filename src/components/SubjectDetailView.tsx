import { ArrowLeft, BookOpen, BookPlus, CheckCircle2, FileText, Layers } from 'lucide-react';
import { LESSONS } from '../data/curriculum';
import { FLASHCARDS } from '../data/flashcards';
import { QUESTION_BANK } from '../data/questionBank';
import type { SubjectId, UserProgressState } from '../types/study';
import { computeSubjectProgress, getSubjectById } from '../utils/studyEngine';
import { SubjectBadge } from './SubjectBadge';

interface SubjectDetailViewProps {
  subjectId: SubjectId;
  progress: UserProgressState;
  onBack: () => void;
  onOpenLesson: (lessonId: string) => void;
  onOpenFlashcards: (subjectId: SubjectId, unitId?: string) => void;
  onOpenQuiz: (subjectId: SubjectId, unitId?: string) => void;
  onOpenWorksheet: (subjectId: SubjectId, unitId?: string) => void;
  onOpenCustomLessons: () => void;
}

export function SubjectDetailView({
  subjectId,
  progress,
  onBack,
  onOpenLesson,
  onOpenFlashcards,
  onOpenQuiz,
  onOpenWorksheet,
  onOpenCustomLessons,
}: SubjectDetailViewProps) {
  const subject = getSubjectById(subjectId);
  const summary = computeSubjectProgress(progress, subjectId);

  const allLessonsForSubject = [
    ...LESSONS.filter((l) => l.subjectId === subjectId),
    ...progress.customLessons.filter((l) => l.subjectId === subjectId),
  ];
  const allCardsForSubject = [
    ...FLASHCARDS.filter((c) => c.subjectId === subjectId),
    ...progress.customFlashcards.filter((c) => c.subjectId === subjectId),
  ];
  const allQuestionsForSubject = [
    ...QUESTION_BANK.filter((q) => q.subjectId === subjectId),
    ...progress.customQuestions.filter((q) => q.subjectId === subjectId),
  ];

  return (
    <div className="space-y-8">
      <div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-rose-800 dark:text-pink-200 hover:text-rose-950 dark:hover:text-pink-50 mb-4 rounded-lg px-2 py-1 -ml-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to all subjects</span>
        </button>

        <section className="liquid-glass rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="flex items-start gap-4">
            <SubjectBadge subjectId={subject.id} size="lg" />
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-pink-700 dark:text-pink-300">
                Marie’s Study Plan · {subject.units.length} Units
              </p>
              <h1 className="font-display font-bold text-3xl text-rose-950 dark:text-pink-50">
                {subject.name}
              </h1>
              <p className="text-sm sm:text-base text-rose-900/80 dark:text-pink-100/80 max-w-xl">
                {subject.tagline}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenFlashcards(subject.id)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-rose-900 dark:text-pink-100 bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 hover:bg-white dark:hover:bg-rose-900/75 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
            >
              <Layers className="w-4 h-4 text-pink-600 dark:text-pink-400" aria-hidden="true" />
              <span>Study All Flashcards</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenQuiz(subject.id)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-rose-900 dark:text-pink-100 bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 hover:bg-white dark:hover:bg-rose-900/75 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
            >
              <CheckCircle2 className="w-4 h-4 text-pink-600 dark:text-pink-400" aria-hidden="true" />
              <span>Take Subject Quiz</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenWorksheet(subject.id)}
              className="liquid-btn-primary inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>Print Worksheet</span>
            </button>
          </div>
        </section>
      </div>

      {/* Progress Strip */}
      <div className="liquid-glass-subtle rounded-2xl p-4 sm:px-6 flex flex-wrap items-center justify-between gap-4 text-sm">
        <div className="flex flex-wrap items-center gap-4 text-rose-900 dark:text-pink-100 tabular-nums">
          <span>
            <strong className="font-semibold">{summary.masteryPercent}%</strong> overall mastery
          </span>
          <span aria-hidden="true" className="text-rose-300 dark:text-pink-500/50">
            ·
          </span>
          <span>
            <strong className="font-semibold">
              {summary.lessonsCompleted}/{summary.totalLessons}
            </strong>{' '}
            lessons completed
          </span>
          <span aria-hidden="true" className="text-rose-300 dark:text-pink-500/50">
            ·
          </span>
          <span>
            <strong className="font-semibold">
              {summary.flashcardsKnown}/{summary.totalFlashcards}
            </strong>{' '}
            cards mastered
          </span>
        </div>

        <div className="flex items-center gap-4">
          {summary.bestQuizScore !== null && (
            <span className="text-xs font-medium text-pink-700 dark:text-pink-300 tabular-nums">
              Best unit quiz score: {summary.bestQuizScore}%
            </span>
          )}
          <button
            type="button"
            onClick={onOpenCustomLessons}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-pink-700 dark:text-pink-300 hover:underline whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 rounded"
          >
            <BookPlus className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Add custom topic</span>
          </button>
        </div>
      </div>

      {/* Units & Lessons */}
      <div className="space-y-6">
        {subject.units.map((unit) => {
          const unitLessons = allLessonsForSubject.filter((l) => l.unitId === unit.id);
          const unitCardsCount = allCardsForSubject.filter((c) => c.unitId === unit.id).length;
          const unitQuestionsCount = allQuestionsForSubject.filter((q) => q.unitId === unit.id).length;
          const unitHighScore = progress.quizHighScores[unit.id];

          return (
            <section
              key={unit.id}
              aria-labelledby={`unit-${unit.id}`}
              className="liquid-glass rounded-2xl p-6 space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-rose-200/50 dark:border-pink-400/15 pb-4">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-pink-700 dark:text-pink-300">
                    Unit {unit.order}
                    {unit.subtitle ? ` · ${unit.subtitle}` : ''}
                  </p>
                  <h2
                    id={`unit-${unit.id}`}
                    className="font-display font-bold text-xl text-rose-950 dark:text-pink-50"
                  >
                    {unit.title}
                  </h2>
                  <p className="text-sm text-rose-800/80 dark:text-pink-200/80">{unit.description}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {unitCardsCount > 0 && (
                    <button
                      type="button"
                      onClick={() => onOpenFlashcards(subject.id, unit.id)}
                      className="px-3.5 py-2 rounded-xl text-xs font-medium text-rose-900 dark:text-pink-100 bg-white/80 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 hover:bg-white dark:hover:bg-rose-900/75 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
                    >
                      Flashcards ({unitCardsCount})
                    </button>
                  )}
                  {unitQuestionsCount > 0 && (
                    <button
                      type="button"
                      onClick={() => onOpenQuiz(subject.id, unit.id)}
                      className="px-3.5 py-2 rounded-xl text-xs font-medium text-rose-900 dark:text-pink-100 bg-white/80 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 hover:bg-white dark:hover:bg-rose-900/75 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
                    >
                      Unit Quiz {typeof unitHighScore === 'number' ? `(${unitHighScore}%)` : ''}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpenWorksheet(subject.id, unit.id)}
                    className="px-3.5 py-2 rounded-xl text-xs font-medium text-pink-700 dark:text-pink-100 bg-rose-50 dark:bg-pink-950/70 hover:bg-rose-100 dark:hover:bg-pink-900/70 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
                  >
                    Worksheet
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {unitLessons.map((lesson) => {
                  const isDone = progress.completedLessonIds.includes(lesson.id);
                  return (
                    <div
                      key={lesson.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-white/70 dark:bg-rose-950/55 border border-rose-200/60 dark:border-pink-400/20"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-rose-700/90 dark:text-pink-300/90">
                          <BookOpen className="w-3.5 h-3.5 text-pink-600 dark:text-pink-400" aria-hidden="true" />
                          <span className="capitalize">{lesson.difficulty.replace('-', ' ')}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{lesson.estimatedMinutes} min</span>
                          {lesson.isCustom && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-medium text-pink-700 dark:text-pink-300">
                                {lesson.customSubjectLabel || 'Custom Lesson'}
                              </span>
                            </>
                          )}
                          {isDone && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-semibold text-emerald-700 dark:text-emerald-300">
                                Completed
                              </span>
                            </>
                          )}
                        </div>
                        <h3 className="font-display font-semibold text-base text-rose-950 dark:text-pink-50">
                          {lesson.title}
                        </h3>
                        <p className="text-sm text-rose-800/80 dark:text-pink-200/80">
                          {lesson.summary}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenLesson(lesson.id)}
                        className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 ${
                          isDone
                            ? 'bg-white dark:bg-rose-950/75 text-rose-900 dark:text-pink-100 border border-rose-200 dark:border-pink-400/25 hover:bg-rose-50 dark:hover:bg-rose-900/80'
                            : 'liquid-btn-primary'
                        }`}
                      >
                        {isDone ? 'Review Lesson' : 'Start Lesson'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
