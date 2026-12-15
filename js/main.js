(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;

  /* ---------- Hero title: split into letters ---------- */
  const h1 = $('.hero h1');
  h1.setAttribute('aria-label', h1.textContent);
  h1.innerHTML = [...h1.textContent].map((c, i) => `<span class="ch" aria-hidden="true" style="--i:${i}">${c}</span>`).join('');

  /* ---------- Loader (real progress, plays once per session) ---------- */
  const loader = $('#loader'), fill = $('#fill'), percent = $('#percent'),
        needle = $('#needle'), statusEl = $('#loadStatus');
  const labels = [[0, 'Warming up the radio'], [25, 'Searching for the right frequency'],
                  [55, 'Picking up the festival signal'], [82, 'Almost on air'], [100, 'You are tuned in']];
  let seen = false;
  try { seen = sessionStorage.getItem('mescomIntro') === '1'; } catch (e) {}

  function startSite() {
    document.body.classList.remove('lock');
    document.body.classList.add('ready');
  }

  if (seen || reduced) {
    loader.remove(); startSite();
  } else {
    let target = 8, shown = 0, finished = false;
    const t0 = performance.now(), MIN = 4200, MAX = 9000;
    const bump = v => { target = Math.max(target, v); };
    setTimeout(() => loader.classList.add('on'), 2900);           // radio switches on

    // real assets: poster image, DOM, full window load
    const img = new Image();
    img.onload = img.onerror = () => bump(60);
    img.src = 'assets/poster.webp';
    if (document.readyState !== 'loading') bump(30); else addEventListener('DOMContentLoaded', () => bump(30));
    if (document.readyState === 'complete') bump(100); else addEventListener('load', () => bump(100));

    const draw = p => {
      fill.style.width = p + '%';
      percent.textContent = String(p).padStart(2, '0') + '%';
      needle.style.left = (8 + p * .84) + '%';
      let s = labels[0][1]; labels.forEach(x => { if (p >= x[0]) s = x[1]; });
      statusEl.textContent = s;
    };
    const finish = () => {
      if (finished) return; finished = true; draw(100);
      try { sessionStorage.setItem('mescomIntro', '1'); } catch (e) {}
      loader.classList.add('flash');
      setTimeout(() => { loader.classList.add('hide'); startSite(); }, 650);
      setTimeout(() => loader.remove(), 2000);
    };
    const tick = () => {
      if (finished) return;
      const el = performance.now() - t0;
      const cap = el > MAX ? 100 : Math.min(100, el / MIN * 100);     // never faster than the animation
      const goal = Math.min(el > MAX ? 100 : target, cap);
      shown += Math.max(.25, (goal - shown) * .07);
      shown = Math.min(shown, goal, 100);
      draw(Math.round(shown));
      if (Math.round(shown) >= 100) return finish();
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    $('#enter').addEventListener('click', finish);
    setTimeout(finish, MAX + 1500);                                    // hard fallback
  }

  /* ---------- Nav ---------- */
  const nav = $('#nav'), bar = $('#progress'), heroBg = $('.hero-bg'), heroC = $('.hero-content');
  let ticking = false;
  function onScroll() {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle('scrolled', y > 40);
    bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    if (!reduced && y < innerHeight * 1.3) {
      heroBg.style.transform = `translate3d(0,${y * .28}px,0)`;
      heroC.style.transform = `translate3d(0,${y * -.12}px,0)`;
      heroC.style.opacity = Math.max(0, 1 - y / (innerHeight * .8));
    }
    ticking = false;
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  const links = $('#navlinks'), toggle = $('#menuToggle'), dd = $('.dropdown');
  toggle.addEventListener('click', () => links.classList.toggle('open'));
  $('.dropbtn').addEventListener('click', () => dd.classList.toggle('open'));
  $$('#navlinks a').forEach(a => a.addEventListener('click', () => { links.classList.remove('open'); dd.classList.remove('open'); }));

  // highlight current section
  const secs = $$('main section[id]'), navA = $$('#navlinks > a');
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const id = e.target.id === 'programs' ? '' : e.target.id;
    navA.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach(s => spy.observe(s));

  /* ---------- Scroll reveal (staggered) ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .14, rootMargin: '0px 0px -6% 0px' });
  $$('.event-grid, .other-grid, .sponsor-scroll').forEach(g =>
    $$('.reveal, .sponsor-card', g).forEach((el, i) => el.style.setProperty('--d', (i * .09) + 's')));
  $$('.sponsor-card').forEach(c => c.classList.add('reveal'));
  $$('.reveal').forEach(el => io.observe(el));

  /* ---------- Event cards: smooth expand + subtle 3D tilt ---------- */
  $$('.event-card').forEach(card => {
    const btn = $('.more', card);
    btn.setAttribute('aria-expanded', 'false');
    btn.addEventListener('click', () => {
      const open = card.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
    if (fine && !reduced) {
      card.addEventListener('pointermove', e => {
        if (!card.classList.contains('in')) return;
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        card.style.transform = `perspective(800px) rotateX(${-y * 5}deg) rotateY(${x * 6}deg) translateY(-5px)`;
      });
      card.addEventListener('pointerleave', () => card.style.transform = '');
    }
  });

  /* ---------- Sponsors: drag to scroll ---------- */
  const sc = $('.sponsor-scroll');
  let down = false, sx = 0, sl = 0, moved = false;
  sc.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = sc.scrollLeft; });
  addEventListener('pointermove', e => {
    if (!down) return;
    const dx = e.clientX - sx; if (Math.abs(dx) > 4) { moved = true; sc.classList.add('drag'); }
    sc.scrollLeft = sl - dx;
  });
  addEventListener('pointerup', () => { down = false; sc.classList.remove('drag'); });

  /* ---------- Contact form ---------- */
  const toast = $('#toast');
  $('#contactForm').addEventListener('submit', e => {
    e.preventDefault();
    toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 3500);
    e.target.reset();
  });
})();
