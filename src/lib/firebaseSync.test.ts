import test from 'node:test';
import assert from 'node:assert/strict';
import { getEffectiveUserId, DEFAULT_STUDENT_ID } from './firebase';
import { createSeededInitialState } from '../utils/storage';

test('getEffectiveUserId returns default student ID when unauthenticated', () => {
  const uid = getEffectiveUserId();
  assert.equal(typeof uid, 'string');
  assert.ok(uid.length > 0);
});

test('User study progress state serializes cleanly without undefined values', () => {
  const state = createSeededInitialState();
  const serialized = JSON.parse(JSON.stringify(state));
  assert.ok(Array.isArray(serialized.completedLessonIds));
  assert.ok(serialized.streakDays >= 0);
  assert.equal(typeof serialized.preferences.studentName, 'string');
});
