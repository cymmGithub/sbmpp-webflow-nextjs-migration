/*
 * Tests of the real site. Start the production build first, then run each part:
 *   node site-test.js <path of playwright-core> <part> [address]
 * Parts: widths, time, home, houses, pages, defaults, readable, sharp
 * Styles in the build have names such as HundredYears_tape__abc, so selectors look for a part of the name.
 */
const { chromium, firefox, webkit } = require(process.argv[2]);
const part = process.argv[3];
const URL_ = process.argv[4] || 'http://127.0.0.1:3177';
const PAGES = ['', 'kontakt', 'dokumenty', 'historia', 'ogloszenia', 'ogloszenia/walne-zgromadzenie', 'ogloszenia/jubileusz', 'przetargi', 'schemat-organizacyjny', 'strefa-mieszkanca', 'nie-ma-takiej'];
let good = 0, bad = 0;
const check = (ok, name, detail = '') => { if (ok) good++; else { bad++; console.log('  FAULT', name, typeof detail === 'string' ? detail : JSON.stringify(detail)); } };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

(async () => {
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--autoplay-policy=no-user-gesture-required'] });
  /* A page that collects errors, answers from 400 on, and requests to other hosts */
  const open = async (options = {}, time, engine = browser) => {
    const context = await engine.newContext({ viewport: { width: 390, height: 844 }, locale: 'pl-PL', ...options });
    const page = await context.newPage();
    page.faults = []; page.asked = [];
    page.on('pageerror', (e) => page.faults.push(e.message));
    page.on('console', (m) => m.type() === 'error' && !/404 \(Not Found\)/.test(m.text()) && page.faults.push(m.text()));
    page.on('response', (r) => r.status() >= 400 && !/nie-ma|nowy-rok/.test(r.url()) && page.faults.push(r.status() + ' ' + r.url()));
    page.on('request', (r) => { page.asked.push(r.url()); if (!r.url().startsWith(URL_) && !/^(data|blob):/.test(r.url())) page.faults.push('other host ' + r.url()); });
    if (time) await page.clock.setFixedTime(new Date(time));
    return page;
  };
  const go = async (page, path) => { await page.goto(`${URL_}/${path}`); await page.evaluate(() => document.fonts.ready); await wait(300); };
  const scrollThrough = (page, pause = 40) => page.evaluate(async (ms) => { for (let y = 0; y < document.body.scrollHeight; y += 450) { scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, ms)); } }, pause);
  const calm = { reducedMotion: 'reduce' };

  if (part === 'widths') {
    await Promise.all(PAGES.map(async (path) => {
      const page = await open(calm); await go(page, path);
      if (path === 'historia') await page.click('text=Kalinowszczyzna 66 >> nth=-1');
      for (const w of [320, 360, 390, 430, 600, 768, 999, 1000, 1100, 1280, 1440, 1920]) {
        await page.setViewportSize({ width: w, height: 850 }); await wait(120);
        const found = await page.evaluate(() => {
          const W = innerWidth, out = [];
          if (document.documentElement.scrollWidth > W) out.push('sideways scroll ' + document.documentElement.scrollWidth);
          const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
          while (walker.nextNode()) {
            const node = walker.currentNode, e = node.parentElement;
            if (!node.data.trim() || e.closest('svg,script,.visually-hidden,.skip-link,[class*=honeypot],[class*=stamp]') || !e.checkVisibility()) continue;
            const range = document.createRange(); range.selectNodeContents(node); const r = range.getBoundingClientRect(); if (!r.width) continue;
            const text = node.data.trim().slice(0, 30);
            for (const m of node.data.matchAll(/e-mail/g)) { const word = document.createRange(); word.setStart(node, m.index); word.setEnd(node, m.index + 6); if (new Set([...word.getClientRects()].map((q) => Math.round(q.top))).size > 1) out.push('e-mail in two lines: ' + text); }
            if (r.right > W + 1 || r.left < -1) out.push(`outside the screen: ${text} ${Math.round(r.right)}`);
            const box = e.closest('.box,.button,li,td,[class*=numbers] a,[class*=card],[class*=calendar],[class*=committee],[class*=actions] a');
            if (box) { const b = box.getBoundingClientRect(); if (r.right > b.right + 1 || r.left < b.left - 1) out.push('outside its box: ' + text); }
          }
          const nav = [...document.querySelectorAll('body > header nav > *')].filter((e) => e.checkVisibility()).map((e) => e.getBoundingClientRect());
          if (nav.length) {
            if (new Set(nav.map((r) => Math.round((r.top + r.bottom) / 12))).size > 2) out.push('header in two lines');
            if (nav[0].left < document.querySelector('header [class*=badge]').getBoundingClientRect().right + 8) out.push('links touch the badge');
          }
          return [...new Set(out)].slice(0, 4);
        });
        check(!found.length, `${path || 'home'} ${w}`, found);
      }
      check(!page.faults.length, `${path || 'home'} errors`, page.faults); await page.context().close();
    }));
    const page = await open(calm); const top = async (path, selector) => { await go(page, path); return page.evaluate((s) => Math.round(document.querySelector(s).getBoundingClientRect().top), selector); };
    const tops = { call: await top('', 'main a.button'), emergency: await top('kontakt', 'main a[href="tel:+48817442345"]'), login: await top('strefa-mieszkanca', 'main a.button') };
    console.log('  px from the top at 390:', JSON.stringify(tops)); check(tops.call <= 620 && tops.emergency <= 660 && tops.login <= 340, 'first screen', tops);
    await go(page, 'dokumenty'); const height = await page.evaluate(() => document.documentElement.scrollHeight); console.log('  height of dokumenty:', height); check(height <= 4300, 'height of dokumenty', height);
    check(await page.evaluate(() => document.querySelector('header').getBoundingClientRect().height) <= 72, 'height of the header');
  }

  if (part === 'time') {
    const both = 'Pogotowie odbiera od 15:00. ', duty = 'Teraz odbiera pogotowie';
    const cases = [
      ['2026-12-30T10:00', 'Czynne dziś do 15:00', both + 'Biuro czynne dziś do 15:00. 81 532 84 43'], ['2026-12-30T06:30', 'Nieczynne, otwieramy dziś o 7:00', duty], ['2026-12-30T20:00', 'Nieczynne, otwieramy jutro o 7:00', duty],
      ['2026-12-31T20:00', 'Nieczynne, otwieramy w poniedziałek o 8:00', duty], ['2027-01-08T14:00', 'Nieczynne, otwieramy w poniedziałek o 8:00', both + 'Biuro jest już zamknięte.'], ['2027-01-03T12:00', 'Nieczynne, otwieramy jutro o 8:00', duty],
      ['2027-01-04T07:30', 'Nieczynne, otwieramy dziś o 8:00', both + 'Biuro otwieramy dziś o 8:00.'], ['2027-01-04T17:00', 'Czynne dziś do 18:00', duty], ['2027-03-29T10:00', 'Nieczynne, otwieramy jutro o 7:00', duty, 2], ['2027-05-27T10:00', 'Nieczynne, otwieramy jutro o 7:00', duty, 2],
    ];
    const text = (page, s) => page.evaluate((q) => document.querySelector(q).closest(q.includes('emergency') ? 'p' : 'span').textContent.replace(/\s+/g, ' ').trim(), s);
    await Promise.all(cases.map(async ([time, office, emergency, summer]) => {
      const zone = time > '2027-03-28' ? '+02:00' : '+01:00';
      const page = await open({ ...calm, viewport: { width: 1440, height: 800 } }, `${time}:00${zone}`); await go(page, '');
      const seen = [await text(page, 'main [data-office-status]'), await text(page, 'main [data-emergency-status]')];
      check(seen[0] === office && seen[1] === emergency, time, seen);
      check(await page.locator('main [class*=numbers] a').count() === 4, time + ' four numbers');
      for (const w of [1000, 1279, 1280, 1366, 1440, 1920]) {
        await page.setViewportSize({ width: w, height: 800 }); await wait(60);
        const strip = await page.evaluate(() => { const items = [...document.querySelectorAll('[class*=strip] p')].filter((e) => e.checkVisibility()); return { n: items.length, over: Math.round(Math.max(...items.map((e) => e.getBoundingClientRect().right)) - innerWidth + 24), height: document.querySelector('[class*=strip]').getBoundingClientRect().height, tops: new Set(items.map((e) => Math.round(e.getBoundingClientRect().top))).size, text: items.map((e) => e.innerText.replace(/\s+/g, ' ')).join(' / ') }; });
        check(strip.over <= 0 && strip.height <= 46 && strip.tops === 1 && strip.n === (w >= 1440 ? 3 : 2), `strip ${time} ${w}`, strip);
        if (time === '2026-12-30T10:00' && w === 1440) check(strip.text === 'Biuro Czynne dziś do 15:00 81 532 84 43 / Awaria wody lub prądu Pogotowie od 15:00 81 744 23 45 / Awaria ogrzewania LPEC, całą dobę 993', 'strip at 10:00', strip.text);
      }
      check(!page.faults.length, time + ' errors', page.faults); await page.context().close();
    }));
    const ny = await open({ ...calm, timezoneId: 'America/New_York' }, '2026-12-30T10:00:00+01:00'); await go(ny, 'kontakt');
    check(await text(ny, 'main [data-office-status]') === 'Czynne dziś do 15:00', 'device in New York', await text(ny, 'main [data-office-status]'));
    const rows = await ny.evaluate(() => [...document.querySelectorAll('main table tr')].map((r) => getComputedStyle(r.querySelector('th')).fontWeight)); check(rows.join() === '400,600,400', 'row of today', rows);
    const free = await open(calm, '2027-01-03T12:00:00+01:00'); await go(free, 'kontakt'); check(await free.evaluate(() => [...document.querySelectorAll('main table th')].every((e) => getComputedStyle(e).fontWeight === '400')), 'no row of today on a Sunday');
    const left = await open(calm); await left.clock.install({ time: new Date('2026-12-30T14:59:00+01:00') }); await go(left, 'kontakt');
    const before = await text(left, 'main [data-office-status]'); await left.clock.runFor(125000); const after = await text(left, 'main [data-office-status]');
    check(before === 'Czynne dziś do 15:00' && after === 'Nieczynne, otwieramy jutro o 7:00', 'page left open', [before, after]);
    for (const [time, n] of [['2026-06-29T16:29:00+02:00', 0], ['2026-06-29T16:31:00+02:00', 1]]) for (const path of ['', 'ogloszenia', 'ogloszenia/walne-zgromadzenie']) {
      const page = await open(calm, time); await go(page, path); check(await page.locator('text=Termin minął').count() === n, `stamp ${time} /${path}`); check(!page.faults.length, 'errors with the stamp', page.faults); await page.context().close();
    }
  }

  if (part === 'home') {
    const active = (page) => page.evaluate(() => document.querySelector('[class*=caption] h3 span').textContent.replace(/\s/g, ' '));
    const toTape = (page) => page.evaluate(() => document.querySelector('[class*=tape]').scrollIntoView({ block: 'center', behavior: 'instant' }));
    await Promise.all([
      (async () => {
        const p = await open({ hasTouch: true, isMobile: true }); await go(p, ''); await wait(400);
        const film = p.locator('section[aria-label^=Rysunek] button'), label = () => film.getAttribute('aria-label'), playing = () => p.evaluate(() => !document.querySelector('video').paused);
        check(await playing() && await label() === 'Zatrzymaj film', 'film starts'); await film.click(); await wait(150); check(!await playing() && await label() === 'Odtwórz film', 'film stops', await label()); await film.click();
        await p.evaluate(() => { const v = document.querySelector('video'); v.currentTime = v.duration - 0.3; return new Promise((r) => v.addEventListener('ended', r, { once: true })); }); await wait(150); check(await label() === 'Odtwórz film jeszcze raz', 'film ends', await label());
        await film.click(); await wait(300); check(await playing() && await p.evaluate(() => document.querySelector('video').currentTime < 2), 'film plays again');
        const films = [...new Set(p.asked.filter((u) => /\/film\/.*mp4/.test(u)))]; check(films.length === 1 && films[0].includes('telefon'), 'one film for phones', films); const frames = [...new Set(p.asked.filter((u) => /\/film\/.*webp/.test(u)).map((u) => u.split('/').pop()))]; check(frames.join() === 'film-telefon-start.webp', 'phones load only their first picture', frames);
        const near = await p.evaluate(() => document.querySelector('[class*=tape]').getBoundingClientRect().top - innerHeight); if (near > 900) check(!p.asked.some((u) => /-rys/.test(u)), 'no drawing on the first screen');
        await p.click('button[aria-controls=menu]'); check(await p.locator('#menu a').count() === 8 && await p.isVisible('#menu') && (await p.innerText('button[aria-controls=menu]')).includes('Zamknij') && await p.evaluate(() => document.querySelector('main').inert), 'menu opens');
        await p.keyboard.press('Escape'); check(!await p.isVisible('#menu') && await p.evaluate(() => document.activeElement.getAttribute('aria-controls') === 'menu' && !document.querySelector('main').inert), 'menu closes with Escape');
        for (const name of ['Biuro', 'Awaria']) for (const way of ['button', 'Escape', 'outside']) {
          await p.click(`nav[aria-label="Na skróty"] button:has-text("${name}")`); await wait(320); check(await p.locator('dialog[open]').count() === 1, `${name} opens`);
          if (way === 'button') await p.click('dialog[open] button:has-text("Zamknij")'); if (way === 'Escape') await p.keyboard.press('Escape'); if (way === 'outside') await p.touchscreen.tap(200, 90);
          await wait(120); check(await p.locator('dialog[open]').count() === 0 && (await p.evaluate(() => document.activeElement.innerText)) === name, `${name} closes: ${way}`);
        }
        await p.evaluate(() => scrollTo({ top: 700, behavior: 'instant' })); await wait(400); const hidden = await p.evaluate(() => document.querySelector('header').getBoundingClientRect().bottom); await p.evaluate(() => scrollTo({ top: 600, behavior: 'instant' })); await wait(400); check(hidden <= 0 && await p.evaluate(() => document.querySelector('header').getBoundingClientRect().top) === 0, 'header hides and comes back');
        await toTape(p); await wait(2300); const state = (n) => p.evaluate((i) => { const s = [...document.querySelector('[class*=tape]').children], at = s.findIndex((e) => /active/i.test(e.className)); const f = s[at + i].querySelector('[data-paint]'); return f && f.dataset.paint + (f.hasAttribute('data-sepia') ? '+sepia' : ''); }, n);
        check(await state(0) === 'done', 'first house in color'); await p.focus('input[type=range]'); for (let i = 0; i < 2; i++) { await p.keyboard.press('ArrowRight'); await wait(650); } await wait(1900);
        const seen = { name: await active(p), now: await state(0), before: await state(-1), next: await state(1), link: await p.getAttribute('a[href^="/historia#"]', 'href'), says: await p.getAttribute('input[type=range]', 'aria-valuetext'), canvases: await p.locator('[class*=tape] canvas').count() };
        check(seen.name === 'Chopina 8' && seen.now === 'done' && seen.before === 'done+sepia' && seen.next === 'waiting' && seen.link === '/historia#chopina-8' && seen.says.replace(/\s/g, ' ') === 'Chopina 8, 1933' && !seen.canvases, 'strip at Chopina 8', seen);
        await p.keyboard.press('End'); await wait(2200); check(await active(p) === 'Graniczna 23', 'End', await active(p)); await p.keyboard.press('Home'); await wait(2200); check((await active(p)).startsWith('Statut'), 'Home', await active(p));
        await p.evaluate(() => { const i = document.querySelector('input[type=range]'); Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(i, '1970'); i.dispatchEvent(new Event('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true })); }); await wait(1800);
        check(await active(p) === 'Narutowicza 38–42' && await p.getAttribute('a[href^="/historia#"]', 'href') === '/historia#narutowicza-38-42' && (await p.innerText('[class*=caption] b')) === '1970', 'slider at 1970', await active(p));
        const scale = await p.evaluate(() => [...document.querySelectorAll('[class*=mark]')].map((e) => parseFloat(e.style.left))); check(scale.length === 22 && Math.abs((scale[4] - scale[3]) / (scale[2] - scale[1]) - 27 / 3) < 0.2 && await p.isVisible('text=27 lat przerwy'), 'scale', scale);
        check(!p.asked.some((u) => /ryc-/.test(u)), 'the home page loads no engraving of Historia'); check(!p.faults.length, 'phone errors', p.faults);
      })(),
      (async () => {
        const p = await open({ viewport: { width: 1440, height: 900 } }); await go(p, ''); await wait(500); check(await p.evaluate(() => document.querySelector('video').videoWidth) === 1920, 'film for computers'); await toTape(p); await wait(500);
        const r = await p.locator('[class*=tape]').boundingBox(); await p.mouse.move(900, r.y + 200); await p.mouse.down(); await p.mouse.move(500, r.y + 200, { steps: 8 }); await p.mouse.move(260, r.y + 200, { steps: 6 }); await p.mouse.up(); await wait(1300); check(await active(p) === 'Solna 5', 'drag with the mouse', await active(p));
        await p.mouse.click(1200, r.y + 330); await wait(1300); check(await active(p) === 'Chopina 8', 'click on a neighbor', await active(p));
        await p.evaluate(() => scrollTo({ top: 0, behavior: 'instant' })); await p.click('button[aria-controls=o-nas]'); check(await p.locator('#o-nas a').count() === 2 && await p.isVisible('#o-nas'), 'O nas'); await p.keyboard.press('Escape'); check(!await p.isVisible('#o-nas'), 'O nas closes');
        await p.reload(); await wait(300); await p.keyboard.press('Tab'); const first = await p.evaluate(() => [document.activeElement.innerText, document.activeElement.getBoundingClientRect().top >= 0]); await p.keyboard.press('Enter'); await wait(150); check(first[0] === 'Przejdź do treści' && first[1] && await p.evaluate(() => document.activeElement.id === 'tresc'), 'skip link', first); check(!p.faults.length, 'computer errors', p.faults); const frames = [...new Set(p.asked.filter((u) => /\/film\/.*webp/.test(u)).map((u) => u.split('/').pop()))]; check(frames.join() === 'film-start.webp', 'computers load only their first picture', frames);
      })(),
      (async () => {
        const context = await browser.newContext({ viewport: { width: 390, height: 844 } }); const p = await context.newPage(); await p.addInitScript(() => { const play = HTMLMediaElement.prototype.play; let first = true; HTMLMediaElement.prototype.play = function () { if (first || !navigator.userActivation.isActive) { first = false; return Promise.reject(new DOMException('blocked', 'NotAllowedError')); } return play.call(this); }; }); await go(p, '');
        const button = p.locator('section[aria-label^=Rysunek] button'); const before = [await button.getAttribute('aria-label'), await p.evaluate(() => getComputedStyle(document.querySelector('video').parentElement).backgroundImage.includes('film-telefon-start'))]; await button.click(); await wait(300); check(before[0] === 'Odtwórz film' && before[1] && await button.getAttribute('aria-label') === 'Zatrzymaj film', 'browser blocks the film', before);
      })(),
    ]);
  }

  if (part === 'houses') {
    const toTape = (page) => page.evaluate(() => document.querySelector('[class*=tape]').scrollIntoView({ block: 'center', behavior: 'instant' }));
    const phone = { hasTouch: true, isMobile: true, deviceScaleFactor: 2 }, computer = { viewport: { width: 1440, height: 900 } };
    /* Share of the frame, in percent, with lines of the drawing inside and outside of the photo */
    const lines = async (page, frame) => {
      await frame.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' })); await wait(2600);
      const shot = async (state, css) => { await frame.evaluate((e, s) => { e.dataset.paint = s; e.removeAttribute('data-sepia'); }, state); const style = await page.addStyleTag({ content: `[data-paint] *{transition:none!important}${css}` }); await wait(120); const r = await frame.boundingBox(); const png = await page.screenshot({ clip: r }); await style.evaluate((e) => e.remove()); return png.toString('base64'); };
      const shots = [await shot('waiting', '[data-paint] > *{visibility:hidden}'), await shot('waiting', ''), await shot('done', '[data-paint] img{filter:brightness(0) invert(.5)!important}')];
      return page.evaluate(async (list) => {
        const [empty, drawing, photo] = await Promise.all(list.map(async (b) => { const i = await createImageBitmap(await (await fetch('data:image/png;base64,' + b)).blob()); const c = new OffscreenCanvas(i.width, i.height).getContext('2d'); c.drawImage(i, 0, 0); return c.getImageData(0, 0, i.width, i.height).data; }));
        let inside = 0, outside = 0; const far = (a, b, i) => Math.max(Math.abs(a[i] - b[i]), Math.abs(a[i + 1] - b[i + 1]), Math.abs(a[i + 2] - b[i + 2]));
        for (let i = 0; i < empty.length; i += 4) if (far(drawing, empty, i) > 40) { if (far(photo, empty, i) < 8) outside++; else inside++; }
        return { inside: +(inside / empty.length * 400).toFixed(2), outside: +(outside / empty.length * 400).toFixed(3) };
      }, shots);
    };
    /* What every frame of the strip shows. A house is "wrong" if it paints away from the middle, or if its colors appear although it had none. */
    const record = (page) => page.evaluate(() => {
      const tape = document.querySelector('[class*=tape]'), slides = [...tape.children], seen = window.seen = { frames: [], wrong: [], run: true }, colored = new Set(), start = performance.now();
      const step = (now) => {
        if (!seen.run) return; const at = slides.findIndex((e) => /active/i.test(e.className));
        const houses = slides.map((s, i) => { const f = s.querySelector('[data-paint]'); if (!f) return null; const photo = getComputedStyle(f.querySelector('img')), canvas = f.querySelector('canvas'); return { i, state: f.dataset.paint, sepia: f.hasAttribute('data-sepia'), photo: +photo.opacity, tone: photo.filter === 'none' ? 0 : +photo.filter.match(/sepia\(([\d.]+)/)[1], canvas: canvas ? +getComputedStyle(canvas).opacity : null, size: f.getBoundingClientRect().width / f.offsetWidth }; });
        for (const h of houses) if (h) { if (h.state === 'done' && !h.sepia) colored.add(h.i); if (h.state === 'painting' && h.i !== at) seen.wrong.push(`${h.i} paints, ${at} is current`); if (!colored.has(h.i) && h.photo > 0.05 && h.tone < 0.9) seen.wrong.push(`${h.i} flashes, sepia ${h.tone}`); if (h.photo < 0.05 && h.tone >= 0.9) colored.delete(h.i); }
        seen.frames.push({ t: now - start, at, now: houses[at], before: houses[at - 1] }); requestAnimationFrame(step);
      }; requestAnimationFrame(step);
    });
    const stop = (page) => page.evaluate(() => { window.seen.run = false; return { ...window.seen, wrong: [...new Set(window.seen.wrong)].slice(0, 5) }; });
    const press = async (page, key, times, pause) => { await page.focus('input[type=range]'); for (let i = 0; i < times; i++) { await page.keyboard.press(key); await wait(pause); } };
    const settled = (page) => page.evaluate(() => { const slides = [...document.querySelector('[class*=tape]').children], at = slides.findIndex((e) => /active/i.test(e.className)); return { at, canvases: document.querySelectorAll('[class*=tape] canvas').length, faults: slides.flatMap((s, i) => { const f = s.querySelector('[data-paint]'); if (!f) return []; const is = f.dataset.paint + (f.hasAttribute('data-sepia') ? '+sepia' : ''), must = i < at ? 'done+sepia' : i > at ? 'waiting' : 'done'; return is === must ? [] : [`${i} ${is}`]; }) }; });

    /* In three browsers, because Safari lost the whole drawing once when both of its masks stood on one element */
    const edges = async (name, engine) => { await Promise.all([['phone', { deviceScaleFactor: 2 }], ['computer', computer]].flatMap(([device, options]) =>
      [['', 'button[class*=slide] [data-paint] >> nth=0'], ['', 'button[class*=slide] [data-paint] >> nth=1'], ['', 'button[class*=slide] [data-paint] >> nth=2'], ['historia', '#solna-5 [data-paint]'], ['historia', '#mapa [data-paint]'], ['kontakt', 'main [data-paint]:has(img)'], ['strefa-mieszkanca', 'main [data-paint]:has(img)']].map(async ([path, selector]) => {
        const p = await open(options, undefined, engine); await go(p, path); if (!path) await toTape(p); if (selector.startsWith('#mapa')) { await p.evaluate(() => document.querySelector('#mapa').scrollIntoView({ behavior: 'instant' })); await p.click('text=Kalinowszczyzna 66 >> nth=-1'); }
        const r = await lines(p, p.locator(selector).first()); check(r.inside > 2 && r.outside <= 0.05, `lines outside of the photo, ${name} /${path} ${device} ${selector}`, r); worst[name] = [Math.min(worst[name]?.[0] ?? 99, r.inside), Math.max(worst[name]?.[1] ?? 0, r.outside)]; await p.context().close();
      }))); };
    /* How far the current house is from the middle after a step, in each frame. The strip "stops" when it scrolls at most 1 px in 80 ms.
       The browser corrects a wrong position at any time from 0.6 to 2.1 s, so the box that it centers is compared too.
       One page at a time, because a second page takes time from the processor. */
    const middle = async (name, engine) => { for (const [device, options] of [['phone', {}], ['computer', computer]]) {
      const p = await open(options, undefined, engine); await go(p, ''); await toTape(p); await wait(2600); const result = {};
      const boxes = await p.evaluate(() => { const tape = document.querySelector('[class*=tape]'), left = tape.getBoundingClientRect().left - tape.scrollLeft; return Math.round(Math.max(...[...tape.children].map((e) => { const r = e.getBoundingClientRect(); return Math.abs(r.left + r.width / 2 - left - e.offsetLeft - e.offsetWidth / 2); }))); }); check(boxes <= 1, `the browser centers the full box of each house, ${name} ${device}`, boxes + ' px');
      const follow = () => p.evaluate(() => { const tape = document.querySelector('[class*=tape]'), slides = [...tape.children], find = () => slides.findIndex((e) => /active/i.test(e.className)), before = find(), log = window.offsets = []; let start = 0;
        for (const type of ['keydown', 'click']) addEventListener(type, () => { start ||= performance.now(); }, { capture: true, once: true });
        const step = () => { const now = performance.now(); if (start && now - start > 2500) { window.followed = true; return; } const at = find(); if (start && at !== before) { const r = slides[at].firstElementChild.getBoundingClientRect(), t = tape.getBoundingClientRect(); log.push([now - start, r.left + r.width / 2 - t.left - t.width / 2, tape.scrollLeft]); } requestAnimationFrame(step); }; window.followed = false; requestAnimationFrame(step); });
      const next = () => p.evaluate(() => { const slides = [...document.querySelector('[class*=tape]').children], r = slides[slides.findIndex((e) => /active/i.test(e.className)) + 1].firstElementChild.getBoundingClientRect(); return [r.left + 20, r.top + r.height / 2]; });
      await p.focus('input[type=range]');
      for (const [step, act] of [['right key', () => p.keyboard.press('ArrowRight')], ['left key', () => p.keyboard.press('ArrowLeft')], ['tap', async () => p.mouse.click(...await next())]]) {
        await follow(); await act(); await p.waitForFunction(() => window.followed);
        result[step] = await p.evaluate(() => { const log = window.offsets, stop = log.findIndex(([t, , x], i) => { const end = log.findIndex((f) => f[0] >= t + 80); return end > 0 && log.slice(i, end + 1).every((f) => Math.abs(f[2] - x) <= 1); }), late = log.filter((x) => x[0] >= 900).map((x) => Math.abs(x[1]));
          return { off: late.length ? Math.round(Math.max(...late)) : null, stop: stop < 0 ? null : Math.round(log[stop][0]), later: stop < 0 ? null : Math.round(Math.max(...log.slice(stop).map((x) => Math.abs(x[2] - log[stop][2])))) }; });
        const { off, later } = result[step]; check(off !== null && off <= 4 && later !== null && later <= 4, `the house stays in the middle, ${name} ${device} ${step}`, result[step]);
      }
      console.log(`  px beside the middle from 0.9 s on, ms until the strip stops, px that it scrolls later, ${name} ${device}:`, JSON.stringify(result)); await p.context().close();
    } };
    const worst = {}, others = [await firefox.launch(), await webkit.launch()];
    await middle('Chrome', browser); await middle('Firefox', others[0]); await middle('WebKit', others[1]);
    await Promise.all([edges('Chrome', browser), edges('Firefox', others[0]), edges('WebKit', others[1])]); await Promise.all(others.map((b) => b.close())); console.log('  percent of the frame with lines, least inside and most outside of the photo:', JSON.stringify(worst));

    await Promise.all([['phone', phone], ['computer', computer]].map(([device, options]) =>
      (async () => {
        const p = await open(options); await go(p, ''); await toTape(p); await wait(2600); await record(p); await press(p, 'ArrowRight', 1, 2600); const { frames, wrong } = await stop(p);
        const change = frames.findIndex((f) => f.at === 2), after = frames.slice(change), paint = after.find((f) => f.now.canvas !== null), end = after.find((f) => f.now.state === 'done'), tones = new Set(after.map((f) => f.before.tone)).size;
        const r = { size: paint && +paint.now.size.toFixed(4), start: paint && Math.round(paint.t - after[0].t), end: end && Math.round(end.t - after[0].t), tones, wrong }; console.log('  next house', device, JSON.stringify(r)); check(r.size >= 0.99 && r.end <= 2500 && tones >= 8 && !wrong.length, 'the paint waits for the full size, and the sepia comes gradually, ' + device, r);
        await press(p, 'ArrowRight', 1, 1250); await record(p); await press(p, 'ArrowRight', 1, 1000); const half = (await stop(p)).frames.filter((f) => f.at === 4), fade = half.filter((f) => f.before.canvas !== null).map((f) => f.before.canvas); check(new Set(fade).size >= 5 && fade.at(-1) < 0.4 && half.at(-1).before.canvas === null && half.at(-1).before.photo === 1, 'half of the paint fades away, ' + device, fade);
        await wait(1600); await record(p); await press(p, 'ArrowRight', 9, 130); await press(p, 'ArrowLeft', 4, 230); await wait(300); await press(p, 'End', 1, 700); await press(p, 'Home', 1, 900); await press(p, 'ArrowRight', 6, 420);
        await p.evaluate(async () => { const i = document.querySelector('input[type=range]'), set = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set; for (let y = 1930; y <= 1996; y += 1.5) { set.call(i, y); i.dispatchEvent(new Event('input', { bubbles: true })); await new Promise((r) => setTimeout(r, 24)); } i.dispatchEvent(new Event('change', { bubbles: true })); }); await wait(3000);
        const fast = await stop(p), last = await settled(p); check(!fast.wrong.length && !last.faults.length && !last.canvases && last.at > 15, 'fast keys and a dragged slider, ' + device, { wrong: fast.wrong, last });
        await toTape(p); const box = await p.locator('[class*=tape]').boundingBox(), y = box.y + box.height / 2, middle = box.x + box.width / 2; await record(p);
        if (device === 'computer') { for (let i = 0; i < 3; i++) { await p.mouse.move(middle - 300, y); await p.mouse.down(); await p.mouse.move(middle + 400, y, { steps: 9 }); await p.mouse.up(); await wait(350); } }
        else { const d = await p.context().newCDPSession(p); for (let i = 0; i < 3; i++) { await d.send('Input.synthesizeScrollGesture', { x: middle, y, xDistance: 260, yDistance: 0, speed: 1600 }); await wait(250); } }
        await wait(3000); const swipe = await stop(p), rest = await settled(p); check(!swipe.wrong.length && !rest.faults.length && !rest.canvases && rest.at < last.at, 'fast swipes, ' + device, { wrong: swipe.wrong, rest, from: last.at }); check(!p.faults.length, 'errors ' + device, p.faults); await p.context().close();
      })(),
    ));
    /* Alone at the end, because the other pages take time from the processor */
    const p = await open({ ...phone, deviceScaleFactor: 3 }); await go(p, ''); await toTape(p); await wait(2600); const d = await p.context().newCDPSession(p); await d.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    const p95 = async (action) => { await p.evaluate(() => { const l = window.times = []; let last = performance.now(); window.timing = true; const step = (n) => { l.push(n - last); last = n; if (window.timing) requestAnimationFrame(step); }; requestAnimationFrame(step); }); await action(); return p.evaluate(() => { window.timing = false; const l = window.times.slice(2).sort((a, b) => a - b); return { p95: Math.round(l[Math.floor(l.length * 0.95)]), max: Math.round(l.at(-1)), frames: l.length }; }); };
    const speed = { one: await p95(() => press(p, 'ArrowRight', 1, 2400)), many: await p95(async () => { await press(p, 'ArrowRight', 12, 140); await wait(900); }) }; console.log('  frame time in ms, processor 4 times slower:', JSON.stringify(speed)); check(speed.one.p95 <= 67 && speed.many.p95 <= 67, 'frame time', speed);
  }

  if (part === 'pages') {
    /* From 1000 px the dot and the year of an entry stand level with the photo next to the axis. A dot is a ::before, so its place comes from its computed style. */
    const timeline = async (name, engine, options, widths) => {
      const p = await open({ ...calm, ...options }, undefined, engine); await p.setViewportSize({ width: widths[0], height: 900 }); await p.goto(URL_ + '/historia'); await wait(900);
      for (const width of widths) {
        await p.setViewportSize({ width, height: 900 }); await wait(300);
        const r = await p.evaluate(() => {
          const shown = (e) => e.checkVisibility({ checkOpacity: true, opacityProperty: true }), text = (e) => { const range = document.createRange(); range.selectNodeContents(e); return range.getBoundingClientRect(); }, line = document.querySelector('[class*=Timeline_axis]').getBoundingClientRect(), axis = line.left + line.width / 2, middle = (b) => b.top + b.height / 2;
          const years = (a) => [...a.querySelectorAll('*')].filter((e) => !e.childElementCount && /^\d{4}$/.test(e.textContent) && shown(e)).map(text);
          const dots = (a) => [...a.querySelectorAll('*')].filter(shown).flatMap((e) => { const s = getComputedStyle(e, '::before'); if (s.content === 'none' || s.borderRadius !== '50%') return []; const b = e.getBoundingClientRect(), n = (k) => parseFloat(s[k]); return [{ left: b.left + n('left') + n('marginLeft'), top: b.top + n('top') + n('marginTop'), width: n('width'), height: n('height') }]; });
          const faults = [], worst = { dot: 0, year: 0, axis: 0, gap: 999 }; let sides = '';
          for (const a of document.querySelectorAll('article:has(h2)')) {
            const name = a.querySelector('h2').textContent, y = years(a), d = dots(a), far = (b) => Math.min(Math.abs(b.left - axis), Math.abs(b.right - axis)), photo = [...a.querySelectorAll('img')].map((e) => e.getBoundingClientRect()).sort((b, c) => far(b) - far(c))[0], right = photo.left > axis; sides += right ? 'R' : 'L';
            if (y.length !== 1 || d.length !== 1) { faults.push(`${name}: ${y.length} years, ${d.length} dots`); continue; }
            const off = { dot: Math.abs(middle(d[0]) - middle(photo)), year: Math.abs(middle(y[0]) - middle(photo)), axis: Math.abs(d[0].left + d[0].width / 2 - axis) }, gap = right ? photo.left - y[0].right : y[0].left - photo.right, room = right ? y[0].left - axis : axis - y[0].right;
            for (const k in off) worst[k] = Math.max(worst[k], +off[k].toFixed(1)); worst.gap = Math.min(worst.gap, Math.round(gap));
            if (!(off.dot <= 4 && off.year <= 4 && off.axis <= 1 && gap > 2 && room > 10)) faults.push(`${name}: ` + JSON.stringify({ ...off, gap, room }, (k, v) => (typeof v === 'number' ? Math.round(v) : v)));
          }
          const boxes = [...[...document.querySelectorAll('article h3, article p, article blockquote, article img')].map((e) => ({ t: (e.textContent || e.alt).slice(0, 20), r: e.getBoundingClientRect() })), ...[...document.querySelectorAll('article:has(h2)')].flatMap((a) => years(a).map((r) => ({ t: a.querySelector('h2').textContent, r })))];
          boxes.forEach((a, i) => boxes.slice(i + 1).forEach((b) => { const x = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left), y = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top); if (x > 2 && y > 2) faults.push(a.t + ' / ' + b.t); }));
          return { sides, worst, faults };
        });
        console.log(`  timeline ${name} ${width} px, most px from the middle of the photo and from the axis, least px between a year and a photo:`, JSON.stringify(r.worst), r.sides); check(!r.faults.length && /^R(RL)+R?$/.test(r.sides), `timeline on computers, ${name} ${width} px`, { n: r.faults.length, first: r.faults.slice(0, 4) });
      }
      await p.context().close();
    };
    await Promise.all([
      (async () => {
        const p = await open({ hasTouch: true, isMobile: true }); await go(p, 'historia'); const year = () => p.evaluate(() => +document.querySelector('#mapa p[aria-hidden]').textContent);
        await p.evaluate(() => document.querySelector('#mapa [class*=frame]').scrollIntoView({ block: 'center', behavior: 'instant' })); const start = Date.now(); await wait(600); const early = await year(); while (await year() !== 2000 && Date.now() - start < 7000) await wait(50); const took = Date.now() - start;
        check(early < 1960 && took <= 6000 && await p.evaluate(() => [...document.querySelectorAll('#mapa g[role=button]')].every((g) => /lit/i.test(g.getAttribute('class')))), 'map grows', { early, took });
        const card = () => p.evaluate(() => document.querySelector('[class*=card]').innerText.replace(/\s+/g, ' ')); const g = await p.locator('#mapa g[aria-label^="Narutowicza 43"]').boundingBox(); await p.touchscreen.tap(g.x + g.width / 2 + 14, g.y + g.height / 2 - 12); await wait(200); check(/^Narutowicza 4\d /.test(await card()), 'tap near a house', await card());
        await p.focus('#mapa g[aria-label^="Orla 3"]'); await p.keyboard.press('Enter'); await wait(200); check((await card()).startsWith('Orla 3 1983') && await p.getAttribute('[class*=card] a', 'href') === '#orla-3', 'map with the keyboard', await card());
        await p.click('text=Kalinowszczyzna 66 >> nth=-1'); await wait(2600); check((await card()).startsWith('Kalinowszczyzna 66') && await p.evaluate(() => document.querySelector('[class*=card] [data-paint]').dataset.paint === 'done'), 'distant house', await card()); await p.click('text=Pokaż, jak rosła'); await wait(300); check(await year() < 1960, 'map grows again');
        await p.click('#solna-5 button'); await wait(300); const title = () => p.evaluate(() => document.querySelector('dialog[open] b')?.textContent); check(await title() === 'Solna 5, 1930', 'viewer opens', await title()); await p.click('dialog[open] >> text=Następne'); check(await title() === 'Chopina 8, 1933', 'next picture', await title()); await p.keyboard.press('Escape'); await wait(200); check(!await title() && await p.evaluate(() => !!document.activeElement.closest('#chopina-8')), 'focus returns');
        check(!p.faults.length, 'historia errors', p.faults);
      })(),
      (async () => {
        const p = await open(); await p.addInitScript(() => { window.shift = 0; new PerformanceObserver((l) => l.getEntries().forEach((e) => { window.shift += e.value; })).observe({ type: 'layout-shift', buffered: true }); });
        await p.goto(URL_ + '/historia#solna-5'); await wait(600); const place = await p.evaluate(() => [document.querySelector('#solna-5 h3').getBoundingClientRect().top, document.querySelector('header').getBoundingClientRect().bottom, innerHeight]); check(place[0] >= place[1] && place[0] < place[2] / 2, 'link to Solna 5', place); await wait(2500); check(await p.evaluate(() => document.querySelector('#solna-5 [data-paint]').dataset.paint) === 'done' && await p.locator('#solna-5 canvas').count() === 0, 'painted within 2.5 s');
        await p.evaluate(() => scrollTo({ top: 0, behavior: 'instant' })); await scrollThrough(p, 130); await wait(2600); const all = await p.evaluate(() => ({ shift: window.shift, canvases: document.querySelectorAll('canvas').length, open: [...document.querySelectorAll('[data-paint]')].filter((e) => e.dataset.paint !== 'done').length, houses: document.querySelectorAll('figure [data-paint]').length })); check(all.shift < 0.001 && !all.canvases && !all.open && all.houses === 21, 'all houses painted, nothing moved', all);
      })(),
      (async () => {
        const p = await open({ ...calm, viewport: { width: 1440, height: 900 } }); await go(p, 'historia');
        check(!p.asked.some((u) => /ryc-(lewa|prawa)/.test(u)), 'computers load no engraving for phones');
        await p.click('a[href="#r1960"]'); await wait(300); const year = await p.evaluate(() => { const r = document.querySelector('article:has(#r1960) [class*=mark]').getBoundingClientRect(); return [Math.round(r.top + r.height / 2), Math.round(document.querySelector('header').getBoundingClientRect().bottom), innerHeight]; }); check(year[0] - 20 >= year[1] && year[0] + 20 <= year[2], 'link to the year 1960', year);
      })(),
      (async () => {
        const p = await open(calm); await go(p, 'dokumenty'); const shown = () => p.evaluate(() => [...document.querySelectorAll('main li h3 a')].filter((e) => e.checkVisibility()).map((e) => e.firstChild.textContent.replace(/\s/g, ' '))); const search = async (q) => { await p.fill('#szukaj', q); await wait(80); return shown(); };
        check((await shown()).length === 17 && await p.locator('main section > h2').count() === 5, '17 documents in 5 groups'); await p.click('summary'); check((await shown()).length === 20, 'old statutes open'); await p.click('summary');
        check((await search('oplaty')).join() === 'Opłaty za mieszkanie i lokal' && await p.locator('main section > h2').count() === 1, 'search without Polish letters'); check((await search('stolarki')).join() === 'Wymiana okien', 'search by the official title'); check((await search('WODA')).join() === 'Woda i ścieki', 'search in capitals'); check((await search('statut 2010')).join() === 'Statut 2010', 'search opens old statutes'); check((await search('xyz')).length === 0 && await p.isVisible('main a[href="tel:+48815328443"]'), 'no match'); check((await search('')).length === 17, 'whole list again');
        const covers = await p.evaluate(() => [...document.querySelectorAll('main li')].filter((e) => e.checkVisibility()).every((li) => { li.scrollIntoView({ block: 'center', behavior: 'instant' }); const r = li.getBoundingClientRect(); return [[8, 8], [r.width - 8, r.height - 8]].every(([x, y]) => document.elementFromPoint(r.left + x, r.top + y)?.closest('a')?.href.endsWith('.pdf')); })); check(covers, 'the row is one link');
        const { execFileSync } = require('child_process'); const links = await p.evaluate(() => [...document.querySelectorAll('main li a')].map((a) => [a.href, a.closest('li').textContent.match(/PDF, (\d+)/)[1]])); check(links.length === 26, 'number of links', links.length);
        await Promise.all(links.map(async ([href, pages]) => { const answer = await p.request.get(href); const pdf = href.endsWith('.pdf'); let count = pages; if (pdf) count = execFileSync('pdfinfo', ['-'], { input: await answer.body() }).toString().match(/Pages:\s+(\d+)/)[1]; check(answer.status() === 200 && (!pdf || answer.headers()['content-type'] === 'application/pdf') && count === pages, href, [answer.status(), count, pages]); }));
        for (const path of PAGES.slice(0, 10)) check((await p.request.get(`${URL_}/${path}`, { maxRedirects: 0 })).status() === 200, 'address /' + path); const gone = await p.request.get(URL_ + '/ogloszenia/nowy-rok-2026'), map = await (await p.request.get(URL_ + '/sitemap.xml')).text(); check(gone.status() === 404 && !map.includes('nowy-rok') && map.includes('jubileusz'), 'withdrawn announcement');
        for (const path of PAGES) { await go(p, path); await scrollThrough(p, 20); const wrong = await p.evaluate(() => { const out = []; const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); while (walker.nextNode()) { const n = walker.currentNode; if (n.parentElement.closest('script,style')) continue; for (const m of n.data.matchAll(/(?:\+48\s*)?\b\d{2,3}[\s\u00a0]\d{3}[\s\u00a0]\d{2,3}(?:[\s\u00a0]\d{2})?\b|[\w.-]+@[\w-]+\.[\w.]+/g)) { const a = n.parentElement.closest('a'); if (m[0].replace(/\s/g, ' ').startsWith('81 534 29')) continue; if (/zł|poczta\.pl/.test(n.data.slice(m.index, m.index + 24))) continue; if (!a || !/^(tel|mailto):/.test(a.getAttribute('href'))) out.push(m[0]); } } return out; }); check(!wrong.length, 'contact data are links: /' + path, wrong); }
        check(!p.faults.length, 'errors on all pages', p.faults);
      })(),
    ]);
    const others = [await firefox.launch(), await webkit.launch()], all = [1000, 1440, 1838];
    await Promise.all([timeline('Chrome', browser, {}, all), timeline('Firefox', others[0], {}, all), timeline('WebKit', others[1], {}, all), timeline('Chrome without JavaScript', browser, { javaScriptEnabled: false }, all)]); await Promise.all(others.map((b) => b.close()));
  }

  if (part === 'defaults') {
    const photos = (page) => page.evaluate(() => [...document.querySelectorAll('main img')].filter((e) => /photo/i.test(e.className)).map((e) => ({ src: decodeURIComponent(e.src).replace(/.*domy\//, '').replace(/&.*/, ''), shown: getComputedStyle(e).opacity === '1', loaded: e.naturalWidth > 0, gold: getComputedStyle(e.previousElementSibling).display !== 'none' })));
    const paths = ['', 'historia', 'kontakt', 'strefa-mieszkanca'];
    await Promise.all(paths.flatMap((path) => [
      (async () => { const p = await open(calm); await go(p, path); await scrollThrough(p); await wait(700); const list = await photos(p); const r = { n: list.length, dark: list.filter((x) => !x.shown || x.gold).length, canvases: await p.locator('canvas').count(), files: p.asked.filter((u) => /-rys|\.mp4/.test(u)).length, year: await p.evaluate(() => document.querySelector('#mapa p[aria-hidden]')?.textContent || '2000'), button: await p.locator('section[aria-label^=Rysunek] button').isVisible().catch(() => false) }; check(r.n && !r.dark && !r.canvases && !r.files && r.year === '2000' && !r.button, 'reduced motion /' + path, r); if (!path) { const frames = [...new Set(p.asked.filter((u) => /\/film\//.test(u)).map((u) => u.split('/').pop()))]; check(frames.join() === 'film-telefon-koniec.webp', 'reduced motion loads only the last picture of the film', frames); } })(),
      (async () => { const p = await open({ javaScriptEnabled: false }); await p.goto(`${URL_}/${path}`); await wait(900); const n = await p.locator('main img').count(); const opacity = await p.locator('main img').evaluateAll((l) => l.map((e) => getComputedStyle(e).opacity)); const text = (await p.innerText('main')).replace(/\s+/g, ' '); check(n && opacity.every((o) => o === '1'), 'no JavaScript, photos /' + path, opacity.join()); if (path === 'kontakt') check(/7:00–15:00/.test(text) && /pn\.–pt\. 15:00–7:00/.test(text) && /600 270 498/.test(text), 'no JavaScript, hours'); if (!path) check(/pn\. 8–18, wt\.–czw\. 7–15, pt\. 7–13/.test(text) && /pn\.–pt\. 15:00–7:00/.test(text) && /327 788 988/.test(text), 'no JavaScript, hours on the home page', text.slice(0, 200)); if (path === 'historia') check(opacity.length >= 22 && /2000/.test(text), 'no JavaScript, 21 houses', opacity.length); })(),
      (async () => { const p = await open(); await p.addInitScript(() => { const s = CSS.supports.bind(CSS); CSS.supports = (...a) => (a.join().includes('mask-mode') ? false : s(...a)); }); await p.route(/\.css/, async (route) => { const r = await route.fetch(); route.fulfill({ response: r, body: (await r.text()).replace(/mask-mode:\s*luminance/g, 'mask-mode:unknown') }); }); await go(p, path); const list = await photos(p); check(list.length && list.every((x) => x.shown && !x.gold) && !p.asked.some((u) => /-rys/.test(u)), 'older browser /' + path, list.filter((x) => !x.shown || x.gold)); })(),
      (async () => { const p = await open(); await p.route(/\.js(\?|$)/, (r) => r.abort()); p.faults = []; await p.goto(`${URL_}/${path}`); if (path !== 'strefa-mieszkanca') await p.evaluate(() => [...document.querySelectorAll('main img')].find((e) => /photo/i.test(e.className)).scrollIntoView({ block: 'center', behavior: 'instant' })); await wait(8000); const dark = await p.evaluate(() => [...document.querySelectorAll('main img')].filter((e) => { const r = e.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth && (getComputedStyle(e).opacity !== '1' || !e.naturalWidth); }).length); const beige = await p.evaluate(() => { const e = document.querySelector('.box'); return e && getComputedStyle(e).backgroundColor; }); check(!dark && (!beige || beige === 'rgb(235, 233, 210)'), 'scripts do not arrive /' + path, { dark, beige }); })(),
    ]));
  }

  if (part === 'readable') {
    /* Worst contrast of the visible text against the colors behind it. Text on a picture is measured from the pixels. */
    const contrast = (page) => page.evaluate(() => {
      const parse = (c) => { const m = c.match(/[\d.]+/g).map(Number); return [m[0], m[1], m[2], m[3] ?? 1]; }; const over = (a, b) => [0, 1, 2].map((i) => a[i] * a[3] + b[i] * (1 - a[3]));
      const lum = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; }; const out = {}; const top = document.querySelector('dialog[open]');
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (walker.nextNode()) {
        const n = walker.currentNode, e = n.parentElement; if (!n.data.trim() || e.closest('script,style,.visually-hidden,.skip-link,[class*=honeypot]') || !e.checkVisibility() || (top && !top.contains(e))) continue;
        /* On computers the h2 of a year is only for screen readers. The same year is visible next to the photo. */
        if (e.matches('h2') && getComputedStyle(e).opacity === '0' && [...e.parentElement.querySelectorAll('[aria-hidden]')].some((x) => x.textContent === e.textContent && x.checkVisibility())) continue;
        const s = getComputedStyle(e), svg = e.closest('svg'); let back = null;
        if (svg) { const box = e.previousElementSibling; back = s.stroke === 'none' && box ? parse(getComputedStyle(box).fill).slice(0, 3) : parse(s.stroke).slice(0, 3); } else { const layers = []; for (let x = e; x; x = x.parentElement) { const b = parse(getComputedStyle(x).backgroundColor); if (b[3]) layers.push(b); if (b[3] === 1) break; } back = layers.reverse().reduce((under, l) => over(l, under), [255, 255, 255]); }
        const color = parse(svg ? s.fill : s.color); let shade = 1; for (let x = e; x; x = x.parentElement) shade *= +getComputedStyle(x).opacity; color[3] *= shade; const front = over(color, back), a = lum(front), b = lum(back), ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
        let size = parseFloat(s.fontSize); if (svg) size *= svg.getScreenCTM().a; const large = size >= 24 || (size >= 18.66 && +s.fontWeight >= 700); if (ratio < (large ? 3 : 4.5)) out[`${n.data.trim().slice(0, 24)} ${ratio.toFixed(2)} ${s.color}`] = 1;
      } return Object.keys(out).slice(0, 6);
    });
    const touch = (page) => page.evaluate(() => {
      const top = document.querySelector('dialog[open]'), out = [];
      for (const e of document.querySelectorAll('a,button,input,textarea,summary')) {
        if (!e.checkVisibility() || e.closest('.skip-link,[class*=honeypot]') || (top && !top.contains(e))) continue; const p = e.parentElement; const running = e.tagName === 'A' && getComputedStyle(e).display === 'inline' && [...p.childNodes].some((n) => n !== e && n.textContent.trim().length > 2); if (running) continue;
        const r = (e.matches('h3 a') ? e.closest('li') : e).getBoundingClientRect(); if (r.width < 43.5 || r.height < 43.5) out.push(`${(e.innerText || e.getAttribute('aria-label') || e.id).slice(0, 26)} ${Math.round(r.width)}×${Math.round(r.height)}`);
      } return [...new Set(out)].slice(0, 6);
    });
    await Promise.all(PAGES.flatMap((path) => [390, 1440].map(async (w) => {
      const p = await open({ ...calm, viewport: { width: w, height: 900 } }, '2026-12-30T10:00:00+01:00'); await go(p, path); const name = `/${path} ${w}`; let r = await contrast(p); check(!r.length, 'contrast ' + name, r);
      if (w === 390) { r = await touch(p); check(!r.length, 'touch ' + name, r); await p.click('button[aria-controls=menu]'); r = [...await contrast(p), ...await touch(p)]; check(!r.length, 'menu ' + name, r); await p.keyboard.press('Escape'); for (const s of ['Biuro', 'Awaria']) { await p.click(`nav[aria-label="Na skróty"] button:has-text("${s}")`); await wait(80); r = [...await contrast(p), ...await touch(p)]; check(!r.length, `sheet ${s} ${name}`, r); await p.keyboard.press('Escape'); await wait(60); }
        await p.evaluate(() => scrollTo({ top: document.body.scrollHeight, behavior: 'instant' })); await wait(100); const end = await p.evaluate(() => [[...document.querySelectorAll('footer p')].pop().getBoundingClientRect().bottom, document.querySelector('nav[aria-label="Na skróty"]').getBoundingClientRect().top]); check(end[0] <= end[1], 'end of the page above the bar ' + name, end); }
      if (path && path !== 'nie-ma-takiej') { const current = await p.evaluate((href) => [...document.querySelectorAll(`body > header nav a[href="${href}"], #menu a[href="${href}"], nav[aria-label="Na skróty"] a[href="${href}"]`)].filter((a) => !a.closest('dialog')).map((a) => a.getAttribute('aria-current')), '/' + path.split('/')[0]); check(current.length > 1 && current.every((c) => c === (path.includes('/') ? 'true' : 'page')), 'current page ' + name, current); }
      await p.context().close();
    })));
  }
  if (part === 'sharp') {
    /* How far the browser stretches each picture. A phone with DPR 3 gets a smaller file on purpose, because of the weight. */
    await Promise.all([[390, 3], [390, 2], [600, 2], [768, 1], [768, 2], [999, 1], [1000, 1], [1440, 1], [1440, 2]].map(async ([width, dpr]) => {
      const p = await open({ ...calm, viewport: { width, height: 900 }, deviceScaleFactor: dpr }); let worst = { stretch: 0 };
      for (const path of ['', 'kontakt', 'dokumenty', 'historia', 'ogloszenia', 'ogloszenia/jubileusz', 'strefa-mieszkanca']) {
        await go(p, path); await scrollThrough(p, 60); await wait(900);
        const list = await p.evaluate(async (d) => { const size = async (url) => { const b = await createImageBitmap(await (await fetch(url)).blob()); return [b.width, b.height]; }; const out = []; for (const i of document.querySelectorAll('main img')) { if (!i.checkVisibility() || !i.naturalWidth || /svg/.test(i.currentSrc)) continue; const fit = getComputedStyle(i).objectFit === 'contain' ? Math.min : Math.max, by = ([w, h]) => fit(i.offsetWidth / w, i.offsetHeight / h) * d; const stretch = by(await size(i.currentSrc)); if (stretch > 1) out.push({ name: decodeURIComponent(i.currentSrc).match(/([\w-]+)\.\w+&/)?.[1], box: i.offsetWidth, stretch: +stretch.toFixed(2), source: +by(await size(i.currentSrc.replace(/w=\d+/, 'w=3840'))).toFixed(2) }); } return out; }, dpr);
        for (const x of list) if (x.stretch > x.source * 1.15 && x.stretch > worst.stretch) worst = { path, ...x };
      }
      console.log(`  ${width}@${dpr}`, JSON.stringify(worst)); check(worst.stretch <= 1.8, `sharp ${width}@${dpr}`, worst); await p.context().close();
    }));
  }
  console.log(part.padEnd(9), 'good', good, 'faults', bad); await browser.close();
})().catch((e) => { console.log(part, 'STOPPED', e.message.slice(0, 600)); process.exit(1); });
