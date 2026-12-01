// Usage: node textdump.mjs <baseUrl> <outDir> <route> [route...]
// Dumps normalised visible text of the page content (live: body minus Webflow
// nav/footer; local: <main>) per route at 1440x900 with images eager-loaded.
import { chromium } from "playwright-core";
import fs from "node:fs";
import path from "node:path";

const [base, outDir, ...routes] = process.argv.slice(2);
fs.mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({ executablePath: "/usr/bin/google-chrome", headless: true });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();

for (const route of routes) {
  const res = await page.goto(base + route, { waitUntil: "load", timeout: 90000 });
  await page.evaluate(async () => {
    document.querySelectorAll("img").forEach((i) => (i.loading = "eager"));
    // Scroll through to fire Webflow IX2 / IntersectionObserver reveals
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    window.scrollTo(0, 0);
    await Promise.all(
      [...document.images].map((img) =>
        img.complete ? null : new Promise((r) => { img.onload = img.onerror = r; setTimeout(r, 8000); })
      )
    );
  });
  await page.waitForTimeout(1500);
  const text = await page.evaluate(() => {
    const main = document.querySelector("main");
    if (main) return main.innerText;
    // Webflow: no <main>; hide nav + footer and read the body
    const hide = document.querySelectorAll(".nav-bar, .footer-section, [role=banner]");
    hide.forEach((el) => (el.style.display = "none"));
    const t = document.body.innerText;
    hide.forEach((el) => (el.style.display = ""));
    return t;
  });
  const norm = text
    .replace(/\u00a0/g, " ")
    .replace(/[\u200b\u200c\u200d\ufeff]/g, "")
    .split("\n")
    .map((l) => l.replace(/\s+/g, " ").trim())
    .filter(Boolean)
    .join("\n");
  const name = route === "/" ? "_home" : route.replace(/^\//, "").replace(/\//g, "__");
  fs.writeFileSync(path.join(outDir, name + ".txt"), norm + "\n");
  console.log(`${res.status()} ${route} -> ${name}.txt (${norm.split("\n").length} lines)`);
}
await browser.close();
