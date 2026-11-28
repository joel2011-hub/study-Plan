import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Layers,
  Loader2,
  Palette,
  Volume2,
} from 'lucide-react';
import { LESSONS } from '../data/curriculum';
import type { Flashcard, Lesson, QuizQuestion, UserProgressState } from '../types/study';
import {
  getSubjectById,
  getUnitTitle,
  normalizeAiStudyPackPayload,
} from '../utils/studyEngine';
import { StudyCoachPanel } from './StudyCoachPanel';
import { SubjectBadge } from './SubjectBadge';

interface LessonViewProps {
  lesson: Lesson;
  progress: UserProgressState;
  onBackToSubject: () => void;
  onMarkComplete: (lesson: Lesson) => void;
  onOpenLesson: (lessonId: string) => void;
  onOpenQuiz: (subjectId: Lesson['subjectId'], unitId: string) => void;
  onAddCustomStudyPack: (flashcards: Flashcard[], questions: QuizQuestion[]) => void;
}

export function LessonView({
  lesson,
  progress,
  onBackToSubject,
  onMarkComplete,
  onOpenLesson,
  onOpenQuiz,
  onAddCustomStudyPack,
}: LessonViewProps) {
  const [selectedReviewOption, setSelectedReviewOption] = useState<number | null>(null);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [packLoading, setPackLoading] = useState(false);
  const [packNotice, setPackNotice] = useState<{ text: string; isError?: boolean } | null>(null);

  useEffect(() => {
    setSelectedReviewOption(null);
    setReviewSubmitted(false);
    setPackNotice(null);
  }, [lesson.id]);

  const subject = getSubjectById(lesson.subjectId);
  const unitTitle = lesson.customSubjectLabel || getUnitTitle(lesson.subjectId, lesson.unitId);
  const isCompleted = progress.completedLessonIds.includes(lesson.id);

  const subjectLessons = [...LESSONS, ...progress.customLessons].filter(
    (l) => l.subjectId === lesson.subjectId,
  );
  const currentIdx = subjectLessons.findIndex((l) => l.id === lesson.id);
  const nextLesson =
    currentIdx >= 0 && currentIdx + 1 < subjectLessons.length
      ? subjectLessons[currentIdx + 1]
      : null;

  const isReviewCorrect =
    reviewSubmitted && selectedReviewOption === lesson.reviewCheck.correctIndex;

  const lessonContextText = [
    lesson.summary,
    ...lesson.learningObjectives,
    ...lesson.keyVocabulary.map((v) => `${v.term}: ${v.definition}`),
    ...lesson.sections.flatMap((s) => [s.heading, ...s.paragraphs]),
  ].join('\n');

  const handleGenerateStudyPack = async () => {
    if (packLoading) return;
    setPackLoading(true);
    setPackNotice(null);
    try {
      const res = await fetch('/api/ai/generate-study-pack', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: lesson.title,
          subjectName: lesson.customSubjectLabel || subject.name,
          content: lessonContextText,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not generate extra study cards and quiz questions.');
      }

      const normalized = normalizeAiStudyPackPayload(data, {
        subjectId: lesson.subjectId,
        unitId: lesson.unitId,
        difficulty: lesson.difficulty,
      });

      onAddCustomStudyPack(normalized.flashcards, normalized.questions);
      setPackNotice({
        text: `Added ${normalized.flashcards.length} flashcards and ${normalized.questions.length} quiz questions to ${subject.name}.`,
      });
    } catch (err) {
      setPackNotice({
        text: err instanceof Error ? err.message : 'Unable to generate study pack right now.',
        isError: true,
      });
    } finally {
      setPackLoading(false);
    }
  };

  return (
    <article className="space-y-6 max-w-4xl">
      <div>
        <button
          type="button"
          onClick={onBackToSubject}
          className="inline-flex items-center gap-2 text-sm font-medium text-rose-800 dark:text-pink-200 hover:text-rose-950 dark:hover:text-pink-50 mb-4 rounded-lg px-2 py-1 -ml-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>{lesson.isCustom ? 'Back to My Lessons' : `Back to ${subject.name}`}</span>
        </button>

        {/* Lesson Header */}
        <header className="liquid-glass rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <SubjectBadge subjectId={lesson.subjectId} size="md" />
              <div className="text-xs text-rose-800/80 dark:text-pink-200/80">
                <span>{lesson.customSubjectLabel || subject.name}</span>
                <span aria-hidden="true"> · </span>
                <span>{unitTitle}</span>
                <span aria-hidden="true"> · </span>
                <span className="tabular-nums">{lesson.estimatedMinutes} min read</span>
                {lesson.isCustom && (
                  <>
                    <span aria-hidden="true"> · </span>
                    <span>{lesson.aiGenerated ? 'AI-assisted lesson' : 'Custom lesson'}</span>
                  </>
                )}
              </div>
            </div>

            {isCompleted && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>Completed</span>
              </span>
            )}
          </div>

          <h1 className="font-display font-bold text-2xl sm:text-3xl text-rose-950 dark:text-pink-50 text-balance">
            {lesson.title}
          </h1>
          <p className="text-base text-rose-900/85 dark:text-pink-100/85 leading-relaxed">
            {lesson.summary}
          </p>
        </header>
      </div>

      {/* Learning Objectives */}
      <section aria-labelledby="objectives-heading" className="liquid-glass rounded-2xl p-6 space-y-3">
        <h2 id="objectives-heading" className="font-display font-bold text-lg text-rose-950 dark:text-pink-50">
          Learning Objectives
        </h2>
        <ul className="space-y-2 text-sm sm:text-base text-rose-900/90 dark:text-pink-100/90 list-disc pl-5">
          {lesson.learningObjectives.map((obj, idx) => (
            <li key={idx} className="leading-relaxed">
              {obj}
            </li>
          ))}
        </ul>
      </section>

      {/* Key Vocabulary */}
      {lesson.keyVocabulary.length > 0 && (
        <section aria-labelledby="vocab-heading" className="liquid-glass rounded-2xl p-6 space-y-4">
          <h2 id="vocab-heading" className="font-display font-bold text-lg text-rose-950 dark:text-pink-50">
            Key Vocabulary
          </h2>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {lesson.keyVocabulary.map((vocab) => (
              <div
                key={vocab.term}
                className="p-4 rounded-xl bg-rose-50/55 dark:bg-rose-950/55 border border-rose-200/40 dark:border-pink-400/15 space-y-1"
              >
                <dt className="font-display font-semibold text-sm text-rose-950 dark:text-pink-50">
                  {vocab.term}
                </dt>
                {vocab.pronunciationHint && (
                  <dd className="text-xs text-pink-700 dark:text-pink-300 inline-flex items-center gap-1">
                    <Volume2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{vocab.pronunciationHint}</span>
                  </dd>
                )}
                <dd className="text-sm text-rose-900/85 dark:text-pink-100/85 leading-relaxed">
                  {vocab.definition}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {/* Core Explanations & Contextual Callouts */}
      <div className="space-y-5">
        {lesson.sections.map((section, idx) => (
          <section key={idx} className="liquid-glass rounded-2xl p-6 space-y-4">
            <h2 className="font-display font-bold text-xl text-rose-950 dark:text-pink-50">
              {section.heading}
            </h2>
            {section.paragraphs.map((para, pIdx) => (
              <p key={pIdx} className="text-base text-rose-900/90 dark:text-pink-100/90 leading-relaxed">
                {para}
              </p>
            ))}

            {section.calloutTitle && section.calloutBody && (
              <div
                className={`rounded-2xl p-5 border space-y-2 ${
                  section.calloutTone === 'safety'
                    ? 'bg-amber-50/85 dark:bg-amber-950/50 border-amber-300/80 dark:border-amber-500/40 text-amber-950 dark:text-amber-100'
                    : section.calloutTone === 'creative'
                      ? 'bg-rose-50/90 dark:bg-pink-950/55 border-rose-200 dark:border-pink-400/25 text-rose-950 dark:text-pink-100'
                      : 'bg-white/85 dark:bg-rose-950/60 border-rose-200/80 dark:border-pink-400/25 text-rose-950 dark:text-pink-50'
                }`}
              >
                <div className="flex items-center gap-2 font-display font-semibold text-sm">
                  {section.calloutTone === 'safety' ? (
                    <AlertTriangle className="w-4 h-4 text-amber-700 dark:text-amber-300 shrink-0" aria-hidden="true" />
                  ) : section.calloutTone === 'creative' ? (
                    <Palette className="w-4 h-4 text-rose-700 dark:text-pink-300 shrink-0" aria-hidden="true" />
                  ) : (
                    <BookOpen className="w-4 h-4 text-pink-700 dark:text-pink-300 shrink-0" aria-hidden="true" />
                  )}
                  <span>{section.calloutTitle}</span>
                </div>
                <p className="text-sm leading-relaxed whitespace-pre-line">{section.calloutBody}</p>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Step-by-Step Worked Examples (Pre-Algebra, ICT, etc.) */}
      {lesson.workedExamples && lesson.workedExamples.length > 0 && (
        <section aria-labelledby="examples-heading" className="liquid-glass rounded-2xl p-6 space-y-5">
          <h2 id="examples-heading" className="font-display font-bold text-xl text-rose-950 dark:text-pink-50">
            Worked Examples (Step by Step)
          </h2>
          <div className="space-y-4">
            {lesson.workedExamples.map((ex, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl bg-rose-50/55 dark:bg-rose-950/55 border border-rose-200/40 dark:border-pink-400/15 space-y-3"
              >
                <h3 className="font-display font-semibold text-base text-rose-950 dark:text-pink-50">
                  {ex.title}
                </h3>
                <p className="font-mono text-sm bg-white/80 dark:bg-rose-950/80 px-3.5 py-2.5 rounded-lg text-rose-950 dark:text-pink-50">
                  {ex.problem}
                </p>
                <ol className="space-y-1.5 text-sm text-rose-900/90 dark:text-pink-100/90 list-decimal pl-5">
                  {ex.steps.map((step, sIdx) => (
                    <li key={sIdx} className="leading-relaxed">
                      {step}
                    </li>
                  ))}
                </ol>
                {ex.finalAnswer && (
                  <p className="text-sm font-semibold text-pink-800 dark:text-pink-300 pt-1">
                    Final Answer: <span className="font-mono">{ex.finalAnswer}</span>
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* AI Study Coach & Practice Pack Generator for This Lesson */}
      <StudyCoachPanel
        contextTitle={lesson.title}
        contextText={lessonContextText}
        compact
      />

      {/* Quick End-of-Lesson Review Check */}
      <section aria-labelledby="review-check-heading" className="liquid-glass rounded-2xl p-6 space-y-4">
        <h2 id="review-check-heading" className="font-display font-bold text-lg text-rose-950 dark:text-pink-50">
          Quick Review Check
        </h2>
        <p className="text-base font-medium text-rose-950 dark:text-pink-50">
          {lesson.reviewCheck.question}
        </p>

        <fieldset className="space-y-2">
          <legend className="sr-only">Choose the best answer</legend>
          {lesson.reviewCheck.options.map((opt, idx) => {
            const selected = selectedReviewOption === idx;
            const isCorrectChoice = idx === lesson.reviewCheck.correctIndex;
            let rowStyle =
              'bg-white/75 dark:bg-rose-950/55 border-rose-200/70 dark:border-pink-400/20 text-rose-950 dark:text-pink-50 hover:bg-white dark:hover:bg-rose-900/65';
            if (reviewSubmitted) {
              if (isCorrectChoice)
                rowStyle =
                  'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-400 dark:border-emerald-500/60 text-emerald-950 dark:text-emerald-100';
              else if (selected && !isCorrectChoice)
                rowStyle =
                  'bg-rose-100/90 dark:bg-rose-900/70 border-rose-400 dark:border-rose-400 text-rose-950 dark:text-rose-100';
            } else if (selected) {
              rowStyle =
                'bg-pink-50 dark:bg-pink-950/70 border-pink-500 dark:border-pink-400 text-rose-950 dark:text-pink-50';
            }

            return (
              <label
                key={idx}
                className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${rowStyle}`}
              >
                <input
                  type="radio"
                  name={`lesson-review-${lesson.id}`}
                  checked={selected}
                  onChange={() => {
                    setSelectedReviewOption(idx);
                    setReviewSubmitted(false);
                  }}
                  className="mt-0.5 accent-pink-600"
                />
                <span className="text-sm leading-relaxed">{opt}</span>
              </label>
            );
          })}
        </fieldset>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={selectedReviewOption === null}
            onClick={() => setReviewSubmitted(true)}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-rose-950 dark:bg-pink-600 text-white hover:bg-rose-900 dark:hover:bg-pink-500 disabled:opacity-45 disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
          >
            Check Answer
          </button>

          {reviewSubmitted && (
            <p
              role="status"
              className={`text-sm font-medium ${
                isReviewCorrect
                  ? 'text-emerald-800 dark:text-emerald-300'
                  : 'text-rose-900 dark:text-rose-200'
              }`}
            >
              {isReviewCorrect ? 'Correct! ' : 'Good try — '}
              {lesson.reviewCheck.explanation}
            </p>
          )}
        </div>
      </section>

      {/* Lesson Completion & Next Actions */}
      <footer className="liquid-glass rounded-2xl p-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onMarkComplete(lesson)}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 ${
                isCompleted
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'liquid-btn-primary'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>{isCompleted ? 'Completed (Log Review)' : 'Mark Lesson Complete'}</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenQuiz(lesson.subjectId, lesson.unitId)}
              className="px-4 py-2.5 rounded-xl text-sm font-medium text-rose-900 dark:text-pink-100 bg-white/80 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 hover:bg-white dark:hover:bg-rose-900/75 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
            >
              Try Unit Quiz
            </button>

            <button
              type="button"
              disabled={packLoading}
              onClick={handleGenerateStudyPack}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium text-pink-700 dark:text-pink-200 bg-rose-50/90 dark:bg-pink-950/60 border border-rose-200/80 dark:border-pink-400/25 hover:bg-rose-100 dark:hover:bg-pink-900/60 disabled:opacity-55 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
            >
              {packLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              ) : (
                <Layers className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{packLoading ? 'Generating pack...' : 'AI Cards & Quiz'}</span>
            </button>
          </div>

          {nextLesson && (
            <button
              type="button"
              onClick={() => onOpenLesson(nextLesson.id)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-pink-700 dark:text-pink-300 hover:underline whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 rounded px-1"
            >
              <span>Next: {nextLesson.title}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {packNotice && (
          <p
            role={packNotice.isError ? 'alert' : 'status'}
            className={`text-xs font-medium rounded-xl px-3.5 py-2 border ${
              packNotice.isError
                ? 'bg-rose-50 dark:bg-rose-950/70 border-rose-300 dark:border-rose-500/40 text-rose-800 dark:text-rose-200'
                : 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-500/30 text-emerald-900 dark:text-emerald-200'
            }`}
          >
            {packNotice.text}
          </p>
        )}
      </footer>
    </article>
  );
}
