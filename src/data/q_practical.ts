import { bank } from './builder';
import type { SampleTable } from './types';

/** The 7-student table used in Practical Weeks 5–6 (and most output questions). */
export const STUDENTS: SampleTable = {
  name: 'Students',
  columns: ['StudentID', 'FirstName', 'LastName', 'Department', 'Age', 'GPA'],
  rows: [
    [1, 'Ali', 'Ahmed', 'Computer Science', 20, 88],
    [2, 'Sara', 'Hassan', 'IT', 21, 91],
    [3, 'Omar', 'Khalid', 'Computer Science', 22, 75],
    [4, 'Lana', 'Mohammed', 'IT', 20, 95],
    [5, 'Ahmed', 'Salim', 'Business', 23, 81],
    [6, 'Noor', 'Ali', 'IT', 19, 90],
    [7, 'Zain', 'Karim', 'Business', 22, 84],
  ],
};
const T = { table: STUDENTS };

/* ---------- Week 1: SQL & SSMS ---------- */
const p1 = bank('P1');
{
  const { mcq, tf, fill, short, match, order, scenario, code, output, error } = p1;
  const S = 'Practical Week 1';
  match('SQL command groups', 'easy', 'Match each SQL command group with its commands.',
    [['DDL', 'CREATE, ALTER, DROP'], ['DML', 'INSERT, UPDATE, DELETE'], ['DCL', 'GRANT, REVOKE'], ['DQL', 'SELECT']],
    'DDL builds structure, DML changes rows, DCL controls permissions, DQL reads data.', `${S} · SQL commands`);
  mcq('SQL command groups', 'easy', 'Which command group does SELECT belong to?',
    ['DQL (Data Query Language)', 'DDL (Data Definition Language)', 'DCL (Data Control Language)', 'DML (Data Manipulation Language)'],
    'SELECT reads data, so it is the Data Query Language.', `${S} · SQL commands`);
  mcq('SQL command groups', 'medium', 'GRANT and REVOKE are used to…',
    ['give or remove permissions', 'add or remove rows', 'create or delete tables', 'start or stop the server'],
    'They are DCL (Data Control Language) commands.', `${S} · SQL commands`);
  scenario('SSMS', 'easy', 'You open SSMS to connect to your local SQL Server Express. Which settings match the lecture?',
    ['Server type: Database Engine · Server name: <ComputerName>\\SQLEXPRESS · Windows Authentication', 'Server type: Analysis Services · Server name: localhost:3306 · SQL login root', 'Server type: Reporting Services · Server name: SQLEXPRESS only · No authentication', 'Server type: Integration Services · Server name: 127.0.0.1 · Google sign-in'],
    'The lecture connects to the Database Engine at <ComputerName>\\SQLEXPRESS with Windows Authentication.', `${S} · SSMS connection`);
  tf('SSMS', 'easy', 'In SSMS you type SQL in a New Query window and run it with Execute (F5).', true,
    'New Query → type SQL → Execute (F5 or Ctrl+E).', `${S} · SSMS`);
  tf('SQL command groups', 'medium', 'CREATE TABLE is a DML command because it creates data.', false,
    'False. CREATE builds structure, so it is DDL. DML is INSERT, UPDATE, DELETE.', `${S} · SQL commands`);
}

/* ---------- Week 2: Databases, data types, constraints ---------- */
const p2 = bank('P2');
{
  const { mcq, tf, fill, short, match, order, scenario, code, output, error } = p2;
  const S = 'Practical Week 2';
  code('CREATE DATABASE & USE', 'easy', 'Create a database and switch to it.',
    '[[1]] DATABASE UniversityDB;\nGO\n[[2]] UniversityDB;\nGO',
    [['CREATE'], ['USE']],
    'CREATE DATABASE makes the database; USE makes it the current database so later tables are created inside it.', `${S} · CREATE DATABASE`);
  mcq('CREATE DATABASE & USE', 'medium', 'What does GO do in SSMS?',
    ['It ends a batch of statements', 'It runs a stored procedure', 'It creates a new table', 'It commits a backup'],
    'GO is a batch separator used by SSMS.', `${S} · CREATE DATABASE`);
  match('Data types', 'medium', 'Match each value with the most suitable SQL Server data type.',
    [['20 (an age)', 'INT'], ['88.75 (a GPA)', 'DECIMAL(4,2)'], ["N'Ali Ahmed' (any language)", 'NVARCHAR(100)'], ['1 = True, 0 = False', 'BIT']],
    'SQL Server has no BOOLEAN; BIT stores 0/1. NVARCHAR stores Unicode text.', `${S} · data types`);
  mcq('Data types', 'hard', 'What is the LARGEST value a DECIMAL(4,2) column can hold?',
    ['99.99', '9999.99', '4.2', '100.00'],
    'p = 4 total digits, s = 2 after the point, so 2 digits remain before the point: max 99.99.', `${S} · data types`);
  tf('Data types', 'easy', 'SQL Server has a BOOLEAN data type for true/false values.', false,
    'False. SQL Server uses BIT (0 = False, 1 = True).', `${S} · data types`);
  fill('Data types', 'medium', 'To store Unicode text in an NVARCHAR column, write the value with the prefix [[1]], for example [[1]]\'Ali\'.',
    [['N']],
    'N\'...\' marks a Unicode string literal.', `${S} · data types`);
  code('Constraints', 'medium', 'Make StudentID an auto-numbered primary key starting at 1 and increasing by 1.',
    'CREATE TABLE Students\n(\n    StudentID INT [[1]](1,1) [[2]] KEY,\n    FirstName VARCHAR(30) NOT NULL\n);',
    [['IDENTITY'], ['PRIMARY']],
    'IDENTITY(start, step) auto-numbers the column; you do not insert a value into it.', `${S} · IDENTITY`);
  error('CREATE TABLE', 'medium', 'Why does this statement fail?',
    ['There is a comma after the last column (GPA DECIMAL(4,2),)', 'VARCHAR needs no length', 'INT cannot be a primary key', 'CREATE TABLE must be lowercase'],
    'Commas go BETWEEN columns. A comma after the last column before ")" is a syntax error.', `${S} · CREATE TABLE`,
    { code: 'CREATE TABLE Students\n(\n    StudentID INT PRIMARY KEY,\n    FirstName VARCHAR(30),\n    GPA DECIMAL(4,2),\n);' });
  match('Constraints', 'medium', 'Match each constraint with what it does.',
    [['PRIMARY KEY', 'Unique and not NULL; identifies each row'], ['NOT NULL', 'The column must always have a value'], ['DEFAULT', 'Supplies a value when none is given'], ['CHECK', 'The value must satisfy a condition']],
    'UNIQUE (no duplicates, NULL allowed) and FOREIGN KEY are the other constraints in Week 2.', `${S} · constraints`);
  scenario('Constraints', 'medium', 'GPA is declared as DECIMAL(4,2) DEFAULT 0. You run INSERT INTO Students(StudentID, FirstName) VALUES (5,\'Noor\'). What is Noor\'s GPA?',
    ['0.00', 'NULL', 'An error is raised', '5'],
    'DEFAULT supplies the value when the column is left out of the INSERT.', `${S} · DEFAULT`);
  error('Constraints', 'medium', 'StudentID is the PRIMARY KEY. What happens with these two inserts?',
    ['The second INSERT fails: duplicate primary key', 'Both rows are inserted', 'The first row is replaced by Sara', 'Both inserts fail'],
    'Violation of PRIMARY KEY constraint: cannot insert duplicate key.', `${S} · PRIMARY KEY`,
    { code: "INSERT INTO Students VALUES (1,'Ali');\nINSERT INTO Students VALUES (1,'Sara');" });
  code('Constraints', 'hard', 'Link Students to Departments with a foreign key.',
    'CREATE TABLE Students\n(\n    StudentID INT PRIMARY KEY,\n    DepartmentID INT,\n    [[1]] KEY (DepartmentID)\n        [[2]] Departments(DepartmentID)\n);',
    [['FOREIGN'], ['REFERENCES']],
    'FOREIGN KEY (col) REFERENCES OtherTable(PKcol). Create Departments first.', `${S} · FOREIGN KEY`);
  mcq('CREATE TABLE', 'easy', 'Which command shows the structure of a table (columns, types, constraints)?',
    ['EXEC sp_help Students;', 'SHOW TABLE Students;', 'DESCRIBE Students;', 'SELECT STRUCTURE FROM Students;'],
    'In SQL Server, EXEC sp_help TableName describes the table.', `${S} · sp_help`);
  order('CREATE DATABASE & USE', 'medium', 'Put these steps in the order you would run them for a new project.',
    ['CREATE DATABASE UniversityDB;', 'USE UniversityDB;', 'CREATE TABLE Departments (...);', 'CREATE TABLE Students (... FOREIGN KEY ...);', 'INSERT INTO Students VALUES (...);'],
    'Create and select the database, create the parent table before the child, then insert data.', `${S} · workflow`);
  short('Constraints', 'medium', 'Explain the difference between a PRIMARY KEY and a UNIQUE constraint.',
    'Both stop duplicate values. A PRIMARY KEY identifies each row, cannot be NULL and there is only one per table. A UNIQUE constraint only forbids duplicates; NULL is allowed and a table can have several UNIQUE columns.',
    ['Both prevent duplicates', 'PK not NULL / one per table', 'UNIQUE allows NULL'], ['NULL', 'one', 'duplicate', 'identifies'], `${S} · constraints`);
}

/* ---------- Week 3: DML ---------- */
const p3 = bank('P3');
{
  const { mcq, tf, fill, short, match, order, scenario, code, output, error } = p3;
  const S = 'Practical Week 3';
  code('INSERT', 'easy', 'Insert two students in one statement.',
    "[[1]] INTO Students\n[[2]] (2,'Sara','Hassan',21,91.20),\n       (3,'Omar','Khalid',22,75.80);",
    [['INSERT'], ['VALUES']],
    'INSERT INTO … VALUES (…), (…) adds several rows at once.', `${S} · INSERT`);
  scenario('INSERT', 'medium', 'Students has columns StudentID, FirstName, LastName, Age, GPA (no defaults). You run INSERT INTO Students (StudentID, FirstName, LastName) VALUES (6,\'Noor\',\'Ali\'). What are Age and GPA?',
    ['NULL and NULL', '0 and 0', 'An error, because all columns must be given', 'Empty strings'],
    'Columns not listed get NULL (or their DEFAULT). NULL means "no value", not 0.', `${S} · INSERT selected columns`);
  match('INSERT', 'medium', 'Match each INSERT problem with the error it causes.',
    [['Inserting StudentID 1 twice', 'Violation of PRIMARY KEY constraint'], ["Inserting 'Twenty' into an INT column", 'Conversion error (wrong data type)'], ['Leaving out a NOT NULL column', 'Cannot insert NULL error'], ['Giving 4 values for 5 columns', 'Column count does not match']],
    'Common INSERT errors from Week 3.', `${S} · INSERT errors`);
  code('UPDATE', 'easy', 'Change Ali\'s GPA (StudentID 1) to 92.50.',
    'UPDATE Students\n[[1]] GPA = 92.50\n[[2]] StudentID = 1;',
    [['SET'], ['WHERE']],
    'UPDATE table SET column = value WHERE condition.', `${S} · UPDATE`);
  error('UPDATE', 'medium', 'The teacher wanted to change only Sara\'s GPA. What is wrong?',
    ['There is no WHERE clause, so every student\'s GPA is changed', 'SET must come before UPDATE', 'GPA cannot be updated', 'The value needs quotes'],
    'No WHERE = every row changes.', `${S} · UPDATE`, { code: 'UPDATE Students\nSET GPA = 94.50;' });
  scenario('UPDATE', 'hard', 'GPA is DECIMAL(4,2) and Lana\'s GPA is 95.10. What happens when you run UPDATE Students SET GPA = GPA + 5;?',
    ['An arithmetic overflow error: 100.10 does not fit in DECIMAL(4,2), so nothing is updated', 'Every GPA increases by 5', 'Only Lana\'s GPA is capped at 99.99', 'Lana\'s row is deleted'],
    'DECIMAL(4,2) holds at most 99.99. The statement fails as a whole (noted as a lecture check in the study guide).', `${S} · UPDATE (lecture check)`);
  code('DELETE & TRUNCATE', 'easy', 'Delete every student whose GPA is below 80.',
    '[[1]] FROM Students\nWHERE GPA [[2]] 80;',
    [['DELETE'], ['<']],
    'DELETE FROM table WHERE condition removes matching rows; the table stays.', `${S} · DELETE`);
  match('DELETE & TRUNCATE', 'medium', 'Match each command with its effect.',
    [['DELETE FROM Students WHERE ...', 'Removes chosen rows; WHERE allowed'], ['TRUNCATE TABLE Students', 'Removes all rows quickly; table stays'], ['DROP TABLE Students', 'Removes the table structure and data'], ['DELETE FROM Students', 'Removes all rows; table stays']],
    'Only DELETE accepts WHERE. DROP removes the table permanently.', `${S} · DELETE/TRUNCATE`);
  tf('DELETE & TRUNCATE', 'medium', 'TRUNCATE TABLE accepts a WHERE clause to remove only some rows.', false,
    'False. TRUNCATE always removes all rows. Use DELETE … WHERE for some rows.', `${S} · TRUNCATE`);
  mcq('DELETE & TRUNCATE', 'medium', 'What is the safest way to check which rows a DELETE will remove?',
    ['Run SELECT * FROM … WHERE … with the same condition first', 'Run TRUNCATE first', 'Run DROP TABLE first', 'Remove the WHERE clause'],
    'Test the condition with SELECT before deleting.', `${S} · DELETE`);
  short('INSERT', 'easy', 'What does NULL mean in a table?',
    'NULL means no value was entered (unknown / missing). It is not 0 and not an empty string.',
    ['No value entered / missing', 'Not 0 or empty text'], ['no value', 'missing', 'not 0', 'empty'], `${S} · NULL`);
  code('UPDATE', 'hard', 'Update emails from a second table (Week 3 JOIN example).',
    'UPDATE s\nSET s.Email = t.NewEmail\nFROM Student s\n[[1]] JOIN TempEmails t\n  [[2]] s.StudentID = t.StudentID;',
    [['INNER'], ['ON']],
    'Only students with a match in TempEmails are updated.', `${S} · UPDATE with JOIN`);
}

/* ---------- Week 4: SELECT ---------- */
const p4 = bank('P4');
{
  const { mcq, tf, fill, short, match, order, scenario, code, output, error } = p4;
  const S = 'Practical Week 4';
  output('SELECT basics', 'easy', 'How many rows does this query return?',
    ['7', '1', '6', '3'], 'SELECT without WHERE returns every row.', `${S} · SELECT`, { ...T, code: 'SELECT FirstName, LastName\nFROM Students;' });
  code('Aliases', 'easy', 'Rename FirstName to "Student Name" in the output.',
    'SELECT FirstName [[1]] [Student Name]\nFROM Students;',
    [['AS']],
    'Use [ ] when the alias contains a space. AS is optional but clearer.', `${S} · aliases`);
  output('DISTINCT', 'easy', 'How many rows does this query return?',
    ['3', '7', '2', '1'], 'Computer Science, IT and Business each appear once.', `${S} · DISTINCT`, { ...T, code: 'SELECT DISTINCT Department\nFROM Students;' });
  output('Expressions', 'easy', 'What is NewScore for Ali?',
    ['93', '88', '5', '440'], 'GPA 88 + 5 = 93. The stored data does not change.', `${S} · calculated columns`, { ...T, code: 'SELECT FirstName, GPA + 5 AS NewScore\nFROM Students;' });
  output('Expressions', 'medium', 'What does the first row show?',
    ['Ali Ahmed', 'AliAhmed', 'Ali + Ahmed', 'Ali'], 'Concatenation joins the parts; the \' \' in the middle adds the space.', `${S} · concatenation`, { ...T, code: "SELECT FirstName + ' ' + LastName AS FullName\nFROM Students;" });
  output('TOP', 'medium', 'Which students are returned?',
    ['Lana, Sara, Noor', 'Ali, Sara, Omar', 'Omar, Ahmed, Zain', 'Lana, Sara, Ali'], 'The three highest GPAs: 95, 91, 90.', `${S} · TOP`, { ...T, code: 'SELECT TOP 3 *\nFROM Students\nORDER BY GPA DESC;' });
  error('TOP', 'medium', 'The goal is "the student with the highest GPA". What is missing?',
    ['ORDER BY GPA DESC — without it the "first" row is not guaranteed', 'A WHERE clause', 'DISTINCT', 'GROUP BY GPA'],
    'TOP returns the first n rows; ORDER BY decides which rows are first.', `${S} · TOP`, { code: 'SELECT TOP 1 *\nFROM Students;' });
  output('Expressions', 'easy', 'What value appears in the Status column for every row?',
    ['Passed', 'NULL', 'Status', 'FirstName'], 'A quoted value is a constant added to every row.', `${S} · constants`, { ...T, code: "SELECT FirstName, 'Passed' AS Status\nFROM Students;" });
  tf('SELECT basics', 'easy', 'SELECT changes the data stored in the table.', false,
    'False. SELECT only reads data.', `${S} · SELECT`);
  fill('SELECT basics', 'easy', 'To return every column, write SELECT [[1]] FROM Students;',
    [['*']], '* means all columns.', `${S} · SELECT`);
  mcq('Aliases', 'medium', 'Which statement about column aliases is correct?',
    ['They rename a column in the output only; the table is unchanged', 'They permanently rename the column', 'They can only be used with numbers', 'They require GROUP BY'],
    'AS gives an output name only.', `${S} · aliases`);
}

/* ---------- Week 5: WHERE & ORDER BY ---------- */
const p5 = bank('P5');
{
  const { mcq, tf, fill, short, match, order, scenario, code, output, error } = p5;
  const S = 'Practical Week 5';
  output('Comparison operators', 'easy', 'Which students are returned?',
    ['Sara, Lana, Noor', 'Sara, Lana', 'Ali, Omar', 'Lana only'], 'All three IT students.', `${S} · WHERE`, { ...T, code: "SELECT FirstName FROM Students\nWHERE Department = 'IT';" });
  output('Comparison operators', 'medium', 'How many rows are returned?',
    ['3', '2', '4', '5'], 'GPA ≥ 90: Sara 91, Lana 95, Noor 90 (90 counts with >=).', `${S} · operators`, { ...T, code: 'SELECT * FROM Students\nWHERE GPA >= 90;' });
  output('Logical operators', 'hard', 'Which students are returned?',
    ['Sara and Lana', 'Lana only', 'Sara, Lana and Noor', 'Noor only'],
    'IT and GPA > 90: Sara (91) and Lana (95). Noor\'s 90 is not > 90. (The slide says "only Lana", but Sara also matches.)', `${S} · AND (lecture check)`, { ...T, code: "SELECT FirstName FROM Students\nWHERE Department = 'IT' AND GPA > 90;" });
  output('BETWEEN & IN', 'medium', 'How many rows are returned?',
    ['5', '3', '4', '2'], 'BETWEEN includes both ends: ages 20, 21, 22, 20, 22 → Ali, Sara, Omar, Lana, Zain.', `${S} · BETWEEN`, { ...T, code: 'SELECT * FROM Students\nWHERE Age BETWEEN 20 AND 22;' });
  output('LIKE', 'medium', 'Which first names are returned?',
    ['Ali, Ahmed', 'Ali, Ahmed, Lana', 'Sara, Lana', 'Ali'], "'A%' = starts with A.", `${S} · LIKE`, { ...T, code: "SELECT FirstName FROM Students\nWHERE FirstName LIKE 'A%';" });
  output('LIKE', 'hard', 'How many rows are returned? (The pattern is four underscores.)',
    ['5', '4', '7', '3'], "_ = exactly one character, so '____' matches 4-letter names: Sara, Omar, Lana, Noor, Zain.", `${S} · LIKE`, { ...T, code: "SELECT FirstName FROM Students\nWHERE FirstName LIKE '____';" });
  output('LIKE', 'medium', "Which names match '%ar%'?",
    ['Sara, Omar', 'Sara only', 'Omar, Zain', 'Sara, Omar, Karim'], "'%ar%' = contains \"ar\" in FirstName: S-ar-a and Om-ar.", `${S} · LIKE`, { ...T, code: "SELECT FirstName FROM Students\nWHERE FirstName LIKE '%ar%';" });
  match('LIKE', 'medium', 'Match each LIKE pattern with its meaning.',
    [["'A%'", 'Starts with A'], ["'%a'", 'Ends with a'], ["'%ar%'", 'Contains ar'], ["'_a%'", 'Second letter is a']],
    '% = any number of characters (even none); _ = exactly one character.', `${S} · LIKE`);
  error('Comparison operators', 'medium', 'Why does this query never return rows with no phone number?',
    ['NULL must be tested with IS NULL, not = NULL', 'Phone needs quotes', 'WHERE cannot use Phone', 'NULL must be written in lowercase'],
    'Use WHERE Phone IS NULL.', `${S} · IS NULL`, { code: 'SELECT * FROM Students\nWHERE Phone = NULL;' });
  code('BETWEEN & IN', 'easy', 'Return IT and Business students using a list.',
    "SELECT * FROM Students\nWHERE Department [[1]] ('IT', 'Business');",
    [['IN']], 'IN is a short way of writing several ORs.', `${S} · IN`);
  code('ORDER BY', 'medium', 'Sort by department A→Z, then highest GPA first within each department.',
    'SELECT * FROM Students\n[[1]] [[2]] Department, GPA [[3]];',
    [['ORDER'], ['BY'], ['DESC']], 'ASC is the default; DESC = largest first.', `${S} · ORDER BY`);
  output('ORDER BY', 'hard', 'Which student is in the FIRST row?',
    ['Zain (Business, 84)', 'Ahmed (Business, 81)', 'Lana (IT, 95)', 'Ali (Computer Science, 88)'],
    'Business sorts first; within Business, GPA DESC puts Zain (84) before Ahmed (81).', `${S} · ORDER BY`, { ...T, code: 'SELECT * FROM Students\nORDER BY Department, GPA DESC;' });
  tf('ORDER BY', 'easy', 'ASC is the default sort order when you do not write ASC or DESC.', true, 'ORDER BY GPA = ORDER BY GPA ASC.', `${S} · ORDER BY`);
  error('ORDER BY', 'medium', 'What is wrong with this query?',
    ['ORDER BY must come after WHERE', 'WHERE cannot use text values', 'DESC must be written before GPA', 'Nothing is wrong'],
    'Clause order: SELECT → FROM → WHERE → ORDER BY.', `${S} · ORDER BY`, { code: "SELECT * FROM Students\nORDER BY GPA DESC\nWHERE Department = 'IT';" });
  code('Comparison operators', 'medium', 'Add a Phone column to an existing table.',
    'ALTER TABLE Students\n[[1]] Phone VARCHAR(20);',
    [['ADD']], 'Existing rows get NULL in the new column.', `${S} · ALTER TABLE`);
  mcq('Logical operators', 'medium', 'Which operator means "not equal" in the lecture?',
    ['<>', '=!', '><', '!=='], '<> is "not equal".', `${S} · operators`);
  short('BETWEEN & IN', 'medium', 'When would you use IN instead of several OR conditions? Give an example.',
    'IN checks whether a value matches any value in a list, so it is a shorter, clearer way of writing several ORs on the same column. Example: WHERE Department IN (\'IT\', \'Business\') instead of WHERE Department = \'IT\' OR Department = \'Business\'.',
    ['IN matches any value in a list', 'Valid example'], ['IN', 'list', 'OR'], `${S} · IN`);
}

/* ---------- Week 6: Aggregates ---------- */
const p6 = bank('P6');
{
  const { mcq, tf, fill, short, match, order, scenario, code, output, error } = p6;
  const S = 'Practical Week 6';
  output('Aggregate functions', 'easy', 'What does this return?', ['7', '6', '604', '3'], 'COUNT(*) counts all rows.', `${S} · COUNT`, { ...T, code: 'SELECT COUNT(*) FROM Students;' });
  output('Aggregate functions', 'easy', 'What does this return?', ['3', '7', '2', '1'], 'Three IT students: WHERE filters first, then COUNT.', `${S} · COUNT with WHERE`, { ...T, code: "SELECT COUNT(*) FROM Students\nWHERE Department = 'IT';" });
  output('Aggregate functions', 'medium', 'What does this return?', ['604', '86.29', '95', '7'], '88+91+75+95+81+90+84 = 604.', `${S} · SUM`, { ...T, code: 'SELECT SUM(GPA) FROM Students;' });
  output('Aggregate functions', 'medium', 'MAX(Age) and MIN(Age) return…', ['23 and 19', '22 and 20', '95 and 75', '23 and 20'], 'Oldest Ahmed (23), youngest Noor (19).', `${S} · MAX/MIN`, { ...T, code: 'SELECT MAX(Age), MIN(Age) FROM Students;' });
  match('Aggregate functions', 'easy', 'Match each aggregate function with what it does.',
    [['COUNT', 'Counts rows'], ['SUM', 'Adds numeric values'], ['AVG', 'Average value'], ['MAX', 'Highest value']],
    'MIN returns the lowest value.', `${S} · aggregate functions`);
  output('GROUP BY', 'medium', 'What is the AverageGPA for IT?', ['92', '91', '92.5', '86.29'], '(91 + 95 + 90) / 3 = 92.', `${S} · GROUP BY`, { ...T, code: 'SELECT Department, AVG(GPA) AS AverageGPA\nFROM Students\nGROUP BY Department;' });
  output('HAVING', 'medium', 'Which department(s) are returned?', ['IT', 'IT and Computer Science', 'Business', 'All three'], 'Averages: Business 82.5, CS 81.5, IT 92. Only IT is above 85.', `${S} · HAVING`, { ...T, code: 'SELECT Department, AVG(GPA)\nFROM Students\nGROUP BY Department\nHAVING AVG(GPA) > 85;' });
  output('HAVING', 'hard', 'What is the Computer Science average in this result?', ['88', '81.5', '75', 'CS is not returned'], 'WHERE removes Omar (75) before grouping, so only Ali (88) remains in CS.', `${S} · WHERE vs HAVING`, { ...T, code: 'SELECT Department, AVG(GPA)\nFROM Students\nWHERE GPA > 80\nGROUP BY Department;' });
  error('HAVING', 'medium', 'Why does this query fail?',
    ['Aggregate functions cannot be used in WHERE; use HAVING after GROUP BY', 'AVG needs two columns', 'GROUP BY must come before FROM', 'Department needs quotes'],
    'WHERE filters rows before grouping; HAVING filters groups and can use aggregates.', `${S} · HAVING`, { code: 'SELECT Department, AVG(GPA)\nFROM Students\nWHERE AVG(GPA) > 85\nGROUP BY Department;' });
  error('GROUP BY', 'hard', 'Why does this query fail?',
    ['FirstName is not in an aggregate and not in GROUP BY', 'COUNT(*) cannot be used with GROUP BY', 'Department must be inside COUNT', 'GROUP BY needs ORDER BY'],
    'Every non-aggregated column in SELECT must appear in GROUP BY.', `${S} · GROUP BY`, { code: 'SELECT Department, FirstName, COUNT(*)\nFROM Students\nGROUP BY Department;' });
  code('HAVING', 'medium', 'Show departments with more than 2 students.',
    'SELECT Department, COUNT(*) AS Total\nFROM Students\n[[1]] [[2]] Department\n[[3]] COUNT(*) > 2;',
    [['GROUP'], ['BY'], ['HAVING']], 'Returns only IT (3 students).', `${S} · HAVING`);
  tf('Aggregate functions', 'medium', 'COUNT(column) counts every row, including rows where that column is NULL.', false,
    'False. COUNT(column) skips NULLs; COUNT(*) counts every row.', `${S} · COUNT`);
  tf('Aggregate functions', 'hard', 'If GPA is an INT column, SQL Server returns AVG(GPA) as a whole number (e.g. 86 instead of 86.29).', true,
    'AVG keeps the column\'s data type. The decimal results appear when GPA is DECIMAL (lecture check).', `${S} · AVG (lecture check)`);
  short('HAVING', 'medium', 'Explain the difference between WHERE and HAVING.',
    'WHERE filters individual rows before grouping and cannot contain aggregate functions. HAVING filters groups after GROUP BY and can use aggregates such as AVG(GPA) > 85.',
    ['WHERE = rows, before grouping', 'HAVING = groups, after grouping', 'Aggregates only in HAVING'], ['rows', 'groups', 'before', 'after', 'aggregate'], `${S} · WHERE vs HAVING`);
  mcq('GROUP BY', 'easy', 'What does GROUP BY do?',
    ['Splits rows into groups and runs the aggregate for each group', 'Sorts the result', 'Removes duplicate rows', 'Joins two tables'],
    'E.g. one average per department.', `${S} · GROUP BY`);
}

/* ---------- Week 7: JOINs ---------- */
const p7 = bank('P7');
{
  const { mcq, tf, fill, short, match, order, scenario, code, output, error } = p7;
  const S = 'Practical Week 7';
  const JS: SampleTable = { name: 'Students', columns: ['StudentID', 'FirstName', 'DepartmentID', 'GPA'], rows: [[1, 'Ali', 1, 88], [2, 'Sara', 2, 91], [3, 'Omar', 1, 75], [4, 'Lana', 2, 95], [5, 'Ahmed', 3, 81]] };
  const JD = 'Departments: (1, Computer Science), (2, IT), (3, Business)';
  match('Outer joins', 'medium', 'Match each JOIN type with what it returns.',
    [['INNER JOIN', 'Only rows that match in both tables'], ['LEFT JOIN', 'All rows of the first (left) table + matches'], ['RIGHT JOIN', 'All rows of the second (right) table + matches'], ['FULL OUTER JOIN', 'All rows from both tables']],
    'Non-matching sides are filled with NULL.', `${S} · JOIN types`);
  code('INNER JOIN', 'easy', 'Show each student with their department name.',
    'SELECT S.FirstName, D.DepartmentName\nFROM Students S\n[[1]] JOIN Departments D\n  [[2]] S.DepartmentID = D.DepartmentID;',
    [['INNER'], ['ON']], 'Aliases S and D shorten the query.', `${S} · INNER JOIN`);
  output('INNER JOIN', 'medium', `${JD}. How many rows does this INNER JOIN return?`,
    ['5', '3', '15', '8'], 'Every student has a matching department, so 5 rows.', `${S} · INNER JOIN`, { table: JS, code: 'SELECT S.FirstName, D.DepartmentName\nFROM Students S\nINNER JOIN Departments D\n  ON S.DepartmentID = D.DepartmentID;' });
  output('CROSS JOIN', 'medium', `${JD}. How many rows does a CROSS JOIN of these tables return?`,
    ['15', '5', '8', '3'], 'Every combination: 5 students × 3 departments = 15.', `${S} · CROSS JOIN`, { table: JS, code: 'SELECT S.FirstName, D.DepartmentName\nFROM Students S\nCROSS JOIN Departments D;' });
  error('INNER JOIN', 'medium', 'What is missing from this JOIN?',
    ['The ON condition that links the tables', 'A GROUP BY clause', 'The word OUTER', 'Quotes around the table names'],
    'Every JOIN (except CROSS JOIN) needs an ON condition.', `${S} · JOIN`, { code: 'SELECT S.FirstName, D.DepartmentName\nFROM Students S\nINNER JOIN Departments D;' });
  scenario('Outer joins', 'hard', 'A new department (4, Law) has no students. Which query still lists Law (with NULL for the student name)?',
    ['FROM Students S RIGHT JOIN Departments D ON S.DepartmentID = D.DepartmentID', 'FROM Students S INNER JOIN Departments D ON S.DepartmentID = D.DepartmentID', 'FROM Students S LEFT JOIN Departments D ON S.DepartmentID = D.DepartmentID', 'FROM Students S CROSS JOIN Departments D WHERE S.DepartmentID = D.DepartmentID'],
    'RIGHT JOIN keeps every row of the right table (Departments). (Illustration added in the study guide.)', `${S} · RIGHT JOIN`, { optionsAreCode: true });
  tf('CROSS JOIN', 'easy', 'A CROSS JOIN needs an ON clause.', false, 'False. CROSS JOIN returns every combination and has no ON.', `${S} · CROSS JOIN`);
  mcq('Multi-table joins', 'medium', 'How many JOINs are needed to combine 4 tables?',
    ['3', '4', '2', '1'], 'N tables → N − 1 JOINs, each with its own ON.', `${S} · three-table join`);
  code('Multi-table joins', 'hard', 'Join Enrollments, Students and Courses.',
    'SELECT S.FirstName, C.CourseName\nFROM Enrollments E\nINNER JOIN Students S\n  ON E.StudentID = S.[[1]]\nINNER JOIN Courses C\n  ON E.CourseID = C.[[2]];',
    [['StudentID'], ['CourseID']], 'Each JOIN matches the foreign key in Enrollments to the primary key it references.', `${S} · three-table join`);
  short('INNER JOIN', 'medium', 'What is a table alias in a JOIN query and why is it used?',
    'A table alias is a short name given to a table in the FROM/JOIN clause (Students AS S, or Students S). It makes JOIN queries shorter and clearer (S.FirstName instead of Students.FirstName). Once given, the alias is used everywhere in that query.',
    ['Short name for a table', 'Makes queries shorter/clearer', 'Must be used consistently'], ['alias', 'short', 'AS'], `${S} · aliases`);
}

/* ---------- Week 8: Views ---------- */
const p8 = bank('P8');
{
  const { mcq, tf, fill, short, match, order, scenario, code, output, error } = p8;
  const S = 'Practical Week 8';
  mcq('Views', 'easy', 'What is a view?',
    ['A virtual table that stores a SELECT query, not data', 'A copy of a table stored on disk', 'A backup file', 'An index on a column'],
    'Each time you query the view, SQL Server runs its query and returns the latest data.', `${S} · views`);
  code('Views', 'easy', 'Create a view of students\' basic information.',
    '[[1]] VIEW StudentBasicInfo\n[[2]]\nSELECT StudentID, FirstName, LastName\nFROM Students;',
    [['CREATE'], ['AS']], 'CREATE VIEW name AS SELECT …', `${S} · CREATE VIEW`);
  output('Views', 'medium', 'Departments: 1 Computer Science, 2 IT, 3 Business. Students: Ali (1), Sara (2), Omar (1), Lana (2), Ahmed (3). What does SELECT * FROM ITStudents return?',
    ['Sara and Lana', 'Ali and Omar', 'All five students', 'Only Ahmed'],
    'The view keeps rows where DepartmentID = 2 (IT).', `${S} · view with WHERE`, { code: 'CREATE VIEW ITStudents\nAS\nSELECT * FROM Students\nWHERE DepartmentID = 2;' });
  tf('Views', 'medium', 'DROP VIEW also deletes the data in the underlying table.', false, 'False. DROP VIEW removes only the view; the table data stays.', `${S} · DROP VIEW`);
  mcq('Views', 'medium', 'Which statement changes the query stored in an existing view?',
    ['ALTER VIEW', 'UPDATE VIEW', 'MODIFY VIEW', 'CHANGE VIEW'], 'ALTER VIEW name AS SELECT … replaces the query.', `${S} · ALTER VIEW`);
  mcq('Views', 'medium', 'Which query lists the views in the current database?',
    ['SELECT * FROM sys.views;', 'SHOW VIEWS;', 'EXEC sp_views;', 'SELECT * FROM VIEWS();'], 'sys.views lists all views. GUI: Object Explorer → Views.', `${S} · listing views`);
  short('Views', 'medium', 'Give two reasons for using views.',
    'Any two of: they simplify complex queries (e.g. save a JOIN once), they improve security by hiding columns, and they let you reuse SQL. Because they store only a query, they always show the latest data.',
    ['Two valid reasons'], ['simplify', 'security', 'hide', 'reuse'], `${S} · views`);
}

/* ---------- Week 9: Indexes ---------- */
const p9 = bank('P9');
{
  const { mcq, tf, fill, short, match, order, scenario, code, output, error } = p9;
  const S = 'Practical Week 9';
  mcq('Indexes', 'easy', 'Why do we create an index?',
    ['To help SQL Server find rows faster', 'To store a backup of the table', 'To enforce a foreign key', 'To rename columns'],
    'Like the index at the back of a book; without one SQL Server reads every row.', `${S} · indexes`);
  match('Indexes', 'medium', 'Match each statement with clustered or non-clustered index.',
    [['Decides the physical order of rows', 'Clustered'], ['Only one per table', 'Clustered'], ['A separate lookup structure pointing to rows', 'Non-clustered'], ['Many allowed per table', 'Non-clustered']],
    'The PRIMARY KEY usually creates the clustered index automatically.', `${S} · clustered vs non-clustered`);
  code('Indexes', 'easy', 'Create a non-clustered index on LastName.',
    'CREATE [[1]] INDEX IX_LastName\n[[2]] Students(LastName);',
    [['NONCLUSTERED'], ['ON']], 'CREATE NONCLUSTERED INDEX name ON table(column).', `${S} · CREATE INDEX`);
  mcq('Indexes', 'medium', 'Which command lists the indexes on the Students table?',
    ["EXEC sp_helpindex 'Students';", 'SHOW INDEX Students;', "EXEC sp_help 'IX_Name';", 'SELECT INDEX FROM Students;'],
    'sp_helpindex lists a table\'s indexes (sys.indexes also works).', `${S} · viewing indexes`);
  scenario('Indexes', 'medium', 'Which column is the WORST candidate for an index according to the lecture?',
    ['Gender (few distinct values)', 'The primary key', 'A foreign key used in JOINs', 'A column used often in WHERE'],
    'Avoid indexes on small tables, frequently updated columns and columns with few distinct values.', `${S} · when to index`);
  tf('Indexes', 'medium', 'Indexes speed up INSERT, UPDATE and DELETE because the index is updated automatically.', false,
    'False. Indexes speed up searches but slow down changes, because the index must be updated too.', `${S} · indexes`);
  code('Indexes', 'easy', 'Remove an index.',
    '[[1]] INDEX IX_Name [[2]] Students;',
    [['DROP'], ['ON']], 'DROP INDEX IndexName ON TableName;', `${S} · DROP INDEX`);
}

/* ---------- Week 10: Stored procedures ---------- */
const p10 = bank('P10');
{
  const { mcq, tf, fill, short, match, order, scenario, code, output, error } = p10;
  const S = 'Practical Week 10';
  mcq('Stored procedures', 'easy', 'A stored procedure is…',
    ['A saved, precompiled set of SQL statements run with EXEC', 'A trigger that runs automatically', 'A virtual table', 'A backup schedule'],
    'Benefits: reusable, faster, easier maintenance, security, less network traffic.', `${S} · procedures`);
  code('Stored procedures', 'easy', 'Create a procedure that returns all students.',
    'CREATE [[1]] GetStudents\nAS\n[[2]]\n    SELECT * FROM Students;\nEND;',
    [['PROCEDURE', 'PROC'], ['BEGIN']], 'Run it with EXEC GetStudents;', `${S} · CREATE PROCEDURE`);
  code('Stored procedures', 'medium', 'Declare an input parameter for the department.',
    'CREATE PROCEDURE StudentFilter\n    [[1]]Department INT\nAS\nBEGIN\n    SELECT * FROM Students\n    WHERE DepartmentID = @Department;\nEND;',
    [['@']], 'Parameters start with @ and have a data type.', `${S} · parameters`);
  output('Stored procedures', 'medium', 'Students: Ali (1, 88.5), Sara (2, 91.2), Omar (1, 75.8), Lana (2, 95.1), Ahmed (3, 81.4). What does EXEC StudentFilter 2, 90 return?',
    ['Sara and Lana', 'Lana only', 'Ali and Omar', 'No rows'],
    'DepartmentID = 2 and GPA ≥ 90: Sara 91.2 and Lana 95.1.', `${S} · parameters`, { code: 'CREATE PROCEDURE StudentFilter\n    @Department INT,\n    @MinimumGPA DECIMAL(4,2)\nAS\nBEGIN\n    SELECT * FROM Students\n    WHERE DepartmentID = @Department\n      AND GPA >= @MinimumGPA;\nEND;' });
  error('Stored procedures', 'hard', 'The procedure has an OUTPUT parameter @Total. Why does @Result stay NULL?',
    ['OUTPUT is missing in the EXEC call', 'DECLARE must come after EXEC', 'INT cannot be an output type', 'SELECT cannot read variables'],
    'Write OUTPUT both in the procedure definition and in the EXEC call: EXEC StudentCount @Result OUTPUT;', `${S} · OUTPUT parameters`, { code: 'DECLARE @Result INT;\nEXEC StudentCount @Result;\nSELECT @Result AS TotalStudents;' });
  tf('Stored procedures', 'easy', 'EXEC StudentByID @ID = 3; and EXEC StudentByID 3; both call the procedure with ID 3.', true, 'Call by name or by position.', `${S} · calling procedures`);
  mcq('Stored procedures', 'medium', 'Which statement deletes a stored procedure?',
    ['DROP PROCEDURE GetStudents;', 'DELETE PROCEDURE GetStudents;', 'REMOVE PROC GetStudents;', 'TRUNCATE PROCEDURE GetStudents;'], 'ALTER changes it; DROP deletes it.', `${S} · DROP PROCEDURE`);
  short('Stored procedures', 'medium', 'Explain what an OUTPUT parameter is and how you read its value.',
    'An OUTPUT parameter sends a value back out of the procedure into a variable. You declare a variable (DECLARE @Result INT;), call the procedure with OUTPUT (EXEC StudentCount @Result OUTPUT;) and then read it (SELECT @Result;).',
    ['Returns a value from the procedure', 'DECLARE variable + EXEC … OUTPUT', 'OUTPUT in both definition and call'], ['OUTPUT', 'DECLARE', 'variable', 'EXEC'], `${S} · OUTPUT parameters`);
}

/* ---------- Week 11: Triggers ---------- */
const p11 = bank('P11');
{
  const { mcq, tf, fill, short, match, order, scenario, code, output, error } = p11;
  const S = 'Practical Week 11';
  mcq('Triggers', 'easy', 'What is a trigger?',
    ['A special procedure that runs automatically on INSERT, UPDATE or DELETE', 'A procedure you run with EXEC', 'A saved SELECT query', 'An index type'],
    'You never EXEC a trigger. Uses: audit logs, enforcing rules, preventing invalid data.', `${S} · triggers`);
  match('Triggers', 'medium', 'What do the inserted and deleted tables contain during an UPDATE?',
    [['inserted', 'The new values'], ['deleted', 'The old values']],
    'INSERT: inserted = new rows, deleted empty. DELETE: inserted empty, deleted = removed rows.', `${S} · inserted/deleted`);
  scenario('Triggers', 'medium', 'You are writing an AFTER DELETE audit trigger. Which table holds the removed students?',
    ['deleted', 'inserted', 'StudentAudit', 'sys.triggers'],
    'Deleted rows are in the deleted table; inserted is empty for a DELETE.', `${S} · inserted/deleted`);
  code('Triggers', 'medium', 'Complete the audit trigger.',
    "CREATE TRIGGER trg_InsertStudent\n[[1]] Students\n[[2]] INSERT\nAS\nBEGIN\n    INSERT INTO StudentAudit (StudentID, ActionType, ActionDate)\n    SELECT StudentID, 'INSERT', GETDATE()\n    FROM [[3]];\nEND;",
    [['ON'], ['AFTER', 'FOR'], ['inserted']],
    'AFTER INSERT runs once the insert is done; new rows are in inserted.', `${S} · AFTER INSERT`);
  mcq('Triggers', 'easy', 'What does GETDATE() return?', ['The current date and time', 'The date the table was created', 'The last backup date', 'The trigger\'s name'], 'Used to fill ActionDate in the audit table.', `${S} · audit table`);
  match('Triggers', 'medium', 'Match each trigger type with its behaviour.',
    [['AFTER INSERT', 'Runs after the row has been inserted'], ['INSTEAD OF INSERT', 'Runs in place of the insert and decides what to do'], ['AFTER DELETE', 'Runs after rows are deleted; reads deleted'], ['AFTER UPDATE', 'Runs after rows change; reads inserted and deleted']],
    'INSTEAD OF triggers can check data and refuse invalid rows.', `${S} · trigger types`);
  tf('Triggers', 'easy', 'A trigger must be started with EXEC.', false, 'False. Triggers run automatically when their event happens.', `${S} · triggers`);
  tf('Triggers', 'hard', 'With GPA DECIMAL(4,2), inserting GPA 120 makes the INSTEAD OF trigger print "Invalid GPA".', false,
    'False in practice: 120 does not fit DECIMAL(4,2) (max 99.99), so an arithmetic overflow error happens before the trigger can check it. A wider column such as DECIMAL(5,2) is needed to see the trigger work (lecture check).', `${S} · INSTEAD OF (lecture check)`);
  short('Triggers', 'medium', 'Describe how an INSTEAD OF INSERT trigger can prevent invalid data.',
    'It runs instead of the real INSERT. Inside it you check the inserted table (e.g. IF EXISTS (SELECT * FROM inserted WHERE GPA > 100)). If the data is invalid you print a message and do not insert; otherwise you insert the rows yourself (INSERT INTO Students SELECT * FROM inserted).',
    ['Runs instead of the insert', 'Checks inserted', 'Inserts only valid rows'], ['INSTEAD OF', 'inserted', 'IF EXISTS'], `${S} · INSTEAD OF`);
}

/* ---------- Week 12: Backup & restore ---------- */
const p12 = bank('P12');
{
  const { mcq, tf, fill, short, match, order, scenario, code, output, error } = p12;
  const S = 'Practical Week 12';
  match('Backup', 'medium', 'Match each backup type with what it copies.',
    [['Full', 'The entire database'], ['Differential', 'Changes since the last full backup'], ['Transaction Log', 'Transaction log records'], ['Copy-Only', 'An independent backup that does not affect the chain']],
    'The course focuses on Full backups.', `${S} · backup types`);
  code('Backup', 'easy', 'Create a full backup file.',
    "[[1]] DATABASE UniversityDB\nTO [[2]] = 'C:\\SQLBackup\\UniversityDB.bak'\nWITH INIT;",
    [['BACKUP'], ['DISK']], 'WITH INIT overwrites an existing backup file.', `${S} · BACKUP DATABASE`);
  order('Restore', 'hard', 'Put the restore steps in the correct order.',
    ['USE master;', 'ALTER DATABASE UniversityDB SET SINGLE_USER WITH ROLLBACK IMMEDIATE;', "RESTORE DATABASE UniversityDB FROM DISK = '...bak' WITH REPLACE;", 'ALTER DATABASE UniversityDB SET MULTI_USER;'],
    'Restore from master, disconnect others, restore with REPLACE, then allow users again.', `${S} · RESTORE DATABASE`);
  scenario('Restore', 'medium', 'RESTORE fails with "Exclusive access could not be obtained". What is the fix?',
    ['ALTER DATABASE … SET SINGLE_USER WITH ROLLBACK IMMEDIATE;', 'Run BACKUP again', 'Use WITH INIT', 'Delete the .bak file'],
    'Someone is connected to the database; SINGLE_USER disconnects them.', `${S} · restore errors`);
  mcq('Restore', 'medium', 'What does WITH REPLACE do in RESTORE DATABASE?',
    ['Allows overwriting the existing database', 'Creates a differential backup', 'Renames the database', 'Deletes the backup file'], 'Run the restore from master, not from the database being restored.', `${S} · RESTORE`);
  tf('Restore', 'medium', 'Restoring a backup brings back a student row that was deleted after the backup was made.', true, 'Restore returns the database to the state it had when the backup was taken.', `${S} · restore`);
  scenario('Restore', 'medium', 'RESTORE fails with "Cannot open backup device". What is the likely cause?',
    ['Wrong file path or no permission on the folder', 'Someone is connected to the database', 'The database is in MULTI_USER mode', 'The table has no primary key'],
    'Check the path and make sure the SQL Server service account can access the folder.', `${S} · restore errors`);
}

/* ---------- Week 13: Mini project ---------- */
const p13 = bank('P13');
{
  const { mcq, tf, fill, short, match, order, scenario, code, output, error } = p13;
  const S = 'Practical Week 13';
  order('Project workflow', 'medium', 'Order the creation of the UniversityDB tables so that every foreign key points to an existing table.',
    ['Departments', 'Instructors', 'Courses', 'Students', 'Enrollments'],
    'Parents first. Courses references Departments and Instructors; Enrollments references Students and Courses. (Students only needs Departments, so it could also come right after Departments.)', `${S} · table order`);
  scenario('Project workflow', 'medium', 'Task: "Count students in every department." Which query is correct?',
    ['SELECT DepartmentID, COUNT(*) AS Total FROM Students GROUP BY DepartmentID;', 'SELECT COUNT(DepartmentID) FROM Students;', 'SELECT DepartmentID, COUNT(*) FROM Students;', 'SELECT * FROM Students ORDER BY DepartmentID;'],
    'Counting per department needs GROUP BY.', `${S} · required queries`, { optionsAreCode: true });
  code('Project workflow', 'hard', 'Task: departments whose average GPA is above 80.',
    'SELECT DepartmentID, AVG(GPA) AS AvgGPA\nFROM Students\nGROUP BY DepartmentID\n[[1]] [[2]](GPA) > 80;',
    [['HAVING'], ['AVG']], 'Filtering on an aggregate needs HAVING.', `${S} · required queries`);
  mcq('Project workflow', 'medium', 'In UniversityDB, which table is the link (junction) table between Students and Courses?',
    ['Enrollments', 'Departments', 'Instructors', 'StudentAudit'], 'Enrollments has FOREIGN KEY (StudentID) and FOREIGN KEY (CourseID).', `${S} · tables`);
  short('Project workflow', 'hard', 'List the main stages of the Week 13 mini project in order.',
    'Create the database (CREATE DATABASE, USE) → create tables with keys, parents first → insert data → write queries (SELECT, WHERE, ORDER BY, aggregates, GROUP BY/HAVING) → JOIN queries → views → indexes → stored procedures → audit table and triggers → full backup in SSMS.',
    ['Database then tables then data', 'Queries/joins', 'Views, indexes, procedures, triggers', 'Backup at the end'], ['database', 'tables', 'views', 'procedures', 'triggers', 'backup'], `${S} · workflow`);
}

export const PRACTICAL = [
  ...p1.list, ...p2.list, ...p3.list, ...p4.list, ...p5.list, ...p6.list, ...p7.list,
  ...p8.list, ...p9.list, ...p10.list, ...p11.list, ...p12.list, ...p13.list,
];
