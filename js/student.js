// Student portal
{
const e = SC.esc, V = SC.views ||= {}, A = SC.acts ||= {};
const meter = (v, cls = '') => `<div class="meter ${cls}"><span style="width:${v}%"></span></div>`;
SC.meter = meter;
const statusTag = s => `<span class="tag ${s === 'Verified' || s === 'Hired' ? 'ok' : s === 'Changes requested' || s === 'Not selected' ? 'bad' : ''}">${e(s)}</span>`;
SC.statusTag = statusTag;

// Reusable evidence profile (students, faculty and recruiters all see this)
SC.profileHTML = (st, viewer) => {
  const r = SC.readiness(st), sp = SC.specs[st.spec];
  const others = Object.entries(st.skills).filter(([k, v]) => !sp.skills.includes(k) && v > 0);
  return `<div class="prof-head"><div class="avatar" aria-hidden="true">${e(st.name.split(' ').map(x => x[0]).join(''))}</div>
    <div><h2>${e(st.name)}</h2><p class="muted">${e(st.roll)} · ${e(st.branch)} · Batch ${st.batch} · ${e(sp.name)} track</p></div>
    <div class="ring" style="--v:${r}"><b>${r}</b><span>readiness</span></div></div>
  <div class="grid2">
    <div><h3>Skill record</h3>${SC.specSkills(st).map(([k, v]) => `<div class="kv"><span>${e(k)}</span>${meter(v)}<b>${v}</b></div>`).join('')}
    ${others.length ? `<p class="muted small" style="margin-top:10px">Kept from earlier tracks: ${others.map(([k, v]) => `${e(k)} ${v}`).join(', ')}</p>` : ''}
    <h3>How the readiness score is made</h3>${SC.readinessParts(st).map(([k, v, w]) => `<div class="kv"><span>${k} <small class="muted">×${w}</small></span>${meter(v, 'thin')}<b>${v}</b></div>`).join('')}
    <p class="muted small">Readiness score is in testing.</p></div>
    <div><h3>Verified evidence</h3>${st.projects.length ? st.projects.map(p => `<div class="evi"><div class="row-between"><b>${e(p.title)}</b>${statusTag(p.status)}</div>
      <div class="muted small">${e(p.repo)} · ${e(p.skill)}${p.status === 'Verified' ? ` · scored ${p.score} by ${e(p.by)}` : ''}</div></div>`).join('') : '<p class="muted">No projects yet.</p>'}
      <div class="evi"><b>StackPractice</b><div class="muted small">${st.practice.cor} of ${st.practice.att} correct (${st.practice.att ? Math.round(st.practice.cor / st.practice.att * 100) : 0}%)</div></div>
      <div class="evi"><b>AI skill test</b><div class="muted small">${st.test}/100 at onboarding · level ${e(st.level)}</div></div>
      ${st.mocks.length ? `<div class="evi"><b>Mock interviews</b><div class="muted small">${st.mocks.map(m => `${m.score}/30 on ${SC.niceDate(m.d)}`).join(', ')}</div></div>` : ''}
      ${viewer !== 'company' ? `<h3>Timeline</h3><ol class="timeline">${st.history.slice(-6).reverse().map(h => `<li><time>${SC.niceDate(h.d)}</time>${e(h.t)}</li>`).join('')}</ol>` : ''}
    </div></div>`;
};

// ---------- dashboard ----------
V['s-dashboard'] = () => {
  const st = SC.me(), sp = SC.specs[st.spec], r = SC.readiness(st);
  const mods = sp.modules, done = st.done[st.spec] || [], nextI = mods.findIndex((_, i) => !done.includes(i));
  const unread = st.notes.filter(n => !n.read).length;
  const matches = SC.state.posts.filter(p => p.spec === st.spec).map(p => [p, SC.match(st, p)]).sort((a, b) => b[1] - a[1]);
  return `<section class="band hero-s"><div class="wrap dash-top">
    <div><p class="eyebrow-s">Good to see you, ${e(st.name.split(' ')[0])}</p><h1>You are ${r < 70 ? 70 - r + ' points from placement-ready' : 'placement-ready'}</h1>
      <p class="lead">${e(sp.name)} track · ${done.length} of 6 modules done · mentor ${e(st.mentor)}</p>
      <div class="tiles">
        <div class="tile"><b>${r}</b><span>Readiness</span></div>
        <div class="tile"><b>${SC.progress(st)}%</b><span>Roadmap</span></div>
        <div class="tile"><b>${SC.verified(st).length}</b><span>Verified projects</span></div>
        <div class="tile"><b>${SC.practiceScore(st)}</b><span>Practice score</span></div>
      </div></div>
    <div class="panel"><h2>Skill record</h2>${SC.specSkills(st).map(([k, v]) => `<div class="kv"><span>${e(k)}</span>${meter(v)}<b>${v}</b></div>`).join('')}
      <a class="link" href="#s-profile">See your evidence profile</a></div>
  </div></section>
  <section class="band"><div class="wrap grid3">
    <div class="panel"><h2>Up next</h2>${nextI < 0 ? '<p>Roadmap complete. Apply to matched roles.</p>' : `<p class="big">${e(mods[nextI].t)}</p><p class="muted">${mods[nextI].lessons.map(e).join(' · ')}</p><a class="btn" href="#s-roadmap">Continue roadmap</a>`}</div>
    <div class="panel"><div class="row-between"><h2>Inbox</h2>${unread ? `<span class="tag">${unread} new</span>` : ''}</div>
      ${st.notes.length ? `<ul class="inbox">${st.notes.slice(0, 4).map(n => `<li class="${n.read ? '' : 'unread'}"><b>${e(n.from)}</b> ${e(n.text)}<small>${SC.niceDate(n.date)}</small></li>`).join('')}</ul><button class="btn ghost small" data-act="read-all">Mark all read</button>` : '<p class="muted">Messages from faculty and companies appear here.</p>'}</div>
    <div class="panel"><h2>Roles that match you</h2>${matches.slice(0, 3).map(([p, m]) => `<div class="kv wide"><span>${e(p.title)}<small class="muted"> · ${e(p.company)}</small></span><b>${m}%</b></div>`).join('') || '<p class="muted">No open roles in your track yet.</p>'}
      <a class="link" href="#s-jobs">All opportunities</a></div>
  </div></section>`;
};
A['read-all'] = () => { SC.me().notes.forEach(n => n.read = true); };

// ---------- roadmap (StackMaps) ----------
let goalMsg = '';
V['s-roadmap'] = () => {
  const st = SC.me(), sp = SC.specs[st.spec], done = st.done[st.spec] || [];
  const nextI = sp.modules.findIndex((_, i) => !done.includes(i));
  return `<section class="band"><div class="wrap">
    <div class="row-between top-row"><div><h1>Your StackMap: ${e(sp.name)}</h1><p class="lead">Built by ScholarAI from your goal and skill test. Tick lessons to complete a module; modules with a project need faculty verification to count as evidence.</p></div>
    <form class="goal" data-form="goal"><label for="goal-in">Change your goal with one prompt</label><div class="row"><input id="goal-in" value="${e(goalMsg)}" placeholder="e.g. I want to move to cybersecurity"><button class="btn">Rebuild</button></div><small class="muted">Your completed work stays on record.</small></form></div>
    <ol class="stackmap">${sp.modules.map((m, i) => {
      const d = done.includes(i), lessonsDone = m.lessons.filter((_, l) => st.lessons[`${st.spec}-${i}-${l}`]).length;
      const proj = m.project && st.projects.find(p => p.title === m.project);
      return `<li class="mod ${d ? 'done' : ''} ${i === nextI ? 'next' : ''}"><div class="mod-n">${d ? '✓' : i + 1}</div><div>
        <div class="row-between"><h3>${e(m.t)}</h3><span class="tag">${e(sp.skills[m.s])}</span></div>
        <ul class="lessons">${m.lessons.map((l, li) => `<li><label><input type="checkbox" data-act="lesson" data-k="${st.spec}-${i}-${li}" data-m="${i}" ${st.lessons[`${st.spec}-${i}-${li}`] || d ? 'checked' : ''}> ${e(l)}</label></li>`).join('')}</ul>
        <div class="mod-foot">${meter(Math.round((d ? 3 : lessonsDone) / 3 * 100), 'thin')}<a class="link" href="#s-practice">StackPractice set</a>${m.project ? (proj ? statusTag(proj.status) : `<a class="link" href="#s-projects" data-act="prefill" data-t="${e(m.project)}" data-s="${e(sp.skills[m.s])}">Project: ${e(m.project)}</a>`) : ''}</div>
      </div></li>`; }).join('')}</ol>
    <details class="panel"><summary>The prompt ScholarAI used to build this roadmap</summary><pre class="prompt">${e(SC.roadmapPrompt(st))}</pre></details>
  </div></section>`;
};
A.lesson = b => {
  const st = SC.me(), m = +b.dataset.m, sp = SC.specs[st.spec];
  if (b.checked) st.lessons[b.dataset.k] = 1; else delete st.lessons[b.dataset.k];
  const done = st.done[st.spec] ||= [];
  const all = sp.modules[m].lessons.every((_, l) => st.lessons[`${st.spec}-${m}-${l}`]);
  if (all && !done.includes(m)) { done.push(m); SC.bump(st, sp.skills[sp.modules[m].s], 40); SC.log(st, `Completed module: ${sp.modules[m].t}`); SC.toast('Module complete: skill record updated'); }
  if (!all && done.includes(m)) st.done[st.spec] = done.filter(x => x !== m);
  st.last = SC.today();
};
A.prefill = b => { SC.prefill = { t: b.dataset.t, s: b.dataset.s }; };
SC.forms ||= {};
SC.forms.goal = f => {
  const st = SC.me(), text = f.querySelector('input').value.trim(); goalMsg = '';
  const spec = SC.detectSpec(text);
  if (!spec) { SC.toast('Name a career, e.g. cloud, DevOps, cybersecurity, AI/ML or full stack'); goalMsg = text; return; }
  if (spec === st.spec) { SC.toast('That is already your track'); return; }
  SC.rebuildRoadmap(st, spec, text); SC.toast('Roadmap rebuilt for ' + SC.specs[spec].name);
};

// ---------- StackPractice ----------
V['s-practice'] = () => {
  const st = SC.me(), qs = SC.practice[st.spec], sp = SC.specs[st.spec];
  const answered = qs.filter((_, i) => st.answered[`${st.spec}-${i}`] !== undefined).length;
  return `<section class="band"><div class="wrap split">
    <div><h1>StackPractice</h1><p class="lead">Questions matched to your ${e(sp.short)} roadmap. Every answer is added to your skill record.</p>
    ${qs.map(([q, opts, c, s], i) => { const k = `${st.spec}-${i}`, a = st.answered[k];
      return `<fieldset class="q"><legend><span class="tag">${e(sp.skills[s])}</span> ${i + 1}. ${e(q)}</legend><div class="opts">${opts.map((o, oi) => `<button type="button" class="opt ${a === undefined ? '' : oi === c ? 'right' : oi === a ? 'wrong' : ''}" data-act="answer" data-k="${k}" data-i="${i}" data-o="${oi}" ${a !== undefined ? 'disabled' : ''}>${e(o)}</button>`).join('')}</div>
      ${a !== undefined ? `<p class="small ${a === c ? 'okt' : 'badt'}">${a === c ? 'Correct. +6 to ' + e(sp.skills[s]) : 'Not quite. The answer is ' + e(opts[c]) + '.'}</p>` : ''}</fieldset>`; }).join('')}
    </div>
    <aside class="panel sticky"><h2>This set</h2><p class="big">${answered} / ${qs.length} answered</p>${meter(answered / qs.length * 100)}
      <h3>All-time</h3><p>${st.practice.cor} correct of ${st.practice.att} · practice score ${SC.practiceScore(st)}</p>
      <button class="btn ghost" data-act="practice-reset">Try this set again</button>
      <p class="muted small">Retries count towards your all-time accuracy.</p></aside>
  </div></section>`;
};
A.answer = b => {
  const st = SC.me(), [q, , c, s] = SC.practice[st.spec][+b.dataset.i], o = +b.dataset.o;
  st.answered[b.dataset.k] = o; st.practice.att++;
  if (o === c) { st.practice.cor++; SC.bump(st, SC.specs[st.spec].skills[s], 6); }
  st.last = SC.today();
};
A['practice-reset'] = () => { const st = SC.me(); Object.keys(st.answered).filter(k => k.startsWith(st.spec + '-')).forEach(k => delete st.answered[k]); };

// ---------- projects ----------
V['s-projects'] = () => {
  const st = SC.me(), sp = SC.specs[st.spec], pf = SC.prefill || {}; SC.prefill = null;
  return `<section class="band"><div class="wrap split">
    <div><h1>Projects</h1><p class="lead">Real projects, supervised and verified by your faculty. A verified project is the strongest evidence a recruiter sees.</p>
      ${st.projects.slice().reverse().map(p => `<article class="card"><div class="row-between"><h3>${e(p.title)}</h3>${statusTag(p.status)}</div>
        <p class="muted small">${e(p.repo)} · ${e(p.skill)} · submitted ${SC.niceDate(p.date)}</p><p>${e(p.desc)}</p>
        ${p.status === 'Verified' ? `<p class="small"><b>${p.score}/100</b> from ${e(p.by)}${p.note ? ': “' + e(p.note) + '”' : ''}</p>` : ''}
        ${p.status === 'Changes requested' ? `<p class="small badt">${e(p.by)}: “${e(p.note)}”</p><button class="btn small" data-act="resubmit" data-id="${p.id}">Resubmit</button>` : ''}
        ${p.status === 'Submitted' ? '<p class="small muted">Waiting for faculty review. Switch to the University portal to verify it.</p>' : ''}</article>`).join('')}
    </div>
    <form class="panel sticky" data-form="project"><h2>Submit a project</h2>
      <label for="pj-t">Title</label><input id="pj-t" name="t" required value="${e(pf.t || '')}" placeholder="e.g. Crop disease classifier">
      <label for="pj-r">Repository link</label><input id="pj-r" name="r" required placeholder="github.com/you/project">
      <label for="pj-s">Main skill</label><select id="pj-s" name="s">${sp.skills.map(k => `<option ${k === pf.s ? 'selected' : ''}>${e(k)}</option>`).join('')}</select>
      <label for="pj-d">What you built and the result</label><textarea id="pj-d" name="d" rows="3" required></textarea>
      <button class="btn" style="margin-top:14px">Send to ${e(st.mentor)}</button></form>
  </div></section>`;
};
SC.forms.project = f => {
  const st = SC.me(), d = Object.fromEntries(new FormData(f));
  st.projects.push({ id: 'pr' + Date.now(), title: d.t.trim(), repo: d.r.trim(), skill: d.s, desc: d.d.trim(), status: 'Submitted', date: SC.today() });
  SC.log(st, 'Submitted project: ' + d.t.trim()); SC.toast('Sent for faculty verification');
};
A.resubmit = b => { const p = SC.me().projects.find(x => x.id === b.dataset.id); p.status = 'Submitted'; p.date = SC.today(); SC.log(SC.me(), 'Resubmitted project: ' + p.title); };

// ---------- ScholarAI ----------
let chat = [{ who: 'bot', t: 'Hi, I am ScholarAI. Ask a doubt, say "mock interview", ask "what should I do next?", or tell me a new goal like "I want to become a cloud engineer".' }];
let lastPrompt = 'Send a message to see the exact prompt ScholarAI is built from.', mock = null;
V['s-scholar'] = () => `<section class="band"><div class="wrap split">
  <div class="chat-col"><h1>ScholarAI</h1><p class="lead">Doubts, mock interviews and roadmap changes, grounded in your skill record.</p>
    <div class="chat" id="chat">${chat.map(m => `<div class="msg ${m.who}">${e(m.t)}</div>`).join('')}</div>
    <div class="chips">${['What should I do next?', 'Explain overfitting', 'Mock interview', 'I want to become a cloud engineer'].map(s => `<button type="button" class="chip" data-act="say" data-t="${e(s)}">${e(s)}</button>`).join('')}</div>
    <form class="row" data-form="chat"><label class="sr" for="chat-in">Message</label><input id="chat-in" autocomplete="off" placeholder="${mock ? 'Type your answer…' : 'Ask ScholarAI…'}"><button class="btn">Send</button></form>
    <p class="muted small">Prototype: answers come from an offline knowledge base and rubric so the demo runs without a model.</p></div>
  <aside class="panel sticky"><h2>Prompt behind the last reply</h2><pre class="prompt">${e(lastPrompt)}</pre></aside>
</div></section>`;
function scholar(text) {
  const st = SC.me(); chat.push({ who: 'me', t: text });
  let out;
  if (mock) {
    const g = SC.mockGrade(mock, text); lastPrompt = g.prompt;
    out = g.fb + (g.done ? '' : `\n\nQuestion ${mock.i + 1}: ${mock.qs[mock.i][0]}`);
    if (g.done) { const tot = mock.scores.reduce((a, b) => a + b, 0); st.mocks.push({ d: SC.today(), score: tot }); SC.log(st, `Mock interview (${SC.specs[mock.spec].short}): ${tot}/30`); out += `\n\nInterview finished: ${tot}/30. Saved to your skill record.`; mock = null; }
  } else if (/mock|interview me|practice interview/i.test(text)) {
    mock = SC.mockStart(st); lastPrompt = `SYSTEM\nYou are ScholarAI acting as a technical interviewer for a ${SC.specs[st.spec].name} fresher role. Ask one question at a time, wait for the answer, grade it against the rubric.`;
    out = `Mock interview for ${SC.specs[st.spec].name}: 3 questions, each scored out of 10.\n\nQuestion 1: ${mock.qs[0][0]}`;
  } else {
    const spec = /(want to|wanna|become|switch|move|change)/i.test(text) ? SC.detectSpec(text) : null;
    if (spec && spec !== st.spec) { const r = SC.rebuildRoadmap(st, spec, text); out = r.answer; lastPrompt = r.prompt; }
    else { const r = SC.scholarReply(text, st); out = (spec ? `You are already on the ${SC.specs[spec].name} track.\n\n` : '') + r.answer; lastPrompt = r.prompt; }
  }
  chat.push({ who: 'bot', t: out }); st.last = SC.today();
}
SC.forms.chat = f => { const v = f.querySelector('input').value.trim(); if (v) scholar(v); SC.focusChat = true; };
A.say = b => { scholar(b.dataset.t); SC.focusChat = true; };

// ---------- opportunities ----------
V['s-jobs'] = () => {
  const st = SC.me();
  const posts = SC.state.posts.map(p => ({ p, m: SC.match(st, p), app: st.apps.find(a => a.post === p.id) })).sort((a, b) => b.m - a.m);
  return `<section class="band"><div class="wrap">
    <h1>Opportunities</h1><p class="lead">Internships and jobs posted by hiring partners. Your match comes from your skill record, so there is no resume to retype.</p>
    <div class="cards">${posts.map(({ p, m, app }) => `<article class="card"><div class="row-between"><span class="tag">${p.type}</span><b class="match">${p.spec === st.spec ? m + '% match' : 'Other track'}</b></div>
      <h3>${e(p.title)}</h3><p class="muted small">${e(p.company)} · ${SC.specs[p.spec].short} · ${p.openings} opening${p.openings > 1 ? 's' : ''} · ${p.type === 'Job' ? SC.inr(p.pay) + ' CTC' : SC.inr(p.pay) + '/month'}</p>
      <p class="small">Needs: ${p.skills.map(e).join(', ')} · readiness ${p.min}+</p>
      ${app ? `<p>${statusTag(app.status)}</p>` : `<button class="btn small" data-act="apply" data-id="${p.id}" ${p.spec !== st.spec ? 'disabled' : ''}>${SC.readiness(st) < p.min ? 'Apply (below readiness bar)' : 'Apply with my skill record'}</button>`}</article>`).join('')}</div>
    ${SC.state.programs.length ? `<h2 style="margin-top:32px">Train-to-Hire programmes</h2><div class="cards">${SC.state.programs.map((g, i) => `<article class="card"><span class="tag">Train-to-Hire</span><h3>${e(g.company)}: ${e(g.stack)}</h3><p class="muted small">${g.weeks} weeks · ${g.mods.length} modules · cohort of ${g.size}</p>
      ${g.joined.includes(st.id) ? statusTag('Joined') : `<button class="btn small" data-act="join" data-i="${i}">Join cohort</button>`}</article>`).join('')}</div>` : ''}
  </div></section>`;
};
A.apply = b => { const st = SC.me(), p = SC.post(b.dataset.id); st.apps.push({ post: p.id, status: 'Applied', date: SC.today() }); (SC.state.pipeline[p.id] ||= {})[st.id] = 'Applied'; SC.log(st, `Applied to ${p.title} at ${p.company}`); SC.toast('Applied: the recruiter sees your skill record'); };
A.join = b => { const g = SC.state.programs[+b.dataset.i], st = SC.me(); g.joined.push(st.id); SC.log(st, `Joined Train-to-Hire: ${g.company}`); };

V['s-profile'] = () => `<section class="band"><div class="wrap"><h1>Your developer profile</h1><p class="lead">This is exactly what your faculty and recruiters see: evidence, not claims.</p><div class="panel">${SC.profileHTML(SC.me(), 'student')}</div></div></section>`;

// ---------- onboarding ----------
let ob = { step: 1, interests: [], ans: {} };
V['s-onboard'] = () => {
  const steps = ['Interests', 'AI skill test', 'Pick a specialisation'];
  let body = '';
  if (ob.step === 1) body = `<h2>What are you into?</h2><p class="muted">Pick any.</p><div class="chips">${SC.interests.map(([k, l]) => `<button type="button" class="chip" aria-pressed="${ob.interests.includes(k)}" data-act="ob-int" data-k="${k}">${l}</button>`).join('')}</div>
    <button class="btn" data-act="ob-next" ${ob.interests.length ? '' : 'disabled'}>Start the skill test</button>`;
  if (ob.step === 2) body = `<h2>Short AI skill test</h2><p class="muted">${Object.keys(ob.ans).length} of ${SC.skillTest.length} answered.</p>${SC.skillTest.map(([q, o], i) => `<fieldset class="q"><legend>${i + 1}. ${e(q)}</legend><div class="opts">${o.map((x, oi) => `<button type="button" class="opt ${ob.ans[i] === oi ? 'picked' : ''}" data-act="ob-ans" data-i="${i}" data-o="${oi}">${e(x)}</button>`).join('')}</div></fieldset>`).join('')}
    <button class="btn" data-act="ob-next" ${Object.keys(ob.ans).length === SC.skillTest.length ? '' : 'disabled'}>See my results</button>`;
  if (ob.step === 3) {
    const sc = Object.fromEntries(SC.specOrder.map(k => [k, 0])); let correct = 0;
    ob.interests.forEach(k => Object.entries(SC.interests.find(x => x[0] === k)[2]).forEach(([s, w]) => sc[s] += w));
    SC.skillTest.forEach(([, , c, w], i) => { if (ob.ans[i] === c) { correct++; Object.entries(w).forEach(([s, v]) => sc[s] += v); } });
    const score = Math.round(correct / SC.skillTest.length * 100), level = score >= 75 ? 'Intermediate' : 'Beginner';
    const top = Object.entries(sc).sort((a, b) => b[1] - a[1]).slice(0, 3), max = top[0][1] || 1;
    ob.result = { score, level };
    body = `<h2>You scored ${score}/100: ${level} level</h2><p class="muted">ScholarAI suggests three specialisations. Pick one to build your roadmap.</p>
      <div class="cards">${top.map(([k, v]) => `<article class="card"><b class="match">${Math.round(v / max * 100)}% fit</b><h3>${SC.specs[k].name}</h3><p class="small muted">${SC.specs[k].skills.join(' · ')}</p><button class="btn small" data-act="ob-pick" data-k="${k}">Choose ${SC.specs[k].short}</button></article>`).join('')}</div>`;
  }
  return `<section class="band"><div class="wrap narrow"><h1>Set up your path</h1>
    <ol class="steps">${steps.map((s, i) => `<li class="${i + 1 === ob.step ? 'on' : i + 1 < ob.step ? 'past' : ''}">${s}</li>`).join('')}</ol><div class="panel">${body}</div>
    <p class="muted small">Retaking onboarding keeps everything already on your skill record.</p></div></section>`;
};
A['ob-int'] = b => { const k = b.dataset.k; ob.interests = ob.interests.includes(k) ? ob.interests.filter(x => x !== k) : [...ob.interests, k]; };
A['ob-ans'] = b => { ob.ans[+b.dataset.i] = +b.dataset.o; };
A['ob-next'] = () => { ob.step++; window.scrollTo(0, 0); };
A['ob-pick'] = b => {
  const st = SC.me(), k = b.dataset.k;
  st.test = ob.result.score; st.level = ob.result.level; st.goal = 'I want to become a ' + SC.specs[k].name;
  if (k !== st.spec) SC.rebuildRoadmap(st, k, st.goal); else SC.log(st, `Retook the AI skill test (${st.test}/100)`);
  ob = { step: 1, interests: [], ans: {} }; SC.toast('Roadmap ready'); location.hash = 's-roadmap';
};
}
