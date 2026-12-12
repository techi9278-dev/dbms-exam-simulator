import { QUESTIONS } from '../src/data/index';
const ids = new Set<string>(); const errs: string[] = [];
const byType: Record<string, number> = {}; const byLec: Record<string, number> = {}; const byDiff: Record<string, number> = {};
const texts = new Set<string>();
for (const q of QUESTIONS) {
  if (ids.has(q.id)) errs.push('dup id ' + q.id); ids.add(q.id);
  const key = q.question + (q.code ?? '');
  if (texts.has(key)) errs.push('dup text ' + q.id); texts.add(key);
  byType[q.type] = (byType[q.type] ?? 0) + 1; byLec[q.lecture] = (byLec[q.lecture] ?? 0) + 1; byDiff[q.difficulty] = (byDiff[q.difficulty] ?? 0) + 1;
  if (!q.explanation || !q.source) errs.push('missing expl/source ' + q.id);
  if ('options' in q) { if (q.options.length < 3) errs.push('few options ' + q.id); if (new Set(q.options).size !== q.options.length) errs.push('dup option ' + q.id); }
  if (q.type === 'fill' || q.type === 'code') {
    const txt = q.type === 'code' ? q.code! : q.question;
    const marks = new Set([...txt.matchAll(/\[\[(\d+)\]\]/g)].map(m => m[1]));
    if (marks.size !== q.blanks.length) errs.push(`blanks mismatch ${q.id} ${marks.size} vs ${q.blanks.length}`);
  }
  if (q.type === 'match') { if (new Set(q.pairs.map(p => p[0])).size !== q.pairs.length) errs.push('dup left ' + q.id); }
  if (q.type === 'order' && new Set(q.items).size !== q.items.length) errs.push('dup order item ' + q.id);
}
console.log('TOTAL', QUESTIONS.length); console.log(byType); console.log(byDiff); console.log(byLec);
console.log(errs.length ? errs.join('\n') : 'NO ERRORS');
