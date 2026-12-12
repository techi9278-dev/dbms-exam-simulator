import type { SVGProps } from 'react';

const P = (d: string | string[]) => (p: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    {(Array.isArray(d) ? d : [d]).map((x, i) => <path key={i} d={x} />)}
  </svg>
);

export const IHome = P(['M3 10.5 12 3l9 7.5', 'M5 9.5V21h14V9.5', 'M9.5 21v-6h5v6']);
export const IExam = P(['M9 4h6l1 2h3v15H5V6h3z', 'M9 11h6', 'M9 15h4']);
export const IPractice = P(['M4 19.5V5a2 2 0 0 1 2-2h12v15H6a2 2 0 0 0-2 2z', 'M8 7h7', 'M8 11h5']);
export const IStudy = P(['M2 7l10-4 10 4-10 4z', 'M6 9v5c0 1.5 2.7 3 6 3s6-1.5 6-3V9', 'M22 7v6']);
export const IBank = P(['M4 6h16', 'M4 12h16', 'M4 18h10', 'M18 16l2 2 3-4']);
export const IResults = P(['M4 20V10', 'M10 20V4', 'M16 20v-7', 'M22 20H2']);
export const IMistake = P(['M12 9v4', 'M12 17h.01', 'M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z']);
export const IBookmark = P('M6 3h12v18l-6-4-6 4z');
export const IRevision = P(['M13 2 4 14h7l-1 8 9-12h-7z']);
export const IInfo = P(['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z', 'M12 16v-4', 'M12 8h.01']);
export const IMenu = P(['M3 6h18', 'M3 12h18', 'M3 18h18']);
export const IClose = P(['M6 6l12 12', 'M18 6 6 18']);
export const ICheck = P('M5 12.5l4.5 4.5L19 7');
export const IX = P(['M7 7l10 10', 'M17 7 7 17']);
export const IArrowR = P(['M5 12h14', 'M13 6l6 6-6 6']);
export const IArrowL = P(['M19 12H5', 'M11 6l-6 6 6 6']);
export const IFlag = P(['M5 21V4', 'M5 4h11l-2 4 2 4H5']);
export const IClock = P(['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z', 'M12 7v5l3 2']);
export const ISkip = P(['M5 5l8 7-8 7z', 'M17 5v14']);
export const ISearch = P(['M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z', 'M21 21l-4.3-4.3']);
export const IRetry = P(['M3 12a9 9 0 1 0 3-6.7L3 8', 'M3 3v5h5']);
export const ITrash = P(['M4 7h16', 'M9 7V4h6v3', 'M6 7l1 14h10l1-14']);
export const IUp = P('M6 15l6-6 6 6');
export const IDown = P('M6 9l6 6 6-6');
export const IGrip = P(['M9 6h.01', 'M15 6h.01', 'M9 12h.01', 'M15 12h.01', 'M9 18h.01', 'M15 18h.01']);
export const ISpark = P(['M12 3v4', 'M12 17v4', 'M3 12h4', 'M17 12h4', 'M6 6l2.5 2.5', 'M15.5 15.5 18 18', 'M18 6l-2.5 2.5', 'M8.5 15.5 6 18']);
