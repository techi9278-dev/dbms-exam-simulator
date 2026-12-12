// Unit checks for the grading engine: every question graded with its own correct answer must score 1,
// and an empty answer must never count as correct.
import { QUESTIONS } from '../src/data/index';
import { grade } from '../src/lib/grade';
import type { Answer, Question } from '../src/data/types';
const correctAnswer = (q: Question): Answer => {
  switch (q.type) {
    case 'tf': return { kind: 'tf', value: q.answer };
    case 'fill': case 'code': return { kind: 'blanks', value: q.blanks.map((b) => '  ' + b[0].toUpperCase() + ' ;') };
    case 'short': return { kind: 'short', value: 'x', self: 'correct' };
    case 'match': return { kind: 'match', value: Object.fromEntries(q.pairs) };
    case 'order': return { kind: 'order', value: [...q.items] };
    default: return { kind: 'choice', value: q.options[0] };
  }
};
let bad = 0;
for (const q of QUESTIONS) {
  const g = grade(q, correctAnswer(q));
  if (g.verdict !== 'correct' || g.points !== 1) { bad++; console.log('NOT CORRECT', q.id, g); }
  const u = grade(q, undefined);
  if (u.verdict !== 'unanswered' || u.points !== 0) { bad++; console.log('UNANSWERED SCORED', q.id); }
  if ('options' in q) { const w = grade(q, { kind: 'choice', value: q.options[1] }); if (w.points !== 0) { bad++; console.log('WRONG SCORED', q.id); } }
  if (q.type === 'short') { const p = grade(q, { kind: 'short', value: 'something' }); if (p.verdict !== 'pending') { bad++; console.log('SHORT NOT PENDING', q.id); } }
}
console.log(bad ? `${bad} problems` : `grading OK for ${QUESTIONS.length} questions`);
