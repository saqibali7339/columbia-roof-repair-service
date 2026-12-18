/* Columbia Roof Repair Service — shared script */
(function () {
  var d = document;

  // Mobile menu
  var burger = d.querySelector('.burger');
  var nav = d.getElementById('site-nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!open));
      burger.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
      nav.classList.toggle('open', !open);
      d.body.style.overflow = open ? '' : 'hidden';
      d.body.classList.toggle('menu-open', !open);
    });
  }

  // Dropdown toggles (tap / keyboard)
  d.querySelectorAll('.dd-t').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      var li = btn.parentElement;
      var isOpen = li.classList.contains('open');
      d.querySelectorAll('.has-dd.open').forEach(function (o) {
        o.classList.remove('open');
        o.querySelector('.dd-t').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) { li.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
    });
  });
  d.addEventListener('click', function (e) {
    if (!e.target.closest('.has-dd')) {
      d.querySelectorAll('.has-dd.open').forEach(function (o) {
        o.classList.remove('open');
        o.querySelector('.dd-t').setAttribute('aria-expanded', 'false');
      });
    }
  });
  d.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      d.querySelectorAll('.has-dd.open').forEach(function (o) { o.classList.remove('open'); });
      if (nav && nav.classList.contains('open')) burger.click();
    }
  });

  // Estimate forms — static hosting has no backend.
  // To go live, set data-endpoint="https://formspree.io/f/XXXX" (or similar) on each <form class="form">.
  d.querySelectorAll('form.form').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var msg = f.querySelector('.form-msg');
      var ep = f.getAttribute('data-endpoint');
      if (!f.checkValidity()) { f.reportValidity(); return; }
      if (!ep) {
        msg.textContent = 'Thanks! Online requests are being connected with an independent local roofing provider.';
        msg.classList.add('show');
        return;
      }
      fetch(ep, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } })
        .then(function (r) {
          msg.textContent = r.ok ? 'Thanks — your request was sent and is being connected with an independent local roofing provider.' : 'Something went wrong. Please email info@columbia-roof-repair-service.com instead.';
          msg.classList.add('show');
          if (r.ok) f.reset();
        })
        .catch(function () { msg.textContent = 'Something went wrong. Please email info@columbia-roof-repair-service.com instead.'; msg.classList.add('show'); });
    });
  });

  // Footer year
  var y = d.getElementById('yr');
  if (y) y.textContent = new Date().getFullYear();
})();
