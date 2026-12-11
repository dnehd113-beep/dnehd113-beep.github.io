/* 연희동이발관 × 누들브로우 — interactions (progressive enhancement) */
(function () {
  'use strict';

  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  var drawer = document.getElementById('nav-drawer');
  var yearEl = document.getElementById('year');

  /* ---------- header: solid on scroll ---------- */
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- mobile drawer ---------- */
  function setDrawer(open) {
    if (!toggle || !drawer) return;
    toggle.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    drawer.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    if (header && open) header.classList.add('is-scrolled');
    if (header && !open) {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    }
  }

  if (toggle && drawer) {
    toggle.addEventListener('click', function () {
      setDrawer(drawer.hidden);
    });

    drawer.addEventListener('click', function (event) {
      var link = event.target.closest('a');
      if (link) setDrawer(false);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !drawer.hidden) {
        setDrawer(false);
        toggle.focus();
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 960 && !drawer.hidden) setDrawer(false);
    });
  }

  /* ---------- service tabs ---------- */
  var tabRoot = document.querySelector('[data-tabs]');
  if (tabRoot) {
    var tabs = Array.prototype.slice.call(tabRoot.querySelectorAll('[role="tab"]'));
    var panels = tabs.map(function (tab) {
      return document.getElementById(tab.getAttribute('aria-controls'));
    });

    function activate(index, focus) {
      tabs.forEach(function (tab, i) {
        var active = i === index;
        tab.classList.toggle('is-active', active);
        tab.setAttribute('aria-selected', String(active));
        tab.tabIndex = active ? 0 : -1;
        if (panels[i]) panels[i].hidden = !active;
      });
      if (focus && tabs[index]) tabs[index].focus();
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { activate(i, false); });
      tab.addEventListener('keydown', function (event) {
        var next = null;
        if (event.key === 'ArrowRight') next = (i + 1) % tabs.length;
        if (event.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
        if (event.key === 'Home') next = 0;
        if (event.key === 'End') next = tabs.length - 1;
        if (next !== null) {
          event.preventDefault();
          activate(next, true);
        }
      });
    });

    /* hide the non-active panel only when JS is running */
    activate(0, false);
  }

  /* ---------- footer year ---------- */
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
