import type { Lesson } from '../../types/study';
import { PRE_ALGEBRA_PART1_LESSONS } from './preAlgebraPart1';
import { PRE_ALGEBRA_PART2_LESSONS } from './preAlgebraPart2';
import { PRE_ALGEBRA_PART3_LESSONS } from './preAlgebraPart3';

export const PRE_ALGEBRA_GRADE7_LESSONS: Lesson[] = [
  ...PRE_ALGEBRA_PART1_LESSONS,
  ...PRE_ALGEBRA_PART2_LESSONS,
  ...PRE_ALGEBRA_PART3_LESSONS,
];
