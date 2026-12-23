(function () {
  var S = window.Store, view = document.getElementById('view'), detail = document.getElementById('detail'), q = document.getElementById('q');
  var tab = 'pipeline', dragId = null;
  function found() {
    var t = q.value.trim().toLowerCase();
    return S.data.people.filter(function (p) { return !t || (p.name + ' ' + S.job(p.jobId).title + ' ' + p.id).toLowerCase().indexOf(t) >= 0; });
  }
  function who(p) { return '<span class="who"><span class="av">' + S.esc(S.initials(p.name)) + '</span><span><b>' + S.esc(p.name) + '</b><small>' + S.esc(S.job(p.jobId).title) + '</small></span></span>'; }
  var VIEWS = {
    pipeline: function () {
      var list = found();
      return '<div class="board">' + S.STAGES.map(function (s) {
        var col = list.filter(function (p) { return p.stage === s; });
        return '<div class="col" data-stage="' + s + '"><h2 style="color:' + S.COLOR[s] + '">' + s + '<small>' + col.length + '</small></h2>' + col.map(function (p) {
          return '<button type="button" class="kc" draggable="true" data-id="' + p.id + '">' + who(p) + '<span class="loc">' + S.esc(S.job(p.jobId).location) + '</span></button>';
        }).join('') + '</div>';
      }).join('') + '</div>';
    },
    database: function () {
      return '<div class="scroll"><table class="tbl"><thead><tr><th>Candidate</th><th>Application ID</th><th>Location</th><th>Stage</th><th>Resume</th></tr></thead><tbody>' + found().map(function (p) {
        return '<tr><td>' + who(p) + '</td><td>' + p.id + '</td><td>' + S.esc(S.job(p.jobId).location) + '</td><td>' + S.pill(p.stage) + '</td><td><button type="button" class="link" data-id="' + p.id + '">View</button></td></tr>';
      }).join('') + '</tbody></table></div>';
    },
    jobsman: function () {
      return '<div class="scroll"><table class="tbl"><thead><tr><th>Role</th><th>Location</th><th>Applicants</th><th>Status</th><th></th></tr></thead><tbody>' + S.data.jobs.map(function (j) {
        var n = S.data.people.filter(function (p) { return p.jobId === j.id; }).length;
        return '<tr><td><b>' + S.esc(j.title) + '</b></td><td>' + S.esc(j.location) + '</td><td>' + n + '</td><td><span class="pill" style="--s:' + (j.open ? '#138A5A' : '#5B6B88') + '">' + (j.open ? 'Open' : 'Closed') + '</span></td><td><button type="button" class="link" data-toggle="' + j.id + '">' + (j.open ? 'Close' : 'Reopen') + '</button></td></tr>';
      }).join('') + '</tbody></table></div>' +
        '<form class="panel" id="newjob" style="margin-top:20px"><h2>Post a role</h2><div class="grid2" style="margin:0"><label>Job title<input name="title" required maxlength="70"></label><label>Location<input name="location" required maxlength="60"></label><label>Experience<input name="exp" required maxlength="30" placeholder="3+ years"></label><label>Industry<select name="industry"><option value="technology">Information Technology</option><option value="professional">Professional Services</option><option value="agriculture">Agriculture &amp; Agritech</option><option value="lifescience">Biomedical &amp; Life Sciences</option></select></label><label>Job type<select name="type"><option>Permanent</option><option>Contract</option><option>Contract-to-hire</option></select></label><label>Work mode<select name="mode"><option>On-site</option><option>Hybrid</option><option>Remote</option></select></label><label>Level<select name="level"><option>Entry</option><option>Mid</option><option>Senior</option></select></label></div><label>Job description<textarea name="desc" rows="3" required maxlength="240"></textarea></label><button class="btn btn--sm" type="submit">Publish to careers page</button></form>';
    },
    interviews: function () {
      var list = found().filter(function (p) { return p.stage === 'Interview'; }).sort(function (a, b) { return a.interview < b.interview ? -1 : 1; });
      return list.length ? '<div class="scroll"><table class="tbl"><thead><tr><th>Candidate</th><th>When</th><th></th></tr></thead><tbody>' + list.map(function (p) {
        return '<tr><td>' + who(p) + '</td><td>' + S.date(p.interview) + '</td><td><button type="button" class="link" data-id="' + p.id + '">Reschedule</button></td></tr>';
      }).join('') + '</tbody></table></div>' : '<div class="panel">No interviews scheduled. Move a candidate to Interview to schedule one.</div>';
    }
  };
  function render() { view.innerHTML = VIEWS[tab](); }
  function move(id, stage) { if (S.move(id, stage)) { render(); window.toast('Status updated to ' + stage + '. Message added to the candidate portal.'); } }
  function open(id) {
    var p = S.person(id), j = S.job(p.jobId);
    detail.innerHTML = who(p) + '<p class="muted" style="margin-top:14px">Application ID <b>' + p.id + '</b><br>' + S.esc(p.email) + ' · ' + S.esc(j.location) + '</p>' +
      '<label>Application status<select id="status">' + S.STAGES.map(function (s) { return '<option' + (s === p.stage ? ' selected' : '') + '>' + s + '</option>'; }).join('') + '</select></label>' +
      '<label>Interview date and time<input type="datetime-local" id="when" value="' + (p.interview || '') + '"></label><button class="btn btn--sm" type="button" id="sched">Schedule interview</button>' +
      '<div class="resume"><b>' + S.esc(p.resume) + '</b><h4>EXPERIENCE</h4><i></i><i style="--w:75%"></i><h4>EDUCATION</h4><i style="--w:82%"></i><h4>SKILLS</h4><i style="--w:55%"></i><p class="note">Layout preview only: the demo does not read the file.</p></div>';
    window.openDrawer();
    document.getElementById('status').onchange = function (e) { move(id, e.target.value); open(id); };
    document.getElementById('sched').onclick = function () {
      var v = document.getElementById('when').value;
      if (!v) { window.toast('Choose a date and time first.'); return; }
      p.interview = v; S.save();
      if (p.stage === 'Interview') { p.messages.unshift({ title: 'Interview Invitation', text: 'New time: ' + S.date(v) + '.', at: Date.now() }); S.save(); render(); window.toast('Interview time updated.'); }
      else move(id, 'Interview');
      open(id);
    };
  }
  document.querySelector('.tabs').addEventListener('click', function (e) {
    var b = e.target.closest('[data-tab]'); if (!b) return; tab = b.dataset.tab;
    document.querySelectorAll('[data-tab]').forEach(function (x) { x.setAttribute('aria-selected', x === b); }); render();
  });
  q.addEventListener('input', render);
  view.addEventListener('click', function (e) {
    var t = e.target.closest('[data-toggle]');
    if (t) { var j = S.job(t.dataset.toggle); j.open = !j.open; S.save(); render(); return; }
    var b = e.target.closest('[data-id]'); if (b) open(b.dataset.id);
  });
  view.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target.elements, v = function (n) { return f.namedItem(n).value.trim(); };
    if (!v('title') || !v('location') || !v('exp') || !v('desc')) { window.toast('Fill in every field.'); return; }
    S.data.jobs.unshift({ id: 'j' + Date.now(), title: v('title'), location: v('location'), exp: v('exp'), desc: v('desc'), industry: v('industry'), type: v('type'), mode: v('mode'), level: v('level'), days: 0, skills: [], open: true });
    S.save(); render(); window.toast('Role published to the careers page.');
  });
  view.addEventListener('dragstart', function (e) { var c = e.target.closest('.kc'); if (c) { dragId = c.dataset.id; e.dataTransfer.setData('text/plain', dragId); } });
  view.addEventListener('dragover', function (e) { var col = e.target.closest('.col'); if (col && dragId) { e.preventDefault(); view.querySelectorAll('.col').forEach(function (x) { x.classList.toggle('over', x === col); }); } });
  view.addEventListener('dragend', function () { dragId = null; view.querySelectorAll('.col').forEach(function (x) { x.classList.remove('over'); }); });
  view.addEventListener('drop', function (e) { var col = e.target.closest('.col'); if (col && dragId) { e.preventDefault(); var id = dragId; dragId = null; move(id, col.dataset.stage); } });
  document.getElementById('reset').onclick = function () { S.reset(); render(); window.toast('Demo data reset.'); };
  render();
})();
