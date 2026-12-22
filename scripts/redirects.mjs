// REQ-12 — Biến _site/ thành các trang chuyển hướng sang địa chỉ mới (SD.config.siteUrl), ADR-008.
// Chỉ chạy trong GitHub Actions của repo cũ "sandiu", để mã QR và liên kết cũ .../sandiu/... vẫn mở đúng trang.
import fs from "node:fs";
import path from "node:path";
import { ROOT, loadSD, esc } from "./lib/site.mjs";
const OUT = path.join(ROOT, "_site"), NEW = loadSD().config.siteUrl;
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
const files = walk(OUT).filter((f) => f.endsWith(".html")).map((f) => path.relative(OUT, f).split(path.sep).join("/"));
fs.rmSync(OUT, { recursive: true, force: true });
/* Giữ nguyên ?… và #… (liên kết đời đầu dạng #/lan-dieu/… được trang chủ mới xử lý tiếp) */
const page = (url, js) => `<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Trang đã chuyển sang địa chỉ mới</title><link rel="canonical" href="${esc(url)}"><script>location.replace(${js});</script>
<meta http-equiv="refresh" content="1; url=${esc(url)}"></head><body><p>Trang đã chuyển sang <a href="${esc(url)}">${esc(url)}</a></p></body></html>\n`;
for (const f of files) {
  const file = path.join(OUT, f), url = NEW + f.replace(/(^|\/)index\.html$/, "$1");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, f === "404.html" ? page(NEW, `${JSON.stringify(NEW)}+location.pathname.replace(/^\\/[^/]+\\//,"")+location.search+location.hash`)
    : page(url, `${JSON.stringify(url)}+location.search+location.hash`));
}
fs.writeFileSync(path.join(OUT, ".nojekyll"), "");
console.log(`Đã tạo ${files.length} trang chuyển hướng → ${NEW}`);
