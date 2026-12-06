// Prompt engineering layer: templates, techniques, a prompt linter,
// and the prompt builders the mentor and resume lab use.
window.SC = window.SC || {};

SC.tasks = {
  explain: { label: 'Explain a concept', goal: 'Explain {topic} so that I can explain it back in an interview.' },
  quiz: { label: 'Quiz me', goal: 'Write 5 questions that test my understanding of {topic}, from easy to hard.' },
  debug: { label: 'Debug my code', goal: 'Find the bug in my code about {topic}, explain why it happens, and show the fix.' },
  project: { label: 'Suggest a project', goal: 'Suggest 3 portfolio projects that practise {topic}, each finishable in a weekend.' },
  mock: { label: 'Mock interview', goal: 'Run a mock technical interview on {topic}: one question at a time, wait for my answer, then give feedback.' }
};

SC.techniques = {
  zero: { label: 'Zero-shot', help: 'Clear instructions only. Fast, good for simple asks.' },
  role: { label: 'Role + context', help: 'Give the model a persona and your situation so answers fit your level.' },
  few: { label: 'Few-shot', help: 'Show an example of the answer you want so the format and depth are copied.' },
  cot: { label: 'Chain of thought', help: 'Ask for step-by-step reasoning before the final answer. Best for problem solving.' },
  json: { label: 'Structured output', help: 'Ask for JSON with named fields so the answer can be saved or reused by code.' }
};

const fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? '');

SC.buildPrompt = function ({ task, tech, topic, level, extra }) {
  const t = SC.tasks[task];
  const v = { topic: topic.trim() || 'the topic' };
  const parts = [];
  if (tech !== 'zero') parts.push(`ROLE\nYou are a patient senior engineer who mentors ${level.toLowerCase()} engineering students in India for campus placements.`);
  if (tech !== 'zero' && extra.trim()) parts.push(`CONTEXT\n${extra.trim()}`);
  parts.push(`TASK\n${fill(t.goal, v)}`);
  const rules = [`Pitch it at ${level.toLowerCase()} level.`, 'Use plain language and define any jargon the first time.'];
  if (task === 'explain') rules.push('Keep it under 200 words, then add one real-world analogy.');
  if (task === 'quiz') rules.push('Do not show answers until I reply.');
  if (task === 'debug') rules.push('If the code is missing, ask me for it before guessing.');
  if (tech !== 'zero') parts.push(`CONSTRAINTS\n- ${rules.join('\n- ')}`);
  if (tech === 'cot') parts.push('REASONING\nThink through the problem step by step and number each step. Then write "Final answer:" followed by a short summary.');
  if (tech === 'few') parts.push(`EXAMPLE OF THE STYLE I WANT\nTopic: Hash maps\nAnswer: A hash map stores key-value pairs. It runs the key through a hash function to pick a bucket, so lookup is O(1) on average. Analogy: a locker room where your roll number tells you the locker.\n\nNow do the same for: ${v.topic}`);
  if (tech === 'json') parts.push('OUTPUT FORMAT\nReturn only valid JSON with this shape:\n{\n  "summary": "string",\n  "key_points": ["string"],\n  "example": "string",\n  "check_question": "string"\n}');
  else if (tech !== 'zero') parts.push('OUTPUT FORMAT\nShort paragraphs, a bulleted list of key points, and end with one question to check my understanding.');
  if (tech === 'zero' && extra.trim()) parts.push(extra.trim());
  return parts.join('\n\n');
};

// Six-part checklist used to score any prompt, including one typed by hand.
SC.checklist = [
  { id: 'role', label: 'Role', tip: 'Tell the model who to be, e.g. "You are a senior engineer…".', test: p => /\b(you are|act as|role)\b/i.test(p) },
  { id: 'context', label: 'Context', tip: 'Say what you already know or why you are asking.', test: p => /context|i know|i am|preparing|my /i.test(p) },
  { id: 'task', label: 'Clear task', tip: 'Start with a verb: explain, write, find, suggest.', test: p => /\b(explain|write|find|suggest|run|list|compare|summari[sz]e|create)\b/i.test(p) },
  { id: 'constraints', label: 'Constraints', tip: 'Limit length, level or scope.', test: p => /under \d+|level|do not|don't|only|keep it|constraint/i.test(p) },
  { id: 'format', label: 'Output format', tip: 'Ask for bullets, a table or JSON.', test: p => /format|json|bullet|table|list of|numbered/i.test(p) },
  { id: 'examples', label: 'Example or reasoning', tip: 'Add an example, or ask for step-by-step reasoning.', test: p => /example|step by step|analogy/i.test(p) }
];

SC.scorePrompt = function (p) {
  const res = SC.checklist.map(c => ({ ...c, ok: c.test(p) }));
  const pts = res.filter(r => r.ok).length;
  const lengthOk = p.length > 120 && p.length < 2500;
  return { res, score: Math.round((pts / 6) * 90 + (lengthOk ? 10 : 0)) };
};

// Mentor: retrieval over the offline knowledge base, then the prompt that
// a real deployment would send to an LLM with that context.
SC.mentor = function (msg, profile) {
  const m = msg.toLowerCase();
  let best = null, bestHits = 0;
  for (const e of SC.kb) {
    const hits = e.k.filter(k => m.includes(k)).length;
    if (hits > bestHits) { best = e; bestHits = hits; }
  }
  let answer;
  if (!best) answer = 'I do not have a confident answer for that in this offline demo. Try asking about indexing, REST APIs, React state, Docker, overfitting, prompting, Git, interviews, or "what should I do next?".';
  else if (best.a === '__ROUTE__') {
    const n = profile.next;
    answer = n ? `You have finished ${profile.done} of ${profile.total} stations on the ${profile.track} route. Next up: "${n.t}" (about ${n.h} hours).\n\nProof-of-work: ${n.proof}\n\nAt ${profile.hours} hours a week that is roughly ${Math.max(1, Math.ceil(n.h / profile.hours))} week(s). Block two fixed slots in your timetable for it.`
      : `You have finished every station on the ${profile.track} route. Polish your portfolio, then take the Skill check again to pick a second track.`;
  } else answer = best.a;

  const prompt = `SYSTEM\nYou are StepCode Mentor, a friendly senior engineer guiding Indian engineering students toward placements.\nRules:\n- Answer only from CONTEXT; if it is not enough, say so and suggest a related topic.\n- Under 150 words, plain language, define jargon.\n- End with one question that checks understanding.\n- Never invent company names, salaries or statistics.\n\nCONTEXT (retrieved, ${best ? best.k.slice(0, 3).join(', ') : 'no match'})\n${best && best.a !== '__ROUTE__' ? best.a.split('\n')[0] : 'Student profile below.'}\n\nSTUDENT PROFILE\nTrack: ${profile.track}\nProgress: ${profile.done}/${profile.total} stations\nHours per week: ${profile.hours}\n\nUSER\n${msg}`;
  return { answer, prompt };
};

// Resume lab: rule-based checks + a deterministic rewrite, plus the prompt
// that would be sent to an LLM to do the same rewrite.
SC.verbs = ['Built', 'Designed', 'Developed', 'Led', 'Automated', 'Optimised', 'Launched', 'Reduced', 'Implemented', 'Shipped'];
const weak = /^(worked on|helped( with)?|did|was responsible for|participated in|involved in|made)\s+/i;
const techs = ['React', 'Node', 'Express', 'Python', 'Django', 'FastAPI', 'Flask', 'Java', 'Spring', 'SQL', 'MySQL', 'PostgreSQL', 'MongoDB', 'Firebase', 'Docker', 'AWS', 'TensorFlow', 'pandas', 'Next.js', 'Tailwind', 'Figma', 'Kotlin', 'Flutter'];

SC.resume = function (bullet, metric) {
  const b = bullet.trim();
  const found = techs.filter(t => new RegExp('\\b' + t.replace('.', '\\.') + '\\b', 'i').test(b));
  const checks = [
    { label: 'Starts with a strong action verb', ok: SC.verbs.some(v => b.toLowerCase().startsWith(v.toLowerCase())), tip: 'Replace "worked on" or "helped" with Built, Designed, Led…' },
    { label: 'Names the tech stack', ok: found.length > 0, tip: 'Recruiters scan for tools; name 2 or 3.' },
    { label: 'Has a number', ok: /\d/.test(b), tip: 'Users, % faster, hours saved, rank in a hackathon.' },
    { label: 'Shows the result', ok: /(result|increas|reduc|improv|saving|saved|serving|used by|registrations|users)/i.test(b), tip: 'Say what changed because of your work.' },
    { label: 'One line, under 30 words', ok: b.split(/\s+/).length <= 30, tip: 'Cut filler like "also", "various", "etc."' }
  ];
  let core = b.replace(weak, '').replace(/\b(and )?(did|also|various|etc\.?)\b/gi, '').replace(/\s+/g, ' ').replace(/[.\s]+$/, '');
  core = core.replace(/^(a|the)\s+/i, '');
  core = core.replace(/\busing [^,]+/i, '').trim();
  const verb = /backend|api|server|database/i.test(b) && /front|react|website|ui/i.test(b) ? 'Built a full-stack' : 'Built';
  const what = core.replace(/^(a |an )?(full[- ]stack )?/i, '');
  const stack = found.length ? ` with ${found.join(', ')}${/backend/i.test(b) && found.length === 1 ? ' and a REST backend' : ''}` : '';
  const res = metric.trim() ? `, handling ${metric.trim()}` : '';
  const draft = `${verb} ${what}${stack}${res}.`.replace(/\s+/g, ' ').replace(/ ,/g, ',');
  const prompt = `ROLE\nYou are a tech recruiter who reviews 200 fresher resumes a week.\n\nTASK\nRewrite the resume bullet below into one line.\n\nCONSTRAINTS\n- Start with a past-tense action verb.\n- Name the tech stack.\n- Include this metric exactly if given: ${metric.trim() || '(none: do not invent one)'}\n- Under 25 words. No first person.\n- Never add facts that are not in the original.\n\nEXAMPLE\nBefore: helped make an app for canteen orders\nAfter: Built a canteen pre-order app in Flutter and Firebase, cutting queue time by 40%.\n\nBULLET\n${b}`;
  return { checks, draft: draft.charAt(0).toUpperCase() + draft.slice(1), prompt };
};
