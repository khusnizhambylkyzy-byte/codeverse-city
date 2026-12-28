import { g5 } from './g5'; import { g6 } from './g6'; import { g7 } from './g7'; import { g8 } from './g8'; import { g9 } from './g9';
import type { Lesson } from './dsl';
export const LESSONS: Record<number, Lesson[]> = { 5: g5, 6: g6, 7: g7, 8: g8, 9: g9 };
export const lessonOf = (g: number, w: number) => LESSONS[g][w - 1];
export * from './dsl'; export * from './meta';
