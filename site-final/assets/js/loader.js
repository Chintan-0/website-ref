/* Entrance animation built from the logo. Plays when the home page is opened or reloaded, and on the first page of a visit.
   It does not replay when moving back to Home from another page. Click or press a key to skip. */
(function () {
  var seen = false, nav = performance.getEntriesByType('navigation')[0], type = nav ? nav.type : 'navigate';
  var home = /\/(index\.html)?$/.test(location.pathname);
  var internal = document.referrer.indexOf(location.origin + location.pathname.replace(/[^/]*$/, '')) === 0;
  try { seen = !!sessionStorage.getItem('merit-intro'); sessionStorage.setItem('merit-intro', '1'); } catch (e) {}
  if (type === 'back_forward') return;
  if (seen && !(home && (type === 'reload' || !internal))) return;
  var dir = 'assets/logo/';
  var box = document.createElement('div');
  box.className = 'ld';
  box.setAttribute('aria-hidden', 'true');
  /* the real logo, in layers: letter, drop, wordmark, tagline, the two side lines and the line underneath */
  var full = dir + 'logo-full-dark.png';
  function part(name, src) { return '<img class="ld__' + name + '" src="' + src + '" alt="">'; }
  box.innerHTML = '<div class="ld__in"><div class="ld__logo"><span class="ld__ring"></span>' +
    part('m', dir + 'loader-m.png') + part('drop', dir + 'loader-drop.png') + part('word', full) + part('tag', full) +
    part('left', full) + part('right', full) + part('under', full) + '</div></div>';
  document.body.appendChild(box);
  document.documentElement.classList.add('ld-on');
  var done = false;
  function leave() {
    if (done) return; done = true;
    box.classList.add('ld--out');
    document.documentElement.classList.remove('ld-on');
    setTimeout(function () { box.remove(); }, 800);
    removeEventListener('keydown', leave);
  }
  /* Start only when the browser can really draw it: page parsed, logo in, and one frame on screen.
     The exit follows the line under the logo as it draws, so a busy or slow page can never cut the animation short. */
  var started = false;
  function start() {
    if (started) return; started = true;
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        box.classList.add('ld--go');
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setTimeout(leave, 2500);
        box.querySelector('.ld__under').addEventListener('animationend', function () { setTimeout(leave, 700); });
        setTimeout(leave, 6000);
      });
    });
  }
  var layers = [].slice.call(box.querySelectorAll('img'));
  var parsed = new Promise(function (ok) { document.addEventListener('DOMContentLoaded', ok); });
  var picture = Promise.all(layers.map(function (i) { return i.decode ? i.decode() : new Promise(function (ok) { i.onload = i.onerror = ok; }); }));
  Promise.all([parsed, picture]).then(start, start);
  setTimeout(start, 2500);
  box.addEventListener('click', leave);
  addEventListener('keydown', leave);
})();
