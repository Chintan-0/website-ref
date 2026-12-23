/* Phone and tablet menu: a sheet that slides up from the bottom. Without this script the plain burger menu still works. */
(function () {
  var burger = document.querySelector('.burger');
  if (!burger || !window.HTMLDialogElement) return;
  var icons = {
    home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z',
    about: 'M12 3.5a8.5 8.5 0 100 17 8.5 8.5 0 000-17zM12 11v5M12 8v.1',
    services: 'M12 4l8 4-8 4-8-4zM4 12l8 4 8-4M4 16l8 4 8-4',
    industries: 'M4 20V9l5 3V9l5 3V5h6v15z',
    careers: 'M5 8h14a1 1 0 011 1v9a1 1 0 01-1 1H5a1 1 0 01-1-1V9a1 1 0 011-1zM9 8V5h6v3M4 13h16',
    contact: 'M4 6h16v12H4zM5 8l7 5 7-5',
    portal: 'M12 5.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7zM5 20c1-4 4-5.5 7-5.5s6 1.5 7 5.5',
    how: 'M5 5h5v5H5zM14 5h5v5h-5zM5 14h5v5H5zM14 14h5v5h-5z',
    recruiter: 'M10 5.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7zM3 20c1-4 4-5.5 7-5.5 2 0 3 .5 4 1.2M18 7v6M15 10h6',
    close: 'M6 6l12 12M18 6L6 18'
  };
  function icon(n) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + icons[n] + '"/></svg>'; }
  var page = location.pathname.split('/').pop() || 'index.html';
  function link(href, text, pic) {
    return '<a href="' + href + '"' + (href === page ? ' aria-current="page"' : '') + '>' + (pic ? icon(pic) : '') + text + '</a>';
  }

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'mbtn';
  btn.setAttribute('aria-haspopup', 'dialog');
  btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = icon('how') + 'Menu';
  burger.replaceWith(btn);

  var sheet = document.createElement('dialog');
  sheet.className = 'sheet';
  sheet.setAttribute('aria-labelledby', 'sheet-h');
  sheet.innerHTML = '<div class="sheet__in"><div class="sheet__top"><span class="sheet__grab"></span><div class="sheet__head"><h2 id="sheet-h">Where to?</h2><button type="button" class="sheet__x" aria-label="Close menu" autofocus>' + icon('close') + '</button></div></div>' +
    '<nav class="sheet__tiles" aria-label="Menu">' +
    link('index.html', 'Home', 'home') + link('about.html', 'About', 'about') + link('services.html', 'Services', 'services') +
    link('industries.html', 'Industries', 'industries') + link('careers.html', 'Careers', 'careers') + link('contact.html', 'Contact', 'contact') +
    link('how-it-works.html', 'How it works', 'how') + link('portal.html', 'Portal', 'portal') + link('admin.html', 'Recruiter', 'recruiter') +
    '</nav><p class="sheet__label">Industries</p><nav class="sheet__chips" aria-label="Industries">' +
    link('technology.html', 'Information Technology') + link('professional.html', 'Professional Services') +
    link('agriculture.html', 'Agriculture &amp; Agritech') + link('life-sciences.html', 'Biomedical &amp; Life Sciences') +
    '</nav><div class="sheet__cta"><a class="btn" href="contact.html">Hire talent</a><a class="sheet__line" href="careers.html">Find a role</a></div></div>';
  document.body.appendChild(sheet);

  var timer;
  function open() {
    clearTimeout(timer);
    sheet.classList.remove('sheet--out');
    sheet.showModal();
    document.documentElement.classList.add('sheet-on');
    btn.setAttribute('aria-expanded', 'true');
  }
  function close() {
    if (!sheet.open) return;
    sheet.classList.add('sheet--out');
    clearTimeout(timer);
    timer = setTimeout(function () { sheet.close(); }, 250);
  }
  sheet.addEventListener('close', function () {
    sheet.classList.remove('sheet--out');
    document.documentElement.classList.remove('sheet-on');
    btn.setAttribute('aria-expanded', 'false');
  });
  sheet.addEventListener('cancel', function (e) { e.preventDefault(); close(); });
  btn.addEventListener('click', open);
  /* the dimmed area, the close button and any link all shut the sheet */
  sheet.addEventListener('click', function (e) { if (e.target === sheet || e.target.closest('a, .sheet__x')) close(); });
  /* drag the top of the sheet down to close it */
  var top = sheet.querySelector('.sheet__top'), from = null;
  top.addEventListener('touchstart', function (e) { from = e.touches[0].clientY; }, { passive: true });
  top.addEventListener('touchend', function (e) { if (from !== null && e.changedTouches[0].clientY - from > 60) close(); from = null; });
  matchMedia('(min-width:1180px)').addEventListener('change', function (e) { if (e.matches) sheet.close(); });
})();
