/* Demo data store. Everything lives in this browser's localStorage; nothing leaves the device. */
window.Store = (function () {
  var KEY = 'merit15c', STAGES = ['Applied', 'Screening', 'Interview', 'Selected', 'Onboarding'];
  var COLOR = { Applied: '#5B6B88', Screening: '#B7791F', Interview: '#2F6BFF', Selected: '#138A5A', Onboarding: '#0F8F89' };
  var job = function (id, title, industry, location, exp, type, mode, level, days, skills, desc) { return { id: id, title: title, industry: industry, location: location, exp: exp, type: type, mode: mode, level: level, days: days, skills: skills, desc: desc, open: true }; };
  var FT = 'Permanent', CT = 'Contract', CH = 'Contract-to-hire', ON = 'On-site', HY = 'Hybrid', RE = 'Remote', EN = 'Entry', MID = 'Mid', SR = 'Senior';
  var T = 'technology', P = 'professional', A = 'agriculture', L = 'lifescience';
  var JOBS = [
    job('j1', 'Java Developer', T, 'Chicago, IL', '5+ years', FT, HY, SR, 2, ['Java', 'Spring', 'SQL'], 'Design and maintain enterprise services in a collaborative engineering team.'),
    job('j2', 'Financial Analyst', P, 'New York, NY', '3+ years', FT, HY, MID, 4, ['Excel', 'Modeling', 'Reporting'], 'Support planning, reporting and analysis for a growing finance function.'),
    job('j3', 'Agronomist', A, 'Des Moines, IA', '4+ years', FT, ON, MID, 6, ['Crop science', 'Field trials', 'Soil'], 'Advise on crop performance and sustainable field practices.'),
    job('j4', 'Clinical Research Associate', L, 'Boston, MA', '2+ years', CT, HY, MID, 3, ['GCP', 'Monitoring', 'Documentation'], 'Coordinate and monitor clinical studies across multiple sites.'),
    job('j5', 'Data Engineer', T, 'Austin, TX', '4+ years', CT, RE, MID, 1, ['Python', 'Pipelines', 'Cloud'], 'Build reliable data pipelines for reporting and analytics.'),
    job('j6', 'Lab Technician', L, 'New York, NY', '1+ years', FT, ON, EN, 8, ['Sample prep', 'Testing', 'Records'], 'Prepare samples, run tests and keep accurate laboratory records.'),
    job('j7', 'Cloud Engineer', T, 'Seattle, WA', '3+ years', FT, RE, MID, 5, ['AWS', 'Terraform', 'CI/CD'], 'Run and improve cloud infrastructure for business applications.'),
    job('j8', 'Security Analyst', T, 'Chicago, IL', '2+ years', CH, HY, MID, 9, ['Monitoring', 'Incident response', 'Risk'], 'Watch for security events and help teams close gaps.'),
    job('j9', 'HR Business Partner', P, 'Atlanta, GA', '6+ years', FT, ON, SR, 7, ['Employee relations', 'Planning', 'Coaching'], 'Work with leaders on hiring plans, performance and people matters.'),
    job('j10', 'Operations Coordinator', P, 'Des Moines, IA', '1+ years', CT, ON, EN, 2, ['Scheduling', 'Vendors', 'Excel'], 'Keep day-to-day operations organized and on schedule.'),
    job('j11', 'Mechanical Engineer', P, 'Chicago, IL', '4+ years', CH, ON, MID, 11, ['CAD', 'Design review', 'Testing'], 'Design and improve mechanical parts from concept to production.'),
    job('j12', 'AgriTech Field Specialist', A, 'Chicago, IL', '2+ years', CT, ON, MID, 3, ['Sensors', 'Irrigation', 'Support'], 'Set up and support field technology on partner farms.'),
    job('j13', 'Food Quality Associate', A, 'New York, NY', '0+ years', FT, ON, EN, 5, ['Sampling', 'Standards', 'Audits'], 'Check product quality and record results against food safety standards.'),
    job('j14', 'Bioinformatics Scientist', L, 'Chicago, IL', '5+ years', FT, RE, SR, 10, ['Python', 'Genomics', 'Statistics'], 'Analyse biological data and explain findings to research teams.'),
    job('j15', 'Regulatory Affairs Specialist', L, 'New York, NY', '3+ years', CT, HY, MID, 6, ['Submissions', 'Compliance', 'Writing'], 'Prepare and track regulatory submissions for new products.'),
    job('j16', 'Graduate Software Tester', T, 'Austin, TX', '0+ years', CH, HY, EN, 1, ['Test cases', 'Bug reports', 'Automation'], 'Learn software testing while checking releases alongside developers.')
  ];
  var TEXT = {
    Applied: [['Application Received', 'Your application is in.']],
    Screening: [['Screening Scheduled', 'A recruiter will review your profile.']],
    Interview: [['Interview Invitation', 'Your interview time and meeting link are in the portal.']],
    Selected: [["Congratulations! You're Selected", 'Welcome to the next step.'], ['Your Offer Letter Is Ready', 'Review it in your portal.']],
    Onboarding: [['Onboarding Started', 'We will help you settle in.']]
  };
  function when(days, h) { var d = new Date(); d.setDate(d.getDate() + days); d.setHours(h, 30, 0, 0); var p = function (n) { return String(n).padStart(2, '0'); }; return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + 'T' + p(d.getHours()) + ':' + p(d.getMinutes()); }
  function person(n, name, jobId, stage, resume) {
    var c = { id: 'MG-2026-' + String(410 + n).padStart(5, '0'), name: name, email: name.toLowerCase().replace(/\s+/g, '.') + '@example.com', jobId: jobId, stage: 'Applied', resume: resume || name.replace(/\s+/g, '_') + '_Resume.pdf', interview: null, messages: [] };
    for (var i = 0; i <= STAGES.indexOf(stage); i++) enter(c, STAGES[i]);
    return c;
  }
  function enter(c, stage) {
    c.stage = stage;
    if (stage === 'Interview' && !c.interview) c.interview = when(3, 10);
    TEXT[stage].forEach(function (m) { c.messages.unshift({ title: m[0], text: m[1], at: Date.now() }); });
  }
  function seed() {
    return { me: 'MG-2026-00418', saved: [], jobs: JOBS.map(function (j) { return Object.assign({}, j); }), people: [
      person(8, 'Jordan Lee', 'j2', 'Screening'), person(1, 'Priya Nair', 'j1', 'Applied'), person(2, 'Marcus Tate', 'j3', 'Applied'),
      person(3, 'Elena Rossi', 'j4', 'Applied'), person(4, 'Daniel Okafor', 'j1', 'Interview'), person(5, 'Sofia Marin', 'j3', 'Selected')] };
  }
  var data;
  try { data = JSON.parse(localStorage.getItem(KEY)); } catch (e) { data = null; }
  if (!data || !data.people || !data.jobs) data = seed();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* private mode: keep in memory */ } }
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }); };
  return {
    STAGES: STAGES, COLOR: COLOR, esc: esc, save: save,
    get data() { return data; },
    person: function (id) { return data.people.find(function (p) { return p.id === id; }); },
    job: function (id) { return data.jobs.find(function (j) { return j.id === id; }) || { title: 'Role removed', location: '' }; },
    move: function (id, stage) { var c = this.person(id); if (!c || c.stage === stage) return false; enter(c, stage); save(); return true; },
    apply: function (name, email, jobId, resume) {
      var last = data.people.reduce(function (m, p) { return Math.max(m, Number(p.id.slice(-5))); }, 418);
      var c = { id: 'MG-2026-' + String(last + 1).padStart(5, '0'), name: name, email: email, jobId: jobId, stage: 'Applied', resume: resume, interview: null, messages: [] };
      enter(c, 'Applied'); data.people.unshift(c); data.me = c.id; save(); return c;
    },
    reset: function () { data = seed(); save(); },
    initials: function (n) { return n.trim().split(/\s+/).slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase(); },
    pill: function (s) { return '<span class="pill" style="--s:' + COLOR[s] + '">' + s + '</span>'; },
    date: function (v) { var d = new Date(v); return isNaN(d) ? 'To be confirmed' : d.toLocaleString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit', hour12: true }); }
  };
})();
