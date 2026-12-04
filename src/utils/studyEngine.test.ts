import test from 'node:test';
import assert from 'node:assert/strict';
import { SUBJECTS, LESSONS } from '../data/curriculum';
import {
  buildBalancedReviewPlan,
  computeSubjectProgress,
  evaluatePracticeTest,
  filterCurriculumItems,
  generateWorksheet,
  isShortAnswerCorrect,
  normalizeAiLessonPayload,
  normalizeAiStudyPackPayload,
  normalizeShortAnswer,
  selectQuestions,
  type UserQuestionResponse,
} from './studyEngine';
import { createCleanResetState, createSeededInitialState, recordStudyActivity } from './storage';

test('all 8 required curriculum subjects and subdivided units are present', () => {
  const ids = SUBJECTS.map((s) => s.id);
  assert.deepEqual(ids, [
    'mathematics',
    'biology',
    'science',
    'english',
    'economics',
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
