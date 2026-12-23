/* Design-option switcher (review aid). Remove the <script> tag from the pages before launch. */
(function () {
  if (document.querySelector('.optsw')) return;
  var local = /^(127\.0\.0\.1|localhost)$/.test(location.hostname), host = location.hostname, here = location.port;
  var OPTS = [['1', '8766', 'option1', 'Light, simple'], ['1.5', '8767', 'option1-5', 'Video concept'], ['2', '8765', 'option2', 'Cinematic globe'], ['3', '8768', 'option3', 'MERITVERSE live'], ['4', '8769', 'option4', 'The Merit Index'], ['★', '', 'final', 'Final picks']];
  if (local) OPTS.pop(); /* the final version only exists in the published build */
  var current = '';
  var links = OPTS.map(function (o) {
    var href = local ? 'http://' + host + ':' + o[1] + '/index.html' : '/' + o[2] + '/';
    var on = local ? o[1] === here : location.pathname.indexOf('/' + o[2] + '/') === 0;
    if (on) current = o[0];
    return '<a href="' + href + '"' + (on ? ' class="on" aria-current="true"' : '') + '><b>' + o[0] + '</b>' + o[3] + '</a>';
  }).join('');
  var css = document.createElement('style');
  css.textContent = '.optsw{position:fixed;right:14px;top:84px;z-index:40;font:600 12px/1 system-ui,sans-serif;letter-spacing:0;text-transform:none;text-align:left}' +
    '.optsw button{display:flex;align-items:center;gap:7px;min-height:32px;margin:0 0 0 auto;padding:0 12px;border:1px solid #C4A46B;border-radius:999px;background:#0A192F;color:#fff;font:600 12px/1 system-ui,sans-serif;letter-spacing:0;text-transform:none;cursor:pointer;box-shadow:0 8px 20px -8px rgba(0,0,0,.5)}' +
    '.optsw button i{font-style:normal;color:#C4A46B;font-size:10px}' +
    '.optsw ul{list-style:none;margin:8px 0 0;padding:6px;min-width:200px;border:1px solid rgba(196,164,107,.6);border-radius:14px;background:#0A192F;box-shadow:0 18px 40px -12px rgba(0,0,0,.55)}' +
    '.optsw ul[hidden]{display:none}.optsw li{margin:0;padding:0}' +
    '.optsw a{display:flex;align-items:center;gap:10px;margin:0;padding:8px 10px;border:0;border-radius:9px;color:#fff;text-decoration:none;font:500 13px/1.2 system-ui,sans-serif;letter-spacing:0;text-transform:none;white-space:nowrap}' +
    '.optsw a::before,.optsw a::after{display:none}.optsw a:hover{background:rgba(255,255,255,.1);color:#fff}' +
    '.optsw a b{display:inline-grid;place-items:center;width:24px;height:24px;border-radius:50%;border:1px solid rgba(255,255,255,.45);font:700 11px/1 system-ui,sans-serif}' +
    '.optsw a.on b{background:#C4A46B;border-color:#C4A46B;color:#0A192F}.optsw :focus-visible{outline:2px solid #C4A46B;outline-offset:2px}' +
    '@media print{.optsw{display:none}}';
  document.head.appendChild(css);
  var box = document.createElement('div');
  box.className = 'optsw'; box.setAttribute('role', 'group'); box.setAttribute('aria-label', 'Design options');
  box.innerHTML = '<button type="button" aria-expanded="false">' + (current === '★' ? 'Final' : 'Option ' + current) + ' <i aria-hidden="true">▼</i></button><ul hidden>' + links.replace(/<a /g, '<li><a ').replace(/<\/a>/g, '</a></li>') + '</ul>';
  document.body.appendChild(box);
  var btn = box.querySelector('button'), list = box.querySelector('ul');
  function set(open) { list.hidden = !open; btn.setAttribute('aria-expanded', open); }
  btn.addEventListener('click', function () { set(list.hidden); });
  document.addEventListener('click', function (e) { if (!box.contains(e.target)) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !list.hidden) { set(false); btn.focus(); } });
  /* sit just under whatever navbar this design has */
  var bar = document.querySelector('header') || document.querySelector('.top');
  function place() { var b = bar ? bar.getBoundingClientRect().bottom : 72; box.style.top = Math.round(Math.min(130, Math.max(64, b))) + 10 + 'px'; }
  place(); addEventListener('load', place); addEventListener('resize', place);
})();
