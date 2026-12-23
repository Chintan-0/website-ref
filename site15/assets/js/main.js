(function () {
  var burger = document.querySelector('.burger'), nav = document.getElementById('nav');
  burger.addEventListener('click', function () { var o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); } });
  var els = document.querySelectorAll('.rv');
  if (!('IntersectionObserver' in window)) els.forEach(function (el) { el.classList.add('in'); });
  else {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  }
  var box = document.querySelector('.toast'), timer;
  window.toast = function (t) { box.textContent = t; box.classList.add('on'); clearTimeout(timer); timer = setTimeout(function () { box.classList.remove('on'); }, 3200); };
  /* side panel shared by the careers and recruiter pages */
  var drawer = document.getElementById('drawer'), back;
  if (drawer) {
    window.openDrawer = function () { if (drawer.hidden) back = document.activeElement; drawer.hidden = false; document.body.style.overflow = 'hidden'; drawer.querySelector('.x').focus(); };
    var close = function () { drawer.hidden = true; document.body.style.overflow = ''; if (back && back.isConnected) back.focus(); };
    drawer.addEventListener('click', function (e) { if (e.target.closest('[data-close]')) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !drawer.hidden) close(); });
  }
})();
