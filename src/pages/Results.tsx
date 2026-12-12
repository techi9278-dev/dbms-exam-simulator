import { useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { QMAP, LECTURES, TYPE_LABEL, DIFF_LABEL, type Answer, type Question } from '../data';
import { useStore, type ExamResult } from '../lib/store';
import { grade } from '../lib/grade';
import { summarize } from '../lib/session';
import { useStarters } from '../lib/actions';
import { QuestionView, Feedback } from '../components/QuestionView';
import { PageHead, Ring, Bars, Empty, fmtTime, pctClass } from '../components/ui';
import { IResults, IRetry, IExam, IArrowR } from '../components/Icons';

export default function Results() {
  const { id } = useParams();
  return id ? <Detail id={id} /> : <ListView />;
}

function ListView() {
  const { results } = useStore();
  if (!results.length) return (<><PageHead eyebrow="Results & Analytics" title="Your results" /><Empty icon={<IResults />} title="No results yet"><p>Finish an exam or practice session to see detailed analytics. <Link to="/exam-center">Start an exam</Link></p></Empty></>);
  const all = results.flatMap((r) => r.qids.map((q) => ({ q, a: r.answers[q] })));
  return (
    <>
      <PageHead eyebrow="Results & Analytics" title="Your results" lead="Every exam and practice session you finish is saved on this device." />
      <div className="grid g-2" style={{ marginBottom: 18 }}>
        <div className="card"><h3 style={{ marginBottom: 14 }}>Overall by lecture</h3><Bars rows={groupBy(all, (q) => q.lecture, (k) => shortLec(k))} /></div>
        <div className="card"><h3 style={{ marginBottom: 14 }}>Overall by format</h3><Bars rows={groupBy(all, (q) => q.type, (k) => TYPE_LABEL[k as Question['type']])} /></div>
      </div>
      <div className="card">
        {results.map((r) => {
          const s = summarize(r.qids, r.answers);
          return (
            <Link to={`/results/${r.id}`} key={r.id} className="res-row" style={{ textDecoration: 'none', color: 'inherit' }}>
              <span className={`score-pill ${pctClass(s.pct)}`}>{s.pct}%</span>
              <span style={{ flex: 1, minWidth: 0 }}>
                <strong style={{ color: 'var(--navy-800)' }}>{r.title}</strong>
                <div className="small muted">{r.mode === 'exam' ? 'Exam' : 'Practice'} · {s.correct}/{s.total} correct · {fmtTime((r.finishedAt - r.startedAt) / 1000)} · {new Date(r.finishedAt).toLocaleString()}</div>
              </span>
              <IArrowR width={16} />
            </Link>
          );
        })}
      </div>
    </>
  );
}

const shortLec = (id: string) => { const l = LECTURES.find((x) => x.id === id)!; return `${l.category === 'theory' ? 'TH' : 'PR'} ${l.week} · ${l.title}`; };

function groupBy(items: { q: string; a?: Answer }[], key: (q: Question) => string, label: (k: string) => string) {
  const m = new Map<string, { pts: number; n: number }>();
  for (const { q: id, a } of items) {
    const q = QMAP.get(id); if (!q) continue;
    const k = key(q); const e = m.get(k) ?? { pts: 0, n: 0 };
    e.pts += grade(q, a).points; e.n++; m.set(k, e);
  }
  return [...m.entries()].map(([k, v]) => ({ name: label(k), pct: Math.round((v.pts / v.n) * 100), detail: `${v.n} question(s)` })).sort((a, b) => a.pct - b.pct);
}

function Detail({ id }: { id: string }) {
  const { results, updateResultAnswer, record } = useStore();
  const { practiceIds } = useStarters();
  const loc = useLocation() as { state?: { auto?: boolean } };
  const r = results.find((x) => x.id === id);
  const [filter, setFilter] = useState<'all' | 'wrong' | 'unanswered'>('all');
  if (!r) return <Empty icon={<IResults />} title="Result not found"><p><Link to="/results">Back to results</Link></p></Empty>;
  const s = summarize(r.qids, r.answers);
  const items = r.qids.map((q) => ({ q, a: r.answers[q] }));
  const taken = (r.finishedAt - r.startedAt) / 1000;
  const wrongIds = r.qids.filter((qid) => { const v = grade(QMAP.get(qid)!, r.answers[qid]).verdict; return v === 'incorrect' || v === 'partial' || v === 'unanswered'; });
  const shown = r.qids.filter((qid) => {
    const v = grade(QMAP.get(qid)!, r.answers[qid]).verdict;
    return filter === 'all' || (filter === 'wrong' ? v === 'incorrect' || v === 'partial' : v === 'unanswered');
  });

  return (
    <>
      <PageHead eyebrow={r.mode === 'exam' ? 'Exam result' : 'Practice result'} title={r.title}
        lead={`Finished ${new Date(r.finishedAt).toLocaleString()}${r.autoSubmitted ? ' · submitted automatically when time ran out' : ''}`}
        actions={<>
          {wrongIds.length > 0 && <button className="btn btn-ghost" onClick={() => practiceIds('Retry: incorrect questions', wrongIds)}><IRetry /> Retry incorrect ({wrongIds.length})</button>}
          <Link to="/exam-center" className="btn btn-primary"><IExam /> New exam</Link>
        </>} />
      {(r.autoSubmitted || loc.state?.auto) && <div className="note" style={{ marginBottom: 16 }}>Time ran out, so your exam was submitted automatically with the answers you had given.</div>}

      <div className="card row" style={{ gap: 28, marginBottom: 18, alignItems: 'center' }}>
        <Ring pct={s.pct} label="score" />
        <div className="grid g-3" style={{ flex: 1, minWidth: 260, gap: 14 }}>
          <Mini label="Final score" value={`${Math.round(s.points * 10) / 10} / ${s.total}`} />
          <Mini label="Correct" value={s.correct} color="var(--green-600)" />
          <Mini label="Incorrect" value={s.incorrect + s.partial} color="var(--red-600)" sub={s.partial ? `${s.partial} partly correct` : undefined} />
          <Mini label="Unanswered" value={s.unanswered} color="var(--ink-3)" />
          <Mini label="Time taken" value={fmtTime(taken)} sub={r.timeLimitSec ? `of ${fmtTime(r.timeLimitSec)}` : 'untimed'} />
          <Mini label="To self-mark" value={s.pending} color="var(--amber-600)" sub={s.pending ? 'short answers below' : 'none'} />
        </div>
      </div>

      <div className="grid g-3" style={{ marginBottom: 18 }}>
        <div className="card"><h3 style={{ marginBottom: 14 }}>By topic</h3><Bars rows={groupBy(items, (q) => q.topic, (k) => k)} /></div>
        <div className="card"><h3 style={{ marginBottom: 14 }}>By difficulty</h3><Bars rows={groupBy(items, (q) => q.difficulty, (k) => DIFF_LABEL[k as Question['difficulty']])} /></div>
        <div className="card"><h3 style={{ marginBottom: 14 }}>By format</h3><Bars rows={groupBy(items, (q) => q.type, (k) => TYPE_LABEL[k as Question['type']])} /></div>
      </div>

      <div className="card-title"><h2>Detailed review</h2>
        <div className="seg" role="group" aria-label="Filter review">
          <button aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>All ({r.qids.length})</button>
          <button aria-pressed={filter === 'wrong'} onClick={() => setFilter('wrong')}>Incorrect ({s.incorrect + s.partial})</button>
          <button aria-pressed={filter === 'unanswered'} onClick={() => setFilter('unanswered')}>Unanswered ({s.unanswered})</button>
        </div>
      </div>
      <div className="list">
        {shown.map((qid) => <ReviewItem key={qid} r={r} qid={qid} n={r.qids.indexOf(qid) + 1}
          onSelf={(v) => { const a = r.answers[qid]; if (a?.kind === 'short') { const na: Answer = { ...a, self: v }; updateResultAnswer(r.id, qid, na); record(qid, na); } }} />)}
        {!shown.length && <p className="muted">Nothing to show for this filter.</p>}
      </div>
    </>
  );
}

function Mini({ label, value, color, sub }: { label: string; value: string | number; color?: string; sub?: string }) {
  return <div className="stat"><span className="label">{label}</span><span className="value" style={{ fontSize: '1.5rem', color }}>{value}</span>{sub && <span className="sub">{sub}</span>}</div>;
}

function ReviewItem({ r, qid, n, onSelf }: { r: ExamResult; qid: string; n: number; onSelf: (v: 'correct' | 'partial' | 'wrong') => void }) {
  const q = QMAP.get(qid)!;
  const a = r.answers[qid];
  return (
    <div>
      <QuestionView q={q} order={r.optionOrder?.[qid]} answer={a} onChange={() => {}} reveal={q.type !== 'short'} locked header={<span className="badge b-neutral">Q{n}</span>} />
      <div style={{ marginTop: -10, marginBottom: 8 }}><Feedback q={q} answer={a} onSelfAssess={onSelf} /></div>
    </div>
  );
}
