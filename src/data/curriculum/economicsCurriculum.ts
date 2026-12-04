import type { Lesson } from '../../types/study';
import { hydrateSubjectLessons } from './lessonBuilder';
import { ECO_U123 } from './ecoU123';
import { ECO_U456 } from './ecoU456';

export const ECONOMICS_GRADE7_LESSONS: Lesson[] = hydrateSubjectLessons('economics', [
  ...ECO_U123,
  ...ECO_U456,
]);
