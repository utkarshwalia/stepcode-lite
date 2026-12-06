# Prompt designs in StepCode Lite

All prompts are built in `js/prompts.js`. This page explains the reasoning behind each one.

## 1. The six-part prompt checklist

Every prompt in Prompt studio is scored against six parts. Each part found is worth 15 points; a sensible length (120 to 2,500 characters) adds the last 10.

| Part | Why it matters | Detected by |
| --- | --- | --- |
| Role | Sets tone, depth and vocabulary | "You are…", "act as" |
| Context | Lets the model pitch the answer at the student's real level | "I know…", "preparing…", a CONTEXT section |
| Clear task | One verb-led instruction reduces vague answers | explain, write, find, suggest, list… |
| Constraints | Limits length, level and scope; stops rambling | "under 200 words", "level", "do not" |
| Output format | Makes answers scannable or machine-readable | bullets, table, JSON |
| Example or reasoning | Few-shot examples copy style; step-by-step reasoning improves problem solving | "example", "step by step", "analogy" |

## 2. Techniques in Prompt studio

- **Zero-shot**: task only. Shown so students can compare its low score with the others.
- **Role + context**: adds ROLE, CONTEXT, CONSTRAINTS and OUTPUT FORMAT sections.
- **Few-shot**: adds one worked example (hash maps) so the model matches its length and analogy style.
- **Chain of thought**: asks for numbered reasoning steps, then a line starting "Final answer:".
- **Structured output**: asks for JSON with fixed fields (`summary`, `key_points`, `example`, `check_question`) so the result can be stored in the prompt library or a flashcard deck.

## 3. Mentor system prompt

```
SYSTEM
You are StepCode Mentor, a friendly senior engineer guiding Indian engineering students toward placements.
Rules:
- Answer only from CONTEXT; if it is not enough, say so and suggest a related topic.
- Under 150 words, plain language, define jargon.
- End with one question that checks understanding.
- Never invent company names, salaries or statistics.

CONTEXT (retrieved)
<best-matching knowledge-base entry>

STUDENT PROFILE
Track, progress, hours per week

USER
<the student's message>
```

Design choices:
- **Grounding**: "answer only from CONTEXT" plus retrieval keeps answers on the curriculum and reduces hallucination.
- **Profile injection**: the student's route and progress let "what should I do next?" get a specific answer.
- **Check question**: every answer ends with a question, turning reading into active recall.
- **Guardrail**: no invented salaries or companies, a common failure in career chatbots.

## 4. Resume rewrite prompt

```
ROLE     tech recruiter who reviews 200 fresher resumes a week
TASK     rewrite the bullet into one line
RULES    past-tense action verb; name the stack; use the given metric exactly
         or none; under 25 words; no first person; never add facts
EXAMPLE  Before: helped make an app for canteen orders
         After:  Built a canteen pre-order app in Flutter and Firebase, cutting queue time by 40%.
BULLET   <student's text>
```

The "never add facts" and "use the given metric exactly" constraints matter most: without them models invent impressive but false numbers.
