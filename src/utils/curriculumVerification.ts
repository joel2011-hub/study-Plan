import type {
  CurriculumStandard,
  CurriculumTopic,
  Lesson,
  Subject,
  SubjectId,
} from '../types/study';

export interface IncompleteLessonReport {
  id: string;
  title: string;
  subjectId: SubjectId;
  unitId: string;
  missingFields: string[];
}

export interface MissingSubtopicReport {
  subjectId: SubjectId;
  unitId: string;
  topicId: string;
  topicTitle: string;
  subtopicId: string;
  subtopicTitle: string;
}

export interface IncompleteUnitReport {
  subjectId: SubjectId;
  unitId: string;
  unitTitle: string;
  reasons: string[];
}

export interface SubjectCoverageReport {
  subjectId: SubjectId;
  subjectName: string;
  totalUnits: number;
  totalTopics: number;
  totalSubtopics: number;
  totalLessons: number;
  publishedLessons: number;
  unpublishedLessons: number;
  completeLessons: number;
  incompleteLessons: IncompleteLessonReport[];
  subtopicsMissingLessons: MissingSubtopicReport[];
  incompleteUnits: IncompleteUnitReport[];
  completedStandards: CurriculumStandard[];
  missingStandards: CurriculumStandard[];
  coveragePercent: number;
  isComplete: boolean;
}

export interface GlobalCurriculumCoverageReport {
  totalSubjects: number;
  totalUnits: number;
  totalTopics: number;
  totalSubtopics: number;
  totalLessons: number;
  publishedLessons: number;
  unpublishedLessons: number;
  completeLessons: number;
  completedStandards: CurriculumStandard[];
  missingStandards: CurriculumStandard[];
  incompleteUnits: IncompleteUnitReport[];
  incompleteLessons: IncompleteLessonReport[];
  subtopicsMissingLessons: MissingSubtopicReport[];
  subjectReports: SubjectCoverageReport[];
  overallCoveragePercent: number;
  isComplete: boolean;
}

function isValidReviewCheck(
  item: Lesson['reviewCheck'] | undefined,
): boolean {
  if (!item) return false;
  if (!item.question?.trim() || !item.explanation?.trim()) return false;
  if (!Array.isArray(item.options) || item.options.length < 2) return false;
  if (item.options.some((o) => !o?.trim())) return false;
  return (
    typeof item.correctIndex === 'number' &&
    item.correctIndex >= 0 &&
    item.correctIndex < item.options.length
  );
}

/**
 * Checks whether an individual Grade 7 lesson fulfills all 15 required educational sections.
 */
export function getLessonMissingFields(lesson: Lesson): string[] {
  const missing: string[] = [];

  if (!lesson.title?.trim()) missing.push('1. Lesson title');
  if (!lesson.summary?.trim() || lesson.summary.trim().length < 20) {
    missing.push('2. Lesson overview');
  }
  if (
    !Array.isArray(lesson.learningObjectives) ||
    lesson.learningObjectives.filter((s) => s.trim().length > 0).length === 0
  ) {
    missing.push('3. Learning objectives');
  }
  if (
    !Array.isArray(lesson.prerequisiteKnowledge) ||
    lesson.prerequisiteKnowledge.filter((s) => s.trim().length > 0).length === 0
  ) {
    missing.push('4. Prerequisite knowledge');
  }
  if (
    !Array.isArray(lesson.importantConcepts) ||
    lesson.importantConcepts.filter((s) => s.trim().length > 0).length === 0
  ) {
    missing.push('4b. Important concepts');
  }
  if (
    !Array.isArray(lesson.sections) ||
    lesson.sections.length === 0 ||
    !lesson.sections.some(
      (sec) =>
        sec.heading?.trim() &&
        Array.isArray(sec.paragraphs) &&
        sec.paragraphs.some((p) => p.trim().length >= 20),
    )
  ) {
    missing.push('5. Detailed explanations');
  }
  if (!lesson.diagram || !lesson.diagram.type?.trim() || !lesson.diagram.title?.trim()) {
    missing.push('5b. Lesson diagram');
  }
  if (
    !Array.isArray(lesson.keyVocabulary) ||
    lesson.keyVocabulary.filter((v) => v.term?.trim() && v.definition?.trim()).length === 0
  ) {
    missing.push('6. Important definitions / vocabulary');
  }
  if (
    !Array.isArray(lesson.workedExamples) ||
    lesson.workedExamples.length === 0 ||
    !lesson.workedExamples.every(
      (ex) =>
        ex.title?.trim() &&
        ex.problem?.trim() &&
        Array.isArray(ex.steps) &&
        ex.steps.length > 0 &&
        ex.finalAnswer?.trim(),
    )
  ) {
    missing.push('7. Step-by-step worked examples');
  }
  if (
    !Array.isArray(lesson.realWorldApplications) ||
    lesson.realWorldApplications.filter((s) => s.trim().length > 0).length === 0
  ) {
    missing.push('8. Real-world applications');
  }
  if (
    !Array.isArray(lesson.commonMistakes) ||
    lesson.commonMistakes.filter((m) => m.mistake?.trim() && m.correction?.trim()).length === 0
  ) {
    missing.push('9. Common mistakes and misconceptions');
  }
  if (
    !Array.isArray(lesson.guidedPractice) ||
    lesson.guidedPractice.filter((g) => g.prompt?.trim() && g.hint?.trim() && g.solution?.trim())
      .length === 0
  ) {
    missing.push('10. Guided practice');
  }
  if (
    !Array.isArray(lesson.independentPractice) ||
    lesson.independentPractice.filter((ip) => ip.prompt?.trim() && ip.answerKey?.trim()).length === 0
  ) {
    missing.push('11. Independent practice');
  }
  if (
    !Array.isArray(lesson.criticalThinkingQuestions) ||
    lesson.criticalThinkingQuestions.filter((s) => s.trim().length > 0).length === 0
  ) {
    missing.push('12. Critical-thinking questions');
  }
  if (
    !lesson.homework ||
    !lesson.homework.title?.trim() ||
    !lesson.homework.instructions?.trim() ||
    !Array.isArray(lesson.homework.deliverables) ||
    lesson.homework.deliverables.length === 0 ||
    !(lesson.homework.estimatedMinutes > 0)
  ) {
    missing.push('13. Homework');
  }
  if (
    !isValidReviewCheck(lesson.reviewCheck) ||
    !Array.isArray(lesson.assessmentItems) ||
    lesson.assessmentItems.length === 0 ||
    !lesson.assessmentItems.every(isValidReviewCheck)
  ) {
    missing.push('14. Short knowledge assessment');
  }
  if (!lesson.lessonSummary?.trim() || lesson.lessonSummary.trim().length < 20) {
    missing.push('15. Lesson summary');
  }

  return missing;
}

export function isLessonContentComplete(lesson: Lesson): boolean {
  return getLessonMissingFields(lesson).length === 0;
}

/**
 * Merges static seeded curriculum topics and lessons with persisted overrides without duplicates.
 */
export function mergeCurriculumData(
  baseTopics: CurriculumTopic[],
  baseLessons: Lesson[],
  topicOverrides: CurriculumTopic[] = [],
  lessonOverrides: Lesson[] = [],
): {
  topics: CurriculumTopic[];
  lessons: Lesson[];
} {
  const topicMap = new Map<string, CurriculumTopic>();
  for (const t of baseTopics) {
    topicMap.set(t.id, {
      ...t,
      subtopics: [...t.subtopics].sort((a, b) => a.order - b.order),
    });
  }
  for (const t of topicOverrides) {
    topicMap.set(t.id, {
      ...t,
      subtopics: [...t.subtopics].sort((a, b) => a.order - b.order),
    });
  }

  const lessonMap = new Map<string, Lesson>();
  for (const l of baseLessons) {
    lessonMap.set(l.id, l);
  }
  for (const l of lessonOverrides) {
    lessonMap.set(l.id, l);
  }

  const topics = Array.from(topicMap.values()).sort((a, b) => {
    if (a.subjectId !== b.subjectId) return a.subjectId.localeCompare(b.subjectId);
    if (a.unitId !== b.unitId) return a.unitId.localeCompare(b.unitId);
    return a.order - b.order;
  });

  const lessons = Array.from(lessonMap.values()).sort((a, b) => {
    if (a.subjectId !== b.subjectId) return a.subjectId.localeCompare(b.subjectId);
    const seqA = a.sequenceOrder ?? 9999;
    const seqB = b.sequenceOrder ?? 9999;
    if (seqA !== seqB) return seqA - seqB;
    return a.title.localeCompare(b.title);
  });

  return { topics, lessons };
}

/**
 * Dynamically inspects every subject, unit, topic, subtopic, lesson, and Grade 7 standard
 * and flags missing or unpublished items without hardcoding completion counts.
 */
export function verifyCurriculumCompleteness(input: {
  subjects: Subject[];
  topics: CurriculumTopic[];
  lessons: Lesson[];
  standards: CurriculumStandard[];
}): GlobalCurriculumCoverageReport {
  const { subjects, topics, lessons, standards } = input;
  const subjectReports: SubjectCoverageReport[] = [];

  for (const subject of subjects) {
    const subjectTopics = topics.filter((t) => t.subjectId === subject.id);
    const subjectLessons = lessons.filter((l) => l.subjectId === subject.id && !l.isCustom);
    const subjectStandards = standards.filter((s) => s.subjectId === subject.id);

    const publishedList = subjectLessons.filter((l) => l.published !== false);
    const unpublishedList = subjectLessons.filter((l) => l.published === false);

    const incompleteLessons: IncompleteLessonReport[] = [];
    const completePublishedLessons: Lesson[] = [];

    for (const lesson of subjectLessons) {
      const missingFields = getLessonMissingFields(lesson);
      if (missingFields.length > 0) {
        incompleteLessons.push({
          id: lesson.id,
          title: lesson.title,
          subjectId: subject.id,
          unitId: lesson.unitId,
          missingFields,
        });
      } else if (lesson.published !== false) {
        completePublishedLessons.push(lesson);
      }
    }

    const totalSubtopics = subjectTopics.reduce((acc, t) => acc + t.subtopics.length, 0);
    const subtopicsMissingLessons: MissingSubtopicReport[] = [];

    for (const topic of subjectTopics) {
      for (const sub of topic.subtopics) {
        const matchingComplete = completePublishedLessons.some(
          (l) => l.subtopicId === sub.id || (l.topicId === topic.id && l.subtopicTitle === sub.title),
        );
        if (!matchingComplete) {
          subtopicsMissingLessons.push({
            subjectId: subject.id,
            unitId: topic.unitId,
            topicId: topic.id,
            topicTitle: topic.title,
            subtopicId: sub.id,
            subtopicTitle: sub.title,
          });
        }
      }
    }

    const coveredCodes = new Set<string>();
    for (const lesson of completePublishedLessons) {
      for (const code of lesson.standards ?? []) {
        coveredCodes.add(code);
      }
    }
    const completedStandards = subjectStandards.filter((s) => coveredCodes.has(s.code));
    const missingStandards = subjectStandards.filter((s) => !coveredCodes.has(s.code));

    const incompleteUnits: IncompleteUnitReport[] = [];
    for (const unit of subject.units) {
      const reasons: string[] = [];
      const unitTopics = subjectTopics.filter((t) => t.unitId === unit.id);
      if (unitTopics.length === 0) {
        reasons.push('No topics configured in this unit');
      }
      const unitMissingSubs = subtopicsMissingLessons.filter((s) => s.unitId === unit.id);
      if (unitMissingSubs.length > 0) {
        reasons.push(
          `${unitMissingSubs.length} subtopic(s) missing a published complete lesson`,
        );
      }
      const unitMissingStandards = missingStandards.filter((s) => s.unitId === unit.id);
      if (unitMissingStandards.length > 0) {
        reasons.push(
          `Missing standard(s): ${unitMissingStandards.map((s) => s.code).join(', ')}`,
        );
      }
      const unitIncompleteLessons = incompleteLessons.filter((l) => l.unitId === unit.id);
      if (unitIncompleteLessons.length > 0) {
        reasons.push(`${unitIncompleteLessons.length} lesson(s) missing required 15-section fields`);
      }
      const unitUnpublished = unpublishedList.filter((l) => l.unitId === unit.id);
      if (unitUnpublished.length > 0) {
        reasons.push(`${unitUnpublished.length} lesson(s) currently unpublished`);
      }
      if (reasons.length > 0) {
        incompleteUnits.push({
          subjectId: subject.id,
          unitId: unit.id,
          unitTitle: unit.title,
          reasons,
        });
      }
    }

    const totalChecks = totalSubtopics + subjectStandards.length;
    const passedChecks =
      totalSubtopics - subtopicsMissingLessons.length + completedStandards.length;
    const coveragePercent =
      totalChecks > 0 ? Math.round((passedChecks / totalChecks) * 100) : 0;

    const isComplete =
      incompleteUnits.length === 0 &&
      missingStandards.length === 0 &&
      subtopicsMissingLessons.length === 0 &&
      incompleteLessons.length === 0 &&
      unpublishedList.length === 0 &&
      totalSubtopics > 0;

    subjectReports.push({
      subjectId: subject.id,
      subjectName: subject.name,
      totalUnits: subject.units.length,
      totalTopics: subjectTopics.length,
      totalSubtopics,
      totalLessons: subjectLessons.length,
      publishedLessons: publishedList.length,
      unpublishedLessons: unpublishedList.length,
      completeLessons: subjectLessons.length - incompleteLessons.length,
      incompleteLessons,
      subtopicsMissingLessons,
      incompleteUnits,
      completedStandards,
      missingStandards,
      coveragePercent,
      isComplete,
    });
  }

  const totalUnits = subjectReports.reduce((a, s) => a + s.totalUnits, 0);
  const totalTopics = subjectReports.reduce((a, s) => a + s.totalTopics, 0);
  const totalSubtopics = subjectReports.reduce((a, s) => a + s.totalSubtopics, 0);
  const totalLessons = subjectReports.reduce((a, s) => a + s.totalLessons, 0);
  const publishedLessons = subjectReports.reduce((a, s) => a + s.publishedLessons, 0);
  const unpublishedLessons = subjectReports.reduce((a, s) => a + s.unpublishedLessons, 0);
  const completeLessons = subjectReports.reduce((a, s) => a + s.completeLessons, 0);
  const completedStandards = subjectReports.flatMap((s) => s.completedStandards);
  const missingStandards = subjectReports.flatMap((s) => s.missingStandards);
  const incompleteUnits = subjectReports.flatMap((s) => s.incompleteUnits);
  const incompleteLessons = subjectReports.flatMap((s) => s.incompleteLessons);
  const subtopicsMissingLessons = subjectReports.flatMap((s) => s.subtopicsMissingLessons);

  const denom = totalSubtopics + standards.length;
  const numer = totalSubtopics - subtopicsMissingLessons.length + completedStandards.length;
  const overallCoveragePercent = denom > 0 ? Math.round((numer / denom) * 100) : 0;

  return {
    totalSubjects: subjects.length,
    totalUnits,
    totalTopics,
    totalSubtopics,
    totalLessons,
    publishedLessons,
    unpublishedLessons,
    completeLessons,
    completedStandards,
    missingStandards,
    incompleteUnits,
    incompleteLessons,
    subtopicsMissingLessons,
    subjectReports,
    overallCoveragePercent,
    isComplete:
      subjectReports.length > 0 && subjectReports.every((report) => report.isComplete),
  };
}

export interface SubjectSyncBatchPlan {
  subjectId: SubjectId;
  subjectName: string;
  totalSeededTopics: number;
  totalSeededLessons: number;
  persistedTopicsCount: number;
  persistedLessonsCount: number;
  missingTopics: CurriculumTopic[];
  missingLessons: Lesson[];
  isFullyPersisted: boolean;
}

export interface CurriculumSyncBatchReport {
  totalSubjects: number;
  completedSubjectsCount: number;
  remainingSubjectsCount: number;
  totalTopicsToSync: number;
  totalLessonsToSync: number;
  completedSubjectIds: SubjectId[];
  remainingSubjectIds: SubjectId[];
  subjectBatches: SubjectSyncBatchPlan[];
  isDatabaseFullySynced: boolean;
}

/**
 * Plans manageable subject-by-subject database sync batches without overwriting
 * admin-edited documents or creating duplicate subjects, topics, or lessons.
 */
export function planSubjectCurriculumSyncBatches(input: {
  subjects: Subject[];
  baseTopics: CurriculumTopic[];
  baseLessons: Lesson[];
  persistedTopics: CurriculumTopic[];
  persistedLessons: Lesson[];
}): CurriculumSyncBatchReport {
  const { subjects, baseTopics, baseLessons, persistedTopics, persistedLessons } = input;
  const persistedTopicIds = new Set(persistedTopics.map((t) => t.id));
  const persistedLessonIds = new Set(persistedLessons.map((l) => l.id));

  const subjectBatches: SubjectSyncBatchPlan[] = subjects.map((subject) => {
    const subjSeedTopics = baseTopics.filter((t) => t.subjectId === subject.id);
    const subjSeedLessons = baseLessons.filter(
      (l) => l.subjectId === subject.id && !l.isCustom,
    );

    const missingTopics = subjSeedTopics.filter((t) => !persistedTopicIds.has(t.id));
    const missingLessons = subjSeedLessons.filter((l) => !persistedLessonIds.has(l.id));

    const persistedTopicsCount = subjSeedTopics.length - missingTopics.length;
    const persistedLessonsCount = subjSeedLessons.length - missingLessons.length;
    const isFullyPersisted =
      missingTopics.length === 0 &&
      missingLessons.length === 0 &&
      subjSeedTopics.length > 0 &&
      subjSeedLessons.length > 0;

    return {
      subjectId: subject.id,
      subjectName: subject.name,
      totalSeededTopics: subjSeedTopics.length,
      totalSeededLessons: subjSeedLessons.length,
      persistedTopicsCount,
      persistedLessonsCount,
      missingTopics,
      missingLessons,
      isFullyPersisted,
    };
  });

  const completedSubjectIds = subjectBatches
    .filter((b) => b.isFullyPersisted)
    .map((b) => b.subjectId);
  const remainingSubjectIds = subjectBatches
    .filter((b) => !b.isFullyPersisted)
    .map((b) => b.subjectId);

  return {
    totalSubjects: subjects.length,
    completedSubjectsCount: completedSubjectIds.length,
    remainingSubjectsCount: remainingSubjectIds.length,
    totalTopicsToSync: subjectBatches.reduce((sum, b) => sum + b.missingTopics.length, 0),
    totalLessonsToSync: subjectBatches.reduce((sum, b) => sum + b.missingLessons.length, 0),
    completedSubjectIds,
    remainingSubjectIds,
    subjectBatches,
    isDatabaseFullySynced: remainingSubjectIds.length === 0 && subjects.length > 0,
  };
}

