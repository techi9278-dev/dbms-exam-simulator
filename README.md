# DBMS Exam Simulator

An interactive examination platform for **Database Management Systems (DBMS)** that helps students understand, practise and evaluate their knowledge using questions written from the course's lecture materials. It combines **theory** and **practical (Microsoft SQL Server / SSMS)** preparation in one place.

**Designed & Developed by Sakar Luqman Omer**

> An independent student project associated with Duhok Polytechnic University.
> This project is independently developed and is not an official Duhok Polytechnic University platform.

**Live site:** https://techi9278-dev.github.io/dbms-exam-simulator/

## Features

- **Dashboard**: total, completed, correct and incorrect questions, accuracy, recent results and progress per lecture.
- **Question bank** of 279 lecture-based questions across 20 lectures (7 theory, 13 practical), each with its correct answer, explanation, topic, source lecture and difficulty.
- **10 question formats**: multiple choice, true/false, fill in the blank, short answer (self-assessed against a model answer), SQL code completion, SQL output prediction, find the error, matching, ordering (drag-and-drop with keyboard-friendly arrow buttons), and scenarios.
- **Exam Center**: theory / practical / mixed, all topics, individual lectures or selected topics, difficulty, formats, number of questions, duration and randomization, plus Quick Test, Standard Exam, Full Mock Exam and Difficult Questions presets.
- **Real examination mode**: countdown timer, progress bar, question navigation panel, answered / unanswered / marked-for-review indicators, confirmation dialog, automatic submission when time runs out, and no answers shown until submission.
- **Practice mode** with immediate feedback, explanations, skip, bookmark and progress.
- **Results & analytics**: score, percentage, time taken, and performance by topic, difficulty and format, with a detailed review.
- **Mistake review** with a "Retry incorrect questions" feature, **bookmarks**, **study by topic** and **quick revision** notes.
- **Persistent progress**: everything is saved in the browser (localStorage) and survives a page refresh. Nothing is sent to a server.
- Responsive on desktop, tablet and mobile; smooth animations that respect *reduced motion* settings.

## Technology

React 19 · TypeScript · Vite · React Router (hash routing for GitHub Pages) · plain modern CSS (no UI framework) · GitHub Actions + GitHub Pages.

## Getting started

```bash
npm install
npm run logo      # downloads the official DPU logo files (needs internet access)
npm run dev       # http://localhost:5173/dbms-exam-simulator/
npm run validate  # checks the question bank for duplicates and data errors
npm run build     # production build in dist/
```

## Project structure

```
src/
  data/        question bank (per lecture), lecture list, types
  lib/         grading, exam/practice session logic, local storage
  components/  layout, question renderer, charts, shared UI
  pages/       dashboard, exam center, exam, practice, results, study, bank, review, revision, about
scripts/       logo download, question-bank validation, grading test
```

## University branding

The Duhok Polytechnic University logo is the official file published on the university's Digital Repository
(https://www.dpu.edu.krd/facilities/dr/dpu-logo/?lang=en). The build downloads `DPU_logo_PNG_Color.png` and
`DPU_logo_PNG_White.png` unaltered into `public/brand/original/` and makes proportionally resized web copies. The logo
belongs to Duhok Polytechnic University and is used only to show the project's association with the university.

## Content note

Questions are derived from the course's lecture materials; the original lecture files are **not** included in this
repository. Where two slides contradict each other, the question says so (marked "lecture check").
