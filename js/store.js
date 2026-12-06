// One skill record for every student, shared by all three portals.
// State lives in localStorage so actions in one portal show up in the others.
{
const KEY = 'stepcode-platform-v2';
const pad = n => String(n).padStart(2, '0');
const fmt = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
SC.today = () => fmt(new Date());
SC.daysAgo = n => { const d = new Date(); d.setDate(d.getDate() - n); return fmt(d); };
SC.daysSince = s => { const [y, m, d] = s.split('-').map(Number); return Math.round((new Date(new Date().setHours(0, 0, 0, 0)) - new Date(y, m - 1, d)) / 864e5); };
SC.niceDate = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }); };
SC.esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
SC.inr = n => '₹' + Math.round(n).toLocaleString('en-IN');

function seed() {
  let s = 20261106;
  const r = () => (s = s * 16807 % 2147483647) / 2147483647;
  const ri = (a, b) => a + Math.floor(r() * (b - a + 1));
  const pick = a => a[Math.floor(r() * a.length)];
  const first = ['Aarav', 'Diya', 'Kabir', 'Isha', 'Rohan', 'Meera', 'Arjun', 'Sana', 'Vihaan', 'Priya', 'Aditya', 'Neha', 'Karan', 'Tanvi', 'Yash', 'Riya', 'Siddharth', 'Pooja', 'Farhan', 'Kavya', 'Nikhil', 'Aisha', 'Varun', 'Sneha', 'Rahul', 'Ishaan', 'Anjali', 'Dev', 'Lakshmi', 'Om', 'Zoya', 'Harsh', 'Nandini', 'Manav', 'Trisha'];
  const last = ['Sharma', 'Iyer', 'Khan', 'Patel', 'Reddy', 'Gupta', 'Nair', 'Das', 'Singh', 'Menon', 'Joshi', 'Banerjee', 'Kulkarni', 'Verma', 'Pillai', 'Chopra', 'Bhat', 'Saxena'];
  const students = [];
  const me = {
    id: 's1', name: 'Ananya Rao', roll: 'CSE23-014', branch: 'CSE', batch: 2027, year: 3, spec: 'aiml', goal: 'I want to become an AI engineer', level: 'Intermediate', test: 68,
    done: { aiml: [0] }, lessons: { 'aiml-0-0': 1, 'aiml-0-1': 1, 'aiml-0-2': 1, 'aiml-1-0': 1, 'aiml-1-1': 1 },
    practice: { att: 9, cor: 7 }, answered: {},
    skills: { 'Python': 72, 'Maths for ML': 48, 'Classical ML': 30, 'Deep learning': 8, 'LLM apps': 15 },
    projects: [
      { id: 'pr1', title: 'Exam-results analysis', repo: 'github.com/ananya-rao/exam-analysis', skill: 'Python', desc: 'Cleaned 4,000 rows of results with pandas and charted subject-wise trends.', status: 'Verified', score: 82, by: 'Dr. Meera Iyer', note: 'Clean notebook. Add a README with your findings.', date: SC.daysAgo(12) },
      { id: 'pr2', title: 'House-price predictor', repo: 'github.com/ananya-rao/house-prices', skill: 'Classical ML', desc: 'Linear and random-forest models compared with 5-fold cross-validation.', status: 'Submitted', date: SC.daysAgo(2) }
    ],
    apps: [], mocks: [], notes: [{ from: 'Dr. Meera Iyer', text: 'Good start on Python. Try the supervised learning module this week.', date: SC.daysAgo(3), read: false }],
    history: [
      { d: SC.daysAgo(40), t: 'Joined StepCode and took the AI skill test (68/100)' },
      { d: SC.daysAgo(39), t: 'Chose the AI/ML Engineer specialisation' },
      { d: SC.daysAgo(20), t: 'Completed module: Python for data work' },
      { d: SC.daysAgo(12), t: 'Project verified by Dr. Meera Iyer: Exam-results analysis (82)' },
      { d: SC.daysAgo(2), t: 'Submitted project: House-price predictor' }
    ],
    last: SC.today(), onboarded: true, mentor: 'Dr. Meera Iyer'
  };
  students.push(me);
  const specW = ['aiml', 'aiml', 'cloud', 'cloud', 'devops', 'cyber', 'cyber', 'fullstack', 'fullstack', 'fullstack'];
  for (let i = 0; i < 35; i++) {
    const spec = pick(specW), sp = SC.specs[spec];
    const strength = r();
    const k = Math.min(6, Math.floor(strength * 7));
    const done = Array.from({ length: k }, (_, j) => j);
    const skills = {};
    sp.skills.forEach((sk, si) => {
      const has = sp.modules.some((m, mi) => m.s === si && mi < k);
      skills[sk] = Math.min(98, has ? ri(45, 70) + Math.round(strength * 25) : ri(0, 25));
    });
    const att = ri(0, 45), cor = Math.round(att * (0.4 + strength * 0.5));
    const projects = [];
    const nProj = strength > 0.75 ? ri(2, 3) : strength > 0.4 ? ri(1, 2) : ri(0, 1);
    const projMods = sp.modules.filter(m => m.project);
    for (let p = 0; p < nProj; p++) {
      const m = projMods[p % projMods.length];
      const submitted = p === nProj - 1 && r() < 0.25;
      projects.push({ id: `pr${i}-${p}`, title: m.project, repo: `github.com/student${i + 2}/${m.project.toLowerCase().replace(/[^a-z]+/g, '-').slice(0, 24)}`, skill: sp.skills[m.s], desc: 'Built as part of the StackMaps roadmap.', status: submitted ? 'Submitted' : 'Verified', score: submitted ? undefined : ri(55, 90) + Math.round(strength * 8), by: submitted ? undefined : pick(SC.faculty), date: SC.daysAgo(ri(1, 60)) });
    }
    const inactive = strength < 0.3 ? ri(8, 30) : ri(0, 9);
    const name = `${first[i % first.length]} ${pick(last)}`;
    students.push({
      id: 's' + (i + 2), name, roll: `${pick(['CSE', 'CSE', 'IT', 'AIDS'])}23-${pad(ri(20, 180))}`, branch: pick(['CSE', 'IT', 'CSE (AI)']), batch: 2027, year: 3, spec, goal: '', level: strength > 0.6 ? 'Intermediate' : 'Beginner', test: ri(40, 70) + Math.round(strength * 25),
      done: { [spec]: done }, lessons: {}, practice: { att, cor }, answered: {}, skills, projects, apps: [], mocks: [], notes: [],
      history: [{ d: SC.daysAgo(ri(40, 90)), t: 'Joined StepCode' }], last: SC.daysAgo(inactive), onboarded: true, mentor: pick(SC.faculty)
    });
  }
  return { students, posts: SC.seedPosts.map(p => ({ ...p })), pipeline: {}, programs: [], me: 's1', company: 'Nimbus Cloudworks', faculty: 'Dr. Meera Iyer' };
}

try { SC.state = JSON.parse(localStorage.getItem(KEY)); } catch { SC.state = null; }
if (!SC.state || !SC.state.students) SC.state = seed();
SC.save = () => { try { localStorage.setItem(KEY, JSON.stringify(SC.state)); } catch {} };
SC.reset = () => { SC.state = seed(); SC.save(); };

SC.me = () => SC.state.students.find(s => s.id === SC.state.me);
SC.byId = id => SC.state.students.find(s => s.id === id);
SC.post = id => SC.state.posts.find(p => p.id === id);

// ---------- the skill record, derived ----------
SC.progress = st => Math.round((st.done[st.spec] || []).length / SC.specs[st.spec].modules.length * 100);
SC.practiceScore = st => st.practice.att ? Math.round(st.practice.cor / st.practice.att * 100 * Math.min(1, st.practice.att / 10)) : 0;
SC.verified = st => st.projects.filter(p => p.status === 'Verified');
SC.projectScore = st => { const v = SC.verified(st); return v.length ? Math.round(v.reduce((a, p) => a + p.score, 0) / v.length * Math.min(1, v.length / 2)) : 0; };
SC.readinessParts = st => [
  ['Roadmap progress', SC.progress(st), 0.30],
  ['StackPractice', SC.practiceScore(st), 0.25],
  ['Verified projects', SC.projectScore(st), 0.30],
  ['Skill test', st.test, 0.15]
];
SC.readiness = st => Math.round(SC.readinessParts(st).reduce((a, [, v, w]) => a + v * w, 0));
SC.specSkills = st => SC.specs[st.spec].skills.map(k => [k, st.skills[k] || 0]);
SC.alert = st => {
  const d = SC.daysSince(st.last), r = SC.readiness(st);
  if (d >= 10) return `Inactive for ${d} days`;
  if (r < 35) return `Readiness ${r}, below 35`;
  if (st.projects.some(p => p.status === 'Changes requested')) return 'Project needs changes';
  return null;
};
SC.match = (st, post) => {
  if (st.spec !== post.spec) return 0;
  const sk = post.skills.reduce((a, k) => a + (st.skills[k] || 0), 0) / post.skills.length;
  return Math.round(SC.readiness(st) * 0.5 + sk * 0.35 + (SC.verified(st).length ? 15 : 0));
};
SC.log = (st, t) => { st.history.push({ d: SC.today(), t }); st.last = SC.today(); };
SC.notify = (st, from, text) => st.notes.unshift({ from, text, date: SC.today(), read: false });
SC.bump = (st, skill, n) => { st.skills[skill] = Math.min(100, (st.skills[skill] || 0) + n); };
SC.stage = (postId, sid) => (SC.state.pipeline[postId] || {})[sid];
SC.setStage = (postId, sid, stage) => {
  (SC.state.pipeline[postId] ||= {})[sid] = stage;
  const st = SC.byId(sid), post = SC.post(postId);
  const app = st.apps.find(a => a.post === postId);
  if (app) app.status = stage; else if (stage !== 'Recommended') st.apps.push({ post: postId, status: stage, date: SC.today(), viaMatch: true });
  const msg = { Shortlisted: 'You have been shortlisted for', Interview: 'Interview invite for', Hired: 'Offer: you have been hired as' }[stage];
  if (msg) SC.notify(st, post.company, `${msg} ${post.title}.`);
  if (stage === 'Hired') SC.log(st, `Hired by ${post.company} as ${post.title}`);
};
}
