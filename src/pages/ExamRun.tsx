import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { QMAP, type Answer } from '../data';
import { useStore } from '../lib/store';
import { isAnswered } from '../lib/grade';
import { sessionToResult } from '../lib/session';
import { QuestionView } from '../components/QuestionView';
import { Modal, Progress, fmtTime, Empty } from '../components/ui';
import { DpuLogo } from '../components/Logo';
import { IArrowL, IArrowR, IFlag, IExam } from '../components/Icons';

export default function ExamRun() {
  const { active, updateActive, setActive, saveResult, record } = useStore();
  const s = active.exam;
  const nav = useNavigate();
  const [confirm, setConfirm] = useState(false);
  const [now, setNow] = useState(Date.now());
  const submittedRef = useRef(false);

  const finish = useCallback((auto: boolean) => {
    if (!s || submittedRef.current) return;
    submittedRef.current = true;
    const r = sessionToResult(s, auto);
    for (const id of s.qids) if (isAnswered(QMAP.get(id)!, s.answers[id])) record(id, s.answers[id]);
    saveResult(r);
    setActive('exam', undefined);
    nav(`/results/${r.id}`, { replace: true, state: { justFinished: true, auto } });
  }, [s, record, saveResult, setActive, nav]);

  const endsAt = s ? s.startedAt + s.config.durationMin * 60_000 : 0;
  const left = Math.max(0, (endsAt - now) / 1000);

  useEffect(() => {
    if (!s) return;
    const t = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(t);
  }, [s]);

  useEffect(() => {
    if (s && s.config.durationMin > 0 && left <= 0) finish(true);
  }, [left, s, finish]);

  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => { e.preventDefault(); };
    if (s) window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [s]);

  if (!s) {
    return <Empty icon={<IExam />} title="No exam in progress"><p>Configure and start an exam in the <Link to="/exam-center">Exam Center</Link>.</p></Empty>;
  }

  const q = QMAP.get(s.qids[s.current])!;
  const answeredCount = s.qids.filter((id) => isAnswered(QMAP.get(id)!, s.answers[id])).length;
  const go = (i: number) => updateActive('exam', (x) => ({ ...x, current: Math.max(0, Math.min(x.qids.length - 1, i)) }));
  const setAnswer = (a: Answer) => updateActive('exam', (x) => ({ ...x, answers: { ...x.answers, [q.id]: a } }));
  const marked = s.marked.includes(q.id);
  const timerCls = left < 60 ? 'danger' : left < 300 ? 'warn' : '';

  return (
    <>
      <div className="runner-top">
        <DpuLogo size={36} />
        <div>
          <div className="eyebrow" style={{ fontSize: '0.72rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--teal-700)', fontWeight: 650 }}>Examination mode</div>
          <h2>{s.config.title}</h2>
        </div>
        <span className="spacer" />
        <span className="muted small">Question <strong style={{ color: 'var(--navy-800)' }}>{s.current + 1}</strong> of {s.qids.length}</span>
      </div>
      <div style={{ marginBottom: 16 }}><Progress value={(answeredCount / s.qids.length) * 100} lg /></div>

      <div className="runner">
        <div>
          <QuestionView q={q} order={s.optionOrder[q.id]} answer={s.answers[q.id]} onChange={setAnswer} reveal={false} locked={false}
            header={<span className="badge b-neutral">Q{s.current + 1}</span>} />
          <div className="runner-nav">
            <button className="btn btn-ghost" onClick={() => go(s.current - 1)} disabled={s.current === 0}><IArrowL /> Previous</button>
            <button className={`btn ${marked ? 'btn-navy' : 'btn-ghost'}`} aria-pressed={marked}
              onClick={() => updateActive('exam', (x) => ({ ...x, marked: marked ? x.marked.filter((m) => m !== q.id) : [...x.marked, q.id] }))}>
              <IFlag /> {marked ? 'Marked for review' : 'Mark for review'}
            </button>
            <span className="spacer" />
            {s.current < s.qids.length - 1
              ? <button className="btn btn-primary" onClick={() => go(s.current + 1)}>Next <IArrowR /></button>
              : <button className="btn btn-primary" onClick={() => setConfirm(true)}>Finish & submit</button>}
          </div>
        </div>

        <aside className="runner-side">
          {s.config.durationMin > 0 && (
            <div className={`timer ${timerCls}`} role="timer" aria-live="off" aria-label={`Time remaining ${fmtTime(left)}`}>
              <div><div className="lbl">Time remaining</div><div className="t">{fmtTime(left)}</div></div>
            </div>
          )}
          <div className="card">
            <div className="card-title" style={{ marginBottom: 10 }}><h3>Questions</h3><span className="small muted">{answeredCount}/{s.qids.length} answered</span></div>
            <div className="qnav">
              {s.qids.map((id, i) => {
                const a = isAnswered(QMAP.get(id)!, s.answers[id]);
                return (
                  <button key={id} onClick={() => go(i)} aria-label={`Question ${i + 1}${a ? ', answered' : ', unanswered'}${s.marked.includes(id) ? ', marked for review' : ''}`}
                    className={`${a ? 'answered' : ''} ${i === s.current ? 'current' : ''} ${s.marked.includes(id) ? 'marked' : ''}`}>{i + 1}</button>
                );
              })}
            </div>
            <div className="legend">
              <span><i style={{ background: 'var(--navy-700)', borderColor: 'var(--navy-700)' }} /> Answered</span>
              <span><i /> Unanswered</span>
              <span><i style={{ background: 'var(--amber-600)', borderColor: 'var(--amber-600)', borderRadius: 99 }} /> Marked for review</span>
            </div>
            <button className="btn btn-navy" style={{ width: '100%', marginTop: 14 }} onClick={() => setConfirm(true)}>Submit exam</button>
          </div>
        </aside>
      </div>

      {confirm && (
        <Modal label="Submit exam?" onClose={() => setConfirm(false)}>
          <h2>Submit your exam?</h2>
          <p className="muted">Once submitted you can't change your answers.</p>
          <div className="modal-stats">
            <div><b>{answeredCount}</b><span>Answered</span></div>
            <div><b style={{ color: s.qids.length - answeredCount ? 'var(--red-600)' : undefined }}>{s.qids.length - answeredCount}</b><span>Unanswered</span></div>
            <div><b style={{ color: s.marked.length ? 'var(--amber-600)' : undefined }}>{s.marked.length}</b><span>Marked for review</span></div>
          </div>
          {s.qids.length - answeredCount > 0 && <p className="small" style={{ color: 'var(--red-600)', marginBottom: 14 }}>Unanswered questions score zero.</p>}
          <div className="modal-actions">
            <button className="btn btn-ghost" onClick={() => setConfirm(false)}>Return to exam</button>
            <button className="btn btn-primary" onClick={() => finish(false)}>Submit exam</button>
          </div>
        </Modal>
      )}
    </>
  );
}
