(function () {
  var nav = document.getElementById('nav');
  var toggle = document.getElementById('navToggle');
  var links = document.querySelector('.nav-links');

  function onScroll() {
    if (window.scrollY > 40) nav.classList.add('solid');
    else nav.classList.remove('solid');
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  toggle.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  links.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  var revealTargets = document.querySelectorAll(
    '.manifesto h2, .manifesto-cols, .manifesto-facts, .sec-head, .sys-card, .method-grid article, .method blockquote, .scene, .work-grid figure, .also, .contact-cols'
  );
  revealTargets.forEach(function (el) { el.classList.add('reveal'); });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealTargets.forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i % 6, 5) * 60 + 'ms';
      io.observe(el);
    });
  } else {
    revealTargets.forEach(function (el) { el.classList.add('in'); });
  }
  // 保險：無論捲動或 observer 狀態，2.5 秒後全部顯示，避免空白
  setTimeout(function () {
    revealTargets.forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight * 1.2) el.classList.add('in');
    });
  }, 2200);

  var form = document.getElementById('cform');
  var msg = document.getElementById('formmsg');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = form.name.value.trim();
    var phone = form.phone.value.trim();
    if (!name || !phone) {
      msg.textContent = '請填寫姓名與聯絡電話。';
      return;
    }
    msg.textContent = '已收到，' + name + ' 您好。我們會在上班時間（週一至週五 09:00–18:00）與您聯絡，或直接來電 04-2471-7580。';
    form.reset();
  });

  var y = document.getElementById('y');
  if (y) y.textContent = new Date().getFullYear();
})();
