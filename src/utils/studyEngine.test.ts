import test from 'node:test';
import assert from 'node:assert/strict';
import { SUBJECTS, LESSONS } from '../data/curriculum';
import {
  buildBalancedReviewPlan,
  computeSubjectProgress,
  evaluatePracticeTest,
  evaluateQuestionResponse,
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

test('all 9 required curriculum subjects and subdivided units are present', () => {
  const ids = SUBJECTS.map((s) => s.id);
  assert.deepEqual(ids, [
    'art',
    'pre-algebra',
    'ict',
    'earth-science',
    'english',
    'music',
    'french',
    'bible',
    'pe',
  ]);

  const english = SUBJECTS.find((s) => s.id === 'english');
  assert.ok(english);
  assert.deepEqual(
    english.units.map((u) => u.title),
    ['Literature', 'Grammar'],
  );

  const pe = SUBJECTS.find((s) => s.id === 'pe');
  assert.ok(pe);
  assert.deepEqual(
    pe.units.map((u) => u.title),
    ['Physical Fitness', 'Badminton', 'Table Tennis', 'Swimming'],
  );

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
    query: 'inequality',
    subjectId: 'pre-algebra',
    activityType: 'lesson',
    difficulty: 'challenge',
  });
  assert.equal(mathLessons.length, 1);
  assert.equal(mathLessons[0].subjectId, 'pre-algebra');

  const swimmingResults = filterCurriculumItems({
    query: 'lifeguard',
    subjectId: 'pe',
    activityType: 'all',
    difficulty: 'all',
  });
  assert.ok(swimmingResults.length >= 1);

  const emptyResults = filterCurriculumItems({
    query: 'quantum-chromodynamics-xyz',
    subjectId: 'all',
    activityType: 'all',
    difficulty: 'all',
  });
  assert.equal(emptyResults.length, 0);
});

test('short answer normalization and evaluation handles punctuation, spacing, and case', () => {
  assert.equal(normalizeShortAnswer('  Asymmetrical Balance.  '), 'asymmetrical balance');
  const q = selectQuestions({
    subjectId: 'music',
    unitId: 'music-notation-rhythm',
    difficulty: 'foundational',
    count: 5,
    seed: 1,
  }).find((item) => item.type === 'short-answer');

  assert.ok(q);
  assert.equal(isShortAnswerCorrect(q, '  face '), true);
  assert.equal(isShortAnswerCorrect(q, 'FACE!'), true);
  assert.equal(isShortAnswerCorrect(q, 'egbdf'), false);
});

test('evaluatePracticeTest grades mixed question types and produces topic breakdowns', () => {
  const questions = selectQuestions({
    subjectId: 'pre-algebra',
    unitId: 'all',
    difficulty: 'mixed',
    count: 4,
    seed: 42,
  });
  assert.equal(questions.length, 4);

  const responses: Record<string, UserQuestionResponse> = {};
  for (const q of questions) {
    if (q.type === 'multiple-choice' && q.correctIndex !== undefined) {
      responses[q.id] = { type: 'multiple-choice', selectedIndex: q.correctIndex };
    } else if (q.type === 'true-false' && q.correctBoolean !== undefined) {
      responses[q.id] = { type: 'true-false', selectedBoolean: q.correctBoolean };
    } else if (q.type === 'matching' && q.pairs) {
      const map: Record<string, string> = {};
      for (const p of q.pairs) map[p.left] = p.right;
      responses[q.id] = { type: 'matching', matches: map };
    } else if (q.type === 'short-answer' && q.acceptedAnswers) {
      responses[q.id] = { type: 'short-answer', text: q.acceptedAnswers[0] };
    }
  }

  const result = evaluatePracticeTest(questions, responses);
  assert.equal(result.correctCount, 4);
  assert.equal(result.percentage, 100);
  assert.equal(result.missedQuestions.length, 0);
  assert.ok(result.topicBreakdown.length >= 1);
});

test('generateWorksheet creates classroom-ready worksheet with answer key and writing lines', () => {
  const ws = generateWorksheet({
    subjectId: 'earth-science',
    unitId: 'all',
    difficulty: 'mixed',
    questionCount: 5,
    studentNameLine: 'Marie',
    seed: 7,
  });

  assert.equal(ws.subjectId, 'earth-science');
  assert.equal(ws.questions.length, 5);
  assert.equal(ws.studentNameLine, 'Marie');
  assert.ok(ws.sourceNote.includes('locally'));
  for (const item of ws.questions) {
    assert.ok(item.answerText.length > 0);
    assert.ok(item.explanation.length > 0);
  }
});

test('progress, streak recording, and balanced review planner work accurately', () => {
  const clean = createCleanResetState();
  assert.equal(clean.streakDays, 0);
  assert.equal(clean.preferences.theme, 'light');
  assert.equal(computeSubjectProgress(clean, 'art').masteryPercent, 0);

  const seeded = createSeededInitialState(new Date('2026-11-28T10:00:00Z'));
  const artProgress = computeSubjectProgress(seeded, 'art');
  assert.ok(artProgress.masteryPercent > 0);

  const recs = buildBalancedReviewPlan(seeded, 4);
  assert.equal(recs.length, 4);
  // French has a 'practice' flashcard in seeded state, so it should appear in recommendations
  assert.ok(recs.some((r) => r.subjectId === 'french'));

  const updated = recordStudyActivity(
    seeded,
    {
      subjectId: 'music',
      activityType: 'lesson',
      title: 'Rhythm, Meter & Notation Basics',
      detail: 'Completed lesson',
      minutesSpent: 11,
    },
    new Date('2026-11-28T10:00:00Z'),
  );
  assert.equal(updated.streakDays, 3);
  assert.equal(updated.recentActivity[0].subjectId, 'music');
});

test('normalizeAiLessonPayload and normalizeAiStudyPackPayload normalize AI payloads safely', () => {
  const lesson = normalizeAiLessonPayload(
    {
      title: 'Intro to Solar Eclipses',
      summary: 'Explore how the Moon blocks sunlight during a solar eclipse.',
      estimatedMinutes: 14,
      learningObjectives: ['Explain solar eclipse geometry'],
      keyVocabulary: [{ term: 'Umbra', definition: 'The darkest inner shadow.' }],
      sections: [
        {
          heading: 'Alignment',
          paragraphs: ['The Moon passes between Earth and the Sun.'],
        },
      ],
      workedExample: {
        title: 'Total Eclipse',
        problem: 'How does the Moon cover the Sun?',
        steps: ['Moon aligns', 'Umbra hits Earth'],
        finalAnswer: 'Day briefly darkens.',
      },
      reviewCheck: {
        question: 'Which object casts the shadow during a solar eclipse?',
        options: ['Earth', 'The Moon', 'Mars', 'Jupiter'],
        correctIndex: 1,
        explanation: 'The Moon stands between Earth and the Sun.',
      },
    },
    {
      subjectId: 'earth-science',
      customSubjectLabel: 'Astronomy',
      difficulty: 'grade-level',
    },
  );

  assert.equal(lesson.isCustom, true);
  assert.equal(lesson.subjectId, 'earth-science');
  assert.equal(lesson.customSubjectLabel, 'Astronomy');
  assert.equal(lesson.reviewCheck.correctIndex, 1);

  const pack = normalizeAiStudyPackPayload(
    {
      flashcards: [
        { front: 'Umbra', back: 'Darkest inner cone of a shadow.', hint: 'Solar eclipse' },
      ],
      questions: [
        {
          type: 'multiple-choice',
          prompt: 'During a solar eclipse, which body is in the middle?',
          options: ['Sun', 'Moon', 'Earth', 'Venus'],
          correctIndex: 1,
          explanation: 'Sun — Moon — Earth alignment creates a solar eclipse.',
        },
        {
          type: 'true-false',
          prompt: 'Looking directly at a partial eclipse without certified filters is safe.',
          correctBoolean: false,
          explanation: 'Certified solar filters are always required.',
        },
      ],
    },
    lesson,
  );

  assert.equal(pack.flashcards.length, 1);
  assert.equal(pack.flashcards[0].isCustom, true);
  assert.equal(pack.questions.length, 2);
  assert.equal(pack.questions[0].isCustom, true);
});

test('filterCurriculumItems and computeSubjectProgress include custom lessons and flashcards', () => {
  const clean = createCleanResetState();
  const customLesson = normalizeAiLessonPayload(
    {
      title: 'Origami Geometry Lab',
      summary: 'Fold paper polygons and measure symmetry.',
      reviewCheck: {
        question: 'How many lines of symmetry does an equilateral triangle have?',
        options: ['1', '2', '3', '4'],
        correctIndex: 2,
        explanation: 'All three altitudes are lines of symmetry.',
      },
    },
    {
      subjectId: 'art',
      customSubjectLabel: 'Paper Crafts',
      difficulty: 'grade-level',
    },
  );

  const customResults = filterCurriculumItems(
    {
      query: 'origami',
      subjectId: 'art',
      activityType: 'lesson',
      difficulty: 'all',
    },
    { customLessons: [customLesson] },
  );
  assert.equal(customResults.length, 1);
  assert.equal(customResults[0].id, customLesson.id);

  const withCustom = {
    ...clean,
    customLessons: [customLesson],
    completedLessonIds: [customLesson.id],
  };
  const artProg = computeSubjectProgress(withCustom, 'art');
  assert.equal(artProg.lessonsCompleted, 1);
  assert.ok(artProg.totalLessons >= 2);
});
