import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MAX_DAILY_STUDY_MINUTES,
  calculateTotalDailyMinutes,
  computeEmailTrackingStatus,
  computeRemainingStudyTime,
  computeStudentPlannerMetrics,
  createStarterAssignedPlanner,
  parseGmailMessageMetadata,
  validateDailyAllocations,
} from './plannerEngine';

test('validateDailyAllocations enforces 180-minute maximum daily limit', () => {
  const validPlan = validateDailyAllocations(
    [
      { subjectId: 'pre-algebra', subjectName: 'Pre-Algebra', dailyMinutes: 45 },
      { subjectId: 'earth-science', subjectName: 'Earth Science', dailyMinutes: 30 },
      { subjectId: 'english', subjectName: 'English', dailyMinutes: 30 },
      { subjectId: 'ict', subjectName: 'ICT', dailyMinutes: 45 },
      { subjectId: 'french', subjectName: 'French', dailyMinutes: 30 },
    ],
    '2026-11-29',
    '2026-12-13',
  );

  assert.equal(validPlan.valid, true);
  assert.equal(validPlan.totalMinutes, 180);
  assert.equal(validPlan.remainingMinutes, 0);

  const overBudget = validateDailyAllocations([
    { subjectId: 'pre-algebra', subjectName: 'Pre-Algebra', dailyMinutes: 120 },
    { subjectId: 'english', subjectName: 'English', dailyMinutes: 75 },
  ]);

  assert.equal(overBudget.valid, false);
  assert.equal(overBudget.totalMinutes, 195);
  assert.ok(overBudget.error?.includes(String(MAX_DAILY_STUDY_MINUTES)));

  const invalidDateRange = validateDailyAllocations(
    [{ subjectId: 'pre-algebra', subjectName: 'Pre-Algebra', dailyMinutes: 45 }],
    '2026-12-10',
    '2026-12-01',
  );
  assert.equal(invalidDateRange.valid, false);
});

test('computeEmailTrackingStatus derives Active, Paused, and Not Connected accurately', () => {
  assert.equal(computeEmailTrackingStatus(false, false), 'Not Connected');
  assert.equal(computeEmailTrackingStatus(false, true), 'Not Connected');
  assert.equal(computeEmailTrackingStatus(true, false), 'Paused');
  assert.equal(computeEmailTrackingStatus(true, true), 'Active');
});

test('computeStudentPlannerMetrics computes remaining time, task counts, and support alerts', () => {
  const planner = createStarterAssignedPlanner(
    'marie',
    'Marie',
    'marie.student@gmail.com',
    'joelndri146@gmail.com',
    '2026-11-29',
  );
  planner.tasks[0].completed = true;
  planner.tasks[0].completedAt = '2026-11-29T10:00:00Z';

  const metrics = computeStudentPlannerMetrics(planner, 45, 180, '2026-11-29');

  assert.equal(calculateTotalDailyMinutes(planner.subjectAllocations), 180);
  assert.equal(metrics.completedTasksCount, 1);
  assert.equal(metrics.incompleteTasksCount, 4);
  assert.equal(metrics.remainingDailyMinutes, 135);
  assert.equal(metrics.dailyGoalCompletionPct, 25);
  assert.equal(computeRemainingStudyTime(180, 200), 0);
});

test('parseGmailMessageMetadata extracts subject, sender, unread status, and category safely', () => {
  const parsed = parseGmailMessageMetadata(
    {
      id: 'msg-101',
      snippet: 'Reminder: Earth Science lab report is due Friday.',
      labelIds: ['INBOX', 'UNREAD'],
      payload: {
        headers: [
          { name: 'Subject', value: 'Science Homework Assignment Due Friday' },
          { name: 'From', value: 'Ms. Johnson <teacher@school.edu>' },
          { name: 'Date', value: '2026-11-29T09:30:00Z' },
        ],
      },
    },
    'Marie.Student@gmail.com',
    'marie',
  );

  assert.equal(parsed.accountEmail, 'marie.student@gmail.com');
  assert.equal(parsed.subject, 'Science Homework Assignment Due Friday');
  assert.equal(parsed.sender, 'Ms. Johnson <teacher@school.edu>');
  assert.equal(parsed.unread, true);
  assert.equal(parsed.category, 'deadline');
});
