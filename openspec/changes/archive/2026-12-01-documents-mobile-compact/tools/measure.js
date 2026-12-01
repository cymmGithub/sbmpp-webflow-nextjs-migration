// Page-side measurement for /dokumenty. Installed via Runtime.evaluate, returns JSON.
async () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  document.querySelectorAll("img").forEach((i) => { i.loading = "eager"; });
  window.scrollTo(0, document.documentElement.scrollHeight);
  await sleep(300);
  window.scrollTo(0, 0);
  await Promise.all([...document.images].map((i) =>
    i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; })));
  await document.fonts.ready;
  await sleep(400);

  const vw = window.innerWidth;
  const de = document.documentElement;
  const r2 = (n) => Math.round(n * 100) / 100;
  const box = (el) => {
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { w: r2(r.width), h: r2(r.height) };
  };
  const visible = (el) => {
    if (!el) return false;
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    return cs.display !== "none" && cs.visibility !== "hidden" && r.width > 0 && r.height > 0;
  };

  const container = document.querySelector('[class*="documentsGrid"], [class*="documentsList"]');
  const isGrid = /documentsGrid/.test(container.className);
  const cards = [...container.children];
  const decoded = new Map();
  async function decodedWidth(src) {
    if (!src) return null;
    if (!decoded.has(src)) {
      decoded.set(src, (async () => {
        try {
          const blob = await (await fetch(src)).blob();
          const bmp = await createImageBitmap(blob);
          return { w: bmp.width, h: bmp.height, type: blob.type, bytes: blob.size };
        } catch (e) { return { error: String(e) }; }
      })());
    }
    return decoded.get(src);
  }

  const perCard = [];
  for (const card of cards) {
    const title = card.querySelector("h2");
    const desc = card.querySelector("p");
    const fmt = card.querySelector('[class*="documentFormat"]');
    const dl = card.querySelector("a[download]");
    const btn = card.querySelector("button");
    const img = card.querySelector("img");
    // preview hit-test at the thumbnail centre (scroll it into view first)
    img.scrollIntoView({ block: "center" });
    await sleep(30);
    const ir = img.getBoundingClientRect();
    const hit = document.elementFromPoint(ir.left + ir.width / 2, ir.top + ir.height / 2);
    const hitButton = hit && hit.closest("button");
    const previewButtons = [...card.querySelectorAll("button")].filter(visible);
    const cs = desc ? getComputedStyle(desc) : null;
    perCard.push({
      h: r2(card.getBoundingClientRect().height),
      title: title.textContent,
      titleTruncated: title.scrollHeight > title.clientHeight + 1 || title.scrollWidth > title.clientWidth + 1,
      titleVisible: visible(title),
      descColor: cs && cs.color,
      descLines: desc ? Math.round(desc.getBoundingClientRect().height / parseFloat(cs.lineHeight)) : null,
      descClamped: desc ? desc.scrollHeight > desc.clientHeight + 1 : null,
      format: fmt && visible(fmt) ? fmt.textContent : null,
      download: dl && visible(dl) ? { href: dl.getAttribute("href"), ...box(dl) } : null,
      previewControls: previewButtons.map((b) => ({ label: b.getAttribute("aria-label") || b.textContent, ...box(b) })),
      thumbHitIsPreview: !!hitButton && card.contains(hitButton),
      img: { ...box(img), currentSrc: img.currentSrc.replace(location.origin, ""), sizes: img.getAttribute("sizes") },
    });
  }
  window.scrollTo(0, 0);
  for (const c of perCard) c.img.decoded = await decodedWidth(c.img.currentSrc);

  const overflow = [];
  for (const el of document.querySelectorAll("body *")) {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.right > vw + 0.5) {
      overflow.push(`${el.tagName.toLowerCase()}.${String(el.className).slice(0, 60)} right=${r2(r.right)}`);
    }
  }
  const hs = perCard.map((c) => c.h);
  const cr = container.getBoundingClientRect();
  return {
    view: isGrid ? "grid" : "list",
    innerWidth: vw,
    dpr: devicePixelRatio,
    scrollHeight: de.scrollHeight,
    scrollWidth: de.scrollWidth,
    cardCount: cards.length,
    containerHeight: r2(cr.height),
    chromeHeight: r2(de.scrollHeight - cr.height),
    cardH: { min: Math.min(...hs), max: Math.max(...hs), avg: r2(hs.reduce((a, b) => a + b, 0) / hs.length) },
    overflowCount: overflow.length,
    overflow: overflow.slice(0, 10),
    cards: perCard,
  };
}
