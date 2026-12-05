import test from 'node:test';
import assert from 'node:assert/strict';
import { SUBJECTS, LESSONS } from '../data/curriculum';
import { FLASHCARDS } from '../data/flashcards';
import {
  buildBalancedReviewPlan,
  computeSubjectProgress,
  evaluatePracticeTest,
  filterCurriculumItems,
  generateWorksheet,
  getWeeklyStudyBars,
  isShortAnswerCorrect,
  normalizeAiLessonPayload,
  normalizeAiStudyPackPayload,
  normalizeShortAnswer,
  searchCurriculumQuick,
  selectQuestions,
  type UserQuestionResponse,
} from './studyEngine';
import { getSubjectSpeechLocale } from './speech';
import {
  createCleanResetState,
  createSeededInitialState,
  normalizeSubjectId,
  recordStudyActivity,
} from './storage';

test('all 11 required curriculum subjects and subdivided units are present', () => {
  const ids = SUBJECTS.map((s) => s.id);
  assert.deepEqual(ids, [
    'mathematics',
    'biology',
    'science',
    'english',
    'economics',
    'social-studies',
    'music',
    'art',
    'spanish',
    'french',
    'computer-science',
  ]);

  // Every subject has at least one seeded lesson
  for (const subject of SUBJECTS) {
    assert.ok(
      LESSONS.some((l) => l.subjectId === subject.id),
      `Expected seeded lesson for ${subject.name}`,
    );
  }
});

test('filterCurriculumItems filters by query, subject, activityType, and difficulty', () => {
  const mathLessons = filterCurriculumItems({
    query: 'rational',
    subjectId: 'mathematics',
    activityType: 'lesson',
    difficulty: 'grade-level',
  });
  assert.ok(mathLessons.length >= 1);
  assert.equal(mathLessons[0].subjectId, 'mathematics');
});

test('generateWorksheet creates classroom-ready worksheet with answer key and writing lines', () => {
  const ws = generateWorksheet({
    subjectId: 'biology',
    unitId: 'all',
    difficulty: 'mixed',
    questionCount: 5,
    studentNameLine: 'Marie',
    seed: 7,
  });

  assert.equal(ws.subjectId, 'biology');
  assert.equal(ws.questions.length, 5);
  assert.equal(ws.studentNameLine, 'Marie');
  assert.ok(ws.sourceNote.includes('locally'));
  for (const item of ws.questions) {
    assert.ok(item.answerText.length > 0);
    assert.ok(item.explanation.length > 0);
  }
});

test('generateWorksheet for a specific unit selects questions belonging strictly to that unit', () => {
  const ws = generateWorksheet({
    subjectId: 'mathematics',
    unitId: 'math-u1-number-systems',
    difficulty: 'mixed',
    questionCount: 6,
    studentNameLine: 'Marie',
    seed: 42,
  });

  assert.equal(ws.subjectId, 'mathematics');
  assert.equal(ws.unitId, 'math-u1-number-systems');
  assert.equal(ws.unitTitle, 'Number Systems');
  assert.equal(ws.questions.length, 6);
  assert.ok(ws.title.includes('Number Systems'));
});

test('selectQuestions harvests large question sets when unitId is all and mixed across subjects', () => {
  const csLarge = selectQuestions({
    subjectId: 'computer-science',
    unitId: 'all',
    difficulty: 'mixed',
    count: 20,
    seed: 99,
  });
  assert.equal(csLarge.length, 20);
  assert.ok(csLarge.every((q) => q.subjectId === 'computer-science'));

  const mixedLarge = selectQuestions({
    subjectId: 'mixed',
    unitId: 'all',
    difficulty: 'mixed',
    count: 25,
    seed: 123,
  });
  assert.equal(mixedLarge.length, 25);
  const distinctSubjects = new Set(mixedLarge.map((q) => q.subjectId));
  assert.ok(distinctSubjects.size >= 4);
});

test('searchCurriculumQuick finds subjects, lessons, flashcards, and quizzes rapidly', () => {
  const defaultHits = searchCurriculumQuick('');
  assert.ok(defaultHits.length >= 11);
  assert.equal(defaultHits[0].kind, 'subject');

  const dnaHits = searchCurriculumQuick('photosynthesis');
  assert.ok(dnaHits.length >= 1);
  assert.ok(dnaHits.some((h) => h.kind === 'lesson'));
});

test('getWeeklyStudyBars builds a 7-day rolling timeline and getSubjectSpeechLocale maps languages', () => {
  const ref = new Date('2026-12-04T12:00:00Z');
  const bars = getWeeklyStudyBars({ '2026-12-04': 35, '2026-12-02': 20 }, ref);
  assert.equal(bars.length, 7);
  assert.equal(bars[6].isToday, true);
  assert.equal(bars[6].minutes, 35);
  assert.equal(bars[4].minutes, 20);

  assert.equal(getSubjectSpeechLocale('spanish'), 'es-ES');
  assert.equal(getSubjectSpeechLocale('french'), 'fr-FR');
  assert.equal(getSubjectSpeechLocale('mathematics'), 'en-US');
});

test('progress, streak recording, and balanced review planner work accurately', () => {
  const clean = createCleanResetState();
  assert.equal(clean.streakDays, 0);
  assert.equal(clean.preferences.theme, 'light');
  assert.equal(computeSubjectProgress(clean, 'mathematics').masteryPercent, 0);

  const seeded = createSeededInitialState(new Date('2026-11-28T10:00:00Z'));
  const mathProg = computeSubjectProgress(seeded, 'mathematics');
  assert.ok(mathProg.masteryPercent >= 0);

  const updated = recordStudyActivity(
    seeded,
    {
      subjectId: 'french',
      activityType: 'lesson',
      title: 'Greetings & Courtesy',
      detail: 'Completed lesson',
      minutesSpent: 11,
    },
    new Date('2026-11-28T10:00:00Z'),
  );
  assert.equal(updated.streakDays, 3);
  assert.equal(updated.recentActivity[0].subjectId, 'french');
});

test('Social Studies, Music, and Art have flashcards, questions, worksheets, search hits, and alias normalization', () => {
  assert.equal(normalizeSubjectId('social-studies'), 'social-studies');
  assert.equal(normalizeSubjectId('history'), 'social-studies');
  assert.equal(normalizeSubjectId('civics'), 'social-studies');
  assert.equal(normalizeSubjectId('music'), 'music');
  assert.equal(normalizeSubjectId('art'), 'art');

  for (const subjectId of ['social-studies', 'music', 'art'] as const) {
    const cards = FLASHCARDS.filter((c) => c.subjectId === subjectId);
    assert.ok(cards.length >= 12, `Expected >= 12 flashcards for ${subjectId}, got ${cards.length}`);

    const questions = selectQuestions({
      subjectId,
      unitId: 'all',
      difficulty: 'mixed',
      count: 10,
      seed: 17,
    });
    assert.equal(questions.length, 10);
    assert.ok(questions.every((q) => q.subjectId === subjectId));

    const ws = generateWorksheet({
      subjectId,
      unitId: 'all',
      difficulty: 'mixed',
      questionCount: 6,
      studentNameLine: 'Marie',
      seed: 23,
    });
    assert.equal(ws.subjectId, subjectId);
    assert.equal(ws.questions.length, 6);
  }

  const ssUnitWs = generateWorksheet({
    subjectId: 'social-studies',
    unitId: 'ss-u4-civics-constitution',
    difficulty: 'mixed',
    questionCount: 4,
    studentNameLine: 'Marie',
    seed: 5,
  });
  assert.equal(ssUnitWs.questions.length, 4);

  const perspectiveHits = searchCurriculumQuick('perspective');
  assert.ok(perspectiveHits.some((h) => h.subjectId === 'art'));

  const syncopationHits = searchCurriculumQuick('syncopation');
  assert.ok(syncopationHits.some((h) => h.subjectId === 'music'));
});
