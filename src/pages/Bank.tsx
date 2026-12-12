import { useMemo, useState } from 'react';
import { LECTURES, QUESTIONS, TYPE_LABEL, categoryOf, type QType, type Question } from '../data';
import { useStore } from '../lib/store';
import { useStarters } from '../lib/actions';
import { ALL_TYPES, shuffle } from '../lib/session';
import { QuestionView, Feedback } from '../components/QuestionView';
import { PageHead, CatBadge, DiffBadge, TypeBadge } from '../components/ui';
import { ISearch, IBookmark, IPractice } from '../components/Icons';

type Status = '' | 'correct' | 'incorrect' | 'unattempted' | 'bookmarked';

export default function Bank() {
  const { progress, bookmarks, toggleBookmark } = useStore();
  const { practiceIds } = useStarters();
  const [text, setText] = useState('');
  const [lec, setLec] = useState('');
  const [topic, setTopic] = useState('');
  const [diff, setDiff] = useState('');
  const [type, setType] = useState('');
  const [cat, setCat] = useState('');
  const [status, setStatus] = useState<Status>('');
  const [openId, setOpenId] = useState<string | null>(null);
  const [limit, setLimit] = useState(30);

  const topics = useMemo(() => [...new Set(QUESTIONS.filter((q) => !lec || q.lecture === lec).map((q) => q.topic))], [lec]);
  const list = useMemo(() => QUESTIONS.filter((q) => {
    const p = progress[q.id];
    if (lec && q.lecture !== lec) return false;
    if (topic && q.topic !== topic) return false;
    if (diff && q.difficulty !== diff) return false;
    if (type && q.type !== type) return false;
    if (cat && categoryOf(q) !== cat) return false;
    if (status === 'correct' && p?.last !== 'correct') return false;
    if (status === 'incorrect' && !(p && (p.last === 'incorrect' || p.last === 'partial'))) return false;
    if (status === 'unattempted' && p) return false;
    if (status === 'bookmarked' && !bookmarks.includes(q.id)) return false;
    if (text) {
      const t = text.toLowerCase();
      const hay = [q.question, q.code ?? '', q.topic, q.explanation, 'options' in q ? q.options.join(' ') : ''].join(' ').toLowerCase();
      if (!hay.includes(t)) return false;
    }
    return true;
  }), [text, lec, topic, diff, type, cat, status, progress, bookmarks]);

  const reset = () => { setText(''); setLec(''); setTopic(''); setDiff(''); setType(''); setCat(''); setStatus(''); };

  return (
    <>
      <PageHead eyebrow="Question bank" title={`${QUESTIONS.length} lecture-based questions`} lead="Search and filter the full library. Open a question to see its answer, explanation and source."
        actions={list.length > 0 && <button className="btn btn-primary" onClick={() => practiceIds('Question bank selection', list.map((q) => q.id))}><IPractice /> Practise these ({list.length})</button>} />
      <div className="card" style={{ marginBottom: 16 }}>
        <div className="field" style={{ marginBottom: 14 }}>
          <label htmlFor="qsearch" className="sr-only">Search questions</label>
          <div style={{ position: 'relative' }}>
            <ISearch width={18} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--ink-3)' }} />
            <input id="qsearch" className="input" style={{ paddingLeft: 38 }} placeholder="Search questions, SQL, topics…" value={text} onChange={(e) => { setText(e.target.value); setLimit(30); }} />
          </div>
        </div>
        <div className="grid g-4" style={{ gap: 12 }}>
          <Sel id="fl" label="Lecture" value={lec} onChange={(v) => { setLec(v); setTopic(''); }} opts={LECTURES.map((l) => [l.id, `${l.category === 'theory' ? 'TH' : 'PR'} ${l.week} · ${l.title}`])} />
          <Sel id="ft" label="Topic" value={topic} onChange={setTopic} opts={topics.map((t) => [t, t])} />
          <Sel id="fd" label="Difficulty" value={diff} onChange={setDiff} opts={[['easy', 'Easy'], ['medium', 'Medium'], ['hard', 'Hard']]} />
          <Sel id="fy" label="Question type" value={type} onChange={setType} opts={ALL_TYPES.map((t) => [t, TYPE_LABEL[t as QType]])} />
          <Sel id="fc" label="Theory / practical" value={cat} onChange={setCat} opts={[['theory', 'Theory'], ['practical', 'Practical']]} />
          <Sel id="fs" label="My status" value={status} onChange={(v) => setStatus(v as Status)} opts={[['correct', 'Correctly answered'], ['incorrect', 'Incorrectly answered'], ['unattempted', 'Unattempted'], ['bookmarked', 'Bookmarked']]} />
          <div className="field" style={{ justifyContent: 'flex-end' }}><button className="btn btn-ghost" onClick={reset}>Reset filters</button></div>
        </div>
      </div>
      <p className="muted small" style={{ marginBottom: 10 }}>{list.length} question{list.length === 1 ? '' : 's'}</p>
      <div className="list">
        {list.slice(0, limit).map((q) => (
          <BankItem key={q.id} q={q} open={openId === q.id} onToggle={() => setOpenId(openId === q.id ? null : q.id)}
            bm={bookmarks.includes(q.id)} onBm={() => toggleBookmark(q.id)} status={progress[q.id]?.last} />
        ))}
      </div>
      {list.length > limit && <div className="row" style={{ justifyContent: 'center', marginTop: 16 }}><button className="btn btn-ghost" onClick={() => setLimit((l) => l + 30)}>Show more ({list.length - limit} left)</button></div>}
    </>
  );
}

function Sel({ id, label, value, onChange, opts }: { id: string; label: string; value: string; onChange: (v: string) => void; opts: string[][] }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <select id={id} className="input" value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">All</option>
        {opts.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
      </select>
    </div>
  );
}

function BankItem({ q, open, onToggle, bm, onBm, status }: { q: Question; open: boolean; onToggle: () => void; bm: boolean; onBm: () => void; status?: string }) {
  const order = useMemo(() => ('options' in q ? shuffle(q.options) : undefined), [q]);
  return (
    <div className="list-item" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
      <div className="row" style={{ alignItems: 'flex-start' }}>
        <div className="li-main">
          <div className="row" style={{ gap: 6 }}>
            <CatBadge lecture={q.lecture} /><TypeBadge t={q.type} /><DiffBadge d={q.difficulty} />
            {status && <span className={`badge ${status === 'correct' ? 'b-easy' : status === 'pending' ? 'b-medium' : 'b-hard'}`}>{status === 'correct' ? 'Correct' : status === 'pending' ? 'To self-mark' : 'Incorrect'}</span>}
          </div>
          <p className="li-q">{q.question.replace(/\[\[\d+\]\]/g, '____')}</p>
          <p className="small muted" style={{ marginTop: 4 }}>{q.topic} · {q.source}</p>
        </div>
        <button className={`btn btn-sm ${bm ? 'btn-navy' : 'btn-ghost'}`} aria-pressed={bm} onClick={onBm} aria-label={bm ? 'Remove bookmark' : 'Bookmark question'}><IBookmark /></button>
        <button className="btn btn-ghost btn-sm" aria-expanded={open} onClick={onToggle}>{open ? 'Hide answer' : 'Show answer'}</button>
      </div>
      {open && (
        <div style={{ marginTop: 12 }}>
          <QuestionView q={q} order={order} onChange={() => {}} reveal={'options' in q || q.type === 'tf'} locked />
          <Feedback q={q} answer={undefined} reference />
        </div>
      )}
    </div>
  );
}
