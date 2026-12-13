(function () {
  var EMAIL = 'contactbrineinvestments@gmail.com';
  var toggle = document.getElementById('menu-toggle'), nav = document.getElementById('site-nav');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
    });
  }
  var form = document.getElementById('contact-form');
  if (form) {
    var status = document.getElementById('form-status');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var bad = null;
      form.querySelectorAll('[required]').forEach(function (f) {
        var ok = f.value.trim() !== '' && f.checkValidity();
        f.setAttribute('aria-invalid', String(!ok));
        if (!ok && !bad) bad = f;
      });
      if (bad) { bad.focus(); status.hidden = false; status.textContent = 'Please complete your name, a valid email and a message.'; return; }
      if (form.website.value) return;
      var v = function (n) { return form.elements[n].value.trim(); };
      var body = 'Name: ' + v('name') + '\nEmail: ' + v('email') + '\n\n' + v('message');
      status.hidden = false;
      status.textContent = 'Your email app should open with your message ready to send. If it doesn’t, write to ' + EMAIL + '.';
      window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Website enquiry') + '&body=' + encodeURIComponent(body);
    });
  }
  document.querySelectorAll('.year').forEach(function (y) { y.textContent = new Date().getFullYear(); });
})();
