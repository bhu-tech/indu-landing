(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  root.classList.add('js');

  /* Header shadow on scroll */
  var header = doc.querySelector('[data-header]');
  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Mobile navigation */
  var menuBtn = doc.querySelector('[data-menu-btn]');
  var mobileNav = doc.querySelector('[data-mobile-nav]');

  function setMenu(open) {
    if (!menuBtn || !mobileNav) return;
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      mobileNav.hidden = false;
      var label = menuBtn.querySelector('.sr-only');
      if (label) label.textContent = 'Close menu';
    } else {
      mobileNav.hidden = true;
      var label2 = menuBtn.querySelector('.sr-only');
      if (label2) label2.textContent = 'Open menu';
    }
  }

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', function () {
      var isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      setMenu(!isOpen);
    });

    mobileNav.addEventListener('click', function (event) {
      var target = event.target;
      if (target && target.closest && target.closest('a')) {
        setMenu(false);
      }
    });

    doc.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuBtn.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuBtn.focus();
      }
    });

    doc.addEventListener('click', function (event) {
      if (menuBtn.getAttribute('aria-expanded') !== 'true') return;
      var target = event.target;
      if (!target) return;
      if (target.closest && (target.closest('[data-mobile-nav]') || target.closest('[data-menu-btn]'))) return;
      setMenu(false);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1000 && menuBtn.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
      }
    });
  }

  /* Scroll reveal */
  var revealItems = Array.prototype.slice.call(doc.querySelectorAll('.reveal'));
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!revealItems.length) {
    /* nothing to do */
  } else if (reduceMotion || !('IntersectionObserver' in window)) {
    revealItems.forEach(function (el) {
      el.classList.add('is-visible');
    });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );
    revealItems.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* Keep only one FAQ answer open at a time for a calmer read */
  var faqItems = Array.prototype.slice.call(doc.querySelectorAll('.faq-item'));
  faqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (!item.open) return;
      faqItems.forEach(function (other) {
        if (other !== item && other.open) other.open = false;
      });
    });
  });
})();
