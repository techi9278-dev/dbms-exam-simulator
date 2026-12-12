import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LECTURES, QMAP, QUESTIONS, TYPE_LABEL, type Answer, type QType } from '../data';
import { useStore } from '../lib/store';
import { grade, isAnswered } from '../lib/grade';
import { sessionToResult, summarize, ALL_TYPES } from '../lib/session';
import { useStarters } from '../lib/actions';
import { QuestionView, Feedback } from '../components/QuestionView';
import { PageHead, Progress } from '../components/ui';
import { IArrowL, IArrowR, IBookmark, ISkip, ICheck, IPractice } from '../components/Icons';

export default function Practice() {
  const { active } = useStore();
  return active.practice ? <Runner /> : <Launcher />;
}

function Launcher() {
  const { practiceConfig } = useStarters();
  const [cat, setCat] = useState<'mixed' | 'theory' | 'practical'>('mixed');
  const [lec, setLec] = useState<string>('');
  const [type, setType] = useState<string>('');
  const [diff, setDiff] = useState<'mixed' | 'easy' | 'medium' | 'hard'>('mixed');
  const [count, setCount] = useState(15);
  const [msg, setMsg] = useState('');
  const go = () => {
    const ok = practiceConfig({ title: 'Practice session', category: cat, lectures: lec ? [lec] : [], types: type ? [type] : [], difficulty: diff, count });
    if (!ok) setMsg('No questions match these settings.');
  };
  return (
    <>
      <PageHead eyebrow="Practice mode" title="Learn with instant feedback" lead="Answer at your own pace. After each answer you see whether it was right, the correct answer and an explanation with its lecture source. No timer." />
      <div className="card" style={{ maxWidth: 760 }}>
        <div className="grid g-2" style={{ gap: 18 }}>
          <div className="field">
            <span className="field-label">Category</span>
            <div className="seg" role="group" aria-label="Category">
              {(['mixed', 'theory', 'practical'] as const).map((k) => <button key={k} aria-pressed={cat === k} onClick={() => { setCat(k); setLec(''); }}>{k[0].toUpperCase() + k.slice(1)}</button>)}
            </div>
          </div>
          <div className="field">
            <span className="field-label">Difficulty</span>
            <div className="seg" role="group" aria-label="Difficulty">
              {(['mixed', 'easy', 'medium', 'hard'] as const).map((k) => <button key={k} aria-pressed={diff === k} onClick={() => setDiff(k)}>{k[0].toUpperCase() + k.slice(1)}</button>)}
            </div>
          </div>
          <div className="field">
            <label htmlFor="plec">Lecture</label>
            <select id="plec" className="input" value={lec} onChange={(e) => setLec(e.target.value)}>
              <option value="">All lectures</option>
              {LECTURES.filter((l) => cat === 'mixed' || l.category === cat).map((l) => <option key={l.id} value={l.id}>{l.category === 'theory' ? `Theory ${l.week}` : `Practical ${l.week}`} · {l.title}</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="ptype">Question format</label>
            <select id="ptype" className="input" value={type} onChange={(e) => setType(e.target.value)}>
              <option value="">All formats</option>
              {ALL_TYPES.map((t) => <option key={t} value={t}>{TYPE_LABEL[t as QType]} ({QUESTIONS.filter((q) => q.type === t).length})</option>)}
            </select>
          </div>
          <div className="field">
            <label htmlFor="pcount">Number of questions</label>
            <input id="pcount" className="input" type="number" min={1} max={QUESTIONS.length} value={count} onChange={(e) => setCount(Math.max(1, Number(e.target.value) || 1))} />
          </div>
        </div>
        {msg && <p className="small" style={{ color: 'var(--red-600)', marginTop: 12 }}>{msg}</p>}
        <div className="row" style={{ marginTop: 20 }}>
          <button className="btn btn-primary btn-lg" onClick={go}><IPractice /> Start practice</button>
          <Link to="/study" className="btn btn-ghost">Or choose a topic</Link>
        </div>
      </div>
    </>
  );
}

function Runner() {
  const { active, updateActive, setActive, record, toggleBookmark, bookmarks, saveResult } = useStore();
  const nav = useNavigate();
  const s = active.practice!;
  const q = QMAP.get(s.qids[s.current])!;
  const ans = s.answers[q.id];
  const submitted = !!s.submitted[q.id];
  const doneCount = Object.keys(s.submitted).length;
  const sum = summarize(s.qids.filter((id) => s.submitted[id]), s.answers);

  const set = (a: Answer) => updateActive('practice', (x) => ({ ...x, answers: { ...x.answers, [q.id]: a } }));
  const go = (i: number) => updateActive('practice', (x) => ({ ...x, current: Math.max(0, Math.min(x.qids.length - 1, i)) }));
  const submit = () => {
    if (!isAnswered(q, ans)) return;
    updateActive('practice', (x) => ({ ...x, submitted: { ...x.submitted, [q.id]: true } }));
    record(q.id, ans);
  };
  const selfAssess = (v: 'correct' | 'partial' | 'wrong') => {
    if (ans?.kind !== 'short') return;
    const a: Answer = { ...ans, self: v };
    set(a);
    record(q.id, a);
  };
  const end = () => {
    const r = sessionToResult({ ...s, qids: s.qids.filter((id) => s.submitted[id]) });
    if (r.qids.length) { saveResult(r); setActive('practice', undefined); nav(`/results/${r.id}`); }
    else { setActive('practice', undefined); }
  };
  const bm = bookmarks.includes(q.id);
  const verdict = submitted ? grade(q, ans).verdict : undefined;

  return (
    <>
      <div className="runner-top">
        <div>
          <div style={{ fontSize: '0.72rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--teal-700)', fontWeight: 650 }}>Practice mode</div>
          <h2>{s.config.title}</h2>
        </div>
        <span className="spacer" />
        <span className="muted small">Question <strong style={{ color: 'var(--navy-800)' }}>{s.current + 1}</strong> of {s.qids.length} · {sum.correct} correct so far</span>
        <button className="btn btn-ghost btn-sm" onClick={end}>End session</button>
      </div>
      <div style={{ marginBottom: 16 }}><Progress value={(doneCount / s.qids.length) * 100} lg /></div>

      <div className="runner">
        <div>
          <QuestionView q={q} order={s.optionOrder[q.id]} answer={ans} onChange={set} reveal={submitted && q.type !== 'short'} locked={submitted} />
          {submitted && <Feedback q={q} answer={ans} onSelfAssess={selfAssess} />}
          <div className="runner-nav">
            <button className="btn btn-ghost" onClick={() => go(s.current - 1)} disabled={s.current === 0}><IArrowL /> Previous</button>
            <button className={`btn ${bm ? 'btn-navy' : 'btn-ghost'}`} aria-pressed={bm} onClick={() => toggleBookmark(q.id)}><IBookmark /> {bm ? 'Bookmarked' : 'Bookmark'}</button>
            <span className="spacer" />
            {!submitted && <button className="btn btn-ghost" onClick={() => go(s.current + 1)} disabled={s.current === s.qids.length - 1}><ISkip /> Skip</button>}
            {!submitted
              ? <button className="btn btn-primary" onClick={submit} disabled={!isAnswered(q, ans)}><ICheck /> Submit answer</button>
              : s.current < s.qids.length - 1
                ? <button className="btn btn-primary" onClick={() => go(s.current + 1)}>Next <IArrowR /></button>
                : <button className="btn btn-primary" onClick={end}>Finish session</button>}
          </div>
          {verdict === 'pending' && <p className="small muted" style={{ marginTop: 10 }}>Mark your short answer above so it can be counted.</p>}
        </div>
        <aside className="runner-side">
          <div className="card">
            <div className="card-title" style={{ marginBottom: 10 }}><h3>Progress</h3><span className="small muted">{doneCount}/{s.qids.length}</span></div>
            <div className="qnav">
              {s.qids.map((id, i) => {
                const v = s.submitted[id] ? grade(QMAP.get(id)!, s.answers[id]).verdict : '';
                return <button key={id} onClick={() => go(i)} className={`${v ? `v-${v}` : ''} ${i === s.current ? 'current' : ''}`} aria-label={`Question ${i + 1}${v ? `, ${v}` : ''}`}>{i + 1}</button>;
              })}
            </div>
            <div className="legend">
              <span><i style={{ background: 'var(--green-600)', borderColor: 'var(--green-600)' }} /> Correct</span>
              <span><i style={{ background: 'var(--red-600)', borderColor: 'var(--red-600)' }} /> Incorrect</span>
              <span><i style={{ background: 'var(--amber-600)', borderColor: 'var(--amber-600)' }} /> Partly correct / to self-mark</span>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
