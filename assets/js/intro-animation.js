/**
 * SRI NEYA CRANE SERVICES (SNC) - Initial Intro & Ambient Loop Animation Engine
 * Coordinates the opening Hanuman SNC intro overlay, golden rising embers canvas,
 * homepage header ambient loop, and scroll-triggered section reveals alongside
 * the existing 3D crane-lifting preloader and automation engine.
 */

(function () {
  'use strict';

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /**
   * Initializes upward-drifting golden embers on a given canvas inside .snc-ambient-stage.
   */
  function initEmberCanvas(canvas) {
    if (!canvas || canvas.dataset.emberInit === '1') return;
    canvas.dataset.emberInit = '1';

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const density = parseInt(canvas.getAttribute('data-ember-count') || '32', 10);
    let width = 0;
    let height = 0;
    let particles = [];
    let rafId = null;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function createParticle(startAtBottom) {
      const radius = 0.9 + Math.random() * 1.9;
      return {
        x: Math.random() * width,
        y: startAtBottom ? height + Math.random() * 24 : Math.random() * height,
        r: radius,
        speedY: 0.18 + Math.random() * 0.42,
        driftFreq: 0.008 + Math.random() * 0.015,
        driftAmp: 0.12 + Math.random() * 0.35,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.25 + Math.random() * 0.65,
        hue: Math.random() > 0.35 ? '255, 205, 17' : '255, 226, 102'
      };
    }

    function seedParticles() {
      particles = [];
      for (let i = 0; i < density; i++) {
        particles.push(createParticle(false));
      }
    }

    function drawFrame() {
      // Pause animation work if inside a hidden intro overlay
      const parentOverlay = canvas.closest('#intro-overlay');
      if (parentOverlay && parentOverlay.classList.contains('fade-out')) {
        rafId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y -= p.speedY;
        p.phase += p.driftFreq;
        p.x += Math.sin(p.phase) * p.driftAmp;

        if (p.y < -10) {
          particles[i] = createParticle(true);
          continue;
        }

        const fadeTop = Math.min(1, p.y / (height * 0.22));
        const fadeBottom = Math.min(1, (height - p.y) / (height * 0.12));
        const finalAlpha = Math.max(0, p.alpha * fadeTop * fadeBottom);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue}, ${finalAlpha.toFixed(3)})`;
        ctx.shadowColor = 'rgba(255, 205, 17, 0.55)';
        ctx.shadowBlur = p.r * 3.5;
        ctx.fill();
      }

      ctx.shadowBlur = 0;

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(drawFrame);
      }
    }

    resize();
    seedParticles();
    drawFrame();

    window.addEventListener('resize', () => {
      resize();
      if (prefersReducedMotion) drawFrame();
    }, { passive: true });

    // Store restart hook so replaySncIntro can resume embers cleanly
    canvas._restartEmbers = () => {
      resize();
      seedParticles();
      if (!rafId) drawFrame();
    };
  }

  /**
   * Controls the initial #intro-overlay sequence and hands off cleanly to
   * the existing 3D crane-lifting preloader animation.
   */
  function initIntroOverlay() {
    const overlay = document.getElementById('intro-overlay');
    if (!overlay) return;

    const video = document.getElementById('intro-video');
    const stage = document.getElementById('snc-intro-live-stage');
    const skipBtn = document.getElementById('skip-btn');
    let autoTimer = null;
    let dismissed = false;

    function triggerExistingLoaderHandoff(triggerLoader) {
      document.dispatchEvent(new CustomEvent('snc:intro-complete'));
      if (!triggerLoader) return;

      // Trigger the existing 3D crane lift preloader after intro fade-out if idle
      setTimeout(() => {
        const activeLoader = document.querySelector('.crane-preloader.active, #cranePreloader.active');
        if (!activeLoader && typeof window.openSncCraneLoader === 'function') {
          window.openSncCraneLoader();
        }
      }, 450);
    }

    function hideIntro(skipLoaderHandoff = false) {
      if (dismissed) return;
      dismissed = true;
      if (autoTimer) {
        clearTimeout(autoTimer);
        autoTimer = null;
      }
      if (video && typeof video.pause === 'function') {
        try { video.pause(); } catch (_) {}
      }
      overlay.classList.add('fade-out');
      overlay.setAttribute('aria-hidden', 'true');
      triggerExistingLoaderHandoff(!skipLoaderHandoff);
    }

    window.hideIntro = function () {
      hideIntro(true);
    };

    window.replaySncIntro = function () {
      dismissed = false;
      overlay.classList.remove('fade-out');
      overlay.setAttribute('aria-hidden', 'false');

      const bar = overlay.querySelector('.snc-intro-progress-bar');
      if (bar) {
        bar.style.animation = 'none';
        void bar.offsetWidth;
        bar.style.animation = '';
      }

      const canvas = overlay.querySelector('.snc-ember-canvas');
      if (canvas && canvas._restartEmbers) {
        canvas._restartEmbers();
      }

      if (video && video.classList.contains('video-ready')) {
        video.currentTime = 0;
        video.play().catch(() => {});
        autoTimer = setTimeout(() => hideIntro(false), 6000);
      } else {
        autoTimer = setTimeout(() => hideIntro(false), 4200);
      }
    };

    if (skipBtn) {
      skipBtn.addEventListener('click', () => hideIntro(true));
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !dismissed && !overlay.classList.contains('fade-out')) {
        hideIntro(true);
      }
    });

    // Optional MP4 support: activate video if snc-intro.mp4 loads cleanly,
    // otherwise keep our live Hanuman ambient stage visible seamlessly.
    if (video) {
      video.addEventListener('canplay', () => {
        video.classList.add('video-ready');
        if (stage) stage.style.display = 'none';
        if (autoTimer) clearTimeout(autoTimer);
        autoTimer = setTimeout(() => hideIntro(false), 6000);
      }, { once: true });

      video.addEventListener('ended', () => hideIntro(false));

      video.addEventListener('error', () => {
        video.classList.remove('video-ready');
        if (stage) stage.style.display = '';
      }, { once: true });
    }

    const initialDuration = prefersReducedMotion ? 1600 : 4200;
    autoTimer = setTimeout(() => hideIntro(false), initialDuration);
  }

  /**
   * Integrates secondary scroll-triggered entrance animations across cards & headings.
   */
  function initScrollReveals() {
    const targets = document.querySelectorAll('.cat-card, .dashboard-stat-box, .section-title-wrap');
    if (targets.length === 0) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.9) {
        el.classList.add('is-visible');
      } else {
        el.classList.add('snc-reveal');
        observer.observe(el);
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.snc-ember-canvas').forEach(initEmberCanvas);
    initIntroOverlay();
    initScrollReveals();
  });
})();
