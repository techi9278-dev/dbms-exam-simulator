import { Fragment, type ReactNode } from 'react';

const KW = new Set(`SELECT FROM WHERE AND OR NOT IN LIKE BETWEEN IS NULL ORDER BY ASC DESC GROUP HAVING AS DISTINCT TOP INSERT INTO VALUES UPDATE SET DELETE TRUNCATE TABLE DROP CREATE ALTER ADD DATABASE USE GO PRIMARY KEY FOREIGN REFERENCES CONSTRAINT DEFAULT IDENTITY UNIQUE CHECK INT DECIMAL VARCHAR NVARCHAR CHAR DATE DATETIME BIT JOIN INNER LEFT RIGHT FULL OUTER CROSS ON VIEW INDEX CLUSTERED NONCLUSTERED EXEC PROCEDURE BEGIN END OUTPUT DECLARE TRIGGER AFTER INSTEAD OF IF EXISTS ELSE PRINT BACKUP RESTORE TO DISK WITH INIT REPLACE SINGLE_USER MULTI_USER ROLLBACK IMMEDIATE COUNT SUM AVG MAX MIN GETDATE CASCADE`.split(' '));
const TOK = /(--[^\n]*)|('(?:[^']|'')*')|(\b[A-Za-z_][A-Za-z_0-9]*\b)|(\b\d+(?:\.\d+)?\b)/g;

/** Highlights SQL. `renderBlank(n)` is called for each [[n]] marker. */
export function highlight(code: string, renderBlank?: (n: number, key: string) => ReactNode): ReactNode[] {
  const out: ReactNode[] = [];
  const parts = code.split(/(\[\[\d+\]\])/g);
  parts.forEach((part, pi) => {
    const m = part.match(/^\[\[(\d+)\]\]$/);
    if (m) { out.push(renderBlank ? renderBlank(Number(m[1]), `b${pi}`) : <span key={`b${pi}`}>____</span>); return; }
    let last = 0;
    for (const t of part.matchAll(TOK)) {
      const i = t.index ?? 0;
      if (i > last) out.push(<Fragment key={`${pi}-${last}`}>{part.slice(last, i)}</Fragment>);
      const s = t[0];
      const cls = t[1] ? 'cm' : t[2] ? 'str' : t[4] ? 'num' : KW.has(s.toUpperCase()) && s === s.toUpperCase() ? 'kw' : '';
      out.push(cls ? <span key={`${pi}-${i}`} className={cls}>{s}</span> : <Fragment key={`${pi}-${i}`}>{s}</Fragment>);
      last = i + s.length;
    }
    if (last < part.length) out.push(<Fragment key={`${pi}-e`}>{part.slice(last)}</Fragment>);
  });
  return out;
}

export function Code({ code }: { code: string }) {
  return <pre className="code">{highlight(code)}</pre>;
}
