// Company portal: AI Skill Match, roles, Train-to-Hire
{
const e = SC.esc, V = SC.views, A = SC.acts;
const stages = ['Recommended', 'Applied', 'Shortlisted', 'Interview', 'Hired', 'Not selected'];
let sel = null, showAll = false, plan = null;
const myPosts = () => SC.state.posts.filter(p => p.company === SC.state.company);
const fee = p => p.type === 'Job' ? p.pay * SC.FEE : 0;

const head = () => `<div class="co-bar"><label>Signed in as <select data-on="co">${SC.companies.map(c => `<option ${c === SC.state.company ? 'selected' : ''}>${e(c)}</option>`).join('')}</select></label><small class="muted">Sample hiring partners</small></div>`;
SC.ons['co'] = el => { SC.state.company = el.value; sel = null; };

V['c-match'] = () => {
  const posts = myPosts();
  if (!posts.length) return `<section class="band"><div class="wrap">${head()}<h1>No roles yet</h1><p class="lead">Post a role to get an AI shortlist.</p><a class="btn" href="#c-roles">Post a role</a></div></section>`;
  const post = posts.find(p => p.id === sel) || posts[0]; sel = post.id;
  const pool = SC.state.students.filter(s => s.spec === post.spec).map(s => ({ s, m: SC.match(s, post), r: SC.readiness(s), st: SC.stage(post.id, s.id) || 'Recommended' })).sort((a, b) => b.m - a.m);
  const list = showAll ? pool : pool.filter(x => x.r >= post.min || x.st !== 'Recommended');
  const hired = pool.filter(x => x.st === 'Hired').length;
  const count = st => pool.filter(x => x.st === st && (st !== 'Recommended' || x.r >= post.min)).length;
  return `<section class="band"><div class="wrap">${head()}
    <div class="row-between top-row"><div><h1>${list.filter(x => x.r >= post.min).length} candidates are ready for ${e(post.title)}</h1>
      <p class="lead">AI Skill Match ranks ${pool.length} students in the ${SC.specs[post.spec].short} pool by evidence: readiness, required skills and faculty-verified projects. No resumes to screen.</p></div>
      <label>Role <select data-on="sel">${posts.map(p => `<option value="${p.id}" ${p.id === post.id ? 'selected' : ''}>${e(p.title)}</option>`).join('')}</select></label></div>
    <ol class="funnel">${stages.slice(0, 5).map(s => `<li><b>${count(s)}</b><span>${s}</span></li>`).join('')}<li class="hire"><b>${hired}/${post.openings}</b><span>Openings filled</span></li></ol>
    <div class="scroll"><table class="tbl stack"><thead><tr><th>Candidate</th><th class="num">Match</th><th class="num">Readiness</th>${post.skills.map(k => `<th class="num">${e(k)}</th>`).join('')}<th>Evidence</th><th>Stage</th></tr></thead><tbody>
    ${list.map(({ s, m, r, st }) => `<tr class="${r < post.min ? 'dim' : ''}"><td><button class="linkbtn" data-act="open" data-id="${s.id}" data-viewer="company">${e(s.name)}</button>${st === 'Applied' || s.apps.some(a => a.post === post.id && !a.viaMatch) ? ' <span class="tag">Applied</span>' : ''}</td>
      <td class="num"><b>${m}%</b></td><td class="num">${r}</td>${post.skills.map(k => `<td class="num">${s.skills[k] || 0}</td>`).join('')}
      <td class="small">${SC.verified(s).length} verified project${SC.verified(s).length === 1 ? '' : 's'}</td>
      <td><select data-on="stage" data-sid="${s.id}" aria-label="Stage for ${e(s.name)}">${stages.map(x => `<option ${x === st ? 'selected' : ''}>${x}</option>`).join('')}</select></td></tr>`).join('')}
    </tbody></table></div>
    <label class="check" style="margin-top:12px"><input type="checkbox" data-on="all" ${showAll ? 'checked' : ''}> Also show candidates below the readiness bar (${post.min})</label>
    <div class="grid2" style="margin-top:24px">
      <div class="panel"><h2>Cost of this hire</h2>${post.type === 'Job' ? `<p>StepCode fee: 4.33% of ${SC.inr(post.pay)} CTC</p><p class="big">${SC.inr(fee(post))} per hire</p><p class="muted small">A typical agency at 8.33% would charge ${SC.inr(post.pay * SC.AGENCY)}: you save ${SC.inr(post.pay * (SC.AGENCY - SC.FEE))} per hire. You pay only when someone is hired.</p>` : '<p>Internship pipelines carry no fee in this demo; the 4.33% fee applies when a hire is made for a full-time role.</p>'}</div>
      <details class="panel"><summary>How AI Skill Match ranks candidates (prompt)</summary><pre class="prompt">${e(SC.matchPrompt(post))}</pre></details>
    </div></div></section>`;
};
SC.ons.sel = el => { sel = el.value; };
SC.ons.all = el => { showAll = el.checked; };
SC.ons.stage = el => { SC.setStage(sel, el.dataset.sid, el.value); SC.toast(`${SC.byId(el.dataset.sid).name}: ${el.value}`); };

V['c-roles'] = () => {
  const posts = myPosts();
  const hires = SC.state.posts.flatMap(p => Object.entries(SC.state.pipeline[p.id] || {}).filter(([, s]) => s === 'Hired').map(([sid]) => ({ p, s: SC.byId(sid) }))).filter(h => h.p.company === SC.state.company);
  return `<section class="band"><div class="wrap">${head()}<div class="split">
    <div><h1>Roles</h1><p class="lead">Describe the skill profile you need. StepCode matches it to students tracked as ready.</p>
      ${posts.map(p => { const pool = SC.state.students.filter(s => s.spec === p.spec && SC.readiness(s) >= p.min).length;
        return `<article class="card"><div class="row-between"><span class="tag">${p.type}</span><small class="muted">${p.openings} opening${p.openings > 1 ? 's' : ''}</small></div><h3>${e(p.title)}</h3>
        <p class="small muted">${SC.specs[p.spec].name} · ${p.skills.map(e).join(', ')} · readiness ${p.min}+ · ${p.type === 'Job' ? SC.inr(p.pay) + ' CTC' : SC.inr(p.pay) + '/month'}</p>
        <div class="row"><b>${pool} ready candidates</b><a class="btn small" href="#c-match" data-act="pick" data-id="${p.id}">Open shortlist</a></div></article>`; }).join('') || '<p class="muted">No roles yet.</p>'}
      <h2 style="margin-top:28px">Hires and fees</h2>${hires.length ? `<table class="tbl"><thead><tr><th>Hire</th><th>Role</th><th class="num">Fee</th></tr></thead><tbody>${hires.map(h => `<tr><td>${e(h.s.name)}</td><td>${e(h.p.title)}</td><td class="num">${h.p.type === 'Job' ? SC.inr(fee(h.p)) : '—'}</td></tr>`).join('')}</tbody></table><p class="small">Total: <b>${SC.inr(hires.reduce((a, h) => a + fee(h.p), 0))}</b></p>` : '<p class="muted">Mark a candidate as Hired in the shortlist to see the fee here.</p>'}
    </div>
    <form class="panel sticky" data-form="role"><h2>Post a role</h2>
      <label for="r-t">Title</label><input id="r-t" name="t" required placeholder="e.g. Cloud Support Intern">
      <div class="grid2 tight"><div><label for="r-ty">Type</label><select id="r-ty" name="ty"><option>Internship</option><option>Job</option></select></div>
      <div><label for="r-sp">Specialisation</label><select id="r-sp" name="sp" data-on="role-spec">${SC.specOrder.map(k => `<option value="${k}">${SC.specs[k].short}</option>`).join('')}</select></div></div>
      <fieldset class="plain"><legend>Required skills</legend><div class="chips" id="role-skills">${SC.specs.aiml.skills.map(k => `<label class="chip-c"><input type="checkbox" name="sk" value="${e(k)}"> ${e(k)}</label>`).join('')}</div></fieldset>
      <div class="grid2 tight"><div><label for="r-min">Min readiness</label><input id="r-min" name="min" type="number" min="0" max="100" value="60"></div>
      <div><label for="r-op">Openings</label><input id="r-op" name="op" type="number" min="1" value="2"></div></div>
      <label for="r-pay">CTC per year, or stipend per month (₹)</label><input id="r-pay" name="pay" type="number" min="0" value="25000">
      <button class="btn" style="margin-top:14px">Post and match</button></form>
  </div></div></section>`;
};
A.pick = b => { sel = b.dataset.id; };
SC.ons['role-spec'] = el => { document.getElementById('role-skills').innerHTML = SC.specs[el.value].skills.map(k => `<label class="chip-c"><input type="checkbox" name="sk" value="${e(k)}"> ${e(k)}</label>`).join(''); SC.noRender = true; };
SC.forms.role = f => {
  const fd = new FormData(f), sk = fd.getAll('sk');
  if (!sk.length) { SC.toast('Pick at least one required skill'); SC.noRender = true; return; }
  const p = { id: 'p' + Date.now(), company: SC.state.company, title: fd.get('t').trim(), type: fd.get('ty'), spec: fd.get('sp'), skills: sk, min: +fd.get('min'), pay: +fd.get('pay'), openings: +fd.get('op') };
  SC.state.posts.push(p); sel = p.id; SC.toast('Role posted: shortlist ready'); location.hash = 'c-match';
};

V['c-train'] = () => `<section class="band"><div class="wrap">${head()}<div class="split">
  <div><h1>Train-to-Hire</h1><p class="lead">Specify your stack. ScholarAI builds a targeted pathway from StepCode modules, ending in a sandbox task; students who pass move straight to interviews.</p>
    <form class="panel" data-form="train"><label for="t-stack">Your stack</label><input id="t-stack" name="stack" value="${e(plan?.stack || 'AWS, Terraform, Docker, Python')}">
      <div class="grid2 tight"><div><label for="t-w">Weeks</label><input id="t-w" name="weeks" type="number" min="4" max="16" value="${plan?.weeks || 8}"></div><div><label for="t-n">Cohort size</label><input id="t-n" name="size" type="number" min="5" value="${plan?.size || 20}"></div></div>
      <button class="btn" style="margin-top:14px">Build pathway</button></form>
    ${SC.state.programs.filter(g => g.company === SC.state.company).length ? `<h2 style="margin-top:28px">Your programmes</h2>${SC.state.programs.filter(g => g.company === SC.state.company).map(g => `<div class="card"><b>${e(g.stack)}</b><p class="small muted">${g.weeks} weeks · ${g.joined.length} of ${g.size} joined</p></div>`).join('')}` : ''}
  </div>
  <div class="sticky">${plan ? `<div class="panel"><h2>${plan.weeks}-week pathway</h2>${plan.mods.length ? `<ol class="timeline wk">${plan.mods.map((m, i) => { const w0 = Math.floor(i * plan.weeks / plan.mods.length) + 1, w1 = Math.floor((i + 1) * plan.weeks / plan.mods.length); return `<li><time>Week ${w0}${w1 > w0 ? '–' + w1 : ''}</time><b>${e(m.t)}</b><br><small class="muted">${m.lessons.map(e).join(' · ')}</small></li>`; }).join('')}<li><time>Final</time><b>Sandbox task</b><br><small class="muted">A task built on ${e(plan.stack)} that mirrors your real work, graded by your engineers; pass bar 70.</small></li></ol>
    <button class="btn" data-act="launch">Launch programme to students</button>` : '<p>No StepCode modules match that stack. Try names like AWS, Docker, React, SQL or Kubernetes.</p>'}</div>
    <details class="panel"><summary>Prompt used to build this pathway</summary><pre class="prompt">${e(plan.prompt)}</pre></details>` : '<div class="panel"><p class="muted">Your pathway appears here.</p></div>'}</div>
</div></div></section>`;
SC.forms.train = f => { const d = Object.fromEntries(new FormData(f)); plan = { ...SC.trainPlan(d.stack, +d.weeks), stack: d.stack.trim(), weeks: +d.weeks, size: +d.size }; };
A.launch = () => { SC.state.programs.push({ company: SC.state.company, stack: plan.stack, weeks: plan.weeks, size: plan.size, mods: plan.mods.map(m => m.t), spec: plan.spec, joined: [] }); plan = null; SC.toast('Launched: students see it under Opportunities'); };
}
