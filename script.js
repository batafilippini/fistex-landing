/* ========================================
   FISTEX — Industrial Premium Animations
   GSAP + Lenis + ScrollTrigger
   ======================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --- Preloader --- */
  function initPreloader(onComplete) {
    if (prefersReducedMotion) {
      const preloader = document.getElementById('preloader');
      if (preloader) preloader.style.display = 'none';
      onComplete();
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        const preloader = document.getElementById('preloader');
        if (preloader) preloader.style.display = 'none';
        onComplete();
      }
    });

    tl.fromTo('.preloader-logo',
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
    )
    .fromTo('.preloader-bar-fill',
      { width: '0%' },
      { width: '100%', duration: 1.2, ease: 'power2.inOut' },
      0.3
    )
    .to('.preloader', {
      yPercent: -100,
      duration: 0.7,
      ease: 'power3.inOut',
      delay: 0.2
    });
  }

  /* --- Lenis Smooth Scroll --- */
  function initLenis() {
    if (prefersReducedMotion) return null;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
    });

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    return lenis;
  }

  /* --- Hero Animations --- */
  function initHero() {
    if (prefersReducedMotion) return;

    const tl = gsap.timeline({ delay: 0.1 });

    tl.fromTo('.hero-tag',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
    )
    .fromTo('.hero-title',
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
      '-=0.3'
    )
    .fromTo('.hero-subtitle',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
      '-=0.4'
    )
    .fromTo('.hero-actions',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
      '-=0.3'
    )
    .fromTo('.hero-stats',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
      '-=0.2'
    )
    .fromTo('.hero-scroll',
      { opacity: 0 },
      { opacity: 1, duration: 0.5 },
      '-=0.2'
    );
  }

  /* --- Counters --- */
  function initCounters() {
    const counters = document.querySelectorAll('.hero-stat-number');
    counters.forEach((counter) => {
      const target = parseInt(counter.getAttribute('data-target'), 10);
      if (isNaN(target)) return;

      gsap.to(counter, {
        innerText: target,
        snap: { innerText: 1 },
        duration: 2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.hero-stats',
          start: 'top 90%',
          once: true,
        },
      });
    });
  }

  /* --- Nav Scroll Behavior --- */
  function initNav() {
    const nav = document.getElementById('nav');
    if (!nav) return;

    let lastScroll = 0;
    let navHidden = false;

    ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        const scrollY = self.scroll();

        // Scrolled state
        if (scrollY > 60) {
          nav.classList.add('scrolled');
        } else {
          nav.classList.remove('scrolled');
        }

        // Hide/show on scroll direction
        if (!prefersReducedMotion) {
          if (scrollY > lastScroll && scrollY > 200 && !navHidden) {
            gsap.to(nav, { yPercent: -100, duration: 0.3, ease: 'power2.in' });
            navHidden = true;
          } else if (scrollY < lastScroll && navHidden) {
            gsap.to(nav, { yPercent: 0, duration: 0.3, ease: 'power2.out' });
            navHidden = false;
          }
        }

        lastScroll = scrollY;
      }
    });
  }

  /* --- Mobile Menu --- */
  function initMobileMenu() {
    const toggle = document.getElementById('mobileToggle');
    const links = document.getElementById('navLinks');
    if (!toggle || !links) return;

    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      links.classList.toggle('active');
      document.body.style.overflow = links.classList.contains('active') ? 'hidden' : '';
    });

    links.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        toggle.classList.remove('active');
        links.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  /* --- Section Reveals --- */
  function initSectionReveals() {
    if (prefersReducedMotion) return;

    // Section headers
    gsap.utils.toArray('.section-header').forEach((header) => {
      gsap.fromTo(header,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: header, start: 'top 85%', once: true },
        }
      );
    });

    // Servicio cards — stagger
    gsap.fromTo('.servicio-card',
      { opacity: 0, y: 50 },
      {
        opacity: 1, y: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out',
        scrollTrigger: { trigger: '.servicios-grid', start: 'top 85%', once: true },
      }
    );

    // Nosotros image — clip reveal
    gsap.fromTo('.nosotros-image-placeholder',
      { clipPath: 'inset(0 100% 0 0)' },
      {
        clipPath: 'inset(0 0% 0 0)', duration: 1, ease: 'power3.inOut',
        scrollTrigger: { trigger: '.nosotros-grid', start: 'top 80%', once: true },
      }
    );

    // Nosotros content
    gsap.fromTo('.nosotros-content',
      { opacity: 0, x: 40 },
      {
        opacity: 1, x: 0, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.nosotros-grid', start: 'top 80%', once: true },
      }
    );

    // Highlights stagger
    gsap.fromTo('.highlight',
      { opacity: 0, x: -20 },
      {
        opacity: 1, x: 0, duration: 0.5, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { trigger: '.nosotros-highlights', start: 'top 90%', once: true },
      }
    );

    // Cert cards
    gsap.fromTo('.cert-card',
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0, duration: 0.7, stagger: 0.15, ease: 'power3.out',
        scrollTrigger: { trigger: '.cert-grid', start: 'top 85%', once: true },
      }
    );

    // CTA
    gsap.fromTo('.cta-card',
      { opacity: 0, scale: 0.95 },
      {
        opacity: 1, scale: 1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.cta-section', start: 'top 85%', once: true },
      }
    );
  }

  /* --- Parallax on Hero Gradients --- */
  function initParallax() {
    if (prefersReducedMotion) return;

    gsap.to('.hero-gradient', {
      y: 200,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  }

  /* --- Smooth Scroll for Anchor Links --- */
  function initAnchorLinks(lenis) {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (!target) return;

        e.preventDefault();
        if (lenis) {
          lenis.scrollTo(target, { offset: -80 });
        } else {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  /* --- Boot --- */
  function boot() {
    gsap.registerPlugin(ScrollTrigger);

    initPreloader(() => {
      const lenis = initLenis();

      const inits = [
        ['Hero', initHero],
        ['Counters', initCounters],
        ['Nav', initNav],
        ['MobileMenu', initMobileMenu],
        ['SectionReveals', initSectionReveals],
        ['Parallax', initParallax],
        ['AnchorLinks', () => initAnchorLinks(lenis)],
      ];

      inits.forEach(([name, fn]) => {
        try {
          fn();
        } catch (e) {
          console.error(`[FISTEX] Error in ${name}:`, e);
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
