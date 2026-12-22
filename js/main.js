(function () {
  var root = document.documentElement;
  var header = document.getElementById('header');
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');

  /* ---- Bahasa ID / EN ---- */
  function setLang(lang) {
    root.setAttribute('lang', lang);
    document.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.classList.toggle('is-on', b.getAttribute('data-set-lang') === lang);
    });
    document.querySelectorAll('[data-ph-id]').forEach(function (el) {
      el.setAttribute('placeholder', el.getAttribute('data-ph-' + lang));
    });
    try { localStorage.setItem('taka-lang', lang); } catch (e) {}
  }
  document.querySelectorAll('[data-set-lang]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-set-lang')); });
  });
  var saved = null;
  try { saved = localStorage.getItem('taka-lang'); } catch (e) {}
  setLang(saved === 'en' ? 'en' : 'id');

  /* ---- Header saat scroll ---- */
  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Menu mobile ---- */
  burger.addEventListener('click', function () {
    var open = header.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      header.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---- Menu aktif sesuai section ---- */
  var links = {};
  nav.querySelectorAll('a[href^="#"]').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && links[en.target.id]) {
          Object.keys(links).forEach(function (k) { links[k].classList.remove('is-active'); });
          links[en.target.id].classList.add('is-active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(links).forEach(function (id) {
      var s = document.getElementById(id);
      if (s) spy.observe(s);
    });

    /* ---- Animasi muncul ---- */
    var rv = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); rv.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach(function (el) { rv.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---- Formulir kontak → email ---- */
  var form = document.getElementById('contactForm');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements;
    var missing = ['name', 'email', 'message'].filter(function (n) { return !f[n].value.trim(); });
    if (missing.length || !f.email.checkValidity()) {
      (missing.length ? f[missing[0]] : f.email).focus();
      form.reportValidity && form.reportValidity();
      return;
    }
    var subject = '[taka.co.id] ' + f.topic.value + ' — ' + (f.company.value || f.name.value);
    var body = [
      'Nama: ' + f.name.value,
      'Perusahaan: ' + f.company.value,
      'Email: ' + f.email.value,
      'Telepon: ' + f.phone.value,
      'Kebutuhan: ' + f.topic.value,
      '',
      f.message.value
    ].join('\n');
    window.location.href = 'mailto:sales@taka.co.id?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  });

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
