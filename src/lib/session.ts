import { QUESTIONS, QMAP, categoryOf, type Question } from '../data';
import { grade } from './grade';
import type { ExamResult, Session, SessionConfig } from './store';
import { uid } from './store';

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const ALL_TYPES = ['mcq', 'tf', 'fill', 'short', 'code', 'output', 'error', 'match', 'order', 'scenario'];

export function filterPool(c: SessionConfig): Question[] {
  return QUESTIONS.filter((q) => {
    if (c.category !== 'mixed' && categoryOf(q) !== c.category) return false;
    if (c.lectures.length && !c.lectures.includes(q.lecture)) return false;
    if (c.topics.length && !c.topics.includes(`${q.lecture}::${q.topic}`)) return false;
    if (c.difficulty !== 'mixed' && q.difficulty !== c.difficulty) return false;
    if (c.types.length && !c.types.includes(q.type)) return false;
    return true;
  });
}

/** Spread picks across lectures so early lectures don't dominate. */
function balancedPick(pool: Question[], n: number, random: boolean): Question[] {
  if (!random) return pool.slice(0, n);
  const byLec = new Map<string, Question[]>();
  for (const q of shuffle(pool)) {
    const l = byLec.get(q.lecture) ?? [];
    l.push(q);
    byLec.set(q.lecture, l);
  }
  const queues = shuffle([...byLec.values()]);
  const out: Question[] = [];
  while (out.length < n && queues.some((x) => x.length)) {
    for (const qu of queues) {
      if (out.length >= n) break;
      const q = qu.shift();
      if (q) out.push(q);
    }
  }
  return shuffle(out);
}

function optionOrders(qs: Question[]): Record<string, string[]> {
  const o: Record<string, string[]> = {};
  for (const q of qs) {
    // The correct option is stored first in the data, so options are always shuffled (even when question order is fixed).
    if ('options' in q) o[q.id] = shuffle(q.options);
    if (q.type === 'match') o[q.id] = shuffle([...new Set(q.pairs.map((p) => p[1]))]);
    if (q.type === 'order') {
      let s = shuffle(q.items);
      for (let k = 0; k < 5 && s.every((x, i) => x === q.items[i]); k++) s = shuffle(q.items);
      o[q.id] = s;
    }
  }
  return o;
}

export function buildSession(mode: 'exam' | 'practice', config: SessionConfig, explicit?: string[]): Session {
  const qs = explicit
    ? (config.shuffle ? shuffle(explicit) : explicit).map((id) => QMAP.get(id)!).filter(Boolean)
    : balancedPick(filterPool(config), config.count, config.shuffle);
  return {
    id: uid(),
    mode,
    config: { ...config, count: qs.length },
    qids: qs.map((q) => q.id),
    optionOrder: optionOrders(qs),
    answers: {},
    submitted: {},
    marked: [],
    current: 0,
    startedAt: Date.now(),
  };
}

export function sessionToResult(s: Session, auto = false): ExamResult {
  return {
    id: s.id,
    mode: s.mode,
    title: s.config.title,
    category: s.config.category,
    qids: s.qids,
    answers: s.answers,
    optionOrder: s.optionOrder,
    startedAt: s.startedAt,
    finishedAt: Date.now(),
    timeLimitSec: s.config.durationMin * 60,
    autoSubmitted: auto,
  };
}

export interface Summary {
  total: number;
  correct: number;
  incorrect: number;
  partial: number;
  pending: number;
  unanswered: number;
  points: number;
  pct: number;
}

export function summarize(qids: string[], answers: ExamResult['answers']): Summary {
  const s: Summary = { total: qids.length, correct: 0, incorrect: 0, partial: 0, pending: 0, unanswered: 0, points: 0, pct: 0 };
  for (const id of qids) {
    const q = QMAP.get(id);
    if (!q) continue;
    const g = grade(q, answers[id]);
    s.points += g.points;
    s[g.verdict === 'correct' ? 'correct' : g.verdict === 'incorrect' ? 'incorrect' : g.verdict === 'partial' ? 'partial' : g.verdict === 'pending' ? 'pending' : 'unanswered']++;
  }
  s.pct = s.total ? Math.round((s.points / s.total) * 100) : 0;
  return s;
}

export const PRESETS: { key: string; label: string; desc: string; config: Partial<SessionConfig> }[] = [
  { key: 'quick', label: 'Quick Test', desc: '10 mixed questions · 10 minutes', config: { count: 10, durationMin: 10, difficulty: 'mixed', category: 'mixed' } },
  { key: 'standard', label: 'Standard Exam', desc: '25 questions · 30 minutes', config: { count: 25, durationMin: 30, difficulty: 'mixed', category: 'mixed' } },
  { key: 'mock', label: 'Full Mock Exam', desc: '50 questions · 60 minutes', config: { count: 50, durationMin: 60, difficulty: 'mixed', category: 'mixed' } },
  { key: 'hard', label: 'Difficult Questions', desc: 'Hard questions only · 20 minutes', config: { count: 20, durationMin: 20, difficulty: 'hard', category: 'mixed' } },
];

export const DEFAULT_CONFIG: SessionConfig = {
  title: 'Standard Exam',
  category: 'mixed',
  lectures: [],
  topics: [],
  difficulty: 'mixed',
  types: [],
  count: 25,
  durationMin: 30,
  shuffle: true,
};
