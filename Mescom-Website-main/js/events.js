(() => {
  const WA = '91XXXXXXXXXX'; // put your WhatsApp number here: country code + number, no + or spaces
  document.querySelectorAll('[data-wa]').forEach(a => {
    a.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(a.dataset.wa);
  });
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wipe = (el, out) => {
    const w = document.createElement('div');
    w.className = 'wipe' + (out ? ' out' : '');
    w.style.cssText = `--a:${el.style.getPropertyValue('--a')};--b:${el.style.getPropertyValue('--b')}`;
    w.innerHTML = `<i>${el.dataset.glyph}</i><div>${el.dataset.title}</div>`;
    document.body.append(w);
    return w;
  };
  document.querySelectorAll('a.go').forEach(a => a.addEventListener('click', e => {
    if (still || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    wipe(a);
    setTimeout(() => location.href = a.href, 750);
  }));
  addEventListener('pageshow', e => { if (e.persisted) document.querySelectorAll('.wipe').forEach(w => w.remove()); });

  const b = document.body;
  if (!b.classList.contains('ev') || still) return;
  const w = wipe(b, true);
  setTimeout(() => w.remove(), 1300);
  const fx = document.querySelector('.fx');
  const eq = b.classList.contains('fx-eq'), beams = b.classList.contains('fx-beams');
  const n = eq ? 25 : beams ? 5 : 26;
  for (let i = 0; i < n; i++) {
    const s = document.createElement('span');
    if (!eq && !beams) s.textContent = b.classList.contains('fx-data') ? (i % 2 ? '1' : '0') : b.dataset.glyph;
    s.style.left = eq || beams ? i * 100 / n + '%' : Math.random() * 100 + '%';
    s.style.setProperty('--y', Math.random() * 100 + '%');
    if (/fx-(gears|pop|speed)/.test(b.className)) s.style.top = Math.random() * 100 + '%';
    s.style.fontSize = 14 + Math.random() * 34 + 'px';
    if (eq) s.style.height = 15 + Math.random() * 30 + '%';
    s.style.animationDuration = (eq ? .5 + Math.random() : b.classList.contains('fx-speed') ? 1 + Math.random() * 2 : 6 + Math.random() * 9) + 's';
    s.style.animationDelay = -Math.random() * 9 + 's';
    fx.append(s);
  }
})();
