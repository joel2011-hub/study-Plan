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
import {
  VALID_SUBJECT_SLUGS,
  sanitizeCurriculumLessonForFirestore,
  sanitizeCurriculumTopicForFirestore,
} from '../lib/firebase';

test('Every single Grade 7 lesson across all 11 subjects has all required sections complete', () => {
  assert.equal(SUBJECTS.length, 11);
  assert.equal(LESSONS.length, 661);

  for (const slug of SUBJECTS.map((s) => s.id)) {
    assert.ok(VALID_SUBJECT_SLUGS.includes(slug), `Missing slug ${slug} in VALID_SUBJECT_SLUGS`);
  }

  for (const newSubject of ['social-studies', 'music', 'art'] as const) {
    const count = LESSONS.filter((l) => l.subjectId === newSubject).length;
    assert.equal(count, 42, `Expected 42 lessons for ${newSubject}, found ${count}`);
  }

  for (const lesson of LESSONS) {
    const missing = getLessonMissingFields(lesson);
    assert.deepEqual(
      missing,
      [],
      `Lesson ${lesson.id} (${lesson.title}) is missing required sections: ${missing.join(', ')}`,
    );
  }
});

test('verifyCurriculumCompleteness validates 100% coverage dynamically across all 11 existing subjects', () => {
  const report = verifyCurriculumCompleteness({
    subjects: SUBJECTS,
    topics: CURRICULUM_TOPICS,
    lessons: LESSONS,
    standards: GRADE7_STANDARDS,
  });

  assert.equal(report.totalSubjects, 11);
  assert.equal(report.totalLessons, 661);
  assert.equal(report.publishedLessons, 661);
  assert.equal(report.unpublishedLessons, 0);
  assert.equal(report.completeLessons, 661);
  assert.equal(report.isComplete, true);
});

test('mergeCurriculumData replaces existing IDs without creating duplicates', () => {
  const edited = {
    ...LESSONS[0],
    title: 'Updated Mathematics Lesson Title',
  };

  const merged = mergeCurriculumData(CURRICULUM_TOPICS, LESSONS, [], [edited]);
  assert.equal(merged.lessons.length, LESSONS.length);
  const found = merged.lessons.filter((l) => l.id === edited.id);
  assert.equal(found.length, 1);
  assert.equal(found[0].title, 'Updated Mathematics Lesson Title');
});
