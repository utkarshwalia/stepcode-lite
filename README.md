# StepCode Lite

A prompt-engineering prototype of **StepCode**, a career-learning companion for engineering students. It turns a short skill check into a personal learning route, then uses carefully engineered prompts to help the student study, practise interviews and write a better resume.

**Live prototype:** https://claude.ai/artifact/9iksXMXj76ss9HhRoRVRD6

This repository is a standalone prototype built for an academic Prompt Engineering submission. It is plain HTML, CSS and JavaScript with no build step, no backend and no API key, so anyone can open it.

## Features

| Feature | What it does | Prompt-engineering idea it shows |
| --- | --- | --- |
| **My route** | A stepped route of 8 skill "stations" for the chosen track, each with a proof-of-work task. Tick stations off; the time estimate follows your hours per week. | Personalisation data that is later injected into prompts as context |
| **Skill check** | 8 questions scored against 4 tracks (Frontend, Backend, Data and ML, DevOps). The best match becomes your route. | — |
| **Prompt studio** | Pick a task (explain, quiz me, debug, project ideas, mock interview) and a technique (zero-shot, role + context, few-shot, chain of thought, structured JSON). It assembles the prompt and scores it against a six-part checklist. Save prompts to a library. | Prompt templates, techniques, prompt quality scoring |
| **Mentor** | A chat mentor that answers about concepts, interviews and "what should I do next?". Every answer shows the exact prompt it was built from. | System prompt, retrieval-augmented context, grounding rules, user profile injection |
| **Resume lab** | Checks a project bullet (action verb, stack, number, result, length) and drafts a stronger one-liner. | Constraint prompting, few-shot example, "do not invent facts" guardrail |

Progress, quiz answers and the prompt library are kept in the browser's localStorage.

## Run it

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8080
```

Then visit http://localhost:8080.

## Project layout

```
index.html        page shell and the five views
css/app.css       styles (light and dark)
js/data.js        tracks, quiz, mentor knowledge base (sample content)
js/prompts.js     prompt templates, techniques, prompt scorer, mentor and resume prompt builders
js/app.js         routing, state and rendering
docs/PROMPTS.md   the prompt designs explained
```

## About the mentor

The prototype runs offline: the mentor retrieves the best-matching entry from a small knowledge base and shows the prompt that a production version would send to an LLM together with that retrieved context. Swapping in a real model means sending `prompt` from `SC.mentor()` to the model's API and displaying its reply.
