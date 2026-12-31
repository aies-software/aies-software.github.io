{
  const C = window.AIES || {}, $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const store = { get(k) { try { return localStorage.getItem('aies.' + k) } catch { return null } }, set(k, v) { try { localStorage.setItem('aies.' + k, v) } catch { } } };
  const T = {
    en: { month: '1 month', m3: '3 months', year: '1 year', one: 'One program', all: 'All three programs', oneP: 'AutoDraft, ConnectFlow or Connection Drawings', allP: 'AutoDraft, ConnectFlow and Connection Drawings', full: 'Everything the program can do', upd: 'All updates during the subscription', pc: 'One computer',
      payEG: 'Pay by InstaPay.', payINT: 'Pay by bank transfer in US dollars.', payMore: 'The payment details are in the program, in Plans.',
      playIt: 'Play the lesson', noVid: 'This lesson could not be loaded.', codec: 'This browser cannot play the video. Try Chrome, Edge or Safari.', gone: 'The connection to the website was cut. Check the internet and try again.', deal: (n, d) => `Launch offer: ${n}% off every plan until ${d}. A renewal after that is at the normal price.`, normal: 'Normal price', noPrice: 'The prices could not be loaded', again: 'Try again', net: 'There is no internet connection.', server: 'The AIES server did not answer. Try again in a minute, or write to us on WhatsApp.', setup: 'This page is not connected to the AIES server yet.',
      started: 'Your download has started', s1: 'Open AIES-Setup.exe when it finishes.', s2: 'If Windows shows an "unknown publisher" warning, press More info, then Run anyway. It appears because the installer has no paid digital signature.', s3: 'Choose the programs you want, then open one and start.', not: 'Nothing happened?', here: 'Download again', close: 'Close',
      soon: 'The installer is not here yet', soonP: 'We are putting the new version in place. Write to us and we will send it to you as soon as it is ready.', wa: 'Write to us on WhatsApp', phH: 'These programs run on Windows', phP: 'Send this page to your computer, then press Download there.', phSend: 'Send the link', phWa: 'Send by WhatsApp', phMail: 'Send by e-mail', phCopy: 'Copy the link', phDone: 'The link is copied', phLearn: 'Watch the tutorials here', phAny: 'Download on this device anyway', phT: 'AIES programs for steel engineers, for my Windows computer:',
      sent: m => `We sent the code to ${m}. It works for 15 minutes. Look in the spam folder too.`, wait: 'Please wait…', code: p => `Your code for ${p}`, use: (p, n) => `Type it in the trial window of ${p}, on the computer with that Machine ID. ${n === 1 ? 'One day is' : n + ' days are'} left in the trial.`, copied: 'Copied', copy: 'Copy',
      e: { product: 'Choose the program first.', email: 'Check the e-mail address.', phone: 'Write the phone number with the country code, for example +1 or 00.', wait: 'A code was sent a moment ago. Wait one minute, then ask again.', many: 'Too many codes were asked for. Try again in an hour, or write to us on WhatsApp.', quota: 'We have reached the number of e-mails we can send today. Try again tomorrow, or write to us on WhatsApp and we will give you the code.', mid: 'The Machine ID has 16 letters and numbers. Copy it from the program.', otp: 'That is not the code in the e-mail. Check the 6 digits.', expired: 'The code from the e-mail has expired. Ask for a new one.', denied: 'The free trial is not available for this computer. Write to us on WhatsApp.', used: 'This phone or e-mail already had a trial of this program on another computer.', ended: 'The free trial of this program on this computer has ended.' } },
    ar: { month: 'شهر', m3: '3 شهور', year: 'سنة', one: 'برنامج واحد', all: 'البرامج الثلاثة', oneP: 'AutoDraft أو ConnectFlow أو Connection Drawings', allP: 'AutoDraft و ConnectFlow و Connection Drawings', full: 'كل إمكانيات البرنامج', upd: 'كل التحديثات خلال مدة الاشتراك', pc: 'جهاز واحد',
      payEG: 'الدفع عن طريق InstaPay.', payINT: 'الدفع بتحويل بنكي بالدولار الأمريكي.', payMore: 'بيانات الدفع موجودة داخل البرنامج في Plans.',
      playIt: 'شغّل الدرس', noVid: 'لم نتمكن من تحميل هذا الدرس.', codec: 'هذا المتصفح لا يستطيع تشغيل الفيديو. جرّب Chrome أو Edge أو Safari.', gone: 'انقطع الاتصال بالموقع. راجع الإنترنت وحاول مرة أخرى.', deal: (n, d) => `عرض الإطلاق: خصم ${n}% على كل الاشتراكات حتى ${d}. التجديد بعد ذلك بالسعر العادي.`, normal: 'السعر العادي', noPrice: 'لم نتمكن من تحميل الأسعار', again: 'حاول مرة أخرى', net: 'لا يوجد اتصال بالإنترنت.', server: 'خادم AIES لم يرد. حاول بعد دقيقة أو راسلنا على واتساب.', setup: 'هذه الصفحة غير متصلة بخادم AIES بعد.',
      started: 'بدأ التحميل', s1: 'افتح ملف AIES-Setup.exe بعد انتهاء التحميل.', s2: 'إذا ظهر تحذير "ناشر غير معروف" من ويندوز اضغط More info ثم Run anyway. يظهر لأن ملف التثبيت بدون توقيع رقمي مدفوع.', s3: 'اختر البرامج التي تريدها، ثم افتح أي برنامج وابدأ.', not: 'لم يحدث شيء؟', here: 'حمّل مرة أخرى', close: 'إغلاق',
      soon: 'ملف التثبيت غير متاح الآن', soonP: 'نجهّز النسخة الجديدة. راسلنا وسنرسلها لك فور جاهزيتها.', wa: 'راسلنا على واتساب', phH: 'البرامج تعمل على ويندوز', phP: 'أرسل هذه الصفحة إلى الكمبيوتر، ثم اضغط تحميل من هناك.', phSend: 'أرسل الرابط', phWa: 'أرسله على واتساب', phMail: 'أرسله بالبريد الإلكتروني', phCopy: 'انسخ الرابط', phDone: 'تم نسخ الرابط', phLearn: 'شاهد الدروس من هنا', phAny: 'حمّل على هذا الجهاز على أي حال', phT: 'برامج AIES لمهندسي الستيل، للكمبيوتر بنظام ويندوز:',
      sent: m => `أرسلنا الكود إلى \u2068${m}\u2069. الكود صالح لمدة 15 دقيقة. راجع أيضًا الرسائل غير المرغوبة.`, wait: 'لحظة من فضلك…', code: p => `كود ${p}`, use: (p, n) => `اكتبه في شباك التجربة في ${p} على الجهاز صاحب هذا الرقم. المتبقي من التجربة: ${n} يوم.`, copied: 'تم النسخ', copy: 'نسخ',
      e: { product: 'اختر البرنامج أولًا.', email: 'راجع البريد الإلكتروني.', phone: 'اكتب رقم الهاتف بكود الدولة.', wait: 'أُرسل كود منذ لحظات. انتظر دقيقة ثم اطلب مرة أخرى.', many: 'طُلبت أكواد كثيرة. حاول بعد ساعة أو راسلنا على واتساب.', quota: 'وصلنا إلى الحد اليومي لعدد الرسائل. حاول غدًا، أو راسلنا على واتساب وسنعطيك الكود.', mid: 'رقم الجهاز مكون من 16 حرفًا ورقمًا. انسخه من البرنامج.', otp: 'هذا ليس الكود الموجود في الرسالة. راجع الأرقام الستة.', expired: 'انتهت صلاحية الكود. اطلب كودًا جديدًا.', denied: 'التجربة المجانية غير متاحة لهذا الجهاز. راسلنا على واتساب.', used: 'استُخدم هذا الرقم أو البريد في تجربة هذا البرنامج على جهاز آخر.', ended: 'انتهت التجربة المجانية لهذا البرنامج على هذا الجهاز.' } }
  };
  const NAMES = { LY: 'AIES AutoDraft', CF: 'AIES ConnectFlow', CD: 'Connection Drawings' };
  const lang = el => (el.closest && el.closest('[lang]') || document.documentElement).lang === 'ar' ? 'ar' : 'en';
  const el = (tag, text, cls) => { const e = document.createElement(tag); if (text != null) e.textContent = text; if (cls) e.className = cls; return e };

  // ---- the AIES server. Every failure carries its real cause.
  async function call(event, data) {
    if (C.mock) return C.mock(event, data || {});
    if (!C.api) throw 'setup';
    let r; const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 40000);
    try { r = await fetch(C.api, { method: 'POST', body: new URLSearchParams({ event, client: 'site', ...data }), signal: stop.signal }) } catch { throw navigator.onLine === false ? 'net' : 'server' } finally { clearTimeout(timer) }
    if (!r.ok) throw 'server';
    try { return await r.json() } catch { throw 'server' }
  }

  // ---- the visitor's country, then only that region's prices are ever asked for
  const ask = async (u, pick) => { const s = new AbortController(), t = setTimeout(() => s.abort(), 3500); try { const r = await fetch(u, { signal: s.signal }); if (!r.ok) throw 0; const c = String(pick(await r.text())).trim().toUpperCase(); if (!/^[A-Z]{2}$/.test(c)) throw 0; return c } finally { clearTimeout(t) } };
  let where;
  const country = () => where || (where = (async () => {
    if (C.region) return C.region();
    try { const c = sessionStorage.getItem('aies.cc'); if (c) return c } catch { }
    let c;
    try { c = await Promise.any([ask('https://api.country.is/', s => JSON.parse(s).country), ask('https://get.geojs.io/v1/ip/country', s => s), ask('https://ipapi.co/country/', s => s)]) }
    catch { let z = ''; try { z = Intl.DateTimeFormat().resolvedOptions().timeZone } catch { } return z === 'Africa/Cairo' || z === 'Egypt' ? 'EG' : 'XX' }
    try { sessionStorage.setItem('aies.cc', c) } catch { }
    return c
  })());
  let info;
  const site = () => info || (info = (async () => { const c = await country(); const d = await call('site_info', { region: c === 'EG' ? 'EG' : 'INT' }); if (!d || !d.ok) throw 'server'; return d })().catch(e => { info = null; throw e }));

  // ---- WhatsApp
  const wa = () => 'https://wa.me/' + String(C.wa || '').replace(/\D/g, '');
  $$('[data-wa]').forEach(a => { a.href = wa(); a.target = '_blank'; a.rel = 'noopener' });

  // ---- Download: the link is the file itself, so the press starts it at once; the count goes on its own
  const D = C.download || {};
  const visitor = () => { let v = store.get('v'); if (!v) { v = [...crypto.getRandomValues(new Uint8Array(8))].map(b => b.toString(16).padStart(2, '0')).join(''); store.set('v', v) } return v };
  const count = async page => {
    const c = await country(), data = { event: 'site_hit', region: c === 'EG' ? 'EG' : 'INT', country: c, lang: page.lang, ver: D.ver || '', page: page.id, vid: visitor(), ref: (document.referrer ? new URL(document.referrer).hostname : '').slice(0, 80) };
    if (C.mock) return C.mock('site_hit', data);
    if (!C.api) return;
    const body = new URLSearchParams(data);
    if (!(navigator.sendBeacon && navigator.sendBeacon(C.api, body))) fetch(C.api, { method: 'POST', body, mode: 'no-cors', keepalive: true }).catch(() => { });
  };
  // ---- one page opened: page, language and the same random number. No name, no outside service, no advertising cookie
  const robot = navigator.webdriver || /bot\b|crawl|spider|Google-|Inspection|Lighthouse|Headless|facebookexternal/i.test(navigator.userAgent.replace(/cubot/i, ''));
  const visit = one => {
    const f = typeof one === 'string' ? one : location.pathname.split('/').pop().replace('.html', '') || 'index', ids = { 'connection-drawings': 'drawings' };
    if (robot) return;      // search robots are not visitors
    let z = ''; try { z = Intl.DateTimeFormat().resolvedOptions().timeZone } catch { }
    const data = { event: 'site_hit', region: z === 'Africa/Cairo' || z === 'Egypt' ? 'EG' : 'INT', country: '', lang: document.documentElement.lang, ver: '', page: 'v-' + (ids[f] || f), vid: visitor(), ref: '' };
    try { const r = document.referrer && new URL(document.referrer); if (r && r.host !== location.host) data.ref = r.hostname.slice(0, 80) } catch { }
    if (C.mock) return C.mock('site_hit', data);
    if (C.api) fetch(C.api, { method: 'POST', body: new URLSearchParams(data), mode: 'no-cors', keepalive: true }).catch(() => { });
  };
  C.seen = visit; C.robot = robot; window.AIES = C;      // a story opened by scrolling counts like an opened page
  if (/^http/.test(location.protocol)) document.prerendering ? document.addEventListener('prerenderingchange', visit, { once: true }) : visit();
  function after(a, ready) {
    const L = lang(a), t = T[L]; $$('.after').forEach(x => x.remove());
    const box = el('aside', null, 'after'); box.lang = L; box.dir = L === 'ar' ? 'rtl' : 'ltr'; box.setAttribute('role', 'status');
    box.append(el('h2', ready ? t.started : t.soon));
    const x = el('button', '×', 'x'); x.type = 'button'; x.setAttribute('aria-label', t.close); x.onclick = () => box.remove(); box.append(x);
    if (ready) {
      const ol = el('ol'); [t.s1, t.s2, t.s3].forEach(s => ol.append(el('li', s))); box.append(ol);
      const p = el('p', t.not + ' '), again = el('a', t.here); again.href = D.url; again.download = 'AIES-Setup.exe'; p.append(again); box.append(p);
      if (D.sha) { const h = el('p', 'SHA-256 '), c = el('code', D.sha); c.dir = 'ltr'; h.append(c); box.append(h) }
    } else { box.append(el('p', t.soonP)); const g = el('a', t.wa, 'go'); g.href = wa(); g.target = '_blank'; g.rel = 'noopener'; box.append(g) }
    document.body.append(box);
  }
  // on a phone the Windows installer is of no use: help the visitor carry the page to the computer (and save the downloads of the month)
  const phone = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  document.documentElement.classList.toggle('phone', phone);
  function carry(a, go) {
    const L = lang(a), t = T[L], link = location.origin + location.pathname, all = t.phT + '\n' + link; $$('.after').forEach(x => x.remove());
    const box = el('aside', null, 'after'); box.lang = L; box.dir = L === 'ar' ? 'rtl' : 'ltr'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', t.phH);
    const x = el('button', '×', 'x'); x.type = 'button'; x.setAttribute('aria-label', t.close); x.onclick = () => box.remove(); box.append(el('h2', t.phH), x, el('p', t.phP));
    const s = el('div', null, 'send'), add = (text, cls, href) => { const b = el(href ? 'a' : 'button', text, 'btn ' + cls); if (href) b.href = href; else b.type = 'button'; s.append(b); return b };
    if (navigator.share) add(t.phSend, '').onclick = () => navigator.share({ title: 'AIES', text: t.phT, url: link }).catch(() => { });
    const w = add(t.phWa, navigator.share ? 'line' : '', 'https://wa.me/?text=' + encodeURIComponent(all)); w.target = '_blank'; w.rel = 'noopener';
    add(t.phMail, 'line', 'mailto:?subject=' + encodeURIComponent('AIES') + '&body=' + encodeURIComponent(all));
    const c = add(t.phCopy, 'line'); c.onclick = async () => { try { await navigator.clipboard.writeText(link); c.textContent = t.phDone } catch { const i = el('input'); i.value = link; i.readOnly = true; i.dir = 'ltr'; c.replaceWith(i); i.select() } };
    const v = el('a', t.phLearn, 'go'); v.href = 'tutorials.html'; const p = el('p'), any = el('a', t.phAny + (D.size ? ` (\u2066${D.size}\u2069)` : '')); any.href = D.url; any.download = 'AIES-Setup.exe'; any.onclick = go; p.append(any); box.append(s, v, p); document.body.append(box); x.focus({ preventScroll: true });
  }
  $$('[data-download]').forEach(a => {
    if (D.ready) { a.href = D.url; a.download = 'AIES-Setup.exe' }
    a.addEventListener('click', e => {
      if (!D.ready || C.mock) e.preventDefault();
      const v = a.closest('[data-page]'), go = () => { count({ lang: lang(a), id: v ? v.dataset.page : '' }).catch(() => { }); after(a, D.ready || !!C.mock) };
      if (phone && D.ready && !C.mock) { e.preventDefault(); carry(a, go) } else go();
    });
  });
  if (D.ready && D.sha) $$('[data-sha]').forEach(p => { p.hidden = false; $('[data-shaval]', p).textContent = D.sha });
  if (D.ready && D.size) $$('[data-setup]').forEach(s => s.textContent = D.size);

  // ---- menu, current page
  $$('.top').forEach(h => {
    const b = $('.menu', h), set = o => { h.classList.toggle('open', o); b.setAttribute('aria-expanded', o) };
    b.onclick = () => set(!h.classList.contains('open')); h.addEventListener('keydown', e => e.key === 'Escape' && set(false));
    $$('nav a', h).forEach(a => a.addEventListener('click', () => set(false)));
    const page = h.closest('[data-page]').dataset.page; $$('nav a', h).forEach(a => { if (a.getAttribute('href').includes(page)) a.setAttribute('aria-current', 'page') });
  });

  // ---- first screen: the three programs in turn until somebody chooses one
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  $$('[data-stage]').forEach(s => {
    const im = $$('.shots img', s), bs = $$('.tabs button', s); let n = 0, timer;
    const show = i => { n = i; im.forEach((x, k) => { x.classList.toggle('on', k === i); if (k === i || k === (i + 1) % 3) x.loading = 'eager' }); bs.forEach((b, k) => b.setAttribute('aria-pressed', k === i)) };
    bs.forEach((b, i) => b.addEventListener('click', () => { clearInterval(timer); show(i) }));
    if (!calm) { timer = setInterval(() => { if (!document.hidden && !s.matches(':hover')) show((n + 1) % 3) }, 5500) }
  });

  addEventListener('play', e => $$('video').forEach(v => v !== e.target && v.pause()), true);      // one voice at a time
  // ---- video lessons: one player, the list changes it. Nothing is loaded before somebody presses play
  $$('[data-lessons]').forEach(box => {
    const v = $('video', box), as = $$('ol a', box), fail = $('.fail', box), t = T[lang(box)];
    const open = a => {
      as.forEach(x => x === a ? x.setAttribute('aria-current', 'true') : x.removeAttribute('aria-current')); fail.hidden = true;
      v.poster = a.href.replace(/mp4$/, 'jpg'); v.src = a.href; v.setAttribute('aria-label', $('.nm', a).textContent);
      v.play().catch(() => { }); const r = v.getBoundingClientRect(); if (r.top < 72 || r.bottom > innerHeight) v.scrollIntoView({ block: 'center' })
    };
    const big = el('button', null, 'play'); big.type = 'button'; big.setAttribute('aria-label', t.playIt); big.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.500v15L20 12z" fill="currentColor"/></svg>';
    v.controls = false; v.after(big); big.onclick = () => { v.play().catch(() => { }); v.focus() }; const on = () => { v.controls = true; big.remove() }; v.addEventListener('play', on); v.addEventListener('error', on);
    as.forEach(a => a.addEventListener('click', e => { if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); open(a) }));
    v.addEventListener('error', async () => {
      const src = v.currentSrc || v.src; let why = t.gone;
      if (!navigator.onLine) why = t.net; else try { const r = await fetch(src, { method: 'HEAD', cache: 'no-store' }); why = r.ok ? t.codec : `(${r.status})` } catch { }
      fail.replaceChildren(t.noVid + ' ' + why + ' '); const b = el('button', t.again, 'go'); b.type = 'button'; b.onclick = () => { const a = as.find(a => a.hasAttribute('aria-current')); if (a) open(a); else { fail.hidden = true; v.load(); v.play().catch(() => { }) } }; fail.append(b); fail.hidden = false
    });
  });

  const day = (d, L) => new Date(d + 'T12:00:00Z').toLocaleDateString(L === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

  // ---- prices
  function prices(box) {
    const L = lang(box), t = T[L], per = $('.period', box), two = $('.two', box), pay = $('.pay', box), msg = $('.msg', box), deal = $('.deal', box);
    const kind = n => /year|12/i.test(n) ? 2 : /3/.test(n) ? 1 : 0, label = [t.month, t.m3, t.year];
    const load = () => {
      msg.hidden = deal.hidden = true; per.replaceChildren(); pay.textContent = ''; two.replaceChildren(el('div', null, 'wait'), el('div', null, 'wait'));
      site().then(d => {
        const each = [], all = []; (d.each || []).forEach(p => each[kind(p.name)] = p); (d.all || []).forEach(p => all[kind(p.name)] = p);
        const fmt = v => Number(String(v).replace(/[^\d.]/g, '')).toLocaleString('en-US');
        const card = (cls, head, sub, p, first) => { const c = el('div', null, cls); c.append(el('h2', head)); const a = el('div', null, 'amt'); a.dir = 'ltr'; if (L === 'ar') a.style.textAlign = 'right'; a.append(el('small', d.cur), p ? fmt(p.price) : '-'); if (p && p.was) { const w = el('p', t.normal + ' ', 'was'), x = el('s', d.cur + ' ' + fmt(p.was)); x.dir = 'ltr'; w.append(x); c.append(w) } c.append(a, el('p', sub)); const u = el('ul'); [first, t.upd, t.pc].forEach(s => { const li = el('li'); li.innerHTML = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="m4 12.500 5 5L20 6.500" fill="none" stroke="currentColor" stroke-width="2.200"/></svg>'; li.append(s); u.append(li) }); c.append(u); return c };
        const show = k => { $$('button', per).forEach((b, i) => b.setAttribute('aria-pressed', +b.dataset.k === k)); two.replaceChildren(card('', t.one, t.oneP, each[k], t.full), card('all', t.all, t.allP, all[k], t.full)) };
        label.forEach((s, k) => { if (!each[k] && !all[k]) return; const b = el('button', s); b.type = 'button'; b.dataset.k = k; b.onclick = () => show(k); per.append(b) });
        const f = $('button', per); if (!f) throw 'server';
        deal.hidden = !d.offer; if (d.offer) deal.textContent = t.deal(d.offer.pct, day(d.offer.until, L));
        show(+f.dataset.k); pay.textContent = (d.region === 'EG' ? t.payEG : t.payINT) + ' ' + t.payMore;
      }).catch(e => { per.replaceChildren(); two.replaceChildren(); msg.hidden = false; msg.className = 'msg bad'; msg.textContent = t.noPrice + '. ' + (t[e] || t.server) + ' '; const b = el('button', t.again, 'go'); b.type = 'button'; b.onclick = load; msg.append(b) });
    };
    load(); box.reload = load;
  }
  $$('[data-prices]').forEach(prices);
  C.refresh = () => { where = info = null; $$('[data-prices]').forEach(b => b.reload()) };

  // ---- unlock the other 11 days
  $$('[data-activate]').forEach(box => {
    const L = lang(box), t = T[L], f = i => $(`#${L}-${i}`, box), s1 = $('.s1', box), s2 = $('.s2', box), s3 = $('.s3', box), m1 = $('.msg', s1), m2 = $('.msg', s2);
    const prod = () => ($(`input[name=product-${L}]:checked`, box) || {}).value || '';
    const say = (m, text, bad) => { m.textContent = text; m.className = 'msg' + (bad ? ' bad' : '') };
    const bad = (m, code, d) => { say(m, t.e[code] || t[code] || (d && d.msg) || t.server, true); const x = { email: f('email'), phone: f('phone'), otp: f('otp'), mid: f('mid') }[code]; if (x) { x.setAttribute('aria-invalid', 'true'); x.focus() } };
    $$('input', box).forEach(i => i.addEventListener('input', () => i.removeAttribute('aria-invalid')));
    const west = s => s.replace(/[\u0660-\u0669]/g, c => c.charCodeAt(0) - 0x660).replace(/[\u06F0-\u06F9]/g, c => c.charCodeAt(0) - 0x6F0);
    const mid = () => f('mid').value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    const who = () => ({ email: f('email').value.trim(), phone: west(f('phone').value).replace(/[^\d+]/g, '') });
    const busy = async (b, m, work) => { b.setAttribute('aria-busy', 'true'); say(m, t.wait); try { await work() } catch (e) { bad(m, typeof e === 'string' ? e : 'server') } finally { b.removeAttribute('aria-busy') } };
    $('[data-send]', box).onclick = e => {
      const w = who(); if (!prod()) return bad(m1, 'product'); if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(w.email)) return bad(m1, 'email'); if (w.phone.replace(/\D/g, '').length < 8) return bad(m1, 'phone');
      busy(e.currentTarget, m1, async () => { const d = await call('site_code_send', { ...w, lang: L }); if (!d.ok) return bad(m1, d.err, d); say(m1, t.sent(w.email)); s2.disabled = false; f('otp').focus() })
    };
    $('[data-unlock]', box).onclick = e => {
      const otp = west(f('otp').value).replace(/\D/g, ''); if (!prod()) return bad(m1, 'product'); if (otp.length !== 6) return bad(m2, 'otp'); if (mid().length !== 16) return bad(m2, 'mid');
      busy(e.currentTarget, m2, async () => {
        const p = prod(), d = await call('site_unlock', { ...who(), otp, product: p, machineId: mid().match(/.{4}/g).join('-') }); if (!d.ok) return bad(m2, d.err, d);
        say(m2, ''); $('h2', s3).textContent = t.code(NAMES[p]); $('output', s3).textContent = d.code; $('p', s3).textContent = t.use(NAMES[p], d.left); $('[data-copy]', s3).textContent = t.copy; s3.hidden = false; $('form', box).hidden = true; s3.scrollIntoView({ block: 'center' })
      })
    };
    $('form', box).addEventListener('submit', e => { e.preventDefault(); (s2.disabled ? $('[data-send]', box) : $('[data-unlock]', box)).click() });
    $$('form input', box).forEach(i => i.addEventListener('keydown', e => { if (e.key === 'Enter' && i.type !== 'radio') { e.preventDefault(); (s2.contains(i) ? $('[data-unlock]', box) : $('[data-send]', box)).click() } }));
    f('mid').addEventListener('blur', () => { const m = mid(); if (m.length === 16) f('mid').value = m.match(/.{4}/g).join('-') });
    $('[data-copy]', box).onclick = e => { const b = e.currentTarget; navigator.clipboard.writeText($('output', s3).textContent).then(() => { b.textContent = t.copied }, () => { getSelection().selectAllChildren($('output', s3)) }) };
    $('[data-again]', box).onclick = () => { s3.hidden = true; $('form', box).hidden = false; $$('input[type=radio]', box).forEach(r => r.checked = false) };
    // the program opens this page with the product and the Machine ID: activate.html#p=CD&m=XXXX-XXXX-XXXX-XXXX
    if (!C.mock) { const h = new URLSearchParams(location.hash.slice(1)), p = (h.get('p') || '').toUpperCase(); if (NAMES[p]) f('p-' + p).checked = true; if (h.get('m')) { f('mid').value = h.get('m').slice(0, 24); f('mid').dispatchEvent(new Event('blur')) } }
  });
}
