import type { Lesson } from '../../types/study';
import { hydrateSubjectLessons } from './lessonBuilder';
import { MUS_U1 } from './musU1';
import { MUS_U2 } from './musU2';
import { MUS_U3 } from './musU3';
import { MUS_U4 } from './musU4';
import { MUS_U5 } from './musU5';
import { MUS_U6 } from './musU6';

export const MUSIC_GRADE7_LESSONS: Lesson[] = hydrateSubjectLessons('music', [
  ...MUS_U1,
  ...MUS_U2,
  ...MUS_U3,
  ...MUS_U4,
  ...MUS_U5,
  ...MUS_U6,
]);
