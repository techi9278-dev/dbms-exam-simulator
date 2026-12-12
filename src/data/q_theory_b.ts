import { bank } from './builder';

/* ===================== THEORY · LECTURE 5 ===================== */
const t5 = bank('T5');
{
  const { mcq, tf, fill, short, match, order, scenario, code, output, error } = t5;
  const S = 'Theory Lecture 5';
  mcq('Entity sets', 'easy', 'An entity set is…',
    ['A collection of similar entities that share the same attributes', 'A single row in a table', 'A relationship between two tables', 'A list of primary keys'],
    'Example: all students form the Student entity set. Benefits: structure, less redundancy, easier management.', `${S} · slide 4`);
  mcq('Strong entity set', 'easy', 'A strong entity set is one that…',
    ['contains enough attributes to uniquely identify all its entities (a primary key exists)', 'depends on another entity to be identified', 'is always drawn with a double rectangle', 'has no attributes'],
    'Strong = own primary key, can exist independently, single rectangle. The PK is underlined.', `${S} · slide 7`);
  match('Strong entity set', 'medium', 'Match each characteristic of a strong entity set with its example.',
    [['Has its own primary key', 'Student_ID, Employee_ID'], ['Can exist independently', 'A student exists even with no course'], ['Represents real-world objects', 'Employee, Product, Customer, Car'], ['Can participate in relationships', 'Student is related to Course through "Enrolled In"']],
    'The four characteristics of a strong entity set.', `${S} · slide 8`);
  scenario('Strong entity set', 'medium', 'Which of these is the BEST choice of primary key for Student?',
    ['Student ID', 'Student Name', 'Phone number', 'Email'],
    'Student ID is unique, rarely changes and is never missing. Names repeat, phone numbers change and can be missing.', `${S} · slides 12, 16`);
  fill('Weak entity set & discriminator', 'easy', 'The partial key of a weak entity set is called the [[1]].',
    [['discriminator']],
    'The discriminator identifies weak entities within one owner and is shown with a dashed underline.', `${S} · slide 19`);
  fill('Weak entity set & discriminator', 'medium', 'Primary key of a weak entity set = [[1]] + primary key of the strong (owner) entity set.',
    [['discriminator', 'partial key', 'the discriminator']],
    'The key is not formed completely by the weak entity set itself.', `${S} · slide 20`);
  output('Weak entity set & discriminator', 'medium', 'Owner EMPLOYEE has PK EmpID. Weak entity DEPENDENT has discriminator DependentName. What is the primary key of DEPENDENT?',
    ['(EmpID, DependentName)', 'DependentName', 'EmpID', '(DependentName, Relationship)'],
    'Weak PK = owner\'s PK + discriminator.', `${S} · slide 22`);
  mcq('Weak entity set & discriminator', 'medium', 'Which statement about a discriminator is correct?',
    ['It distinguishes weak entities that have the same owner, but is not unique by itself', 'It uniquely identifies every record on its own', 'It is used only in strong entity sets', 'It is drawn with a solid underline'],
    'Primary key identifies alone; discriminator only identifies within one owner.', `${S} · slide 21`);
  match('Weak entity set & discriminator', 'medium', 'Match each weak-entity symbol with its meaning.',
    [['Double rectangle', 'Weak entity set'], ['Double diamond', 'Identifying relationship'], ['Double line', 'Connects weak entity set to the relationship'], ['Dashed underline', 'Discriminator']],
    'Weak entity notation from Lecture 5.', `${S} · slide 24`);
  tf('Weak entity set & discriminator', 'easy', 'Total participation always exists in the identifying relationship of a weak entity set.', true,
    'A weak entity must participate in its identifying relationship, so participation is total.', `${S} · slide 24`);
  scenario('Weak entity set & discriminator', 'medium', 'The lecture\'s classification exercise: which of these entities is WEAK?',
    ['Order Item', 'Invoice', 'Customer', 'Department'],
    'Strong: Employee, Department, Invoice, Building, Customer. Weak: Order Item, Apartment, Book Copy.', `${S} · slide 28`);
  match('Relational model terminology', 'medium', 'Match each relational term with its meaning.',
    [['Relation', 'A table'], ['Tuple', 'A row (one record)'], ['Attribute', 'A column'], ['Domain', 'The set of all possible values of an attribute']],
    'Six key terms: relation, tuple, attribute, domain, degree, cardinality.', `${S} · slide 32`);
  output('Relational model terminology', 'medium', 'A STUDENT relation has 4 attributes (StudentID, Name, Department, Email) and 3 tuples. What are its degree and cardinality?',
    ['Degree 4, cardinality 3', 'Degree 3, cardinality 4', 'Degree 7, cardinality 1', 'Degree 12, cardinality 12'],
    'Degree = number of columns; cardinality = number of rows.', `${S} · slide 32`);
  tf('Relational model terminology', 'medium', 'In the relational model, "cardinality" (number of tuples) means the same thing as relationship cardinality such as 1:N.', false,
    'False. Table cardinality = number of rows; relationship cardinality = 1:1, 1:N, M:N. They are different ideas.', `${S} · slide 32`);
  mcq('Characteristics of relations', 'medium', 'Which is NOT a characteristic of a relation in the relational model?',
    ['A cell may hold several values if they are separated by commas', 'Each relation has a distinct name', 'No two attributes in a relation have the same name', 'There are no duplicate tuples'],
    'Each tuple has exactly one value for each attribute; two names in one cell is wrong.', `${S} · slides 36–37`);
  tf('Characteristics of relations', 'easy', 'According to slide 39, the order of rows and the order of columns in a relation do not matter.', true,
    'Slide 39 lists: no duplicate rows, unique column names, row order does not matter, column order does not matter.', `${S} · slide 39`);
  match('Advantages & disadvantages', 'medium', 'Classify each point as an advantage or disadvantage of the relational model.',
    [['Joins can be expensive on large tables', 'Disadvantage'], ['Supports SQL for powerful querying', 'Advantage'], ['Complex queries are hard to write', 'Disadvantage'], ['Reduces redundancy', 'Advantage']],
    'Disadvantages: expensive joins, complex to manage, complex queries, scalability challenges.', `${S} · slides 31, 37–38`);
  scenario('Participation constraints', 'hard', 'Business rule: "Every student must enroll in at least one course; some courses may have no enrollments." How is this drawn?',
    ['Double line on the Student side, single line on the Course side', 'Single line on both sides', 'Double line on both sides', 'Single line on the Student side, double line on the Course side'],
    'Double line = total (every student participates); single line = partial. Participation depends on the business rule.', `${S} · slides 13–15`);
  short('Weak entity set & discriminator', 'medium', 'Explain how an apartment (weak entity) is identified using the lecture\'s Building example.',
    'An apartment cannot be identified by its door number alone, because other buildings have the same door numbers. Its key is BuildingNo (the owner\'s primary key) + DoorNo (the discriminator), e.g. (101, 02) is door 02 in building 101. If building 101 is removed, its apartments no longer exist.',
    ['Door number alone is not unique', 'Key = owner PK + discriminator', 'Apartment depends on the building'], ['BuildingNo', 'DoorNo', 'discriminator', 'owner'], `${S} · slides 22, 25–26`);
}

/* ===================== THEORY · LECTURE 6 ===================== */
const t6 = bank('T6');
{
  const { mcq, tf, fill, short, match, order, scenario, code, output, error } = t6;
  const S = 'Theory Lecture 6';
  mcq('Why mapping', 'easy', 'Why do we need to map an ER diagram to the relational model?',
    ['A DBMS cannot execute ER diagrams; it works with tables', 'ER diagrams are faster than tables', 'Mapping removes the need for primary keys', 'SQL can only read diagrams'],
    'Mapping converts the conceptual design into a relational schema that can be implemented with SQL.', `${S} · slide 3`);
  order('Lifecycle', 'medium', 'Arrange the stages of the lifecycle in which mapping is stage 4.',
    ['Requirements', 'Requirement analysis', 'ER diagram', 'Mapping', 'Relational schema', 'Normalization', 'SQL implementation'],
    'Mapping (stage 4) converts the ER diagram into tables.', `${S} · slide 5`);
  match('Lifecycle', 'easy', 'Match each ER model item with what it becomes in the relational model.',
    [['Entity', 'Table'], ['Attribute', 'Column'], ['Relationship', 'Foreign key'], ['Identifier', 'Primary key']],
    'Also: a record (entity instance) becomes a row.', `${S} · slide 6`);
  scenario('Composite & multivalued attributes', 'medium', 'CUSTOMER has a composite attribute address = street + city. How is it mapped?',
    ['customer(customer_id, customer_name, street, city)', 'customer(customer_id, customer_name, address)', 'A separate table customer_address(customer_id, address)', 'address becomes the primary key'],
    'Composite attributes map using only their simple component attributes.', `${S} · slide 12`);
  scenario('Composite & multivalued attributes', 'medium', 'CUSTOMER has a multivalued attribute hobbies. How is it mapped?',
    ['A separate table customer_hobbies(customer_id, hobbies) with customer_id as a foreign key', 'A hobbies column holding "Reading, Football"', 'Columns hobby1, hobby2, hobby3', 'It is ignored'],
    'A multivalued attribute becomes a separate relation with a foreign key to the parent entity.', `${S} · slides 7, 15`);
  code('Composite & multivalued attributes', 'hard', 'Complete the table for the multivalued attribute hobbies.',
    'CREATE TABLE customer_hobbies (\n  customer_id INT,\n  hobbies VARCHAR(50),\n  PRIMARY KEY (customer_id, [[1]]),\n  [[2]] KEY (customer_id) REFERENCES customer(customer_id)\n);',
    [['hobbies'], ['FOREIGN']],
    'The PK of the hobbies table is (customer_id, hobbies) together, and customer_id is also a foreign key.', `${S} · slide 15`);
  tf('Composite & multivalued attributes', 'medium', 'A composite attribute holds many values and needs a new table; a multivalued attribute is one value with parts that is split into columns.', false,
    'False — it is the other way round. Composite = one value with parts (split into columns); multivalued = many values (new table).', `${S} · quick revision`);
  fill('Weak entities', 'medium', 'When a weak entity is mapped, its primary key = discriminator of the weak entity + [[1]] key of the identifying (strong) entity.',
    [['primary']],
    'Example: apartment PK = (door_no, building_no).', `${S} · slide 18`);
  tf('Weak entities', 'medium', 'The foreign key in a mapped weak entity table should allow NULL.', false,
    'False. The foreign key in a weak entity must not allow NULL; a weak entity cannot exist without its owner.', `${S} · slide 21`);
  match('Relationship mapping', 'medium', 'Match each relationship type with its mapping rule.',
    [['1:N', 'PK of the one side becomes FK on the many side'], ['M:N', 'New relation whose PK is both entities\' PKs'], ['Multivalued attribute', 'New table with FK to the parent'], ['Composite attribute', 'Separate columns for its parts']],
    'Core mapping rules from Lecture 6.', `${S} · slides 8, 23`);
  scenario('Relationship mapping', 'medium', 'Customer (1) submits Order (N). Where does the foreign key go?',
    ['customer_id goes into the order table', 'order_id goes into the customer table', 'Both tables get each other\'s key', 'A junction table is required'],
    'In 1:N the FK goes to the many side. If Order_ID were stored in Customer, a customer could have only one order.', `${S} · slides 28–29`);
  output('Junction tables & composite keys', 'medium', 'student(stu_id, name) N:N course(course_id, title) through enrolled, which has attribute mark. What is the primary key of enrolled?',
    ['(stu_id, course_id)', 'mark', 'stu_id', '(stu_id, mark)'],
    'stu_id + course_id = composite PK; each is also an FK. The relationship attribute mark goes in the new table.', `${S} · slide 30`);
  short('Junction tables & composite keys', 'medium', 'Why is StudentID alone not enough as the primary key of an enrollment (junction) table?',
    'Because a student takes many courses, so the same StudentID appears in many rows. CourseID alone also repeats (a course has many students). Only the combination (StudentID, CourseID) is unique, so the composite primary key is both columns together.',
    ['StudentID repeats', 'CourseID repeats', 'Combination is unique'], ['composite', 'StudentID', 'CourseID', 'unique'], `${S} · slides 32–33`);
  mcq('Junction tables & composite keys', 'medium', 'Putting a list of courses inside the Students table instead of using a junction table causes…',
    ['Repeating groups (violating 1NF), redundancy and update anomalies', 'Faster joins', 'Better referential integrity', 'Smaller storage'],
    'A junction table stores each fact once and resolves M:N into two 1:N relationships.', `${S} · slide 31`);
  match('Strong entities', 'medium', 'Match each common strong-entity mapping mistake with its fix.',
    [['Composite Address kept in one column', 'Street, City, Country columns'], ['No primary key', 'Define one, e.g. Emp_ID'], ['"Reading, Football" in one Hobbies cell', 'A separate Student_Hobby table'], ['Phone numbers in one cell', 'Student_Phone(Student_ID, Phone_Number)']],
    'Composite → split; multivalued → separate table; every table needs a PK.', `${S} · slides 13, 17`);
  tf('Relationship mapping', 'hard', 'The Lecture 6 slides are consistent about which side of a 1:1 relationship gets the foreign key.', false,
    'False. Slides 23 and 27 say the optional side; slide 25 says the mandatory (total participation) side, which is the usual textbook rule because the FK is then never NULL.', `${S} · slides 23, 25, 27 (lecture check)`);
}

/* ===================== THEORY · LECTURE 7 ===================== */
const t7 = bank('T7');
{
  const { mcq, tf, fill, short, match, order, scenario, code, output, error } = t7;
  const S = 'Theory Lecture 7';
  fill('Functional dependency', 'easy', 'In the FD X → Y, X is called the [[1]] and Y is called the [[2]].',
    [['determinant'], ['dependent']],
    '"X functionally determines Y": same X ⇒ same Y.', `${S} · slide 5`);
  mcq('Functional dependency', 'easy', 'X → Y means…',
    ['If two tuples have the same X value, they must have the same Y value', 'If two tuples have the same Y value, they must have the same X value', 'X and Y are always equal', 'X is a foreign key of Y'],
    'FD rule: if T1.X = T2.X then T1.Y = T2.Y.', `${S} · slide 6`);
  output('Reading FDs from tables', 'medium', 'Using the table, which dependency HOLDS?',
    ['A → B', 'A → C', 'B → C', 'None of them'],
    'Rows 1 and 2 have the same A (10) and the same B (X), so A → B holds. A → C fails (same A, C is 100 and 200).', `${S} · slide 7`,
    { table: { columns: ['Tuple', 'A', 'B', 'C'], rows: [[1, 10, 'X', 100], [2, 10, 'X', 200], [3, 20, 'Y', 300]] } });
  output('Reading FDs from tables', 'hard', 'Which dependency is NOT an FD in this table?',
    ['Name → S_ID', 'S_ID → Name', 'S_ID → Marks', '{S_ID, Name} → Marks'],
    'Name "a" appears with S_ID 1 and 3, so Name does not determine S_ID. Every S_ID appears once, so S_ID determines everything.', `${S} · slide 7`,
    { table: { columns: ['S_ID', 'Name', 'Marks', 'Dept', 'Course'], rows: [[1, 'a', 78, 'CS', 'C1'], [2, 'b', 60, 'EE', 'C1'], [3, 'a', 78, 'CS', 'C2'], [4, 'b', 60, 'EE', 'C3'], [5, 'c', 80, 'IT', 'C3'], [6, 'd', 80, 'EC', 'C2']] } });
  output('Reading FDs from tables', 'hard', 'In the same table, why is Dept → Course NOT an FD?',
    ['Because CS appears with courses C1 and C2', 'Because Dept is not the primary key', 'Because Course has repeated values', 'Because EE appears twice'],
    'Same determinant value (CS) gives different dependent values (C1, C2).', `${S} · slide 7`,
    { table: { columns: ['S_ID', 'Name', 'Marks', 'Dept', 'Course'], rows: [[1, 'a', 78, 'CS', 'C1'], [2, 'b', 60, 'EE', 'C1'], [3, 'a', 78, 'CS', 'C2'], [4, 'b', 60, 'EE', 'C3'], [5, 'c', 80, 'IT', 'C3'], [6, 'd', 80, 'EC', 'C2']] } });
  tf('Functional dependency', 'medium', 'A determinant must always be the primary key.', false,
    'False. Example: Department → HOD holds, yet Department is not the PK.', `${S} · slide 8`);
  scenario('Functional dependency', 'medium', 'Which of these is a VALID functional dependency?',
    ['CourseID → CourseName', 'EmployeeName → Salary', 'City → PostalCode', 'Department → StudentName'],
    'An ID identifies one course. Names repeat with different salaries, a city has many postal codes, a department has many students.', `${S} · slides 9–11`);
  match('Trivial vs non-trivial', 'medium', 'Classify each dependency.',
    [['StudentID → StudentID', 'Trivial'], ['StudentID → StudentName', 'Non-trivial'], ['{S_ID, Name} → Name', 'Trivial'], ['StudentName → StudentID', 'Not an FD']],
    'Trivial: Y ⊆ X. Non-trivial: Y ⊄ X. Names can repeat, so Name → ID is not an FD.', `${S} · slides 15, 17`);
  tf('Trivial vs non-trivial', 'easy', 'A trivial FD is always true by definition and gives no new information.', true,
    'Trivial FDs (Y ⊆ X) always hold; non-trivial ones are useful in design and normalization.', `${S} · slide 16`);
  fill('Why normalization', 'easy', 'Normalization is the process of organizing data in a database to achieve a set of well-[[1]] relations.',
    [['structured']],
    'Objectives: reduce redundancy, improve consistency, improve integrity, easier maintenance.', `${S} · slide 20`);
  mcq('Why normalization', 'easy', 'Who is recognised as the father of the relational model?',
    ['Edgar F. Codd', 'Peter Chen', 'Charles Babbage', 'Tim Berners-Lee'],
    'Codd published "A Relational Model of Data for Large Shared Data Banks" in 1970.', `${S} · slide 21`);
  match('Why normalization', 'medium', 'Match each normal form with its rule.',
    [['1NF', 'Atomic values; eliminate repeating groups'], ['2NF', 'In 1NF and no partial dependencies on a composite key'], ['3NF', 'In 2NF and no transitive dependencies'], ['BCNF', 'Stronger version of 3NF']],
    'Lecture 7 lists four normal forms and teaches 1NF in detail.', `${S} · slide 21`);
  scenario('Anomalies', 'medium', 'Department D4 (Marketing, Austin) cannot be stored in EMP_DEPT until it has an employee, because EmpID is required. Which anomaly is this?',
    ['Insertion anomaly', 'Deletion anomaly', 'Update anomaly', 'No anomaly'],
    'Insertion anomaly: data about a new entity cannot be inserted because data about another entity is missing.', `${S} · slide 24`);
  scenario('Anomalies', 'medium', 'Deleting Eve, the only Finance employee, also loses department D3 (Finance, Boston). Which anomaly is this?',
    ['Deletion anomaly', 'Insertion anomaly', 'Update anomaly', 'Referential integrity'],
    'Deletion anomaly: deleting one entity\'s data loses information about another.', `${S} · slide 25`);
  scenario('Anomalies', 'medium', 'D1 moves from New York to Seattle, but one D1 row is missed, so D1 now has two locations. Which anomaly?',
    ['Update anomaly', 'Insertion anomaly', 'Deletion anomaly', 'Trivial dependency'],
    'Redundant copies are scattered; some are updated and others keep old values.', `${S} · slide 23`);
  tf('Atomic values', 'easy', 'An atomic value is one single, indivisible value from the domain in each field.', true,
    'Example of non-atomic: two phone numbers in one cell.', `${S} · slide 26`);
  output('First Normal Form', 'medium', 'Converting this relation to 1NF produces how many rows?',
    ['5', '2', '3', '6'],
    'Programming → C++, Java (2 rows) and Web → PHP, JSP, HTML (3 rows) = 5 rows with one value per cell.', `${S} · slide 29`,
    { table: { columns: ['Course', 'Content'], rows: [['Programming', 'C++, Java'], ['Web', 'PHP, JSP, HTML']] } });
  mcq('First Normal Form', 'hard', 'After putting one phone number per row (StudentID repeated for each phone), what becomes the key?',
    ['(StudentID, PhoneNumber)', 'StudentID alone', 'PhoneNumber alone', 'StudentName'],
    'StudentID alone is no longer unique once a student has two rows.', `${S} · slide 30`);
  short('First Normal Form', 'medium', 'What is First Normal Form and how do you fix a cell that contains several courses?',
    'A relation is in 1NF when every attribute has an atomic (single, indivisible) value from its domain and there are no repeating groups. To fix a cell holding several courses, put one course per row (repeating the other columns), or better, move the courses into a separate table such as STUDENT_COURSE(StudentID, Course).',
    ['Atomic values / no repeating groups', 'One value per row or separate table'], ['atomic', 'single', 'repeating', 'row'], `${S} · slides 27–31`);
  tf('Reading FDs from tables', 'hard', 'Sample data in one table can disprove an FD, but it cannot prove the FD holds for all possible instances.', true,
    'A valid FD must hold in all possible instances. One counter-example disproves it; agreeing data does not prove it.', `${S} · quick revision`);
  mcq('Functional dependency', 'medium', 'Which is one of the five reasons we need functional dependency?',
    ['It is the foundation of normalization', 'It makes queries run without indexes', 'It creates backups automatically', 'It replaces primary keys'],
    'Reasons: consistency, integrity, removing redundancy, better database design, foundation of normalization.', `${S} · slide 3`);
}

export const THEORY_B = [...t5.list, ...t6.list, ...t7.list];
