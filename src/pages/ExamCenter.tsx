import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { LECTURES, QUESTIONS, TYPE_LABEL, type QType } from '../data';
import { useStore, type SessionConfig } from '../lib/store';
import { DEFAULT_CONFIG, PRESETS, filterPool, ALL_TYPES } from '../lib/session';
import { useStarters } from '../lib/actions';
import { PageHead } from '../components/ui';
import { IExam, IArrowR, IClock } from '../components/Icons';

export default function ExamCenter() {
  const { active } = useStore();
  const { exam } = useStarters();
  const [c, setC] = useState<SessionConfig>(DEFAULT_CONFIG);
  const [preset, setPreset] = useState('standard');
  const [scope, setScope] = useState<'all' | 'lectures' | 'topics'>('all');
  const [err, setErr] = useState('');
  const set = (p: Partial<SessionConfig>) => { setC((x) => ({ ...x, ...p })); setPreset('custom'); };

  const lectures = LECTURES.filter((l) => c.category === 'mixed' || l.category === c.category);
  const topicList = useMemo(() => {
    const m = new Map<string, number>();
    for (const q of QUESTIONS) if (lectures.some((l) => l.id === q.lecture)) m.set(`${q.lecture}::${q.topic}`, (m.get(`${q.lecture}::${q.topic}`) ?? 0) + 1);
    return [...m.entries()];
  }, [c.category]); // eslint-disable-line react-hooks/exhaustive-deps

  const effective: SessionConfig = { ...c, lectures: scope === 'lectures' ? c.lectures : [], topics: scope === 'topics' ? c.topics : [] };
  const pool = filterPool(effective);
  const n = Math.min(c.count, pool.length);

  const toggle = (arr: string[], v: string) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  const start = () => {
    if (!n) { setErr('No questions match these settings. Widen the topics, difficulty or formats.'); return; }
    exam({ ...effective, count: n });
  };

  return (
    <>
      <PageHead eyebrow="Exam Center" title="Configure your examination" lead="Pick a preset or build your own exam. Answers and explanations stay hidden until you submit, just like a real exam." />
      {active.exam && (
        <div className="note row" style={{ marginBottom: 18 }}>
          <span>An exam is already in progress: <strong>{active.exam.config.title}</strong>. Starting a new one will replace it.</span>
          <span className="spacer" />
          <Link className="btn btn-primary btn-sm" to="/exam">Resume exam <IArrowR /></Link>
        </div>
      )}

      <div className="grid g-4 stagger" style={{ marginBottom: 20 }}>
        {PRESETS.map((p) => (
          <button key={p.key} type="button" className="card hover" aria-pressed={preset === p.key}
            style={{ textAlign: 'left', cursor: 'pointer', borderColor: preset === p.key ? 'var(--teal-500)' : undefined, boxShadow: preset === p.key ? '0 0 0 3px rgba(21,154,148,0.15)' : undefined }}
            onClick={() => { setC({ ...DEFAULT_CONFIG, ...p.config, title: p.label }); setScope('all'); setPreset(p.key); }}>
            <h3>{p.label}</h3>
            <p className="muted small" style={{ marginTop: 6 }}>{p.desc}</p>
          </button>
        ))}
      </div>

      <div className="runner">
        <div className="card">
          <div className="grid g-2" style={{ gap: 20 }}>
            <div className="field">
              <span className="field-label">Exam category</span>
              <div className="seg" role="group" aria-label="Exam category">
                {(['theory', 'practical', 'mixed'] as const).map((k) => (
                  <button key={k} aria-pressed={c.category === k} onClick={() => set({ category: k, lectures: [], topics: [] })}>{k[0].toUpperCase() + k.slice(1)}</button>
                ))}
              </div>
            </div>
            <div className="field">
              <span className="field-label">Difficulty</span>
              <div className="seg" role="group" aria-label="Difficulty">
                {(['easy', 'medium', 'hard', 'mixed'] as const).map((k) => (
                  <button key={k} aria-pressed={c.difficulty === k} onClick={() => set({ difficulty: k })}>{k[0].toUpperCase() + k.slice(1)}</button>
                ))}
              </div>
            </div>
          </div>
          <hr className="divider" />
          <div className="field">
            <span className="field-label">Topics</span>
            <div className="seg" role="group" aria-label="Topic scope">
              <button aria-pressed={scope === 'all'} onClick={() => setScope('all')}>All topics</button>
              <button aria-pressed={scope === 'lectures'} onClick={() => setScope('lectures')}>Individual lectures</button>
              <button aria-pressed={scope === 'topics'} onClick={() => setScope('topics')}>Selected topics</button>
            </div>
            {scope === 'lectures' && (
              <div className="chips" style={{ marginTop: 8 }}>
                {lectures.map((l) => (
                  <button key={l.id} className="chip" aria-pressed={c.lectures.includes(l.id)} onClick={() => set({ lectures: toggle(c.lectures, l.id) })}>
                    {l.category === 'theory' ? `TH ${l.week}` : `PR ${l.week}`} · {l.title}
                  </button>
                ))}
              </div>
            )}
            {scope === 'topics' && (
              <div className="chips" style={{ marginTop: 8, maxHeight: 240, overflow: 'auto' }}>
                {topicList.map(([key, cnt]) => {
                  const [lec, topic] = key.split('::');
                  const l = LECTURES.find((x) => x.id === lec)!;
                  return (
                    <button key={key} className="chip" aria-pressed={c.topics.includes(key)} onClick={() => set({ topics: toggle(c.topics, key) })}>
                      {l.category === 'theory' ? `TH${l.week}` : `PR${l.week}`} · {topic} ({cnt})
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          <hr className="divider" />
          <div className="field">
            <span className="field-label">Question formats {c.types.length === 0 && <span className="muted">(all formats)</span>}</span>
            <div className="chips">
              {ALL_TYPES.map((t) => (
                <button key={t} className="chip" aria-pressed={c.types.includes(t)} onClick={() => set({ types: toggle(c.types, t) })}>{TYPE_LABEL[t as QType]}</button>
              ))}
              {c.types.length > 0 && <button className="chip" onClick={() => set({ types: [] })}>Clear</button>}
            </div>
          </div>
          <hr className="divider" />
          <div className="grid g-3" style={{ gap: 16 }}>
            <div className="field">
              <label htmlFor="cnt">Number of questions</label>
              <input id="cnt" className="input" type="number" min={1} max={100} value={c.count} onChange={(e) => set({ count: Math.max(1, Math.min(100, Number(e.target.value) || 1)) })} />
            </div>
            <div className="field">
              <label htmlFor="dur">Duration (minutes)</label>
              <input id="dur" className="input" type="number" min={1} max={180} value={c.durationMin} onChange={(e) => set({ durationMin: Math.max(1, Math.min(180, Number(e.target.value) || 1)) })} />
            </div>
            <div className="field">
              <span className="field-label">Order</span>
              <label className="check" style={{ marginTop: 8 }}><input type="checkbox" checked={c.shuffle} onChange={(e) => set({ shuffle: e.target.checked })} /> Randomize questions</label>
            </div>
          </div>
        </div>

        <aside className="runner-side">
          <div className="card">
            <h3 style={{ marginBottom: 12 }}>Your exam</h3>
            <div className="list small" style={{ gap: 7 }}>
              <div className="row"><span className="muted">Preset</span><span className="spacer" /><strong>{preset === 'custom' ? 'Custom' : PRESETS.find((p) => p.key === preset)?.label}</strong></div>
              <div className="row"><span className="muted">Category</span><span className="spacer" /><strong style={{ textTransform: 'capitalize' }}>{c.category}</strong></div>
              <div className="row"><span className="muted">Topics</span><span className="spacer" /><strong>{scope === 'all' ? 'All' : scope === 'lectures' ? `${c.lectures.length || 'No'} lecture(s)` : `${c.topics.length || 'No'} topic(s)`}</strong></div>
              <div className="row"><span className="muted">Difficulty</span><span className="spacer" /><strong style={{ textTransform: 'capitalize' }}>{c.difficulty}</strong></div>
              <div className="row"><span className="muted">Formats</span><span className="spacer" /><strong>{c.types.length ? `${c.types.length} selected` : 'All'}</strong></div>
              <div className="row"><span className="muted">Matching questions</span><span className="spacer" /><strong>{pool.length}</strong></div>
              <div className="row"><span className="muted">Questions</span><span className="spacer" /><strong>{n}</strong></div>
              <div className="row"><span className="muted"><IClock width={14} style={{ verticalAlign: -2 }} /> Duration</span><span className="spacer" /><strong>{c.durationMin} min</strong></div>
              <div className="row"><span className="muted">Randomized</span><span className="spacer" /><strong>{c.shuffle ? 'Yes' : 'No'}</strong></div>
            </div>
            {n < c.count && n > 0 && <p className="small" style={{ marginTop: 10, color: 'var(--amber-600)' }}>Only {n} questions match, so the exam will have {n}.</p>}
            {err && <p className="small" style={{ marginTop: 10, color: 'var(--red-600)' }}>{err}</p>}
            <button className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: 16 }} onClick={start} disabled={!n}><IExam /> Start exam</button>
            <p className="muted small" style={{ marginTop: 10 }}>The timer starts immediately. When it reaches zero, the exam is submitted automatically.</p>
          </div>
        </aside>
      </div>
    </>
  );
}
