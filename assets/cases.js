{
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)], $ = (s, r) => (r || document).querySelector(s), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const seenOnce = (el, f, part = .35) => { const o = new IntersectionObserver(e => { if (e.some(x => x.isIntersecting)) { o.disconnect(); f() } }, { threshold: part }); o.observe(el) };

  // ---- the film: plays by itself without sound while it is on the screen, stops when it is not
  function film(box) {
    const v = $('video', box), play = $('[data-do=play]', box), slow = $('[data-do=slow]', box); let stopped = still;
    const go = () => { if (!v.src) v.src = v.dataset.src; const p = v.play(); if (p) p.catch(() => { }) };
    v.loop = true; const show = () => play.textContent = v.paused ? 'Play' : 'Pause'; v.addEventListener('play', show); v.addEventListener('pause', show); show();
    const flip = () => { if (v.paused) { stopped = false; go() } else { stopped = true; v.pause() } }; play.addEventListener('click', flip); v.addEventListener('click', flip);
    const jump = s => { stopped = false; if (!v.src) v.src = v.dataset.src; const set = () => { v.currentTime = s; go() }; v.readyState ? set() : v.addEventListener('loadedmetadata', set, { once: true }); v.load && !v.readyState && v.load() };
    $('[data-do=again]', box).addEventListener('click', () => jump(0)); $$('[data-at]', box).forEach(b => b.addEventListener('click', () => jump(+b.dataset.at)));
    slow.addEventListener('click', () => { const on = slow.getAttribute('aria-pressed') !== 'true'; slow.setAttribute('aria-pressed', on); v.defaultPlaybackRate = v.playbackRate = on ? .35 : 1; if (v.paused) { stopped = false; go() } });
    new IntersectionObserver(e => { const on = e[e.length - 1].isIntersecting; if (on && !stopped) go(); if (!on && !v.paused) v.pause() }, { threshold: .3 }).observe(v);
  }

  // ---- drawing helpers for the load tests and the diagrams
  const ln = (x1, y1, x2, y2, w, c, x = '') => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="${w}" fill="none" ${x}/>`, tx = (x, y, s, z, c, a = 'middle') => `<text x="${x}" y="${y}" font-size="${z}" fill="${c}" text-anchor="${a}">${s}</text>`, rc = (x, y, w, h, c, s = '', k = 3) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"${s ? ` stroke="${s}" stroke-width="${k}"` : ''}/>`;
  const ar = (x, y1, y2, w, c) => { const d = y2 > y1 ? 1 : -1, k = w * 2.2; return Math.abs(y2 - y1) < k ? '' : ln(x, y1, x, y2 - d * k, w, c) + `<path d="M${x} ${y2}l${-k * .75} ${-d * k}h${k * 1.5}z" fill="${c}"/>` };
  const S = '#9DB8D2', W = '#E3EDF7', B = '#6FB0EA', R = '#EF5350', G = '#43B98B', M = '#1D4468';

  const LAB = {
    // the hanger of a walkway: one rod through, or two rods. 151 kN a floor = 100%; the beam opens at 91 kN on one nut
    hanger(el) {
      el.innerHTML = `<div class="lab"><svg viewBox="0 0 900 640" role="img" aria-label="Two beams hanging on steel rods, with the force on the upper nut"></svg><div><div class="lab-sw" role="group" aria-label="Detail"><button type="button" data-two="0">One rod<br>as drawn</button><button type="button" data-two="1">Two rods<br>as built</button></div>
<label>Load on each floor<output></output><input type="range" min="0" max="100" value="0" aria-label="Load on each floor, percent of what the code asked for"></label><div class="lab-t"><span style="left:31%">that evening</span><span style="left:93%">code</span></div><p class="lab-r" role="status"></p><p class="lab-n">As drawn it holds up to 60%. As built, 30%.</p></div></div>`;
      const svg = $('svg', el), inp = $('input', el), out = $('output', el), res = $('.lab-r', el), btn = $$('[data-two]', el); let two = 1, load = 0, drop = 0, gap = 1, raf, demo = 0;
      const draw = () => {
        const P = load / 100 * 151, N = two ? 2 * P : P, u = N / 91, bad = u > 1, c = bad ? R : u > .8 ? '#FF8A8C' : G, d = drop * 330, y1 = 190 + d, y2 = Math.min(430 + d, 520), k = 5 + N / 11, g = gap * 62, x = 250;
        const nut = (a, y, col, up) => rc(a - 32, up ? y - 9 : y, 64, 9, col) + rc(a - 22, up ? y - 31 : y + 9, 44, 22, col), beam = (y, r) => `<g transform="rotate(${r} 250 ${y})">` + rc(80, y, 340, 62, M, S, 4) + ln(80, y + 10, 420, y + 10, 3, S) + ln(80, y + 52, 420, y + 52, 3, S) + '</g>';
        let h = rc(30, 0, 440, 22, '#4F7090') + rc(30, 604, 440, 10, '#4F7090');
        h += beam(Math.min(y1, 452), drop * -5) + beam(y2, drop * 4);
        const low = Math.max(0, y2 - y1); h += rc(x - 9, 22, 18, 244, W) + (two ? '' : drop ? '' : rc(x - 9, 250, 18, 264, W)) + (two ? rc(x - g - 9, Math.min(y1, 452) - 34, 18, low + 120, W) + nut(x - g, Math.min(y1, 452), S, true) : '');
        h += nut(two ? x - g : x, y2 + 62, S) + nut(x, 252, c);
        h += ar(470, 252, 252 - 20 - N * .75, 10 + N / 18, c) + tx(470, 300, two ? '2P' : 'P', 46, c);
        if (drop < .05) h += ar(56, y1 + 62, y1 + 62 + 14 + P * .8, 8 + P / 18, B) + ar(56, y2 + 10, Math.min(y2 + 24 + P * .8, 600), 8 + P / 18, B) + (P > 14 ? tx(92, Math.min(y1, 440) + 104, 'P', 36, B) + tx(92, y2 + 52, 'P', 36, B) : '');
        // the beam from its end: the nut bends the two thin flanges
        const X = 720, Y = 200, f = Math.min(1, u) ** 3 * .28 + drop * 1.1, yy = Math.min(d * .5, 78), fl = (s, up, a) => { const bx = X + s * 78, by = Y + yy + (up ? 0 : 230), n = 74, px = bx - s * n * Math.cos(a), py = by - n * Math.sin(a); return `<path d="M${bx} ${by}Q${bx - s * n * .5} ${by - n * .12 * Math.sin(a)} ${px} ${py}" stroke="${!up && u > .5 ? c : S}" stroke-width="16" fill="none"/>` };
        h += rc(560, 0, 2, 640, '#2C4A68') + tx(730, 52, 'Beam, seen from its end', 28, W) + ln(X - 78, Y + yy - 8, X - 78, Y + yy + 238, 16, S) + ln(X + 78, Y + yy - 8, X + 78, Y + yy + 238, 16, S) + fl(-1, 1, drop * .9) + fl(1, 1, drop * .9) + fl(-1, 0, f) + fl(1, 0, f) + rc(X - 10, 80, 20, 400, W) + rc(X - 46, 440, 92, 12, c) + rc(X - 30, 452, 60, 32, c);
        h += rc(600, 560, 260, 26, '#12314F') + rc(600, 560, Math.min(1, u) * 260, 26, c) + tx(730, 542, 'Nut: ' + Math.round(u * 100) + '% of its limit', 28, W);
        if (bad && drop > .6) h += `<g transform="rotate(-6 250 110)">${rc(130, 74, 240, 70, '#071726', R, 6)}${tx(250, 124, 'FAILED', 48, R)}</g>`;
        svg.innerHTML = h; out.textContent = Math.round(load) + '%'; inp.value = load; btn.forEach(b => b.setAttribute('aria-pressed', +b.dataset.two === two)); res.className = 'lab-r' + (bad ? ' bad' : '');
        const T = (bad ? 'The nut pulls through.' : load < 1 ? 'Add load.' : 'It holds.') + `|Nut: ${Math.round(N)} kN. It breaks at 91 kN.`; if (res.dataset.t !== T) { res.dataset.t = T; const [a, b] = T.split('|'), s = document.createElement('small'); s.textContent = b; res.replaceChildren(a, s) }
        const want = bad ? 1 : 0; if (drop !== want || gap !== two) { drop = still ? want : want ? Math.min(1, drop + .035) : Math.max(0, drop - .08); gap = still ? two : gap + Math.sign(two - gap) * Math.min(.08, Math.abs(two - gap)); cancelAnimationFrame(raf); raf = requestAnimationFrame(draw) }
      };
      const mine = () => demo = -1; inp.addEventListener('input', () => { mine(); load = +inp.value; draw() }); btn.forEach(b => b.addEventListener('click', () => { mine(); two = +b.dataset.two; draw() }));
      draw();
      // shows itself once: as built fails at that evening's load, as drawn holds the same load. Any touch stops it
      seenOnce(el, () => { if (still) return; const run = (to, ms, then) => { const a = load, t0 = performance.now(), f = t => { if (demo < 0) return; const k = Math.min(1, (t - t0) / ms); load = a + (to - a) * k; draw(); k < 1 ? requestAnimationFrame(f) : then && setTimeout(() => demo < 0 || then(), 2200) }; requestAnimationFrame(f) };
        if (demo === 0) run(31, 3000, () => { load = 0; two = 0; draw(); setTimeout(() => demo < 0 || run(31, 2600), 900) }) }, .5);
    }
  };

  const DIA = {
    hanger(el) {
      const K = '#0F2A44', L = '#526376', r = '#C62828', b = '#2E6DA8';
      const beam = two => { const c = two ? r : b, x0 = 90, e = 60, a = 330, y = 96, V = two ? [80, 40] : [40, 40], m = two ? [44, 113] : [22, 90];
        return `<svg viewBox="0 0 420 520" role="img" aria-label="Shear and moment diagram, ${two ? 'two rods' : 'one rod'}">` + rc(60, y, 350, 30, '#DCE6EF', K, 3) + ar(x0, y - 4, y - (two ? 84 : 52), two ? 13 : 8, c) + tx(x0 + 22, y - (two ? 46 : 26), two ? '2P' : 'P', two ? 42 : 32, c, 'start') + (two ? ar(x0 + e, y + 32, y + 78, 8, L) + tx(x0 + e + 18, y + 74, 'P', 28, L, 'start') : '') + ar(a, y - 60, y - 4, 8, L) + tx(a + 18, y - 26, 'P', 28, L, 'start')
          + tx(410, 226, 'Shear', 28, K, 'end') + `<path class="fa" d="M${x0} 320V${320 - V[0]}H${x0 + e}V${320 - V[1]}H${a}V320Z" fill="${c}" fill-opacity=".18"/>` + ln(60, 320, 410, 320, 3, K) + `<path class="dr" pathLength="1" d="M${x0} 320V${320 - V[0]}H${x0 + e}V${320 - V[1]}H${a}V320" stroke="${c}" stroke-width="6" fill="none"/>` + `<g class="fa">${tx(x0 + 30, 320 - V[0] - 12, two ? '2P' : 'P', 30, c)}</g>`
          + tx(410, 372, 'Moment', 28, K, 'end') + `<path class="fa" d="M${x0} 396L${x0 + e} ${396 + m[0]}L${a} ${396 + m[1]}H410V396Z" fill="${c}" fill-opacity=".18"/>` + ln(60, 396, 410, 396, 3, K) + `<path class="dr" pathLength="1" d="M${x0} 396L${x0 + e} ${396 + m[0]}L${a} ${396 + m[1]}H410" stroke="${c}" stroke-width="6" fill="none"/></svg>` };
      const X = 210, half = s => ln(X + s * 92, 60, X + s * 92, 268, 18, '#7E97AE') + ln(X + s * 100, 60, X + s * 5, 60, 18, '#7E97AE') + `<path d="M${X + s * 92} 260Q${X + s * 50} 258 ${X + s * 14} 226" stroke="${r}" stroke-width="18" fill="none"/>` + `<path class="fa" d="M${X + s * 92} 400V${400 + 76}L${X + s * 14} 400Z" fill="${r}" fill-opacity=".22"/><path class="dr" pathLength="1" d="M${X + s * 14} 400L${X + s * 92} 476V400" stroke="${r}" stroke-width="6" fill="none"/>`;
      const flange = `<svg viewBox="0 0 420 520" role="img" aria-label="The nut bends the two thin flanges of the beam">` + rc(X - 11, 0, 22, 268, '#B9C6D2', K, 2) + half(-1) + half(1) + rc(X - 54, 268, 108, 13, r) + rc(X - 34, 281, 68, 32, r) + ar(X - 120, 330, 226, 11, r) + tx(X - 146, 300, 'P', 38, r, 'end') + ar(X + 120, 330, 226, 11, r) + tx(X + 146, 300, 'P', 38, r, 'start') + tx(60, 372, 'Moment in the flange', 28, K, 'start') + ln(60, 400, 360, 400, 3, K) + '</svg>';
      el.innerHTML = `<figure>${beam(0)}<figcaption>As drawn<span>The nut holds one floor: P</span></figcaption></figure><figure>${beam(1)}<figcaption>As built<span>The nut holds both floors: 2P</span></figcaption></figure><figure>${flange}<figcaption>What broke<span>The nut pushes on two thin flanges. Each one bends open.</span></figcaption></figure>`;
      $$('figure', el).forEach(f => seenOnce(f, () => f.classList.add('in')));
    }
  };

  const ready = root => {
    $$('[data-film]', root).forEach(film); $$('[data-lab]', root).forEach(e => LAB[e.dataset.lab](e)); $$('[data-dia]', root).forEach(e => DIA[e.dataset.dia](e));
    $$('[data-copy]', root).forEach(b => { const s = b.textContent; b.addEventListener('click', async () => { try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = b.dataset.done } catch { b.textContent = b.dataset.copy } setTimeout(() => b.textContent = s, 4000) }) });
  };
  ready(document);

  // ---- the page with all the cases: each is fetched from its own page while the visitor scrolls, and the address follows it.
  //      Search engines read each case once, on its own page.
  const feed = $('[data-feed]');
  if (feed) {
    const home = location.pathname.split('/').pop() || 'case-files.html', title = document.title, seen = {};
    const load = async box => {
      if (box.dataset.state) return; box.dataset.state = 'busy';
      try {
        const r = await fetch(box.dataset.story); if (!r.ok) throw 0;
        const d = new DOMParser().parseFromString(await r.text(), 'text/html'), a = d.querySelector('.cf');
        a.querySelectorAll('h1').forEach(h => { const n = document.createElement('h2'); n.textContent = h.textContent; h.replaceWith(n) });
        box.dataset.title = d.title; box.replaceChildren(a); box.dataset.state = 'here'; ready(box);
      } catch { box.dataset.state = '' }      // the link in the box still opens the case
    };
    let moved, wait;
    const look = () => {
      wait = 0; let now = null;
      for (const b of $$('[data-story]', feed)) { const r = b.getBoundingClientRect(); if (moved && r.top < innerHeight * 2.5 && r.bottom > -innerHeight) load(b); if (r.top < innerHeight * .3 && r.bottom > innerHeight * .3 && scrollY > 40) now = b }
      const to = now ? now.dataset.story : home;
      if (location.pathname.split('/').pop() !== to) { try { history.replaceState(null, '', to) } catch { } document.title = now ? now.dataset.title : title; if (now && !seen[to]) { seen[to] = 1; window.AIES && AIES.seen && AIES.seen(to.replace('.html', '')) } }
    };
    if (window.AIES && AIES.robot === false) setTimeout(() => { moved = true; look() }, 200);
    addEventListener('scroll', () => { moved = true; if (!wait) wait = requestAnimationFrame(look) }, { passive: true });
  }
}
