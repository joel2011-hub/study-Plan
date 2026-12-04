import type {
  CommonMistakeItem,
  Difficulty,
  GuidedPracticeItem,
  HomeworkAssignment,
  IndependentPracticeItem,
  Lesson,
  LessonDiagramSpec,
  LessonDiagramType,
  LessonMaterial,
  LessonReviewCheck,
  LessonSection,
  ProgressionStage,
  SubjectId,
  VocabularyItem,
  WorkedExample,
} from '../../types/study';
import { GRADE7_TOPICS } from './curriculumBlueprint';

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
  importantConcepts: string[];
  keyVocabulary: VocabularyItem[];
  sections: LessonSection[];
  diagram?: LessonDiagramSpec;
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
  materials?: LessonMaterial[];
}

export function defineGrade7Lesson(input: FullGrade7LessonInput): Lesson {
  return {
    ...input,
    published: true,
  };
}

export interface CompactLessonSpec {
  id: string;
  subtopicId: string;
  stage: ProgressionStage;
  diff: Difficulty;
  mins: number;
  title: string;
  overview: string;
  prereqs: string[];
  objectives: string[];
  concepts: string[];
  vocab: Array<[term: string, def: string, hint?: string]>;
  explain: [heading: string, p1: string, p2?: string, calloutTitle?: string, calloutBody?: string];
  diagram: [type: LessonDiagramType, title: string, caption: string, labels?: string[]];
  example: [title: string, problem: string, steps: string[], answer: string];
  apps: string[];
  mistake: [wrong: string, fix: string];
  guided: [prompt: string, hint: string, solution: string];
  indep: Array<[prompt: string, key: string]>;
  ctq: string[];
  hw: [title: string, instructions: string, deliverables: string[], mins: number];
  q1: [q: string, opts: [string, string, string, string], ans: number, exp: string];
  q2: [q: string, opts: [string, string, string, string], ans: number, exp: string];
  takeaway: string;
}

const SUBTOPIC_META = new Map<
  string,
  {
    subjectId: SubjectId;
    unitId: string;
    topicId: string;
    topicTitle: string;
    subtopicTitle: string;
    standards: string[];
  }
>();

for (const topic of GRADE7_TOPICS) {
  for (const sub of topic.subtopics) {
    SUBTOPIC_META.set(sub.id, {
      subjectId: topic.subjectId,
      unitId: topic.unitId,
      topicId: topic.id,
      topicTitle: topic.title,
      subtopicTitle: sub.title,
      standards: sub.standardCodes,
    });
  }
}

export function hydrateSubjectLessons(
  subjectId: SubjectId,
  specs: CompactLessonSpec[],
): Lesson[] {
  return specs.map((spec, idx) => {
    const meta = SUBTOPIC_META.get(spec.subtopicId);
    if (!meta || meta.subjectId !== subjectId) {
      throw new Error(`Invalid subtopicId "${spec.subtopicId}" for subject "${subjectId}"`);
    }

    const q1: LessonReviewCheck = {
      question: spec.q1[0],
      options: spec.q1[1],
      correctIndex: spec.q1[2],
      explanation: spec.q1[3],
    };
    const q2: LessonReviewCheck = {
      question: spec.q2[0],
      options: spec.q2[1],
      correctIndex: spec.q2[2],
      explanation: spec.q2[3],
    };

    const calloutTone: LessonSection['calloutTone'] =
      subjectId === 'science' || subjectId === 'biology'
        ? 'info'
        : subjectId === 'english'
          ? 'passage'
          : 'info';

    return defineGrade7Lesson({
      id: spec.id,
      subjectId,
      unitId: meta.unitId,
      topicId: meta.topicId,
      topicTitle: meta.topicTitle,
      subtopicId: spec.subtopicId,
      subtopicTitle: meta.subtopicTitle,
      sequenceOrder: idx + 1,
      progressionStage: spec.stage,
      standards: meta.standards,
      title: spec.title,
      summary: spec.overview,
      difficulty: spec.diff,
      estimatedMinutes: spec.mins,
      learningObjectives: spec.objectives.filter((o): o is string => Boolean(o)),
      prerequisiteKnowledge: spec.prereqs,
      importantConcepts: spec.concepts,
      keyVocabulary: spec.vocab.map(([term, definition, pronunciationHint]) =>
        pronunciationHint ? { term, definition, pronunciationHint } : { term, definition },
      ),
      sections: [
        {
          heading: spec.explain[0],
          paragraphs: [spec.explain[1], spec.explain[2]].filter((p): p is string => Boolean(p)),
          bullets: spec.concepts,
          ...(spec.explain[3] ? { calloutTitle: spec.explain[3] } : {}),
          ...(spec.explain[4] ? { calloutBody: spec.explain[4] } : {}),
          calloutTone,
        },
      ],
      diagram: {
        type: spec.diagram[0],
        title: spec.diagram[1],
        caption: spec.diagram[2],
        labels: spec.diagram[3],
      },
      workedExamples: [
        {
          title: spec.example[0],
          problem: spec.example[1],
          steps: spec.example[2],
          finalAnswer: spec.example[3],
        },
      ],
      realWorldApplications: spec.apps,
      commonMistakes: [{ mistake: spec.mistake[0], correction: spec.mistake[1] }],
      guidedPractice: [{ prompt: spec.guided[0], hint: spec.guided[1], solution: spec.guided[2] }],
      independentPractice: spec.indep.map(([prompt, answerKey]) => ({ prompt, answerKey })),
      criticalThinkingQuestions: spec.ctq,
      homework: {
        title: spec.hw[0],
        instructions: spec.hw[1],
        deliverables: spec.hw[2],
        estimatedMinutes: spec.hw[3],
      },
      reviewCheck: q1,
      assessmentItems: [q1, q2],
      lessonSummary: spec.takeaway,
    });
  });
}
