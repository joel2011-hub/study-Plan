import type { Lesson } from '../../types/study';
import { hydrateSubjectLessons } from './lessonBuilder';
import { SPA_U123 } from './spaU123';
import { SPA_U456 } from './spaU456';

export const SPANISH_GRADE7_LESSONS: Lesson[] = hydrateSubjectLessons('spanish', [
  ...SPA_U123,
  ...SPA_U456,
]);
