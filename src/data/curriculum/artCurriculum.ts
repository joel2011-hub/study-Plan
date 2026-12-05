import type { Lesson } from '../../types/study';
import { hydrateSubjectLessons } from './lessonBuilder';
import { ART_U1 } from './artU1';
import { ART_U2 } from './artU2';
import { ART_U3 } from './artU3';
import { ART_U4 } from './artU4';
import { ART_U5 } from './artU5';
import { ART_U6 } from './artU6';

export const ART_GRADE7_LESSONS: Lesson[] = hydrateSubjectLessons('art', [
  ...ART_U1,
  ...ART_U2,
  ...ART_U3,
  ...ART_U4,
  ...ART_U5,
  ...ART_U6,
]);
