# Quality Skills Lab

Short, hands-on lessons in five quality-management skills, with an exercise after each lesson that checks your answer and explains why.

## Live

https://briangooding.github.io/quality-training/quality-skills-lab-for-dept/

It is published automatically from the `main` branch of the [quality-training](https://github.com/briangooding/quality-training) repository.

## What it does

| Module | Lessons |
| --- | --- |
| Root Cause Analysis | Problem statements (5W2H, IS / IS NOT), 5 Whys, fishbone diagrams, verifying with data |
| CAPA | Correction vs. corrective vs. preventive action, the CAPA lifecycle and effectiveness checks |
| 8D Problem Solving | D0–D8, containment vs. permanent fixes, occurrence vs. escape root causes |
| ISO 9001 | Structure and PDCA, the most-used clauses, grading audit findings |
| Change Management | Change control, impact assessment, ADKAR |
| Capstone | Build an 8D report builder together, step by step |

## How to use

Open the Live link. There's no install or build step, and your progress is saved in the browser.

## Run locally

Open `index.html` in a browser, or serve it:

```bash
npm start
```

Then go to http://localhost:8000.

## How it's built

### Test it

```bash
npm test
```

The tests check that every exercise has a valid answer key and an explanation, and that grading accepts right answers and rejects wrong ones.

- `js/lessons.js`: all lesson content and answer keys. To add a lesson, add an object here.
- `js/grading.js`: pure grading functions, with no page code, so they can be tested in Node.
- `js/app.js`: draws the lessons and exercises, and saves progress.
- `css/styles.css`: styling, including the phone layout.

The course follows ISO 9001:2015. A revision of the standard is in progress, so check which edition your clients work to.

## Deploy

Published to GitHub Pages by `.github/workflows/pages.yml` in the repository root each time `main` changes.
