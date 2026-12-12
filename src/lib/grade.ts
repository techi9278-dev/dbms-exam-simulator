import type { Answer, Question, Verdict } from '../data/types';

/** Normalise free-text answers: case, whitespace, trailing semicolons, wrapping quotes/brackets. */
export function norm(s: string): string {
  return s
    .toLowerCase()
    .replace(/[‘’]/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/;+$/, '')
    .trim();
}

export interface Graded {
  verdict: Verdict;
  points: number; // 0..1
}

export function isAnswered(q: Question, a?: Answer): boolean {
  if (!a) return false;
  switch (a.kind) {
    case 'choice':
      return !!a.value;
    case 'tf':
      return typeof a.value === 'boolean';
    case 'blanks':
      return a.value.some((v) => v && v.trim() !== '');
    case 'short':
      return a.value.trim().length > 0;
    case 'match':
      return Object.values(a.value).some(Boolean);
    case 'order':
      return q.type === 'order' && a.value.length === q.items.length;
  }
}

export function grade(q: Question, a?: Answer): Graded {
  if (!a || !isAnswered(q, a)) return { verdict: 'unanswered', points: 0 };
  const fromFraction = (f: number): Graded =>
    f >= 0.999 ? { verdict: 'correct', points: 1 } : f > 0 ? { verdict: 'partial', points: f } : { verdict: 'incorrect', points: 0 };

  switch (q.type) {
    case 'mcq':
    case 'output':
    case 'error':
    case 'scenario':
      return a.kind === 'choice' && a.value === q.options[0] ? { verdict: 'correct', points: 1 } : { verdict: 'incorrect', points: 0 };
    case 'tf':
      return a.kind === 'tf' && a.value === q.answer ? { verdict: 'correct', points: 1 } : { verdict: 'incorrect', points: 0 };
    case 'fill':
    case 'code': {
      if (a.kind !== 'blanks') return { verdict: 'incorrect', points: 0 };
      const ok = q.blanks.filter((acc, i) => acc.some((x) => norm(x) === norm(a.value[i] ?? ''))).length;
      return fromFraction(ok / q.blanks.length);
    }
    case 'short': {
      if (a.kind !== 'short') return { verdict: 'incorrect', points: 0 };
      if (!a.self) return { verdict: 'pending', points: 0 };
      return a.self === 'correct'
        ? { verdict: 'correct', points: 1 }
        : a.self === 'partial'
          ? { verdict: 'partial', points: 0.5 }
          : { verdict: 'incorrect', points: 0 };
    }
    case 'match': {
      if (a.kind !== 'match') return { verdict: 'incorrect', points: 0 };
      const ok = q.pairs.filter(([l, r]) => a.value[l] === r).length;
      return fromFraction(ok / q.pairs.length);
    }
    case 'order': {
      if (a.kind !== 'order') return { verdict: 'incorrect', points: 0 };
      const ok = q.items.filter((it, i) => a.value[i] === it).length;
      return fromFraction(ok / q.items.length);
    }
  }
}

/** Keywords the student mentioned (hint only, never used to mark wrong). */
export function keywordHits(keywords: string[], text: string): string[] {
  const t = norm(text);
  return keywords.filter((k) => t.includes(norm(k)));
}

export function correctAnswerText(q: Question): string {
  switch (q.type) {
    case 'mcq':
    case 'output':
    case 'error':
    case 'scenario':
      return q.options[0];
    case 'tf':
      return q.answer ? 'True' : 'False';
    case 'fill':
    case 'code':
      return q.blanks.map((b, i) => (q.blanks.length > 1 ? `(${i + 1}) ${b[0]}` : b[0])).join('   ');
    case 'short':
      return q.modelAnswer;
    case 'match':
      return q.pairs.map(([l, r]) => `${l} → ${r}`).join('\n');
    case 'order':
      return q.items.map((x, i) => `${i + 1}. ${x}`).join('\n');
  }
}

export function answerText(q: Question, a?: Answer): string {
  if (!a || !isAnswered(q, a)) return 'No answer';
  switch (a.kind) {
    case 'choice':
      return a.value;
    case 'tf':
      return a.value ? 'True' : 'False';
    case 'blanks':
      return a.value.map((v, i) => (a.value.length > 1 ? `(${i + 1}) ${v || '—'}` : v || '—')).join('   ');
    case 'short':
      return a.value;
    case 'match':
      return q.type === 'match' ? q.pairs.map(([l]) => `${l} → ${a.value[l] || '—'}`).join('\n') : '';
    case 'order':
      return a.value.map((x, i) => `${i + 1}. ${x}`).join('\n');
  }
}
