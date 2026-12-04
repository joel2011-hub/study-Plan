import type { Lesson } from '../../types/study';
import { hydrateSubjectLessons } from './lessonBuilder';
import { CS_U12 } from './csU12';
import { CS_U34 } from './csU34';
import { CS_U56 } from './csU56';
import { CS_U7 } from './csU7';

export const COMPUTER_SCIENCE_GRADE7_LESSONS: Lesson[] = hydrateSubjectLessons('computer-science', [
  ...CS_U12,
  ...CS_U34,
  ...CS_U56,
  ...CS_U7,
]);
