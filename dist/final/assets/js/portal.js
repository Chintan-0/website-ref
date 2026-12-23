(function () {
  var S = window.Store, root = document.getElementById('portal'), who = document.getElementById('who');
  var NEXT = { Applied: 'Next: a recruiter reviews your application.', Screening: 'Next: if your profile matches, you will be invited to an interview.', Interview: 'Next: attend your interview. The decision will appear here.', Selected: 'Next: review your offer letter and confirm.', Onboarding: 'You are in onboarding. Welcome aboard.' };
  function render() {
    var c = S.person(S.data.me) || S.data.people[0], j = S.job(c.jobId), at = S.STAGES.indexOf(c.stage);
    who.innerHTML = S.data.people.map(function (p) { return '<option value="' + p.id + '"' + (p.id === c.id ? ' selected' : '') + '>' + S.esc(p.name) + '</option>'; }).join('');
    document.getElementById('hello').textContent = 'Welcome back, ' + c.name.split(' ')[0];
    var interview = c.interview && at >= 2
      ? '<p><b style="font:800 1.4rem var(--head)">' + S.date(c.interview) + '</b><br><span class="muted">Video interview with the hiring panel</span></p><button class="btn btn--sm" type="button" id="join">Join meeting</button>'
      : '<p class="muted">' + (at > 2 ? 'No interview on record.' : 'Your interview details will appear here.') + '</p>';
    var offer = at >= 3
      ? '<p><b>Offer_Letter_' + S.esc(c.name.replace(/\s+/g, '_')) + '</b><br><span class="muted">Ready to review</span></p><button class="btn btn--sm" type="button" id="offer">Download sample</button>'
      : '<p class="muted">Available once you are selected.</p>';
    root.innerHTML =
      '<div class="grid-top"><div class="panel"><div class="who"><span class="av">' + S.esc(S.initials(c.name)) + '</span><div><b>' + S.esc(c.name) + '</b><small>' + S.esc(j.title) + '</small></div></div>' +
      '<p class="muted" style="margin-top:18px">Application ID</p><p style="font:800 1.3rem var(--head);margin:0 0 12px">' + c.id + '</p>' + S.pill(c.stage) + '</div>' +
      '<div class="panel"><div class="phead"><h2>Recruitment progress</h2><span class="muted">Step ' + (at + 1) + ' of ' + S.STAGES.length + '</span></div><ol class="track">' + S.STAGES.map(function (s, i) { return '<li class="' + (i < at ? 'on' : i === at ? 'on now' : '') + '"' + (i === at ? ' aria-current="step"' : '') + '><span>' + (i < at ? '✓' : i + 1) + '</span>' + s + '<small>' + (i < at ? 'Completed' : i === at ? 'In progress' : 'Upcoming') + '</small></li>'; }).join('') + '</ol><p class="next">' + NEXT[c.stage] + '</p></div></div>' +
      '<div class="grid2"><div class="panel"><h2>Interview schedule</h2>' + interview + '</div><div class="panel"><h2>Offer letter</h2>' + offer + '</div></div>' +
      '<div class="panel" style="margin-top:20px"><h2>Messages</h2><p class="muted">Simulated emails. Nothing is actually sent.</p><ul class="msgs">' +
      c.messages.map(function (m) { return '<li><span class="mails__ic">✉</span><div><b>' + S.esc(m.title) + '</b><small>' + S.esc(m.text) + '</small></div></li>'; }).join('') + '</ul></div>';
    var join = document.getElementById('join'), dl = document.getElementById('offer');
    if (join) join.onclick = function () { window.toast('Demo: a real meeting link would open here.'); };
    if (dl) dl.onclick = function () {
      var a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob(['SAMPLE OFFER LETTER - demo only, not a real offer.\n\nCandidate: ' + c.name + '\nRole: ' + j.title + '\nApplication ID: ' + c.id + '\n'], { type: 'text/plain' }));
      a.download = 'sample-offer-letter.txt'; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    };
  }
  who.addEventListener('change', function () { S.data.me = who.value; S.save(); render(); });
  window.addEventListener('storage', function () { location.reload(); });
  render();
})();
