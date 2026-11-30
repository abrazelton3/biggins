/* ──────────────────────────────────────────────────────────
   zine-reader.js — flip-through booklet (spread model).
   • Closed on the cover (single centered page, no empty side).
   • Opens to facing-page spreads with a 3D page-turn.
   • Closes onto the back cover (single centered page).
   Resting states are flat images (reliable + screenshot-safe);
   the turn is a transient 3D flip.

   mountZine({ mount, pages:[src,...], ratio })   ratio = w/h
   ────────────────────────────────────────────────────────── */
function mountZine(cfg) {
  const root = typeof cfg.mount === 'string' ? document.querySelector(cfg.mount) : cfg.mount;
  if (!root) return;
  const pages = cfg.pages.slice();
  if (pages.length % 2 !== 0) pages.push(null);
  const ratio = cfg.ratio || 0.75;
  const total = pages.length;
  const N = total / 2;                 // spread transitions; s in 0..N

  root.classList.add('zbook-root');
  root.innerHTML = `
    <div class="zbook-stage">
      <button class="zbook-nav prev" aria-label="Previous page">‹</button>
      <div class="zbook">
        <div class="zhalf left"><img alt=""></div>
        <div class="zhalf right"><img alt=""></div>
      </div>
      <button class="zbook-nav next" aria-label="Next page">›</button>
    </div>
    <div class="zbook-bar">
      <button class="zbook-btn zb-first">⤒ Cover</button>
      <span class="zbook-count" aria-live="polite"></span>
      <button class="zbook-btn zb-last">Back ⤓</button>
    </div>`;

  const book = root.querySelector('.zbook');
  book.style.setProperty('--ratio', ratio);
  const elL = root.querySelector('.zhalf.left');
  const elR = root.querySelector('.zhalf.right');
  const imgL = elL.querySelector('img');
  const imgR = elR.querySelector('img');
  const label = root.querySelector('.zbook-count');
  const btnPrev = root.querySelector('.zbook-nav.prev');
  const btnNext = root.querySelector('.zbook-nav.next');

  let s = 0;
  let busy = false;

  function setHalf(half, img, src) {
    if (src) { img.src = src; half.classList.remove('blank'); }
    else { img.removeAttribute('src'); half.classList.add('blank'); }
  }
  function paint() {
    setHalf(elL, imgL, s >= 1 ? pages[2 * s - 1] : null);
    setHalf(elR, imgR, s <= N - 1 ? pages[2 * s] : null);
    if (s === 0) label.textContent = `Cover · 1 of ${total}`;
    else if (s === N) label.textContent = `Back · ${total} of ${total}`;
    else label.textContent = `Pages ${2 * s} – ${2 * s + 1} of ${total}`;
    btnPrev.disabled = s === 0;
    btnNext.disabled = s === N;
    root.classList.toggle('at-start', s === 0);
    root.classList.toggle('at-end', s === N);
  }

  function flip(dir) {
    if (busy) return;
    const ns = s + dir;
    if (ns < 0 || ns > N) return;
    busy = true;
    root.classList.add('flipping');   // force open (two-page) layout during the turn

    const leaf = document.createElement('div');
    leaf.className = 'zflip';
    let frontSrc, backSrc;
    if (dir > 0) { frontSrc = pages[2 * s];     backSrc = pages[2 * s + 1]; }
    else         { frontSrc = pages[2 * ns];    backSrc = pages[2 * ns + 1]; }
    leaf.innerHTML =
      `<div class="zface ffront">${frontSrc ? `<img src="${frontSrc}" alt="">` : ''}</div>` +
      `<div class="zface fback">${backSrc ? `<img src="${backSrc}" alt="">` : ''}</div>`;
    book.appendChild(leaf);
    leaf.style.transform = dir > 0 ? 'rotateY(0deg)' : 'rotateY(-180deg)';
    if (dir > 0) elR.classList.add('hidden'); else elL.classList.add('hidden');

    requestAnimationFrame(() => requestAnimationFrame(() => {
      leaf.style.transform = dir > 0 ? 'rotateY(-180deg)' : 'rotateY(0deg)';
    }));

    let done = false;
    const finish = () => {
      if (done) return; done = true;
      s = ns;
      root.classList.remove('flipping');
      paint();
      leaf.remove();
      elR.classList.remove('hidden');
      elL.classList.remove('hidden');
      busy = false;
    };
    leaf.addEventListener('transitionend', finish);
    setTimeout(finish, 1100);
  }

  btnNext.addEventListener('click', () => flip(1));
  btnPrev.addEventListener('click', () => flip(-1));
  elR.addEventListener('click', () => flip(1));
  elL.addEventListener('click', () => flip(-1));
  root.querySelector('.zb-first').addEventListener('click', () => { if (!busy) { s = 0; paint(); } });
  root.querySelector('.zb-last').addEventListener('click', () => { if (!busy) { s = N; paint(); } });

  root.tabIndex = 0;
  root.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { flip(1); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { flip(-1); e.preventDefault(); }
  });

  paint();
}
