import { bank } from './builder';

/* ===================== THEORY · LECTURE 1 ===================== */
const t1 = bank('T1');
{
  const { mcq, tf, fill, short, match, order, scenario, code, output, error } = t1;
  const S = 'Theory Lecture 1';
  mcq('Data, information & knowledge', 'easy', 'Which of these is an example of raw DATA (not information)?',
    ['95, Ali, 2025', 'Ali scored 95 in Database Systems in 2025.', 'Ali is an excellent database student.', 'Ali should be given a scholarship.'],
    'Data are raw facts with no context. Adding meaning ("Ali scored 95…") turns it into information; using it with experience for decisions ("excellent student") is knowledge.', `${S} · slide 3`);
  order('Data, information & knowledge', 'easy', 'Arrange the three levels in the order a database environment turns raw facts into value.',
    ['Data', 'Information', 'Knowledge'],
    'Data has no meaning → information gives meaning → knowledge creates value.', `${S} · slide 3`);
  mcq('DBMS components & functions', 'easy', 'According to the lecture, a DBMS acts as an interface between…',
    ['the application program and the data stored in the database', 'the user and the computer hardware only', 'two different operating systems', 'the network and the storage devices'],
    'A DBMS is a program (or group of programs) that works with the operating system and acts as the interface between application programs and the stored data.', `${S} · slide 4`);
  match('File system vs DBMS', 'medium', 'Match each file-system problem with its meaning.',
    [['Data redundancy', 'The same data is stored in several files'],
     ['Data inconsistency', 'One copy is updated but the others are not'],
     ['Data isolation', 'Data is scattered in different files and formats'],
     ['Concurrent access problem', 'Two users updating one file at once can lose data']],
    'These are four of the six file-system problems that led to the DBMS (the others are difficult access and security problems).', `${S} · slide 5`);
  scenario('File system vs DBMS', 'medium', 'A student\'s new address was saved in the Hostel file but not in the Library file, so the two files now disagree. Which problem is this?',
    ['Data inconsistency', 'Data isolation', 'Difficult access', 'Security problem'],
    'Inconsistency = copies of the same data disagree. Redundancy is the repetition that makes this possible.', `${S} · slide 5`);
  tf('File system vs DBMS', 'easy', 'File systems support multiple users better than DBMSs.', false,
    'False — the lecture\'s own exercise answer. File systems have no concurrency; a database system supports many users at the same time.', `${S} · slides 6, 32`);
  fill('DBMS components & functions', 'medium', 'The three main DBMS components are: Data [[1]] Language (DDL), Data Manipulation Language and query facilities (DML/SQL), and software for [[2]] access of the database.',
    [['Definition'], ['controlled']],
    'DBMS components = DDL, DML/SQL and controlled-access software (3). Do not confuse with the 5 database-system components.', `${S} · slide 7`);
  mcq('Database architecture & tiers', 'medium', 'Which list contains the FIVE components of a database system?',
    ['Users, Application, DBMS, Database, Storage', 'DDL, DML, DCL, DQL, TCL', 'Client, Network, Server, Router, Firewall', 'Entity, Attribute, Relationship, Key, Constraint'],
    'Database system components = Users, Application, DBMS, Database, Storage. DBMS components are a different list of 3.', `${S} · slide 21`);
  mcq('DBMS characteristics & DBA', 'medium', 'Which DBMS characteristic means "the database contains metadata (data about data) that describes its structure"?',
    ['Self-describing', 'Data abstraction', 'Multiple views', 'Transaction support'],
    'Self-describing = the database stores metadata about itself. Data abstraction hides how data is stored; transaction support means all-or-nothing operations.', `${S} · slide 10`);
  mcq('DBMS characteristics & DBA', 'medium', '"All operations in a transaction complete successfully, or none do." Which characteristic is this?',
    ['Transaction support', 'Multi-user support', 'Backup & recovery', 'Data sharing'],
    'This is transaction support, one of the 8 DBMS characteristics.', `${S} · slide 10`);
  mcq('DBMS users', 'easy', 'A bank teller who enters transactions every day using pre-defined forms is which type of end user?',
    ['Naive', 'Casual', 'Sophisticated', 'Specialized'],
    'Naive users do repetitive tasks with ready-made applications. Casual users access occasionally; sophisticated users write complex queries; specialized users build special applications.', `${S} · slide 13`);
  mcq('DBMS users', 'medium', 'A data analyst who writes complex SQL queries for reports is a…',
    ['Sophisticated end user', 'Naive end user', 'Casual end user', 'Database administrator'],
    'Sophisticated users know the system well and write complex queries themselves.', `${S} · slide 13`);
  match('DBMS characteristics & DBA', 'medium', 'Match each DBA role with its duty.',
    [['Backup', 'Copy data regularly to prevent loss'], ['Restore', 'Bring data back after a failure'], ['User management', 'Create users and assign privileges'], ['Performance tuning', 'Monitor and optimise speed']],
    'These are four of the DBA\'s eight roles (install DBMS, create database, backup, restore, security, user management, performance tuning, monitoring).', `${S} · slide 11`);
  mcq('Advantages & disadvantages', 'easy', 'Which of these is listed as a DISADVANTAGE of a DBMS?',
    ['If the system fails, all users may lose access', 'Data independence', 'Sharing of data', 'Efficient data access'],
    'Disadvantages: cost, complexity, large size, skilled staff required, failure affects all users. The other three options are advantages.', `${S} · slides 14–15`);
  match('Types of databases', 'medium', 'Match each database type with its description.',
    [['Relational', 'Tables of rows and columns; uses SQL'], ['NoSQL', 'Unstructured or semi-structured data; flexible schema'], ['Distributed', 'Stored across multiple locations'], ['Object-oriented', 'Stores data as objects']],
    'The fifth type in the lecture is Cloud (hosted in the cloud).', `${S} · slide 18`);
  mcq('Database architecture & tiers', 'easy', 'A student installs SQLite on a laptop and practises SQL with no separate server. Which architecture is this?',
    ['1-Tier', '2-Tier', '3-Tier', 'Client–server with an application server'],
    '1-Tier: application, interface and database are all on the same machine (lecture exercise answer).', `${S} · slides 24, 32`);
  scenario('Database architecture & tiers', 'medium', 'A university portal works like this: browser → application server → database server. Why is it NOT 2-Tier?',
    ['Because the client does not talk directly to the database server; an application server sits between them', 'Because it uses a browser instead of a desktop program', 'Because the database is stored in the cloud', 'Because it has more than one user'],
    'In 2-Tier the client communicates directly with the database server. Adding an application server in between makes it 3-Tier (presentation, application, database).', `${S} · slide 26`);
  mcq('Database architecture & tiers', 'medium', 'In the lecture\'s comparison table, which architecture has HIGH security, EXCELLENT performance and HIGH scalability?',
    ['3-Tier', '2-Tier', '1-Tier', 'All three are equal'],
    'Security: Low → Medium → High; performance: Low → Good → Excellent; scalability: Poor → Moderate → High (1 → 2 → 3 tier).', `${S} · slide 25`);
  order('Database architecture & tiers', 'medium', 'Put the 5 steps of a client–server request in order.',
    ['The client sends a request to the database server', 'The request travels over the network', 'The server processes it and accesses the database', 'The server sends the response back through the network', 'The client receives and displays the data'],
    'Clients do not store data directly; the server stores and manages all data.', `${S} · slide 23`);
  short('File system vs DBMS', 'medium', 'Give THREE problems of traditional file systems that led to the development of the DBMS.',
    'Any three of: data redundancy (same data in many files), data inconsistency (copies disagree), data isolation (data scattered in different files/formats), difficult access (custom programs needed to find data), security problems (no proper access control), concurrent access problems (users cannot safely update at the same time).',
    ['Names three valid problems', 'Ideally explains each briefly'], ['redundancy', 'inconsistency', 'isolation', 'access', 'security', 'concurrent'], `${S} · slide 5`);
  tf('Types of databases', 'easy', 'According to the lecture, MySQL is developed by Oracle.', true,
    'The lecture\'s table lists MySQL → Oracle and SQL Server → Microsoft.', `${S} · slide 19`);
}

/* ===================== THEORY · LECTURE 2 ===================== */
const t2 = bank('T2');
{
  const { mcq, tf, fill, short, match, order, scenario, code, output, error } = t2;
  const S = 'Theory Lecture 2';
  mcq('Data modeling & DBLC', 'easy', 'What is a data model?',
    ['A relatively simple, usually graphical, representation of more complex real-world data structures', 'The actual stored collection of structured data', 'A programming language for querying tables', 'A physical storage device for databases'],
    'A data model is an abstraction that helps you understand real-world complexity. The database is the actual stored data (lecture exercise answer).', `${S} · slides 3, 30`);
  order('Data modeling & DBLC', 'medium', 'Arrange the 6 steps of the Database Development Life Cycle (DBLC).',
    ['Requirements', 'Data Modeling', 'Database Design', 'Implementation', 'Testing', 'Maintenance'],
    'Data modeling is the second DBLC step: the bridge between user requirements and database design.', `${S} · slide 5`);
  fill('Building blocks', 'easy', 'The four basic building blocks of all data models are entities, attributes, [[1]] and [[2]].',
    [['relationships', 'relationship'], ['constraints', 'constraint']],
    'Entities, Attributes, Relationships, Constraints.', `${S} · slide 8`);
  mcq('Building blocks', 'easy', 'In the lecture, attributes are described as the equivalent of what in file systems?',
    ['Fields', 'Files', 'Folders', 'Records'],
    'An attribute is a characteristic of an entity; attributes are the equivalent of fields in file systems.', `${S} · slide 9`);
  match('Attribute types', 'medium', 'Match each attribute type with its ER symbol (standard notation used in this lecture).',
    [['Multi-valued', 'Double oval'], ['Derived', 'Dashed oval'], ['Key', 'Underlined name'], ['Composite', 'Oval with sub-ovals']],
    'Standard notation from Lecture 2: double oval = multivalued, dashed oval = derived, underline = key, sub-ovals = composite.', `${S} · slide 11`);
  mcq('Attribute types', 'easy', 'Age calculated from Date of Birth is which type of attribute?',
    ['Derived', 'Composite', 'Multi-valued', 'Key'],
    'A derived attribute is calculated from other attributes (Age from DOB, Total Marks).', `${S} · slide 11`);
  mcq('Relationships & cardinality', 'easy', 'An employee learns many skills and a skill is learned by many employees. What type of relationship is this?',
    ['Many-to-many (M:N)', 'One-to-many (1:M)', 'One-to-one (1:1)', 'Many-to-one (M:1)'],
    'Both sides can have many, so it is M:N (lecture example).', `${S} · slide 13`);
  scenario('Relationships & cardinality', 'medium', 'Each store is managed by one employee, and that manager manages only one store. Which cardinality?',
    ['1:1', '1:M', 'M:N', 'M:1'],
    'This is the lecture\'s 1:1 example (EMPLOYEE manages STORE).', `${S} · slide 13`);
  match('Keys', 'medium', 'Match each key with its rule (Lecture 2 table).',
    [['Primary key', 'Uniquely identifies each record; no NULLs; one per table'], ['Foreign key', 'Refers to the primary key of another table'], ['Candidate key', 'Can uniquely identify records; one is chosen as PK'], ['Composite key', 'Two or more attributes together identify a record']],
    'Example: StudentID + CourseID together form a composite key in CourseRegistration.', `${S} · slide 14`);
  mcq('Relationships & cardinality', 'medium', 'How is a many-to-many relationship implemented in a relational database?',
    ['With an associative (junction) table such as Enrollment(StudentID, CourseID)', 'By putting a list of course IDs in one Student column', 'By merging the two tables into one', 'It cannot be implemented at all'],
    'M:N needs an associative entity/table; the junction table sits on the "many" side of two 1:M relationships.', `${S} · slide 15`);
  mcq('Participation', 'easy', 'Which ER symbol shows TOTAL (mandatory) participation?',
    ['Double line', 'Single line', 'Dashed line', 'Crow\'s foot'],
    'Double line = total (every instance must participate); single line = partial (optional).', `${S} · slide 16`);
  match('Constraints & business rules', 'hard', 'Match each constraint type with its example.',
    [['Domain', 'Age must be between 1 and 100'], ['Entity integrity', 'StudentID cannot be duplicated or empty'], ['Referential integrity', 'DeptID 40 is invalid if Department only has 10, 20, 30'], ['Business rule', 'Employee salary must be greater than zero']],
    'The four constraint types in the lecture: domain, entity integrity, referential integrity, business rules.', `${S} · slide 19`);
  tf('Constraints & business rules', 'easy', 'A business rule is a brief, precise and unambiguous description of a policy, procedure or principle within a specific organization.', true,
    'This is the lecture\'s definition of a business rule.', `${S} · slide 18`);
  short('Constraints & business rules', 'medium', 'How do you identify the entities, attributes, relationships and constraints of a system?',
    'First clearly identify the business rules of the problem domain being modeled. The business rules tell you which entities exist, what attributes describe them, how they are related (and with what cardinality) and what constraints apply.',
    ['Mentions business rules of the problem domain', 'Links rules to entities/relationships/constraints'], ['business rules', 'problem domain'], `${S} · slide 17`);
  mcq('ER diagram symbols', 'easy', 'What does a DIAMOND represent in an ER diagram?',
    ['A relationship', 'An entity', 'An attribute', 'A weak entity'],
    'Rectangle = entity, oval = attribute, diamond = relationship, line = connection.', `${S} · slide 21`);
  mcq('ER diagram symbols', 'medium', 'The Entity Relationship Model (ERM) is mainly used for…',
    ['Communication between database designers and end users during the analysis phase', 'Storing data physically on disk', 'Writing stored procedures', 'Tuning database performance'],
    'The ERM represents structure and constraints and is independent of the DBMS used to implement it.', `${S} · slide 22`);
  mcq('ER diagram symbols', 'medium', 'Which is listed as a common ER design mistake?',
    ['Leaving a many-to-many relationship unresolved', 'Giving every entity a primary key', 'Using one entity for one concept', 'Storing DateOfBirth instead of Age'],
    'Common mistakes: missing PK, duplicate entities, wrong relationships, unresolved M:N, wrong/derived attributes stored. Storing DateOfBirth instead of Age is the fix, not the mistake.', `${S} · slide 26`);
  order('ER to tables', 'medium', 'Order the steps for going from an ER diagram to database tables.',
    ['ER diagram (conceptual view)', 'Each entity becomes a table', 'Each table gets a primary key', 'Relationships are implemented with foreign keys', 'Create the SQL tables'],
    'From ER to tables: diagram → tables → PKs → FKs → SQL schema.', `${S} · slide 27`);
  tf('ER to tables', 'medium', 'In the lecture\'s SQL, Enrollment must be created before Student and Course.', false,
    'False. Enrollment references Student and Course, so those parent tables must be created first.', `${S} · slide 27`);
  tf('Participation', 'medium', 'Cardinality tells you HOW MANY instances can be related; participation tells you whether an instance MUST or MAY participate.', true,
    'This is one of the lecture\'s "often confused" pairs.', `${S} · quick revision`);
}

/* ===================== THEORY · LECTURE 3 ===================== */
const t3 = bank('T3');
{
  const { mcq, tf, fill, short, match, order, scenario, code, output, error } = t3;
  const S = 'Theory Lecture 3';
  order('Database design process', 'easy', 'Arrange the 4 phases of the database design process.',
    ['Requirements analysis', 'Conceptual design (ER model)', 'Logical design (tables)', 'Physical design (storage)'],
    'Logical design maps the ER model to a relational schema; physical design decides types, indexes and storage.', `${S} · slide 4`);
  mcq('Database design process', 'medium', 'Choosing data types and sizes, indexes and storage belongs to which design phase?',
    ['Physical design', 'Logical design', 'Conceptual design', 'Requirements analysis'],
    'Physical design is about how data is stored and accessed: types, indexes, storage, performance and security.', `${S} · slide 4`);
  mcq('ER model', 'easy', 'Which is an advantage of the ER model mentioned in the lecture?',
    ['It is independent of any particular DBMS', 'It automatically creates indexes', 'It replaces the need for SQL', 'It stores data faster'],
    'Five advantages: easy to understand, easy client communication, fewer design mistakes, blueprint before implementation, DBMS-independent.', `${S} · slide 6`);
  tf('ER model', 'easy', 'Entities are the nouns of a system and relationships are the verbs.', true,
    'Exam tip from the lecture.', `${S} · slide 11`);
  mcq('Attribute types', 'medium', 'Which attribute type should NOT be physically stored because it can be calculated?',
    ['Derived (e.g. average_salary)', 'Simple (e.g. phone number)', 'Single-valued (e.g. SSN)', 'Composite (e.g. name)'],
    'Derived attributes are not stored; they are calculated (the slide wording "should be saved" means should NOT be saved).', `${S} · slide 13`);
  match('Attribute types', 'medium', 'Match each combination with its example.',
    [['Simple + single-valued', 'Student ID'], ['Simple + multi-valued', 'Phone numbers'], ['Composite + single-valued', 'Address'], ['Composite + multi-valued', 'Previous addresses']],
    'The four combinations of attribute types from Lecture 3.', `${S} · slide 18`);
  match('Keys', 'medium', 'Match each key type with its definition.',
    [['Super key', 'One or more attributes that together identify an entity'], ['Candidate key', 'A minimal super key'], ['Primary key', 'The candidate key chosen by the designer'], ['Alternate key', 'A candidate key that was not chosen as primary key']],
    'Super ⊇ candidate (minimal) → one chosen = primary → the rest = alternate.', `${S} · slides 21–22`);
  mcq('Keys', 'hard', 'Student(Student_ID, National_ID, Email, Phone, Student_Name, Department_ID). Which of these is a super key but NOT a candidate key?',
    ['{Student_ID, Student_Name}', '{Student_ID}', '{National_ID}', '{Email}'],
    'Adding Student_Name to Student_ID still identifies each student, but it is not minimal (Student_ID alone works), so it is a super key, not a candidate key.', `${S} · slide 26 (worked answer)`);
  mcq('Keys', 'medium', 'In Employee(Employee_ID, Employee_Name, Department_ID), Department_ID refers to Department(Department_ID). Department_ID in Employee is a…',
    ['Foreign key', 'Primary key', 'Alternate key', 'Super key'],
    'A foreign key is an attribute that is a primary key in another entity set.', `${S} · slides 22–23`);
  fill('Keys', 'easy', 'A candidate key is a [[1]] super key: no proper subset of it is a super key.',
    [['minimal']],
    'Candidate key = minimal super key. There can be several.', `${S} · slide 22`);
  match('Keys', 'medium', 'Match each characteristic of a good primary key with a case that VIOLATES it.',
    [['Unique', '101 is used for two students'], ['Not NULL', 'Student_ID = NULL'], ['Short', '2024-STUDENT-000101'], ['Stable / never changes', '101 is later changed to 201']],
    'Five characteristics: unique, not NULL, stable, short, never changes.', `${S} · slide 20`);
  scenario('Referential integrity', 'medium', 'Departments 1–5 exist. Someone inserts an employee with Department_ID = 10. What happens?',
    ['The insert is rejected because department 10 does not exist', 'Department 10 is created automatically', 'The employee is saved with Department_ID = NULL', 'The insert succeeds and the department is fixed later'],
    'Referential integrity: a foreign key value must match an existing primary key in the parent table.', `${S} · slides 23–24`);
  tf('Referential integrity', 'medium', 'Without ON DELETE CASCADE, you cannot delete a parent row that is referenced by child rows.', true,
    'One of the three referential-integrity rules in the lecture.', `${S} · slide 24`);
  short('Referential integrity', 'medium', 'Define referential integrity and give one rule it enforces.',
    'Referential integrity keeps a relationship between two tables valid: a foreign key value in the child table must match an existing primary key value in the parent table. Rules: you cannot insert an FK value that does not exist in the parent; you cannot update a PK value used by child rows; you cannot delete a referenced parent row (unless ON DELETE CASCADE).',
    ['FK in child must match PK in parent', 'Gives one valid rule (insert/update/delete)'], ['foreign key', 'primary key', 'parent', 'child'], `${S} · slide 24`);
  match('Common mistakes', 'medium', 'Match each ER design mistake with its correction.',
    [['ADDRESS drawn as a separate entity', 'Make Address an attribute of STUDENT'], ['Student_Name used as primary key', 'Use a unique ID that never changes'], ['Phone, Mobile Number and Contact_No all listed', 'Keep one clear attribute'], ['"Ali" drawn as an entity box', 'STUDENT is a set of similar objects']],
    'Common mistakes: attributes as entities, names as PKs, forgetting relationships, duplicate attributes, entity vs entity set.', `${S} · slide 28`);
  tf('Attribute types', 'medium', 'Slide 16 of Lecture 3 uses a double oval for a key attribute, which differs from the standard notation (underline) used in Lectures 2 and 4.', true,
    'Lecture 3 slide 16 conflicts with Weeks 2, 4, 5 and 6. The standard notation is: underline = key, double oval = multivalued.', `${S} · slide 16 (lecture check)`);
}

/* ===================== THEORY · LECTURE 4 ===================== */
const t4 = bank('T4');
{
  const { mcq, tf, fill, short, match, order, scenario, code, output, error } = t4;
  const S = 'Theory Lecture 4';
  mcq('Database modeling', 'easy', 'Database modeling is…',
    ['Creating a visual representation of data, its relationships and business rules before building the database', 'Writing SQL queries after the database is built', 'Backing up the database regularly', 'Installing and configuring the DBMS'],
    'Benefits: better understanding, communication, fewer errors, better organization, saves time and cost.', `${S} · slide 3`);
  mcq('Mapping cardinalities', 'medium', 'One entity of set A can be associated with more than one entity of B, but one entity of B with at most one of A. This is…',
    ['One-to-many', 'Many-to-one', 'One-to-one', 'Many-to-many'],
    'That is the lecture\'s definition of one-to-many.', `${S} · slides 7–10`);
  fill('Mapping cardinalities', 'medium', 'Mapping [[1]] is the number of entities in one entity set that can be associated with entities of another set through a relationship set.',
    [['cardinality', 'cardinalities']],
    'Mapping cardinality defines how many associations are possible.', `${S} · slide 5`);
  fill('Mapping cardinalities', 'easy', 'Attributes of a relationship (such as EnrollDate on ENROLLS) are called [[1]] attributes.',
    [['descriptive']],
    'A relationship can have its own attributes, called descriptive attributes.', `${S} · slide 5`);
  scenario('Business rules', 'hard', 'Rules: "Each student can enroll in many courses" and "Each course can have many students". What is the correct cardinality of Student–Course?',
    ['M:N (many-to-many)', '1:N (one-to-many)', 'N:1 (many-to-one)', '1:1'],
    'Always read the rule in both directions. Together the two rules make Student–Course many-to-many.', `${S} · slide 13`);
  match('Attribute notation', 'medium', 'Match each ER notation with what it shows.',
    [['Double ellipse', 'Multivalued attribute'], ['Dashed ellipse', 'Derived attribute'], ['Underlined attribute', 'Key attribute'], ['Ellipses connected to an ellipse', 'Composite attribute']],
    'Lecture 4 uses the standard notation for attributes.', `${S} · slides 13–17`);
  mcq('Attribute notation', 'medium', 'CourseID + SectionNo together uniquely identify a CLASS. This is a…',
    ['Composite key', 'Single key', 'Derived attribute', 'Multivalued attribute'],
    'When two or more attributes together form the key, each is underlined; it is a composite key.', `${S} · slide 17`);
  tf('Attribute notation', 'easy', 'A key attribute can be NULL as long as it is unique.', false,
    'False. Key attribute values are unique and cannot be NULL.', `${S} · slide 17`);
  mcq('M:N junction tables', 'medium', 'The junction table for Student–Course M:N contains…',
    ['The PK of Student as FK, the PK of Course as FK, and any relationship attributes; the two keys together form its PK', 'Only an auto-number ID column', 'All columns of both Student and Course', 'Only the relationship attributes'],
    'Example: ENROLLMENT(StudentID, CourseID, EnrollDate, Grade), PRIMARY KEY (StudentID, CourseID).', `${S} · slide 24`);
  mcq('Strong vs weak entity', 'medium', 'Which statement about a WEAK entity is correct?',
    ['It cannot exist if its owner is deleted', 'It always has its own complete primary key', 'It is drawn with a single rectangle', 'It never takes part in a relationship'],
    'A weak entity depends on its owner, is identified by owner\'s key + partial key, is drawn with a double rectangle and always has an identifying relationship with total participation.', `${S} · slide 26`);
  order('Drawing steps', 'medium', 'Put the 6 steps for drawing an ER diagram in order.',
    ['Identify entities', 'Identify attributes', 'Identify relationships', 'Determine cardinalities', 'Add relationship attributes', 'Review and validate'],
    'Identify → Describe → Relate → Constrain → Review.', `${S} · slide 27`);
  mcq('Relationship notation', 'medium', 'In the university ER diagram, COURSE REQUIRES COURSE (prerequisites) is an example of a…',
    ['Recursive relationship', 'Weak entity', 'Derived attribute', 'Ternary relationship'],
    'A recursive relationship relates an entity to itself.', `${S} · slide 28`);
  mcq('Relationship notation', 'easy', 'In ER relationship notation, when is "N" written on a side?',
    ['When more than one instance can take part', 'When the entity is weak', 'When participation is total', 'When the attribute is derived'],
    'Mark 1 when only one instance takes part and N when more than one can.', `${S} · slides 20–23`);
  short('M:N junction tables', 'hard', 'Why can a many-to-many relationship not be implemented directly with two tables, and what is the solution?',
    'Putting both keys inside one of the two tables would need repeating values (or two primary keys), causing redundancy and update anomalies. The solution is a junction (associative) table that holds the primary key of each entity as a foreign key plus any relationship attributes; the two foreign keys together form its primary key.',
    ['Mentions redundancy / anomalies / repeating values', 'Describes junction table with both FKs as composite PK'], ['junction', 'associative', 'foreign key', 'composite'], `${S} · slide 24`);
  tf('Strong vs weak entity', 'medium', 'Student–Course should be labelled 1:N in the exam because some lecture pictures draw it that way.', false,
    'False. Student–Course is many-to-many (slides 11 and 24); some pictures label it 1:N by mistake.', `${S} · slide 4 (lecture check)`);
  match('Mapping cardinalities', 'medium', 'Match each relationship from the university example with its cardinality.',
    [['Student ENROLLS Course', 'N : N'], ['Instructor TEACHES Course', '1 : N'], ['Student ADVISED_BY Instructor', 'N : 1'], ['Department OFFERS Course', '1 : N']],
    'From the lecture\'s table of relationship sets.', `${S} · slide 11`);
}

export const THEORY_A = [...t1.list, ...t2.list, ...t3.list, ...t4.list];
