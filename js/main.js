/* =====================================================================
   MERIDIAN — motion
   Smooth-scroll (Lenis, lerp 0.1 igual que Locomotive de Honda) + reveals
   (IntersectionObserver ≈ is-inview) + header on-scroll + marquee + parallax.
   ===================================================================== */
(function () {
  'use strict';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 1) Smooth scroll (Lenis) ---------- */
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({
      lerp: 0.1,                 // = Honda desktop
      wheelMultiplier: 1,
      smoothWheel: true,
      touchMultiplier: 1.5,      // = Honda móvil
    });
    function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);

    // anclas suaves
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const id = a.getAttribute('href');
        if (id.length < 2) return;
        const el = document.querySelector(id);
        if (!el) return;
        e.preventDefault();
        lenis.scrollTo(el, { offset: -70, duration: 1.1 });
      });
    });
  }

  /* ---------- 2) Reveals (IntersectionObserver) ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-inview'); io.unobserve(en.target); }
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

  /* ---------- 3) Header on-scroll (shrink + hide/show) ---------- */
  const header = document.getElementById('header');
  let lastY = 0;
  function onScroll(y) {
    y = y || window.scrollY || 0;
    header.classList.toggle('is-scrolled', y > 40);
    if (y > lastY && y > 300) header.classList.add('is-hidden');
    else header.classList.remove('is-hidden');
    lastY = y;
  }

  /* ---------- 4) Parallax editorial ---------- */
  const parallax = document.querySelector('[data-parallax]');
  function updateParallax(y) {
    if (!parallax) return;
    const sec = parallax.closest('.editorial');
    const rect = sec.getBoundingClientRect();
    const vh = window.innerHeight;
    if (rect.bottom < 0 || rect.top > vh) return;
    const progress = (vh - rect.top) / (vh + rect.height); // 0..1
    const shift = (progress - 0.5) * 160;                  // px
    parallax.style.transform = 'translate3d(0,' + shift.toFixed(1) + 'px,0)';
  }

  if (lenis) {
    lenis.on('scroll', ({ scroll }) => { onScroll(scroll); updateParallax(scroll); });
  } else {
    window.addEventListener('scroll', () => { onScroll(); updateParallax(); }, { passive: true });
  }
  onScroll(0); updateParallax(0);

  /* ---------- 5) Marquee infinito (clona + RAF, seamless) ---------- */
  document.querySelectorAll('[data-marquee]').forEach((track) => {
    if (reduce) return;
    const base = track.firstElementChild;
    const unit = base.cloneNode(true);
    // clonar hasta cubrir 2x el ancho del viewport
    while (track.scrollWidth < window.innerWidth * 2) track.appendChild(base.cloneNode(true));
    const single = base.getBoundingClientRect().width;
    let x = 0; const speed = 0.6; // px/frame ≈ ancho/90 de Honda
    function tick() {
      x -= speed;
      if (-x >= single) x += single;
      track.style.transform = 'translateX(' + x.toFixed(1) + 'px)';
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });

  /* ---------- 6) Count-up de stats ---------- */
  const statIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const decimals = (el.dataset.count.split('.')[1] || '').length;
      const dur = 1300; const t0 = performance.now();
      function step(now) {
        const p = Math.min(1, (now - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * eased).toFixed(decimals) + (p === 1 ? suffix : '');
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
      statIO.unobserve(el);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll('.stat__num[data-count]').forEach((el) => statIO.observe(el));
})();
