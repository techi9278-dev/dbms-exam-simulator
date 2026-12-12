import { useState } from 'react';
import { PageHead } from '../components/ui';
import { highlight } from '../components/Sql';

type Row = [string, string];
const DEFS: { title: string; src: string; rows: Row[] }[] = [
  { title: 'DBMS & architecture', src: 'Theory Lecture 1', rows: [
    ['Data / Information / Knowledge', 'Raw facts / processed data with meaning / information used for decisions.'],
    ['DBMS', 'Programs that create, process, store, retrieve, control and manage data; the interface between applications and stored data.'],
    ['DBMS components (3)', 'DDL, DML/SQL and query facilities, software for controlled access.'],
    ['Database system components (5)', 'Users, Application, DBMS, Database, Storage.'],
    ['1 / 2 / 3-Tier', 'All on one machine / client talks directly to the DB server / presentation → application server → database.'],
  ] },
  { title: 'Data modeling & ER model', src: 'Theory Lectures 2–4', rows: [
    ['Data model', 'A simple, usually graphical, representation of complex real-world data structures.'],
    ['Building blocks (4)', 'Entities, attributes, relationships, constraints.'],
    ['Business rule', 'A brief, precise, unambiguous description of a policy, procedure or principle in an organization.'],
    ['Constraint types (4)', 'Domain, entity integrity, referential integrity, business rules.'],
    ['Mapping cardinality', 'How many entities of one set can be associated with entities of another set: 1:1, 1:N, N:1, M:N.'],
    ['Participation', 'Total (double line, mandatory) vs partial (single line, optional).'],
    ['ER symbols (standard)', 'Rectangle entity · double rectangle weak entity · oval attribute · double oval multivalued · dashed oval derived · underline key · diamond relationship · double diamond identifying relationship.'],
  ] },
  { title: 'Keys', src: 'Theory Lectures 2–3', rows: [
    ['Super key', 'One or more attributes that together identify an entity.'],
    ['Candidate key', 'A minimal super key; there may be several.'],
    ['Primary key', 'The candidate key chosen by the designer: unique, not NULL, stable, short.'],
    ['Alternate key', 'A candidate key that was not chosen as the primary key.'],
    ['Foreign key', 'An attribute that is the primary key of another table.'],
    ['Referential integrity', 'A foreign key value must match an existing primary key in the parent table.'],
  ] },
  { title: 'Entity sets & relational model', src: 'Theory Lecture 5', rows: [
    ['Strong entity set', 'Has its own primary key; exists independently.'],
    ['Weak entity set', 'No complete key of its own; PK = discriminator + owner\'s PK; total participation in the identifying relationship.'],
    ['Discriminator', 'Partial key of a weak entity set (dashed underline).'],
    ['Relation / tuple / attribute', 'Table / row / column.'],
    ['Domain / degree / cardinality', 'Allowed values / number of columns / number of rows.'],
  ] },
  { title: 'Mapping ER → tables', src: 'Theory Lecture 6', rows: [
    ['Entity', 'Becomes a table.'],
    ['Composite attribute', 'Split into its simple parts (street, city).'],
    ['Multivalued attribute', 'New table with an FK to the parent; PK = (parent PK, value).'],
    ['Weak entity', 'Separate table; PK = owner PK + discriminator; FK not NULL.'],
    ['1:N', 'FK goes on the many side.'],
    ['M:N', 'Junction table whose PK is both entities\' PKs (each also an FK).'],
  ] },
  { title: 'Functional dependency & 1NF', src: 'Theory Lecture 7', rows: [
    ['FD X → Y', 'Same X ⇒ same Y. X = determinant, Y = dependent.'],
    ['Trivial / non-trivial', 'Y ⊆ X (always true) / Y ⊄ X (useful in design).'],
    ['Anomalies (3)', 'Update, insertion, deletion.'],
    ['Normal forms', '1NF atomic values · 2NF no partial dependency · 3NF no transitive dependency · BCNF stronger 3NF.'],
    ['1NF', 'Every cell holds one atomic value; no repeating groups.'],
  ] },
];

const SYNTAX: { title: string; src: string; code: string }[] = [
  { title: 'Database & table', src: 'Practical Week 2', code: 'CREATE DATABASE UniversityDB;\nGO\nUSE UniversityDB;\nGO\nCREATE TABLE Students (\n    StudentID INT IDENTITY(1,1) PRIMARY KEY,\n    FirstName VARCHAR(30) NOT NULL,\n    GPA DECIMAL(4,2) DEFAULT 0,\n    DepartmentID INT,\n    FOREIGN KEY (DepartmentID)\n      REFERENCES Departments(DepartmentID)\n);' },
  { title: 'Insert, update, delete', src: 'Practical Week 3', code: "INSERT INTO Students (FirstName, GPA) VALUES ('Ali', 88.50);\nUPDATE Students SET GPA = 92.50 WHERE StudentID = 1;\nDELETE FROM Students WHERE GPA < 80;\nTRUNCATE TABLE Students;   -- all rows, no WHERE" },
  { title: 'SELECT clause order', src: 'Practical Weeks 4–6', code: 'SELECT [TOP n] [DISTINCT] col, AGG(col) AS Alias\nFROM table\nWHERE row_condition\nGROUP BY col\nHAVING AGG(col) condition\nORDER BY col [ASC|DESC];' },
  { title: 'Filters', src: 'Practical Week 5', code: "WHERE Age BETWEEN 20 AND 22          -- includes both ends\nWHERE Department IN ('IT','Business')\nWHERE FirstName LIKE 'A%'            -- % many, _ one\nWHERE Phone IS NULL                   -- never = NULL" },
  { title: 'JOINs', src: 'Practical Week 7', code: 'SELECT S.FirstName, D.DepartmentName\nFROM Students S\nINNER JOIN Departments D            -- or LEFT / RIGHT / FULL OUTER\n  ON S.DepartmentID = D.DepartmentID;\n-- CROSS JOIN has no ON' },
  { title: 'View · index', src: 'Practical Weeks 8–9', code: 'CREATE VIEW ITStudents AS\nSELECT * FROM Students WHERE DepartmentID = 2;\n\nCREATE NONCLUSTERED INDEX IX_LastName ON Students(LastName);\nEXEC sp_helpindex \'Students\';' },
  { title: 'Stored procedure', src: 'Practical Week 10', code: 'CREATE PROCEDURE StudentCount @Total INT OUTPUT\nAS\nBEGIN\n    SELECT @Total = COUNT(*) FROM Students;\nEND;\n\nDECLARE @Result INT;\nEXEC StudentCount @Result OUTPUT;\nSELECT @Result;' },
  { title: 'Trigger', src: 'Practical Week 11', code: "CREATE TRIGGER trg_InsertStudent ON Students\nAFTER INSERT\nAS\nBEGIN\n    INSERT INTO StudentAudit (StudentID, ActionType, ActionDate)\n    SELECT StudentID, 'INSERT', GETDATE() FROM inserted;\nEND;" },
  { title: 'Backup & restore', src: 'Practical Week 12', code: "BACKUP DATABASE UniversityDB\nTO DISK = 'C:\\SQLBackup\\UniversityDB.bak' WITH INIT;\n\nUSE master;\nALTER DATABASE UniversityDB SET SINGLE_USER WITH ROLLBACK IMMEDIATE;\nRESTORE DATABASE UniversityDB\nFROM DISK = 'C:\\SQLBackup\\UniversityDB.bak' WITH REPLACE;\nALTER DATABASE UniversityDB SET MULTI_USER;" },
];

const FUNCS: Row[] = [
  ['COUNT(*) / COUNT(col)', 'All rows / rows where col is not NULL'], ['SUM(col)', 'Adds values'], ['AVG(col)', 'Average (keeps the column type: INT → whole number)'],
  ['MAX(col) / MIN(col)', 'Highest / lowest value'], ['GETDATE()', 'Current date and time'], ['EXEC sp_help T', 'Shows a table\'s structure'], ['EXEC sp_helpindex \'T\'', 'Lists a table\'s indexes'],
];

const COMPARE: Row[] = [
  ['WHERE vs HAVING', 'Rows before grouping (no aggregates) vs groups after GROUP BY (aggregates allowed).'],
  ['DELETE vs TRUNCATE vs DROP', 'Chosen rows, WHERE allowed vs all rows, table stays vs the whole table.'],
  ['Primary vs foreign key', 'Unique, not NULL, one per table vs refers to another table\'s PK.'],
  ['Composite vs multivalued attribute', 'One value with parts (split columns) vs many values (new table).'],
  ['Strong vs weak entity', 'Own key, independent vs owner\'s key + discriminator, dependent.'],
  ['Degree vs cardinality (relation)', 'Number of columns vs number of rows.'],
  ['Clustered vs non-clustered index', 'Physical order, one per table vs separate structure, many allowed.'],
  ['Procedure vs trigger', 'Run with EXEC, parameters vs runs automatically on INSERT/UPDATE/DELETE.'],
  ['inserted vs deleted', 'New rows / new values vs removed rows / old values (only in triggers).'],
  ['2-Tier vs 3-Tier', 'Client talks directly to the DB server vs through an application server.'],
];

const MISTAKES = [
  'UPDATE or DELETE without WHERE changes every row.',
  'Testing NULL with = NULL instead of IS NULL.',
  'Text without single quotes (WHERE Department = IT).',
  'Comma after the last column in CREATE TABLE.',
  'Aggregate in WHERE instead of HAVING.',
  'A non-aggregated SELECT column missing from GROUP BY.',
  'JOIN without ON (except CROSS JOIN).',
  'Creating a child table (with FK) before its parent.',
  'Forgetting OUTPUT in the EXEC call.',
  'DECIMAL(4,2) holds at most 99.99: 100 or 120 causes an overflow error.',
  'Reading Student–Course as 1:N: two rules in both directions make it M:N.',
  'Using a name or phone number as a primary key.',
];

export default function Revision() {
  const [tab, setTab] = useState<'defs' | 'syntax' | 'compare' | 'mistakes'>('defs');
  return (
    <>
      <PageHead eyebrow="Quick revision" title="Everything to remember, on one page" lead="Compact notes drawn only from your lectures. Read this just before the exam." />
      <div className="seg" role="tablist" aria-label="Revision sections" style={{ marginBottom: 20 }}>
        <button role="tab" aria-pressed={tab === 'defs'} aria-selected={tab === 'defs'} onClick={() => setTab('defs')}>Definitions</button>
        <button role="tab" aria-pressed={tab === 'syntax'} aria-selected={tab === 'syntax'} onClick={() => setTab('syntax')}>SQL syntax & functions</button>
        <button role="tab" aria-pressed={tab === 'compare'} aria-selected={tab === 'compare'} onClick={() => setTab('compare')}>Comparisons</button>
        <button role="tab" aria-pressed={tab === 'mistakes'} aria-selected={tab === 'mistakes'} onClick={() => setTab('mistakes')}>Common mistakes</button>
      </div>
      {tab === 'defs' && (
        <div className="grid g-2 stagger">
          {DEFS.map((d) => (
            <div className="card" key={d.title}>
              <div className="card-title"><h3>{d.title}</h3><span className="badge b-theory">{d.src}</span></div>
              <table className="rev-table"><tbody>{d.rows.map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody></table>
            </div>
          ))}
        </div>
      )}
      {tab === 'syntax' && (
        <>
          <div className="grid g-2 stagger">
            {SYNTAX.map((s) => (
              <div className="card" key={s.title}>
                <div className="card-title"><h3>{s.title}</h3><span className="badge b-practical">{s.src}</span></div>
                <pre className="code" style={{ marginTop: 0 }}>{highlight(s.code)}</pre>
              </div>
            ))}
          </div>
          <div className="card" style={{ marginTop: 16 }}>
            <div className="card-title"><h3>Important functions & commands</h3><span className="badge b-practical">Practical Weeks 2–11</span></div>
            <table className="rev-table"><tbody>{FUNCS.map(([a, b]) => <tr key={a}><td className="mono">{a}</td><td>{b}</td></tr>)}</tbody></table>
          </div>
        </>
      )}
      {tab === 'compare' && (
        <div className="card"><table className="rev-table"><thead><tr><th>Pair</th><th>Difference</th></tr></thead><tbody>{COMPARE.map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody></table></div>
      )}
      {tab === 'mistakes' && (
        <div className="card"><ol style={{ margin: 0, paddingLeft: 22, display: 'grid', gap: 8 }}>{MISTAKES.map((m) => <li key={m}>{m}</li>)}</ol></div>
      )}
    </>
  );
}
