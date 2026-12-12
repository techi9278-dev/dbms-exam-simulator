import type { ChoiceQ, Difficulty, Question, SampleTable } from './types';

type Extra = { code?: string; table?: SampleTable; subtopic?: string; optionsAreCode?: boolean };

/** Small helpers so question files stay readable. Correct option is always written first. */
export function bank(lecture: string) {
  const list: Question[] = [];
  let n = 0;
  const id = () => `${lecture}-${String(++n).padStart(3, '0')}`;
  const choice = (type: ChoiceQ['type']) =>
    (topic: string, difficulty: Difficulty, question: string, options: string[], explanation: string, source: string, extra: Extra = {}) => {
      list.push({ id: id(), lecture, topic, difficulty, type, question, options, explanation, source, ...extra });
    };
  return {
    list,
    mcq: choice('mcq'),
    output: choice('output'),
    error: choice('error'),
    scenario: choice('scenario'),
    tf: (topic: string, difficulty: Difficulty, question: string, answer: boolean, explanation: string, source: string, extra: Extra = {}) => {
      list.push({ id: id(), lecture, topic, difficulty, type: 'tf', question, answer, explanation, source, ...extra });
    },
    fill: (topic: string, difficulty: Difficulty, question: string, blanks: string[][], explanation: string, source: string, extra: Extra = {}) => {
      list.push({ id: id(), lecture, topic, difficulty, type: 'fill', question, blanks, explanation, source, ...extra });
    },
    code: (topic: string, difficulty: Difficulty, question: string, code: string, blanks: string[][], explanation: string, source: string, extra: Extra = {}) => {
      list.push({ id: id(), lecture, topic, difficulty, type: 'code', question, code, blanks, explanation, source, ...extra });
    },
    short: (topic: string, difficulty: Difficulty, question: string, modelAnswer: string, keyPoints: string[], keywords: string[], source: string, extra: Extra = {}) => {
      list.push({ id: id(), lecture, topic, difficulty, type: 'short', question, modelAnswer, keyPoints, keywords, explanation: modelAnswer, source, ...extra });
    },
    match: (topic: string, difficulty: Difficulty, question: string, pairs: [string, string][], explanation: string, source: string, extra: Extra = {}) => {
      list.push({ id: id(), lecture, topic, difficulty, type: 'match', question, pairs, explanation, source, ...extra });
    },
    order: (topic: string, difficulty: Difficulty, question: string, items: string[], explanation: string, source: string, extra: Extra = {}) => {
      list.push({ id: id(), lecture, topic, difficulty, type: 'order', question, items, explanation, source, ...extra });
    },
  };
}
