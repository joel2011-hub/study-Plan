import { hydrateSubjectLessons } from './lessonBuilder';
import { BIO_U1_U2 } from './bioU12';
import { BIO_U3_U4_U5 } from './bioU345';
import { BIO_U6_U7 } from './bioU67';
import type { Lesson } from '../../types/study';

export const BIOLOGY_GRADE7_LESSONS: Lesson[] = hydrateSubjectLessons('biology', [
  ...BIO_U1_U2,
  ...BIO_U3_U4_U5,
  ...BIO_U6_U7,
]);
