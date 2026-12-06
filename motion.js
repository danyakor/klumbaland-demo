// Choreographed motion: Scroll reveals, specular glass cursor tracking, counters & header state

(function () {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function initScrollState() {
    const header = document.getElementById('siteHeader');
    if (!header) return;
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 18);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  function initRevealObserver() {
    const nodes = Array.from(document.querySelectorAll('[data-reveal]')).filter(
      (n) => !n.dataset.revealBound
    );
    if (!nodes.length) return;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      nodes.forEach((n) => {
        n.dataset.revealBound = '1';
        n.classList.add('is-revealed');
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );

    nodes.forEach((el, idx) => {
      el.dataset.revealBound = '1';
      el.style.transitionDelay = `${Math.min((idx % 4) * 65, 220)}ms`;
      observer.observe(el);
    });
  }

  function initCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    if (!counters.length || prefersReduced) return;

    const animateCounter = (el) => {
      const target = Number(el.dataset.counter || 0);
      const suffix = el.dataset.suffix || '';
      const duration = 900;
      const start = performance.now();

      const step = (now) => {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    counters.forEach((c) => obs.observe(c));
  }

  function bindSpecularCards() {
    if (!isFinePointer || prefersReduced) return;
    document.querySelectorAll('.glass-card-interactive').forEach((card) => {
      if (card.dataset.specularBound) return;
      card.dataset.specularBound = '1';
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mx', `${x.toFixed(1)}%`);
        card.style.setProperty('--my', `${y.toFixed(1)}%`);
      });
    });
  }

  function initHeroParallax() {
    if (!isFinePointer || prefersReduced) return;
    const frame = document.getElementById('heroParallaxFrame');
    if (!frame) return;
    let rafId = null;
    window.addEventListener(
      'scroll',
      () => {
        if (rafId) return;
        rafId = requestAnimationFrame(() => {
          const offset = Math.min(window.scrollY * 0.055, 28);
          frame.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
          rafId = null;
        });
      },
      { passive: true }
    );
  }

  function initIconPressBurst() {
    if (prefersReduced) return;
    document.addEventListener('pointerdown', (e) => {
      const target = e.target.closest('.icon-interactive, .branch-item');
      if (!target) return;
      target.classList.remove('is-icon-pop');
      // Force reflow so rapid repeated taps replay the spring burst
      void target.offsetWidth;
      target.classList.add('is-icon-pop');
    });
    document.addEventListener('animationend', (e) => {
      if (e.animationName === 'iconSpringPop' || e.animationName === 'iconRippleBurst') {
        const host = e.target.closest('.is-icon-pop');
        if (host) host.classList.remove('is-icon-pop');
      }
    });
  }

  window.KLUMBA_MOTION = {
    refreshCards: () => {
      bindSpecularCards();
      initRevealObserver();
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    initScrollState();
    initRevealObserver();
    initCounters();
    bindSpecularCards();
    initHeroParallax();
    initIconPressBurst();
  });
})();
