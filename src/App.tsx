/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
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
import { App1 } from './components/ui/app-1';
import { AdminAuthModal, type AdminUserData } from './components/AdminAuthModal';
import { logStudentAuditRecord, signOutAdmin } from './lib/firebase';
import { LESSONS } from './data/curriculum';
import type {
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
  const [activeSection, setActiveSection] = useState<NavSection>('dashboard');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminUser, setAdminUser] = useState<AdminUserData | null>(null);
  const [showAdminAuthModal, setShowAdminAuthModal] = useState(false);

  // Sub-navigation inside Subjects, My Lessons & Study Tools
  const [selectedSubjectId, setSelectedSubjectId] = useState<SubjectId | null>(null);
  const [selectedLessonId, setSelectedLessonId] = useState<string | null>(null);

  const [toolSubjectId, setToolSubjectId] = useState<SubjectId>('pre-algebra');
  const [toolUnitId, setToolUnitId] = useState<string>('all');

  useEffect(() => {
    saveProgressState(progress);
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
    const allLessons = [...LESSONS, ...progress.customLessons];
    const lesson = allLessons.find((l) => l.id === lessonId) ?? LESSONS[0];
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
    const allLessons = [...LESSONS, ...progress.customLessons];
    const exists = allLessons.some((l) => l.id === progress.lastVisited.lessonId);
    handleOpenLesson(exists ? progress.lastVisited.lessonId : LESSONS[0].id);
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

  const handleMarkLessonComplete = (lesson: Lesson) => {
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

    logStudentAuditRecord({
      id: `audit-lesson-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      studentName: progress.preferences.studentName || 'Marie',
      subjectId: lesson.subjectId,
      activityType: 'lesson',
      title: `Lesson: ${lesson.title}`,
      detail: `Completed full lesson explanation and review checkpoint`,
      minutesSpent: lesson.estimatedMinutes,
      timestamp: new Date().toISOString(),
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
  ) => {
    const minutes = Math.max(5, reviewedCount * 2);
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
    });
  };

  const handleFinishQuiz = (
    subjectId: SubjectId,
    unitId: string,
    scorePercent: number,
    totalQuestions: number,
  ) => {
    const minutes = Math.max(6, totalQuestions * 2);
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

    logStudentAuditRecord({
      id: `audit-quiz-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      studentName: progress.preferences.studentName || 'Marie',
      subjectId,
      activityType: 'quiz',
      title: `Quiz: ${subjectId.toUpperCase()}`,
      detail: `Scored ${scorePercent}% across ${totalQuestions} questions`,
      minutesSpent: minutes,
      timestamp: new Date().toISOString(),
    });
  };

  const handleSaveTestAttempt = (attempt: TestAttemptRecord) => {
    const activitySubject: SubjectId =
      attempt.subjectId === 'mixed' ? 'pre-algebra' : attempt.subjectId;
    const pct = Math.round((attempt.correctCount / Math.max(1, attempt.questionCount)) * 100);
    const minutes = Math.max(8, Math.round(attempt.elapsedSeconds / 60) || 10);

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

    const subjName = attempt.subjectId === 'mixed' ? 'Mixed Curriculum' : attempt.subjectId.toUpperCase();
    logStudentAuditRecord({
      id: `audit-test-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      studentName: progress.preferences.studentName || 'Marie',
      subjectId: activitySubject,
      activityType: 'test',
      title: `${subjName} Practice Test`,
      detail: `Scored ${attempt.correctCount}/${attempt.questionCount} (${pct}%) • ${attempt.timed ? 'Timed' : 'Untimed'}`,
      minutesSpent: minutes,
      timestamp: new Date().toISOString(),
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

  const activeLesson = selectedLessonId
    ? [...LESSONS, ...progress.customLessons].find((l) => l.id === selectedLessonId) ?? null
    : null;

  if (activeSection === 'admin-panel' && isAdminAuthenticated) {
    return (
      <>
        <App1
          progress={progress}
          adminUser={adminUser}
          onReturnToStudent={() => {
            handleNavigate('dashboard');
          }}
          onSignOutAdmin={async () => {
            await signOutAdmin();
            setIsAdminAuthenticated(false);
            setAdminUser(null);
            handleNavigate('dashboard');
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
        dailyGoalMinutes={progress.preferences.dailyGoalMinutes}
        theme={progress.preferences.theme}
        onToggleTheme={handleToggleTheme}
        onOpenAdminAuth={() => setShowAdminAuthModal(true)}
      >
      {activeSection === 'dashboard' && (
        <DashboardView
          progress={progress}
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
        />
      )}

      {activeSection === 'planner' && (
        <PlannerView
          progress={progress}
          onUpdateGoal={handleUpdateGoal}
          onAddSession={handleAddSession}
          onToggleSessionComplete={handleToggleSessionComplete}
          onDeleteSession={handleDeleteSession}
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
    </>
  );
}
