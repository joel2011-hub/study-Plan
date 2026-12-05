import type { Lesson } from '../../types/study';
import { hydrateSubjectLessons } from './lessonBuilder';
import { SS_U1 } from './ssU1';
import { SS_U2 } from './ssU2';
import { SS_U3 } from './ssU3';
import { SS_U4 } from './ssU4';
import { SS_U5 } from './ssU5';
import { SS_U6 } from './ssU6';

export const SOCIAL_STUDIES_GRADE7_LESSONS: Lesson[] = hydrateSubjectLessons('social-studies', [
  ...SS_U1,
  ...SS_U2,
  ...SS_U3,
  ...SS_U4,
  ...SS_U5,
  ...SS_U6,
]);
