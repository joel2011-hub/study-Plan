/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import { AppShell } from './components/AppShell';
import { CustomLessonsView } from './components/CustomLessonsView';
import { DashboardView } from './components/DashboardView';
import { FlashcardsView } from './components/FlashcardsView';
import { LessonView } from './components/LessonView';
import { PlannerView } from './components/PlannerView';
import { PracticeTestView } from './components/PracticeTestView';
import { QuizView } from './components/QuizView';
import { SettingsView } from './components/SettingsView';
import { SubjectDetailView } from './components/SubjectDetailView';
import { SubjectsView } from './components/SubjectsView';
import { WorksheetView } from './components/WorksheetView';
import { StudentGoalsView } from './components/StudentGoalsView';
import { StudentEmailActivityView } from './components/StudentEmailActivityView';
import { StudentProgressView } from './components/StudentProgressView';
import { StudentNotificationsView } from './components/StudentNotificationsView';
import { App1 } from './components/ui/app-1';
import { AdminAuthModal, type AdminUserData } from './components/AdminAuthModal';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { SignInView } from './components/SignInView';
import {
  auth,
  clearGmailAccessToken,
  getEffectiveUserId,
  fetchUserStudyProgressFromFirestore,
  saveUserStudyProgressToFirestore,
  subscribeToUserStudyProgress,
  testFirestoreConnection,
  logStudentAuditRecord,
  subscribeToStudentAuditLogs,
  subscribeToStudentPlanners,
  togglePlannerTaskCompletion,
  subscribeToTrackedEmails,
  subscribeToEmailActivity,
  subscribeToStudentNotifications,
  markStudentNotificationRead,
  markAllStudentNotificationsRead,
  subscribeToCurriculumTopics,
  upsertCurriculumTopic,
  deleteCurriculumTopic,
  subscribeToCurriculumLessons,
  upsertCurriculumLesson,
  deleteCurriculumLesson,
  signOutAdmin,
  SUPERADMIN_EMAIL,
  type StudentAuditLog,
} from './lib/firebase';
import type {
  EmailActivityItem,
  StudentNotification,
  StudentPlanner,
  TrackedEmailAccount,
} from './utils/plannerEngine';
import { CURRICULUM_TOPICS, LESSONS } from './data/curriculum';
import { mergeCurriculumData } from './utils/curriculumVerification';
import type {
  CurriculumTopic,
  Flashcard,
  GeneratedWorksheet,
  Lesson,
  NavSection,
  PlannedSession,
  QuizQuestion,
  StudyGoalFocus,
  SubjectId,
  TestAttemptRecord,
  UserPreferences,
  UserProgressState,
} from './types/study';
import {
  createCleanResetState,
  getTodayKey,
  loadProgressState,
  recordStudyActivity,
  saveProgressState,
} from './utils/storage';

export default function App() {
  const [progress, setProgress] = useState<UserProgressState>(() => loadProgressState());
  const [activeSection, setActiveSection] = useState<NavSection>(() => {
    // If URL param specifies section, use it
    const params = new URLSearchParams(window.location.search);
    const sec = params.get('section') || params.get('view');
    if (
      sec &&
      [
        'auth-portal',
        'dashboard',
        'subjects',
        'custom-lessons',
        'flashcards',
        'quiz',
        'tests',
        'worksheets',
        'planner',
        'goals',
        'email-activity',
        'progress',
        'notifications',
        'settings',
        'admin-panel',
      ].includes(sec)
    ) {
      return sec as NavSection;
    }
    // Check if user previously entered the workspace
    if (localStorage.getItem('maries_preview_entered_workspace') === 'true') {
      return 'dashboard';
    }
    // Default to auth-portal so user sees the modern sign-in component on the preview!
    return 'auth-portal';
  });
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminUser, setAdminUser] = useState<AdminUserData | null>(null);
  const [studentEmail, setStudentEmail] = useState<string | null>(() => auth.currentUser?.email ?? null);
  const [studentAuditLogs, setStudentAuditLogs] = useState<StudentAuditLog[]>([]);
  const [assignedPlanners, setAssignedPlanners] = useState<StudentPlanner[]>([]);
  const [trackedAccounts, setTrackedAccounts] = useState<TrackedEmailAccount[]>([]);
  const [emailActivity, setEmailActivity] = useState<EmailActivityItem[]>([]);
  const [notifications, setNotifications] = useState<StudentNotification[]>([]);
  const [topicOverrides, setTopicOverrides] = useState<CurriculumTopic[]>([]);
  const [lessonOverrides, setLessonOverrides] = useState<Lesson[]>([]);
  const [showAdminAuthModal, setShowAdminAuthModal] = useState(false);
  const [showQuickSearch, setShowQuickSearch] = useState(false);

  // Sub-navigation inside Subjects, My Lessons & Study Tools
  const [selectedSubjectId, setSelectedSubjectId] = useState<SubjectId | null>(null);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);

  const [toolSubjectId, setToolSubjectId] = useState<SubjectId>('mathematics');
  const [toolUnitId, setToolUnitId] = useState<string>('all');

  // 1. Startup connection validation, initial Firestore cloud hydration, and real-time subscription
  useEffect(() => {
    testFirestoreConnection();
    let unsubscribeDoc: (() => void) | null = null;
    let unsubscribeAudit: (() => void) | null = null;
    let unsubscribePlanners: (() => void) | null = null;
    let unsubscribeEmails: (() => void) | null = null;
    let unsubscribeActivity: (() => void) | null = null;
    let unsubscribeNotifs: (() => void) | null = null;

    const unsubscribeAuth = auth.onAuthStateChanged((user) => {
      if (!user) {
        clearGmailAccessToken();
      }
      setStudentEmail(user?.email ?? null);
      const effectiveId = user?.uid || (user?.email ? user.email.trim().toLowerCase() : 'marie');
      const plannerLookupId = user?.email ? 'marie' : 'marie';

      // Hydrate state from Firestore
      fetchUserStudyProgressFromFirestore(effectiveId).then((cloudProgress) => {
        setProgress(cloudProgress);
      });

      // Detach previous listeners if user identity changed
      unsubscribeDoc?.();
      unsubscribeAudit?.();
      unsubscribePlanners?.();
      unsubscribeEmails?.();
      unsubscribeActivity?.();
      unsubscribeNotifs?.();

      // Attach live Firestore document listener
      unsubscribeDoc = subscribeToUserStudyProgress(effectiveId, (syncedProgress) => {
        setProgress(syncedProgress);
      });

      // Attach live student audit trail listener so Marie sees Educator sign-offs & feedback
      unsubscribeAudit = subscribeToStudentAuditLogs(
        (logs) => {
          setStudentAuditLogs(logs);
        },
        40,
        effectiveId,
      );

      unsubscribePlanners = subscribeToStudentPlanners(setAssignedPlanners, plannerLookupId);
      unsubscribeEmails = subscribeToTrackedEmails(setTrackedAccounts, plannerLookupId);
      unsubscribeActivity = subscribeToEmailActivity(setEmailActivity, plannerLookupId);
      unsubscribeNotifs = subscribeToStudentNotifications(setNotifications, plannerLookupId);
    });

    return () => {
      unsubscribeAuth();
      unsubscribeDoc?.();
      unsubscribeAudit?.();
      unsubscribePlanners?.();
      unsubscribeEmails?.();
      unsubscribeActivity?.();
      unsubscribeNotifs?.();
    };
  }, []);

  // Re-subscribe to curriculum topics & lessons when admin auth changes so students
  // run rules-compliant filtered queries and admins see unpublished drafts too.
  useEffect(() => {
    const unsubscribeCurrTopics = subscribeToCurriculumTopics(
      setTopicOverrides,
      isAdminAuthenticated,
    );
    const unsubscribeCurrLessons = subscribeToCurriculumLessons(
      setLessonOverrides,
      isAdminAuthenticated,
    );
    return () => {
      unsubscribeCurrTopics();
      unsubscribeCurrLessons();
    };
  }, [isAdminAuthenticated]);

  const mergedCurriculum = useMemo(
    () =>
      mergeCurriculumData(
        CURRICULUM_TOPICS,
        LESSONS,
        topicOverrides,
        lessonOverrides,
      ),
    [topicOverrides, lessonOverrides],
  );

  const publishedStudentLessons = useMemo(
    () => mergedCurriculum.lessons.filter((l) => l.published !== false),
    [mergedCurriculum.lessons],
  );

  // 2. Automatically sync user study progress to Firestore on change (with local storage fallback)
  const lastSavedProgressRef = useRef<string>('');
  useEffect(() => {
    const serialized = JSON.stringify(progress);
    if (lastSavedProgressRef.current === serialized) {
      return;
    }
    lastSavedProgressRef.current = serialized;
    const effectiveId = getEffectiveUserId();
    saveUserStudyProgressToFirestore(effectiveId, progress);
  }, [progress]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', progress.preferences.theme === 'dark');
    document.documentElement.setAttribute(
      'data-reduced-motion',
      progress.preferences.reducedMotion ? 'true' : 'false',
    );
    document.documentElement.setAttribute(
      'data-high-contrast',
      progress.preferences.highContrast ? 'true' : 'false',
    );
  }, [
    progress.preferences.theme,
    progress.preferences.reducedMotion,
    progress.preferences.highContrast,
  ]);

  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        if (activeSection === 'auth-portal' || activeSection === 'admin-panel') return;
        e.preventDefault();
        setShowQuickSearch((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [activeSection]);

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: progress.preferences.reducedMotion ? 'auto' : 'smooth',
    });
  };

  const handleToggleTheme = () => {
    setProgress((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        theme: prev.preferences.theme === 'dark' ? 'light' : 'dark',
      },
    }));
  };

  const handleNavigate = (section: NavSection) => {
    if (section === 'admin-panel' && !isAdminAuthenticated) {
      setShowAdminAuthModal(true);
      return;
    }
    if (section === 'email-activity' && !hasAuthorizedEmailTracking) {
      setActiveSection('dashboard');
      return;
    }
    setActiveSection(section);
    if (section === 'subjects') {
      setSelectedSubjectId(null);
      setSelectedLessonId(null);
    } else if (section === 'custom-lessons') {
      setSelectedLessonId(null);
    }
    scrollTop();
  };

  const handleOpenSubject = (subjectId: SubjectId) => {
    setActiveSection('subjects');
    setSelectedSubjectId(subjectId);
    setSelectedLessonId(null);
    scrollTop();
  };

  const handleOpenLesson = (lessonId: string, origin: 'subjects' | 'custom-lessons' = 'subjects') => {
    const allLessons = [...publishedStudentLessons, ...progress.customLessons];
    const lesson = allLessons.find((l) => l.id === lessonId) ?? publishedStudentLessons[0] ?? LESSONS[0];
    if (!lesson) return;
    if (origin === 'custom-lessons') {
      setActiveSection('custom-lessons');
    } else {
      setActiveSection('subjects');
      setSelectedSubjectId(lesson.subjectId);
    }
    setSelectedLessonId(lesson.id);
    setProgress((prev) => ({
      ...prev,
      lastVisited: {
        subjectId: lesson.subjectId,
        unitId: lesson.unitId,
        lessonId: lesson.id,
      },
    }));
    scrollTop();
  };

  const handleContinueStudying = () => {
    const allLessons = [...publishedStudentLessons, ...progress.customLessons];
    const exists = allLessons.some((l) => l.id === progress.lastVisited.lessonId);
    handleOpenLesson(
      exists ? progress.lastVisited.lessonId : (publishedStudentLessons[0] ?? LESSONS[0]).id,
    );
  };

  const handleOpenFlashcards = (subjectId: SubjectId, unitId = 'all') => {
    setToolSubjectId(subjectId);
    setToolUnitId(unitId);
    setActiveSection('flashcards');
    scrollTop();
  };

  const handleOpenQuiz = (subjectId: SubjectId, unitId = 'all') => {
    setToolSubjectId(subjectId);
    setToolUnitId(unitId);
    setActiveSection('quiz');
    scrollTop();
  };

  const handleOpenWorksheet = (subjectId: SubjectId, unitId = 'all') => {
    setToolSubjectId(subjectId);
    setToolUnitId(unitId);
    setActiveSection('worksheets');
    scrollTop();
  };

  const handleSaveCustomLesson = (lesson: Lesson) => {
    setProgress((prev) => {
      const exists = prev.customLessons.some((l) => l.id === lesson.id);
      const customLessons = exists
        ? prev.customLessons.map((l) => (l.id === lesson.id ? lesson : l))
        : [lesson, ...prev.customLessons];

      const withActivity = recordStudyActivity(prev, {
        subjectId: lesson.subjectId,
        activityType: 'lesson',
        title: lesson.title,
        detail: exists ? 'Updated custom lesson' : 'Created custom lesson',
        minutesSpent: 5,
      });

      return {
        ...withActivity,
        customLessons,
      };
    });

    logStudentAuditRecord({
      id: `audit-custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      studentName: progress.preferences.studentName || 'Marie',
      subjectId: lesson.subjectId,
      activityType: 'custom-lesson',
      title: `Created Custom Lesson: ${lesson.title}`,
      detail: `Student created custom unit with learning objectives and vocabulary`,
      minutesSpent: lesson.estimatedMinutes || 15,
      timestamp: new Date().toISOString(),
    });
  };

  const handleDeleteCustomLesson = (lessonId: string) => {
    setProgress((prev) => {
      const customLessons = prev.customLessons.filter((l) => l.id !== lessonId);
      const completedLessonIds = prev.completedLessonIds.filter((id) => id !== lessonId);
      const needsFallback = prev.lastVisited.lessonId === lessonId;
      return {
        ...prev,
        customLessons,
        completedLessonIds,
        lastVisited: needsFallback
          ? {
              subjectId: LESSONS[0].subjectId,
              unitId: LESSONS[0].unitId,
              lessonId: LESSONS[0].id,
            }
          : prev.lastVisited,
      };
    });
    if (selectedLessonId === lessonId) {
      setSelectedLessonId(null);
    }
  };

  const handleAddCustomStudyPack = (flashcards: Flashcard[], questions: QuizQuestion[]) => {
    setProgress((prev) => ({
      ...prev,
      customFlashcards: [...flashcards, ...prev.customFlashcards],
      customQuestions: [...questions, ...prev.customQuestions],
    }));
  };

  const handleMarkLessonComplete = (
    lesson: Lesson,
    proof?: {
      activeSeconds: number;
      tabSwitches: number;
      reviewPassed: boolean;
      studentWorkNotes?: string;
    },
  ) => {
    setProgress((prev) => {
      const alreadyDone = prev.completedLessonIds.includes(lesson.id);
      const completedLessonIds = alreadyDone
        ? prev.completedLessonIds
        : [...prev.completedLessonIds, lesson.id];

      const withActivity = recordStudyActivity(prev, {
        subjectId: lesson.subjectId,
        activityType: 'lesson',
        title: lesson.title,
        detail: alreadyDone ? 'Reviewed completed lesson' : 'Completed lesson',
        minutesSpent: lesson.estimatedMinutes,
      });

      return {
        ...withActivity,
        completedLessonIds,
        lastVisited: {
          subjectId: lesson.subjectId,
          unitId: lesson.unitId,
          lessonId: lesson.id,
        },
      };
    });

    const activeSeconds = proof?.activeSeconds ?? 0;
    const tabSwitches = proof?.tabSwitches ?? 0;
    const reviewPassed = proof?.reviewPassed ?? false;
    const hasNotes = Boolean(proof?.studentWorkNotes);
    const rushedOrSkipped = activeSeconds < 15 && !reviewPassed && !hasNotes;

    logStudentAuditRecord({
      id: `audit-lesson-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      studentName: progress.preferences.studentName || 'Marie',
      subjectId: lesson.subjectId,
      activityType: 'lesson',
      title: `Lesson: ${lesson.title}`,
      detail: reviewPassed
        ? 'Completed lesson and passed the review check question'
        : 'Completed lesson reading checkpoint',
      minutesSpent: Math.max(1, Math.round(activeSeconds / 60) || lesson.estimatedMinutes),
      timestamp: new Date().toISOString(),
      verificationStatus: rushedOrSkipped ? 'flagged' : 'verified',
      verificationBadge: rushedOrSkipped
        ? 'Quick click (<15s, check skipped)'
        : reviewPassed
          ? 'Review check passed'
          : 'Active reading logged',
      activeSeconds,
      tabSwitches,
      studentWorkNotes: proof?.studentWorkNotes,
    });
  };

  const handleMarkFlashcard = (card: Flashcard, status: 'known' | 'practice') => {
    setProgress((prev) => ({
      ...prev,
      flashcardStatus: {
        ...prev.flashcardStatus,
        [card.id]: status,
      },
    }));
  };

  const handleCompleteFlashcardSession = (
    subjectId: SubjectId,
    reviewedCount: number,
    knownCount: number,
    proof?: { activeSeconds: number; tabSwitches: number },
  ) => {
    const activeSeconds = proof?.activeSeconds ?? 0;
    const tabSwitches = proof?.tabSwitches ?? 0;
    const minutes = Math.max(1, Math.round(activeSeconds / 60) || reviewedCount * 2);
    setProgress((prev) =>
      recordStudyActivity(prev, {
        subjectId,
        activityType: 'flashcard',
        title: 'Flashcard Practice Session',
        detail: `Reviewed ${reviewedCount} cards (${knownCount} marked Know it)`,
        minutesSpent: minutes,
      }),
    );

    logStudentAuditRecord({
      id: `audit-fc-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      studentName: progress.preferences.studentName || 'Marie',
      subjectId,
      activityType: 'flashcard',
      title: `Flashcards: ${subjectId.toUpperCase()}`,
      detail: `Reviewed ${reviewedCount} flashcards (${knownCount} mastered)`,
      minutesSpent: minutes,
      timestamp: new Date().toISOString(),
      verificationStatus: activeSeconds < 8 && reviewedCount > 3 ? 'flagged' : 'verified',
      verificationBadge: `${knownCount}/${reviewedCount} cards mastered`,
      activeSeconds,
      tabSwitches,
    });
  };

  const handleFinishQuiz = (
    subjectId: SubjectId,
    unitId: string,
    scorePercent: number,
    totalQuestions: number,
    proof?: { activeSeconds: number; tabSwitches: number; studentWorkNotes?: string },
  ) => {
    const activeSeconds = proof?.activeSeconds ?? 0;
    const tabSwitches = proof?.tabSwitches ?? 0;
    const hasNotes = Boolean(proof?.studentWorkNotes);
    const minutes = Math.max(1, Math.round(activeSeconds / 60) || totalQuestions * 2);
    setProgress((prev) => {
      const prevHigh = prev.quizHighScores[unitId] ?? 0;
      const withActivity = recordStudyActivity(prev, {
        subjectId,
        activityType: 'quiz',
        title: 'Subject Quiz Completed',
        detail: `Scored ${scorePercent}% on ${totalQuestions} questions`,
        minutesSpent: minutes,
      });

      return {
        ...withActivity,
        quizHighScores: {
          ...prev.quizHighScores,
          [unitId]: Math.max(prevHigh, scorePercent),
        },
      };
    });

    const isFlagged = tabSwitches > 3 || (activeSeconds < 15 && !hasNotes);
    logStudentAuditRecord({
      id: `audit-quiz-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      studentName: progress.preferences.studentName || 'Marie',
      subjectId,
      activityType: 'quiz',
      title: `Quiz: ${subjectId.toUpperCase()}`,
      detail: `Scored ${scorePercent}% across ${totalQuestions} questions`,
      minutesSpent: minutes,
      timestamp: new Date().toISOString(),
      scorePercent,
      verificationStatus: isFlagged ? 'flagged' : 'verified',
      verificationBadge: isFlagged
        ? tabSwitches > 3
          ? 'Multiple tab switches during quiz'
          : 'Completed unusually fast'
        : `Focused assessment (${scorePercent}%)`,
      activeSeconds,
      tabSwitches,
      studentWorkNotes: proof?.studentWorkNotes,
    });
  };

  const handleSaveTestAttempt = (
    attempt: TestAttemptRecord,
    proof?: { activeSeconds: number; tabSwitches: number; studentWorkNotes?: string },
  ) => {
    const activitySubject: SubjectId =
      attempt.subjectId === 'mixed' ? 'mathematics' : attempt.subjectId;
    const pct = Math.round((attempt.correctCount / Math.max(1, attempt.questionCount)) * 100);
    const activeSeconds = proof?.activeSeconds ?? attempt.elapsedSeconds;
    const tabSwitches = proof?.tabSwitches ?? 0;
    const hasNotes = Boolean(proof?.studentWorkNotes);
    const minutes = Math.max(1, Math.round(activeSeconds / 60) || 10);

    setProgress((prev) => {
      const withActivity = recordStudyActivity(prev, {
        subjectId: activitySubject,
        activityType: 'test',
        title: 'Practice Test Submitted',
        detail: `Scored ${attempt.correctCount}/${attempt.questionCount} (${pct}%)`,
        minutesSpent: minutes,
      });

      return {
        ...withActivity,
        testHistory: [attempt, ...prev.testHistory].slice(0, 20),
      };
    });

    const isFlagged = tabSwitches > 3 || (activeSeconds < 20 && !hasNotes);
    const subjName = attempt.subjectId === 'mixed' ? 'Mixed Curriculum' : attempt.subjectId.toUpperCase();
    logStudentAuditRecord({
      id: `audit-test-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      studentName: progress.preferences.studentName || 'Marie',
      subjectId: activitySubject,
      activityType: 'test',
      title: `${subjName} Practice Test`,
      detail: `Scored ${attempt.correctCount}/${attempt.questionCount} (${pct}%) · ${attempt.timed ? 'Timed' : 'Untimed'}`,
      minutesSpent: minutes,
      timestamp: new Date().toISOString(),
      scorePercent: pct,
      verificationStatus: isFlagged ? 'flagged' : 'verified',
      verificationBadge: isFlagged
        ? tabSwitches > 3
          ? 'High tab switches during test'
          : 'Submitted very quickly'
        : `Verified test (${pct}%)`,
      activeSeconds,
      tabSwitches,
      studentWorkNotes: proof?.studentWorkNotes,
    });
  };

  const handleSaveWorksheet = (worksheet: GeneratedWorksheet) => {
    setProgress((prev) => {
      if (prev.savedWorksheets.some((w) => w.id === worksheet.id)) return prev;
      return {
        ...prev,
        savedWorksheets: [worksheet, ...prev.savedWorksheets].slice(0, 20),
      };
    });
  };

  const handleDeleteWorksheet = (worksheetId: string) => {
    setProgress((prev) => ({
      ...prev,
      savedWorksheets: prev.savedWorksheets.filter((w) => w.id !== worksheetId),
    }));
  };

  const handlePrintWorksheet = (worksheet: GeneratedWorksheet) => {
    logStudentAuditRecord({
      id: `audit-ws-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      studentName: progress.preferences.studentName || 'Marie',
      subjectId: worksheet.subjectId,
      activityType: 'worksheet',
      title: `Printed Worksheet: ${worksheet.title}`,
      detail: `${worksheet.questions.length} ${worksheet.difficulty} questions prepared for print`,
      minutesSpent: 5,
      timestamp: new Date().toISOString(),
      verificationStatus: 'verified',
      verificationBadge: 'Printable worksheet opened',
    });
  };

  const handleUpdateGoal = (
    studyGoalFocus: StudyGoalFocus,
    dailyGoalMinutes: number,
    weeklyGoalSessions: number,
  ) => {
    setProgress((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        studyGoalFocus,
        dailyGoalMinutes,
        weeklyGoalSessions,
      },
    }));
  };

  const handleAddSession = (session: PlannedSession) => {
    setProgress((prev) => ({
      ...prev,
      plannedSessions: [session, ...prev.plannedSessions],
    }));
  };

  const handleToggleSessionComplete = (sessionId: string) => {
    setProgress((prev) => ({
      ...prev,
      plannedSessions: prev.plannedSessions.map((s) =>
        s.id === sessionId ? { ...s, completed: !s.completed } : s,
      ),
    }));
  };

  const handleDeleteSession = (sessionId: string) => {
    setProgress((prev) => ({
      ...prev,
      plannedSessions: prev.plannedSessions.filter((s) => s.id !== sessionId),
    }));
  };

  const handleUpdatePreferences = (preferences: UserPreferences) => {
    setProgress((prev) => ({
      ...prev,
      preferences,
    }));
  };

  const handleResetProgress = () => {
    const clean = createCleanResetState();
    setProgress(clean);
    saveProgressState(clean);
    setSelectedLessonId(null);
    setSelectedSubjectId(null);
  };

  const todayKey = getTodayKey();
  const dailyMinutesToday = progress.weeklyMinutesByDay[todayKey] ?? 0;

  const activeAssignedPlanner =
    assignedPlanners.find((p) => p.status === 'active') || assignedPlanners[0] || null;
  const hasAuthorizedEmailTracking = trackedAccounts.some(
    (acct) => acct.trackingEnabled && acct.authorized,
  );
  const unreadNotificationsCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    if (activeSection === 'email-activity' && !hasAuthorizedEmailTracking) {
      setActiveSection('dashboard');
    }
  }, [activeSection, hasAuthorizedEmailTracking]);

  const handleToggleAssignedTask = async (taskId: string) => {
    if (!activeAssignedPlanner) return;
    const task = activeAssignedPlanner.tasks.find((t) => t.id === taskId);
    const updated = await togglePlannerTaskCompletion(activeAssignedPlanner, taskId);
    setAssignedPlanners((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));

    if (task && !task.completed) {
      setProgress((prev) =>
        recordStudyActivity(prev, {
          subjectId: task.subjectId as SubjectId,
          activityType: 'lesson',
          title: `Planner Task: ${task.title}`,
          detail: task.learningObjective,
          minutesSpent: task.durationMinutes,
        }),
      );
      logStudentAuditRecord({
        id: `audit-ptask-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        studentName: progress.preferences.studentName || 'Marie',
        subjectId: task.subjectId,
        activityType: 'lesson',
        title: `Completed Planner Task: ${task.title}`,
        detail: task.learningObjective,
        minutesSpent: task.durationMinutes,
        timestamp: new Date().toISOString(),
        verificationStatus: 'verified',
        verificationBadge: 'Assigned planner task completed',
      });
    }
  };

  const activeLesson = selectedLessonId
    ? [...publishedStudentLessons, ...progress.customLessons].find((l) => l.id === selectedLessonId) ?? null
    : null;

  if (activeSection === 'auth-portal') {
    return (
      <SignInView
        initialRole="student"
        studentName={progress.preferences.studentName || 'Marie'}
        onSuccess={(result) => {
          if (result.isAdmin) {
            setAdminUser({
              email: result.email,
              displayName:
                result.displayName ||
                (result.email.toLowerCase() === SUPERADMIN_EMAIL.toLowerCase()
                  ? 'Joel (Superadmin)'
                  : result.email.split('@')[0]),
              photoURL: result.photoURL,
              isSuperadmin: result.email.toLowerCase() === SUPERADMIN_EMAIL.toLowerCase(),
            });
            setIsAdminAuthenticated(true);
            setActiveSection('admin-panel');
            scrollTop();
          } else {
            const cleanName = result.displayName?.trim() || 'Marie';
            setProgress((prev) => ({
              ...prev,
              preferences: {
                ...prev.preferences,
                studentName: cleanName,
              },
            }));
            localStorage.setItem('maries_preview_entered_workspace', 'true');
            handleNavigate('dashboard');
          }
        }}
      />
    );
  }

  if (activeSection === 'admin-panel' && isAdminAuthenticated) {
    return (
      <>
        <App1
          progress={progress}
          adminUser={adminUser}
          curriculumTopics={mergedCurriculum.topics}
          curriculumLessons={mergedCurriculum.lessons}
          persistedCurriculumTopics={topicOverrides}
          persistedCurriculumLessons={lessonOverrides}
          onSaveCurriculumTopic={upsertCurriculumTopic}
          onDeleteCurriculumTopic={deleteCurriculumTopic}
          onSaveCurriculumLesson={upsertCurriculumLesson}
          onDeleteCurriculumLesson={deleteCurriculumLesson}
          onSaveWorksheet={handleSaveWorksheet}
          onDeleteWorksheet={handleDeleteWorksheet}
          onReturnToStudent={() => {
            handleNavigate('dashboard');
          }}
          onSignOutAdmin={async () => {
            await signOutAdmin();
            setIsAdminAuthenticated(false);
            setAdminUser(null);
            handleNavigate('auth-portal');
          }}
        />
        <AdminAuthModal
          isOpen={showAdminAuthModal}
          onClose={() => setShowAdminAuthModal(false)}
          onAuthenticate={(authData) => {
            setAdminUser(authData);
            setIsAdminAuthenticated(true);
            setShowAdminAuthModal(false);
          }}
        />
      </>
    );
  }

  return (
    <>
      <AppShell
        activeSection={activeSection}
        onNavigate={handleNavigate}
        streakDays={progress.streakDays}
        dailyMinutesToday={dailyMinutesToday}
        dailyGoalMinutes={
          activeAssignedPlanner?.totalDailyMinutes ?? progress.preferences.dailyGoalMinutes
        }
        theme={progress.preferences.theme}
        onToggleTheme={handleToggleTheme}
        onOpenAdminAuth={() => setShowAdminAuthModal(true)}
        onOpenQuickSearch={() => setShowQuickSearch(true)}
        studentName={progress.preferences.studentName || 'Marie'}
        studentEmail={studentEmail}
        hasAuthorizedEmailTracking={hasAuthorizedEmailTracking}
        unreadNotificationsCount={unreadNotificationsCount}
        onOpenStudentSignIn={() => handleNavigate('auth-portal')}
      >
      {activeSection === 'dashboard' && (
        <DashboardView
          progress={progress}
          overrideLessons={publishedStudentLessons}
          auditLogs={studentAuditLogs}
          onContinueStudying={handleContinueStudying}
          onOpenSubject={handleOpenSubject}
          onOpenLesson={(id) => handleOpenLesson(id, 'subjects')}
          onOpenFlashcards={handleOpenFlashcards}
          onOpenQuiz={handleOpenQuiz}
          onNavigate={handleNavigate}
        />
      )}

      {activeSection === 'subjects' && activeLesson && (
        <LessonView
          lesson={activeLesson}
          progress={progress}
          overrideLessons={publishedStudentLessons}
          onBackToSubject={() => setSelectedLessonId(null)}
          onMarkComplete={handleMarkLessonComplete}
          onOpenLesson={(id) => handleOpenLesson(id, 'subjects')}
          onOpenQuiz={handleOpenQuiz}
          onAddCustomStudyPack={handleAddCustomStudyPack}
        />
      )}

      {activeSection === 'subjects' && !activeLesson && selectedSubjectId && (
        <SubjectDetailView
          subjectId={selectedSubjectId}
          progress={progress}
          overrideLessons={publishedStudentLessons}
          overrideTopics={mergedCurriculum.topics}
          onBack={() => setSelectedSubjectId(null)}
          onOpenLesson={(id) => handleOpenLesson(id, 'subjects')}
          onOpenFlashcards={handleOpenFlashcards}
          onOpenQuiz={handleOpenQuiz}
          onOpenWorksheet={handleOpenWorksheet}
          onOpenCustomLessons={() => handleNavigate('custom-lessons')}
        />
      )}

      {activeSection === 'subjects' && !activeLesson && !selectedSubjectId && (
        <SubjectsView
          progress={progress}
          overrideLessons={publishedStudentLessons}
          onOpenSubject={handleOpenSubject}
          onOpenLesson={(id) => handleOpenLesson(id, 'subjects')}
          onOpenFlashcards={handleOpenFlashcards}
          onOpenQuiz={handleOpenQuiz}
          onOpenWorksheet={handleOpenWorksheet}
          onOpenCustomLessons={() => handleNavigate('custom-lessons')}
        />
      )}

      {activeSection === 'custom-lessons' && activeLesson && (
        <LessonView
          lesson={activeLesson}
          progress={progress}
          overrideLessons={publishedStudentLessons}
          onBackToSubject={() => setSelectedLessonId(null)}
          onMarkComplete={handleMarkLessonComplete}
          onOpenLesson={(id) => handleOpenLesson(id, 'custom-lessons')}
          onOpenQuiz={handleOpenQuiz}
          onAddCustomStudyPack={handleAddCustomStudyPack}
        />
      )}

      {activeSection === 'custom-lessons' && !activeLesson && (
        <CustomLessonsView
          progress={progress}
          onSaveCustomLesson={handleSaveCustomLesson}
          onDeleteCustomLesson={handleDeleteCustomLesson}
          onOpenLesson={(id) => handleOpenLesson(id, 'custom-lessons')}
          onAddCustomStudyPack={handleAddCustomStudyPack}
          onOpenFlashcards={(subjId) => handleOpenFlashcards(subjId)}
          onOpenQuiz={(subjId) => handleOpenQuiz(subjId)}
        />
      )}

      {activeSection === 'flashcards' && (
        <FlashcardsView
          initialSubjectId={toolSubjectId}
          initialUnitId={toolUnitId}
          progress={progress}
          onMarkCard={handleMarkFlashcard}
          onCompleteSession={handleCompleteFlashcardSession}
        />
      )}

      {activeSection === 'quiz' && (
        <QuizView
          initialSubjectId={toolSubjectId}
          initialUnitId={toolUnitId}
          extraQuestions={progress.customQuestions}
          onFinishQuiz={handleFinishQuiz}
        />
      )}

      {activeSection === 'tests' && (
        <PracticeTestView progress={progress} onSaveTestAttempt={handleSaveTestAttempt} />
      )}

      {activeSection === 'worksheets' && (
        <WorksheetView
          initialSubjectId={toolSubjectId}
          initialUnitId={toolUnitId}
          progress={progress}
          onSaveWorksheet={handleSaveWorksheet}
          onDeleteWorksheet={handleDeleteWorksheet}
          onPrintWorksheet={handlePrintWorksheet}
        />
      )}

      {activeSection === 'planner' && (
        <PlannerView
          progress={progress}
          assignedPlanner={activeAssignedPlanner}
          todayStudyMinutes={dailyMinutesToday}
          unreadNotificationsCount={unreadNotificationsCount}
          onToggleAssignedTask={handleToggleAssignedTask}
          onOpenNotifications={() => handleNavigate('notifications')}
          onUpdateGoal={handleUpdateGoal}
          onAddSession={handleAddSession}
          onToggleSessionComplete={handleToggleSessionComplete}
          onDeleteSession={handleDeleteSession}
        />
      )}

      {activeSection === 'goals' && (
        <StudentGoalsView
          progress={progress}
          assignedPlanner={activeAssignedPlanner}
          todayStudyMinutes={dailyMinutesToday}
          onOpenPlanner={() => handleNavigate('planner')}
        />
      )}

      {activeSection === 'email-activity' && hasAuthorizedEmailTracking && (
        <StudentEmailActivityView
          trackedAccounts={trackedAccounts}
          emailActivity={emailActivity}
        />
      )}

      {activeSection === 'progress' && (
        <StudentProgressView
          progress={progress}
          overrideLessons={publishedStudentLessons}
          assignedPlanner={activeAssignedPlanner}
          todayStudyMinutes={dailyMinutesToday}
          auditLogs={studentAuditLogs}
        />
      )}

      {activeSection === 'notifications' && (
        <StudentNotificationsView
          notifications={notifications}
          trackedAccounts={trackedAccounts}
          onMarkRead={(id) => markStudentNotificationRead(id, true)}
          onMarkAllRead={() => markAllStudentNotificationsRead('marie')}
          onNavigate={handleNavigate}
        />
      )}

      {activeSection === 'settings' && (
        <SettingsView
          progress={progress}
          onUpdatePreferences={handleUpdatePreferences}
          onResetProgress={handleResetProgress}
        />
      )}
      </AppShell>
      <AdminAuthModal
        isOpen={showAdminAuthModal}
        onClose={() => setShowAdminAuthModal(false)}
        onAuthenticate={(authData) => {
          setAdminUser(authData);
          setIsAdminAuthenticated(true);
          setShowAdminAuthModal(false);
          setActiveSection('admin-panel');
        }}
      />
      <GlobalSearchModal
        isOpen={showQuickSearch}
        onClose={() => setShowQuickSearch(false)}
        overrideLessons={publishedStudentLessons}
        customLessons={progress.customLessons}
        onSelectSubject={handleOpenSubject}
        onSelectLesson={(id) => handleOpenLesson(id, 'subjects')}
        onSelectFlashcards={handleOpenFlashcards}
        onSelectQuiz={handleOpenQuiz}
      />
    </>
  );
}
