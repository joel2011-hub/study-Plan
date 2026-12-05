import { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  BookPlus,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  FileText,
  Layers,
} from 'lucide-react';
import { CURRICULUM_TOPICS, LESSONS } from '../data/curriculum';
import { FLASHCARDS } from '../data/flashcards';
import { QUESTION_BANK } from '../data/questionBank';
import type {
  CurriculumTopic,
  Lesson,
  ProgressionStage,
  SubjectId,
  UserProgressState,
} from '../types/study';
import { computeSubjectProgress, getSubjectById } from '../utils/studyEngine';
import { SubjectBadge } from './SubjectBadge';
import { RichInlineText } from './RichInlineText';

interface SubjectDetailViewProps {
  subjectId: SubjectId;
  progress: UserProgressState;
  overrideLessons?: Lesson[];
  overrideTopics?: CurriculumTopic[];
  onBack: () => void;
  onOpenLesson: (lessonId: string) => void;
  onOpenFlashcards: (subjectId: SubjectId, unitId?: string) => void;
  onOpenQuiz: (subjectId: SubjectId, unitId?: string) => void;
  onOpenWorksheet: (subjectId: SubjectId, unitId?: string) => void;
  onOpenCustomLessons: () => void;
}

const STAGE_STYLES: Record<ProgressionStage, string> = {
  beginner: 'bg-sky-100/90 dark:bg-sky-950/60 text-sky-900 dark:text-sky-200 border-sky-200 dark:border-sky-700/50',
  intermediate:
    'bg-indigo-100/90 dark:bg-indigo-950/60 text-indigo-900 dark:text-indigo-200 border-indigo-200 dark:border-indigo-700/50',
  advanced:
    'bg-purple-100/90 dark:bg-purple-950/60 text-purple-900 dark:text-purple-200 border-purple-200 dark:border-purple-700/50',
  revision:
    'bg-amber-100/90 dark:bg-amber-950/60 text-amber-900 dark:text-amber-200 border-amber-200 dark:border-amber-700/50',
};

function LessonRowCard({
  lesson,
  isDone,
  onOpenLesson,
}: {
  lesson: Lesson;
  isDone: boolean;
  onOpenLesson: (lessonId: string) => void;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-white/75 dark:bg-rose-950/55 border border-rose-200/60 dark:border-pink-400/20">
      <div className="space-y-1.5 min-w-0">
        <div className="flex flex-wrap items-center gap-2 text-xs text-rose-700/90 dark:text-pink-300/90">
          <BookOpen className="w-3.5 h-3.5 text-pink-600 dark:text-pink-400 shrink-0" aria-hidden="true" />
          {lesson.progressionStage && (
            <span
              className={`px-2 py-0.5 rounded-md border text-[11px] font-semibold capitalize ${STAGE_STYLES[lesson.progressionStage]}`}
            >
              {lesson.progressionStage}
            </span>
          )}
          <span className="capitalize">{lesson.difficulty.replace('-', ' ')}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{lesson.estimatedMinutes} min</span>
          {lesson.standards && lesson.standards.length > 0 && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[11px] text-rose-700 dark:text-pink-200">
                {lesson.standards.join(', ')}
              </span>
            </>
          )}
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
              <span className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Completed</span>
              </span>
            </>
          )}
        </div>
        <h4 className="font-display font-semibold text-base text-rose-950 dark:text-pink-50">
          <RichInlineText text={lesson.title} />
        </h4>
        <p className="text-sm text-rose-800/80 dark:text-pink-200/80">
          <RichInlineText text={lesson.summary} />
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
}

export function SubjectDetailView({
  subjectId,
  progress,
  overrideLessons,
  overrideTopics,
  onBack,
  onOpenLesson,
  onOpenFlashcards,
  onOpenQuiz,
  onOpenWorksheet,
  onOpenCustomLessons,
}: SubjectDetailViewProps) {
  const subject = getSubjectById(subjectId);
  const publishedBaseLessons = (overrideLessons ?? LESSONS).filter(
    (l) => l.published !== false,
  );
  const topics = (overrideTopics ?? CURRICULUM_TOPICS).filter(
    (t) => t.subjectId === subjectId,
  );
  const summary = computeSubjectProgress(progress, subjectId, publishedBaseLessons);

  const [collapsedTopics, setCollapsedTopics] = useState<Record<string, boolean>>({});

  const lessonMap = new Map<string, Lesson>();
  for (const l of publishedBaseLessons) {
    if (l.subjectId === subjectId) lessonMap.set(l.id, l);
  }
  for (const l of progress.customLessons) {
    if (l.subjectId === subjectId) lessonMap.set(l.id, l);
  }
  const allLessonsForSubject = Array.from(lessonMap.values()).sort((a, b) => {
    const seqA = a.sequenceOrder ?? 9999;
    const seqB = b.sequenceOrder ?? 9999;
    if (seqA !== seqB) return seqA - seqB;
    return a.title.localeCompare(b.title);
  });

  const allCardsForSubject = [
    ...FLASHCARDS.filter((c) => c.subjectId === subjectId),
    ...progress.customFlashcards.filter((c) => c.subjectId === subjectId),
  ];
  const allQuestionsForSubject = [
    ...QUESTION_BANK.filter((q) => q.subjectId === subjectId),
    ...progress.customQuestions.filter((q) => q.subjectId === subjectId),
  ];

  const toggleTopic = (topicId: string) => {
    setCollapsedTopics((prev) => ({ ...prev, [topicId]: !prev[topicId] }));
  };

  const allTopicsCollapsed =
    topics.length > 0 && topics.every((t) => Boolean(collapsedTopics[t.id]));

  const toggleAllTopics = () => {
    if (allTopicsCollapsed) {
      setCollapsedTopics({});
    } else {
      const next: Record<string, boolean> = {};
      for (const t of topics) next[t.id] = true;
      setCollapsedTopics(next);
    }
  };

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
                Grade 7 American Curriculum · {subject.units.length} Units · {topics.length} Topics ·{' '}
                {allLessonsForSubject.length} Lessons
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

        <div className="flex flex-wrap items-center gap-4">
          {summary.bestQuizScore !== null && (
            <span className="text-xs font-medium text-pink-700 dark:text-pink-300 tabular-nums">
              Best unit quiz score: {summary.bestQuizScore}%
            </span>
          )}
          {topics.length > 1 && (
            <button
              type="button"
              onClick={toggleAllTopics}
              className="text-xs font-semibold text-rose-800 dark:text-pink-200 hover:underline whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600 rounded"
            >
              {allTopicsCollapsed ? 'Expand all topics' : 'Collapse all topics'}
            </button>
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

      {/* Hierarchy: Unit -> Topic -> Subtopic -> Lesson */}
      <div className="space-y-6">
        {subject.units.map((unit) => {
          const unitLessons = allLessonsForSubject.filter((l) => l.unitId === unit.id);
          const unitTopics = topics
            .filter((t) => t.unitId === unit.id)
            .sort((a, b) => a.order - b.order);
          const unitCardsCount = allCardsForSubject.filter((c) => c.unitId === unit.id).length;
          const unitQuestionsCount = allQuestionsForSubject.filter(
            (q) => q.unitId === unit.id,
          ).length;
          const unitHighScore = progress.quizHighScores[unit.id];
          const unitCompletedCount = unitLessons.filter((l) =>
            progress.completedLessonIds.includes(l.id),
          ).length;

          const matchedLessonIds = new Set<string>();
          for (const topic of unitTopics) {
            for (const sub of topic.subtopics) {
              for (const l of unitLessons) {
                if (
                  l.subtopicId === sub.id ||
                  (l.topicId === topic.id && l.subtopicTitle === sub.title)
                ) {
                  matchedLessonIds.add(l.id);
                }
              }
            }
          }
          const ungroupedUnitLessons = unitLessons.filter(
            (l) => !matchedLessonIds.has(l.id),
          );

          return (
            <section
              key={unit.id}
              aria-labelledby={`unit-${unit.id}`}
              className="liquid-glass rounded-2xl p-6 space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-rose-200/50 dark:border-pink-400/15 pb-4">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-pink-700 dark:text-pink-300 tabular-nums">
                    Unit {unit.order}
                    {unit.subtitle ? ` · ${unit.subtitle}` : ''} · {unitCompletedCount}/
                    {unitLessons.length} lessons done
                  </p>
                  <h2
                    id={`unit-${unit.id}`}
                    className="font-display font-bold text-xl text-rose-950 dark:text-pink-50"
                  >
                    {unit.title}
                  </h2>
                  <p className="text-sm text-rose-800/80 dark:text-pink-200/80">
                    {unit.description}
                  </p>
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

              {unitTopics.length > 0 ? (
                <div className="space-y-4">
                  {unitTopics.map((topic) => {
                    const isCollapsed = Boolean(collapsedTopics[topic.id]);
                    const sortedSubtopics = [...topic.subtopics].sort(
                      (a, b) => a.order - b.order,
                    );
                    const topicLessonCount = sortedSubtopics.reduce(
                      (sum, sub) =>
                        sum +
                        unitLessons.filter(
                          (l) =>
                            l.subtopicId === sub.id ||
                            (l.topicId === topic.id && l.subtopicTitle === sub.title),
                        ).length,
                      0,
                    );

                    return (
                      <div
                        key={topic.id}
                        className="rounded-2xl bg-rose-50/45 dark:bg-rose-950/35 border border-rose-200/55 dark:border-pink-400/15 overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => toggleTopic(topic.id)}
                          aria-expanded={!isCollapsed}
                          className="w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-white/50 dark:hover:bg-rose-900/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-600"
                        >
                          <div className="min-w-0 space-y-0.5">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-[11px] font-semibold uppercase tracking-wider text-pink-700 dark:text-pink-300">
                                Topic {topic.order}
                              </span>
                              <span className="text-xs text-rose-700/75 dark:text-pink-200/75 tabular-nums">
                                · {sortedSubtopics.length} subtopics · {topicLessonCount} lessons
                              </span>
                            </div>
                            <h3 className="font-display font-bold text-base sm:text-lg text-rose-950 dark:text-pink-50">
                              {topic.title}
                            </h3>
                            <p className="text-xs text-rose-800/80 dark:text-pink-200/80">
                              {topic.description}
                            </p>
                          </div>
                          {isCollapsed ? (
                            <ChevronRight
                              className="w-4 h-4 text-rose-700 dark:text-pink-200 shrink-0"
                              aria-hidden="true"
                            />
                          ) : (
                            <ChevronDown
                              className="w-4 h-4 text-rose-700 dark:text-pink-200 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                        </button>

                        {!isCollapsed && (
                          <div className="px-4 sm:px-5 pb-4 pt-1 space-y-4">
                            {sortedSubtopics.map((subtopic) => {
                              const subLessons = unitLessons.filter(
                                (l) =>
                                  l.subtopicId === subtopic.id ||
                                  (l.topicId === topic.id &&
                                    l.subtopicTitle === subtopic.title),
                              );

                              return (
                                <div key={subtopic.id} className="space-y-2.5">
                                  <div className="flex flex-wrap items-center justify-between gap-2 pb-1 border-b border-rose-200/50 dark:border-pink-400/15">
                                    <p className="text-xs font-semibold text-rose-900 dark:text-pink-100">
                                      Subtopic {topic.order}.{subtopic.order}: {subtopic.title}
                                    </p>
                                    {subtopic.standardCodes.length > 0 && (
                                      <span className="text-[11px] font-mono text-pink-700 dark:text-pink-300">
                                        {subtopic.standardCodes.join(' · ')}
                                      </span>
                                    )}
                                  </div>

                                  {subLessons.length === 0 ? (
                                    <p className="text-xs italic text-rose-700/75 dark:text-pink-200/75 pl-2">
                                      No published lessons available in this subtopic yet.
                                    </p>
                                  ) : (
                                    <div className="space-y-2.5">
                                      {subLessons.map((lesson) => (
                                        <LessonRowCard
                                          key={lesson.id}
                                          lesson={lesson}
                                          isDone={progress.completedLessonIds.includes(lesson.id)}
                                          onOpenLesson={onOpenLesson}
                                        />
                                      ))}
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {ungroupedUnitLessons.length > 0 && (
                    <div className="space-y-2.5 pt-2">
                      <p className="text-xs font-semibold text-rose-800 dark:text-pink-200">
                        Additional Unit Lessons
                      </p>
                      {ungroupedUnitLessons.map((lesson) => (
                        <LessonRowCard
                          key={lesson.id}
                          lesson={lesson}
                          isDone={progress.completedLessonIds.includes(lesson.id)}
                          onOpenLesson={onOpenLesson}
                        />
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-3">
                  {unitLessons.map((lesson) => (
                    <LessonRowCard
                      key={lesson.id}
                      lesson={lesson}
                      isDone={progress.completedLessonIds.includes(lesson.id)}
                      onOpenLesson={onOpenLesson}
                    />
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
