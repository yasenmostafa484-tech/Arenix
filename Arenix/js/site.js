/* ARENIX — site behaviour. No dependencies, no inline scripts. */
(function () {
  'use strict';

  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');

  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  if (toggle && header) {
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('nav-open')) {
        header.classList.remove('nav-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Mark the current page in the navigation.
  var path = window.location.pathname.replace(/\/$/, '') || '/';
  document.querySelectorAll('.nav a[href]').forEach(function (a) {
    var href = a.getAttribute('href').replace(/\/$/, '');
    if (!href || href.charAt(0) === '#') return;
    var target = href === '/index.html' ? '/' : href.replace(/\.html$/, '');
    if (target === path || (path.indexOf(target) === 0 && target !== '/')) {
      a.setAttribute('aria-current', 'page');
    }
  });

  // Scroll reveal: one observer for the page.
  document.documentElement.classList.add('js-reveal');
  var nodes = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (nodes.length) {
    if (reduced || !('IntersectionObserver' in window)) {
      nodes.forEach(function (n) { n.classList.add('is-in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
      nodes.forEach(function (n) { io.observe(n); });
    }
  }

  var year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());
})();
