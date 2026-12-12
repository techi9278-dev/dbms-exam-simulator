import { useEffect, useRef, useState, type ReactNode } from 'react';
import { DIFF_LABEL, TYPE_LABEL, lectureLabel, lectureById, type Difficulty, type QType } from '../data';

export function useCountUp(target: number, ms = 900) {
  const [v, setV] = useState(0);
  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { setV(target); return; }
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / ms);
      setV(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}

export function Stat({ label, value, suffix = '', sub, dot }: { label: string; value: number; suffix?: string; sub?: ReactNode; dot?: string }) {
  const v = useCountUp(value);
  return (
    <div className="card stat">
      <div className="label">{dot && <span className="dot" style={{ background: dot }} />}{label}</div>
      <div className="value">{v}{suffix}</div>
      {sub && <div className="sub">{sub}</div>}
    </div>
  );
}

export function Progress({ value, lg }: { value: number; lg?: boolean }) {
  const [w, setW] = useState(0);
  useEffect(() => { const t = requestAnimationFrame(() => setW(value)); return () => cancelAnimationFrame(t); }, [value]);
  return <div className={`progress ${lg ? 'lg' : ''}`} role="progressbar" aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={100}><span style={{ width: `${Math.max(0, Math.min(100, w))}%` }} /></div>;
}

export function Ring({ pct, label }: { pct: number; label: string }) {
  const r = 72, c = 2 * Math.PI * r;
  const [p, setP] = useState(0);
  useEffect(() => { const t = setTimeout(() => setP(pct), 60); return () => clearTimeout(t); }, [pct]);
  const shown = useCountUp(pct, 1200);
  return (
    <div className="ring" role="img" aria-label={`${pct}% ${label}`}>
      <svg viewBox="0 0 168 168" width="100%" height="100%">
        <circle className="track" cx="84" cy="84" r={r} />
        <circle className="val" cx="84" cy="84" r={r} strokeDasharray={c} strokeDashoffset={c * (1 - p / 100)}
          style={{ stroke: pct >= 70 ? 'var(--green-600)' : pct >= 50 ? 'var(--amber-600)' : 'var(--red-600)' }} />
      </svg>
      <div className="center"><div><b>{shown}%</b><span>{label}</span></div></div>
    </div>
  );
}

export function Bars({ rows }: { rows: { name: string; pct: number; detail?: string }[] }) {
  const [on, setOn] = useState(false);
  useEffect(() => { const t = setTimeout(() => setOn(true), 80); return () => clearTimeout(t); }, []);
  if (!rows.length) return <p className="muted small">No data yet.</p>;
  return (
    <div className="bars">
      {rows.map((r) => (
        <div className="bar-row" key={r.name} title={r.detail}>
          <span className="name">{r.name}</span>
          <div className="bar"><span className={r.pct >= 70 ? 'good' : r.pct >= 50 ? 'mid' : 'low'} style={{ width: on ? `${r.pct}%` : 0 }} /></div>
          <span className="pct">{r.pct}%</span>
        </div>
      ))}
    </div>
  );
}

export const CatBadge = ({ lecture }: { lecture: string }) => {
  const l = lectureById(lecture);
  return <span className={`badge ${l.category === 'theory' ? 'b-theory' : 'b-practical'}`}>{lectureLabel(lecture)}</span>;
};
export const DiffBadge = ({ d }: { d: Difficulty }) => <span className={`badge b-${d}`}>{DIFF_LABEL[d]}</span>;
export const TypeBadge = ({ t }: { t: QType }) => <span className="badge b-type">{TYPE_LABEL[t]}</span>;

export function Modal({ children, onClose, label }: { children: ReactNode; onClose: () => void; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.querySelector<HTMLElement>('button, [href], input')?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener('keydown', onKey); prev?.focus?.(); };
  }, [onClose]);
  return (
    <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={label} ref={ref}>{children}</div>
    </div>
  );
}

export function PageHead({ eyebrow, title, lead, actions }: { eyebrow?: string; title: string; lead?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="page-head">
      <div>
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
      {actions && <div className="row">{actions}</div>}
    </div>
  );
}

export function Empty({ icon, title, children }: { icon: ReactNode; title: string; children?: ReactNode }) {
  return <div className="card empty">{icon}<h3>{title}</h3>{children}</div>;
}

export const fmtTime = (sec: number) => {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
  return h ? `${h}:${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}` : `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
};
export const pctClass = (p: number) => (p >= 70 ? 'sp-good' : p >= 50 ? 'sp-mid' : 'sp-low');
