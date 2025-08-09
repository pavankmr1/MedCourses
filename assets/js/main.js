(function() {
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  // Mobile nav toggle
  const nav = $('#siteNav');
  const navToggle = $('#navToggle');
  if (nav && navToggle) {
    navToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    // Close on link click (mobile)
    $$('.nav__list a', nav).forEach(a => a.addEventListener('click', () => {
      if (nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    }));
  }

  // Generic slider util for elements with [data-slider]
  function initSlider(root) {
    const slides = $$('.hero__slide, .testimonial', root).filter(el => el.parentElement === root);
    if (!slides.length) return;

    let index = slides.findIndex(s => s.classList.contains('is-active'));
    if (index < 0) index = 0;

    const prevBtn = $('[data-prev]', root);
    const nextBtn = $('[data-next]', root);
    const dotsWrap = $('[data-dots]', root);

    function go(to) {
      slides[index].classList.remove('is-active');
      index = (to + slides.length) % slides.length;
      slides[index].classList.add('is-active');
      if (dotsWrap) updateDots();
    }

    function updateDots() {
      const dots = $$('.dot', dotsWrap);
      dots.forEach((d, i) => d.classList.toggle('is-active', i === index));
    }

    if (dotsWrap) {
      dotsWrap.innerHTML = slides.map((_, i) => `<button class="dot${i===index?' is-active':''}" aria-label="Go to slide ${i+1}"></button>`).join('');
      $$('.dot', dotsWrap).forEach((dot, i) => dot.addEventListener('click', () => go(i)));
    }

    prevBtn && prevBtn.addEventListener('click', () => go(index - 1));
    nextBtn && nextBtn.addEventListener('click', () => go(index + 1));

    // Autoplay for hero only
    if (root.classList.contains('hero__slider')) {
      setInterval(() => go(index + 1), 6000);
    }
  }

  // Initialize all sliders
  $$('[data-slider]').forEach(initSlider);

  // Counters
  const counters = $$('[data-count-to]');
  if (counters.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const to = parseInt(el.getAttribute('data-count-to') || '0', 10);
        const suffix = el.getAttribute('data-suffix') || '';
        let current = 0;
        const step = Math.ceil(to / 60);
        const timer = setInterval(() => {
          current += step;
          if (current >= to) { current = to; clearInterval(timer); }
          el.textContent = `${current}${suffix}`;
        }, 20);
        io.unobserve(el);
      });
    }, { threshold: 0.4 });
    counters.forEach(c => io.observe(c));
  }

  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Back to top show/hide
  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    const onScroll = () => {
      backToTop.style.visibility = window.scrollY > 600 ? 'visible' : 'hidden';
      backToTop.style.opacity = window.scrollY > 600 ? '1' : '0';
      backToTop.style.transform = window.scrollY > 600 ? 'none' : 'translateY(6px)';
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }
})(); 