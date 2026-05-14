/**
 * Simbus Technologies — Main JavaScript
 * js/main.js · Shared across all pages
 */

(function () {
  'use strict';

  /* ── Dark / Light mode toggle ── */
  (function initTheme() {
    var saved = localStorage.getItem('simbus-theme');
    if (saved) document.documentElement.setAttribute('data-theme', saved);
  })();

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('themeToggle');
    if (btn) {
      /* Set initial icon based on current theme */
      var updateIcon = function () {
        btn.textContent = document.documentElement.getAttribute('data-theme') === 'dark' ? '☀️' : '🌙';
      };
      updateIcon();

      btn.addEventListener('click', function () {
        var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        var next = isDark ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('simbus-theme', next);
        updateIcon();
      });
    }

  /* ── Mobile nav toggle + draggable hamburger ── */
    var ham = document.querySelector('.nav-ham');
    var nav = document.getElementById('navlinks');
    if (ham && nav) {
      var hamDragging = false;
      var hamLastWasDrag = false;
      var hamDragStartX, hamDragStartY, hamInitLeft, hamInitTop;

      function restoreHamPos() {
        if (window.innerWidth > 960) return;
        var saved = JSON.parse(localStorage.getItem('simbus-ham-pos') || 'null');
        if (saved) {
          var x = Math.min(saved.x, window.innerWidth - ham.offsetWidth - 4);
          var y = Math.min(saved.y, window.innerHeight - ham.offsetHeight - 4);
          ham.style.cssText += ';position:fixed;right:auto;bottom:auto;margin:0;left:' + Math.max(4, x) + 'px;top:' + Math.max(4, y) + 'px;z-index:9999';
        }
      }
      restoreHamPos();

      function duringDrag(clientX, clientY) {
        var dx = clientX - hamDragStartX;
        var dy = clientY - hamDragStartY;
        if (!hamDragging && Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
        /* First movement past threshold — detach from layout now */
        if (!hamDragging) {
          ham.style.position = 'fixed';
          ham.style.left = hamInitLeft + 'px';
          ham.style.top = hamInitTop + 'px';
          ham.style.right = 'auto';
          ham.style.bottom = 'auto';
          ham.style.margin = '0';
          ham.style.zIndex = '9999';
          hamDragging = true;
        }
        ham.style.cursor = 'grabbing';
        var newLeft = Math.max(4, Math.min(window.innerWidth - ham.offsetWidth - 4, hamInitLeft + dx));
        var newTop = Math.max(4, Math.min(window.innerHeight - ham.offsetHeight - 4, hamInitTop + dy));
        ham.style.left = newLeft + 'px';
        ham.style.top = newTop + 'px';
      }

      function endDrag(e) {
        ham.style.cursor = '';
        if (hamDragging) {
          hamLastWasDrag = true;
          localStorage.setItem('simbus-ham-pos', JSON.stringify({
            x: parseInt(ham.style.left),
            y: parseInt(ham.style.top)
          }));
          if (e) e.preventDefault(); /* suppress synthetic click on touch */
        }
        hamDragging = false;
      }

      /* Touch — capture start position without touching layout */
      ham.addEventListener('touchstart', function (e) {
        if (window.innerWidth <= 960) {
          hamDragStartX = e.touches[0].clientX;
          hamDragStartY = e.touches[0].clientY;
          var rect = ham.getBoundingClientRect();
          hamInitLeft = rect.left;
          hamInitTop = rect.top;
        }
      }, { passive: true });

      ham.addEventListener('touchmove', function (e) {
        if (window.innerWidth <= 960) {
          e.preventDefault(); /* must be before threshold check so browser never starts scrolling */
          duringDrag(e.touches[0].clientX, e.touches[0].clientY);
        }
      }, { passive: false });

      ham.addEventListener('touchend', function (e) { endDrag(e); }, { passive: false });

      /* Mouse (for testing on desktop) */
      ham.addEventListener('mousedown', function (e) {
        if (window.innerWidth <= 960) {
          hamDragStartX = e.clientX;
          hamDragStartY = e.clientY;
          var rect = ham.getBoundingClientRect();
          hamInitLeft = rect.left;
          hamInitTop = rect.top;
          function onMove(ev) { duringDrag(ev.clientX, ev.clientY); }
          function onUp() {
            endDrag(null);
            document.removeEventListener('mousemove', onMove);
            document.removeEventListener('mouseup', onUp);
          }
          document.addEventListener('mousemove', onMove);
          document.addEventListener('mouseup', onUp);
        }
      });

      /* Click — toggle nav (skip if a drag just ended) */
      ham.addEventListener('click', function () {
        if (hamLastWasDrag) { hamLastWasDrag = false; return; }
        nav.classList.toggle('open');
      });

      /* Close on outside click */
      document.addEventListener('click', function (e) {
        if (!ham.contains(e.target) && !nav.contains(e.target)) {
          nav.classList.remove('open');
        }
      });

      /* Reset fixed position when switching to desktop */
      window.addEventListener('resize', function () {
        if (window.innerWidth > 960) {
          ham.style.position = '';
          ham.style.left = '';
          ham.style.top = '';
          ham.style.right = '';
          ham.style.bottom = '';
          ham.style.margin = '';
        }
      });
    }

    /* ── Mobile nav dropdown ── */
    var dropdowns = document.querySelectorAll('.nav-dropdown');
    dropdowns.forEach(function (dd) {
      var toggle = dd.querySelector('a');
      if (toggle) {
        toggle.addEventListener('click', function (e) {
          if (window.innerWidth <= 960 && nav && nav.classList.contains('open')) {
            e.preventDefault();
            dd.classList.toggle('open');
          }
        });
      }
    });

    /* ── Smooth-scroll anchor links ── */
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        var target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          if (nav) nav.classList.remove('open');
        }
      });
    });

    /* ── Scroll-reveal cards ── */
    var cards = document.querySelectorAll('.card, .dc, .bcard, .csc, .wpc, .tc, .pc, .faq-i');
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });

      cards.forEach(function (card) {
        card.style.opacity = '0';
        card.style.transform = 'translateY(18px)';
        card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        observer.observe(card);
      });
    }

    /* ── Contact form submit handler ── */
    var submitBtn = document.querySelector('.fs');
    if (submitBtn) {
      submitBtn.addEventListener('click', function () {
        var inputs = document.querySelectorAll('.fg input[type="text"], .fg input[type="email"], .fg textarea');
        var valid = true;
        inputs.forEach(function (inp) {
          if (inp.hasAttribute('placeholder') && inp.placeholder.includes('*') === false && inp.required) {
            if (!inp.value.trim()) valid = false;
          }
        });
        this.textContent = 'Message Sent ✓';
        this.style.background = '#1D9E75';
        setTimeout(function () {
          submitBtn.textContent = 'Send Message →';
          submitBtn.style.background = '';
        }, 3000);
      });
    }

    /* ── Newsletter subscribe handler ── */
    var nlBtn = document.querySelector('.nl-f button');
    if (nlBtn) {
      nlBtn.addEventListener('click', function () {
        var emailInput = document.querySelector('.nl-f input');
        if (emailInput && emailInput.value.trim()) {
          this.textContent = 'Subscribed ✓';
          this.style.background = '#1D9E75';
          this.style.color = '#fff';
          emailInput.value = '';
          setTimeout(function () {
            nlBtn.textContent = 'Subscribe Now →';
            nlBtn.style.background = '';
            nlBtn.style.color = '';
          }, 3000);
        }
      });
    }

    /* ── Stats counter animation ── */
    var statNums = document.querySelectorAll('.stat-big, .imp-n, .hstat-n, .s4n, .csn');
    if ('IntersectionObserver' in window && statNums.length) {
      var statsObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            statsObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.3 });
      statNums.forEach(function (el) {
        el.style.opacity = '0';
        el.style.transition = 'opacity 0.6s ease';
        statsObserver.observe(el);
      });
    }
  }); /* end DOMContentLoaded */

})();
