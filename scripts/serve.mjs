// REQ-12, REQ-13: máy chủ thử tại máy — phục vụ _site/ dưới đúng đường dẫn của siteUrl (giống GitHub Pages), không cache.
// Chạy: npm run build && npm run serve  →  http://localhost:8080/
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadSD } from "./lib/site.mjs";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "_site");
const PORT = Number(process.env.PORT || 8080);
const BASE = new URL(loadSD().config.siteUrl).pathname;
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".json": "application/json",
  ".xml": "application/xml", ".txt": "text/plain; charset=utf-8", ".mp3": "audio/mpeg", ".m4a": "audio/mp4", ".wav": "audio/wav", ".mp4": "video/mp4", ".webm": "video/webm" };
if (!fs.existsSync(ROOT)) { console.error("Chưa có _site/ — chạy: npm run build"); process.exit(1); }
http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (!p.startsWith(BASE)) { res.writeHead(302, { Location: BASE }); return res.end(); }
  p = p.slice(BASE.length - 1);
  if (p.endsWith("/")) p += "index.html";
  let file = path.join(ROOT, path.normalize(p));
  if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) { res.writeHead(301, { Location: req.url.replace(/\/?$/, "/") }); return res.end(); }
  fs.readFile(file, (err, data) => {
    const send = (code, f, d) => { res.writeHead(code, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream", "Cache-Control": "no-store" }); res.end(d); };
    if (err) return fs.readFile(path.join(ROOT, "404.html"), (e2, d2) => send(404, "x.html", e2 ? "Không tìm thấy" : d2));
    /* Range: trình duyệt cần để tua âm thanh, video (GitHub Pages có sẵn) */
    const m = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || "");
    if (m && +m[1] < data.length) {
      const a = +m[1], b = m[2] ? Math.min(+m[2], data.length - 1) : data.length - 1;
      res.writeHead(206, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream", "Cache-Control": "no-store", "Accept-Ranges": "bytes", "Content-Range": `bytes ${a}-${b}/${data.length}` });
      return res.end(data.subarray(a, b + 1));
    }
    send(200, file, data);
  });
}).listen(PORT, "127.0.0.1", () => console.log(`Đang chạy: http://localhost:${PORT}${BASE}  (kiểm thử: http://localhost:${PORT}${BASE}tests/e2e.html)`));
