import type { CurriculumStandard, CurriculumTopic, Lesson, Subject } from '../types/study';
import {
  GRADE7_STANDARDS,
  GRADE7_SUBJECTS,
  GRADE7_TOPICS,
} from './curriculum/curriculumBlueprint';
import { MATHEMATICS_GRADE7_LESSONS } from './curriculum/mathematicsCurriculum';
import { BIOLOGY_GRADE7_LESSONS } from './curriculum/biologyCurriculum';
import { SCIENCE_GRADE7_LESSONS } from './curriculum/scienceCurriculum';
import { ENGLISH_GRADE7_LESSONS } from './curriculum/englishCurriculum';
import { ECONOMICS_GRADE7_LESSONS } from './curriculum/economicsCurriculum';
import { SPANISH_GRADE7_LESSONS } from './curriculum/spanishCurriculum';
import { FRENCH_GRADE7_LESSONS } from './curriculum/frenchCurriculum';
import { COMPUTER_SCIENCE_GRADE7_LESSONS } from './curriculum/computerScienceCurriculum';

export const SUBJECTS: Subject[] = GRADE7_SUBJECTS;

export const CURRICULUM_TOPICS: CurriculumTopic[] = GRADE7_TOPICS;

export { GRADE7_STANDARDS };

export const LESSONS: Lesson[] = [
  ...MATHEMATICS_GRADE7_LESSONS,
  ...BIOLOGY_GRADE7_LESSONS,
  ...SCIENCE_GRADE7_LESSONS,
  ...ENGLISH_GRADE7_LESSONS,
  ...ECONOMICS_GRADE7_LESSONS,
  ...SPANISH_GRADE7_LESSONS,
  ...FRENCH_GRADE7_LESSONS,
  ...COMPUTER_SCIENCE_GRADE7_LESSONS,
];
