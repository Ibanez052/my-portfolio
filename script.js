(function () {
      var t = null;
      try { t = localStorage.getItem('theme'); } catch (e) {}
      if (!t) t = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', t);
    })();

    (function () {
      var root = document.documentElement;

      // ---- Theme toggle ----
      document.getElementById('themeToggle').addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        try { localStorage.setItem('theme', next); } catch (e) {}
      });

      // ---- Mobile menu ----
      var menuBtn = document.getElementById('menuBtn');
      var navLinks = document.getElementById('navLinks');
      menuBtn.addEventListener('click', function () {
        var open = navLinks.classList.toggle('open');
        menuBtn.setAttribute('aria-expanded', open);
      });
      navLinks.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          navLinks.classList.remove('open');
          menuBtn.setAttribute('aria-expanded', 'false');
        });
      });

      // ---- Nav border on scroll ----
      var nav = document.getElementById('nav');
      function onScroll() { nav.classList.toggle('scrolled', window.scrollY > 8); }
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();

      // ---- Active section highlight ----
      var links = {};
      navLinks.querySelectorAll('a').forEach(function (a) { links[a.getAttribute('href').slice(1)] = a; });
      if ('IntersectionObserver' in window) {
        var spy = new IntersectionObserver(function (entries) {
          entries.forEach(function (e) {
            if (e.isIntersecting) {
              Object.keys(links).forEach(function (k) { links[k].classList.remove('active'); });
              if (links[e.target.id]) links[e.target.id].classList.add('active');
            }
          });
        }, { rootMargin: '-45% 0px -50% 0px' });
        ['about', 'skills', 'projects', 'contact'].forEach(function (id) {
          var el = document.getElementById(id); if (el) spy.observe(el);
        });

        // ---- Reveal on scroll ----
        var reveal = new IntersectionObserver(function (entries) {
          entries.forEach(function (e) {
            if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target); }
          });
        }, { threshold: 0.12 });
        document.querySelectorAll('.reveal').forEach(function (el) { reveal.observe(el); });
      } else {
        document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
      }

      // ---- Manila local time ----
      var timeEl = document.getElementById('localTime');
      function tick() {
        try {
          timeEl.textContent = new Intl.DateTimeFormat('en-PH', {
            hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Manila'
          }).format(new Date()) + ' PHT';
        } catch (e) { timeEl.textContent = 'UTC+8'; }
      }
      tick(); setInterval(tick, 30000);

      // ---- Copy email ----
      var copyBtn = document.getElementById('copyBtn');
      copyBtn.addEventListener('click', function () {
        var email = document.getElementById('emailLink').textContent.trim();
        var label = copyBtn.querySelector('span');
        function done() { label.textContent = 'Copied!'; copyBtn.style.color = 'var(--accent)'; copyBtn.style.borderColor = 'var(--accent)'; setTimeout(function () { label.textContent = 'Copy'; copyBtn.style.color = ''; copyBtn.style.borderColor = ''; }, 1800); }
        if (navigator.clipboard) {
          navigator.clipboard.writeText(email).then(done, function () { label.textContent = 'Press Ctrl+C'; });
        } else { label.textContent = 'Press Ctrl+C'; }
      });

      document.getElementById('year').textContent = new Date().getFullYear();
    })();