import type { Lesson } from '../../types/study';
import { hydrateSubjectLessons } from './lessonBuilder';
import { SCI_U1 } from './sciU1';
import { SCI_U2 } from './sciU2';
import { SCI_U3 } from './sciU3';
import { SCI_U4 } from './sciU4';
import { SCI_U56 } from './sciU56';

export const SCIENCE_GRADE7_LESSONS: Lesson[] = hydrateSubjectLessons('science', [
  ...SCI_U1,
  ...SCI_U2,
  ...SCI_U3,
  ...SCI_U4,
  ...SCI_U56,
]);
