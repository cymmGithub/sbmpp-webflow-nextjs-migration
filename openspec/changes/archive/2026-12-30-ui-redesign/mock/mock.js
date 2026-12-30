/* Zachowanie makiet, wersja 2. Nic nie jest wysyłane do sieci. */
(() => {
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const par = new URLSearchParams(location.search);
  const spokojnie = matchMedia('(prefers-reduced-motion: reduce)').matches || par.has('spokojnie');
  root.classList.add('js');
  if (spokojnie) root.classList.add('spokojnie');
  const ogranicz = (v, a, b) => Math.min(b, Math.max(a, v));

  /* ================= kto teraz odbiera ================= */
  if (par.has('czas')) sessionStorage.setItem('sbmpp-czas', par.get('czas'));
  const teraz = () => {
    const c = sessionStorage.getItem('sbmpp-czas');
    return c ? new Date(c) : new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Warsaw' }));
  };
  const GODZ = { 1: [8, 18], 2: [7, 15], 3: [7, 15], 4: [7, 15], 5: [7, 13] };
  const KIEDY = ['w niedzielę', 'w poniedziałek', 'we wtorek', 'w środę', 'w czwartek', 'w piątek', 'w sobotę'];
  const wielkanoc = r => {
    const a = r % 19, b = r / 100 | 0, c = r % 100, d = b >> 2, e = b % 4, g = (8 * b + 13) / 25 | 0, h = (19 * a + b - d - g + 15) % 30;
    const i = c >> 2, k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = (a + 11 * h + 22 * l) / 451 | 0, n = h + l - 7 * m + 114;
    return new Date(r, (n / 31 | 0) - 1, n % 31 + 1);
  };
  const swieto = d => {
    const w = wielkanoc(d.getFullYear()), po = n => new Date(w.getFullYear(), w.getMonth(), w.getDate() + n).toDateString();
    return ['1-1', '1-6', '5-1', '5-3', '8-15', '11-1', '11-11', '12-24', '12-25', '12-26'].includes(`${d.getMonth() + 1}-${d.getDate()}`) || [po(1), po(60)].includes(d.toDateString());
  };
  const dzien = d => (swieto(d) ? undefined : GODZ[d.getDay()]);
  const biuro = d => {
    const h = d.getHours() + d.getMinutes() / 60, g = dzien(d);
    if (g && h >= g[0] && h < g[1]) return { otwarte: true, txt: `Czynne dziś do ${g[1]}:00` };
    for (let i = 0; i < 12; i++) {
      const n = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i), q = dzien(n);
      if (!q || (i === 0 && h >= q[0])) continue;
      return { otwarte: false, od: q[0], dzis: i === 0, txt: `Nieczynne, otwieramy ${i === 0 ? 'dziś' : i === 1 ? 'jutro' : KIEDY[n.getDay()]} o ${q[0]}:00` };
    }
  };
  const TEL = { pog: [['+48817442345', '81 744 23 45'], ['+48600270498', '600 270 498']], biuro: [['+48815328443', '81 532 84 43']] };
  const odswiez = () => {
    const d = teraz(), h = d.getHours() + d.getMinutes() / 60, b = biuro(d), g = dzien(d);
    const pogotowie = !g || h >= 15 || h < 7;
    const kto = pogotowie ? 'Teraz odbiera pogotowie' : b.otwarte ? 'Teraz odbiera biuro, od 15:00 pogotowie' : b.dzis ? `Biuro od ${b.od}:00, pogotowie od 15:00` : 'Biuro już zamknięte, pogotowie od 15:00';
    const krotko = pogotowie ? 'Teraz odbiera pogotowie' : b.otwarte ? 'Teraz odbiera biuro' : b.dzis ? `Biuro od ${b.od}:00` : 'Pogotowie od 15:00';
    const num = !pogotowie && b.otwarte ? TEL.biuro : TEL.pog;
    $$('[data-biuro]').forEach(e => { e.textContent = b.txt; e.classList.toggle('otwarte', b.otwarte); });
    $$('[data-awaria]').forEach(e => { e.textContent = e.dataset.awaria === 'krotko' ? krotko : kto; });
    $$('[data-awaria-numery]').forEach(e => { e.innerHTML = num.map(([t, n]) => `<a href="tel:${t}">${n.replace(/ /g, '\u00a0')}</a>`).join(''); });
    $$('[data-awaria-tel]').forEach(e => { e.href = `tel:${num[0][0]}`; e.textContent = num[0][1]; });
    $$('[data-dni]').forEach(tr => tr.classList.toggle('dzis', !!g && tr.dataset.dni.split(',').includes(String(d.getDay()))));
  };

  /* ================= farba: kolor rozlewa się po rysunku, jak w filmie ================= */
  const N = 64, losy = new Float32Array(N * N);
  for (let i = 0, s = 20251925; i < N * N; i++) { s = s * 16807 % 2147483647; losy[i] = s / 2147483647; }
  const gladki = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), a = x - xi, b = y - yi, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b);
    const p = (i, j) => losy[((yi + j) & 63) * N + ((xi + i) & 63)];
    return (p(0, 0) * (1 - u) + p(1, 0) * u) * (1 - v) + (p(0, 1) * (1 - u) + p(1, 1) * u) * v;
  };
  const szum = (x, y) => .52 * gladki(x, y) + .27 * gladki(x * 2.1 + 9, y * 2.1) + .14 * gladki(x * 4.3, y * 4.3 + 5) + .07 * gladki(x * 9.1 + 3, y * 9.1);
  const plotno = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const okladka = (ctx, im, W, H, fx, fy) => {
    const iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height, s = Math.max(W / iw, H / ih);
    ctx.drawImage(im, (W - iw * s) * fx, (H - ih * s) * fy, iw * s, ih * s);
  };
  /* rysunek ładuje się dopiero wtedy, gdy jest blisko ekranu */
  const kreski = el => { if (!el?.dataset.k) return; el.style.setProperty('--k', `url(${new URL(`assets/domy/${el.dataset.k}-rys${innerWidth < 1000 ? '-m' : ''}.avif`, document.baseURI)})`); el.removeAttribute('data-k'); };
  const wyschnij = el => { el._bilet = null; el._maluje = false; $$(':scope > canvas', el).forEach(c => c.remove()); el.classList.remove('sucha'); };
  async function maluj(el, { x = .5, y = .7, ms = 1500, kolor, obraz } = {}) {
    if (el._maluje || el.classList.contains('sucha')) return;
    el._maluje = true;
    const bilet = el._bilet = {}, koniec = () => { if (el._bilet !== bilet) return; el.classList.add('sucha'); el.classList.remove('sepia'); el._maluje = false; requestAnimationFrame(() => $$(':scope > canvas', el).forEach(c => c.remove())); };
    const img = kolor || obraz ? null : $('img', el);
    if (img) { img.loading = 'eager'; try { await img.decode(); } catch { /* pokaż to, co jest */ } }
    if (el._bilet !== bilet) return;
    const w = el.clientWidth, h = el.clientHeight;
    if (spokojnie || !w) return koniec();
    const sk = Math.min(devicePixelRatio || 1, 2, 1200 / w), W = Math.round(w * sk), H = Math.round(h * sk);
    const c = plotno(W, H), ctx = c.getContext('2d'), warstwa = plotno(W, H), wx = warstwa.getContext('2d');
    /* źródło w kolorze i jego szary podkład */
    const barwa = plotno(W, H), bx = barwa.getContext('2d');
    if (kolor) { bx.fillStyle = kolor; bx.fillRect(0, 0, W, H); } else {
      const [fx, fy] = img ? getComputedStyle(img).objectPosition.split(' ').map(v => parseFloat(v) / 100) : [.5, .5];
      okladka(bx, img || obraz, W, H, fx, fy);
    }
    let podklad = null;
    if (img) {
      podklad = plotno(W, H); const px = podklad.getContext('2d'); px.drawImage(barwa, 0, 0);
      px.globalCompositeOperation = 'saturation'; px.fillStyle = '#808080'; px.fillRect(0, 0, W, H);
      px.globalCompositeOperation = 'multiply'; px.fillStyle = '#b8945f'; px.fillRect(0, 0, W, H);
    }
    /* mapa czasu: kiedy farba dojdzie do danego punktu */
    const gw = 128, gh = Math.max(8, Math.round(gw * h / w)), D = new Float32Array(gw * gh), z = Math.random() * 40;
    let mn = 9, mx = -9;
    for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) {
      const dx = i / gw - x, dy = (j / gh - y) * h / w, v = Math.hypot(dx, dy) * .85 + (szum(i / gw * 5 + z, j / gw * 5) - .5) * .62;
      D[j * gw + i] = v; if (v < mn) mn = v; if (v > mx) mx = v;
    }
    const maska = plotno(gw, gh), sx = maska.getContext('2d'), dane = sx.createImageData(gw, gh), M = .09;
    const zamaluj = (t, zrodlo) => {
      const T = t * (1 + M);
      for (let i = 0; i < D.length; i++) dane.data[i * 4 + 3] = 255 * ogranicz((T - (D[i] - mn) / (mx - mn)) / M, 0, 1);
      sx.putImageData(dane, 0, 0);
      wx.globalCompositeOperation = 'source-over'; wx.clearRect(0, 0, W, H); wx.imageSmoothingQuality = 'high'; wx.drawImage(maska, 0, 0, W, H);
      wx.globalCompositeOperation = 'source-in'; wx.drawImage(zrodlo, 0, 0); ctx.drawImage(warstwa, 0, 0);
    };
    el.prepend(c); if (img) el.append(c);
    const start = performance.now();
    const klatka = t => {
      if (el._bilet !== bilet) return;
      const p = ogranicz((t - start) / ms, 0, 1), e = 1 - (1 - p) ** 1.7;
      ctx.clearRect(0, 0, W, H);
      if (podklad) zamaluj(Math.min(1, e * 1.12 + .1 * Math.min(1, p * 6)), podklad);
      zamaluj(e, barwa);
      if (p < 1) requestAnimationFrame(klatka); else koniec();
    };
    requestAnimationFrame(klatka);
  }
  const gdy = (lista, fn, opcje) => { const o = new IntersectionObserver(w => w.forEach(e => { if (e.isIntersecting) { o.unobserve(e.target); fn(e.target); } }), { root: document, ...opcje }); lista.forEach(e => o.observe(e)); };

  document.addEventListener('DOMContentLoaded', () => {
    odswiez(); setInterval(odswiez, 30000);

    /* ================= nagłówek, menu, arkusze ================= */
    const hdr = $('.hdr'), menu = $('.menu'), mb = $('.menu-btn');
    const ustaw = o => {
      menu.hidden = !o; mb.setAttribute('aria-expanded', o); $('span', mb).textContent = o ? 'Zamknij' : 'Menu';
      document.body.style.overflow = o ? 'hidden' : ''; $('main').inert = o; $('.stopka').inert = o; if (o) hdr.classList.remove('schowany');
    };
    mb.addEventListener('click', () => { if (menu.hidden) scrollTo({ top: Math.min(scrollY, $('.hdr').offsetTop || scrollY), behavior: 'instant' }); ustaw(menu.hidden); });
    const on = $('.onas button'), ol = $('.onas-lista'), onas = o => { ol.hidden = !o; on.setAttribute('aria-expanded', o); };
    on.addEventListener('click', () => onas(ol.hidden));
    document.addEventListener('click', e => { if (!e.target.closest('.onas')) onas(false); });
    document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; if (!menu.hidden) { ustaw(false); mb.focus(); } if (!ol.hidden) { onas(false); on.focus(); } });
    let ost = scrollY;
    addEventListener('scroll', () => { const y = scrollY; if (Math.abs(y - ost) < 6) return; hdr.classList.toggle('schowany', y > ost && y > 160 && menu.hidden); ost = y; }, { passive: true });
    $$('[data-arkusz]').forEach(b => b.addEventListener('click', () => { ustaw(false); $('#' + b.dataset.arkusz).showModal(); }));
    $$('.arkusz').forEach(a => a.addEventListener('click', e => { if (e.target === a || e.target.closest('.zamknij')) a.close(); }));

    /* ================= film i beż, który rozlewa się razem z nim ================= */
    const film = $('.film video'), fb = $('.film-btn');
    const ramki = () => $$('.ramka[data-farba]').forEach(r => maluj(r, { kolor: '#ebe9d2', x: .5, y: 0, ms: 1700 }));
    if (film) {
      if (spokojnie) film.removeAttribute('autoplay');
      const stan = () => { fb.classList.toggle('jeszcze', film.ended); fb.classList.toggle('graj', film.paused && !film.ended); fb.textContent = film.ended ? 'Odtwórz film jeszcze raz' : film.paused ? 'Odtwórz film' : 'Zatrzymaj film'; };
      ['play', 'pause', 'ended'].forEach(z => film.addEventListener(z, stan)); stan();
      fb.addEventListener('click', () => { if (film.ended) film.currentTime = 0; film.paused || film.ended ? film.play() : film.pause(); });
      setTimeout(ramki, spokojnie ? 0 : 1500);
    } else setTimeout(ramki, spokojnie ? 0 : 250);

    /* ================= sto lat na jednym pasku ================= */
    const tasma = $('.tasma');
    if (tasma) {
      const kl = $$('.klatka', tasma), poz = kl.map(k => +k.dataset.poz), suwak = $('.lata input'), postep = $('.lata .postep');
      let ktora = -1, czas = 0, widac = false, blisko = false;
      const dociagnij = () => { if (blisko) [ktora - 1, ktora, ktora + 1, ktora + 2].forEach(n => { const r = kl[n] && $('.rys', kl[n]); if (r) { kreski(r); if (n < ktora + 2) $('img', r).loading = 'eager'; } }); };
      const srodek = i => kl[i].offsetLeft - (tasma.clientWidth - kl[i].offsetWidth) / 2;
      const idz = (i, plynnie = true) => tasma.scrollTo({ left: srodek(ogranicz(i, 0, kl.length - 1)), behavior: plynnie && !spokojnie ? 'smooth' : 'instant' });
      const pokaz = (i, x, y) => {
        const k = kl[i], r = $('.rys', k);
        clearTimeout(czas); if (r && widac) czas = setTimeout(() => maluj(r, { x: x ?? .5, y: y ?? .75, ms: 1400 }), x == null ? 160 : 0);
      };
      const aktywuj = i => {
        if (i === ktora) return;
        ktora = i; dociagnij();
        kl.forEach((k, n) => {
          k.classList.toggle('on', n === i); k.classList.toggle('przed', n < i); k.tabIndex = n === i ? 0 : -1;
          const r = $('.rys', k); if (!r || n === i) return;
          if (r._maluje || r.classList.contains('sucha')) wyschnij(r);
          r.classList.toggle('sepia', n < i);
        });
        const d = kl[i].dataset;
        $('[data-p-nazwa]').textContent = d.nazwa; $('[data-p-rok]').textContent = i ? d.rok : ''; $('[data-p-txt]').textContent = d.txt; $('[data-p-link]').href = d.href;
        suwak.setAttribute('aria-valuetext', `${d.nazwa}, ${d.rok}`);
        pokaz(i);
      };
      const zgraj = () => {
        const krok = kl[1].offsetLeft - kl[0].offsetLeft, f = ogranicz(tasma.scrollLeft / krok, 0, kl.length - 1), i = Math.floor(f), r = poz[i] + ((poz[i + 1] ?? poz[i]) - poz[i]) * (f - i);
        if (!suwak._trzymany) suwak.value = r;
        postep.style.width = `${(+suwak.value - 1925) / 76 * 100}%`;
        aktywuj(Math.round(f));
      };
      let klatkaCzeka = 0;
      tasma.addEventListener('scroll', () => { klatkaCzeka ||= requestAnimationFrame(() => { klatkaCzeka = 0; zgraj(); }); }, { passive: true });
      const najblizsza = r => poz.reduce((n, p, i) => (Math.abs(p - r) < Math.abs(poz[n] - r) ? i : n), 0);
      suwak.addEventListener('input', () => {
        suwak._trzymany = true; tasma.classList.add('ciagnie');
        const r = +suwak.value; let i = poz.findIndex((p, n) => r >= p && r <= (poz[n + 1] ?? 9999)); if (i < 0) i = 0;
        const u = poz[i + 1] ? (r - poz[i]) / (poz[i + 1] - poz[i]) : 0; tasma.scrollLeft = srodek(i) + (srodek(Math.min(i + 1, kl.length - 1)) - srodek(i)) * u;
      });
      suwak.addEventListener('change', () => { suwak._trzymany = false; tasma.classList.remove('ciagnie'); idz(najblizsza(+suwak.value)); });
      suwak.addEventListener('keydown', e => {
        const k = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
        if (k) { e.preventDefault(); idz(ktora + k); } else if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); idz(e.key === 'Home' ? 0 : kl.length - 1); }
      });
      /* przeciąganie myszą i dotknięcie rysunku */
      let od = null, ruch = 0;
      tasma.addEventListener('pointerdown', e => { ruch = 0; if (e.pointerType === 'mouse' && e.button === 0) od = { x: e.clientX, l: tasma.scrollLeft }; });
      addEventListener('pointermove', e => { if (!od) return; ruch = Math.max(ruch, Math.abs(e.clientX - od.x)); if (ruch > 5) { tasma.classList.add('ciagnie'); tasma.scrollLeft = od.l - (e.clientX - od.x); } });
      addEventListener('pointerup', () => { if (!od) return; od = null; if (ruch > 5) { tasma.classList.remove('ciagnie'); idz(ktora); } });
      kl.forEach((k, i) => k.addEventListener('click', e => {
        if (ruch > 5) return;
        if (i !== ktora) return idz(i);
        const r = $('.rys', k); if (!r || !e.detail) return;
        const b = r.getBoundingClientRect(); wyschnij(r); pokaz(i, (e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height);
      }));
      const ustawStart = () => { tasma.scrollLeft = srodek(ktora < 0 ? 1 : ktora); zgraj(); };
      ustawStart(); addEventListener('resize', ustawStart);
      gdy([tasma], () => { blisko = true; dociagnij(); }, { rootMargin: '900px 0px' });
      gdy([tasma], () => { widac = true; pokaz(ktora); }, { threshold: .45 });
    }

    /* ================= pojedyncze rysunki: kontakt, strefa, oś czasu ================= */
    gdy($$('.rys').filter(r => !r.closest('.tasma')), kreski, { rootMargin: '800px 0px' });
    gdy($$('.rys').filter(r => !r.closest('.tasma, .zas-karta')), r => maluj(r, { x: .25 + Math.random() * .5, y: .85, ms: 1600 }), { threshold: .3, rootMargin: '0px 0px -14% 0px' });
    const plan = $('.plan');
    if (plan) gdy([plan], () => {
      const svg = $('.mapa', plan), vb = svg.viewBox.baseVal, w = svg.clientWidth, h = svg.clientHeight, k = Math.min(devicePixelRatio || 1, 2), s = Math.max(w / vb.width, h / vb.height) * k;
      const c = plotno(w * k, h * k), x = c.getContext('2d');
      x.setTransform(s, 0, 0, s, c.width / 2 - (vb.x + vb.width / 2) * s, c.height / 2 - (vb.y + vb.height / 2) * s);
      $$('.zi, .pb, .wn', svg).forEach(p => { x.globalAlpha = p.classList.contains('zi') ? .75 : 1; x.fillStyle = getComputedStyle(p).fill; x.fill(new Path2D(p.getAttribute('d'))); });
      maluj(plan, { obraz: c, x: .62, y: .7, ms: 2200 });
    }, { threshold: .35 });

    /* ================= oś czasu ================= */
    const os = $('.os');
    if (os) {
      const linia = $('.tor i', os); let cz = 0;
      const rusz = () => { cz = 0; const r = os.getBoundingClientRect(); linia.style.height = `${ogranicz(innerHeight * .62 - r.top, 0, r.height)}px`; };
      addEventListener('scroll', () => { cz ||= requestAnimationFrame(rusz); }, { passive: true }); rusz();
    }

    /* ================= mapa domów, która rośnie ================= */
    const zas = $('.zasoby');
    if (zas) {
      const svg = $('.mapa', zas), nd = $$('.nd', svg), licz = $('.rok-licznik', zas), karta = $('.zas-karta', zas), rys = $('.rys', karta);
      const kadruj = () => {
        if (innerWidth >= 1000) return svg.setAttribute('viewBox', '150 90 1330 790');
        const r = svg.clientWidth / svg.clientHeight, h = Math.max(620, 470 / r), w = h * r; svg.setAttribute('viewBox', `${979 - w / 2} ${533 - h / 2} ${w} ${h}`);
      };
      kadruj(); addEventListener('resize', kadruj);
      const wybierz = (id, nazwa, rok, maluje = true) => {
        nd.forEach(n => n.classList.toggle('ten', n.dataset.id === id));
        $('[data-m-nazwa]', karta).textContent = nazwa; $('[data-m-rok]', karta).textContent = rok; $('[data-m-link]', karta).href = `#${id}`;
        const wzor = $(`#${id} .rys`); kreski(wzor); wyschnij(rys); rys.style.setProperty('--k', wzor.style.getPropertyValue('--k')); rys.style.setProperty('--f', wzor.style.getPropertyValue('--f'));
        const im = $('img', rys), zr = $('img', wzor); im.srcset = zr.srcset; im.src = zr.getAttribute('src'); im.alt = nazwa; if (maluje) maluj(rys, { ms: 1200 });
      };
      const zNd = n => wybierz(n.dataset.id, n.getAttribute('aria-label').split(',')[0], n.dataset.rok);
      svg.addEventListener('click', e => {
        const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
        const [n, d] = nd.reduce((a, x) => { const o = Math.hypot(x.dataset.x - p.x, x.dataset.y - p.y); return o < a[1] ? [x, o] : a; }, [null, 70]);
        if (n) { dokoncz(); zNd(n); }
      });
      svg.addEventListener('keydown', e => { const n = e.target.closest('.nd'); if (n && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); dokoncz(); zNd(n); } });
      $$('.dalej button', zas).forEach(b => b.addEventListener('click', () => { wybierz(b.dataset.id, b.textContent, b.dataset.rok); if (innerWidth < 1000) karta.scrollIntoView({ block: 'center', behavior: spokojnie ? 'instant' : 'smooth' }); }));
      let bieg = 0;
      const dokoncz = () => { bieg++; nd.forEach(n => n.classList.add('jest')); licz.textContent = '2000'; };
      const rosnij = () => {
        const t0 = performance.now(), ten = ++bieg; nd.forEach(n => n.classList.remove('jest', 'ten'));
        const f = t => {
          if (ten !== bieg) return;
          const p = ogranicz((t - t0) / 4200, 0, 1), r = Math.floor(1925 + 75 * p); licz.textContent = r;
          nd.forEach(n => { if (+n.dataset.rok <= r) n.classList.add('jest'); });
          if (p < 1) requestAnimationFrame(f); else dokoncz();
        };
        requestAnimationFrame(f);
      };
      $('.powtorz', zas).addEventListener('click', () => (spokojnie ? dokoncz() : rosnij()));
      gdy([svg], () => { spokojnie ? dokoncz() : rosnij(); maluj(rys, { ms: 1400 }); }, { threshold: .4 });
    }

    /* ================= podgląd zdjęcia ================= */
    const pg = $('.podglad');
    if (pg) {
      const lista = $$('[data-zoom]'); let i = 0;
      const pokaz = n => {
        i = (n + lista.length) % lista.length; const z = lista[i];
        $('.duze img', pg).src = z.dataset.zoom; $('.duze img', pg).alt = z.dataset.opis; $('header b', pg).textContent = z.dataset.opis; $('footer span', pg).textContent = `${i + 1} z ${lista.length}`;
      };
      lista.forEach((z, n) => z.addEventListener('click', () => { pokaz(n); pg.showModal(); }));
      pg.addEventListener('click', e => { const b = e.target.closest('button'); if (b?.dataset.krok) pokaz(i + +b.dataset.krok); else if (b) pg.close(); });
      pg.addEventListener('keydown', e => { if (e.key === 'ArrowRight') pokaz(i + 1); if (e.key === 'ArrowLeft') pokaz(i - 1); });
      pg.addEventListener('close', () => lista[i].focus());
    }

    /* ================= dokumenty ================= */
    const szukaj = $('#szukaj');
    if (szukaj) {
      const norm = t => t.toLowerCase().replace(/ł/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
      szukaj.addEventListener('input', () => {
        const slowa = norm(szukaj.value).split(/\s+/).filter(Boolean); let razem = 0;
        $$('.docs').forEach(sek => {
          let n = 0;
          $$('.doc', sek).forEach(li => { const ok = slowa.every(s => norm(li.textContent).includes(s)); li.hidden = !ok; n += ok; });
          const st = $('.stare', sek); if (st) { st.hidden = slowa.length > 0 && !$$('.doc:not([hidden])', st).length; st.open = slowa.length > 0 && !st.hidden; }
          sek.hidden = !n; razem += n;
        });
        $('.brak').hidden = razem > 0; $('.brak b').textContent = szukaj.value;
      });
    }

    /* ================= formularz ================= */
    const form = $('.form');
    if (form) {
      const kom = { nazwa: 'Wpisz imię i nazwisko.', email: 'Wpisz adres e-mail, na przykład jan.kowalski@poczta.pl.', temat: 'Wpisz temat wiadomości.', wiadomosc: 'Napisz, w jakiej sprawie się kontaktujesz.' };
      const sprawdz = el => { const zle = !el.checkValidity(); el.setAttribute('aria-invalid', zle); $(`#${el.id}-blad`).textContent = zle ? kom[el.id] : ''; return zle; };
      form.noValidate = true;
      form.addEventListener('submit', e => { e.preventDefault(); const zle = $$('input,textarea', form).filter(sprawdz); if (zle.length) return zle[0].focus(); const w = $('.wyslane'); form.hidden = true; w.hidden = false; w.focus(); });
      form.addEventListener('input', e => { if (e.target.getAttribute('aria-invalid') === 'true') sprawdz(e.target); });
    }
  });
})();
