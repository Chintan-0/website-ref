import { BASE } from "./site";

/* The entrance animation. It is a plain script, run while the page is still being read, so it covers the
   page before anything else is drawn. It adds its element to <html>, outside what React manages.
   It plays on the first page of a visit, and again when the home page is reloaded or opened from outside. */
export const loaderScript = `(function () {
  var BASE = ${JSON.stringify(BASE)};
  var seen = false, nav = performance.getEntriesByType('navigation')[0], type = nav ? nav.type : 'navigate';
  var home = location.pathname === BASE + '/';
  var internal = document.referrer.indexOf(location.origin + BASE + '/') === 0;
  try { seen = !!sessionStorage.getItem('merit-intro'); sessionStorage.setItem('merit-intro', '1'); } catch (e) {}
  if (type === 'back_forward') return;
  if (seen && !(home && (type === 'reload' || !internal))) return;
  var dir = BASE + '/assets/logo/', full = dir + 'logo-full-dark.png';
  function part(name, src) { return '<img class="ld__' + name + '" src="' + src + '" alt="">'; }
  var box = document.createElement('div');
  box.className = 'ld';
  box.setAttribute('aria-hidden', 'true');
  box.innerHTML = '<div class="ld__in"><div class="ld__logo"><span class="ld__ring"></span>' +
    part('m', dir + 'loader-m.png') + part('drop', dir + 'loader-drop.png') + part('word', full) + part('tag', full) +
    part('left', full) + part('right', full) + part('under', full) + '</div></div>';
  document.documentElement.appendChild(box);
  document.documentElement.classList.add('ld-on');
  var done = false;
  function leave() {
    if (done) return; done = true;
    box.classList.add('ld--out');
    document.documentElement.classList.remove('ld-on');
    setTimeout(function () { box.remove(); }, 800);
    removeEventListener('keydown', leave);
  }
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
  var parsed = new Promise(function (ok) { document.addEventListener('DOMContentLoaded', ok); });
  var picture = Promise.all([].map.call(box.querySelectorAll('img'), function (i) {
    return i.decode ? i.decode() : new Promise(function (ok) { i.onload = i.onerror = ok; });
  }));
  Promise.all([parsed, picture]).then(start, start);
  setTimeout(start, 2500);
  box.addEventListener('click', leave);
  addEventListener('keydown', leave);
})();`;
