/* NAV's Property Management — Architectural Editorial Concept V1. Vanilla JS, no frameworks. */
(() => {
  'use strict';
  document.documentElement.classList.add('js-on');
  const $ = (s, base = document) => base.querySelector(s);
  const $$ = (s, base = document) => [...base.querySelectorAll(s)];
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nav = $('#site-nav');
  const scrollFill = $('.scroll-progress');
  const heroBg = $('.hero-bg');
  const menuButton = $('.menu-button');
  const mobileMenu = $('#mobile-menu');
  const pointer = $('.pointer-light');

  if ($('#year')) $('#year').textContent = String(new Date().getFullYear());

  // Re-entry and browser Back should never leave an entrance/exit veil blocking content.
  const cleanupPageView = () => {
    document.body.classList.remove('is-leaving');
    if ($('.page-loader')) $('.page-loader').style.pointerEvents = 'none';
  };
  window.addEventListener('pageshow', cleanupPageView);

  // An unobtrusive scroll progress hairline; the hero shifts slightly with scroll.
  let scrollScheduled = false;
  function onScroll() {
    if (scrollScheduled) return;
    scrollScheduled = true;
    requestAnimationFrame(() => {
      const y = Math.max(0, window.scrollY || 0);
      const h = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (scrollFill) scrollFill.style.width = `${Math.min(100, (y / h) * 100)}%`;
      if (nav) nav.classList.toggle('is-scrolled', y > 45);
      if (heroBg && !reduced && y < window.innerHeight * 1.5) {
        heroBg.style.translate = `0 ${Math.min(140, y * .16)}px`;
      }
      scrollScheduled = false;
    });
  }
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  // Each section arrives photograph-first, then typography, independently and once.
  const revealTargets = $$('[data-reveal], [data-reveal-image]');
  if ('IntersectionObserver' in window && !reduced) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      });
    }, {threshold:0.095, rootMargin:'0px 0px -5% 0px'});
    revealTargets.forEach(el => observer.observe(el));
  } else revealTargets.forEach(el => el.classList.add('in-view'));

  // Cursor halo: low-contrast spotlight, smoothed, never captures pointer events.
  if (pointer && window.matchMedia('(hover:hover) and (pointer:fine)').matches && !reduced) {
    let px = window.innerWidth / 2, py = window.innerHeight / 2;
    let tx = px, ty = py, visible = false;
    window.addEventListener('pointermove', e => {
      tx = e.clientX; ty = e.clientY;
      if (!visible) {pointer.style.opacity = '1'; visible = true;}
    }, {passive:true});
    document.addEventListener('pointerleave', () => { pointer.style.opacity = '0'; visible = false; });
    const frame = () => {
      px += (tx - px) * .11;
      py += (ty - py) * .11;
      pointer.style.left = `${px}px`;
      pointer.style.top = `${py}px`;
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
    $$('.service-tile').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX-r.left}px`);
        card.style.setProperty('--my', `${e.clientY-r.top}px`);
      }, {passive:true});
    });
  }

  // Fully keyboard-accessible mobile navigation.
  function closeMenu() {
    if (!menuButton || !mobileMenu) return;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    mobileMenu.classList.remove('is-open');
    mobileMenu.setAttribute('inert', '');
    document.body.style.overflow = '';
  }
  function openMenu() {
    if (!menuButton || !mobileMenu) return;
    menuButton.setAttribute('aria-expanded', 'true');
    menuButton.setAttribute('aria-label', 'Close navigation');
    mobileMenu.removeAttribute('inert');
    mobileMenu.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    const firstLink = $('a', mobileMenu);
    if (firstLink) firstLink.focus({preventScroll:true});
  }
  if (menuButton) {
    menuButton.addEventListener('click', () => {
      menuButton.getAttribute('aria-expanded') === 'true' ? closeMenu() : openMenu();
    });
  }
  $$('#mobile-menu a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menuButton?.getAttribute('aria-expanded') === 'true') {
      closeMenu(); menuButton.focus();
    }
  });
  window.addEventListener('resize', () => {if(window.innerWidth > 900) closeMenu();},{passive:true});
})();
