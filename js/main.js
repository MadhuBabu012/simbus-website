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

  /* ── Mobile nav toggle ── */
    var ham = document.querySelector('.nav-ham');
    var nav = document.getElementById('navlinks');
    if (ham && nav) {
      ham.addEventListener('click', function () {
        nav.classList.toggle('open');
      });
      // Close on outside click
      document.addEventListener('click', function (e) {
        if (!ham.contains(e.target) && !nav.contains(e.target)) {
          nav.classList.remove('open');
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
