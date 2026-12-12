import { useState } from 'react';
import { LECTURES, QUESTIONS, TYPE_LABEL, type QType } from '../data';
import { useStore } from '../lib/store';
import { DpuLogo } from '../components/Logo';
import { PageHead, Modal } from '../components/ui';
import { CREDIT, ASSOC, DISCLAIMER } from '../components/Layout';

export default function About() {
  const { resetAll } = useStore();
  const [ask, setAsk] = useState(false);
  const types = Object.entries(QUESTIONS.reduce<Record<string, number>>((m, q) => ((m[q.type] = (m[q.type] ?? 0) + 1), m), {}));
  return (
    <>
      <PageHead eyebrow="About" title="About this project" />
      <div className="grid g-2">
        <div className="card">
          <div className="row" style={{ gap: 16, marginBottom: 14 }}>
            <DpuLogo size={72} />
            <div><h2>DBMS Exam Simulator</h2><p className="muted">Database Management Systems · Duhok Polytechnic University</p></div>
          </div>
          <p>An interactive examination platform that helps students understand, practise and evaluate their DBMS knowledge, combining theory and practical (SQL Server) preparation in one place.</p>
          <hr className="divider" />
          <p><strong>{CREDIT}</strong></p>
          <p className="muted" style={{ marginTop: 6 }}>{ASSOC}</p>
          <p className="disclaimer" style={{ marginTop: 12 }}>{DISCLAIMER} The university logo belongs to Duhok Polytechnic University and is shown unaltered, taken from the university's official logo page.</p>
        </div>
        <div className="card">
          <h3 style={{ marginBottom: 10 }}>Sources</h3>
          <p className="small muted" style={{ marginBottom: 10 }}>Every question records its source lecture, topic, answer and explanation. Where a slide contradicts another slide, the question says so (marked "lecture check").</p>
          <ul className="small" style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 3 }}>
            {LECTURES.map((l) => <li key={l.id}>{l.category === 'theory' ? `Theory Lecture ${l.week}` : `Practical Week ${l.week}`}: {l.title} — {QUESTIONS.filter((q) => q.lecture === l.id).length} questions</li>)}
          </ul>
        </div>
        <div className="card">
          <h3 style={{ marginBottom: 10 }}>Question bank: {QUESTIONS.length} questions</h3>
          <div className="chips">{types.map(([t, n]) => <span key={t} className="badge b-type">{TYPE_LABEL[t as QType]}: {n}</span>)}</div>
          <p className="small muted" style={{ marginTop: 12 }}>Short answers are self-assessed against a model answer, so valid answers in your own words are never marked wrong automatically.</p>
        </div>
        <div className="card">
          <h3 style={{ marginBottom: 10 }}>Your data</h3>
          <p className="small">Progress, exam history and bookmarks are stored only in this browser (localStorage). Nothing is sent to a server.</p>
          <button className="btn btn-danger btn-sm" style={{ marginTop: 14 }} onClick={() => setAsk(true)}>Reset all progress</button>
        </div>
      </div>
      {ask && (
        <Modal label="Reset progress" onClose={() => setAsk(false)}>
          <h2>Reset all progress?</h2>
          <p className="muted">This permanently deletes your answers, exam results and bookmarks on this device.</p>
          <div className="modal-actions" style={{ marginTop: 18 }}>
            <button className="btn btn-ghost" onClick={() => setAsk(false)}>Cancel</button>
            <button className="btn btn-danger" onClick={() => { resetAll(); setAsk(false); }}>Delete my progress</button>
          </div>
        </Modal>
      )}
    </>
  );
}
