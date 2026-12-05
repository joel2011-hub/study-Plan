import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  Compass,
  Eye,
  EyeOff,
  HelpCircle,
  Layers,
  Lightbulb,
  Loader2,
  Palette,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { LESSONS } from '../data/curriculum';
import type { Flashcard, Lesson, QuizQuestion, UserProgressState } from '../types/study';
import {
  getSubjectById,
  getUnitTitle,
  normalizeAiStudyPackPayload,
} from '../utils/studyEngine';
import { isSpeechSupported, speakText } from '../utils/speech';
import { useStudyFocusTracker } from '../utils/useStudyFocusTracker';
import { StudyCoachPanel } from './StudyCoachPanel';
import { SubjectBadge } from './SubjectBadge';
import { LessonDiagram } from './LessonDiagram';
import { RichInlineText } from './RichInlineText';

export interface LessonProofMeta {
  activeSeconds: number;
  tabSwitches: number;
  reviewPassed: boolean;
  studentWorkNotes?: string;
}

interface LessonViewProps {
  lesson: Lesson;
  progress: UserProgressState;
  overrideLessons?: Lesson[];
  onBackToSubject: () => void;
  onMarkComplete: (lesson: Lesson, proof?: LessonProofMeta) => void;
  onOpenLesson: (lessonId: string) => void;
  onOpenQuiz: (subjectId: Lesson['subjectId'], unitId: string) => void;
  onAddCustomStudyPack: (flashcards: Flashcard[], questions: QuizQuestion[]) => void;
}

export function LessonView({
  lesson,
  progress,
  overrideLessons,
  onBackToSubject,
  onMarkComplete,
  onOpenLesson,
  onOpenQuiz,
  onAddCustomStudyPack,
}: LessonViewProps) {
  const [selectedReviewOption, setSelectedReviewOption] = useState<number | null>(null);
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [assessmentSelections, setAssessmentSelections] = useState<Record<number, number | null>>({});
  const [assessmentSubmitted, setAssessmentSubmitted] = useState<Record<number, boolean>>({});
  const [revealedHints, setRevealedHints] = useState<Record<number, boolean>>({});
  const [revealedSolutions, setRevealedSolutions] = useState<Record<number, boolean>>({});
  const [revealedAnswerKeys, setRevealedAnswerKeys] = useState<Record<number, boolean>>({});
  const [independentNotes, setIndependentNotes] = useState<Record<number, string>>({});
  const [workReflection, setWorkReflection] = useState('');
  const [packLoading, setPackLoading] = useState(false);
  const [packNotice, setPackNotice] = useState<{ text: string; isError?: boolean } | null>(null);
  const { activeSeconds, tabSwitches } = useStudyFocusTracker(lesson.id, true);

  useEffect(() => {
    setSelectedReviewOption(null);
    setReviewSubmitted(false);
    setAssessmentSelections({});
    setAssessmentSubmitted({});
    setRevealedHints({});
    setRevealedSolutions({});
    setRevealedAnswerKeys({});
    setIndependentNotes({});
    setWorkReflection('');
    setPackNotice(null);
  }, [lesson.id]);

  const subject = getSubjectById(lesson.subjectId);
  const unitTitle = lesson.customSubjectLabel || getUnitTitle(lesson.subjectId, lesson.unitId);
  const isCompleted = progress.completedLessonIds.includes(lesson.id);

  const subjectLessons = useMemo(() => {
    const base = (overrideLessons ?? LESSONS).filter((l) => l.published !== false);
    const map = new Map<string, Lesson>();
    for (const l of base) {
      if (l.subjectId === lesson.subjectId) map.set(l.id, l);
    }
    for (const l of progress.customLessons) {
      if (l.subjectId === lesson.subjectId) map.set(l.id, l);
    }
    return Array.from(map.values()).sort((a, b) => {
      const seqA = a.sequenceOrder ?? 9999;
      const seqB = b.sequenceOrder ?? 9999;
      if (seqA !== seqB) return seqA - seqB;
      return a.title.localeCompare(b.title);
    });
  }, [overrideLessons, progress.customLessons, lesson.subjectId]);

  const currentIdx = subjectLessons.findIndex((l) => l.id === lesson.id);
  const prevLesson = currentIdx > 0 ? subjectLessons[currentIdx - 1] : null;
  const nextLesson =
    currentIdx >= 0 && currentIdx + 1 < subjectLessons.length
      ? subjectLessons[currentIdx + 1]
      : null;

  const isReviewCorrect =
    reviewSubmitted && selectedReviewOption === lesson.reviewCheck.correctIndex;

  const extraAssessmentItems = useMemo(() => {
    const items = lesson.assessmentItems ?? [];
    return items.filter((item) => item.question !== lesson.reviewCheck.question);
  }, [lesson.assessmentItems, lesson.reviewCheck.question]);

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

        {/* 1. Lesson Title & 2. Lesson Overview Header */}
        <header className="liquid-glass rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <SubjectBadge subjectId={lesson.subjectId} size="md" />
              <div className="text-xs text-rose-800/85 dark:text-pink-200/85 space-y-0.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span>Grade 7</span>
                  <span aria-hidden="true">›</span>
                  <span>{lesson.customSubjectLabel || subject.name}</span>
                  <span aria-hidden="true">›</span>
                  <span>{unitTitle}</span>
                  {lesson.topicTitle && (
                    <>
                      <span aria-hidden="true">›</span>
                      <span>{lesson.topicTitle}</span>
                    </>
                  )}
                  {lesson.subtopicTitle && (
                    <>
                      <span aria-hidden="true">›</span>
                      <span className="font-semibold">{lesson.subtopicTitle}</span>
                    </>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-2 tabular-nums">
                  <span>{lesson.estimatedMinutes} min read</span>
                  <span aria-hidden="true">·</span>
                  <span className="capitalize">{lesson.difficulty.replace('-', ' ')}</span>
                  {lesson.progressionStage && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="capitalize font-semibold text-pink-700 dark:text-pink-300">
                        {lesson.progressionStage} Stage
                      </span>
                    </>
                  )}
                  {lesson.isCustom && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{lesson.aiGenerated ? 'AI-assisted lesson' : 'Custom lesson'}</span>
                    </>
                  )}
                </div>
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
            <RichInlineText text={lesson.title} />
          </h1>
          <p className="text-base text-rose-900/85 dark:text-pink-100/85 leading-relaxed">
            <RichInlineText text={lesson.summary} />
          </p>

          {lesson.standards && lesson.standards.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-[11px] font-medium text-rose-700 dark:text-pink-300">
                US Standards:
              </span>
              {lesson.standards.map((code) => (
                <span
                  key={code}
                  className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-white/75 dark:bg-rose-950/60 border border-rose-200/70 dark:border-pink-400/20 text-rose-900 dark:text-pink-100"
                >
                  {code}
                </span>
              ))}
            </div>
          )}

          <nav aria-label="Lesson sections" className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-rose-200/50 dark:border-pink-400/15 text-xs">
            <span className="font-medium text-rose-700/80 dark:text-pink-300/80 mr-1">Jump to:</span>
            {lesson.keyVocabulary.length > 0 && (
              <a href="#vocab-heading" className="px-2.5 py-1 rounded-lg bg-white/75 dark:bg-rose-950/55 border border-rose-200/60 dark:border-pink-400/20 text-rose-900 dark:text-pink-100 hover:bg-rose-50 dark:hover:bg-rose-900/60">
                Vocabulary
              </a>
            )}
            <a href="#lesson-sections-start" className="px-2.5 py-1 rounded-lg bg-white/75 dark:bg-rose-950/55 border border-rose-200/60 dark:border-pink-400/20 text-rose-900 dark:text-pink-100 hover:bg-rose-50 dark:hover:bg-rose-900/60">
              Lesson Notes
            </a>
            {lesson.diagram && (
              <a href="#lesson-diagram-anchor" className="px-2.5 py-1 rounded-lg bg-white/75 dark:bg-rose-950/55 border border-rose-200/60 dark:border-pink-400/20 text-rose-900 dark:text-pink-100 hover:bg-rose-50 dark:hover:bg-rose-900/60">
                Interactive Model
              </a>
            )}
            {lesson.workedExamples && lesson.workedExamples.length > 0 && (
              <a href="#examples-heading" className="px-2.5 py-1 rounded-lg bg-white/75 dark:bg-rose-950/55 border border-rose-200/60 dark:border-pink-400/20 text-rose-900 dark:text-pink-100 hover:bg-rose-50 dark:hover:bg-rose-900/60">
                Examples
              </a>
            )}
            <a href="#review-check-heading" className="px-2.5 py-1 rounded-lg bg-white/75 dark:bg-rose-950/55 border border-rose-200/60 dark:border-pink-400/20 text-rose-900 dark:text-pink-100 hover:bg-rose-50 dark:hover:bg-rose-900/60">
              Knowledge Check
            </a>
          </nav>
        </header>
      </div>

      {/* 3. Learning Objectives & 4. Prerequisite Knowledge */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <section
          aria-labelledby="objectives-heading"
          className="liquid-glass rounded-2xl p-6 space-y-3"
        >
          <h2
            id="objectives-heading"
            className="font-display font-bold text-lg text-rose-950 dark:text-pink-50"
          >
            Learning Objectives
          </h2>
          <ul className="space-y-2 text-sm text-rose-900/90 dark:text-pink-100/90 list-disc pl-5">
            {lesson.learningObjectives.map((obj, idx) => (
              <li key={idx} className="leading-relaxed">
                <RichInlineText text={obj} />
              </li>
            ))}
          </ul>
        </section>

        {lesson.prerequisiteKnowledge && lesson.prerequisiteKnowledge.length > 0 && (
          <section
            aria-labelledby="prereq-heading"
            className="liquid-glass rounded-2xl p-6 space-y-3"
          >
            <h2
              id="prereq-heading"
              className="font-display font-bold text-lg text-rose-950 dark:text-pink-50 flex items-center gap-2"
            >
              <Compass className="w-4 h-4 text-pink-600 dark:text-pink-400" aria-hidden="true" />
              <span>Prerequisite Knowledge</span>
            </h2>
            <ul className="space-y-2 text-sm text-rose-900/90 dark:text-pink-100/90 list-disc pl-5">
              {lesson.prerequisiteKnowledge.map((item, idx) => (
                <li key={idx} className="leading-relaxed">
                  <RichInlineText text={item} />
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {/* 4b. Important Concepts / Key Takeaways */}
      {lesson.importantConcepts && lesson.importantConcepts.length > 0 && (
        <section aria-labelledby="important-concepts-heading" className="liquid-glass rounded-2xl p-6 space-y-3 border border-purple-300/60 dark:border-purple-400/25">
          <h2
            id="important-concepts-heading"
            className="font-display font-bold text-lg text-rose-950 dark:text-pink-50 flex items-center gap-2"
          >
            <Lightbulb className="w-4 h-4 text-purple-600 dark:text-purple-400" aria-hidden="true" />
            <span>Core Concepts & Key Takeaways</span>
          </h2>
          <ul className="space-y-2 text-sm sm:text-base text-rose-900/90 dark:text-pink-100/90 list-disc pl-5">
            {lesson.importantConcepts.map((concept, idx) => (
              <li key={idx} className="leading-relaxed font-medium">
                <RichInlineText text={concept} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 6. Important Definitions / Key Vocabulary */}
      {lesson.keyVocabulary.length > 0 && (
        <section aria-labelledby="vocab-heading" className="liquid-glass rounded-2xl p-6 space-y-4 scroll-mt-20">
          <h2
            id="vocab-heading"
            className="font-display font-bold text-lg text-rose-950 dark:text-pink-50"
          >
            Important Definitions & Key Vocabulary
          </h2>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {lesson.keyVocabulary.map((vocab) => (
              <div
                key={vocab.term}
                className="p-4 rounded-xl bg-rose-50/55 dark:bg-rose-950/55 border border-rose-200/40 dark:border-pink-400/15 space-y-1.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <dt className="font-display font-semibold text-sm text-rose-950 dark:text-pink-50">
                    <RichInlineText text={vocab.term} />
                  </dt>
                  {isSpeechSupported() && (
                    <button
                      type="button"
                      onClick={() => speakText(vocab.term, lesson.subjectId)}
                      aria-label={`Listen to pronunciation of ${vocab.term}`}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium bg-white/85 dark:bg-rose-950/75 border border-rose-200/70 dark:border-pink-400/20 text-pink-700 dark:text-pink-300 hover:bg-pink-50 dark:hover:bg-rose-900/75 shrink-0"
                    >
                      <Volume2 className="w-3 h-3" aria-hidden="true" />
                      <span>Listen</span>
                    </button>
                  )}
                </div>
                {vocab.pronunciationHint && (
                  <dd className="text-xs text-pink-700 dark:text-pink-300 inline-flex items-center gap-1">
                    <span>{vocab.pronunciationHint}</span>
                  </dd>
                )}
                <dd className="text-sm text-rose-900/85 dark:text-pink-100/85 leading-relaxed">
                  <RichInlineText text={vocab.definition} />
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {/* 5. Detailed Explanations & Contextual Callouts */}
      <div id="lesson-sections-start" className="space-y-5 scroll-mt-20">
        {lesson.sections.map((section, idx) => (
          <section key={idx} className="liquid-glass rounded-2xl p-6 space-y-4">
            <h2 className="font-display font-bold text-xl text-rose-950 dark:text-pink-50">
              <RichInlineText text={section.heading} />
            </h2>
            {section.paragraphs.map((para, pIdx) => (
              <p
                key={pIdx}
                className="text-base text-rose-900/90 dark:text-pink-100/90 leading-relaxed"
              >
                <RichInlineText text={para} />
              </p>
            ))}

            {section.bullets && section.bullets.length > 0 && (
              <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-rose-900/90 dark:text-pink-100/90">
                {section.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="leading-relaxed">
                    <RichInlineText text={bullet} />
                  </li>
                ))}
              </ul>
            )}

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
                    <AlertTriangle
                      className="w-4 h-4 text-amber-700 dark:text-amber-300 shrink-0"
                      aria-hidden="true"
                    />
                  ) : section.calloutTone === 'creative' ? (
                    <Palette
                      className="w-4 h-4 text-rose-700 dark:text-pink-300 shrink-0"
                      aria-hidden="true"
                    />
                  ) : (
                    <BookOpen
                      className="w-4 h-4 text-pink-700 dark:text-pink-300 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <span><RichInlineText text={section.calloutTitle} /></span>
                </div>
                <p className="text-sm leading-relaxed whitespace-pre-line">
                  <RichInlineText text={section.calloutBody} />
                </p>
              </div>
            )}
          </section>
        ))}
      </div>

      {/* 5b. Interactive SVG Lesson Model */}
      <div id="lesson-diagram-anchor" className="scroll-mt-20">
        <LessonDiagram diagram={lesson.diagram} />
      </div>

      {/* 7. Step-by-Step Worked Examples */}
      {lesson.workedExamples && lesson.workedExamples.length > 0 && (
        <section
          aria-labelledby="examples-heading"
          className="liquid-glass rounded-2xl p-6 space-y-5"
        >
          <h2
            id="examples-heading"
            className="font-display font-bold text-xl text-rose-950 dark:text-pink-50"
          >
            Worked Examples (Step by Step)
          </h2>
          <div className="space-y-4">
            {lesson.workedExamples.map((ex, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl bg-rose-50/55 dark:bg-rose-950/55 border border-rose-200/40 dark:border-pink-400/15 space-y-3"
              >
                <h3 className="font-display font-semibold text-base text-rose-950 dark:text-pink-50">
                  <RichInlineText text={ex.title} />
                </h3>
                <p className="font-mono text-sm bg-white/80 dark:bg-rose-950/80 px-3.5 py-2.5 rounded-lg text-rose-950 dark:text-pink-50">
                  <RichInlineText text={ex.problem} />
                </p>
                <ol className="space-y-1.5 text-sm text-rose-900/90 dark:text-pink-100/90 list-decimal pl-5">
                  {ex.steps.map((step, sIdx) => (
                    <li key={sIdx} className="leading-relaxed">
                      <RichInlineText text={step} />
                    </li>
                  ))}
                </ol>
                {ex.finalAnswer && (
                  <p className="text-sm font-semibold text-pink-800 dark:text-pink-300 pt-1">
                    Final Answer: <span className="font-mono"><RichInlineText text={ex.finalAnswer} /></span>
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 8. Real-World Applications */}
      {lesson.realWorldApplications && lesson.realWorldApplications.length > 0 && (
        <section
          aria-labelledby="real-world-heading"
          className="liquid-glass rounded-2xl p-6 space-y-3"
        >
          <h2
            id="real-world-heading"
            className="font-display font-bold text-lg text-rose-950 dark:text-pink-50 flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-pink-600 dark:text-pink-400" aria-hidden="true" />
            <span>Real-World Applications</span>
          </h2>
          <ul className="space-y-2 text-sm sm:text-base text-rose-900/90 dark:text-pink-100/90 list-disc pl-5">
            {lesson.realWorldApplications.map((app, idx) => (
              <li key={idx} className="leading-relaxed">
                <RichInlineText text={app} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* 9. Common Mistakes and Misconceptions */}
      {lesson.commonMistakes && lesson.commonMistakes.length > 0 && (
        <section
          aria-labelledby="mistakes-heading"
          className="liquid-glass rounded-2xl p-6 space-y-4"
        >
          <h2
            id="mistakes-heading"
            className="font-display font-bold text-lg text-rose-950 dark:text-pink-50 flex items-center gap-2"
          >
            <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" aria-hidden="true" />
            <span>Common Mistakes & How to Avoid Them</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {lesson.commonMistakes.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-amber-50/75 dark:bg-amber-950/35 border border-amber-200/80 dark:border-amber-500/25 space-y-2 text-sm"
              >
                <p className="font-semibold text-amber-950 dark:text-amber-200">
                  Mistake: <RichInlineText text={item.mistake} />
                </p>
                <p className="text-rose-900/90 dark:text-pink-100/90 leading-relaxed">
                  <strong className="text-emerald-800 dark:text-emerald-300">Correction:</strong>{' '}
                  <RichInlineText text={item.correction} />
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 10. Interactive Guided Practice */}
      {lesson.guidedPractice && lesson.guidedPractice.length > 0 && (
        <section
          aria-labelledby="guided-heading"
          className="liquid-glass rounded-2xl p-6 space-y-4"
        >
          <div>
            <h2
              id="guided-heading"
              className="font-display font-bold text-lg text-rose-950 dark:text-pink-50 flex items-center gap-2"
            >
              <Lightbulb className="w-4 h-4 text-pink-600 dark:text-pink-400" aria-hidden="true" />
              <span>Guided Practice</span>
            </h2>
            <p className="text-xs text-rose-800/80 dark:text-pink-200/80 mt-0.5">
              Try each prompt first, then reveal a hint or check the complete solution.
            </p>
          </div>
          <div className="space-y-4">
            {lesson.guidedPractice.map((item, idx) => {
              const showHint = Boolean(revealedHints[idx]);
              const showSol = Boolean(revealedSolutions[idx]);
              return (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-white/75 dark:bg-rose-950/55 border border-rose-200/60 dark:border-pink-400/20 space-y-3"
                >
                  <p className="text-sm sm:text-base font-medium text-rose-950 dark:text-pink-50">
                    {idx + 1}. <RichInlineText text={item.prompt} />
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedHints((prev) => ({ ...prev, [idx]: !prev[idx] }))
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-50 dark:bg-pink-950/60 text-pink-800 dark:text-pink-200 border border-rose-200/80 dark:border-pink-400/25 hover:bg-rose-100 dark:hover:bg-pink-900/60 transition-colors"
                    >
                      <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedSolutions((prev) => ({ ...prev, [idx]: !prev[idx] }))
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-rose-950/80 text-rose-900 dark:text-pink-100 border border-rose-200/80 dark:border-pink-400/25 hover:bg-rose-50 dark:hover:bg-rose-900/70 transition-colors"
                    >
                      {showSol ? (
                        <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{showSol ? 'Hide Solution' : 'Reveal Solution'}</span>
                    </button>
                  </div>

                  {showHint && (
                    <p className="text-xs sm:text-sm text-pink-900 dark:text-pink-100 bg-pink-50/90 dark:bg-pink-950/55 border border-pink-200/80 dark:border-pink-400/25 rounded-lg p-3">
                      <strong>Hint:</strong> <RichInlineText text={item.hint} />
                    </p>
                  )}

                  {showSol && (
                    <p className="text-xs sm:text-sm text-emerald-950 dark:text-emerald-100 bg-emerald-50/90 dark:bg-emerald-950/45 border border-emerald-200 dark:border-emerald-500/30 rounded-lg p-3">
                      <strong>Solution:</strong> <RichInlineText text={item.solution} />
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 11. Independent Practice */}
      {lesson.independentPractice && lesson.independentPractice.length > 0 && (
        <section
          aria-labelledby="independent-heading"
          className="liquid-glass rounded-2xl p-6 space-y-4"
        >
          <div>
            <h2
              id="independent-heading"
              className="font-display font-bold text-lg text-rose-950 dark:text-pink-50 flex items-center gap-2"
            >
              <ClipboardList className="w-4 h-4 text-pink-600 dark:text-pink-400" aria-hidden="true" />
              <span>Independent Practice</span>
            </h2>
            <p className="text-xs text-rose-800/80 dark:text-pink-200/80 mt-0.5">
              Work out your own answers below, then reveal each answer key to self-check.
            </p>
          </div>
          <div className="space-y-4">
            {lesson.independentPractice.map((item, idx) => {
              const showKey = Boolean(revealedAnswerKeys[idx]);
              return (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-white/75 dark:bg-rose-950/55 border border-rose-200/60 dark:border-pink-400/20 space-y-2.5"
                >
                  <p className="text-sm sm:text-base font-medium text-rose-950 dark:text-pink-50">
                    {idx + 1}. <RichInlineText text={item.prompt} />
                  </p>
                  <input
                    type="text"
                    value={independentNotes[idx] ?? ''}
                    onChange={(e) =>
                      setIndependentNotes((prev) => ({ ...prev, [idx]: e.target.value }))
                    }
                    placeholder="Optional scratchpad answer..."
                    aria-label={`Your answer for independent practice ${idx + 1}`}
                    className="w-full px-3 py-2 rounded-lg bg-white/85 dark:bg-rose-950/75 border border-rose-200/80 dark:border-pink-400/25 text-xs sm:text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
                  />
                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedAnswerKeys((prev) => ({ ...prev, [idx]: !prev[idx] }))
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-50 dark:bg-pink-950/60 text-pink-800 dark:text-pink-200 border border-rose-200/80 dark:border-pink-400/25 hover:bg-rose-100 dark:hover:bg-pink-900/60 transition-colors"
                    >
                      {showKey ? (
                        <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{showKey ? 'Hide Answer Key' : 'Check Answer Key'}</span>
                    </button>
                  </div>
                  {showKey && (
                    <p className="text-xs sm:text-sm text-emerald-950 dark:text-emerald-100 bg-emerald-50/90 dark:bg-emerald-950/45 border border-emerald-200 dark:border-emerald-500/30 rounded-lg p-3">
                      <strong>Answer Key:</strong> <RichInlineText text={item.answerKey} />
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 12. Critical-Thinking Questions & 13. Homework */}
      {(lesson.criticalThinkingQuestions?.length || lesson.homework) && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {lesson.criticalThinkingQuestions && lesson.criticalThinkingQuestions.length > 0 && (
            <section
              aria-labelledby="ctq-heading"
              className="liquid-glass rounded-2xl p-6 space-y-3"
            >
              <h2
                id="ctq-heading"
                className="font-display font-bold text-lg text-rose-950 dark:text-pink-50"
              >
                Critical-Thinking Questions
              </h2>
              <ol className="space-y-2.5 text-sm text-rose-900/90 dark:text-pink-100/90 list-decimal pl-5">
                {lesson.criticalThinkingQuestions.map((q, idx) => (
                  <li key={idx} className="leading-relaxed">
                    <RichInlineText text={q} />
                  </li>
                ))}
              </ol>
            </section>
          )}

          {lesson.homework && (
            <section
              aria-labelledby="homework-heading"
              className="liquid-glass rounded-2xl p-6 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <h2
                  id="homework-heading"
                  className="font-display font-bold text-lg text-rose-950 dark:text-pink-50 flex items-center gap-2"
                >
                  <CalendarCheck
                    className="w-4 h-4 text-pink-600 dark:text-pink-400"
                    aria-hidden="true"
                  />
                  <span>Homework: <RichInlineText text={lesson.homework.title} /></span>
                </h2>
                <span className="text-xs font-mono tabular-nums text-pink-700 dark:text-pink-300 shrink-0">
                  ~{lesson.homework.estimatedMinutes} min
                </span>
              </div>
              <p className="text-sm text-rose-900/90 dark:text-pink-100/90 leading-relaxed">
                <RichInlineText text={lesson.homework.instructions} />
              </p>
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-rose-700 dark:text-pink-300">
                  Deliverables
                </p>
                <ul className="space-y-1 text-sm text-rose-900/90 dark:text-pink-100/90 list-disc pl-5">
                  {lesson.homework.deliverables.map((d, idx) => (
                    <li key={idx}><RichInlineText text={d} /></li>
                  ))}
                </ul>
              </div>
            </section>
          )}
        </div>
      )}

      {/* AI Study Coach & Practice Pack Generator for This Lesson */}
      <StudyCoachPanel contextTitle={lesson.title} contextText={lessonContextText} compact />

      {/* 14. Short Knowledge Assessment */}
      <section
        aria-labelledby="review-check-heading"
        className="liquid-glass rounded-2xl p-6 space-y-6"
      >
        <div className="space-y-4">
          <h2
            id="review-check-heading"
            className="font-display font-bold text-lg text-rose-950 dark:text-pink-50"
          >
            Short Knowledge Assessment
          </h2>
          <p className="text-base font-medium text-rose-950 dark:text-pink-50">
            1. <RichInlineText text={lesson.reviewCheck.question} />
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
                  <span className="text-sm leading-relaxed"><RichInlineText text={opt} /></span>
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
                <RichInlineText text={lesson.reviewCheck.explanation} />
              </p>
            )}
          </div>
        </div>

        {/* Additional Assessment Questions */}
        {extraAssessmentItems.length > 0 && (
          <div className="space-y-5 pt-5 border-t border-rose-200/60 dark:border-pink-400/20">
            {extraAssessmentItems.map((item, qIdx) => {
              const selectedOpt = assessmentSelections[qIdx] ?? null;
              const isSubmitted = Boolean(assessmentSubmitted[qIdx]);
              const isCorrect = isSubmitted && selectedOpt === item.correctIndex;

              return (
                <div key={qIdx} className="space-y-3">
                  <p className="text-base font-medium text-rose-950 dark:text-pink-50">
                    {qIdx + 2}. <RichInlineText text={item.question} />
                  </p>
                  <div className="space-y-2">
                    {item.options.map((opt, optIdx) => {
                      const selected = selectedOpt === optIdx;
                      const isCorrectChoice = optIdx === item.correctIndex;
                      let rowStyle =
                        'bg-white/75 dark:bg-rose-950/55 border-rose-200/70 dark:border-pink-400/20 text-rose-950 dark:text-pink-50 hover:bg-white dark:hover:bg-rose-900/65';
                      if (isSubmitted) {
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
                          key={optIdx}
                          className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${rowStyle}`}
                        >
                          <input
                            type="radio"
                            name={`lesson-assess-${lesson.id}-${qIdx}`}
                            checked={selected}
                            onChange={() => {
                              setAssessmentSelections((prev) => ({
                                ...prev,
                                [qIdx]: optIdx,
                              }));
                              setAssessmentSubmitted((prev) => ({
                                ...prev,
                                [qIdx]: false,
                              }));
                            }}
                            className="mt-0.5 accent-pink-600"
                          />
                          <span className="text-sm leading-relaxed"><RichInlineText text={opt} /></span>
                        </label>
                      );
                    })}
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      disabled={selectedOpt === null}
                      onClick={() =>
                        setAssessmentSubmitted((prev) => ({ ...prev, [qIdx]: true }))
                      }
                      className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-rose-950 dark:bg-pink-600 text-white hover:bg-rose-900 dark:hover:bg-pink-500 disabled:opacity-45 disabled:cursor-not-allowed transition-colors"
                    >
                      Check Question {qIdx + 2}
                    </button>
                    {isSubmitted && (
                      <p
                        className={`text-sm font-medium ${
                          isCorrect
                            ? 'text-emerald-800 dark:text-emerald-300'
                            : 'text-rose-900 dark:text-rose-200'
                        }`}
                      >
                        {isCorrect ? 'Correct! ' : 'Good try — '}
                        <RichInlineText text={item.explanation} />
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 15. Lesson Summary */}
      {lesson.lessonSummary && (
        <section
          aria-labelledby="lesson-summary-heading"
          className="liquid-glass rounded-2xl p-6 space-y-2 border border-pink-300/70 dark:border-pink-400/30"
        >
          <h2
            id="lesson-summary-heading"
            className="font-display font-bold text-lg text-rose-950 dark:text-pink-50"
          >
            Lesson Summary & Key Takeaway
          </h2>
          <p className="text-sm sm:text-base text-rose-900/90 dark:text-pink-100/90 leading-relaxed">
            <RichInlineText text={lesson.lessonSummary} />
          </p>
        </section>
      )}

      {/* Lesson Completion, Proof-of-Work Reflection & Prev/Next Navigation */}
      <footer className="liquid-glass rounded-2xl p-6 space-y-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor={`reflection-${lesson.id}`}
              className="text-xs font-semibold text-rose-950 dark:text-pink-100"
            >
              Show Your Work — Summarize 1 key takeaway in your own words (shared with Admin)
            </label>
            <span className="text-xs font-mono tabular-nums text-rose-800/80 dark:text-pink-200/80">
              Focused time: {Math.floor(activeSeconds / 60)}m{' '}
              {String(activeSeconds % 60).padStart(2, '0')}s
              {tabSwitches > 0
                ? ` · ${tabSwitches} tab switch${tabSwitches === 1 ? '' : 'es'}`
                : ''}
            </span>
          </div>
          <textarea
            id={`reflection-${lesson.id}`}
            rows={2}
            maxLength={500}
            value={workReflection}
            onChange={(e) => setWorkReflection(e.target.value)}
            placeholder="Write 1–2 sentences explaining what you learned or solved in this lesson..."
            className="w-full px-3.5 py-2.5 rounded-xl bg-white/85 dark:bg-rose-950/60 border border-rose-200/80 dark:border-pink-400/25 text-sm text-rose-950 dark:text-pink-50 focus:outline-none focus:ring-2 focus:ring-pink-600"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() =>
                onMarkComplete(lesson, {
                  activeSeconds,
                  tabSwitches,
                  reviewPassed: isReviewCorrect,
                  studentWorkNotes: workReflection.trim() || undefined,
                })
              }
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
        </div>

        {(prevLesson || nextLesson) && (
          <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-rose-200/50 dark:border-pink-400/15">
            {prevLesson ? (
              <button
                type="button"
                onClick={() => onOpenLesson(prevLesson.id)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-rose-800 dark:text-pink-200 hover:text-pink-700 dark:hover:text-pink-300 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 rounded px-1"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Previous: {prevLesson.title}</span>
              </button>
            ) : (
              <span />
            )}

            {nextLesson && (
              <button
                type="button"
                onClick={() => onOpenLesson(nextLesson.id)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-pink-700 dark:text-pink-300 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 rounded px-1 ml-auto"
              >
                <span>Next: {nextLesson.title}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            )}
          </div>
        )}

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
