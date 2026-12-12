import { useState, type ReactNode } from 'react';
import type { Answer, Question } from '../data';
import { lectureLabel } from '../data';
import { answerText, correctAnswerText, grade, keywordHits, norm } from '../lib/grade';
import { highlight } from './Sql';
import { CatBadge, DiffBadge, TypeBadge } from './ui';
import { ICheck, IX, IGrip, IUp, IDown, IInfo } from './Icons';

interface Props {
  q: Question;
  order?: string[];
  answer?: Answer;
  onChange: (a: Answer) => void;
  reveal: boolean; // show correct/incorrect styling
  locked: boolean;
  header?: ReactNode;
}

const LETTERS = 'ABCDEFGH';

export function QuestionView({ q, order, answer, onChange, reveal, locked, header }: Props) {
  return (
    <div className="card qcard qanim" key={q.id}>
      <div className="qmeta">
        {header}
        <CatBadge lecture={q.lecture} />
        <TypeBadge t={q.type} />
        <DiffBadge d={q.difficulty} />
        <span className="badge b-neutral">{q.topic}</span>
      </div>
      {q.type !== 'fill' && <p className="qtext">{q.question}</p>}
      {q.table && <SampleTableView t={q.table} />}
      {q.code && q.type !== 'code' && <pre className="code">{highlight(q.code)}</pre>}
      <Body q={q} order={order} answer={answer} onChange={onChange} reveal={reveal} locked={locked} />
    </div>
  );
}

function SampleTableView({ t }: { t: NonNullable<Question['table']> }) {
  return (
    <div className="table-wrap">
      <table className="sample">
        {t.name && <caption>Table: {t.name}</caption>}
        <thead><tr>{t.columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
        <tbody>{t.rows.map((r, i) => <tr key={i}>{r.map((v, j) => <td key={j}>{v === null ? 'NULL' : v}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

function Body({ q, order, answer, onChange, reveal, locked }: Omit<Props, 'header'>) {
  switch (q.type) {
    case 'mcq':
    case 'output':
    case 'error':
    case 'scenario': {
      const opts = order ?? q.options;
      const sel = answer?.kind === 'choice' ? answer.value : undefined;
      return (
        <div className="options" role="radiogroup" aria-label="Answer options">
          {opts.map((o, i) => {
            const isSel = sel === o;
            const isCorrect = o === q.options[0];
            const cls = reveal ? (isCorrect ? 'correct' : isSel ? 'wrong' : '') : isSel ? 'selected' : '';
            return (
              <button key={o} type="button" role="radio" aria-checked={isSel} disabled={locked} className={`option ${cls}`}
                onClick={() => onChange({ kind: 'choice', value: o })}>
                <span className="key">{reveal && isCorrect ? <ICheck width={15} /> : reveal && isSel ? <IX width={15} /> : LETTERS[i]}</span>
                <span className={q.optionsAreCode ? 'opt-code' : ''}>{o}</span>
              </button>
            );
          })}
        </div>
      );
    }
    case 'tf': {
      const sel = answer?.kind === 'tf' ? answer.value : undefined;
      return (
        <div className="tf" role="radiogroup" aria-label="True or false">
          {[true, false].map((v) => {
            const isSel = sel === v;
            const cls = reveal ? (v === q.answer ? 'correct' : isSel ? 'wrong' : '') : isSel ? 'selected' : '';
            return (
              <button key={String(v)} type="button" role="radio" aria-checked={isSel} disabled={locked} className={`option ${cls}`}
                onClick={() => onChange({ kind: 'tf', value: v })}>{v ? 'True' : 'False'}</button>
            );
          })}
        </div>
      );
    }
    case 'fill':
    case 'code': {
      const vals = answer?.kind === 'blanks' ? answer.value : q.blanks.map(() => '');
      const set = (i: number, v: string) => { const next = q.blanks.map((_, k) => vals[k] ?? ''); next[i] = v; onChange({ kind: 'blanks', value: next }); };
      const state = (i: number) => (reveal ? (q.blanks[i].some((x) => norm(x) === norm(vals[i] ?? '')) ? 'ok' : 'bad') : '');
      const blank = (n: number, key: string, cls: string) => (
        <input key={key} className={`${cls} ${state(n - 1)}`} aria-label={`Blank ${n}`} value={vals[n - 1] ?? ''} disabled={locked}
          size={Math.max(6, Math.min(22, (vals[n - 1] ?? '').length + 2, Math.max(...q.blanks[n - 1].map((x) => x.length)) + 3))}
          autoComplete="off" autoCapitalize="off" spellCheck={false}
          onChange={(e) => set(n - 1, e.target.value)} />
      );
      if (q.type === 'code') {
        return (
          <>
            <pre className="code">{highlight(q.code!, (n, key) => blank(n, key, 'blank'))}</pre>
            <p className="muted small" style={{ marginTop: 8 }}>Type the missing keyword in each box. Capital letters and extra spaces don't matter.</p>
          </>
        );
      }
      const parts = q.question.split(/(\[\[\d+\]\])/g);
      return (
        <>
          <p className="fill-text">{parts.map((p, i) => { const m = p.match(/^\[\[(\d+)\]\]$/); return m ? blank(Number(m[1]), `f${i}`, 'inline-blank') : <span key={i}>{p}</span>; })}</p>
          <p className="muted small" style={{ marginTop: 6 }}>Capital letters and extra spaces don't matter.</p>
        </>
      );
    }
    case 'short': {
      const v = answer?.kind === 'short' ? answer.value : '';
      return (
        <div style={{ marginTop: 16 }}>
          <label className="sr-only" htmlFor={`sa-${q.id}`}>Your answer</label>
          <textarea id={`sa-${q.id}`} className="input" placeholder="Write your answer in your own words…" value={v} disabled={locked}
            onChange={(e) => onChange({ kind: 'short', value: e.target.value, self: answer?.kind === 'short' ? answer.self : undefined })} />
          <p className="muted small" style={{ marginTop: 6 }}>Short answers are compared with a model answer. After you submit, you mark yourself using the key points.</p>
        </div>
      );
    }
    case 'match': {
      const rights = order ?? [...new Set(q.pairs.map((p) => p[1]))];
      const val = answer?.kind === 'match' ? answer.value : {};
      return (
        <div className="match-grid">
          {q.pairs.map(([l, r]) => {
            const chosen = val[l] ?? '';
            const st = reveal ? (chosen === r ? 'ok' : 'bad') : '';
            return (
              <div key={l} className={`match-row ${st}`}>
                <span className="left">{l}</span>
                <span className="arrow" aria-hidden>→</span>
                <select className="input" aria-label={`Match for ${l}`} value={chosen} disabled={locked}
                  onChange={(e) => onChange({ kind: 'match', value: { ...val, [l]: e.target.value } })}>
                  <option value="">Choose…</option>
                  {rights.map((x) => <option key={x} value={x}>{x}</option>)}
                </select>
                {reveal && chosen !== r && <span className="fix">Correct: {r}</span>}
              </div>
            );
          })}
        </div>
      );
    }
    case 'order':
      return <OrderBody q={q} order={order} answer={answer} onChange={onChange} reveal={reveal} locked={locked} />;
  }
}

function OrderBody({ q, order, answer, onChange, reveal, locked }: Omit<Props, 'header'>) {
  const [drag, setDrag] = useState<number | null>(null);
  const [over, setOver] = useState<number | null>(null);
  if (q.type !== 'order') return null;
  const list = answer?.kind === 'order' ? answer.value : order ?? q.items;
  const move = (from: number, to: number) => {
    if (to < 0 || to >= list.length || from === to) return;
    const next = [...list];
    const [it] = next.splice(from, 1);
    next.splice(to, 0, it);
    onChange({ kind: 'order', value: next });
  };
  const touched = answer?.kind === 'order';
  return (
    <>
      <ol className={`order-list ${locked ? 'order-locked' : ''}`} aria-label="Items to put in order">
        {list.map((it, i) => {
          const st = reveal ? (q.items[i] === it ? 'ok' : 'bad') : '';
          return (
            <li key={it} className={`order-item ${st} ${drag === i ? 'dragging' : ''} ${over === i && drag !== i ? 'over' : ''}`}
              draggable={!locked}
              onDragStart={(e) => { setDrag(i); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', String(i)); }}
              onDragOver={(e) => { e.preventDefault(); setOver(i); }}
              onDragLeave={() => setOver((o) => (o === i ? null : o))}
              onDrop={(e) => { e.preventDefault(); if (drag !== null) move(drag, i); setDrag(null); setOver(null); }}
              onDragEnd={() => { setDrag(null); setOver(null); }}>
              <span className="pos">{i + 1}</span>
              {!locked && <IGrip width={16} className="grip" />}
              <span className="txt">{it}</span>
              {!locked && (
                <span className="mv">
                  <button type="button" aria-label={`Move "${it}" up`} disabled={i === 0} onClick={() => move(i, i - 1)}><IUp width={15} /></button>
                  <button type="button" aria-label={`Move "${it}" down`} disabled={i === list.length - 1} onClick={() => move(i, i + 1)}><IDown width={15} /></button>
                </span>
              )}
            </li>
          );
        })}
      </ol>
      {!locked && (
        <div className="row" style={{ marginTop: 10 }}>
          <span className="muted small">Drag items, or use the arrow buttons.</span>
          {!touched && <button type="button" className="btn btn-ghost btn-sm" onClick={() => onChange({ kind: 'order', value: [...list] })}>Use this order</button>}
          {touched && <span className="badge b-practical"><ICheck width={13} /> Order saved</span>}
        </div>
      )}
    </>
  );
}

/** Feedback panel shown after submitting (practice) or during review. */
export function Feedback({ q, answer, onSelfAssess, reference }: { q: Question; answer?: Answer; onSelfAssess?: (v: 'correct' | 'partial' | 'wrong') => void; reference?: boolean }) {
  const g = reference ? { verdict: 'reference' as const, points: 0 } : grade(q, answer);
  const head =
    g.verdict === 'correct' ? <><ICheck width={20} /> Correct</> :
    g.verdict === 'partial' ? <><IInfo width={20} /> Partly correct ({Math.round(g.points * 100)}%)</> :
    g.verdict === 'pending' ? <><IInfo width={20} /> Compare with the model answer and mark yourself</> :
    g.verdict === 'reference' ? <><IInfo width={20} /> Answer & explanation</> :
    g.verdict === 'unanswered' ? <><IX width={20} /> Not answered</> : <><IX width={20} /> Incorrect</>;
  const cls = g.verdict === 'unanswered' ? 'incorrect' : g.verdict;
  const hits = q.type === 'short' && answer?.kind === 'short' ? keywordHits(q.keywords, answer.value) : [];
  return (
    <div className={`feedback ${cls}`} role="status">
      <div className="fb-head">{head}</div>
      {q.type !== 'short' && g.verdict !== 'correct' && answer && (
        <><div className="small muted">Your answer</div><div className="answer-box">{answerText(q, answer)}</div></>
      )}
      {g.verdict !== 'correct' || q.type === 'short' ? (
        <><div className="small muted">{q.type === 'short' ? 'Model answer' : 'Correct answer'}</div><div className="answer-box">{correctAnswerText(q)}</div></>
      ) : null}
      {q.type === 'short' && (
        <>
          <div className="small muted" style={{ marginTop: 6 }}>A good answer should include:</div>
          <ul className="keypoints">{q.keyPoints.map((k) => <li key={k}>{k}</li>)}</ul>
          {answer?.kind === 'short' && answer.value && (
            <p className="small muted" style={{ marginTop: 8 }}>
              Key terms found in your answer: {hits.length ? hits.join(', ') : 'none'} (a guide only — equivalent wording is fine).
            </p>
          )}
          {onSelfAssess && answer?.kind === 'short' && answer.value.trim() && (
            <div className="self-assess" role="group" aria-label="Mark your answer">
              {(['correct', 'partial', 'wrong'] as const).map((v) => (
                <button key={v} type="button" className={`btn btn-sm ${answer.self === v ? 'btn-navy' : 'btn-ghost'}`} onClick={() => onSelfAssess(v)}>
                  {v === 'correct' ? 'I got it right' : v === 'partial' ? 'Partly right' : 'I got it wrong'}
                </button>
              ))}
            </div>
          )}
        </>
      )}
      {q.type !== 'short' && <p style={{ marginTop: 8 }}>{q.explanation}</p>}
      <div className="src"><span>Source:</span><strong>{lectureLabel(q.lecture)}</strong><span>·</span><span>{q.source}</span><span>·</span><span>{q.topic}</span></div>
    </div>
  );
}
