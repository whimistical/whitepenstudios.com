/**
 * scroll-reveal.js
 * Handles: IntersectionObserver-based reveal animation for .reveal-on-scroll elements.
 * CSS: .reveal-on-scroll and .reveal-on-scroll.active are defined in global.css
 */
(function () {
  'use strict';

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Unobserve once revealed — no need to keep watching
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
  });

  function init() {
    document.querySelectorAll('.reveal-on-scroll').forEach(function (el) {
      observer.observe(el);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}());
