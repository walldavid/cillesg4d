/* Colmcilles GFD — main.js */
(function () {
  'use strict';

  /* ── Nav scroll state ─────────────────────────────────────── */
  const header = document.querySelector('.site-header');
  const heroSentinel = document.querySelector('.hero-section__sentinel');

  if (header && heroSentinel) {
    const navObserver = new IntersectionObserver(
      ([entry]) => header.classList.toggle('scrolled', !entry.isIntersecting),
      { threshold: 0 }
    );
    navObserver.observe(heroSentinel);
  }

  /* ── Mobile nav ───────────────────────────────────────────── */
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');

  function openNav() {
    hamburger.classList.add('open');
    mobileNav.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeNav() {
    hamburger.classList.remove('open');
    mobileNav.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () =>
      hamburger.classList.contains('open') ? closeNav() : openNav()
    );

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeNav();
    });

    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', closeNav);
    });
  }

  /* ── Smooth scroll with nav offset ───────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      const target = id === '#' ? document.body : document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const offset = header ? header.offsetHeight : 0;
      const top = target === document.body ? 0 : target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ── Fade-in on scroll ────────────────────────────────────── */
  const fadeEls = document.querySelectorAll('.fade-in');

  if (fadeEls.length) {
    const fadeObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            fadeObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    fadeEls.forEach(el => fadeObserver.observe(el));
  }

  /* ── Back to top ─────────────────────────────────────────── */
  const backTop = document.querySelector('.back-to-top');

  if (backTop) {
    window.addEventListener('scroll', () => {
      backTop.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });
  }

  /* ── Form submission ─────────────────────────────────────── */
  const NOTIFY_URL = 'https://europe-west1-adams-world.cloudfunctions.net/cilles-gfd-notify';

  const form = document.getElementById('signupForm');

  function setError(groupId, show) {
    const group = document.getElementById(groupId);
    if (!group) return;
    group.classList.toggle('has-error', show);
  }

  function isValidEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  }

  if (form) {
    form.addEventListener('submit', async e => {
      e.preventDefault();

      const nameEl       = document.getElementById('name');
      const emailEl      = document.getElementById('email');
      const phoneEl      = document.getElementById('phone');
      const experienceEl = document.getElementById('experience');
      const messageEl    = document.getElementById('message');
      const submitBtn    = document.getElementById('submitBtn');
      const status       = document.getElementById('formStatus');

      const nameOk  = nameEl && nameEl.value.trim().length > 0;
      const emailOk = emailEl && isValidEmail(emailEl.value.trim());

      setError('group-name',  !nameOk);
      setError('group-email', !emailOk);

      if (!nameOk || !emailOk) return;

      submitBtn.disabled = true;
      submitBtn.querySelector('.btn-label') ?
        submitBtn.querySelector('.btn-label').textContent = 'Sending…' :
        submitBtn.textContent = 'Sending…';
      if (status) { status.className = 'form-status'; status.textContent = ''; }

      try {
        const res = await fetch(NOTIFY_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name:       nameEl.value.trim(),
            email:      emailEl.value.trim(),
            phone:      phoneEl ? phoneEl.value.trim() : '',
            experience: experienceEl ? experienceEl.value : '',
            message:    messageEl ? messageEl.value.trim() : '',
          }),
        });

        if (res.ok) {
          form.reset();
          if (status) {
            status.className = 'form-status success';
            status.textContent = 'Thanks! We\'ll be in touch soon. See you on the Astro!';
          }
        } else {
          throw new Error('Server error');
        }
      } catch {
        if (status) {
          status.className = 'form-status error';
          status.textContent = 'Something went wrong — reach us on Facebook or call 087–629 2144.';
        }
      } finally {
        submitBtn.disabled = false;
        submitBtn.querySelector('.btn-label') ?
          submitBtn.querySelector('.btn-label').textContent = 'Send Me Info' :
          submitBtn.textContent = 'Send Me Info';
      }
    });

    /* Clear errors on input */
    form.querySelectorAll('input, select, textarea').forEach(el => {
      el.addEventListener('input', () => {
        const group = el.closest('.form-group');
        if (group) group.classList.remove('has-error');
        const status = document.getElementById('formStatus');
        if (status) { status.className = 'form-status'; status.textContent = ''; }
      });
    });
  }

})();
