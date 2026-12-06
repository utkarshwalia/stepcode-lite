// University portal: faculty and placement cell
{
const e = SC.esc, V = SC.views, A = SC.acts;
let filt = { spec: 'all', q: '', sort: 'ready', alert: false }, best = 'aiml';

V['u-overview'] = () => {
  const S = SC.state.students, rs = S.map(SC.readiness);
  const avg = Math.round(rs.reduce((a, b) => a + b, 0) / S.length);
  const ready = rs.filter(r => r >= 70).length, alerts = S.filter(SC.alert);
  const queue = S.flatMap(s => s.projects.filter(p => p.status === 'Submitted')).length;
  const bySpec = SC.specOrder.map(k => { const g = S.filter(s => s.spec === k); return { k, n: g.length, avg: g.length ? Math.round(g.reduce((a, s) => a + SC.readiness(s), 0) / g.length) : 0, ready: g.filter(s => SC.readiness(s) >= 70).length }; });
  const buckets = [0, 20, 40, 60, 80].map(lo => ({ lo, n: rs.filter(r => r >= lo && r < lo + 20 + (lo === 80 ? 1 : 0)).length }));
  const bmax = Math.max(...buckets.map(b => b.n));
  const top = S.filter(s => s.spec === best).sort((a, b) => SC.readiness(b) - SC.readiness(a)).slice(0, 5);
  return `<section class="band hero-u"><div class="wrap">
    <p class="eyebrow-s">${e(SC.uniName)} · Batch 2027 · sample data</p>
    <h1>${ready} of ${S.length} students are placement-ready; ${alerts.length} need help now</h1>
    <div class="tiles four">
      <div class="tile"><b>${S.length}</b><span>Students tracked</span></div>
      <div class="tile"><b>${avg}</b><span>Average readiness</span></div>
      <div class="tile"><b>${ready}</b><span>Ready (70+)</span></div>
      <div class="tile alert"><b>${alerts.length}</b><span>Early alerts</span></div>
    </div></div></section>
  <section class="band"><div class="wrap grid2">
    <div class="panel"><h2>Readiness by specialisation</h2><p class="muted small">Average score; bar label shows students ready out of total.</p>
      ${bySpec.map(b => `<div class="kv wide"><span>${SC.specs[b.k].short}</span>${SC.meter(b.avg)}<b>${b.avg}</b><small class="muted nowrap">${b.ready}/${b.n} ready</small></div>`).join('')}
      <h2 style="margin-top:24px">Spread of readiness scores</h2>
      <div class="hist">${buckets.map(b => `<div><span class="n">${b.n}</span><i style="height:${bmax ? b.n / bmax * 100 : 0}%" class="${b.lo >= 60 ? 'hi' : b.lo < 40 ? 'lo' : ''}"></i><span>${b.lo}–${b.lo === 80 ? 100 : b.lo + 19}</span></div>`).join('')}</div></div>
    <div class="panel"><div class="row-between"><h2>Early alerts</h2><a class="link" href="#u-students" data-act="only-alerts">See all</a></div>
      <ul class="alerts">${alerts.slice(0, 6).map(s => `<li><div><button class="linkbtn" data-act="open" data-id="${s.id}">${e(s.name)}</button><small class="muted"> · ${SC.specs[s.spec].short} · readiness ${SC.readiness(s)}</small><div class="small badt">${e(SC.alert(s))}</div></div>
        ${s.notes.some(n => n.from === SC.state.faculty && n.date === SC.today()) ? '<span class="tag ok">Nudged</span>' : `<button class="btn small ghost" data-act="nudge" data-id="${s.id}">Nudge</button>`}</li>`).join('') || '<li class="muted">No students need help right now.</li>'}</ul>
      <p class="muted small">Alerts fire when a student is inactive for 10+ days, readiness drops below 35, or a project needs changes.</p></div>
  </div></section>
  <section class="band alt"><div class="wrap grid2">
    <div><h2>“Who are your best students for this track?”</h2><p class="muted">The question a company asks the placement cell. The answer is names with evidence, not a CGPA list.</p>
      <div class="chips">${SC.specOrder.map(k => `<button type="button" class="chip" aria-pressed="${k === best}" data-act="best" data-k="${k}">${SC.specs[k].short}</button>`).join('')}</div></div>
    <div class="panel"><table class="tbl"><thead><tr><th>Student</th><th class="num">Readiness</th><th class="num">Verified</th><th>Strongest skill</th></tr></thead><tbody>${top.map(s => { const sk = SC.specSkills(s).sort((a, b) => b[1] - a[1])[0];
      return `<tr><td><button class="linkbtn" data-act="open" data-id="${s.id}">${e(s.name)}</button></td><td class="num">${SC.readiness(s)}</td><td class="num">${SC.verified(s).length}</td><td>${e(sk[0])} ${sk[1]}</td></tr>`; }).join('')}</tbody></table></div>
  </div></section>
  <section class="band"><div class="wrap grid2">
    <div class="panel"><h2>Verification queue</h2><p class="big">${queue} project${queue === 1 ? '' : 's'} waiting</p><a class="btn" href="#u-verify">Review projects</a></div>
    <div class="panel"><h2>Plan and billing</h2><p>${S.length} students × ${SC.inr(SC.PRICE_PER_STUDENT)} per student per year</p><p class="big">${SC.inr(S.length * SC.PRICE_PER_STUDENT)} a year</p><p class="muted small">Universities pay per student. Students pay nothing.</p></div>
  </div></section>`;
};
A.best = b => { best = b.dataset.k; };
A['only-alerts'] = () => { filt.alert = true; };
A.nudge = b => { const s = SC.byId(b.dataset.id), sp = SC.specs[s.spec], nx = sp.modules.find((_, i) => !(s.done[s.spec] || []).includes(i));
  SC.notify(s, SC.state.faculty, `Checking in: let's get you moving again.${nx ? ' Try "' + nx.t + '" this week; I am free on Thursday if you are stuck.' : ''}`); SC.toast('Nudge sent to ' + s.name); };

V['u-students'] = () => {
  let S = SC.state.students.filter(s => (filt.spec === 'all' || s.spec === filt.spec) && (!filt.alert || SC.alert(s)) && (s.name + s.roll).toLowerCase().includes(filt.q.toLowerCase()));
  const key = { ready: s => -SC.readiness(s), name: s => s.name, last: s => -SC.daysSince(s.last) }[filt.sort];
  S = S.slice().sort((a, b) => { const x = key(a), y = key(b); return x < y ? -1 : x > y ? 1 : 0; });
  return `<section class="band"><div class="wrap"><h1>Students</h1><p class="lead">Every student's skill record, live. Open a row for the full evidence profile.</p>
    <div class="filters">
      <label>Track <select data-on="f-spec"><option value="all">All tracks</option>${SC.specOrder.map(k => `<option value="${k}" ${filt.spec === k ? 'selected' : ''}>${SC.specs[k].short}</option>`).join('')}</select></label>
      <label>Sort <select data-on="f-sort">${[['ready', 'Readiness'], ['name', 'Name'], ['last', 'Least recently active']].map(([v, l]) => `<option value="${v}" ${filt.sort === v ? 'selected' : ''}>${l}</option>`).join('')}</select></label>
      <label>Search <input data-on="f-q" value="${e(filt.q)}" placeholder="Name or roll number"></label>
      <label class="check"><input type="checkbox" data-on="f-alert" ${filt.alert ? 'checked' : ''}> Alerts only</label>
    </div>
    <p class="muted small">${S.length} student${S.length === 1 ? '' : 's'}</p>
    <div class="scroll"><table class="tbl stack"><thead><tr><th>Student</th><th>Track</th><th class="num">Roadmap</th><th class="num">Readiness</th><th class="num">Verified projects</th><th>Last active</th><th>Status</th></tr></thead><tbody>
    ${S.map(s => { const al = SC.alert(s), d = SC.daysSince(s.last);
      return `<tr><td><button class="linkbtn" data-act="open" data-id="${s.id}">${e(s.name)}</button><small class="muted"> ${e(s.roll)}</small></td><td>${SC.specs[s.spec].short}</td><td class="num">${SC.progress(s)}%</td><td class="num"><b>${SC.readiness(s)}</b></td><td class="num">${SC.verified(s).length}</td><td class="nowrap">${d === 0 ? 'Today' : d + ' days ago'}</td><td>${al ? `<span class="tag bad">${e(al)}</span>` : SC.readiness(s) >= 70 ? '<span class="tag ok">Ready</span>' : '<span class="tag">On track</span>'}</td></tr>`; }).join('')}
    </tbody></table></div></div></section>`;
};
SC.ons ||= {};
SC.ons['f-spec'] = el => { filt.spec = el.value; };
SC.ons['f-sort'] = el => { filt.sort = el.value; };
SC.ons['f-q'] = el => { filt.q = el.value; SC.keepFocus = 'f-q'; };
SC.ons['f-alert'] = el => { filt.alert = el.checked; };

V['u-verify'] = () => {
  const items = SC.state.students.flatMap(s => s.projects.filter(p => p.status === 'Submitted').map(p => ({ s, p })));
  return `<section class="band"><div class="wrap"><h1>Verify projects</h1><p class="lead">Signed in as ${e(SC.state.faculty)}. A verified score becomes evidence on the student's profile and raises their readiness.</p>
    ${items.length ? `<div class="cards">${items.map(({ s, p }) => `<form class="card" data-form="verify" data-sid="${s.id}" data-pid="${p.id}">
      <div class="row-between"><span class="tag">${e(p.skill)}</span><small class="muted">${SC.niceDate(p.date)}</small></div>
      <h3>${e(p.title)}</h3><p class="small"><button type="button" class="linkbtn" data-act="open" data-id="${s.id}">${e(s.name)}</button> · ${SC.specs[s.spec].short} · ${e(p.repo)}</p><p class="small">${e(p.desc)}</p>
      <label for="sc-${p.id}">Score <output>75</output></label><input type="range" id="sc-${p.id}" name="score" min="0" max="100" value="75" oninput="this.previousElementSibling.querySelector('output').textContent=this.value">
      <label for="nt-${p.id}">Feedback</label><textarea id="nt-${p.id}" name="note" rows="2" placeholder="What was good, what to improve"></textarea>
      <div class="row"><button class="btn small" name="v" value="ok">Verify</button><button class="btn small ghost" name="v" value="chg">Request changes</button></div></form>`).join('')}</div>` : '<div class="panel"><p>The queue is empty. Submit a project from the Student portal to see it arrive here.</p></div>'}
  </div></section>`;
};
SC.forms.verify = (f, sub) => {
  const s = SC.byId(f.dataset.sid), p = s.projects.find(x => x.id === f.dataset.pid), d = Object.fromEntries(new FormData(f));
  p.by = SC.state.faculty; p.note = d.note.trim();
  if (sub?.value === 'chg') { if (!p.note) { SC.toast('Add feedback so the student knows what to change'); return; } p.status = 'Changes requested'; SC.notify(s, p.by, `Changes requested on "${p.title}": ${p.note}`); SC.toast('Sent back with feedback'); }
  else { p.status = 'Verified'; p.score = +d.score; SC.bump(s, p.skill, Math.round(p.score / 5)); SC.log(s, `Project verified by ${p.by}: ${p.title} (${p.score})`); SC.notify(s, p.by, `Verified "${p.title}" with ${p.score}/100.${p.note ? ' ' + p.note : ''}`); SC.toast('Verified: added to ' + s.name + "'s evidence"); }
};
}
