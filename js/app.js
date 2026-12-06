// Shell: home page, portal navigation, routing, events
{
const e = SC.esc, V = SC.views, A = SC.acts;
const $ = s => document.querySelector(s);

V.home = () => {
  const S = SC.state.students, ver = S.reduce((a, s) => a + SC.verified(s).length, 0), me = SC.me();
  const stages = [['Learn', 'AI roadmap'], ['Practice', 'StackPractice'], ['Build', 'Industry projects'], ['Assess', 'AI evaluation'], ['Verify', 'Skill evidence'], ['Get hired', 'Placement and hiring']];
  return `<section class="band home-hero"><div class="wrap">
    <h1>One skill record, from day one of college to placement</h1>
    <p class="lead">StepCode tracks what each CS/IT student can actually do and shows it to their university and to hiring companies. Students learn on it, universities see skills on it, companies hire through it.</p>
    <div class="flow" role="img" aria-label="Students build skills into one StepCode skill record, which feeds a university dashboard and a company shortlist; internships and jobs flow back to students">
      <a class="node" href="#s-dashboard"><b>Students</b><span>Learn, practise and build on a personal AI roadmap</span><em>Open student portal</em></a>
      <div class="arrow"><span>skills</span></div>
      <div class="node core"><b>StepCode</b><span>One skill record for every student</span><small>${S.length} students · ${ver} verified projects · ${SC.state.posts.length} open roles</small></div>
      <div class="fork"><a class="node" href="#u-overview"><b>Universities</b><span>See every student's skills on a live dashboard</span><em>Open university portal</em></a>
        <a class="node" href="#c-match"><b>Companies</b><span>Get a skill-based shortlist and hire through the portal</span><em>Open company portal</em></a></div>
      <div class="back"><span>internships and jobs</span></div>
    </div>
    <p class="muted small try">Try it: submit a project as ${e(me.name)}, verify it in the University portal, then watch the shortlist change in the Company portal.</p>
  </div></section>
  <section class="band"><div class="wrap"><h2>The whole journey in six stages</h2>
    <ol class="chev">${stages.map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol>
    <p class="muted">Most tools stop after two or three stages. StepCode carries the same student record through all six, so getting hired rests on evidence.</p></div></section>
  <section class="band alt"><div class="wrap grid3">
    <div><h3>For students</h3><ul class="ticks"><li>Personal AI roadmap (StackMaps)</li><li>Lessons and StackPractice</li><li>Faculty-guided projects</li><li>ScholarAI doubts and mock interviews</li><li>Internship and job applications</li></ul></div>
    <div><h3>For universities</h3><ul class="ticks"><li>Faculty dashboard and project verification</li><li>Batch-wise skill data by specialisation</li><li>Early alerts and nudges</li><li>Readiness reports for the placement cell</li></ul></div>
    <div><h3>For companies</h3><ul class="ticks"><li>AI Skill Match shortlists</li><li>Verified projects and scores</li><li>Internship and job posts</li><li>Train-to-Hire pathways</li><li>Pay only on a hire</li></ul></div>
  </div></section>
  <section class="band"><div class="wrap grid2">
    <div><h2>Who pays</h2><table class="tbl"><tbody><tr><td>Universities</td><td class="num"><b>₹1,500</b> per student per year</td></tr><tr><td>Companies</td><td class="num"><b>4.33%</b> per successful hire</td></tr><tr><td>Students</td><td class="num">Free</td></tr></tbody></table>
      <p class="muted small">A common agency rate is 8.33%.</p></div>
    <div><h2>How StepCode differs</h2><div class="scroll"><table class="tbl cmp"><thead><tr><th>Capability</th><th>LMS</th><th>Coding sites</th><th>Hiring sites</th><th>StepCode</th></tr></thead><tbody>
      ${[['Role-based learning path', 'Partly', 'Partly', 'No'], ['Project-based work', 'Partly', 'Partly', 'No'], ['Continuous skill measurement', 'No', 'Partly', 'No'], ['Verified skill evidence', 'No', 'Partly', 'Partly'], ['Analytics for placement cells', 'Partly', 'Partly', 'No'], ['Direct link to hiring', 'No', 'Partly', 'Yes']].map(r => `<tr><td>${r[0]}</td>${r.slice(1).map(c => `<td>${c}</td>`).join('')}<td><b>Yes</b></td></tr>`).join('')}
    </tbody></table></div><p class="muted small">StepCode's own assessment, from its pitch deck.</p></div>
  </div></section>`;
};

const portals = {
  s: { name: 'Student', nav: [['s-dashboard', 'Dashboard'], ['s-roadmap', 'My roadmap'], ['s-practice', 'StackPractice'], ['s-projects', 'Projects'], ['s-scholar', 'ScholarAI'], ['s-jobs', 'Opportunities'], ['s-profile', 'Profile'], ['s-onboard', 'Retake skill test']] },
  u: { name: 'University', nav: [['u-overview', 'Overview'], ['u-students', 'Students'], ['u-verify', 'Verify projects']] },
  c: { name: 'Company', nav: [['c-match', 'AI Skill Match'], ['c-roles', 'Roles and hires'], ['c-train', 'Train-to-Hire']] }
};
const first = { s: 's-dashboard', u: 'u-overview', c: 'c-match' };

function render(keepScroll) {
  const v = V[location.hash.slice(1)] ? location.hash.slice(1) : 'home';
  const p = v === 'home' ? null : v[0];
  document.querySelectorAll('#portals a').forEach(a => a.toggleAttribute('aria-current', a.dataset.p === p));
  const unread = SC.me().notes.filter(n => !n.read).length, q = SC.state.students.flatMap(s => s.projects.filter(x => x.status === 'Submitted')).length;
  $('#subnav').innerHTML = p ? portals[p].nav.map(([h, l]) => `<a href="#${h}" ${h === v ? 'aria-current="page"' : ''}>${l}${h === 's-dashboard' && unread ? ` <i class="dot">${unread}</i>` : ''}${h === 'u-verify' && q ? ` <i class="dot">${q}</i>` : ''}</a>`).join('') : '';
  $('#subnav').hidden = !p;
  const y = scrollY;
  $('#view').innerHTML = V[v]();
  document.title = p ? `${portals[p].name} · StepCode` : 'StepCode';
  if (keepScroll) scrollTo(0, y); else scrollTo(0, 0);
  document.querySelectorAll('.stack').forEach(t => { const hs = [...t.querySelectorAll('thead th')].map(h => h.textContent); t.querySelectorAll('tbody tr').forEach(r => [...r.cells].forEach((c, i) => c.dataset.l = hs[i] || '')); });
  const c = $('#chat'); if (c) c.scrollTop = c.scrollHeight;
  if (SC.focusChat) { $('#chat-in')?.focus(); SC.focusChat = false; }
  if (SC.keepFocus) { const el = document.querySelector(`[data-on="${SC.keepFocus}"]`); if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); } SC.keepFocus = null; }
}
SC.render = render;
$('#portals').innerHTML = Object.entries(portals).map(([k, p]) => `<a href="#${first[k]}" data-p="${k}">${p.name}</a>`).join('');
addEventListener('hashchange', () => render(false));

SC.toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(SC.toast.h); SC.toast.h = setTimeout(() => t.classList.remove('on'), 2200); };
const commit = () => { SC.save(); if (SC.noRender) { SC.noRender = false; return; } render(true); };

// Profile modal, used by faculty and recruiters
const dlg = $('#dlg');
A.open = b => { $('#dlg-body').innerHTML = SC.profileHTML(SC.byId(b.dataset.id), b.dataset.viewer); dlg.showModal(); SC.noRender = true; };
$('#dlg-close').addEventListener('click', () => dlg.close());
dlg.addEventListener('click', ev => { if (ev.target === dlg) dlg.close(); });
A.reset = () => { SC.reset(); SC.toast('Demo data reset'); location.hash = 'home'; };

document.addEventListener('click', ev => {
  const b = ev.target.closest('[data-act]'); if (!b || b.disabled) return;
  const fn = A[b.dataset.act]; if (!fn) return;
  if (b.tagName === 'BUTTON' && b.type !== 'submit') ev.preventDefault();
  fn(b, ev);
  if (b.tagName === 'A') { SC.save(); return; }
  commit();
});
document.addEventListener('change', ev => {
  const t = ev.target;
  if (t.dataset.on && SC.ons[t.dataset.on] && (t.tagName === 'SELECT' || t.type === 'checkbox')) { SC.ons[t.dataset.on](t); commit(); }
});
document.addEventListener('input', ev => { const t = ev.target; if (t.dataset.on && t.tagName === 'INPUT' && t.type !== 'checkbox') { SC.ons[t.dataset.on](t); commit(); } });
document.addEventListener('submit', ev => {
  const f = ev.target.closest('[data-form]'); if (!f) return; ev.preventDefault();
  SC.forms[f.dataset.form](f, ev.submitter); commit();
});

render(false);
}
