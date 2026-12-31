{
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)], rtl = document.dir === 'rtl', still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const has = (on, k) => on.split(',').some(p => p.endsWith('+') ? k >= +p.slice(0, -1) : p.includes('-') ? k >= +p.split('-')[0] && k <= +p.split('-')[1] : k === +p);
  function play(film) {
    const fx = film.querySelector('.fx'), world = film.querySelector('.world'), steps = $$('.scn>li', film), parts = $$('[data-on]', fx), moves = $$('[data-mv]', fx).map(e => [e, JSON.parse(e.dataset.mv)]);
    let k = -1;
    const cam = cut => {      // the camera: put the box of this scene in the free part of the screen
      const li = steps[k], W = fx.clientWidth, H = fx.clientHeight, small = innerWidth <= 860, b = (small && li.dataset.phone || li.dataset.cam).split(',').map(Number), q = li.querySelector('.say').getBoundingClientRect(), text = (rtl ? W - q.left : q.right) + 24;
      const a = small ? [12, H * .03, W - 24, Math.max(H * .3, H - li.querySelector('.say').offsetHeight - H * .12)] : [rtl ? W * .03 : text, H * .06, W * .97 - text, H * .88];
      const s = Math.min(a[2] / b[2], a[3] / b[3]);
      world.classList.toggle('cut', !!cut);
      world.style.transform = `translate(${a[0] + (a[2] - b[2] * s) / 2 - b[0] * s}px,${a[1] + (a[3] - b[3] * s) / 2 - b[1] * s}px) scale(${s})`;
    };
    const go = n => {
      if (n === k) return; const first = k < 0; k = n;
      steps.forEach((l, i) => l.classList.toggle('now', i === n)); parts.forEach(e => e.classList.toggle('on', has(e.dataset.on, n)));
      moves.forEach(([e, m]) => { const q = Object.keys(m).map(Number).filter(i => i <= n).pop(); e.style.transform = q == null ? '' : m[q] });
      fx.style.setProperty('--p', n / (steps.length - 1)); cam(first || still);
    };
    const look = () => { const y = innerHeight * .62; let n = 0; steps.forEach((l, i) => { if (l.getBoundingClientRect().top < y) n = i }); go(n) };
    let wait; addEventListener('scroll', () => { if (!wait) wait = requestAnimationFrame(() => { wait = 0; const r = film.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) look() }) }, { passive: true });
    addEventListener('resize', () => cam(true)); look();
    document.fonts && document.fonts.ready.then(() => cam(true));
    $$('.guess', film).forEach(g => $$('button', g).forEach(b => b.addEventListener('click', () => { $$('button', g).forEach(x => x.setAttribute('aria-pressed', x === b)); const r = g.querySelector('.res'); r.textContent = +b.dataset.ok ? r.dataset.yes : r.dataset.no })));
  }
  const ready = root => {
    $$('.film', root).filter(f => f.querySelector('.fx')).forEach(play);
    $$('[data-copy]', root).forEach(b => { const s = b.textContent; b.addEventListener('click', async () => { try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = b.dataset.done } catch { b.textContent = b.dataset.copy } setTimeout(() => b.textContent = s, 4000) }) });
  };
  ready(document);

  // ---- the page with all the stories: the first is in the page, the next ones are fetched from their own pages while the visitor scrolls,
  //      and the address follows the story on the screen. Search engines read each story once, on its own page.
  const feed = document.querySelector('[data-feed]');
  if (feed) {
    const home = location.pathname.split('/').pop() || 'stories.html', title = document.title, seen = {};
    const load = async box => {
      if (box.dataset.state) return; box.dataset.state = 'busy';
      try {
        const r = await fetch(box.dataset.story); if (!r.ok) throw 0;
        const d = new DOMParser().parseFromString(await r.text(), 'text/html'), film = d.querySelector('.film'), tom = d.querySelector('.tom');
        film.querySelectorAll('h1').forEach(h => { const n = document.createElement('h2'); n.innerHTML = h.innerHTML; h.replaceWith(n) });
        box.dataset.title = d.title; box.replaceChildren(film, tom); box.dataset.state = 'here'; ready(box);
      } catch { box.dataset.state = '' }      // the link in the box still opens the story
    };
    let moved, wait;
    const look = () => {
      wait = 0; let now = null;
      for (const b of $$('[data-story]', feed)) { const r = b.getBoundingClientRect(); if (moved && r.top < innerHeight * 2.5 && r.bottom > -innerHeight) load(b); if (r.top < innerHeight * .3 && r.bottom > innerHeight * .3) now = b }
      const to = now ? now.dataset.story : home;
      if (location.pathname.split('/').pop() !== to) { try { history.replaceState(null, '', to) } catch { } document.title = now ? now.dataset.title : title; if (now && !seen[to]) { seen[to] = 1; window.AIES && AIES.seen && AIES.seen(to.replace('.html', '')) } }
    };
    if (window.AIES && AIES.robot === false) setTimeout(() => { moved = true; look() }, 300);
    addEventListener('scroll', () => { moved = true; if (!wait) wait = requestAnimationFrame(look) }, { passive: true });
  }
}
