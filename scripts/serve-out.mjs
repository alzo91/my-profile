/**
 * Serves the static export in out/ under the same base path the build used
 * (NEXT_PUBLIC_BASE_PATH), like GitHub Pages does. Used by Playwright.
 *   node scripts/serve-out.mjs [port]
 */
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const root = new URL("../out/", import.meta.url).pathname;
const base = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/+$/, "");
const port = Number(process.argv[2] ?? 4173);
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".pdf": "application/pdf",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
  ".txt": "text/plain",
};

async function send(res, status, file) {
  const body = await readFile(join(root, file));
  res
    .writeHead(status, {
      "content-type": types[extname(file)] ?? "application/octet-stream",
    })
    .end(body);
}

createServer(async (req, res) => {
  let path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (base && !path.startsWith(`${base}/`)) return send(res, 404, "404.html");
  path = normalize(path.slice(base.length));
  if (path.endsWith("/")) path += "index.html";
  try {
    await send(res, 200, path);
  } catch {
    await send(res, 404, "404.html").catch(() => res.writeHead(404).end());
  }
}).listen(port, () => console.log(`out/ on http://localhost:${port}${base}/`));
