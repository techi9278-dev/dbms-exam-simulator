import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Answer, Verdict } from '../data/types';
import { QMAP } from '../data';
import { grade } from './grade';

export interface ProgressEntry {
  attempts: number;
  correct: number;
  last: Verdict;
  lastAt: number;
  lastAnswer?: Answer;
}

export interface SessionConfig {
  title: string;
  category: 'theory' | 'practical' | 'mixed';
  lectures: string[]; // empty = all
  topics: string[]; // "LECTURE::topic"; empty = all
  difficulty: 'easy' | 'medium' | 'hard' | 'mixed';
  types: string[];
  count: number;
  durationMin: number; // 0 = untimed
  shuffle: boolean;
}

export interface Session {
  id: string;
  mode: 'exam' | 'practice';
  config: SessionConfig;
  qids: string[];
  optionOrder: Record<string, string[]>; // shuffled option texts per question
  answers: Record<string, Answer>;
  submitted: Record<string, boolean>; // practice: per-question submitted
  marked: string[];
  current: number;
  startedAt: number;
  finishedAt?: number;
  autoSubmitted?: boolean;
}

export interface ExamResult {
  id: string;
  mode: 'exam' | 'practice';
  title: string;
  category: SessionConfig['category'];
  qids: string[];
  answers: Record<string, Answer>;
  optionOrder?: Record<string, string[]>;
  startedAt: number;
  finishedAt: number;
  timeLimitSec: number;
  autoSubmitted: boolean;
}

interface State {
  progress: Record<string, ProgressEntry>;
  bookmarks: string[];
  results: ExamResult[];
  active: { exam?: Session; practice?: Session };
}

const KEY = 'dbms-exam-simulator:v1';
const empty: State = { progress: {}, bookmarks: [], results: [], active: {} };

function load(): State {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty;
    const s = JSON.parse(raw) as State;
    return { ...empty, ...s, active: s.active ?? {} };
  } catch {
    return empty;
  }
}

interface Ctx extends State {
  record: (qid: string, a: Answer | undefined) => void;
  toggleBookmark: (qid: string) => void;
  setActive: (mode: 'exam' | 'practice', s: Session | undefined) => void;
  updateActive: (mode: 'exam' | 'practice', fn: (s: Session) => Session) => void;
  saveResult: (r: ExamResult) => void;
  updateResultAnswer: (rid: string, qid: string, a: Answer) => void;
  resetAll: () => void;
}

const StoreCtx = createContext<Ctx | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* storage full or unavailable: keep working in memory */
    }
  }, [state]);

  const record = useCallback((qid: string, a: Answer | undefined) => {
    const q = QMAP.get(qid);
    if (!q) return;
    const g = grade(q, a);
    if (g.verdict === 'unanswered') return;
    setState((s) => {
      const prev = s.progress[qid] ?? { attempts: 0, correct: 0, last: 'unanswered' as Verdict, lastAt: 0 };
      return {
        ...s,
        progress: {
          ...s.progress,
          [qid]: {
            attempts: prev.attempts + 1,
            correct: prev.correct + (g.verdict === 'correct' ? 1 : 0),
            last: g.verdict,
            lastAt: Date.now(),
            lastAnswer: a,
          },
        },
      };
    });
  }, []);

  const toggleBookmark = useCallback((qid: string) => {
    setState((s) => ({
      ...s,
      bookmarks: s.bookmarks.includes(qid) ? s.bookmarks.filter((x) => x !== qid) : [...s.bookmarks, qid],
    }));
  }, []);

  const setActive = useCallback((mode: 'exam' | 'practice', sess: Session | undefined) => {
    setState((s) => ({ ...s, active: { ...s.active, [mode]: sess } }));
  }, []);

  const updateActive = useCallback((mode: 'exam' | 'practice', fn: (s: Session) => Session) => {
    setState((s) => {
      const cur = s.active[mode];
      if (!cur) return s;
      return { ...s, active: { ...s.active, [mode]: fn(cur) } };
    });
  }, []);

  const saveResult = useCallback((r: ExamResult) => {
    setState((s) => ({ ...s, results: [r, ...s.results.filter((x) => x.id !== r.id)].slice(0, 50) }));
  }, []);

  const updateResultAnswer = useCallback((rid: string, qid: string, a: Answer) => {
    setState((s) => ({
      ...s,
      results: s.results.map((r) => (r.id === rid ? { ...r, answers: { ...r.answers, [qid]: a } } : r)),
    }));
  }, []);

  const resetAll = useCallback(() => setState(empty), []);

  const value = useMemo<Ctx>(
    () => ({ ...state, record, toggleBookmark, setActive, updateActive, saveResult, updateResultAnswer, resetAll }),
    [state, record, toggleBookmark, setActive, updateActive, saveResult, updateResultAnswer, resetAll],
  );
  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}

export function useStore() {
  const c = useContext(StoreCtx);
  if (!c) throw new Error('StoreProvider missing');
  return c;
}

export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
