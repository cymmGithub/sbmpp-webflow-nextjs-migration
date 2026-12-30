/*
 * Weight of the pages and smoothness of the painting on a phone (390×844, DPR 3, empty cache).
 * Start the production build first:  node site-weight.js <path of playwright-core> [address]
 */
const { chromium } = require(process.argv[2]);
const URL_ = process.argv[3] || 'http://127.0.0.1:3177';
const LIMITS = { '': 1600, kontakt: 640, dokumenty: 770, historia: 2700 };
const phone = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, locale: 'pl-PL', isMobile: true, hasTouch: true };
const kb = (n) => Math.round(n / 1024);
(async () => {
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--autoplay-policy=no-user-gesture-required'] });
  await Promise.all(Object.entries(LIMITS).map(async ([path, limit]) => {
    const context = await browser.newContext(phone), page = await context.newPage(), cdp = await context.newCDPSession(page); await cdp.send('Network.enable');
    const types = {}, kind = {}; let requests = 0; const films = new Set();
    cdp.on('Network.requestWillBeSent', (e) => { kind[e.requestId] = e.type; if (/\.mp4/.test(e.request.url)) films.add(e.request.url.split('/').pop()); });
    cdp.on('Network.loadingFinished', (e) => { const t = kind[e.requestId] || 'Other'; types[t] = (types[t] || 0) + e.encodedDataLength; requests++; });
    const total = () => Object.values(types).reduce((a, b) => a + b, 0);
    await page.goto(`${URL_}/${path}`, { waitUntil: 'load' }); await page.waitForTimeout(6500); const start = total();
    await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 420) { scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 130)); } }); await page.waitForTimeout(1500);
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    console.log(`/${path}`.padEnd(11), 'start', kb(start), 'KB | whole page', kb(total()), 'KB of', limit, kb(total()) <= limit ? 'good' : 'TOO HEAVY', '| fonts', kb(types.Font || 0), 'KB | requests', requests, '| height', height, 'px |', JSON.stringify(Object.fromEntries(Object.entries(types).map(([k, v]) => [k, kb(v)]))), [...films].join());
    await context.close();
  }));
  /* One after the other, because a second page would disturb the measurement */
  for (const cpu of [1, 4]) {
    const context = await browser.newContext(phone), page = await context.newPage(), cdp = await context.newCDPSession(page);
    await page.goto(URL_); await page.waitForTimeout(6500); await cdp.send('Emulation.setCPUThrottlingRate', { rate: cpu });
    const result = await page.evaluate(async () => {
      document.querySelector('[class*=tape]').scrollIntoView({ block: 'center', behavior: 'instant' }); const frames = []; let last = performance.now(), long = 0, painted = false;
      new PerformanceObserver((l) => l.getEntries().forEach((e) => { long = Math.max(long, e.duration); })).observe({ type: 'longtask' });
      await new Promise((done) => { const step = (now) => { frames.push(now - last); last = now; painted ||= !!document.querySelector('[class*=tape] canvas'); frames.length < 110 ? requestAnimationFrame(step) : done(); }; requestAnimationFrame(step); });
      frames.sort((a, b) => a - b); return { painted, median: +frames[55].toFixed(1), p95: +frames[104].toFixed(1), max: +frames[109].toFixed(1), longestTask: Math.round(long) };
    });
    console.log('painting with CPU /' + cpu, JSON.stringify(result), result.p95 <= 67 ? 'good' : 'TOO SLOW'); await context.close();
  }
  await browser.close();
})();
