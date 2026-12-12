import { Link } from 'react-router-dom';
import { QUESTIONS, QMAP, LECTURES, categoryOf } from '../data';
import { useStore } from '../lib/store';
import { summarize } from '../lib/session';
import { useStarters } from '../lib/actions';
import { DpuLogo } from '../components/Logo';
import { Stat, Progress, fmtTime, pctClass } from '../components/ui';
import { CREDIT } from '../components/Layout';
import { IExam, IPractice, IStudy, IBank, IRevision, IArrowR } from '../components/Icons';

export default function Dashboard() {
  const { progress, results, active } = useStore();
  const { practiceConfig } = useStarters();
  const done = Object.keys(progress).filter((id) => QMAP.has(id));
  const correct = done.filter((id) => progress[id].last === 'correct').length;
  const incorrect = done.filter((id) => ['incorrect', 'partial'].includes(progress[id].last)).length;
  const acc = done.length ? Math.round((correct / done.length) * 100) : 0;
  const total = QUESTIONS.length;
  const theory = QUESTIONS.filter((q) => categoryOf(q) === 'theory').length;

  const lecStats = LECTURES.map((l) => {
    const qs = QUESTIONS.filter((q) => q.lecture === l.id);
    const att = qs.filter((q) => progress[q.id]).length;
    return { l, total: qs.length, att };
  });

  return (
    <>
      <section className="hero">
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div className="kicker">Database Management Systems · Theory & Practical</div>
          <h1>DBMS Exam Simulator</h1>
          <p>Welcome! Practise with {total} questions written from your 7 theory lectures and 13 practical (SQL Server) lectures, then sit timed mock exams that feel like the real thing.</p>
          <div className="credit">{CREDIT.replace('Sakar Luqman Omer', '')}<strong>Sakar Luqman Omer</strong></div>
          <div className="hero-actions">
            <Link to="/exam-center" className="btn btn-primary btn-lg"><IExam /> Start Exam</Link>
            <button className="btn btn-light btn-lg" onClick={() => practiceConfig({ title: 'Mixed practice', count: 15 })}><IPractice /> Practice</button>
            <Link to="/study" className="btn btn-light"><IStudy /> Study by Topic</Link>
            <Link to="/bank" className="btn btn-light"><IBank /> Question Bank</Link>
            <Link to="/revision" className="btn btn-light"><IRevision /> Quick Revision</Link>
          </div>
        </div>
        <DpuLogo variant="white" size={128} className="hero-logo" />
      </section>

      {(active.exam || active.practice) && (
        <div className="card row" style={{ marginBottom: 18, borderColor: '#cde6e4', background: 'var(--teal-50)' }}>
          <strong style={{ color: 'var(--teal-700)' }}>You have unfinished work.</strong>
          <span className="spacer" />
          {active.exam && <Link className="btn btn-primary btn-sm" to="/exam">Resume exam <IArrowR /></Link>}
          {active.practice && <Link className="btn btn-ghost btn-sm" to="/practice">Resume practice <IArrowR /></Link>}
        </div>
      )}

      <div className="grid g-5 stagger" style={{ marginBottom: 18 }}>
        <Stat label="Total questions" value={total} sub={`${theory} theory · ${total - theory} practical`} dot="var(--navy-600)" />
        <Stat label="Completed" value={done.length} sub={<Progress value={(done.length / total) * 100} />} dot="var(--teal-600)" />
        <Stat label="Correct answers" value={correct} sub="Latest attempt correct" dot="var(--green-600)" />
        <Stat label="Incorrect answers" value={incorrect} sub="Incorrect or partly correct" dot="var(--red-600)" />
        <Stat label="Accuracy" value={acc} suffix="%" sub="Based on your latest answer to each question" dot="var(--amber-600)" />
      </div>

      <div className="grid g-2">
        <div className="card">
          <div className="card-title"><h2>Recent results</h2><Link to="/results" className="small">View all</Link></div>
          {results.length === 0 ? (
            <p className="muted">No exams yet. Start a <Link to="/exam-center">Quick Test</Link> to see your results here.</p>
          ) : (
            results.slice(0, 5).map((r) => {
              const s = summarize(r.qids, r.answers);
              return (
                <Link to={`/results/${r.id}`} key={r.id} className="res-row" style={{ textDecoration: 'none', color: 'inherit' }}>
                  <span className={`score-pill ${pctClass(s.pct)}`}>{s.pct}%</span>
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <strong style={{ color: 'var(--navy-800)' }}>{r.title}</strong>
                    <div className="small muted">{r.mode === 'exam' ? 'Exam' : 'Practice'} · {s.correct}/{s.total} correct · {fmtTime((r.finishedAt - r.startedAt) / 1000)} · {new Date(r.finishedAt).toLocaleDateString()}</div>
                  </span>
                  <IArrowR width={16} className="muted" />
                </Link>
              );
            })
          )}
        </div>
        <div className="card">
          <div className="card-title"><h2>Progress by lecture</h2><Link to="/study" className="small">Study</Link></div>
          <div className="bars" style={{ gap: 9 }}>
            {lecStats.map(({ l, total: t, att }) => (
              <div className="bar-row" key={l.id} title={l.title}>
                <span className="name">{l.category === 'theory' ? `TH ${l.week}` : `PR ${l.week}`} · {l.title}</span>
                <Progress value={(att / t) * 100} />
                <span className="pct small">{att}/{t}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
