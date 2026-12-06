// Marketing site: landing page and sign-in
{
const e = SC.esc, V = SC.views, A = SC.acts;

const P = {
  home: 'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z', map: 'M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14',
  check: 'M4 4h16v16H4zM8 12l3 3 5-6', folder: 'M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z',
  chat: 'M4 5h16v11H9l-5 4z', brief: 'M3 8h18v12H3zM8 8V5h8v3M3 13h18', user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-4 4-6 8-6s7 2 8 6',
  refresh: 'M20 11a8 8 0 1 0-2 6M20 4v7h-7', chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2', users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c.8-3.5 3.5-5 7-5s6.2 1.5 7 5M16 4a4 4 0 0 1 0 7M18 15c2 .5 3.4 2.2 4 6',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z M9 12l2 2 4-4', target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h.01',
  layers: 'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5', out: 'M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10', arrow: 'M5 12h14M13 6l6 6-6 6'
};
SC.icon = (k, s = 20) => `<svg class="ico" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${P[k]}"/></svg>`;
SC.logo = `<svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true"><rect x="1" y="18" width="8" height="9" rx="2" fill="currentColor"/><rect x="10" y="10" width="8" height="17" rx="2" fill="var(--blue)"/><rect x="19" y="2" width="8" height="25" rx="2" fill="currentColor"/></svg>`;

const navLinks = [['students', 'Students'], ['universities', 'Universities'], ['companies', 'Companies'], ['how', 'How it works'], ['pricing', 'Pricing']];
SC.siteHead = () => `<header class="site-head"><div class="wrap site-head-in">
  <a class="brand" href="#home">${SC.logo}<span>StepCode</span></a>
  <nav class="site-nav" aria-label="Main">${navLinks.map(([id, l]) => `<button type="button" data-act="goto" data-to="${id}">${l}</button>`).join('')}</nav>
  <div class="site-cta"><a class="btn ghost small" href="#signin">Sign in</a><button type="button" class="btn small" data-act="goto" data-to="contact">Book a demo</button></div>
</div></header>`;
SC.siteFoot = () => `<footer class="site-foot"><div class="wrap foot-grid">
  <div><a class="brand" href="#home">${SC.logo}<span>StepCode</span></a><p class="muted">From learning to employability.</p></div>
  <div><h4>Platform</h4><button type="button" data-act="goto" data-to="students">For students</button><button type="button" data-act="goto" data-to="universities">For universities</button><button type="button" data-act="goto" data-to="companies">For companies</button></div>
  <div><h4>Company</h4><button type="button" data-act="goto" data-to="pricing">Pricing</button><button type="button" data-act="goto" data-to="roadmap">Roadmap</button><a href="#signin">Sign in</a></div>
  <div><h4>Contact</h4><p>Step Code Technologies Private Limited</p><p><a href="https://www.stepcode.in">www.stepcode.in</a></p><p>info@stepcode.in</p></div>
</div><div class="wrap foot-base">© ${new Date().getFullYear()} Step Code Technologies Private Limited</div></footer>`;
A.goto = b => { if (location.hash && location.hash !== '#home') { SC.pendingScroll = b.dataset.to; location.hash = 'home'; } else document.getElementById(b.dataset.to)?.scrollIntoView({ behavior: 'smooth' }); SC.noRender = true; };

// Product preview built from the live skill record
const preview = () => {
  const me = SC.me(), S = SC.state.students, ready = S.filter(s => SC.readiness(s) >= 70).length;
  const post = SC.state.posts[0], top = S.filter(s => s.spec === post.spec).sort((a, b) => SC.match(b, post) - SC.match(a, post)).slice(0, 3);
  return `<div class="preview" aria-label="Product preview">
    <div class="pv-bar"><i></i><i></i><i></i><span>app.stepcode.in</span></div>
    <div class="pv-grid">
      <div class="pv-col"><small>Student</small><div class="pv-card"><div class="row-between"><b>${e(me.name)}</b><span class="tag">${SC.specs[me.spec].short}</span></div>
        <div class="ring sm" style="--v:${SC.readiness(me)}"><b>${SC.readiness(me)}</b><span>readiness</span></div>
        ${SC.specSkills(me).slice(0, 4).map(([k, v]) => `<div class="kv"><span>${e(k)}</span>${SC.meter(v)}<b>${v}</b></div>`).join('')}</div></div>
      <div class="pv-col"><small>University</small><div class="pv-card"><b>Batch 2027</b><div class="pv-stats"><div><b>${S.length}</b><span>tracked</span></div><div><b>${ready}</b><span>ready</span></div><div><b class="badt">${S.filter(SC.alert).length}</b><span>alerts</span></div></div>
        ${SC.specOrder.slice(0, 4).map(k => { const g = S.filter(s => s.spec === k), a = g.length ? Math.round(g.reduce((x, s) => x + SC.readiness(s), 0) / g.length) : 0; return `<div class="kv"><span>${SC.specs[k].short}</span>${SC.meter(a)}<b>${a}</b></div>`; }).join('')}</div></div>
      <div class="pv-col"><small>Company</small><div class="pv-card"><b>${e(post.title)} shortlist</b>${top.map(s => `<div class="pv-row"><span>${e(s.name)}</span><b>${SC.match(s, post)}%</b></div>`).join('')}<p class="small muted">Ranked by verified evidence</p></div></div>
    </div></div>`;
};

V.home = () => `${SC.siteHead()}
<section class="hero-l"><div class="wrap">
  <h1>Turn learning into verified employability</h1>
  <p class="lead">StepCode tracks what every CS/IT student can actually do, from day one of college to placement, and shows it to their university and to hiring companies.</p>
  <div class="row"><a class="btn lg" href="#signin">Get started</a><button type="button" class="btn ghost lg" data-act="goto" data-to="how">See how it works</button></div>
  ${preview()}
</div></section>

<section class="sec" id="problem"><div class="wrap">
  <div class="sec-head"><h2>Learning is abundant. The path to a job is not.</h2><p class="lead">Students have courses, coding sites and AI tools, yet many still struggle to become job-ready. The gap is between consuming content and demonstrating capability.</p></div>
  <div class="cols4">${[['No clear direction', 'Students can reach endless content but lack a sequence tied to a career goal.'], ['Learning without execution', 'Tutorials are consumed without projects, challenges or milestones.'], ['No visibility into progress', 'CGPA and attendance do not show technical skill growth or readiness.'], ['Hiring without evidence', 'Recruiters face thousands of applicants and too little trusted proof of ability.']].map(([t, d]) => `<div class="feat"><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
</div></section>

<section class="sec alt" id="how"><div class="wrap">
  <div class="sec-head"><h2>One record across the whole journey</h2><p class="lead">Most tools stop after two or three stages. StepCode carries the same student record through all six, so hiring rests on evidence.</p></div>
  <ol class="chev">${[['Learn', 'AI roadmap'], ['Practice', 'Challenges'], ['Build', 'Industry projects'], ['Assess', 'AI evaluation'], ['Verify', 'Skill evidence'], ['Get hired', 'Placement and hiring']].map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol>
  <ol class="steps6">${['The student signs in and picks their tech interests.', 'A short AI skill test finds their level and suggests three specialisations.', 'StepCode builds a personal roadmap of lessons, practice and projects.', 'Every result is added to the student\'s skill record, with ScholarAI helping along the way.', 'Faculty and the placement cell see that record for one student or a whole batch.', 'Companies see who is ready for their roles and hire through the portal.'].map(t => `<li>${t}</li>`).join('')}</ol>
</div></section>

${[
  ['students', 'For students', 'A personal path to a job-ready skill', 'Tell ScholarAI what you want to become, take a short skill test, and get a plan built for your level. Change your goal later with one prompt; the work you have done stays on record.',
    [['map', 'Personal AI roadmap', 'StackMaps modules ordered from your level upward.'], ['check', 'StackPractice', 'Questions matched to your roadmap.'], ['folder', 'Faculty-guided projects', 'Real projects your faculty verify and score.'], ['chat', 'ScholarAI', 'Doubts answered any time, plus mock interviews.'], ['brief', 'Internships and jobs', 'Apply with your skill record, not a retyped resume.']], 's'],
  ['universities', 'For universities', 'A live picture of what every student can do', 'Go beyond CGPA and attendance. When a company asks for your best AI/ML students, answer with names and the projects and scores behind each one.',
    [['chart', 'Faculty dashboard', 'Progress and skills for one student or a whole batch.'], ['users', 'Batch-wise skill data', 'See who is strong in AI/ML, cloud, cybersecurity or full stack.'], ['shield', 'Early alerts', 'Students falling behind show up while there is still time to help.'], ['check', 'Project verification', 'Faculty supervise and score real projects.']], 'u'],
  ['companies', 'For companies', 'Hire from a shortlist, not thousands of resumes', 'Students arrive filtered by skill, with evidence. Need ten cloud interns? Open the list of students tracked as cloud-ready and interview from there.',
    [['target', 'AI Skill Match', 'Candidates ranked against your required skills.'], ['shield', 'Verified evidence', 'Projects and scores behind every profile.'], ['layers', 'Train-to-Hire', 'Pathways built around your stack, ending in a sandbox task.'], ['brief', 'One portal', 'Internships and full-time hiring in one place.']], 'c']
].map(([id, kicker, h, p, feats, role], i) => `<section class="sec ${i % 2 ? 'alt' : ''}" id="${id}"><div class="wrap aud ${i % 2 ? 'flip' : ''}">
  <div><p class="kicker">${kicker}</p><h2>${h}</h2><p class="lead">${p}</p><button type="button" class="btn ghost" data-act="demo" data-role="${role}">Open the ${{ s: 'student', u: 'university', c: 'company' }[role]} portal ${SC.icon('arrow', 18)}</button></div>
  <ul class="feat-list">${feats.map(([ic, t, d]) => `<li><span class="fi">${SC.icon(ic)}</span><div><b>${t}</b><p>${d}</p></div></li>`).join('')}</ul>
</div></section>`).join('')}

<section class="sec" id="validation"><div class="wrap">
  <div class="sec-head"><h2>From claims to evidence</h2><p class="lead">Every profile passes two layers of validation before a recruiter sees it.</p></div>
  <div class="grid2">
    <div class="phase"><span class="tag">Phase 1</span><h3>AI and skill analytics</h3><ul class="ticks"><li>Continuous learning metrics</li><li>AI assessment scoring</li><li>Computer science fundamentals checks</li><li>Career-readiness scoring</li></ul></div>
    <div class="phase"><span class="tag">Phase 2</span><h3>Industry validation</h3><ul class="ticks"><li>Real-world projects verified by faculty</li><li>Hackathons and GitHub activity</li><li>Sandbox testing on the company's stack</li></ul></div>
  </div>
  <div class="scroll"><table class="tbl vs"><thead><tr><th></th><th>Traditional sourcing</th><th>With StepCode</th></tr></thead><tbody>
    ${[['Credentials', 'Unverified keyword resumes', 'Verified project portfolios'], ['Assessment', 'Interview guesswork', 'An objective, evidence-backed skills index'], ['Sourcing', 'Mass campus filtering', 'Pre-screened, role-matched shortlists'], ['Onboarding', 'Long training periods', 'Trained on your stack before day one']].map(r => `<tr><th>${r[0]}</th><td>${r[1]}</td><td><b>${r[2]}</b></td></tr>`).join('')}
  </tbody></table></div>
</div></section>

<section class="sec alt" id="pricing"><div class="wrap">
  <div class="sec-head"><h2>Simple pricing</h2><p class="lead">Universities pay per student. Companies pay only when they hire.</p></div>
  <div class="price-grid">
    <div class="price"><h3>Universities</h3><p class="amt">₹1,500</p><p class="muted">per student per year</p><ul class="ticks"><li>Faculty and placement dashboards</li><li>Every student on StepCode</li><li>Early alerts and readiness reports</li></ul><button type="button" class="btn" data-act="goto" data-to="contact">Book a demo</button></div>
    <div class="price hl"><h3>Companies</h3><p class="amt">4.33%</p><p class="muted">of CTC per successful hire</p><ul class="ticks"><li>AI Skill Match shortlists</li><li>Internship and job posts</li><li>Common agency rate is 8.33%</li></ul><a class="btn" href="#signin">Start hiring</a></div>
    <div class="price"><h3>Students</h3><p class="amt">No plan</p><p class="muted">access comes through the university</p><ul class="ticks"><li>Roadmap, practice and projects</li><li>ScholarAI and mock interviews</li><li>Internship applications</li></ul><a class="btn ghost" href="#signin">Student sign in</a></div>
  </div>
</div></section>

<section class="sec" id="compare"><div class="wrap">
  <div class="sec-head"><h2>Why not an LMS, a coding site or a job board?</h2><p class="lead">Each covers one part of the journey. StepCode joins learning, skill tracking and hiring.</p></div>
  <div class="scroll"><table class="tbl cmp"><thead><tr><th>Capability</th><th>LMS platforms</th><th>Coding and learning sites</th><th>Hiring platforms</th><th>StepCode</th></tr></thead><tbody>
    ${[['Role-based learning path', 'Partly', 'Partly', 'No'], ['Project-based work', 'Partly', 'Partly', 'No'], ['Continuous skill measurement', 'No', 'Partly', 'No'], ['Verified skill evidence', 'No', 'Partly', 'Partly'], ['Analytics for placement cells', 'Partly', 'Partly', 'No'], ['Direct link to hiring', 'No', 'Partly', 'Yes']].map(r => `<tr><td>${r[0]}</td>${r.slice(1).map(c => `<td class="${c === 'No' ? 'muted' : ''}">${c}</td>`).join('')}<td><b>Yes</b></td></tr>`).join('')}
  </tbody></table></div>
</div></section>

<section class="sec alt" id="roadmap"><div class="wrap">
  <div class="sec-head"><h2>Where StepCode is today</h2><p class="lead">Sign-in, AI onboarding, the skill test, the personal roadmap and the student dashboard are built. ScholarAI and the readiness score are in testing. ScholarAI is being built on an NVIDIA DGX H200 provided by The Times Group, a stakeholder in StepCode.</p></div>
  <ol class="phases">${[['Oct–Dec 2026', 'Testing phase', 'Launch and validate with real students', 1], ['Jan–Mar 2027', 'University scaling', 'Onboard universities, deploy dashboards'], ['Apr–Jun 2027', 'Industry expansion', 'Add hiring partners and industry outreach'], ['Jul 2027 onwards', 'Scale the network', 'Expand across India']].map(([d, t, x, now]) => `<li class="${now ? 'now' : ''}"><small>${d}${now ? ' · now' : ''}</small><b>${t}</b><span>${x}</span></li>`).join('')}</ol>
</div></section>

<section class="sec cta" id="contact"><div class="wrap cta-in">
  <div><h2>Bring StepCode to your campus</h2><p>For pilots with colleges and hiring partners, write to <b>info@stepcode.in</b> or visit <a href="https://www.stepcode.in">www.stepcode.in</a>.</p></div>
  <a class="btn lg light" href="#signin">Try the platform</a>
</div></section>
${SC.siteFoot()}`;

// ---------- sign in ----------
let tab = 's';
V.signin = () => {
  const accts = {
    s: { who: SC.me().name, sub: `Student · ${SC.me().branch} · Batch ${SC.me().batch}`, to: 's-dashboard' },
    u: { who: SC.state.faculty, sub: `Faculty mentor · ${SC.uniName}`, to: 'u-overview' },
    c: { who: SC.state.company, sub: 'Recruiter · hiring partner', to: 'c-match' }
  }, a = accts[tab];
  return `<div class="auth">
  <aside class="auth-side"><a class="brand light" href="#home">${SC.logo}<span>StepCode</span></a>
    <h2>One skill record. Three sides.</h2>
    <ul class="auth-list"><li><b>Students</b> learn, practise and build on a personal AI roadmap.</li><li><b>Universities</b> see every student's skills on a live dashboard.</li><li><b>Companies</b> hire from evidence-backed shortlists.</li></ul></aside>
  <main class="auth-main"><div class="auth-card">
    <h1>Sign in</h1><p class="muted">Choose how you use StepCode.</p>
    <div class="seg" role="tablist">${[['s', 'Student'], ['u', 'University'], ['c', 'Company']].map(([k, l]) => `<button type="button" role="tab" aria-selected="${k === tab}" data-act="tab" data-k="${k}">${l}</button>`).join('')}</div>
    <div class="acct"><div class="avatar">${e(a.who.replace(/^(Dr\.|Prof\.)\s*/, '').split(' ').map(x => x[0]).join('').slice(0, 2))}</div><div><b>${e(a.who)}</b><small class="muted">${e(a.sub)}</small></div></div>
    ${tab === 'c' ? `<label for="co-pick">Company</label><select id="co-pick" data-on="co">${SC.companies.map(c => `<option ${c === SC.state.company ? 'selected' : ''}>${e(c)}</option>`).join('')}</select>` : ''}
    <button type="button" class="btn lg full" data-act="enter" data-role="${tab}" data-to="${a.to}">Continue as ${e(a.who)}</button>
    ${tab === 's' ? '<button type="button" class="btn ghost full" data-act="enter" data-role="s" data-to="s-onboard">New student? Take the skill test</button>' : ''}
    <p class="muted small demo-note">Prototype with demo accounts. People, colleges and companies are sample data, saved in this browser only.</p>
  </div></main></div>`;
};
A.tab = b => { tab = b.dataset.k; };
A.enter = b => { SC.state.session = b.dataset.role; SC.save(); location.hash = b.dataset.to; SC.noRender = true; };
A.demo = b => { tab = b.dataset.role; location.hash = 'signin'; SC.noRender = true; };
}
