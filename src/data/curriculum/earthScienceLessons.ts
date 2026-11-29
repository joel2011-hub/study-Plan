import type { Lesson } from '../../types/study';
import { EARTH_SCIENCE_PART1_LESSONS } from './earthSciencePart1';
import { EARTH_SCIENCE_PART2_LESSONS } from './earthSciencePart2';

export const EARTH_SCIENCE_GRADE7_LESSONS: Lesson[] = [
  ...EARTH_SCIENCE_PART1_LESSONS,
  ...EARTH_SCIENCE_PART2_LESSONS,
];
