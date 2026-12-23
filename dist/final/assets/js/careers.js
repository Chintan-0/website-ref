(function () {
  var S = window.Store, $ = function (id) { return document.getElementById(id); };
  var grid = $('jobs'), form = $('apply'), done = $('done'), view = $('job'), err = form.querySelector('.err'), search = $('search');
  var IND = { technology: ['Information Technology', '#2F6BFF'], professional: ['Professional Services', '#F08A52'], agriculture: ['Agriculture & Agritech', '#1FB67A'], lifescience: ['Biomedical & Life Sciences', '#0FA6A0'] };
  var GROUPS = [
    { key: 'industry', title: 'Industry', values: Object.keys(IND), label: function (v) { return IND[v][0]; } },
    { key: 'type', title: 'Job type', values: ['Permanent', 'Contract', 'Contract-to-hire'] },
    { key: 'mode', title: 'Work mode', values: ['On-site', 'Hybrid', 'Remote'] },
    { key: 'level', title: 'Experience level', values: ['Entry', 'Mid', 'Senior'] }
  ];
  var state = { q: '', loc: '', sort: 'new', saved: false, shown: 6, industry: [], type: [], mode: [], level: [] };
  var params = new URLSearchParams(location.search);
  if (IND[params.get('industry')]) state.industry = [params.get('industry')];
  if (params.get('q')) { state.q = params.get('q').trim(); search.elements.q.value = state.q; }
  var current = null;
  if (!S.data.saved) S.data.saved = [];

  function open() { return S.data.jobs.filter(function (j) { return j.open; }); }
  function matches(j, skip) {
    var q = state.q.toLowerCase();
    if (q && (j.title + ' ' + (j.skills || []).join(' ') + ' ' + j.desc).toLowerCase().indexOf(q) < 0) return false;
    if (state.loc && j.location !== state.loc) return false;
    if (state.saved && S.data.saved.indexOf(j.id) < 0) return false;
    return GROUPS.every(function (g) { return g.key === skip || !state[g.key].length || state[g.key].indexOf(j[g.key]) >= 0; });
  }
  function label(g, v) { return g.label ? g.label(v) : v; }
  function age(d) { return d === 0 ? 'Posted today' : d === 1 ? 'Posted yesterday' : 'Posted ' + d + ' days ago'; }

  function filters() {
    $('groups').innerHTML = GROUPS.map(function (g) {
      return '<fieldset><legend>' + g.title + '</legend>' + g.values.map(function (v) {
        var n = open().filter(function (j) { return matches(j, g.key) && j[g.key] === v; }).length, on = state[g.key].indexOf(v) >= 0;
        return '<label class="' + (n || on ? '' : 'zero') + '"><input type="checkbox" data-g="' + g.key + '" value="' + v + '"' + (on ? ' checked' : '') + '>' + S.esc(label(g, v)) + '<small>' + n + '</small></label>';
      }).join('') + '</fieldset>';
    }).join('');
    $('quick').innerHTML = [['', 'All industries']].concat(Object.keys(IND).map(function (k) { return [k, IND[k][0]]; })).map(function (o) {
      var on = o[0] ? state.industry.length === 1 && state.industry[0] === o[0] : !state.industry.length;
      return '<button type="button" data-ind="' + o[0] + '" aria-pressed="' + on + '">' + S.esc(o[1]) + '</button>';
    }).join('');
  }
  function chips() {
    var out = [];
    if (state.q) out.push(['q', '', '“' + state.q + '”']);
    if (state.loc) out.push(['loc', '', state.loc]);
    GROUPS.forEach(function (g) { state[g.key].forEach(function (v) { out.push([g.key, v, label(g, v)]); }); });
    $('chips').innerHTML = out.map(function (c) { return '<button type="button" data-k="' + c[0] + '" data-v="' + S.esc(c[1]) + '" aria-label="Remove filter ' + S.esc(c[2]) + '">' + S.esc(c[2]) + ' ×</button>'; }).join('');
    $('toggle-filters').textContent = 'Filters' + (out.length ? ' (' + out.length + ')' : '');
  }
  function card(j) {
    var saved = S.data.saved.indexOf(j.id) >= 0;
    return '<article class="job" style="--c:' + IND[j.industry][1] + '"><div class="job__top"><div><h3><button type="button" data-job="' + j.id + '">' + S.esc(j.title) + '</button>' + (j.days <= 2 ? '<span class="new">New</span>' : '') + '</h3>' +
      '<div class="meta"><span>📍 ' + S.esc(j.location) + '</span><span>' + S.esc(j.type) + '</span><span>' + S.esc(j.mode) + '</span><span>' + S.esc(j.exp) + '</span></div></div>' +
      '<button type="button" class="save" data-save="' + j.id + '" aria-pressed="' + saved + '" aria-label="' + (saved ? 'Remove from saved' : 'Save job') + '">' + (saved ? '★' : '☆') + '</button></div>' +
      '<p>' + S.esc(j.desc) + '</p><div class="job__foot">' + (j.skills || []).map(function (k) { return '<span class="tag">' + S.esc(k) + '</span>'; }).join('') +
      '<small>' + age(j.days) + '</small><button type="button" class="btn btn--ghost btn--sm" data-job="' + j.id + '">Details</button><button type="button" class="btn btn--sm" data-apply="' + j.id + '">Apply now</button></div></article>';
  }
  function render() {
    var list = open().filter(function (j) { return matches(j); });
    var min = function (j) { return parseInt(j.exp, 10) || 0; };
    list.sort(state.sort === 'az' ? function (a, b) { return a.title.localeCompare(b.title); } : state.sort === 'exp' ? function (a, b) { return min(a) - min(b); } : function (a, b) { return a.days - b.days; });
    $('count').textContent = list.length + (list.length === 1 ? ' role' : ' roles') + (state.saved ? ' saved' : ' found');
    grid.innerHTML = list.slice(0, state.shown).map(card).join('') || '<div class="empty"><h3>No roles match</h3><p class="muted">' + (state.saved ? 'Tap the star on a role to save it here.' : 'Try removing a filter or searching for something else.') + '</p><button type="button" class="btn btn--sm" data-clear>Clear all filters</button></div>';
    $('more').hidden = list.length <= state.shown;
    $('saved').setAttribute('aria-pressed', state.saved);
    $('saved').textContent = 'Saved jobs (' + S.data.saved.length + ')';
    filters(); chips();
  }
  function change() { state.shown = 6; render(); }
  function clear() { state.q = state.loc = ''; state.saved = false; GROUPS.forEach(function (g) { state[g.key] = []; }); search.reset(); change(); }

  function details(j) {
    current = j.id;
    view.innerHTML = '<span class="pill" style="--s:' + IND[j.industry][1] + '">' + S.esc(IND[j.industry][0]) + '</span><h2 style="margin-top:14px">' + S.esc(j.title) + '</h2>' +
      '<dl class="facts">' + [['Location', j.location], ['Job type', j.type], ['Work mode', j.mode], ['Experience', j.exp + ' · ' + j.level + ' level']].map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + S.esc(f[1]) + '</dd></div>'; }).join('') + '</dl>' +
      '<h3>About the role</h3><p>' + S.esc(j.desc) + '</p>' + ((j.skills || []).length ? '<h3>Skills</h3><p>' + j.skills.map(function (k) { return '<span class="tag">' + S.esc(k) + '</span>'; }).join(' ') + '</p>' : '') +
      '<button type="button" class="btn btn--block" data-apply="' + j.id + '">Apply for this role</button><p class="note">Sample vacancy, shown to demonstrate the application flow.</p>';
    view.hidden = false; form.hidden = true; done.hidden = true;
    window.openDrawer();
  }
  function apply(j) {
    details(j);
    view.innerHTML = '<h2>Apply: ' + S.esc(j.title) + '</h2><p class="muted" style="margin-bottom:18px">' + S.esc(j.location) + ' · ' + S.esc(j.type) + '</p>';
    form.reset(); err.textContent = ''; form.hidden = false;
    form.elements.namedItem('name').focus();
  }

  var locs = open().map(function (j) { return j.location; }).filter(function (v, i, a) { return a.indexOf(v) === i; }).sort();
  search.elements.loc.innerHTML += locs.map(function (l) { return '<option>' + S.esc(l) + '</option>'; }).join('');
  search.addEventListener('submit', function (e) { e.preventDefault(); $('count').scrollIntoView({ behavior: 'smooth', block: 'center' }); });
  search.elements.q.addEventListener('input', function () { state.q = this.value.trim(); change(); });
  search.elements.loc.addEventListener('change', function () { state.loc = this.value; change(); });
  $('sort').addEventListener('change', function () { state.sort = this.value; change(); });
  $('saved').addEventListener('click', function () { state.saved = !state.saved; change(); });
  $('more').addEventListener('click', function () { state.shown += 6; render(); });
  $('toggle-filters').addEventListener('click', function () { this.setAttribute('aria-expanded', $('filt').classList.toggle('open')); });
  $('quick').addEventListener('click', function (e) { var b = e.target.closest('[data-ind]'); if (b) { state.industry = b.dataset.ind ? [b.dataset.ind] : []; change(); } });
  $('groups').addEventListener('change', function (e) {
    var el = e.target, list = state[el.dataset.g], i = list.indexOf(el.value);
    if (el.checked && i < 0) list.push(el.value); else if (!el.checked && i >= 0) list.splice(i, 1);
    change();
    var again = document.querySelector('#groups input[data-g="' + el.dataset.g + '"][value="' + el.value + '"]'); if (again) again.focus();
  });
  $('chips').addEventListener('click', function (e) {
    var b = e.target.closest('[data-k]'); if (!b) return; var k = b.dataset.k;
    if (k === 'q' || k === 'loc') { state[k] = ''; search.elements[k].value = ''; } else state[k] = state[k].filter(function (v) { return v !== b.dataset.v; });
    change();
  });
  document.querySelector('.finder').addEventListener('click', function (e) {
    var t;
    if (e.target.closest('[data-clear]')) return clear();
    if ((t = e.target.closest('[data-save]'))) {
      var id = t.dataset.save, i = S.data.saved.indexOf(id);
      if (i < 0) S.data.saved.push(id); else S.data.saved.splice(i, 1);
      S.save(); render(); window.toast(i < 0 ? 'Job saved.' : 'Removed from saved jobs.');
      var again = grid.querySelector('[data-save="' + id + '"]'); if (again) again.focus();
      return;
    }
    if ((t = e.target.closest('[data-apply]'))) return apply(S.job(t.dataset.apply));
    if ((t = e.target.closest('[data-job]'))) details(S.job(t.dataset.job));
  });
  view.addEventListener('click', function (e) { var t = e.target.closest('[data-apply]'); if (t) apply(S.job(t.dataset.apply)); });
  $('back').addEventListener('click', function () { details(S.job(current)); });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements, name = f.namedItem('name').value.trim(), email = f.namedItem('email').value.trim(), file = f.namedItem('resume').files[0], msg = '';
    if (!name) msg = 'Enter your full name.';
    else if (!/^\S+@\S+\.\S+$/.test(email)) msg = 'Enter a valid email address.';
    else if (!file) msg = 'Choose your resume file.';
    else if (!/\.(pdf|docx?)$/i.test(file.name)) msg = 'The resume must be a PDF, DOC or DOCX file.';
    else if (file.size > 5 * 1024 * 1024) msg = 'The resume must be 5 MB or smaller.';
    err.textContent = msg; if (msg) return;
    var c = S.apply(name, email, current, file.name);
    $('done-id').textContent = c.id;
    view.hidden = true; form.hidden = true; done.hidden = false;
  });
  render();
})();
