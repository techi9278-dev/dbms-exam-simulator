export type Category = 'theory' | 'practical';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type QType =
  | 'mcq'
  | 'tf'
  | 'fill'
  | 'short'
  | 'code'
  | 'output'
  | 'error'
  | 'match'
  | 'order'
  | 'scenario';

export interface Lecture {
  id: string; // T1..T7, P1..P13
  category: Category;
  week: number;
  title: string;
  description: string;
  topics: string[];
}

export interface SampleTable {
  name?: string;
  columns: string[];
  rows: (string | number | null)[][];
}

interface Base {
  id: string;
  lecture: string;
  topic: string;
  subtopic?: string;
  difficulty: Difficulty;
  question: string;
  code?: string;
  table?: SampleTable;
  explanation: string;
  source: string; // e.g. "Lecture 3 · slides 21–22"
}

/** Choice questions: options[0] is always the correct answer in the data; the UI shuffles. */
export interface ChoiceQ extends Base {
  type: 'mcq' | 'output' | 'error' | 'scenario';
  options: string[];
  optionsAreCode?: boolean;
}

export interface TFQ extends Base {
  type: 'tf';
  answer: boolean;
}

/** Fill / code completion. Text (question or code) contains [[1]], [[2]] … markers for blanks. */
export interface BlankQ extends Base {
  type: 'fill' | 'code';
  blanks: string[][]; // accepted answers per blank (normalised compare)
}

export interface ShortQ extends Base {
  type: 'short';
  modelAnswer: string;
  keyPoints: string[]; // grading guidance
  keywords: string[]; // used only as a hint, never to auto-mark wrong
}

export interface MatchQ extends Base {
  type: 'match';
  pairs: [string, string][]; // left -> right (correct)
}

export interface OrderQ extends Base {
  type: 'order';
  items: string[]; // correct order
}

export type Question = ChoiceQ | TFQ | BlankQ | ShortQ | MatchQ | OrderQ;

/* ---------- answers ---------- */
export type Answer =
  | { kind: 'choice'; value: string } // option text
  | { kind: 'tf'; value: boolean }
  | { kind: 'blanks'; value: string[] }
  | { kind: 'short'; value: string; self?: 'correct' | 'partial' | 'wrong' }
  | { kind: 'match'; value: Record<string, string> }
  | { kind: 'order'; value: string[] };

export type Verdict = 'correct' | 'incorrect' | 'partial' | 'pending' | 'unanswered';

export const TYPE_LABEL: Record<QType, string> = {
  mcq: 'Multiple choice',
  tf: 'True / False',
  fill: 'Fill in the blank',
  short: 'Short answer',
  code: 'SQL completion',
  output: 'Output prediction',
  error: 'Find the error',
  match: 'Matching',
  order: 'Ordering',
  scenario: 'Scenario',
};

export const DIFF_LABEL: Record<Difficulty, string> = { easy: 'Easy', medium: 'Medium', hard: 'Hard' };
