import { LESSONS, SUBJECTS } from '../data/curriculum';
import { FLASHCARDS } from '../data/flashcards';
import { QUESTION_BANK } from '../data/questionBank';
import type {
  ActivityType,
  Difficulty,
  Flashcard,
  GeneratedWorksheet,
  Lesson,
  PlannedSession,
  QuizQuestion,
  SubjectId,
  TestResultTopicBreakdown,
  UserProgressState,
  WorksheetQuestionItem,
} from '../types/study';

export interface SearchFilterParams {
  query: string;
  subjectId: SubjectId | 'all';
  activityType: ActivityType | 'all';
  difficulty: Difficulty | 'all';
}

export interface SearchResultItem {
  id: string;
  title: string;
  subtitle: string;
  subjectId: SubjectId;
  subjectName: string;
  unitId: string;
  unitTitle: string;
  activityType: ActivityType;
  difficulty: Difficulty;
  estimatedMinutes: number;
}

export function getSubjectById(subjectId: SubjectId) {
  return SUBJECTS.find((s) => s.id === subjectId) ?? SUBJECTS[0];
}

export function getUnitTitle(subjectId: SubjectId, unitId: string): string {
  const subj = SUBJECTS.find((s) => s.id === subjectId);
  const unit = subj?.units.find((u) => u.id === unitId);
  return unit ? unit.title : 'General Unit';
}

export function filterCurriculumItems(
  params: SearchFilterParams,
  custom?: {
    customLessons?: Lesson[];
    customFlashcards?: Flashcard[];
    customQuestions?: QuizQuestion[];
    overrideLessons?: Lesson[];
    includeUnpublished?: boolean;
  },
): SearchResultItem[] {
  const q = params.query.trim().toLowerCase();
  const results: SearchResultItem[] = [];
  const baseLessons = custom?.overrideLessons ?? LESSONS;
  const lessonMap = new Map<string, Lesson>();
  for (const lesson of baseLessons) {
    lessonMap.set(lesson.id, lesson);
  }
  for (const lesson of custom?.customLessons ?? []) {
    lessonMap.set(lesson.id, lesson);
  }
  const allLessons = Array.from(lessonMap.values()).filter(
    (l) => custom?.includeUnpublished || l.published !== false,
  );
  const allFlashcards = [...FLASHCARDS, ...(custom?.customFlashcards ?? [])];
  const allQuestions = [...QUESTION_BANK, ...(custom?.customQuestions ?? [])];

  // 1. Lessons (custom + built-in)
  if (params.activityType === 'all' || params.activityType === 'lesson') {
    for (const lesson of allLessons) {
      if (params.subjectId !== 'all' && lesson.subjectId !== params.subjectId) continue;
      if (params.difficulty !== 'all' && lesson.difficulty !== params.difficulty) continue;

      const subj = getSubjectById(lesson.subjectId);
      const unitTitle = lesson.customSubjectLabel
        ? lesson.customSubjectLabel
        : getUnitTitle(lesson.subjectId, lesson.unitId);
      const haystack = `${lesson.title} ${lesson.summary} ${lesson.topicTitle ?? ''} ${lesson.subtopicTitle ?? ''} ${(lesson.standards ?? []).join(' ')} ${subj.name} ${unitTitle} ${lesson.keyVocabulary
        .map((v) => `${v.term} ${v.definition}`)
        .join(' ')}`.toLowerCase();

      if (q && !haystack.includes(q)) continue;

      results.push({
        id: lesson.id,
        title: lesson.title,
        subtitle: lesson.summary,
        subjectId: lesson.subjectId,
        subjectName: lesson.customSubjectLabel || subj.name,
        unitId: lesson.unitId,
        unitTitle,
        activityType: 'lesson',
        difficulty: lesson.difficulty,
        estimatedMinutes: lesson.estimatedMinutes,
      });
    }
  }

  // 2. Flashcard decks (grouped per unit)
  if (params.activityType === 'all' || params.activityType === 'flashcard') {
    for (const subject of SUBJECTS) {
      if (params.subjectId !== 'all' && subject.id !== params.subjectId) continue;
      for (const unit of subject.units) {
        const unitCards = allFlashcards.filter(
          (fc) =>
            fc.subjectId === subject.id &&
            fc.unitId === unit.id &&
            (params.difficulty === 'all' || fc.difficulty === params.difficulty),
        );
        if (unitCards.length === 0) continue;

        const deckTitle = `${unit.title} Flashcards`;
        const deckDesc = `${unitCards.length} study cards covering key concepts and vocabulary.`;
        const haystack = `${deckTitle} ${subject.name} ${unit.title} ${unitCards
          .map((c) => `${c.front} ${c.back}`)
          .join(' ')}`.toLowerCase();

        if (q && !haystack.includes(q)) continue;

        results.push({
          id: `fc-deck-${unit.id}`,
          title: deckTitle,
          subtitle: deckDesc,
          subjectId: subject.id,
          subjectName: subject.name,
          unitId: unit.id,
          unitTitle: unit.title,
          activityType: 'flashcard',
          difficulty: unitCards[0].difficulty,
          estimatedMinutes: Math.max(5, unitCards.length * 2),
        });
      }
    }
  }

  // 3. Quizzes (per unit)
  if (params.activityType === 'all' || params.activityType === 'quiz') {
    for (const subject of SUBJECTS) {
      if (params.subjectId !== 'all' && subject.id !== params.subjectId) continue;
      for (const unit of subject.units) {
        const unitQs = allQuestions.filter(
          (item) =>
            item.subjectId === subject.id &&
            item.unitId === unit.id &&
            (params.difficulty === 'all' || item.difficulty === params.difficulty),
        );
        if (unitQs.length === 0) continue;

        const quizTitle = `${unit.title} Quick Quiz`;
        const quizDesc = `${unitQs.length} mixed questions with immediate feedback and explanations.`;
        const haystack = `${quizTitle} ${subject.name} ${unit.title} ${unitQs
          .map((item) => `${item.prompt} ${item.topicLabel}`)
          .join(' ')}`.toLowerCase();

        if (q && !haystack.includes(q)) continue;

        results.push({
          id: `quiz-unit-${unit.id}`,
          title: quizTitle,
          subtitle: quizDesc,
          subjectId: subject.id,
          subjectName: subject.name,
          unitId: unit.id,
          unitTitle: unit.title,
          activityType: 'quiz',
          difficulty: unitQs[0].difficulty,
          estimatedMinutes: Math.max(6, unitQs.length * 2),
        });
      }
    }
  }

  // 4. Printable Worksheets (per subject)
  if (params.activityType === 'all' || params.activityType === 'worksheet') {
    for (const subject of SUBJECTS) {
      if (params.subjectId !== 'all' && subject.id !== params.subjectId) continue;
      const subjectQs = allQuestions.filter(
        (item) =>
          item.subjectId === subject.id &&
          (params.difficulty === 'all' || item.difficulty === params.difficulty),
      );
      if (subjectQs.length === 0) continue;

      const wsTitle = `${subject.name} Printable Worksheet`;
      const wsDesc = `Classroom-style practice sheet with varied questions and answer key.`;
      const haystack = `${wsTitle} ${subject.name} ${subject.tagline}`.toLowerCase();
      if (q && !haystack.includes(q)) continue;

      results.push({
        id: `ws-subject-${subject.id}`,
        title: wsTitle,
        subtitle: wsDesc,
        subjectId: subject.id,
        subjectName: subject.name,
        unitId: subject.units[0].id,
        unitTitle: 'All Units',
        activityType: 'worksheet',
        difficulty: params.difficulty === 'all' ? 'grade-level' : params.difficulty,
        estimatedMinutes: 15,
      });
    }
  }

  return results;
}

export function normalizeShortAnswer(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[’']/g, "'")
    .replace(/\s+/g, ' ')
    .replace(/[.,!?]+$/g, '');
}

export function isShortAnswerCorrect(question: QuizQuestion, rawAnswer: string): boolean {
  const normalized = normalizeShortAnswer(rawAnswer);
  if (!normalized) return false;
  const accepted = question.acceptedAnswers ?? [];
  return accepted.some((ans) => normalizeShortAnswer(ans) === normalized);
}

export type UserQuestionResponse =
  | { type: 'multiple-choice'; selectedIndex: number | null }
  | { type: 'true-false'; selectedBoolean: boolean | null }
  | { type: 'matching'; matches: Record<string, string> }
  | { type: 'short-answer'; text: string };

export function evaluateQuestionResponse(
  question: QuizQuestion,
  response: UserQuestionResponse | undefined,
): boolean {
  if (!response) return false;

  if (question.type === 'multiple-choice' && response.type === 'multiple-choice') {
    return response.selectedIndex !== null && response.selectedIndex === question.correctIndex;
  }

  if (question.type === 'true-false' && response.type === 'true-false') {
    return response.selectedBoolean !== null && response.selectedBoolean === question.correctBoolean;
  }

  if (question.type === 'matching' && response.type === 'matching') {
    const pairs = question.pairs ?? [];
    if (pairs.length === 0) return false;
    return pairs.every((p) => response.matches[p.left] === p.right);
  }

  if (question.type === 'short-answer' && response.type === 'short-answer') {
    return isShortAnswerCorrect(question, response.text);
  }

  return false;
}

export function shuffleArray<T>(items: T[], seed?: number): T[] {
  const copy = [...items];
  let s = seed ?? Date.now();
  const nextRand = () => {
    if (seed === undefined) return Math.random();
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(nextRand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function selectQuestions(options: {
  subjectId: SubjectId | 'mixed';
  unitId: string | 'all';
  difficulty: Difficulty | 'mixed';
  count: number;
  seed?: number;
  extraQuestions?: QuizQuestion[];
}): QuizQuestion[] {
  const bank = [...(options.extraQuestions ?? []), ...QUESTION_BANK];

  let pool = bank.filter((q) => {
    if (options.subjectId !== 'mixed' && q.subjectId !== options.subjectId) return false;
    if (options.unitId !== 'all' && q.unitId !== options.unitId) return false;
    if (options.difficulty !== 'mixed' && q.difficulty !== options.difficulty) return false;
    return true;
  });

  // If a specific unit is requested, harvest rich questions from the curriculum lessons for that unit
  if (options.unitId !== 'all') {
    const unitLessons = LESSONS.filter(
      (l) =>
        (options.subjectId === 'mixed' || l.subjectId === options.subjectId) &&
        l.unitId === options.unitId,
    );
    for (const l of unitLessons) {
      if (l.reviewCheck && l.reviewCheck.question) {
        pool.push({
          id: `q-${l.id}-rc`,
          subjectId: l.subjectId,
          unitId: l.unitId,
          topicLabel: l.topicTitle || l.title,
          difficulty: l.difficulty,
          type: 'multiple-choice',
          prompt: l.reviewCheck.question,
          options: l.reviewCheck.options,
          correctIndex: l.reviewCheck.correctIndex,
          explanation: l.reviewCheck.explanation,
        });
      }
      if (Array.isArray(l.assessmentItems)) {
        l.assessmentItems.forEach((ai, aIdx) => {
          if (ai && ai.question && Array.isArray(ai.options)) {
            pool.push({
              id: `q-${l.id}-ai-${aIdx}`,
              subjectId: l.subjectId,
              unitId: l.unitId,
              topicLabel: l.topicTitle || l.title,
              difficulty: l.difficulty,
              type: 'multiple-choice',
              prompt: ai.question,
              options: ai.options,
              correctIndex: ai.correctIndex ?? 0,
              explanation: ai.explanation || 'See lesson concept.',
            });
          }
        });
      }
      if (Array.isArray(l.guidedPractice)) {
        l.guidedPractice.forEach((gp, gIdx) => {
          if (gp && gp.prompt) {
            pool.push({
              id: `q-${l.id}-gp-${gIdx}`,
              subjectId: l.subjectId,
              unitId: l.unitId,
              topicLabel: l.topicTitle || l.title,
              difficulty: l.difficulty,
              type: 'short-answer',
              prompt: gp.prompt,
              sampleAnswer: gp.solution || '',
              acceptedAnswers: gp.solution ? [gp.solution] : [],
              explanation: gp.hint ? `Hint: ${gp.hint}. Solution: ${gp.solution}` : gp.solution,
            });
          }
        });
      }
    }
  }

  // Fallback smoothly if strict difficulty + unit combination is smaller than requested count
  if (pool.length === 0 && options.unitId !== 'all') {
    pool = bank.filter((q) => {
      if (options.subjectId !== 'mixed' && q.subjectId !== options.subjectId) return false;
      if (options.unitId !== 'all' && q.unitId !== options.unitId) return false;
      return true;
    });
  }

  // Only pad with other units if options.unitId is 'all'
  if (pool.length < options.count && options.subjectId !== 'mixed' && options.unitId === 'all') {
    const extra = bank.filter(
      (q) => q.subjectId === options.subjectId && !pool.some((p) => p.id === q.id),
    );
    pool = [...pool, ...extra];
  }

  const ordered = shuffleArray(pool, options.seed);
  return ordered.slice(0, Math.min(options.count, ordered.length));
}

export function evaluatePracticeTest(
  questions: QuizQuestion[],
  responses: Record<string, UserQuestionResponse>,
): {
  correctCount: number;
  totalCount: number;
  percentage: number;
  topicBreakdown: TestResultTopicBreakdown[];
  missedQuestions: QuizQuestion[];
} {
  let correctCount = 0;
  const topicMap = new Map<string, { correct: number; total: number }>();
  const missedQuestions: QuizQuestion[] = [];

  for (const q of questions) {
    const isCorrect = evaluateQuestionResponse(q, responses[q.id]);
    if (isCorrect) {
      correctCount += 1;
    } else {
      missedQuestions.push(q);
    }

    const current = topicMap.get(q.topicLabel) ?? { correct: 0, total: 0 };
    current.total += 1;
    if (isCorrect) current.correct += 1;
    topicMap.set(q.topicLabel, current);
  }

  const totalCount = questions.length;
  const percentage = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
  const topicBreakdown: TestResultTopicBreakdown[] = Array.from(topicMap.entries()).map(
    ([topicLabel, stats]) => ({
      topicLabel,
      correct: stats.correct,
      total: stats.total,
    }),
  );

  return {
    correctCount,
    totalCount,
    percentage,
    topicBreakdown,
    missedQuestions,
  };
}

export function formatCorrectAnswerText(q: QuizQuestion): string {
  if (q.type === 'multiple-choice' && q.options && q.correctIndex !== undefined) {
    const letter = String.fromCharCode(65 + q.correctIndex);
    return `${letter}. ${q.options[q.correctIndex]}`;
  }
  if (q.type === 'true-false') {
    return q.correctBoolean ? 'True' : 'False';
  }
  if (q.type === 'matching' && q.pairs) {
    return q.pairs.map((p) => `${p.left} → ${p.right}`).join(' · ');
  }
  return q.sampleAnswer ?? (q.acceptedAnswers?.[0] ?? '');
}

export function generateWorksheet(options: {
  subjectId: SubjectId;
  unitId: string | 'all';
  difficulty: Difficulty | 'mixed';
  questionCount: number;
  studentNameLine?: string;
  seed?: number;
  extraQuestions?: QuizQuestion[];
}): GeneratedWorksheet {
  const subject = getSubjectById(options.subjectId);
  const unitTitle =
    options.unitId === 'all' ? 'All Units' : getUnitTitle(options.subjectId, options.unitId);

  const selected = selectQuestions({
    subjectId: options.subjectId,
    unitId: options.unitId,
    difficulty: options.difficulty,
    count: Math.max(3, Math.min(12, options.questionCount)),
    seed: options.seed,
    extraQuestions: options.extraQuestions,
  });

  const questions: WorksheetQuestionItem[] = selected.map((q, idx) => ({
    number: idx + 1,
    type: q.type,
    topicLabel: q.topicLabel,
    prompt: q.prompt,
    options: q.options,
    pairs: q.pairs,
    writingLines: q.type === 'short-answer' ? 4 : q.type === 'matching' ? 1 : 0,
    answerText: formatCorrectAnswerText(q),
    explanation: q.explanation,
  }));

  return {
    id: `ws-${options.subjectId}-${Date.now()}`,
    title: `${subject.name}: ${unitTitle} Practice Worksheet`,
    subjectId: subject.id,
    subjectName: subject.name,
    unitId: options.unitId,
    unitTitle,
    difficulty: options.difficulty,
    createdAt: new Date().toISOString(),
    studentNameLine: options.studentNameLine?.trim() || 'Marie',
    instructions:
      'Read each prompt carefully. Show your reasoning or write complete sentences in the space provided, then check your work against the Answer Key.',
    sourceNote:
      'Generated locally from Marie’s Study Plan Grade 7 curriculum question bank (no external AI service required).',
    questions,
  };
}

export interface SubjectProgressSummary {
  subjectId: SubjectId;
  subjectName: string;
  lessonsCompleted: number;
  totalLessons: number;
  flashcardsKnown: number;
  flashcardsNeedPractice: number;
  totalFlashcards: number;
  bestQuizScore: number | null;
  masteryPercent: number;
}

export function computeSubjectProgress(
  progress: UserProgressState,
  subjectId: SubjectId,
  overrideLessons?: Lesson[],
): SubjectProgressSummary {
  const subject = getSubjectById(subjectId);
  const baseLessons = overrideLessons ?? LESSONS;
  const dedupedMap = new Map<string, Lesson>();
  for (const lesson of baseLessons) {
    if (lesson.subjectId === subjectId) dedupedMap.set(lesson.id, lesson);
  }
  for (const lesson of progress.customLessons ?? []) {
    if (lesson.subjectId === subjectId) dedupedMap.set(lesson.id, lesson);
  }
  const subjectLessons = Array.from(dedupedMap.values()).filter(
    (l) => l.published !== false,
  );
  const lessonsCompleted = subjectLessons.filter((l) =>
    progress.completedLessonIds.includes(l.id),
  ).length;

  const customCardsForSubject = (progress.customFlashcards ?? []).filter(
    (c) => c.subjectId === subjectId,
  );
  const subjectCards = [...FLASHCARDS.filter((c) => c.subjectId === subjectId), ...customCardsForSubject];
  let flashcardsKnown = 0;
  let flashcardsNeedPractice = 0;
  for (const card of subjectCards) {
    const status = progress.flashcardStatus[card.id];
    if (status === 'known') flashcardsKnown += 1;
    if (status === 'practice') flashcardsNeedPractice += 1;
  }

  const unitQuizScores = subject.units
    .map((u) => progress.quizHighScores[u.id])
    .filter((v): v is number => typeof v === 'number');
  const bestQuizScore =
    unitQuizScores.length > 0 ? Math.max(...unitQuizScores) : null;

  const lessonRatio = subjectLessons.length > 0 ? lessonsCompleted / subjectLessons.length : 0;
  const cardRatio = subjectCards.length > 0 ? flashcardsKnown / subjectCards.length : 0;
  const quizRatio = bestQuizScore !== null ? bestQuizScore / 100 : 0;

  // Weighted mastery: 45% lessons, 30% flashcards, 25% quizzes (or scaled if quiz not taken yet)
  const masteryPercent =
    bestQuizScore !== null
      ? Math.round((lessonRatio * 0.45 + cardRatio * 0.3 + quizRatio * 0.25) * 100)
      : Math.round((lessonRatio * 0.6 + cardRatio * 0.4) * 100);

  return {
    subjectId,
    subjectName: subject.name,
    lessonsCompleted,
    totalLessons: subjectLessons.length,
    flashcardsKnown,
    flashcardsNeedPractice,
    totalFlashcards: subjectCards.length,
    bestQuizScore,
    masteryPercent: Math.min(100, Math.max(0, masteryPercent)),
  };
}

export interface ReviewRecommendation {
  id: string;
  subjectId: SubjectId;
  subjectName: string;
  unitId: string;
  activityType: ActivityType;
  title: string;
  reason: string;
  durationMinutes: number;
}

export function buildBalancedReviewPlan(
  progress: UserProgressState,
  limit = 4,
  overrideLessons?: Lesson[],
): ReviewRecommendation[] {
  const summaries = SUBJECTS.map((s) =>
    computeSubjectProgress(progress, s.id, overrideLessons),
  );
  const recentSubjectIds = new Set(
    progress.recentActivity.slice(0, 4).map((a) => a.subjectId),
  );

  // Prioritize: (1) subjects with "Need practice" flashcards, (2) lower mastery subjects not recently studied, (3) gently rotate subjects
  const ranked = [...summaries].sort((a, b) => {
    const scoreA =
      a.masteryPercent -
      a.flashcardsNeedPractice * 18 +
      (recentSubjectIds.has(a.subjectId) ? 12 : 0);
    const scoreB =
      b.masteryPercent -
      b.flashcardsNeedPractice * 18 +
      (recentSubjectIds.has(b.subjectId) ? 12 : 0);
    return scoreA - scoreB;
  });

  const recs: ReviewRecommendation[] = [];
  const targetDuration = Math.min(20, Math.max(10, progress.preferences.dailyGoalMinutes));
  const poolLessons = (overrideLessons ?? LESSONS).filter((l) => l.published !== false);

  for (const item of ranked.slice(0, limit)) {
    const subj = getSubjectById(item.subjectId);
    const nextLesson = poolLessons.find(
      (l) => l.subjectId === item.subjectId && !progress.completedLessonIds.includes(l.id),
    );

    if (item.flashcardsNeedPractice > 0) {
      recs.push({
        id: `rec-fc-${item.subjectId}`,
        subjectId: item.subjectId,
        subjectName: subj.name,
        unitId: subj.units[0].id,
        activityType: 'flashcard',
        title: `Review ${subj.name} Flashcards`,
        reason: `${item.flashcardsNeedPractice} card${item.flashcardsNeedPractice > 1 ? 's' : ''} marked for extra practice`,
        durationMinutes: Math.min(15, targetDuration),
      });
    } else if (nextLesson) {
      recs.push({
        id: `rec-lesson-${nextLesson.id}`,
        subjectId: item.subjectId,
        subjectName: subj.name,
        unitId: nextLesson.unitId,
        activityType: 'lesson',
        title: nextLesson.title,
        reason:
          item.masteryPercent === 0
            ? 'Great fresh topic to explore at your own pace'
            : 'Builds steadily on your current unit progress',
        durationMinutes: nextLesson.estimatedMinutes,
      });
    } else {
      recs.push({
        id: `rec-quiz-${item.subjectId}`,
        subjectId: item.subjectId,
        subjectName: subj.name,
        unitId: subj.units[0].id,
        activityType: 'quiz',
        title: `${subj.name} Mastery Refresher Quiz`,
        reason: 'Short retrieval check to keep earlier concepts fresh',
        durationMinutes: 10,
      });
    }
  }

  return recs;
}

export function getWeeklyMinutesTotal(weeklyMinutesByDay: Record<string, number>): number {
  return Object.values(weeklyMinutesByDay).reduce((sum, mins) => sum + (mins || 0), 0);
}

export function createStarterPlannedSessions(baseDateIso: string): PlannedSession[] {
  const d = new Date(baseDateIso);
  const fmt = (offsetDays: number) => {
    const copy = new Date(d);
    copy.setDate(copy.getDate() + offsetDays);
    return copy.toISOString().slice(0, 10);
  };

  return [
    {
      id: 'plan-seed-1',
      subjectId: 'mathematics',
      unitId: 'math-u3-ratios-proportions',
      title: 'Proportions, Unit Rates & Scale Drawings',
      activityType: 'lesson',
      scheduledDate: fmt(0),
      durationMinutes: 15,
      completed: false,
      note: 'Read worked examples slowly and try the review question.',
    },
    {
      id: 'plan-seed-2',
      subjectId: 'french',
      unitId: 'fr-u1-basics',
      title: 'French Greetings & Phonetics Flashcards',
      activityType: 'flashcard',
      scheduledDate: fmt(1),
      durationMinutes: 10,
      completed: false,
      note: 'Read the short dialogue aloud twice.',
    },
    {
      id: 'plan-seed-3',
      subjectId: 'science',
      unitId: 'sci-u4-earth',
      title: 'Earth Systems, Plate Tectonics & Weather Quiz',
      activityType: 'quiz',
      scheduledDate: fmt(2),
      durationMinutes: 12,
      completed: false,
    },
  ];
}

export function normalizeAiLessonPayload(
  raw: Record<string, unknown>,
  meta: {
    subjectId: SubjectId;
    customSubjectLabel?: string;
    difficulty: Difficulty;
  },
): Lesson {
  const subj = getSubjectById(meta.subjectId);
  const unitId = subj.units[0]?.id ?? 'custom-unit';
  const title =
    typeof raw.title === 'string' && raw.title.trim()
      ? raw.title.trim()
      : 'Custom Study Lesson';
  const summary =
    typeof raw.summary === 'string' && raw.summary.trim()
      ? raw.summary.trim()
      : 'Personalized Grade 7 study notes created with AI assistance.';
  const estimatedMinutes =
    typeof raw.estimatedMinutes === 'number' && Number.isFinite(raw.estimatedMinutes)
      ? Math.max(5, Math.min(45, Math.round(raw.estimatedMinutes)))
      : 12;

  const learningObjectives = Array.isArray(raw.learningObjectives)
    ? raw.learningObjectives
        .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
        .slice(0, 5)
    : ['Understand the core ideas of this topic.'];

  const keyVocabulary = Array.isArray(raw.keyVocabulary)
    ? raw.keyVocabulary
        .filter(
          (item): item is { term: string; definition: string; pronunciationHint?: string } =>
            Boolean(item) &&
            typeof item === 'object' &&
            typeof (item as { term?: unknown }).term === 'string' &&
            typeof (item as { definition?: unknown }).definition === 'string',
        )
        .map((v) => ({
          term: v.term.trim(),
          definition: v.definition.trim(),
          pronunciationHint:
            typeof v.pronunciationHint === 'string' && v.pronunciationHint.trim()
              ? v.pronunciationHint.trim()
              : undefined,
        }))
        .slice(0, 8)
    : [];

  const sections = Array.isArray(raw.sections)
    ? raw.sections
        .filter(
          (item): item is {
            heading: string;
            paragraphs: string[];
            calloutTitle?: string;
            calloutBody?: string;
          } =>
            Boolean(item) &&
            typeof item === 'object' &&
            typeof (item as { heading?: unknown }).heading === 'string',
        )
        .map((sec) => ({
          heading: sec.heading.trim(),
          paragraphs: Array.isArray(sec.paragraphs)
            ? sec.paragraphs.filter((p): p is string => typeof p === 'string' && p.trim().length > 0)
            : [],
          calloutTitle:
            typeof sec.calloutTitle === 'string' && sec.calloutTitle.trim()
              ? sec.calloutTitle.trim()
              : undefined,
          calloutBody:
            typeof sec.calloutBody === 'string' && sec.calloutBody.trim()
              ? sec.calloutBody.trim()
              : undefined,
          calloutTone: 'info' as const,
        }))
        .filter((s) => s.paragraphs.length > 0 || Boolean(s.calloutBody))
    : [];

  const rawEx = raw.workedExample as
    | { title?: unknown; problem?: unknown; steps?: unknown; finalAnswer?: unknown }
    | undefined;
  const workedExamples =
    rawEx &&
    typeof rawEx.title === 'string' &&
    rawEx.title.trim() &&
    typeof rawEx.problem === 'string' &&
    rawEx.problem.trim() &&
    Array.isArray(rawEx.steps) &&
    rawEx.steps.length > 0
      ? [
          {
            title: rawEx.title.trim(),
            problem: rawEx.problem.trim(),
            steps: rawEx.steps.filter((s): s is string => typeof s === 'string' && s.trim().length > 0),
            finalAnswer:
              typeof rawEx.finalAnswer === 'string' ? rawEx.finalAnswer.trim() : '',
          },
        ]
      : undefined;

  const rawCheck = raw.reviewCheck as
    | { question?: unknown; options?: unknown; correctIndex?: unknown; explanation?: unknown }
    | undefined;
  const options =
    rawCheck && Array.isArray(rawCheck.options)
      ? rawCheck.options
          .filter((o): o is string => typeof o === 'string' && o.trim().length > 0)
          .slice(0, 4)
      : [];

  const safeOptions =
    options.length >= 2
      ? options
      : ['Review the main concept carefully', 'Skip the examples entirely'];
  const rawIdx = typeof rawCheck?.correctIndex === 'number' ? rawCheck.correctIndex : 0;
  const correctIndex = Math.max(0, Math.min(safeOptions.length - 1, Math.round(rawIdx)));

  return {
    id: `custom-lesson-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    subjectId: meta.subjectId,
    unitId,
    title,
    summary,
    difficulty: meta.difficulty,
    estimatedMinutes,
    learningObjectives:
      learningObjectives.length > 0 ? learningObjectives : ['Explore and practice this topic.'],
    keyVocabulary,
    sections:
      sections.length > 0
        ? sections
        : [{ heading: 'Overview', paragraphs: [summary] }],
    workedExamples,
    reviewCheck: {
      question:
        typeof rawCheck?.question === 'string' && rawCheck.question.trim()
          ? rawCheck.question.trim()
          : `What is the main focus of "${title}"?`,
      options: safeOptions,
      correctIndex,
      explanation:
        typeof rawCheck?.explanation === 'string' && rawCheck.explanation.trim()
          ? rawCheck.explanation.trim()
          : 'Re-reading the lesson overview helps confirm the main idea.',
    },
    isCustom: true,
    customSubjectLabel: meta.customSubjectLabel?.trim() || undefined,
    createdAt: new Date().toISOString(),
    aiGenerated: true,
  };
}

export function normalizeAiStudyPackPayload(
  raw: { flashcards?: unknown[]; questions?: unknown[] },
  meta: {
    subjectId: SubjectId;
    unitId?: string;
    difficulty: Difficulty;
  },
): { flashcards: Flashcard[]; questions: QuizQuestion[] } {
  const subj = getSubjectById(meta.subjectId);
  const unitId = meta.unitId || subj.units[0]?.id || 'custom-unit';
  const stamp = Date.now();

  const flashcards: Flashcard[] = Array.isArray(raw.flashcards)
    ? raw.flashcards
        .filter(
          (c): c is { front: string; back: string; hint?: string } =>
            Boolean(c) &&
            typeof c === 'object' &&
            typeof (c as { front?: unknown }).front === 'string' &&
            typeof (c as { back?: unknown }).back === 'string',
        )
        .map((c, idx) => ({
          id: `custom-fc-${stamp}-${idx}`,
          subjectId: meta.subjectId,
          unitId,
          front: c.front.trim(),
          back: c.back.trim(),
          hint: typeof c.hint === 'string' && c.hint.trim() ? c.hint.trim() : undefined,
          difficulty: meta.difficulty,
          isCustom: true,
        }))
    : [];

  const questions: QuizQuestion[] = Array.isArray(raw.questions)
    ? raw.questions
        .filter((q): q is Record<string, unknown> => Boolean(q) && typeof q === 'object')
        .map((q, idx) => {
          const prompt = typeof q.prompt === 'string' ? q.prompt.trim() : '';
          const topicLabel =
            typeof q.topicLabel === 'string' && q.topicLabel.trim()
              ? q.topicLabel.trim()
              : subj.name;
          const explanation =
            typeof q.explanation === 'string' && q.explanation.trim()
              ? q.explanation.trim()
              : 'Review the key lesson details.';

          const isTf = q.type === 'true-false' || typeof q.correctBoolean === 'boolean';
          if (isTf) {
            return {
              id: `custom-q-${stamp}-${idx}`,
              subjectId: meta.subjectId,
              unitId,
              topicLabel,
              difficulty: meta.difficulty,
              type: 'true-false' as const,
              prompt,
              correctBoolean: Boolean(q.correctBoolean),
              explanation,
              isCustom: true,
            };
          }

          const options = Array.isArray(q.options)
            ? q.options.filter((o): o is string => typeof o === 'string' && o.trim().length > 0)
            : [];
          const safeOpts =
            options.length >= 2 ? options.slice(0, 4) : ['Option A', 'Option B'];
          const rawIdx = typeof q.correctIndex === 'number' ? q.correctIndex : 0;

          return {
            id: `custom-q-${stamp}-${idx}`,
            subjectId: meta.subjectId,
            unitId,
            topicLabel,
            difficulty: meta.difficulty,
            type: 'multiple-choice' as const,
            prompt,
            options: safeOpts,
            correctIndex: Math.max(0, Math.min(safeOpts.length - 1, Math.round(rawIdx))),
            explanation,
            isCustom: true,
          };
        })
        .filter((q) => q.prompt.length > 0)
    : [];

  return { flashcards, questions };
}
