/* ============================================================
   Sports Med Rehab — script.js v2
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Page Loader ─────────────────────────────────────────── */
  const loader = document.getElementById('loader');
  if (loader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        loader.classList.add('loader-out');
        setTimeout(() => { if (loader.parentNode) loader.parentNode.removeChild(loader); }, 600);
      }, 900);
    });
  }

  /* ── Scroll Progress ─────────────────────────────────────── */
  const progressEl = document.getElementById('scroll-progress');
  if (progressEl) {
    window.addEventListener('scroll', () => {
      const h = document.documentElement;
      const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
      progressEl.style.width = pct + '%';
    }, { passive: true });
  }

  /* ── Header scroll state ─────────────────────────────────── */
  const header = document.getElementById('header');
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ── Mobile nav ──────────────────────────────────────────── */
  const hamburger = document.querySelector('.hamburger');
  const navLinks  = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navLinks.classList.remove('open');
      });
    });
  }

  /* ── Scroll Reveal ───────────────────────────────────────── */
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length) {
    const ro = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(el => ro.observe(el));
  }

  /* ── Counter Animation ───────────────────────────────────── */
  function animateCount(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1800;
    const start = performance.now();
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(ease * target).toLocaleString();
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target.toLocaleString();
    };
    requestAnimationFrame(step);
  }
  const counters = document.querySelectorAll('[data-target]');
  if (counters.length) {
    const co = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { animateCount(e.target); co.unobserve(e.target); } });
    }, { threshold: 0.4 });
    counters.forEach(el => co.observe(el));
  }

  /* ── FAQ Accordion ───────────────────────────────────────── */
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  /* ── Contact Form (demo) ─────────────────────────────────── */
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      form.style.display = 'none';
      const success = document.getElementById('form-success');
      if (success) success.style.display = 'block';
    });
  }

  /* ── Hours highlight ─────────────────────────────────────── */
  const today = new Date().getDay();
  document.querySelectorAll('#hours-table tr[data-day]').forEach(r => {
    if (parseInt(r.dataset.day) === today) r.classList.add('today');
  });
  const statusEl = document.getElementById('hours-status');
  if (statusEl) {
    if (today === 0 || today === 6) {
      statusEl.className = 'hours-open hours-closed';
      statusEl.textContent = 'Closed Today';
    } else {
      statusEl.textContent = 'Open Today · 10am–6pm';
    }
  }

});
