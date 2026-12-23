(function () {
  var form = document.getElementById('enquiry'), err = form.querySelector('.err'), sent = document.getElementById('sent');
  var params = new URLSearchParams(location.search);
  ['industry', 'service'].forEach(function (k) {
    var el = form.elements.namedItem(k), v = params.get(k);
    if (v && Array.prototype.some.call(el.options, function (o) { return o.value === v; })) el.value = v;
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements, msg = '';
    if (!f.namedItem('name').value.trim()) msg = 'Enter your name.';
    else if (!/^\S+@\S+\.\S+$/.test(f.namedItem('email').value.trim())) msg = 'Enter a valid email address.';
    else if (!f.namedItem('message').value.trim()) msg = 'Tell us which roles you are hiring for.';
    err.textContent = msg; sent.hidden = !!msg;
    if (!msg) form.reset();
  });
})();
