import type { Lesson } from '../../types/study';
import { hydrateSubjectLessons } from './lessonBuilder';
import { ELA_U12 } from './elaU12';
import { ELA_U34 } from './elaU34';
import { ELA_U5 } from './elaU5';
import { ELA_U67 } from './elaU67';

export const ENGLISH_GRADE7_LESSONS: Lesson[] = hydrateSubjectLessons('english', [
  ...ELA_U12,
  ...ELA_U34,
  ...ELA_U5,
  ...ELA_U67,
]);
