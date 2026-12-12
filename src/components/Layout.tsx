import { useEffect, useState, type ReactNode } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { DpuLogo } from './Logo';
import { useStore } from '../lib/store';
import { IHome, IExam, IPractice, IStudy, IBank, IResults, IMistake, IBookmark, IRevision, IInfo, IMenu, IClose } from './Icons';
import { QMAP } from '../data';

export const CREDIT = 'Designed & Developed by Sakar Luqman Omer';
export const ASSOC = 'An independent student project associated with Duhok Polytechnic University.';
export const DISCLAIMER = 'This project is independently developed and is not an official Duhok Polytechnic University platform.';

export function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  const { bookmarks, progress, active } = useStore();
  const mistakes = Object.entries(progress).filter(([id, p]) => QMAP.has(id) && (p.last === 'incorrect' || p.last === 'partial')).length;

  useEffect(() => { setOpen(false); window.scrollTo({ top: 0 }); }, [loc.pathname]);

  const link = (to: string, label: string, icon: ReactNode, count?: number, end?: boolean) => (
    <NavLink to={to} end={end} className={({ isActive }) => (isActive ? 'active' : '')}>
      {icon}<span>{label}</span>{count ? <span className="count">{count}</span> : null}
    </NavLink>
  );

  return (
    <div className="shell">
      <aside className={`sidebar ${open ? 'open' : ''}`} aria-label="Main navigation">
        <NavLink to="/" className="brand" end>
          <DpuLogo variant="white" size={46} className="brand-logo" />
          <span><span className="brand-name">DBMS EXAM<br />SIMULATOR</span><br /><span className="brand-sub">Duhok Polytechnic University</span></span>
        </NavLink>
        <nav className="nav">
          <span className="nav-label">Overview</span>
          {link('/', 'Dashboard', <IHome />, undefined, true)}
          <span className="nav-label">Examinations</span>
          {link('/exam-center', active.exam ? 'Exam Center · in progress' : 'Exam Center', <IExam />)}
          {link('/practice', 'Practice', <IPractice />)}
          {link('/results', 'Results & Analytics', <IResults />)}
          <span className="nav-label">Learn</span>
          {link('/study', 'Study by Topic', <IStudy />)}
          {link('/bank', 'Question Bank', <IBank />)}
          {link('/revision', 'Quick Revision', <IRevision />)}
          <span className="nav-label">Review</span>
          {link('/mistakes', 'Mistake Review', <IMistake />, mistakes)}
          {link('/bookmarks', 'Bookmarks', <IBookmark />, bookmarks.length)}
          {link('/about', 'About', <IInfo />)}
        </nav>
        <div className="sidebar-foot"><strong>{CREDIT}</strong><br />Independent student project · not an official DPU platform.</div>
      </aside>
      {open && <div className="scrim" onClick={() => setOpen(false)} />}
      <div className="main">
        <header className="topbar">
          <button className="btn btn-ghost icon-btn" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            {open ? <IClose width={20} /> : <IMenu width={20} />}
          </button>
          <DpuLogo size={34} />
          <div><div className="t-name">DBMS Exam Simulator</div><div className="t-sub">Duhok Polytechnic University</div></div>
        </header>
        <main className="content" id="main">
          <div className="page" key={loc.pathname}>{children}</div>
        </main>
        <footer className="footer">
          <div className="f-left">
            <DpuLogo size={38} />
            <div>
              <div><strong>DBMS Exam Simulator</strong> · {CREDIT}</div>
              <div>{ASSOC} {DISCLAIMER}</div>
            </div>
          </div>
          <div>Questions are based on the course's theory and practical lectures.</div>
        </footer>
      </div>
    </div>
  );
}
