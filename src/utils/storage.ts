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
    completedLessonIds: ['math-u1-l1', 'bio-u1-l1'],
    customLessons: [],
    customFlashcards: [],
    customQuestions: [],
    flashcardStatus: {
      'fc-math-u1-1': 'known',
      'fc-math-u1-2': 'known',
      'fc-bio-u1-1': 'known',
      'fc-bio-u1-2': 'practice',
      'fc-fr-u1-1': 'practice',
    },
    quizHighScores: {
      'math-u1-number-systems': 90,
      'bio-u1-intro': 85,
    },
    testHistory: [],
    savedWorksheets: [],
    plannedSessions: createStarterPlannedSessions(today),
    recentActivity: [
      {
        id: 'act-seed-1',
        subjectId: 'mathematics',
        activityType: 'lesson',
        title: 'Rational Numbers & Number Lines',
        detail: 'Completed lesson & review check',
        timestamp: yesterdayDate.toISOString(),
        minutesSpent: 15,
      },
      {
        id: 'act-seed-2',
        subjectId: 'biology',
        activityType: 'lesson',
        title: 'Characteristics of Living Organisms',
        detail: 'Completed lesson & review check',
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
      subjectId: 'mathematics',
      unitId: 'math-u1-number-systems',
      lessonId: 'math-u1-l1',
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
      subjectId: 'mathematics',
      unitId: 'math-u1-number-systems',
      lessonId: 'math-u1-l1',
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

export function normalizeSubjectId(slug: string): SubjectId {
  const map: Record<string, SubjectId> = {
    'pre-algebra': 'mathematics',
    math: 'mathematics',
    mathematics: 'mathematics',
    biology: 'biology',
    science: 'science',
    'earth-science': 'science',
    english: 'english',
    bible: 'english',
    economics: 'economics',
    'social-studies': 'social-studies',
    socialstudies: 'social-studies',
    history: 'social-studies',
    civics: 'social-studies',
    geography: 'social-studies',
    music: 'music',
    art: 'art',
    spanish: 'spanish',
    french: 'french',
    'computer-science': 'computer-science',
    ict: 'computer-science',
    pe: 'biology',
  };
  const norm = (slug || '').trim().toLowerCase();
  return map[norm] ?? 'mathematics';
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
    const lastVisitedSubj = normalizeSubjectId(parsed.lastVisited?.subjectId ?? fallback.lastVisited.subjectId);
    return {
      ...fallback,
      ...parsed,
      completedLessonIds: Array.isArray(parsed.completedLessonIds) ? parsed.completedLessonIds : [],
      customLessons: Array.isArray(parsed.customLessons) ? parsed.customLessons : [],
      customFlashcards: Array.isArray(parsed.customFlashcards) ? parsed.customFlashcards : [],
      customQuestions: Array.isArray(parsed.customQuestions) ? parsed.customQuestions : [],
      recentActivity: Array.isArray(parsed.recentActivity)
        ? parsed.recentActivity.map((act) => ({
            ...act,
            subjectId: normalizeSubjectId(act.subjectId),
          }))
        : [],
      preferences: {
        ...fallback.preferences,
        ...(parsed.preferences ?? {}),
      },
      lastVisited: {
        subjectId: lastVisitedSubj,
        unitId: parsed.lastVisited?.unitId || fallback.lastVisited.unitId,
        lessonId: parsed.lastVisited?.lessonId || fallback.lastVisited.lessonId,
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
