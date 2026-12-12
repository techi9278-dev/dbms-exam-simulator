import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { QMAP, lectureLabel, type Question } from '../data';
import { useStore } from '../lib/store';
import { useStarters } from '../lib/actions';
import { answerText, correctAnswerText } from '../lib/grade';
import { shuffle } from '../lib/session';
import { QuestionView, Feedback } from '../components/QuestionView';
import { PageHead, Empty, CatBadge, DiffBadge, TypeBadge } from '../components/ui';
import { IMistake, IRetry, IBookmark, ITrash, IPractice } from '../components/Icons';

export function Mistakes() {
  const { progress } = useStore();
  const { practiceIds } = useStarters();
  const ids = Object.entries(progress)
    .filter(([id, p]) => QMAP.has(id) && (p.last === 'incorrect' || p.last === 'partial'))
    .sort((a, b) => b[1].lastAt - a[1].lastAt)
    .map(([id]) => id);

  return (
    <>
      <PageHead eyebrow="Mistake review" title="Questions you got wrong" lead="Your latest answer to each of these was incorrect or only partly correct. Answer one correctly and it leaves this list."
        actions={ids.length > 0 && <button className="btn btn-primary" onClick={() => practiceIds('Retry incorrect questions', ids)}><IRetry /> Retry incorrect questions ({ids.length})</button>} />
      {!ids.length ? (
        <Empty icon={<IMistake />} title="No mistakes to review"><p>Great work — or you haven't started yet. Try <Link to="/practice">Practice</Link> or an <Link to="/exam-center">exam</Link>.</p></Empty>
      ) : (
        <div className="list">
          {ids.map((id) => {
            const q = QMAP.get(id)!;
            const p = progress[id];
            return (
              <div key={id} className="card">
                <div className="row" style={{ gap: 6, marginBottom: 8 }}>
                  <CatBadge lecture={q.lecture} /><TypeBadge t={q.type} /><DiffBadge d={q.difficulty} /><span className="badge b-neutral">{q.topic}</span>
                  <span className="spacer" />
                  <button className="btn btn-ghost btn-sm" onClick={() => practiceIds('Retry one question', [id], false)}><IRetry /> Retry</button>
                </div>
                <p className="qtext">{q.question.replace(/\[\[\d+\]\]/g, '____')}</p>
                {q.code && <pre className="code">{q.code.replace(/\[\[(\d+)\]\]/g, '[ $1 ]')}</pre>}
                <div className="grid g-2" style={{ marginTop: 14, gap: 12 }}>
                  <div className="feedback incorrect" style={{ marginTop: 0 }}><div className="fb-head">My answer</div><div className="answer-box">{answerText(q, p.lastAnswer)}</div></div>
                  <div className="feedback correct" style={{ marginTop: 0 }}><div className="fb-head">{q.type === 'short' ? 'Model answer' : 'Correct answer'}</div><div className="answer-box">{correctAnswerText(q)}</div></div>
                </div>
                <p style={{ marginTop: 12 }}>{q.explanation}</p>
                <p className="small muted" style={{ marginTop: 8 }}>Related lecture: <strong>{lectureLabel(q.lecture)}</strong> · {q.source}</p>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}

export function Bookmarks() {
  const { bookmarks, toggleBookmark } = useStore();
  const { practiceIds } = useStarters();
  const [open, setOpen] = useState<string | null>(null);
  const qs = bookmarks.map((id) => QMAP.get(id)).filter(Boolean) as Question[];
  return (
    <>
      <PageHead eyebrow="Bookmarks" title="Saved questions" lead="Bookmark difficult questions from Practice or the Question Bank and come back to them here."
        actions={qs.length > 0 && <button className="btn btn-primary" onClick={() => practiceIds('Bookmark practice', qs.map((q) => q.id))}><IPractice /> Start bookmark practice</button>} />
      {!qs.length ? (
        <Empty icon={<IBookmark />} title="No bookmarks yet"><p>Use the Bookmark button in <Link to="/practice">Practice</Link> or the <Link to="/bank">Question Bank</Link>.</p></Empty>
      ) : (
        <div className="list">
          {qs.map((q) => <BmItem key={q.id} q={q} open={open === q.id} onToggle={() => setOpen(open === q.id ? null : q.id)} onRemove={() => toggleBookmark(q.id)} />)}
        </div>
      )}
    </>
  );
}

function BmItem({ q, open, onToggle, onRemove }: { q: Question; open: boolean; onToggle: () => void; onRemove: () => void }) {
  const order = useMemo(() => ('options' in q ? shuffle(q.options) : undefined), [q]);
  return (
    <div className="list-item" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
      <div className="row" style={{ alignItems: 'flex-start' }}>
        <div className="li-main">
          <div className="row" style={{ gap: 6 }}><CatBadge lecture={q.lecture} /><span className="badge b-neutral">{q.topic}</span><TypeBadge t={q.type} /></div>
          <p className="li-q">{q.question.replace(/\[\[\d+\]\]/g, '____')}</p>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={onToggle} aria-expanded={open}>{open ? 'Hide answer' : 'Show answer'}</button>
        <button className="btn btn-ghost btn-sm" onClick={onRemove}><ITrash /> Remove bookmark</button>
      </div>
      {open && <div style={{ marginTop: 12 }}><QuestionView q={q} order={order} onChange={() => {}} reveal={'options' in q || q.type === 'tf'} locked /><Feedback q={q} reference /></div>}
    </div>
  );
}
