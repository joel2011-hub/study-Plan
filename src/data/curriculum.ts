import type { CurriculumStandard, CurriculumTopic, Lesson, Subject } from '../types/study';
import {
  GRADE7_STANDARDS,
  GRADE7_SUBJECTS,
  GRADE7_TOPICS,
} from './curriculum/curriculumBlueprint';
import { ART_GRADE7_LESSONS } from './curriculum/artLessons';
import { BIBLE_GRADE7_LESSONS } from './curriculum/bibleLessons';
import { EARTH_SCIENCE_GRADE7_LESSONS } from './curriculum/earthScienceLessons';
import { ENGLISH_GRADE7_LESSONS } from './curriculum/englishLessons';
import { FRENCH_GRADE7_LESSONS } from './curriculum/frenchLessons';
import { ICT_GRADE7_LESSONS } from './curriculum/ictLessons';
import { MUSIC_GRADE7_LESSONS } from './curriculum/musicLessons';
import { PE_GRADE7_LESSONS } from './curriculum/peLessons';
import { PRE_ALGEBRA_GRADE7_LESSONS } from './curriculum/preAlgebraLessons';

export const SUBJECTS: Subject[] = GRADE7_SUBJECTS;

export const CURRICULUM_TOPICS: CurriculumTopic[] = GRADE7_TOPICS;

export { GRADE7_STANDARDS };

export const LESSONS: Lesson[] = [
  ...ART_GRADE7_LESSONS,
  ...PRE_ALGEBRA_GRADE7_LESSONS,
  ...ICT_GRADE7_LESSONS,
  ...EARTH_SCIENCE_GRADE7_LESSONS,
  ...ENGLISH_GRADE7_LESSONS,
  ...MUSIC_GRADE7_LESSONS,
  ...FRENCH_GRADE7_LESSONS,
  ...BIBLE_GRADE7_LESSONS,
  ...PE_GRADE7_LESSONS,
];
