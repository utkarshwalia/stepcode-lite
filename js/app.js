{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const KEY = 'stepcode-lite-v1';

// ---------- state ----------
const sample = {
  track: 'backend', done: [0, 1, 2], hours: 8, answers: {},
  library: [
    { title: 'Explain: Normalisation (Chain of thought)', text: 'ROLE\nYou are a patient senior engineer…\n\nTASK\nExplain normalisation (1NF to 3NF) step by step with a student table example.' },
    { title: 'Quiz me: OS scheduling (Few-shot)', text: 'ROLE\nYou are a patient senior engineer…\n\nTASK\nWrite 5 questions that test my understanding of CPU scheduling, from easy to hard.' }
  ]
};
let state;
try { state = { ...sample, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { state = { ...sample }; }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} };

const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('on'), 1800); };
const copy = async (text, label) => { try { await navigator.clipboard.writeText(text); toast(label + ' copied'); } catch { toast('Copy blocked: select the text instead'); } };

// ---------- routing ----------
const views = ['route', 'skill-check', 'prompt-studio', 'mentor', 'resume-lab'];
function show() {
  const v = views.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'route';
  views.forEach(n => { $('#v-' + n).hidden = n !== v; });
  document.querySelectorAll('#nav a').forEach(a => a.hash === '#' + v ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (v === 'route') drawRoute();
  window.scrollTo(0, 0);
}
addEventListener('hashchange', show);

// ---------- route ----------
const track = () => SC.tracks[state.track];
function profile() {
  const st = track().stations, next = st.find((_, i) => !state.done.includes(i));
  return { track: track().name, done: state.done.length, total: st.length, hours: state.hours, next };
}
function renderRoute() {
  const st = track().stations, nextI = st.findIndex((_, i) => !state.done.includes(i));
  const left = st.reduce((s, x, i) => s + (state.done.includes(i) ? 0 : x.h), 0);
  $('#route-title').textContent = 'Your route to ' + track().name;
  $('#route-sub').textContent = `${st.length} stations, about ${Math.ceil(st.reduce((s, x) => s + x.h, 0) / state.hours)} weeks at ${state.hours} hours a week. Tick a station when its proof-of-work is done.`;
  $('#route-stats').innerHTML = [
    [`${state.done.length}/${st.length}`, 'stations done'],
    [`${left} h`, 'still to go'],
    [`${Math.ceil(left / state.hours)} wk`, 'to finish']
  ].map(([b, s]) => `<div class="stat"><b>${b}</b><span>${s}</span></div>`).join('');
  $('#stations').innerHTML = st.map((x, i) => {
    const d = state.done.includes(i);
    return `<li class="st ${d ? 'done' : ''} ${i === nextI ? 'next' : ''}">
      <input type="checkbox" id="st-${i}" data-i="${i}" ${d ? 'checked' : ''} aria-label="Mark ${esc(x.t)} done">
      <h3><label for="st-${i}" style="margin:0">${i + 1}. ${esc(x.t)}</label></h3>
      <div class="meta">About ${x.h} h · ${Math.max(1, Math.ceil(x.h / state.hours))} wk ${i === nextI ? '<span class="tag">Next</span>' : ''}</div>
      <div class="proof">${esc(x.proof)}</div></li>`;
  }).join('');
  $('#hours').value = state.hours; $('#hours-out').textContent = state.hours + ' h';
  drawRoute();
}
const svg = $('#route-svg');
function drawRoute() {
  const W = svg.clientWidth, H = svg.clientHeight; if (!W || !H) return;
  const st = track().stations, n = st.length, narrow = W < 520;
  const padX = narrow ? 22 : 48, top = 46, bot = 30;
  const xs = i => padX + i * (W - padX * 2) / (n - 1);
  const ys = i => H - bot - i * (H - top - bot) / (n - 1);
  let path = `M${xs(0)},${ys(0)}`;
  for (let i = 1; i < n; i++) path += ` H${(xs(i - 1) + xs(i)) / 2} V${ys(i)} H${xs(i)}`;
  const nextI = st.findIndex((_, i) => !state.done.includes(i));
  let lastDone = -1; for (let i = 0; i < n; i++) if (state.done.includes(i)) lastDone = i;
  // stepped mass under the line
  let mass = `M0,${H} V${ys(0)} H${xs(0)}`;
  for (let i = 1; i < n; i++) mass += ` H${(xs(i - 1) + xs(i)) / 2} V${ys(i)} H${xs(i)}`;
  mass += ` H${W} V${H} Z`;
  const dots = st.map((x, i) => {
    const d = state.done.includes(i), cur = i === nextI;
    const lbl = narrow ? '' : `<text x="${xs(i)}" y="${ys(i) - 18}" text-anchor="${i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle'}" font-size="13" font-weight="700" fill="#04140d">${esc(x.t.split(/[ :]/)[0])}</text>`;
    return `${lbl}<circle cx="${xs(i)}" cy="${ys(i)}" r="${cur ? 11 : 8}" fill="${d ? '#04140d' : '#fff'}" stroke="#04140d" stroke-width="3"/>`;
  }).join('');
  const you = nextI >= 0 ? `<g><circle class="pulse" cx="${xs(nextI)}" cy="${ys(nextI)}" r="20" fill="none" stroke="#fff" stroke-width="3"/><text x="${xs(nextI) + (nextI > n / 2 ? -26 : 26)}" y="${ys(nextI) + 28}" text-anchor="${nextI > n / 2 ? 'end' : 'start'}" font-size="14" font-weight="800" fill="#04140d">You are here</text></g>` : '';
  const donePath = lastDone >= 0 ? (() => { let p = `M${xs(0)},${ys(0)}`; for (let i = 1; i <= Math.min(lastDone + (nextI > lastDone ? 1 : 0), n - 1); i++) p += ` H${(xs(i - 1) + xs(i)) / 2} V${ys(i)} H${xs(i)}`; return p; })() : '';
  svg.innerHTML = `<path d="${mass}" fill="rgba(255,255,255,.22)"/>
    <path d="${path}" fill="none" stroke="#fff" stroke-width="8" stroke-linejoin="round" stroke-dasharray="2 12" stroke-linecap="round"/>
    <path d="${donePath}" fill="none" stroke="#04140d" stroke-width="8" stroke-linejoin="round"/>${dots}${you}
    <text x="${padX}" y="${top - 26}" text-anchor="start" font-size="14" font-weight="800" fill="#04140d">${esc(track().name)}</text>`;
}
const routeRO = new ResizeObserver(drawRoute); routeRO.observe(svg);
$('#stations').addEventListener('change', e => {
  const i = +e.target.dataset.i; if (Number.isNaN(i)) return;
  state.done = e.target.checked ? [...new Set([...state.done, i])] : state.done.filter(x => x !== i);
  save(); renderRoute(); if (e.target.checked) toast('Station complete');
});
$('#hours').addEventListener('input', e => { state.hours = +e.target.value; save(); renderRoute(); });

// ---------- skill check ----------
const names = { f: 'Frontend', b: 'Backend', d: 'Data and ML', o: 'DevOps' };
const keyToTrack = { f: 'frontend', b: 'backend', d: 'data', o: 'devops' };
$('#quiz').innerHTML = SC.quiz.map((q, qi) => `<fieldset><legend>${qi + 1}. ${esc(q.q)}</legend><div class="opts">${q.o.map((o, oi) =>
  `<label class="opt"><input type="radio" name="q${qi}" value="${oi}" ${state.answers[qi] === oi ? 'checked' : ''}>${esc(o[0])}</label>`).join('')}</div></fieldset>`).join('');
let bestKey = null;
function renderMatch() {
  const pts = { f: 0, b: 0, d: 0, o: 0 };
  Object.entries(state.answers).forEach(([qi, oi]) => Object.entries(SC.quiz[qi].o[oi][1]).forEach(([k, v]) => pts[k] += v));
  const max = Math.max(1, ...Object.values(pts)), total = Object.values(pts).reduce((a, b) => a + b, 0) || 1;
  const sorted = Object.entries(pts).sort((a, b) => b[1] - a[1]);
  bestKey = sorted[0][1] > 0 ? sorted[0][0] : null;
  $('#match').innerHTML = sorted.map(([k, v]) => `<div class="bar-row ${k === bestKey ? 'top' : ''}"><span>${names[k]}</span><div class="bar"><span style="width:${v / max * 100}%"></span></div><b>${Math.round(v / total * 100)}%</b></div>`).join('');
  const n = Object.keys(state.answers).length;
  $('#match-note').textContent = n ? `${n} of ${SC.quiz.length} answered. ${bestKey ? 'Best match: ' + SC.tracks[keyToTrack[bestKey]].name + '.' : ''}` : 'Answer a question to see the match move.';
  $('#apply-track').disabled = !bestKey || n < 4;
  $('#apply-track').textContent = n < 4 ? 'Answer 4+ to use a track' : 'Use the ' + names[bestKey] + ' track';
}
$('#quiz').addEventListener('change', e => { state.answers[+e.target.name.slice(1)] = +e.target.value; save(); renderMatch(); });
$('#apply-track').addEventListener('click', () => {
  const t = keyToTrack[bestKey]; if (t !== state.track) { state.track = t; state.done = []; }
  save(); renderRoute(); toast('Route set: ' + SC.tracks[t].name); location.hash = 'route';
});

// ---------- prompt studio ----------
let tech = 'cot';
$('#ps-task').innerHTML = Object.entries(SC.tasks).map(([k, t]) => `<option value="${k}">${t.label}</option>`).join('');
$('#ps-tech').innerHTML = Object.entries(SC.techniques).map(([k, t]) => `<button type="button" class="chip" role="radio" data-k="${k}">${t.label}</button>`).join('');
function renderStudio() {
  document.querySelectorAll('#ps-tech .chip').forEach(c => c.setAttribute('aria-checked', c.dataset.k === tech));
  $('#ps-tech-help').textContent = SC.techniques[tech].help;
  const p = SC.buildPrompt({ task: $('#ps-task').value, tech, topic: $('#ps-topic').value, level: $('#ps-level').value, extra: $('#ps-extra').value });
  $('#ps-out').textContent = p;
  const { res, score } = SC.scorePrompt(p);
  $('#ps-score').textContent = score + '/100';
  $('#ps-checks').innerHTML = res.map(r => `<li class="${r.ok ? 'ok' : ''}"><i>${r.ok ? '✓' : '–'}</i><span>${r.label}${r.ok ? '' : `<small>${r.tip}</small>`}</span></li>`).join('');
}
$('#ps-tech').addEventListener('click', e => { const k = e.target.closest('.chip')?.dataset.k; if (k) { tech = k; renderStudio(); } });
$('#studio').addEventListener('input', renderStudio);
$('#studio').addEventListener('submit', e => e.preventDefault());
$('#ps-copy').addEventListener('click', () => copy($('#ps-out').textContent, 'Prompt'));
function renderLib() {
  $('#library').innerHTML = state.library.length ? state.library.map((l, i) => `<article class="lib"><h3>${esc(l.title)}</h3><p>${esc(l.text)}</p><div class="row-between"><button class="btn small" data-copy="${i}" type="button">Copy</button><button class="btn ghost small" data-del="${i}" type="button">Delete</button></div></article>`).join('')
    : '<p class="muted">No saved prompts yet. Build one above and press Save to library.</p>';
}
$('#ps-save').addEventListener('click', () => {
  const title = `${SC.tasks[$('#ps-task').value].label}: ${$('#ps-topic').value.trim() || 'Untitled'} (${SC.techniques[tech].label})`;
  state.library.unshift({ title, text: $('#ps-out').textContent }); save(); renderLib();
  $('#ps-saved').textContent = 'Saved'; toast('Saved to library');
});
$('#library').addEventListener('click', e => {
  const c = e.target.dataset.copy, d = e.target.dataset.del;
  if (c !== undefined) copy(state.library[c].text, 'Prompt');
  if (d !== undefined) { state.library.splice(d, 1); save(); renderLib(); toast('Deleted'); }
});

// ---------- mentor ----------
const chat = $('#chat');
const say = (text, who) => { const d = document.createElement('div'); d.className = 'msg ' + who; d.textContent = text; chat.append(d); chat.scrollTop = chat.scrollHeight; };
function ask(q) {
  if (!q.trim()) return;
  say(q, 'me');
  const { answer, prompt } = SC.mentor(q, profile());
  $('#mentor-prompt').textContent = prompt;
  setTimeout(() => say(answer, 'bot'), 350);
}
['What should I do next?', 'Explain database indexing', 'How do I write a good prompt?', 'Prepare me for placements'].forEach(s => {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.textContent = s; b.onclick = () => ask(s); $('#suggest').append(b);
});
$('#chat-form').addEventListener('submit', e => { e.preventDefault(); ask($('#chat-in').value); $('#chat-in').value = ''; });
say('Hi! I am your StepCode mentor. Ask me about your route, a concept or interview prep.', 'bot');

// ---------- resume lab ----------
const rbDefault = $('#rb-in').value, rbMetric = $('#rb-metric').value;
function renderResume() {
  const { checks, draft, prompt } = SC.resume($('#rb-in').value, $('#rb-metric').value);
  $('#rb-checks').innerHTML = checks.map(c => `<li class="${c.ok ? 'ok' : ''}"><i>${c.ok ? '✓' : '–'}</i><span>${c.label}${c.ok ? '' : `<small>${c.tip}</small>`}</span></li>`).join('');
  $('#rb-out').textContent = draft; $('#rb-prompt').textContent = prompt;
}
$('#rb-go').addEventListener('click', () => { renderResume(); toast('Draft updated'); });
$('#rb-reset').addEventListener('click', () => { $('#rb-in').value = rbDefault; $('#rb-metric').value = rbMetric; renderResume(); });
$('#rb-copy').addEventListener('click', () => copy($('#rb-out').textContent, 'Bullet'));

// ---------- boot ----------
renderRoute(); renderMatch(); renderStudio(); renderLib(); renderResume(); show();
}
