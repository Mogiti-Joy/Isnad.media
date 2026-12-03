/* Isnad Media: the Mizan pages (mizan/index.html and each story's page). */
(() => {
  'use strict';

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- header: the menu on phones, and the gold line as the page is read ---------- */

  // Phones: the menu button opens the sections as a list; choosing one, tapping elsewhere or Esc closes it.
  const menuBtn = $('.menu-btn'), nav = $('#siteNav');
  const setMenu = open => {
    menuBtn.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  };
  menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('click', e => { if (nav.classList.contains('is-open') && !e.target.closest('.site-header')) setMenu(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); menuBtn.focus(); }
  });
  window.matchMedia('(min-width: 901px)').addEventListener('change', e => { if (e.matches) setMenu(false); });

  // The gold line under the bar fills as the page is read.
  // Over the opening photo the bar is clear; once the page moves it turns solid.
  const header = $('.site-header'), opening = $('main > .mizan-hero:first-child');
  let readQueued = false;
  const read = () => {
    readQueued = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    header.style.setProperty('--read', max > 0 ? Math.min(1, scrollY / max).toFixed(4) : 0);
    header.classList.toggle('is-over', !!opening && scrollY < 24);
  };
  const queueRead = () => { if (!readQueued) { readQueued = true; requestAnimationFrame(read); } };
  addEventListener('scroll', queueRead, { passive: true });
  addEventListener('resize', queueRead);
  read();

  /* ---------- as the page is read ---------- */

  // Each section's label locks its chain link and its words rise in as they come on screen.
  // Without the script, or with reduced motion, everything simply shows.
  if (!reduceMotion.matches) {
    document.documentElement.classList.add('js-reveal');
    const rising = $$('.glance, .why__marks, .why__text, .climate-card, .service, .reach li, .partner, .climate-story__text');
    for (const el of rising) {
      el.classList.add('reveal');
      // cards in the same row follow one another
      const row = [...el.parentElement.children].filter(c => c.matches('.climate-card, .service, .reach li'));
      if (row.length > 1) el.style.setProperty('--d', `${(row.indexOf(el) % 3) * 0.1}s`);
    }
    const seen = new IntersectionObserver(entries => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('is-seen');
        seen.unobserve(e.target);
      }
    }, { rootMargin: '0px 0px -8% 0px' });
    for (const el of [...rising, ...$$('.eyebrow')]) seen.observe(el);
  }

  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();
})();
