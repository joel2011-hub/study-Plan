import { hydrateSubjectLessons } from './lessonBuilder';
import { MATH_U1_U2 } from './mathU12';
import { MATH_U3_U4 } from './mathU34';
import { MATH_U5 } from './mathU5';
import { MATH_U6_U7 } from './mathU67';
import type { Lesson } from '../../types/study';

export const MATHEMATICS_GRADE7_LESSONS: Lesson[] = hydrateSubjectLessons('mathematics', [
  ...MATH_U1_U2,
  ...MATH_U3_U4,
  ...MATH_U5,
  ...MATH_U6_U7,
]);
