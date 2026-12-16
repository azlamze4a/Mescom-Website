
(() => {
  'use strict';

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;

  /* ---------- Hero title: split into letters ---------- */

  const h1 = $('.hero h1');

  if (h1) {
    h1.setAttribute('aria-label', h1.textContent);
    h1.innerHTML = [...h1.textContent].map((c, i) =>
      `<span class="ch" aria-hidden="true" style="--i:${i}">${c}</span>`
    ).join('');
  }

  /* ---------- Loader and replay system ---------- */

  const loader = $('#loader');
  const fill = $('#fill');
  const percent = $('#percent');
  const needle = $('#needle');
  const statusEl = $('#loadStatus');

  const labels = [
    [0, 'Warming up the radio'],
    [25, 'Searching for the right frequency'],
    [55, 'Picking up the festival signal'],
    [82, 'Almost on air'],
    [100, 'You are tuned in']
  ];

  // Detect manual intro replay
  const forceIntro =
    new URLSearchParams(location.search).get('intro') === '1';

  // Clean the URL after detecting replay
  if (forceIntro) {
    const url = new URL(location.href);
    url.searchParams.delete('intro');
    history.replaceState(null, '', url);
  }

  // Check whether intro has already played this session
  let seen = false;

  try {
    seen = !forceIntro &&
      sessionStorage.getItem('mescomIntro') === '1';
  } catch (e) {}

  function startSite() {
    document.body.classList.remove('lock');
    document.body.classList.add('ready');
  }

  // ROLL OUT button: replay intro
  const replayBtn = $('#replayIntro');

  if (replayBtn) {
    replayBtn.addEventListener('click', e => {
      e.preventDefault();

      const url = new URL(location.href);
      url.searchParams.set('intro', '1');

      location.assign(url.toString());
    });
  }

  // First visit or manual replay
  if (!loader || seen) {

    if (loader) loader.remove();

    startSite();

  } else {

    let target = 8;
    let shown = 0;
    let finished = false;
    let progressComplete = false;

    const t0 = performance.now();
    const MIN = 4200;
    const MAX = 9000;

    const enterBtn = $('#enter');

    // Keep ENTER WEBSITE disabled until progress completes
    if (enterBtn) {
      enterBtn.disabled = true;
      enterBtn.setAttribute('aria-disabled', 'true');
    }

    const bump = v => {
      target = Math.max(target, v);
    };

    // Radio switches on
    setTimeout(() => loader.classList.add('on'), 2900);

    // Load poster image
    const img = new Image();

    img.onload = img.onerror = () => bump(60);
    img.src = 'assets/poster.webp';

    // DOM readiness
    if (document.readyState !== 'loading') {
      bump(30);
    } else {
      addEventListener('DOMContentLoaded', () => bump(30));
    }

    // Full page loading
    if (document.readyState === 'complete') {
      bump(100);
    } else {
      addEventListener('load', () => bump(100));
    }

    // Update loader interface
    const draw = p => {
      fill.style.width = p + '%';

      percent.textContent =
        String(p).padStart(2, '0') + '%';

      needle.style.left = (8 + p * .84) + '%';

      let s = labels[0][1];

      labels.forEach(x => {
        if (p >= x[0]) s = x[1];
      });

      statusEl.textContent = s;
    };

    // Visitor enters homepage ONLY after clicking ENTER WEBSITE
    const finish = () => {

      if (finished || !progressComplete) return;

      finished = true;

      try {
        sessionStorage.setItem('mescomIntro', '1');
      } catch (e) {}

      loader.classList.add('flash');

      setTimeout(() => {
        loader.classList.add('hide');
        startSite();
      }, 650);

      setTimeout(() => loader.remove(), 2000);
    };

    // Progress reaches 100%, but loader remains visible
    const completeProgress = () => {

      if (progressComplete) return;

      progressComplete = true;
      shown = 100;

      draw(100);

      loader.classList.add('complete');

      // Enable entrance button
      if (enterBtn) {
        enterBtn.disabled = false;
        enterBtn.setAttribute('aria-disabled', 'false');
      }
    };

    // Progress animation
    const tick = () => {

      if (finished || progressComplete) return;

      const el = performance.now() - t0;

      const cap = el > MAX
        ? 100
        : Math.min(100, el / MIN * 100);

      const goal = Math.min(
        el > MAX ? 100 : target,
        cap
      );

      shown += Math.max(.25, (goal - shown) * .07);

      shown = Math.min(shown, goal, 100);

      draw(Math.round(shown));

      if (Math.round(shown) >= 100) {
        completeProgress();
        return;
      }

      requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);

    // ENTER WEBSITE button
    if (enterBtn) {
      enterBtn.addEventListener('click', finish);
    }

    // Fallback: complete progress, never auto-enter
    setTimeout(completeProgress, MAX + 1500);
  }

  /* ---------- Navigation ---------- */

  const nav = $('#nav');
  const bar = $('#progress');
  const heroBg = $('.hero-bg');
  const heroC = $('.hero-content');

  let ticking = false;

  function onScroll() {

    const y = scrollY;
    const max =
      document.documentElement.scrollHeight - innerHeight;

    if (nav) {
      nav.classList.toggle('scrolled', y > 40);
    }

    if (bar) {
      bar.style.transform =
        `scaleX(${max > 0 ? y / max : 0})`;
    }

    if (!reduced && y < innerHeight * 1.3) {

      if (heroBg) {
        heroBg.style.transform =
          `translate3d(0,${y * .28}px,0)`;
      }

      if (heroC) {
        heroC.style.transform =
          `translate3d(0,${y * -.12}px,0)`;

        heroC.style.opacity =
          Math.max(0, 1 - y / (innerHeight * .8));
      }
    }

    ticking = false;
  }

  addEventListener('scroll', () => {

    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScroll);
    }

  }, { passive: true });

  onScroll();

  /* ---------- Mobile navigation ---------- */

  const links = $('#navlinks');
  const toggle = $('#menuToggle');
  const dd = $('.dropdown');

  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
    });
  }

  const dropbtn = $('.dropbtn');

  if (dropbtn && dd) {
    dropbtn.addEventListener('click', () => {
      dd.classList.toggle('open');
    });
  }

  if (links) {
    $$('#navlinks a').forEach(a => {
      a.addEventListener('click', () => {
        links.classList.remove('open');

        if (dd) dd.classList.remove('open');
      });
    });
  }

  /* ---------- Highlight current section ---------- */

  const secs = $$('main section[id]');
  const navA = $$('#navlinks > a');

  if ('IntersectionObserver' in window) {

    const spy = new IntersectionObserver(es => {

      es.forEach(e => {

        if (!e.isIntersecting) return;

        const id =
          e.target.id === 'programs' ? '' : e.target.id;

        navA.forEach(a => {
          a.classList.toggle(
            'active',
            a.getAttribute('href') === '#' + id
          );
        });

      });

    }, {
      rootMargin: '-45% 0px -50% 0px'
    });

    secs.forEach(s => spy.observe(s));
  }

  /* ---------- Scroll reveal ---------- */

  if ('IntersectionObserver' in window) {

    const io = new IntersectionObserver(es => {

      es.forEach(e => {

        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }

      });

    }, {
      threshold: .14,
      rootMargin: '0px 0px -6% 0px'
    });

    $$('.event-grid, .other-grid, .sponsor-scroll').forEach(g => {

      $$('.reveal, .sponsor-card', g).forEach((el, i) => {

        el.style.setProperty('--d', (i * .09) + 's');

      });

    });

    $$('.sponsor-card').forEach(c => {
      c.classList.add('reveal');
    });

    $$('.reveal').forEach(el => io.observe(el));
  }

  /* ---------- Event cards ---------- */

  $$('.event-card').forEach(card => {

    const btn = $('button.more', card);

    if (btn) {

      btn.addEventListener('click', () => {

        const open = card.classList.toggle('open');

        btn.setAttribute('aria-expanded', open);

      });

    }

    // Subtle 3D tilt
    if (fine && !reduced) {

      card.addEventListener('pointermove', e => {

        if (!card.classList.contains('in')) return;

        const r = card.getBoundingClientRect();

        const x = (e.clientX - r.left) / r.width - .5;
        const y = (e.clientY - r.top) / r.height - .5;

        card.style.transform =
          `perspective(800px) rotateX(${-y * 5}deg) rotateY(${x * 6}deg) translateY(-5px)`;

      });

      card.addEventListener('pointerleave', () => {
        card.style.transform = '';
      });

    }

  });

  /* ---------- Sponsors: drag to scroll ---------- */

  const sc = $('.sponsor-scroll');

  if (sc) {

    let down = false;
    let sx = 0;
    let sl = 0;
    let moved = false;

    sc.addEventListener('pointerdown', e => {

      if (e.pointerType !== 'mouse') return;

      down = true;
      moved = false;
      sx = e.clientX;
      sl = sc.scrollLeft;

    });

    addEventListener('pointermove', e => {

      if (!down) return;

      const dx = e.clientX - sx;

      if (Math.abs(dx) > 4) {
        moved = true;
        sc.classList.add('drag');
      }

      sc.scrollLeft = sl - dx;

    });

    addEventListener('pointerup', () => {

      down = false;
      sc.classList.remove('drag');

    });

  }

})();
