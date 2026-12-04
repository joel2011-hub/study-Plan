import type { Lesson } from '../../types/study';
import { hydrateSubjectLessons } from './lessonBuilder';
import { FR_U123 } from './frU123';
import { FR_U456 } from './frU456';

export const FRENCH_GRADE7_LESSONS: Lesson[] = hydrateSubjectLessons('french', [
  ...FR_U123,
  ...FR_U456,
]);
