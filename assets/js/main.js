/* The Base Goa — interactions
   - Header scroll state
   - Mobile nav drawer
   - Hero slider (auto + manual)
   - Accordion
   - Rise-in on scroll
   - Footer year
*/
(() => {
  'use strict';

  /* ---------- Header on scroll ---------- */
  const header = document.getElementById('siteHeader');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 30);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Mobile nav drawer ---------- */
  const toggle = document.getElementById('navToggle');
  const drawer = document.getElementById('navDrawer');
  const overlay = document.getElementById('navOverlay');
  const closeDrawer = () => {
    drawer && drawer.classList.remove('is-open');
    overlay && overlay.classList.remove('is-open');
    document.body.style.overflow = '';
  };
  if (toggle && drawer && overlay) {
    toggle.addEventListener('click', () => {
      const open = drawer.classList.toggle('is-open');
      overlay.classList.toggle('is-open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });
    overlay.addEventListener('click', closeDrawer);
    drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', closeDrawer));
    window.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });
  }

  /* ---------- Hero slider ---------- */
  const slidesEl = document.getElementById('heroSlides');
  if (slidesEl) {
    const slides = Array.from(slidesEl.querySelectorAll('.hero-slide'));
    const total = slides.length;
    const captions = [
      'The Arena — our pride and joy',
      'The Costa Brothers — our founders',
      'Reception — your warm welcome'
    ];
    const slideNumEl = document.getElementById('slideNum');
    const captionEl = document.getElementById('slideCaption');
    const trackEl = document.getElementById('pagerTrack');
    const prevBtn = document.getElementById('prevSlide');
    const nextBtn = document.getElementById('nextSlide');

    let i = 0;
    let timer;
    const setSlide = (n) => {
      i = (n + total) % total;
      slides.forEach((s, idx) => s.classList.toggle('is-active', idx === i));
      if (slideNumEl) slideNumEl.textContent = String(i + 1).padStart(2, '0');
      if (captionEl) captionEl.textContent = captions[i] || '';
      if (trackEl) trackEl.style.setProperty('--slide-index', i);
    };
    const next = () => setSlide(i + 1);
    const prev = () => setSlide(i - 1);
    const start = () => { stop(); timer = setInterval(next, 6000); };
    const stop = () => { if (timer) clearInterval(timer); };

    setSlide(0);
    start();
    prevBtn && prevBtn.addEventListener('click', () => { prev(); start(); });
    nextBtn && nextBtn.addEventListener('click', () => { next(); start(); });

    // Pause on hover
    const hero = document.getElementById('hero');
    hero && hero.addEventListener('mouseenter', stop);
    hero && hero.addEventListener('mouseleave', start);

    // Pause when off-screen
    if ('IntersectionObserver' in window && hero) {
      new IntersectionObserver((entries) => {
        entries.forEach(e => e.isIntersecting ? start() : stop());
      }, { threshold: 0.2 }).observe(hero);
    }
  }

  /* ---------- Accordion ---------- */
  const accordion = document.getElementById('accordion');
  if (accordion) {
    accordion.addEventListener('click', (e) => {
      const trigger = e.target.closest('.acc-trigger');
      if (!trigger) return;
      const item = trigger.closest('.acc-item');
      const willOpen = !item.classList.contains('is-open');
      // Close siblings (one open at a time)
      accordion.querySelectorAll('.acc-item.is-open').forEach(it => {
        it.classList.remove('is-open');
        const t = it.querySelector('.acc-trigger');
        if (t) t.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  }

  /* ---------- Rise-in on scroll ---------- */
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    document.querySelectorAll('[data-rise]').forEach(el => io.observe(el));
  } else {
    document.querySelectorAll('[data-rise]').forEach(el => el.classList.add('is-in'));
  }

  /* ---------- Year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
