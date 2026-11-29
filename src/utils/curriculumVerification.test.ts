import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CURRICULUM_TOPICS,
  GRADE7_STANDARDS,
  LESSONS,
  SUBJECTS,
} from '../data/curriculum';
import {
  getLessonMissingFields,
  mergeCurriculumData,
  verifyCurriculumCompleteness,
} from './curriculumVerification';

test('Every single seeded Grade 7 lesson across all 9 subjects has all 15 sections complete', () => {
  assert.equal(SUBJECTS.length, 9);
  assert.equal(CURRICULUM_TOPICS.length, 48);
  assert.equal(LESSONS.length, 117);

  for (const lesson of LESSONS) {
    const missing = getLessonMissingFields(lesson);
    assert.deepEqual(
      missing,
      [],
      `Lesson ${lesson.id} (${lesson.title}) is missing required sections: ${missing.join(', ')}`,
    );
  }
});

test('verifyCurriculumCompleteness validates 100% coverage dynamically across all 9 existing subjects and 68 standards', () => {
  const report = verifyCurriculumCompleteness({
    subjects: SUBJECTS,
    topics: CURRICULUM_TOPICS,
    lessons: LESSONS,
    standards: GRADE7_STANDARDS,
  });

  assert.equal(report.totalSubjects, 9);
  assert.equal(report.totalUnits, 24);
  assert.equal(report.totalTopics, 48);
  assert.equal(report.totalSubtopics, 117);
  assert.equal(report.totalLessons, 117);
  assert.equal(report.publishedLessons, 117);
  assert.equal(report.unpublishedLessons, 0);
  assert.equal(report.completeLessons, 117);
  assert.equal(report.completedStandards.length, 68);
  assert.equal(report.missingStandards.length, 0);
  assert.equal(report.incompleteUnits.length, 0);
  assert.equal(report.incompleteLessons.length, 0);
  assert.equal(report.subtopicsMissingLessons.length, 0);
  assert.equal(report.overallCoveragePercent, 100);
  assert.equal(report.isComplete, true);
});

test('Verification automatically flags incomplete units and missing standards when a lesson is unpublished or incomplete', () => {
  const clonedLessons = LESSONS.map((l) =>
    l.id === 'math-lesson-u4-3'
      ? { ...l, published: false }
      : l.id === 'art-lesson-1'
        ? { ...l, criticalThinkingQuestions: [] }
        : l,
  );

  const report = verifyCurriculumCompleteness({
    subjects: SUBJECTS,
    topics: CURRICULUM_TOPICS,
    lessons: clonedLessons,
    standards: GRADE7_STANDARDS,
  });

  assert.equal(report.isComplete, false);
  assert.ok(report.missingStandards.some((s) => s.code === 'CCSS.7.G.3'));
  assert.ok(
    report.incompleteUnits.some(
      (u) => u.subjectId === 'pre-algebra' && u.unitId === 'math-geometry-measurement',
    ),
  );
  assert.ok(
    report.incompleteUnits.some((u) => u.subjectId === 'art' && u.unitId === 'art-elements'),
  );
  assert.ok(report.incompleteLessons.some((l) => l.id === 'art-lesson-1'));
});

test('mergeCurriculumData replaces existing IDs without creating duplicates', () => {
  const edited = {
    ...LESSONS[0],
    title: 'Updated Art Lesson Title',
  };

  const merged = mergeCurriculumData(CURRICULUM_TOPICS, LESSONS, [], [edited]);
  assert.equal(merged.lessons.length, LESSONS.length);
  const found = merged.lessons.filter((l) => l.id === edited.id);
  assert.equal(found.length, 1);
  assert.equal(found[0].title, 'Updated Art Lesson Title');
});
