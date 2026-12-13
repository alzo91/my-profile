/**
 * Generates the Open Graph images (1200×630) from the built site, so they match the hero:
 *   npm run build && node scripts/og-images.mjs   → public/og/og-<locale>.png
 * Re-run when the hero copy or illustration changes, then commit the PNGs.
 */
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { chromium } from "@playwright/test";

const root = new URL("../out/", import.meta.url).pathname;
const outDir = new URL("../public/og/", import.meta.url).pathname;
const types = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
};

const server = createServer(async (req, res) => {
  let path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (path.endsWith("/")) path += "index.html";
  try {
    const body = await readFile(join(root, path));
    res
      .writeHead(200, {
        "content-type": types[extname(path)] ?? "application/octet-stream",
      })
      .end(body);
  } catch {
    res.writeHead(404).end();
  }
}).listen(0);
const { port } = server.address();

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  colorScheme: "dark",
  reducedMotion: "reduce",
});

for (const locale of ["pt-br", "en"]) {
  await page.goto(`http://localhost:${port}/${locale}/`, {
    waitUntil: "networkidle",
  });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => {
    const hero = document.getElementById("hero");
    const eyebrow = hero.querySelector(".eyebrow").textContent;
    const name = hero.querySelector("h1").textContent;
    const title = hero.querySelector("h1 + p").textContent;
    const meta = hero.querySelector("p.font-mono").textContent;
    const art = hero.querySelector(".md\\:block svg").cloneNode(true);
    document.body.innerHTML = "";
    document.body.style.cssText =
      "margin:0;width:1200px;height:630px;overflow:hidden";
    const card = document.createElement("div");
    card.style.cssText =
      "box-sizing:border-box;width:1200px;height:630px;padding:64px;display:grid;grid-template-columns:5fr 7fr;gap:40px;align-items:center";
    card.innerHTML = `<div>
      <p class="eyebrow text-accent" style="margin:0 0 20px">${eyebrow}</p>
      <p class="font-display font-bold text-text" style="margin:0;font-size:60px;line-height:1.05;letter-spacing:-0.02em">${name}</p>
      <p class="font-display font-semibold text-accent" style="margin:20px 0 0;font-size:26px;line-height:1.3">${title}</p>
      <p class="font-mono text-muted" style="margin:28px 0 0;font-size:16px">${meta}</p>
    </div><div class="art"></div>`;
    card.querySelector(".art").append(art);
    document.body.append(card);
  });
  await page.screenshot({ path: `${outDir}og-${locale}.png` });
  console.log(`og-${locale}.png`);
}

await browser.close();
server.close();
