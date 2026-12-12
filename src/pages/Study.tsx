import { useState } from 'react';
import { LECTURES, QUESTIONS } from '../data';
import { useStore } from '../lib/store';
import { useStarters } from '../lib/actions';
import { PageHead, Progress } from '../components/ui';
import { IPractice } from '../components/Icons';

export default function Study() {
  const { progress } = useStore();
  const { practiceIds } = useStarters();
  const [cat, setCat] = useState<'all' | 'theory' | 'practical'>('all');
  const [open, setOpen] = useState<string | null>(null);
  const lecs = LECTURES.filter((l) => cat === 'all' || l.category === cat);

  return (
    <>
      <PageHead eyebrow="Study by topic" title="Lectures and topics" lead="Every question is linked to the lecture and topic it comes from. Practise one lecture, or open a lecture to practise a single topic." />
      <div className="seg" role="group" aria-label="Filter lectures" style={{ marginBottom: 18 }}>
        {(['all', 'theory', 'practical'] as const).map((k) => <button key={k} aria-pressed={cat === k} onClick={() => setCat(k)}>{k === 'all' ? 'All lectures' : k === 'theory' ? 'Theory (7)' : 'Practical (13)'}</button>)}
      </div>
      <div className="grid g-3 stagger">
        {lecs.map((l) => {
          const qs = QUESTIONS.filter((q) => q.lecture === l.id);
          const dist = (['easy', 'medium', 'hard'] as const).map((d) => qs.filter((q) => q.difficulty === d).length);
          const att = qs.filter((q) => progress[q.id]).length;
          const topics = [...new Set(qs.map((q) => q.topic))];
          const isOpen = open === l.id;
          return (
            <div key={l.id} className="card hover" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div className="row" style={{ gap: 6 }}>
                <span className={`badge ${l.category === 'theory' ? 'b-theory' : 'b-practical'}`}>{l.category === 'theory' ? `Theory · Lecture ${l.week}` : `Practical · Week ${l.week}`}</span>
                <span className="spacer" />
                <span className="small muted">{qs.length} questions</span>
              </div>
              <h3>{l.title}</h3>
              <p className="small muted" style={{ flex: 1 }}>{l.description}</p>
              <div className="row small" style={{ gap: 6 }}>
                <span className="badge b-easy">Easy {dist[0]}</span><span className="badge b-medium">Medium {dist[1]}</span><span className="badge b-hard">Hard {dist[2]}</span>
              </div>
              <div><div className="row small muted" style={{ marginBottom: 4 }}><span>Your progress</span><span className="spacer" /><span>{att}/{qs.length}</span></div><Progress value={(att / qs.length) * 100} /></div>
              <div className="row">
                <button className="btn btn-primary btn-sm" onClick={() => practiceIds(`${l.category === 'theory' ? 'Theory' : 'Practical'} ${l.week}: ${l.title}`, qs.map((q) => q.id))}><IPractice /> Start practice</button>
                <button className="btn btn-ghost btn-sm" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : l.id)}>{isOpen ? 'Hide topics' : `Topics (${topics.length})`}</button>
              </div>
              {isOpen && (
                <div className="list" style={{ gap: 6, animation: 'rise 0.3s var(--ease) both' }}>
                  {topics.map((t) => {
                    const tq = qs.filter((q) => q.topic === t);
                    return (
                      <button key={t} className="chip" style={{ textAlign: 'left', borderRadius: 10, display: 'flex', justifyContent: 'space-between', gap: 8 }}
                        onClick={() => practiceIds(`${l.category === 'theory' ? 'TH' : 'PR'} ${l.week} · ${t}`, tq.map((q) => q.id))}>
                        <span>{t}</span><span className="muted">{tq.length} →</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
