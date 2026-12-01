// Private headless Chrome over raw CDP for /dokumenty measurements.
// usage: node cdp.mjs measure   <baseUrl> <phase> <outDir> <evidenceDir>
//        node cdp.mjs hydration <baseUrl> <outJson>
//        node cdp.mjs modal     <baseUrl> <outJson>     (VIEW=list for the list view)
// ONLY='[{"name":..,"width":..,"height":..,"dpr":..,"mobile":true}]' limits measure to those viewports
import { spawn } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync, rmSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const [mode, baseUrl, ...rest] = process.argv.slice(2);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const PAGE = "/dokumenty";

const profile = mkdtempSync(join(tmpdir(), "chrome-profile-"));
const chrome = spawn("google-chrome", [
  "--headless=new", "--remote-debugging-port=0", `--user-data-dir=${profile}`,
  "--no-first-run", "--no-default-browser-check", "--hide-scrollbars", "about:blank",
], { stdio: ["ignore", "ignore", "pipe"] });
console.error("chrome pid", chrome.pid);
const wsUrl = await new Promise((res, rej) => {
  let buf = "";
  chrome.stderr.on("data", (d) => {
    buf += d;
    const m = buf.match(/DevTools listening on (ws:\/\/\S+)/);
    if (m) res(m[1]);
  });
  setTimeout(() => rej(new Error("chrome did not start")), 15000);
});

const ws = new WebSocket(wsUrl);
await new Promise((r) => (ws.onopen = r));
let seq = 0;
const pending = new Map();
const listeners = new Set();
ws.onmessage = (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) {
    const { res, rej } = pending.get(m.id);
    pending.delete(m.id);
    m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result);
  } else listeners.forEach((l) => l(m));
};
const send = (method, params = {}, sessionId) => new Promise((res, rej) => {
  const id = ++seq;
  pending.set(id, { res, rej });
  ws.send(JSON.stringify({ id, method, params, sessionId }));
});
const waitEvent = (method, sessionId, ms = 60000) => new Promise((res, rej) => {
  const t = setTimeout(() => { listeners.delete(l); rej(new Error("timeout " + method)); }, ms);
  const l = (m) => {
    if (m.method === method && m.sessionId === sessionId) { clearTimeout(t); listeners.delete(l); res(m.params); }
  };
  listeners.add(l);
});

async function openPage(vp, { blockJs = false } = {}) {
  const { browserContextId } = await send("Target.createBrowserContext", { disposeOnDetach: true });
  const { targetId } = await send("Target.createTarget", { url: "about:blank", browserContextId });
  const { sessionId: s } = await send("Target.attachToTarget", { targetId, flatten: true });
  await send("Page.enable", {}, s);
  await send("Runtime.enable", {}, s);
  await send("Network.enable", {}, s);
  await send("Network.setCacheDisabled", { cacheDisabled: !process.env.CACHE }, s);
  if (blockJs) await send("Network.setBlockedURLs", { urls: ["*/_next/static/chunks/*"] }, s);
  await send("Emulation.setDeviceMetricsOverride",
    { width: vp.width, height: vp.height, deviceScaleFactor: vp.dpr, mobile: !!vp.mobile }, s);
  if (vp.mobile) await send("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 }, s);
  return { s, close: () => send("Target.disposeBrowserContext", { browserContextId }) };
}
async function navigate(s, url) {
  const loaded = waitEvent("Page.loadEventFired", s);
  await send("Page.navigate", { url }, s);
  await loaded;
  await sleep(1000);
}
async function evaluate(s, expression) {
  const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true }, s);
  if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails));
  return r.result.value;
}
async function fullShot(s, file, format, scale = 1) {
  const reqs = [];
  const l = (m) => { if (m.method === "Network.requestWillBeSent" && m.sessionId === s && m.params.type === "Image") reqs.push(m.params.request.url.replace(/^.*url=/, "")); };
  listeners.add(l);
  setTimeout(() => { listeners.delete(l); if (reqs.length) console.log("  image requests during capture of", file.split("/").pop(), reqs.length, reqs[0]); }, 1500);
  const { cssContentSize: c } = await send("Page.getLayoutMetrics", {}, s);
  const { data } = await send("Page.captureScreenshot", {
    format, ...(format === "webp" ? { quality: 85 } : {}), captureBeyondViewport: true,
    clip: { x: 0, y: 0, width: c.width, height: c.height, scale },
  }, s);
  writeFileSync(file, Buffer.from(data, "base64"));
}
// Resize the viewport to the full page height, wait for images, then take a plain capture.
// Avoids captureBeyondViewport, whose transient resize makes Chrome re-evaluate sizes media
// conditions (it fetched the 599px-branch candidates at 768/1440 mid-capture).
async function tallShot(s, vp, file, format) {
  const { cssContentSize: c } = await send("Page.getLayoutMetrics", {}, s);
  const reqs = [];
  const l = (m) => { if (m.method === "Network.requestWillBeSent" && m.sessionId === s && m.params.type === "Image") reqs.push(m.params.request.url.replace(/^.*url=/, "")); };
  listeners.add(l);
  await send("Emulation.setDeviceMetricsOverride",
    { width: vp.width, height: Math.ceil(c.height), deviceScaleFactor: vp.dpr, mobile: !!vp.mobile }, s);
  await sleep(800);
  await evaluate(s, `Promise.all([...document.images].map((i) => i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; })))`);
  await sleep(300);
  const { data } = await send("Page.captureScreenshot", {
    format, ...(format === "webp" ? { quality: 85 } : {}),
    clip: { x: 0, y: 0, width: c.width, height: c.height, scale: 1 },
  }, s);
  writeFileSync(file, Buffer.from(data, "base64"));
  listeners.delete(l);
  if (reqs.length) console.log("  image requests during tall capture of", file.split("/").pop(), reqs.length, reqs[0]);
  await send("Emulation.setDeviceMetricsOverride",
    { width: vp.width, height: vp.height, deviceScaleFactor: vp.dpr, mobile: !!vp.mobile }, s);
}
async function showList(s) {
  await evaluate(s, `document.querySelector('button[aria-label="Widok listy"]').click()`);
  await sleep(800);
}
async function tap(s, x, y) {
  await send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] }, s);
  await send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] }, s);
  await sleep(500);
}

const VIEWPORTS = [
  { name: "390", width: 390, height: 844, dpr: 3, mobile: true, shot: true },
  { name: "360", width: 360, height: 800, dpr: 3, mobile: true },
  { name: "320", width: 320, height: 568, dpr: 2, mobile: true },
  { name: "599", width: 599, height: 900, dpr: 3, mobile: true },
  { name: "600", width: 600, height: 900, dpr: 2, mobile: true },
  { name: "768", width: 768, height: 1024, dpr: 1, shot: true },
  { name: "768@2", width: 768, height: 1024, dpr: 2 },
  { name: "1440", width: 1440, height: 900, dpr: 1, shot: true },
  { name: "1440@2", width: 1440, height: 900, dpr: 2 },
];

if (process.env.ONLY) VIEWPORTS.splice(0, VIEWPORTS.length, ...JSON.parse(process.env.ONLY));
try {
  if (mode === "measure") {
    const [phase, outDir, evidenceDir] = rest;
    mkdirSync(outDir, { recursive: true });
    const measure = readFileSync(join(here, "measure.js"), "utf8");
    const results = [];
    for (const vp of VIEWPORTS) {
      for (const view of ["grid", "list"]) {
        const { s, close } = await openPage(vp);
        await navigate(s, baseUrl + PAGE);
        if (view === "list") await showList(s);
        const r = await evaluate(s, `(${measure})()`);
        r.vp = vp.name;
        results.push(r);
        console.log(vp.name, view, "h", r.scrollHeight, "sw", r.scrollWidth, "cards", r.cardCount,
          "cardH", JSON.stringify(r.cardH), "chrome", r.chromeHeight, "overflow", r.overflowCount);
        if (vp.shot) {
          const base = `dokumenty-${view}-${vp.name}-${phase}`;
          // lossless at 1 CSS px per px for diffing; webp for evidence (390 is scaled to DPR 1: webp caps at 16383 px)
          if (vp.mobile) {
            await fullShot(s, join(outDir, `${base}.png`), "png", 1 / vp.dpr);
            await fullShot(s, join(evidenceDir, `${base}.webp`), "webp", 1 / vp.dpr);
          } else {
            await tallShot(s, vp, join(outDir, `${base}.png`), "png");
            await tallShot(s, vp, join(evidenceDir, `${base}.webp`), "webp");
          }
          if (!vp.mobile) {
            // second independent take for the noise floor
            const t2 = await openPage(vp);
            await navigate(t2.s, baseUrl + PAGE);
            if (view === "list") await showList(t2.s);
            await evaluate(t2.s, `(${measure})()`);
            await tallShot(t2.s, vp, join(outDir, `${base}-take2.png`), "png");
            await t2.close();
          }
        }
        await close();
      }
    }
    writeFileSync(join(outDir, `measure-${phase}.json`), JSON.stringify(results, null, 2));
  } else if (mode === "hydration") {
    const [outJson] = rest;
    const probe = `(async () => {
      document.querySelectorAll("img").forEach((i) => { i.loading = "eager"; });
      await Promise.all([...document.images].map((i) => i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; })));
      await document.fonts.ready;
      const c = document.querySelector('[class*="documentsGrid"]');
      return { scrollHeight: document.documentElement.scrollHeight,
        rects: [...c.children].map((el) => { const r = el.getBoundingClientRect(); return [Math.round(r.top + scrollY), Math.round(r.left), Math.round(r.width), Math.round(r.height)]; }) };
    })()`;
    const out = {};
    for (const [key, blockJs] of [["ssrNoJs", true], ["hydrated", false]]) {
      const { s, close } = await openPage(VIEWPORTS[0], { blockJs });
      await navigate(s, baseUrl + PAGE);
      out[key] = await evaluate(s, probe);
      await close();
    }
    out.identical = JSON.stringify(out.ssrNoJs) === JSON.stringify(out.hydrated);
    console.log("hydration identical:", out.identical, out.ssrNoJs.scrollHeight, out.hydrated.scrollHeight);
    writeFileSync(outJson, JSON.stringify(out, null, 2));
  } else if (mode === "modal") {
    const [outJson] = rest;
    const results = [];
    const { s, close } = await openPage(VIEWPORTS[0]);
    await navigate(s, baseUrl + PAGE);
    if (process.env.VIEW === "list") await showList(s);
    const LIST = process.env.VIEW === "list" ? "documentsList" : "documentsGrid";
    const n = await evaluate(s, `document.querySelector('[class*="${LIST}"]').children.length`);
    for (const idx of [0, 1, 9, 17, n - 1]) {
      for (const target of ["thumbnail", "previewControl"]) {
        const pt = await evaluate(s, `(() => {
          const card = document.querySelector('[class*="${LIST}"]').children[${idx}];
          const el = ${target === "thumbnail"} ? card.querySelector("img")
            : [...card.querySelectorAll("button")].find((b) => b.getBoundingClientRect().width > 0 && !b.querySelector("img")) || card.querySelector("button");
          el.scrollIntoView({ block: "center" });
          const r = el.getBoundingClientRect();
          const img = card.querySelector("img");
          return { x: r.left + r.width / 2, y: r.top + r.height / 2, expect: decodeURIComponent(new URL(img.currentSrc).searchParams.get("url") || img.getAttribute("src")) };
        })()`);
        await sleep(200);
        await tap(s, pt.x, pt.y);
        const got = await evaluate(s, `(() => {
          const d = document.querySelector('[role="dialog"]');
          if (!d) return null;
          const i = d.querySelector("img");
          return i && decodeURIComponent(new URL(i.currentSrc || i.src).searchParams.get("url") || i.getAttribute("src"));
        })()`);
        const r = { idx, target, expect: pt.expect, modalImage: got, ok: got === pt.expect };
        results.push(r);
        console.log(JSON.stringify(r));
        if (got) {
          await send("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 }, s);
          await send("Input.dispatchKeyEvent", { type: "keyUp", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 }, s);
          await sleep(300);
        }
      }
    }
    await close();
    writeFileSync(outJson, JSON.stringify(results, null, 2));
  }
} finally {
  ws.close();
  chrome.kill("SIGTERM");
  await sleep(500);
  rmSync(profile, { recursive: true, force: true });
}
