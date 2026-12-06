// App shell: routing, sidebar layout, events
{
const e = SC.esc, V = SC.views, A = SC.acts;
const $ = s => document.querySelector(s);

const portals = {
  s: { name: 'Student', nav: [['s-dashboard', 'Dashboard', 'home'], ['s-roadmap', 'My roadmap', 'map'], ['s-practice', 'StackPractice', 'check'], ['s-projects', 'Projects', 'folder'], ['s-scholar', 'ScholarAI', 'chat'], ['s-jobs', 'Opportunities', 'brief'], ['s-profile', 'Profile', 'user'], ['s-onboard', 'Skill test', 'refresh']] },
  u: { name: 'University', nav: [['u-overview', 'Overview', 'chart'], ['u-students', 'Students', 'users'], ['u-verify', 'Verify projects', 'shield']] },
  c: { name: 'Company', nav: [['c-match', 'AI Skill Match', 'target'], ['c-roles', 'Roles and hires', 'brief'], ['c-train', 'Train-to-Hire', 'layers']] }
};
const who = r => r === 's' ? [SC.me().name, `${SC.me().roll} · ${SC.specs[SC.me().spec].short}`] : r === 'u' ? [SC.state.faculty, SC.uniName] : [SC.state.company, 'Recruiter'];
const initials = n => n.replace(/^(Dr\.|Prof\.)\s*/, '').split(' ').map(x => x[0]).join('').slice(0, 2);

function shell(v, r, body) {
  const p = portals[r], [n, sub] = who(r);
  const unread = SC.me().notes.filter(x => !x.read).length;
  const queue = SC.state.students.flatMap(s => s.projects.filter(x => x.status === 'Submitted')).length;
  const badge = h => h === 's-dashboard' && unread ? `<i class="dot">${unread}</i>` : h === 'u-verify' && queue ? `<i class="dot">${queue}</i>` : '';
  return `<div class="app">
  <aside class="side">
    <a class="brand" href="#home">${SC.logo}<span>StepCode</span></a>
    <p class="side-label">${p.name} portal</p>
    <nav class="side-nav" aria-label="${p.name} portal">${p.nav.map(([h, l, ic]) => `<a href="#${h}" ${h === v ? 'aria-current="page"' : ''}>${SC.icon(ic)}<span>${l}</span>${badge(h)}</a>`).join('')}</nav>
    <div class="side-foot">
      <div class="me"><div class="avatar sm">${e(initials(n))}</div><div><b>${e(n)}</b><small>${e(sub)}</small></div></div>
      <a class="side-btn" href="#signin">${SC.icon('refresh', 18)} Switch account</a>
      <button type="button" class="side-btn" data-act="signout">${SC.icon('out', 18)} Sign out</button>
      <button type="button" class="side-btn subtle" data-act="reset">Reset demo data</button>
    </div>
  </aside>
  <div class="app-main">${body}</div></div>`;
}

function render(keepScroll) {
  let v = V[location.hash.slice(1)] ? location.hash.slice(1) : 'home';
  const r = ['s', 'u', 'c'].includes(v[0]) && v[1] === '-' ? v[0] : null;
  if (r && SC.state.session !== r) { SC.state.session = r; SC.save(); } // deep links sign in as that role in this demo
  const y = scrollY;
  $('#root').innerHTML = r ? shell(v, r, V[v]()) : V[v]();
  document.title = r ? `${portals[r].nav.find(x => x[0] === v)?.[1] || ''} · StepCode` : v === 'signin' ? 'Sign in · StepCode' : 'StepCode';
  document.body.className = r ? 'in-app' : 'site';
  document.querySelectorAll('.stack').forEach(t => { const hs = [...t.querySelectorAll('thead th')].map(h => h.textContent); t.querySelectorAll('tbody tr').forEach(row => [...row.cells].forEach((c, i) => c.dataset.l = hs[i] || '')); });
  if (keepScroll) scrollTo(0, y); else if (SC.pendingScroll) { document.getElementById(SC.pendingScroll)?.scrollIntoView(); SC.pendingScroll = null; } else scrollTo(0, 0);
  const c = $('#chat'); if (c) c.scrollTop = c.scrollHeight;
  if (SC.focusChat) { $('#chat-in')?.focus(); SC.focusChat = false; }
  if (SC.keepFocus) { const el = document.querySelector(`[data-on="${SC.keepFocus}"]`); if (el) { el.focus(); el.setSelectionRange(el.value.length, el.value.length); } SC.keepFocus = null; }
}
SC.render = render;
addEventListener('hashchange', () => render(false));

SC.toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(SC.toast.h); SC.toast.h = setTimeout(() => t.classList.remove('on'), 2200); };
const commit = () => { SC.save(); if (SC.noRender) { SC.noRender = false; return; } render(true); };

const dlg = $('#dlg');
A.open = b => { $('#dlg-body').innerHTML = SC.profileHTML(SC.byId(b.dataset.id), b.dataset.viewer); dlg.showModal(); SC.noRender = true; };
$('#dlg-close').addEventListener('click', () => dlg.close());
dlg.addEventListener('click', ev => { if (ev.target === dlg) dlg.close(); });
A.reset = () => { SC.reset(); SC.toast('Demo data reset'); location.hash = 'home'; SC.noRender = true; };
A.signout = () => { SC.state.session = null; location.hash = 'home'; SC.noRender = true; };

document.addEventListener('click', ev => {
  const b = ev.target.closest('[data-act]'); if (!b || b.disabled) return;
  const fn = A[b.dataset.act]; if (!fn) return;
  if (b.tagName === 'BUTTON' && b.type !== 'submit') ev.preventDefault();
  fn(b, ev);
  if (b.tagName === 'A') { SC.save(); return; }
  commit();
});
document.addEventListener('change', ev => { const t = ev.target; if (t.dataset.on && SC.ons[t.dataset.on] && (t.tagName === 'SELECT' || t.type === 'checkbox')) { SC.ons[t.dataset.on](t); commit(); } });
document.addEventListener('input', ev => { const t = ev.target; if (t.dataset.on && t.tagName === 'INPUT' && t.type !== 'checkbox') { SC.ons[t.dataset.on](t); commit(); } });
document.addEventListener('submit', ev => { const f = ev.target.closest('[data-form]'); if (!f) return; ev.preventDefault(); SC.forms[f.dataset.form](f, ev.submitter); commit(); });

render(false);
}
