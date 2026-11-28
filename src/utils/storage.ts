import type { ActivityType, SubjectId, UserProgressState } from '../types/study';
import { createStarterPlannedSessions } from './studyEngine';

const STORAGE_KEY = 'maries-study-plan-storage-v1';

export function getTodayKey(date = new Date()): string {
  return date.toISOString().slice(0, 10);
}

export function createSeededInitialState(now = new Date()): UserProgressState {
  const today = getTodayKey(now);
  const yesterdayDate = new Date(now);
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = getTodayKey(yesterdayDate);

  const twoDaysAgoDate = new Date(now);
  twoDaysAgoDate.setDate(twoDaysAgoDate.getDate() - 2);
  const twoDaysAgo = getTodayKey(twoDaysAgoDate);

  return {
    completedLessonIds: ['art-lesson-1', 'math-lesson-1'],
    customLessons: [],
    customFlashcards: [],
    customQuestions: [],
    flashcardStatus: {
      'fc-art-1': 'known',
      'fc-art-2': 'known',
      'fc-math-1': 'known',
      'fc-math-2': 'practice',
      'fc-fr-1': 'practice',
    },
    quizHighScores: {
      'art-elements': 80,
      'math-expressions-integers': 90,
    },
    testHistory: [],
    savedWorksheets: [],
    plannedSessions: createStarterPlannedSessions(today),
    recentActivity: [
      {
        id: 'act-seed-1',
        subjectId: 'pre-algebra',
        activityType: 'lesson',
        title: 'Integers, Expressions & Order of Operations',
        detail: 'Completed lesson & review check',
        timestamp: yesterdayDate.toISOString(),
        minutesSpent: 15,
      },
      {
        id: 'act-seed-2',
        subjectId: 'art',
        activityType: 'lesson',
        title: 'Elements of Art: Line, Value & Color Harmony',
        detail: 'Completed lesson & creative warm-up',
        timestamp: twoDaysAgoDate.toISOString(),
        minutesSpent: 12,
      },
      {
        id: 'act-seed-3',
        subjectId: 'french',
        activityType: 'flashcard',
        title: 'Greetings & Courtesy Cards',
        detail: 'Reviewed 4 cards',
        timestamp: yesterdayDate.toISOString(),
        minutesSpent: 10,
      },
    ],
    streakDays: 2,
    lastStudyDate: yesterday,
    weeklyMinutesByDay: {
      [twoDaysAgo]: 12,
      [yesterday]: 25,
      [today]: 0,
    },
    lastVisited: {
      subjectId: 'pre-algebra',
      unitId: 'math-ratios-percents',
      lessonId: 'math-lesson-2',
    },
    preferences: {
      studentName: 'Marie',
      dailyGoalMinutes: 20,
      weeklyGoalSessions: 5,
      studyGoalFocus: 'balanced-review',
      reducedMotion: false,
      highContrast: false,
      theme: 'light',
    },
  };
}

export function createCleanResetState(): UserProgressState {
  return {
    completedLessonIds: [],
    customLessons: [],
    customFlashcards: [],
    customQuestions: [],
    flashcardStatus: {},
    quizHighScores: {},
    testHistory: [],
    savedWorksheets: [],
    plannedSessions: [],
    recentActivity: [],
    streakDays: 0,
    lastStudyDate: null,
    weeklyMinutesByDay: {},
    lastVisited: {
      subjectId: 'pre-algebra',
      unitId: 'math-expressions-integers',
      lessonId: 'math-lesson-1',
    },
    preferences: {
      studentName: 'Marie',
      dailyGoalMinutes: 20,
      weeklyGoalSessions: 5,
      studyGoalFocus: 'balanced-review',
      reducedMotion: false,
      highContrast: false,
      theme: 'light',
    },
  };
}

export function loadProgressState(): UserProgressState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const initial = createSeededInitialState();
      saveProgressState(initial);
      return initial;
    }
    const parsed = JSON.parse(raw) as Partial<UserProgressState>;
    const fallback = createCleanResetState();
    return {
      ...fallback,
      ...parsed,
      customLessons: Array.isArray(parsed.customLessons) ? parsed.customLessons : [],
      customFlashcards: Array.isArray(parsed.customFlashcards) ? parsed.customFlashcards : [],
      customQuestions: Array.isArray(parsed.customQuestions) ? parsed.customQuestions : [],
      preferences: {
        ...fallback.preferences,
        ...(parsed.preferences ?? {}),
      },
      lastVisited: {
        ...fallback.lastVisited,
        ...(parsed.lastVisited ?? {}),
      },
    };
  } catch {
    return createSeededInitialState();
  }
}

export function saveProgressState(state: UserProgressState): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors gracefully
  }
}

export function recordStudyActivity(
  prev: UserProgressState,
  entry: {
    subjectId: SubjectId;
    activityType: ActivityType | 'test';
    title: string;
    detail: string;
    minutesSpent: number;
  },
  now = new Date(),
): UserProgressState {
  const today = getTodayKey(now);
  const yesterdayDate = new Date(now);
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = getTodayKey(yesterdayDate);

  let nextStreak = prev.streakDays;
  if (prev.lastStudyDate === today) {
    nextStreak = Math.max(1, prev.streakDays);
  } else if (prev.lastStudyDate === yesterday) {
    nextStreak = prev.streakDays + 1;
  } else {
    nextStreak = 1;
  }

  const nextWeeklyMinutes = {
    ...prev.weeklyMinutesByDay,
    [today]: (prev.weeklyMinutesByDay[today] ?? 0) + entry.minutesSpent,
  };

  const newItem = {
    id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    subjectId: entry.subjectId,
    activityType: entry.activityType,
    title: entry.title,
    detail: entry.detail,
    timestamp: now.toISOString(),
    minutesSpent: entry.minutesSpent,
  };

  return {
    ...prev,
    streakDays: nextStreak,
    lastStudyDate: today,
    weeklyMinutesByDay: nextWeeklyMinutes,
    recentActivity: [newItem, ...prev.recentActivity].slice(0, 15),
  };
}
