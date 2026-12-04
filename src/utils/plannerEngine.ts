import { SUBJECTS } from '../data/curriculum';
import type { SubjectId } from '../types/study';

export const MAX_DAILY_STUDY_MINUTES = 180;

export type TrackedEmailStatus = 'Active' | 'Paused' | 'Not Connected';

export interface StudentAccount {
  id: string;
  studentId: string;
  name: string;
  email: string;
  grade: string;
  status: 'active' | 'needs-support';
  authorizedAdminEmails: string[];
  createdAt: string;
  updatedAt: string;
}

export interface TrackedEmailAccount {
  id: string;
  email: string;
  studentId: string;
  studentName: string;
  provider: 'gmail';
  trackingEnabled: boolean;
  authorized: boolean;
  status: TrackedEmailStatus;
  lastSyncedAt?: string;
  addedBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface EmailActivityItem {
  id: string;
  accountEmail: string;
  studentId: string;
  subject: string;
  sender: string;
  snippet: string;
  receivedAt: string;
  category: 'assignment' | 'deadline' | 'school' | 'general';
  unread: boolean;
}

export interface SubjectAllocation {
  subjectId: SubjectId | string;
  subjectName: string;
  dailyMinutes: number;
}

export interface PlannerTask {
  id: string;
  subjectId: SubjectId | string;
  subjectName: string;
  title: string;
  learningObjective: string;
  durationMinutes: number;
  scheduledDate: string;
  dueDate?: string;
  completed: boolean;
  completedAt?: string;
}

export interface WeeklyGoal {
  id: string;
  title: string;
  targetSessions: number;
  targetMinutes: number;
  completedSessions: number;
}

export interface StudentPlanner {
  id: string;
  studentId: string;
  studentName: string;
  studentEmail?: string;
  title: string;
  status: 'active' | 'paused' | 'completed';
  startDate: string;
  endDate: string;
  maxDailyMinutes: number;
  totalDailyMinutes: number;
  subjectAllocations: SubjectAllocation[];
  tasks: PlannerTask[];
  weeklyGoals: WeeklyGoal[];
  assignedBy: string;
  createdAt: string;
  updatedAt: string;
  lastUpdatedSummary?: string;
}

export interface StudentNotification {
  id: string;
  studentId: string;
  title: string;
  message: string;
  type: 'planner_update' | 'goal_update' | 'email_tracking' | 'educator_note';
  read: boolean;
  createdAt: string;
  actionSection?: 'planner' | 'goals' | 'email-activity' | 'notifications';
}

export interface AllocationValidationResult {
  valid: boolean;
  totalMinutes: number;
  remainingMinutes: number;
  error?: string;
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function isValidEmailAddress(email: string): boolean {
  const clean = normalizeEmail(email);
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean) && clean.length <= 128;
}

export function computeEmailTrackingStatus(
  authorized: boolean,
  trackingEnabled: boolean,
): TrackedEmailStatus {
  if (!authorized) return 'Not Connected';
  return trackingEnabled ? 'Active' : 'Paused';
}

export function calculateTotalDailyMinutes(allocations: SubjectAllocation[]): number {
  return allocations.reduce((sum, item) => {
    const mins = Number.isFinite(item.dailyMinutes) ? Math.max(0, Math.round(item.dailyMinutes)) : 0;
    return sum + mins;
  }, 0);
}

export function validateDailyAllocations(
  allocations: SubjectAllocation[],
  startDate?: string,
  endDate?: string,
): AllocationValidationResult {
  if (!allocations.length) {
    return {
      valid: false,
      totalMinutes: 0,
      remainingMinutes: MAX_DAILY_STUDY_MINUTES,
      error: 'Assign at least one subject with a daily duration.',
    };
  }

  for (const alloc of allocations) {
    if (!Number.isFinite(alloc.dailyMinutes) || alloc.dailyMinutes <= 0) {
      return {
        valid: false,
        totalMinutes: calculateTotalDailyMinutes(allocations),
        remainingMinutes: Math.max(0, MAX_DAILY_STUDY_MINUTES - calculateTotalDailyMinutes(allocations)),
        error: `Duration for ${alloc.subjectName || 'each subject'} must be at least 1 minute.`,
      };
    }
  }

  const totalMinutes = calculateTotalDailyMinutes(allocations);
  const remainingMinutes = Math.max(0, MAX_DAILY_STUDY_MINUTES - totalMinutes);

  if (totalMinutes > MAX_DAILY_STUDY_MINUTES) {
    return {
      valid: false,
      totalMinutes,
      remainingMinutes: 0,
      error: `Total daily study duration (${totalMinutes} minutes) exceeds the 180-minute (3-hour) maximum.`,
    };
  }

  if (startDate && endDate && endDate < startDate) {
    return {
      valid: false,
      totalMinutes,
      remainingMinutes,
      error: 'End date cannot be earlier than start date.',
    };
  }

  return {
    valid: true,
    totalMinutes,
    remainingMinutes,
  };
}

export function computeRemainingStudyTime(
  assignedDailyMinutes: number,
  completedMinutesToday: number,
): number {
  const cappedTarget = Math.min(MAX_DAILY_STUDY_MINUTES, Math.max(0, Math.round(assignedDailyMinutes)));
  const done = Math.max(0, Math.round(completedMinutesToday));
  return Math.max(0, cappedTarget - done);
}

export interface StudentPlannerMetrics {
  dailyAllocatedMinutes: number;
  completedMinutesToday: number;
  remainingDailyMinutes: number;
  dailyGoalCompleted: boolean;
  dailyGoalCompletionPct: number;
  completedTasksCount: number;
  totalTasksCount: number;
  incompleteTasksCount: number;
  weeklyGoalCompletionPct: number;
  needsSupport: boolean;
  supportReasons: string[];
  upcomingDeadlines: PlannerTask[];
}

export function computeStudentPlannerMetrics(
  planner: StudentPlanner | null | undefined,
  completedMinutesToday: number,
  weeklyMinutesTotal: number,
  todayKey = new Date().toISOString().slice(0, 10),
): StudentPlannerMetrics {
  if (!planner) {
    return {
      dailyAllocatedMinutes: 0,
      completedMinutesToday,
      remainingDailyMinutes: 0,
      dailyGoalCompleted: false,
      dailyGoalCompletionPct: 0,
      completedTasksCount: 0,
      totalTasksCount: 0,
      incompleteTasksCount: 0,
      weeklyGoalCompletionPct: 0,
      needsSupport: false,
      supportReasons: [],
      upcomingDeadlines: [],
    };
  }

  const dailyAllocatedMinutes = Math.min(
    MAX_DAILY_STUDY_MINUTES,
    calculateTotalDailyMinutes(planner.subjectAllocations),
  );
  const completedTaskMinutesToday = planner.tasks
    .filter((t) => t.completed && t.scheduledDate === todayKey)
    .reduce((sum, t) => sum + (t.durationMinutes || 0), 0);
  const effectiveTodayMins = Math.max(completedMinutesToday, completedTaskMinutesToday);
  const remainingDailyMinutes = computeRemainingStudyTime(dailyAllocatedMinutes, effectiveTodayMins);
  const dailyGoalCompleted = dailyAllocatedMinutes > 0 && effectiveTodayMins >= dailyAllocatedMinutes;
  const dailyGoalCompletionPct =
    dailyAllocatedMinutes > 0
      ? Math.min(100, Math.round((effectiveTodayMins / dailyAllocatedMinutes) * 100))
      : 0;

  const totalTasksCount = planner.tasks.length;
  const completedTasksCount = planner.tasks.filter((t) => t.completed).length;
  const incompleteTasksCount = Math.max(0, totalTasksCount - completedTasksCount);

  const weeklyTargetMinutes = planner.weeklyGoals.reduce(
    (sum, g) => sum + Math.max(0, g.targetMinutes || 0),
    0,
  );
  const weeklyTargetSessions = planner.weeklyGoals.reduce(
    (sum, g) => sum + Math.max(0, g.targetSessions || 0),
    0,
  );

  let weeklyGoalCompletionPct = 0;
  if (weeklyTargetMinutes > 0) {
    weeklyGoalCompletionPct = Math.min(
      100,
      Math.round((Math.max(weeklyMinutesTotal, effectiveTodayMins) / weeklyTargetMinutes) * 100),
    );
  } else if (weeklyTargetSessions > 0) {
    weeklyGoalCompletionPct = Math.min(
      100,
      Math.round((completedTasksCount / weeklyTargetSessions) * 100),
    );
  } else if (totalTasksCount > 0) {
    weeklyGoalCompletionPct = Math.round((completedTasksCount / totalTasksCount) * 100);
  }

  const overdueTasks = planner.tasks.filter(
    (t) => !t.completed && (t.dueDate || t.scheduledDate) < todayKey,
  );
  const supportReasons: string[] = [];
  if (overdueTasks.length > 0) {
    supportReasons.push(`${overdueTasks.length} overdue task${overdueTasks.length > 1 ? 's' : ''}`);
  }
  if (incompleteTasksCount >= 3 && completedTasksCount === 0) {
    supportReasons.push('No assigned tasks completed yet');
  }
  if (planner.status === 'active' && weeklyTargetMinutes > 0 && weeklyGoalCompletionPct < 35) {
    supportReasons.push(`Low weekly progress (${weeklyGoalCompletionPct}%)`);
  }

  const upcomingDeadlines = [...planner.tasks]
    .filter((t) => !t.completed)
    .sort((a, b) => (a.dueDate || a.scheduledDate).localeCompare(b.dueDate || b.scheduledDate));

  return {
    dailyAllocatedMinutes,
    completedMinutesToday: effectiveTodayMins,
    remainingDailyMinutes,
    dailyGoalCompleted,
    dailyGoalCompletionPct,
    completedTasksCount,
    totalTasksCount,
    incompleteTasksCount,
    weeklyGoalCompletionPct,
    needsSupport: supportReasons.length > 0,
    supportReasons,
    upcomingDeadlines,
  };
}

export function classifyEmailCategory(
  subject: string,
  sender: string,
): 'assignment' | 'deadline' | 'school' | 'general' {
  const text = `${subject} ${sender}`.toLowerCase();
  if (text.includes('due') || text.includes('deadline') || text.includes('exam') || text.includes('test')) {
    return 'deadline';
  }
  if (
    text.includes('assignment') ||
    text.includes('homework') ||
    text.includes('worksheet') ||
    text.includes('quiz') ||
    text.includes('essay')
  ) {
    return 'assignment';
  }
  if (
    text.includes('school') ||
    text.includes('teacher') ||
    text.includes('grade') ||
    text.includes('classroom') ||
    text.includes('study')
  ) {
    return 'school';
  }
  return 'general';
}

export function parseGmailMessageMetadata(
  raw: {
    id?: string;
    snippet?: string;
    labelIds?: string[];
    internalDate?: string;
    payload?: { headers?: Array<{ name?: string; value?: string }> };
  },
  accountEmail: string,
  studentId: string,
): EmailActivityItem {
  const headers = raw.payload?.headers || [];
  const findHeader = (name: string) =>
    headers.find((h) => h.name?.toLowerCase() === name.toLowerCase())?.value?.trim() || '';

  const subject = (findHeader('Subject') || '(No Subject)').slice(0, 200);
  const sender = (findHeader('From') || 'Unknown Sender').slice(0, 160);
  const rawDate = findHeader('Date');
  const receivedAt = rawDate
    ? new Date(rawDate).toISOString()
    : raw.internalDate
      ? new Date(Number(raw.internalDate)).toISOString()
      : new Date().toISOString();

  return {
    id: `gmail-${raw.id || Math.random().toString(36).slice(2, 9)}`,
    accountEmail: normalizeEmail(accountEmail),
    studentId,
    subject,
    sender,
    snippet: (raw.snippet || '').slice(0, 320),
    receivedAt,
    category: classifyEmailCategory(subject, sender),
    unread: Array.isArray(raw.labelIds) ? raw.labelIds.includes('UNREAD') : false,
  };
}

export function getSubjectDisplayName(subjectId: string): string {
  const found = SUBJECTS.find((s) => s.id === subjectId);
  return found ? found.name : subjectId;
}

export function createStarterAssignedPlanner(
  studentId = 'marie',
  studentName = 'Marie',
  studentEmail = 'marie.student@gmail.com',
  assignedBy = 'joelndri146@gmail.com',
  todayKey = new Date().toISOString().slice(0, 10),
): StudentPlanner {
  const endObj = new Date(`${todayKey}T12:00:00Z`);
  endObj.setDate(endObj.getDate() + 14);
  const endDate = endObj.toISOString().slice(0, 10);

  return {
    id: `planner-${studentId}`,
    studentId,
    studentName,
    studentEmail,
    title: 'Balanced 3-Hour Daily Study Plan',
    status: 'active',
    startDate: todayKey,
    endDate,
    maxDailyMinutes: MAX_DAILY_STUDY_MINUTES,
    totalDailyMinutes: 180,
    subjectAllocations: [
      { subjectId: 'mathematics', subjectName: 'Mathematics', dailyMinutes: 45 },
      { subjectId: 'science', subjectName: 'Science', dailyMinutes: 30 },
      { subjectId: 'english', subjectName: 'English Language Arts', dailyMinutes: 30 },
      { subjectId: 'computer-science', subjectName: 'Computer Science', dailyMinutes: 45 },
      { subjectId: 'french', subjectName: 'French', dailyMinutes: 30 },
    ],
    tasks: [
      {
        id: 'ptask-1',
        subjectId: 'mathematics',
        subjectName: 'Mathematics',
        title: 'Rational Numbers & Number Lines Practice Set',
        learningObjective: 'Compare, order, and compute with rational numbers.',
        durationMinutes: 45,
        scheduledDate: todayKey,
        dueDate: todayKey,
        completed: false,
      },
      {
        id: 'ptask-2',
        subjectId: 'science',
        subjectName: 'Science',
        title: 'Scientific Method & Variables Reading',
        learningObjective: 'Identify independent and dependent variables in investigations.',
        durationMinutes: 30,
        scheduledDate: todayKey,
        dueDate: endDate,
        completed: false,
      },
      {
        id: 'ptask-3',
        subjectId: 'english',
        subjectName: 'English Language Arts',
        title: 'Central Idea & Evidence Paragraph',
        learningObjective: 'Cite textual evidence to support central analysis.',
        durationMinutes: 30,
        scheduledDate: todayKey,
        dueDate: endDate,
        completed: false,
      },
      {
        id: 'ptask-4',
        subjectId: 'computer-science',
        subjectName: 'Computer Science',
        title: 'Algorithms & Conditional Logic',
        learningObjective: 'Trace conditional loops and debug flowchart logic.',
        durationMinutes: 45,
        scheduledDate: todayKey,
        dueDate: endDate,
        completed: false,
      },
      {
        id: 'ptask-5',
        subjectId: 'french',
        subjectName: 'French',
        title: 'Greetings & Courtesy Vocabulary',
        learningObjective: 'Master core conversational greetings and expressions.',
        durationMinutes: 30,
        scheduledDate: todayKey,
        dueDate: endDate,
        completed: false,
      },
    ],
    weeklyGoals: [
      {
        id: 'wgoal-1',
        title: 'Complete 5 Daily Study Blocks',
        targetSessions: 5,
        targetMinutes: 600,
        completedSessions: 2,
      },
      {
        id: 'wgoal-2',
        title: 'Pass 2 Subject Check-In Quizzes (80%+)',
        targetSessions: 2,
        targetMinutes: 90,
        completedSessions: 1,
      },
    ],
    assignedBy,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    lastUpdatedSummary: 'Initial 180-minute daily balanced schedule assigned.',
  };
}
