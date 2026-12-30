/* waga i płynność: node waga.js <playwright> */
const { chromium } = require(process.argv[2]);
const U = 'http://127.0.0.1:3900/sbmpp-claude/ui-v2/';
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
  const mierz = async (url, nazwa, przewin) => {
    const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, locale: 'pl-PL', isMobile: true, hasTouch: true }); const p = await c.newPage(), cdp = await c.newCDPSession(p); await cdp.send('Network.enable');
    const typ = {}, id = {}; let n = 0, post = 0; cdp.on('Network.requestWillBeSent', e => { id[e.requestId] = e.type; if (e.request.method !== 'GET') post++; });
    cdp.on('Network.loadingFinished', e => { const t = id[e.requestId] || '?'; typ[t] = (typ[t] || 0) + e.encodedDataLength; n++; });
    await p.goto(url, { waitUntil: 'load' }); await p.waitForTimeout(6500);
    const start = Object.values(typ).reduce((a, v) => a + v, 0);
    if (przewin) { await p.evaluate(async () => { const H = document.body.scrollHeight; for (let y = 0; y < H; y += 420) { scrollTo(0, y); await new Promise(r => setTimeout(r, 130)); } }); await p.waitForTimeout(1500); }
    const h = await p.evaluate(() => document.documentElement.scrollHeight);
    console.log(nazwa.padEnd(18), 'start', Math.round(start / 1024) + ' KB', '| całość', Math.round(Object.values(typ).reduce((a, v) => a + v, 0) / 1024) + ' KB', '| zapytań', n, '| nie-GET', post, '| wysokość', h, (h / 844).toFixed(1), JSON.stringify(Object.fromEntries(Object.entries(typ).map(([k, v]) => [k, Math.round(v / 1024)])))); await c.close();
  };
  const plynnosc = async (cpu) => {
    const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true }); const p = await c.newPage(), cdp = await c.newCDPSession(p);
    await p.goto(U + 'home.html'); await p.waitForTimeout(6500); await cdp.send('Emulation.setCPUThrottlingRate', { rate: cpu });
    const r = await p.evaluate(async () => {
      document.querySelector('.stulecie').scrollIntoView({ behavior: 'instant' }); const t = []; let ost = performance.now(), dl = 0; new PerformanceObserver(l => l.getEntries().forEach(e => { dl = Math.max(dl, e.duration); })).observe({ type: 'longtask' });
      await new Promise(k => { const f = n => { t.push(n - ost); ost = n; t.length < 110 ? requestAnimationFrame(f) : k(); }; requestAnimationFrame(f); });
      t.sort((a, b) => a - b); return { mediana: +t[55].toFixed(1), p95: +t[104].toFixed(1), max: +t[109].toFixed(1), dlugie: Math.round(dl) };
    }); console.log('płynność przy CPU /' + cpu, JSON.stringify(r)); await c.close();
  };
  if (process.argv[3] === 'live') await Promise.all([['', 'home'], ['kontakt', 'kontakt'], ['dokumenty', 'dokumenty'], ['historia', 'historia']].map(([s, n]) => mierz('https://sbmpp.lublin.pl/' + s, 'live ' + n, true)));
  else { await Promise.all(['home', 'kontakt', 'dokumenty', 'historia'].map(s => mierz(U + s + '.html', s, true))); await plynnosc(1); await plynnosc(4); }
  await b.close();
})();
