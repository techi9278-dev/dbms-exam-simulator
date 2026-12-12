import { bank } from './builder';

/** Extra fill-in-the-blank and harder items, kept per lecture so IDs stay stable. */
const x1 = bank('T1x');
x1.fill('DBMS characteristics & DBA', 'easy', 'Metadata is data about [[1]].', [['data']],
  'A DBMS is self-describing because the database stores metadata about its own structure.', 'Theory Lecture 1 · slide 10');
x1.fill('Database architecture & tiers', 'medium', 'The 3-Tier architecture contains the presentation layer, the [[1]] layer and the database server.', [['application', 'app']],
  'Presentation (browser) → application (app server) → database (database server).', 'Theory Lecture 1 · slide 24');
x1.fill('DBMS users', 'easy', 'The four DBMS user categories are end users, online users, application programmers and the database [[1]].', [['administrator', 'administrator (dba)', 'dba']],
  'The DBA manages and maintains the database system.', 'Theory Lecture 1 · slide 12');

const x2 = bank('T2x');
x2.fill('Data modeling & DBLC', 'medium', 'A problem [[1]] is a clearly defined area in the real world, with a well-defined scope and boundaries, that will be systematically addressed.', [['domain']],
  'Data modeling creates a data model for a determined problem domain.', 'Theory Lecture 2 · slide 3');
x2.fill('Constraints & business rules', 'medium', '[[1]] integrity means every table has a primary key that is unique and not NULL; [[2]] integrity means a foreign key value must match a primary key in the related table.', [['entity'], ['referential']],
  'Often confused pair from Lecture 2.', 'Theory Lecture 2 · slide 19');

const x3 = bank('T3x');
x3.fill('Keys', 'medium', 'Candidate keys other than the primary key are called [[1]] (or secondary) keys.', [['alternate', 'alternative']],
  'If ID is the PK, Reg. No. is an alternate key.', 'Theory Lecture 3 · slide 22');
x3.fill('ER model', 'easy', 'An ER [[1]] is the graphical representation of the ER model using symbols.', [['diagram']],
  'Lecture summary: ER model → entity → attribute → relationship → keys → ER diagram.', 'Theory Lecture 3 · slide 29');

const x4 = bank('T4x');
x4.fill('Relationship notation', 'medium', 'A relationship in which an entity is related to itself (e.g. COURSE REQUIRES COURSE) is called a [[1]] relationship.', [['recursive', 'unary']],
  'Course prerequisites are the lecture\'s recursive example.', 'Theory Lecture 4 · slide 28');

const x5 = bank('T5x');
x5.fill('Relational model terminology', 'easy', 'In the relational model, the number of attributes (columns) is the [[1]] and the number of tuples (rows) is the [[2]].', [['degree'], ['cardinality']],
  'Degree = columns, cardinality = rows.', 'Theory Lecture 5 · slide 32');

const x6 = bank('T6x');
x6.fill('Junction tables & composite keys', 'easy', 'A primary key made of two or more columns, such as (StudentID, CourseID), is a [[1]] primary key.', [['composite']],
  'Only the combination is unique in a junction table.', 'Theory Lecture 6 · slide 32');
x6.output('Relationship mapping', 'hard', 'Mapping example: Employee N : 1 Project. Applying the 1:N rule, which table should hold the foreign key?',
  ['EMPLOYEE holds ProjectID', 'PROJECT holds EmpID', 'A junction table EMP_PROJECT', 'Neither table needs a key'],
  'The FK goes to the many side (Employee). The printed slide shows PROJECT holding EmpID, which contradicts its own diagram (lecture check).', 'Theory Lecture 6 · slide 33 (lecture check)');

const x7 = bank('T7x');
x7.fill('Trivial vs non-trivial', 'medium', 'An FD X → Y is trivial when Y is a [[1]] of X.', [['subset']],
  'Trivial: Y ⊆ X (e.g. {S_ID, Name} → Name).', 'Theory Lecture 7 · slide 15');
x7.output('Reading FDs from tables', 'hard', 'In the advisor table, which dependency is NOT an FD?',
  ['(Department, AdvisorID) → StudentName', 'StudentID → AdvisorID', 'AdvisorID → AdvisorName', 'StudentID → Department'],
  '(CS, A1) appears with Ali and Hiba, so the pair does not determine StudentName.', 'Theory Lecture 7 · slides 12–14 (worked answer)',
  { table: { columns: ['StudentID', 'Name', 'Department', 'AdvisorID', 'AdvisorName'], rows: [[101, 'Ali', 'CS', 'A1', 'Dr. Ahmed'], [102, 'Sara', 'IT', 'A2', 'Dr. Mona'], [103, 'Omar', 'EE', 'A3', 'Dr. Ali'], [104, 'Hiba', 'CS', 'A1', 'Dr. Ahmed'], [105, 'Noor', 'IT', 'A2', 'Dr. Mona'], [106, 'Zaid', 'EE', 'A3', 'Dr. Ali']] } });

const y = bank('P2x');
y.fill('Data types', 'medium', 'In DECIMAL(p,s), p is the total number of digits and s is the number of digits after the [[1]].', [['decimal point', 'point', 'decimal']],
  'DECIMAL(4,2) → max 99.99.', 'Practical Week 2 · data types');
const y3 = bank('P3x');
y3.fill('DELETE & TRUNCATE', 'medium', 'TRUNCATE TABLE is not allowed if the table is referenced by a [[1]] KEY.', [['foreign']],
  'Use DELETE in that case, or remove the reference first.', 'Practical Week 3 · TRUNCATE');
const y5 = bank('P5x');
y5.fill('LIKE', 'easy', 'In LIKE patterns, [[1]] matches any number of characters and [[2]] matches exactly one character.', [['%'], ['_']],
  "'A%' = starts with A; '____' = exactly four characters.", 'Practical Week 5 · LIKE');
const y6 = bank('P6x');
y6.fill('Aggregate functions', 'medium', 'To count only rows where GPA is not NULL, use COUNT([[1]]).', [['gpa']],
  'COUNT(column) skips NULLs; COUNT(*) counts all rows.', 'Practical Week 6 · COUNT');
const y8 = bank('P8x');
y8.fill('Views', 'easy', 'A view is often called a [[1]] table because it stores only a query.', [['virtual']],
  'Querying the view runs its SELECT each time.', 'Practical Week 8 · views');
const y9 = bank('P9x');
y9.fill('Indexes', 'medium', 'A table can have only one [[1]] index, which is usually created automatically by the PRIMARY KEY.', [['clustered']],
  'Non-clustered indexes: many allowed.', 'Practical Week 9 · indexes');
const y11 = bank('P11x');
y11.fill('Triggers', 'medium', 'Inside a trigger, new rows are available in the [[1]] table and removed rows in the [[2]] table.', [['inserted'], ['deleted']],
  'They exist only inside triggers.', 'Practical Week 11 · inserted/deleted');
const y12 = bank('P12x');
y12.fill('Backup', 'easy', 'SQL Server backup files normally use the file extension .[[1]]', [['bak']],
  'Example: UniversityDB.bak.', 'Practical Week 12 · backup');

const fix = (list: ReturnType<typeof bank>['list'], lec: string) => list.map((q) => ({ ...q, lecture: lec }));
export const EXTRA = [
  ...fix(x1.list, 'T1'), ...fix(x2.list, 'T2'), ...fix(x3.list, 'T3'), ...fix(x4.list, 'T4'), ...fix(x5.list, 'T5'),
  ...fix(x6.list, 'T6'), ...fix(x7.list, 'T7'), ...fix(y.list, 'P2'), ...fix(y3.list, 'P3'), ...fix(y5.list, 'P5'),
  ...fix(y6.list, 'P6'), ...fix(y8.list, 'P8'), ...fix(y9.list, 'P9'), ...fix(y11.list, 'P11'), ...fix(y12.list, 'P12'),
];
