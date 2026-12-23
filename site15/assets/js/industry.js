(function () {
  var S = window.Store, grid = document.querySelector('[data-industry]');
  if (!grid) return;
  var list = S.data.jobs.filter(function (j) { return j.open && j.industry === grid.dataset.industry; }).slice(0, 4);
  var color = getComputedStyle(document.querySelector('.hero--ind')).getPropertyValue('--c');
  grid.innerHTML = list.map(function (j) {
    return '<article class="job" style="--c:' + color + '"><h3>' + S.esc(j.title) + '</h3><div class="meta"><span>📍 ' + S.esc(j.location) + '</span><span>' + S.esc(j.type || '') + '</span><span>' + S.esc(j.exp) + '</span></div><p>' + S.esc(j.desc) + '</p></article>';
  }).join('') || '<p class="muted">No sample roles are open in this industry right now.</p>';
})();
