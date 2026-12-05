export type SubjectId =
  | 'mathematics'
  | 'biology'
  | 'science'
  | 'english'
  | 'economics'
  | 'social-studies'
  | 'music'
  | 'art'
  | 'spanish'
  | 'french'
  | 'computer-science';

export type Difficulty = 'foundational' | 'grade-level' | 'challenge' | 'standard' | 'challenging';

export type ActivityType = 'lesson' | 'flashcard' | 'quiz' | 'worksheet';

export type ThemeMode = 'light' | 'dark';

export type NavSection =
  | 'dashboard'
  | 'subjects'
  | 'custom-lessons'
  | 'flashcards'
  | 'quiz'
  | 'tests'
  | 'worksheets'
  | 'planner'
  | 'goals'
  | 'email-activity'
  | 'progress'
  | 'notifications'
  | 'settings'
  | 'admin-panel'
  | 'auth-portal';

export interface VocabularyItem {
  term: string;
  definition: string;
  pronunciationHint?: string;
}

export interface WorkedExample {
  title: string;
  problem: string;
  steps: string[];
  finalAnswer: string;
}

export interface LessonReviewCheck {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  calloutTitle?: string;
  calloutBody?: string;
  calloutTone?: 'info' | 'safety' | 'creative' | 'passage';
}

export type ProgressionStage = 'beginner' | 'intermediate' | 'advanced' | 'revision';

export interface CommonMistakeItem {
  mistake: string;
  correction: string;
}

export interface GuidedPracticeItem {
  prompt: string;
  hint: string;
  solution: string;
}

export interface IndependentPracticeItem {
  prompt: string;
  answerKey: string;
}

export interface HomeworkAssignment {
  title: string;
  instructions: string;
  deliverables: string[];
  estimatedMinutes: number;
}

export type LessonDiagramType =
  | 'number-line'
  | 'ratio-bar'
  | 'coordinate-grid'
  | 'angle-geometry'
  | 'cell-structure'
  | 'food-web'
  | 'atom-model'
  | 'force-motion'
  | 'earth-layers'
  | 'plot-arc'
  | 'supply-demand'
  | 'conjugation-chart'
  | 'algorithm-flow';

export interface LessonDiagramSpec {
  type: LessonDiagramType;
  title: string;
  caption: string;
  labels?: string[];
}

export interface LessonMaterial {
  id: string;
  title: string;
  kind: 'notes' | 'link' | 'file';
  contentOrUrl: string;
  uploadedAt?: string;
}

export interface CurriculumSubtopic {
  id: string;
  title: string;
  order: number;
  standardCodes: string[];
}

export interface CurriculumTopic {
  id: string;
  subjectId: SubjectId;
  unitId: string;
  title: string;
  description: string;
  order: number;
  subtopics: CurriculumSubtopic[];
}

export interface CurriculumStandard {
  code: string;
  subjectId: SubjectId;
  unitId: string;
  framework: string;
  description: string;
}

export interface Lesson {
  id: string;
  subjectId: SubjectId;
  unitId: string;
  topicId?: string;
  topicTitle?: string;
  subtopicId?: string;
  subtopicTitle?: string;
  sequenceOrder?: number;
  progressionStage?: ProgressionStage;
  standards?: string[];
  published?: boolean;
  title: string;
  summary: string;
  difficulty: Difficulty;
  estimatedMinutes: number;
  learningObjectives: string[];
  prerequisiteKnowledge?: string[];
  importantConcepts?: string[];
  keyVocabulary: VocabularyItem[];
  sections: LessonSection[];
  diagram?: LessonDiagramSpec;
  workedExamples?: WorkedExample[];
  realWorldApplications?: string[];
  commonMistakes?: CommonMistakeItem[];
  guidedPractice?: GuidedPracticeItem[];
  independentPractice?: IndependentPracticeItem[];
  criticalThinkingQuestions?: string[];
  homework?: HomeworkAssignment;
  reviewCheck: LessonReviewCheck;
  assessmentItems?: LessonReviewCheck[];
  lessonSummary?: string;
  materials?: LessonMaterial[];
  isCustom?: boolean;
  customSubjectLabel?: string;
  createdAt?: string;
  updatedAt?: string;
  aiGenerated?: boolean;
}

export interface Unit {
  id: string;
  subjectId: SubjectId;
  title: string;
  subtitle?: string;
  description: string;
  order: number;
}

export interface Subject {
  id: SubjectId;
  name: string;
  shortName: string;
  tagline: string;
  accentHex: string;
  softBgClass: string;
  accentTextClass: string;
  borderTintClass: string;
  units: Unit[];
}

export interface Flashcard {
  id: string;
  subjectId: SubjectId;
  unitId: string;
  front: string;
  back: string;
  hint?: string;
  difficulty: Difficulty;
  isCustom?: boolean;
}

export type QuestionType = 'multiple-choice' | 'true-false' | 'matching' | 'short-answer';

export interface MatchingPair {
  left: string;
  right: string;
}

export interface QuizQuestion {
  id: string;
  subjectId: SubjectId;
  unitId: string;
  topicLabel: string;
  difficulty: Difficulty;
  type: QuestionType;
  prompt: string;
  options?: string[];
  correctIndex?: number;
  correctBoolean?: boolean;
  pairs?: MatchingPair[];
  acceptedAnswers?: string[];
  sampleAnswer?: string;
  explanation: string;
  isCustom?: boolean;
}

export interface TestResultTopicBreakdown {
  topicLabel: string;
  correct: number;
  total: number;
}

export interface TestAttemptRecord {
  id: string;
  createdAt: string;
  subjectId: SubjectId | 'mixed';
  unitId: string | 'all';
  difficulty: Difficulty | 'mixed';
  questionCount: number;
  correctCount: number;
  timed: boolean;
  elapsedSeconds: number;
  topicBreakdown: TestResultTopicBreakdown[];
}

export interface WorksheetQuestionItem {
  number: number;
  type: QuestionType;
  topicLabel: string;
  prompt: string;
  options?: string[];
  pairs?: MatchingPair[];
  writingLines: number;
  answerText: string;
  explanation: string;
}

export interface GeneratedWorksheet {
  id: string;
  title: string;
  subjectId: SubjectId;
  subjectName: string;
  unitId: string | 'all';
  unitTitle: string;
  difficulty: Difficulty | 'mixed';
  createdAt: string;
  studentNameLine: string;
  instructions: string;
  sourceNote: string;
  questions: WorksheetQuestionItem[];
}

export type StudyGoalFocus = 'steady-daily' | 'balanced-review' | 'exam-prep';

export interface PlannedSession {
  id: string;
  subjectId: SubjectId;
  unitId?: string;
  title: string;
  activityType: ActivityType;
  scheduledDate: string;
  durationMinutes: number;
  completed: boolean;
  note?: string;
}

export interface RecentActivityItem {
  id: string;
  subjectId: SubjectId;
  activityType: ActivityType | 'test';
  title: string;
  detail: string;
  timestamp: string;
  minutesSpent: number;
}

export interface UserPreferences {
  studentName: string;
  dailyGoalMinutes: number;
  weeklyGoalSessions: number;
  studyGoalFocus: StudyGoalFocus;
  reducedMotion: boolean;
  highContrast: boolean;
  theme: ThemeMode;
}

export interface UserProgressState {
  completedLessonIds: string[];
  customLessons: Lesson[];
  customFlashcards: Flashcard[];
  customQuestions: QuizQuestion[];
  flashcardStatus: Record<string, 'known' | 'practice'>;
  quizHighScores: Record<string, number>;
  testHistory: TestAttemptRecord[];
  savedWorksheets: GeneratedWorksheet[];
  plannedSessions: PlannedSession[];
  recentActivity: RecentActivityItem[];
  streakDays: number;
  lastStudyDate: string | null;
  weeklyMinutesByDay: Record<string, number>;
  lastVisited: {
    subjectId: SubjectId;
    unitId: string;
    lessonId: string;
  };
  preferences: UserPreferences;
}
