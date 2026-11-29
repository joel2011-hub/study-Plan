import type {
  CommonMistakeItem,
  Difficulty,
  GuidedPracticeItem,
  HomeworkAssignment,
  IndependentPracticeItem,
  Lesson,
  LessonReviewCheck,
  LessonSection,
  ProgressionStage,
  SubjectId,
  VocabularyItem,
  WorkedExample,
} from '../../types/study';

export interface FullGrade7LessonInput {
  id: string;
  subjectId: SubjectId;
  unitId: string;
  topicId: string;
  topicTitle: string;
  subtopicId: string;
  subtopicTitle: string;
  sequenceOrder: number;
  progressionStage: ProgressionStage;
  standards: string[];
  title: string;
  summary: string;
  difficulty: Difficulty;
  estimatedMinutes: number;
  learningObjectives: string[];
  prerequisiteKnowledge: string[];
  keyVocabulary: VocabularyItem[];
  sections: LessonSection[];
  workedExamples?: WorkedExample[];
  realWorldApplications: string[];
  commonMistakes: CommonMistakeItem[];
  guidedPractice: GuidedPracticeItem[];
  independentPractice: IndependentPracticeItem[];
  criticalThinkingQuestions: string[];
  homework: HomeworkAssignment;
  reviewCheck: LessonReviewCheck;
  assessmentItems: LessonReviewCheck[];
  lessonSummary: string;
}

export function defineGrade7Lesson(input: FullGrade7LessonInput): Lesson {
  return {
    ...input,
    published: true,
  };
}
