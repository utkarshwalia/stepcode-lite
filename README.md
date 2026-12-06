# StepCode

An AI-assisted employability platform that tracks what each CS/IT student can actually do, from day one of college to placement, and shows it to the student's university and to hiring companies. Students learn on it, universities see skills on it, and companies hire through it.

**Live prototype:** https://claude.ai/artifact/9iksXMXj76ss9HhRoRVRD6

This repository is a working prototype of the whole platform for an academic Prompt Engineering submission. It is plain HTML, CSS and JavaScript with no build step, no backend and no API key, so anyone can open it. All people, colleges and companies in it are sample data.

## What's in the app

- **Landing page:** the problem, how StepCode works, what each side gets, validation, pricing, comparison and roadmap.
- **Sign in:** demo accounts for a student, a faculty mentor and a recruiter (pick any sample company).
- **Three portals** in an app layout with sidebar navigation, all reading and writing one shared skill record.

## The idea: one skill record

Every student has one skill record: roadmap progress, StackPractice answers, faculty-verified projects, skill test and mock interviews. All three portals read and write that same record, so a student's work reaches a recruiter without being retyped into a resume.

Try the full loop in the prototype:

1. **Sign in as the student** and submit a project as Ananya Rao.
2. **Switch account to University → Verify projects:** score it as faculty. Her readiness score rises and she gets a notification.
3. **Switch account to Company → AI Skill Match:** her new evidence changes how she ranks. Move a candidate to Hired and see the 4.33% fee.

## Features

### Student portal
| Screen | What it does |
| --- | --- |
| Dashboard | Readiness score, skill record, next module, inbox (faculty nudges, verification results, company updates), matching roles |
| My roadmap (StackMaps) | 6-module personal roadmap for the chosen specialisation. Tick lessons to complete a module. **Change goal with one prompt** ("I want to move to cybersecurity") and the roadmap is rebuilt while past work stays on record |
| StackPractice | Questions matched to the roadmap; every answer updates the skill record |
| Projects | Submit projects to the faculty mentor; see verified scores and feedback; resubmit when changes are requested |
| ScholarAI | Doubt answering grounded in the student's record, **mock interviews** graded against a rubric, and roadmap rebuilding by prompt. Every reply shows the prompt it was built from |
| Opportunities | Internships, jobs and Train-to-Hire programmes with a match % from the skill record; apply in one click |
| Profile | The evidence profile faculty and recruiters see |
| Retake skill test | Onboarding: interests → short AI skill test → three suggested specialisations → roadmap |

### University portal (faculty and placement cell)
| Screen | What it does |
| --- | --- |
| Overview | Students tracked, average readiness, placement-ready count, early alerts; readiness by specialisation and score spread; "Who are our best AI/ML students?" answered with evidence; billing at ₹1,500 per student per year |
| Students | Live table of every student with filters, search and sort; open any student's evidence profile |
| Verify projects | Faculty verification queue: score and feedback, or request changes |
| Early alerts | Flags students inactive for 10+ days, readiness below 35, or projects needing changes; one-click nudge to the student |

### Company portal
| Screen | What it does |
| --- | --- |
| AI Skill Match | Ranked shortlist for each role from skill evidence; hiring funnel (Recommended → Applied → Shortlisted → Interview → Hired); cost of a hire at 4.33% vs an 8.33% agency rate |
| Roles and hires | Post a role as a skill profile (specialisation, required skills, minimum readiness); see hires and fees |
| Train-to-Hire | Enter your stack; ScholarAI builds a week-by-week pathway from StepCode modules ending in a sandbox task; launch it to students |

## Prompt engineering in the platform

ScholarAI runs offline in this prototype (retrieval over a small knowledge base and rubric-based grading), but each feature shows the exact prompt a production deployment would send to the model. See [`docs/PROMPTS.md`](docs/PROMPTS.md), the [prompt iteration log](docs/PROMPT_ITERATION_LOG.md) (4 versions) and the [test table](docs/TEST_TABLE.md) (22 test inputs, run with `node tests/run.js tests/results.json`). Milestone 2 report: [`docs/StepCode_Milestone2.pdf`](docs/StepCode_Milestone2.pdf).

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8080
```

Data is kept in the browser's localStorage. Use **Reset demo data** in the app sidebar to start over.

## Project layout

```
index.html          entry point and profile dialog
css/app.css         product UI styles (light and dark)
css/site.css        landing page, sign-in and app shell styles
js/data.js          specialisations, StackMaps modules, StackPractice, skill test, ScholarAI knowledge base, sample companies
js/store.js         the shared skill record: seed data, readiness score, alerts, AI Skill Match, pipeline
js/scholar.js       ScholarAI prompts and offline engine (doubts, mock interviews, roadmap rebuild, Train-to-Hire)
js/student.js       student portal
js/university.js    university portal
js/company.js       company portal
js/landing.js       landing page and sign-in
js/app.js           app shell (sidebar), routing, events
docs/PROMPTS.md     prompt designs explained
```

## Readiness score

Readiness = 0.30 × roadmap progress + 0.25 × StackPractice score + 0.30 × verified-project score + 0.15 × skill test. It is labelled "in testing" in the product.
