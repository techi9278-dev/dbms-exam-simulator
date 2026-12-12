import { THEORY_A } from './q_theory_a';
import { THEORY_B } from './q_theory_b';
import { PRACTICAL } from './q_practical';
import { EXTRA } from './q_extra';
import { lectureById } from './lectures';
import type { Category, Question } from './types';

export const QUESTIONS: Question[] = [...THEORY_A, ...THEORY_B, ...PRACTICAL, ...EXTRA];
export const QMAP = new Map(QUESTIONS.map((q) => [q.id, q]));
export const categoryOf = (q: Question): Category => lectureById(q.lecture).category;

export * from './types';
export * from './lectures';
