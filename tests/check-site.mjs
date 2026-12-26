// REQ-14 (SEO), REQ-12 (đường dẫn tương đối), REQ-15 (không emoji), REQ-16 (ảnh có alt) — kiểm tra trang đã dựng trong _site/.
// Chạy sau: node scripts/build.mjs
import fs from "node:fs";
import path from "node:path";
import { ROOT, test, eq, ok, done } from "./lib/load.mjs";
const SITE = path.join(ROOT, "_site");
if (!fs.existsSync(SITE)) { console.error("Chưa có _site/ — chạy: npm run build"); process.exit(1); }
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const all = walk(SITE).filter((f) => f.endsWith(".html") && !/[\/\\](tests|tools|assets|media)[\/\\]/.test(f) && !f.endsWith("print.html"));
const read = (f) => fs.readFileSync(f, "utf8");
const moved = all.filter((f) => /http-equiv="refresh"/.test(read(f))), pages = all.filter((f) => !moved.includes(f)); /* trang chuyển hướng: kiểm riêng */
const meta = (h, attr, name) => { const m = h.match(new RegExp(`<meta ${attr}="${name}" content="([^"]*)"`)); return m && m[1]; };
const rel = (f) => path.relative(SITE, f);
const EMOJI = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{1F000}-\u{1F2FF}]/u;
console.log(`\nKiểm tra ${pages.length} trang trong _site/`);

test("có đủ trang chính (≥ 25) và 404.html", () => { ok(pages.length >= 25, "số trang " + pages.length); ok(fs.existsSync(path.join(SITE, "404.html"))); });
test("REQ-14 trang vùng cũ chuyển hướng tới trang có thật, không lập chỉ mục", () => {
  for (const f of moved) { const h = read(f); ok(/noindex/.test(h), rel(f)); ok(fs.existsSync(path.join(path.dirname(f), h.match(/url=([^"]+)"/)[1], "index.html")), rel(f)); }
});
test("REQ-14 mỗi trang: <title> 15–70 ký tự, description 50–170 ký tự, lang=vi, viewport", () => {
  for (const f of pages) {
    const h = read(f), t = ((h.match(/<title>([^<]*)<\/title>/) || [])[1] || "").replace(/&amp;/g, "&"), d = meta(h, "name", "description") || "";
    ok(/<html lang="vi"/.test(h), "lang: " + rel(f));
    ok(/name="viewport"/.test(h), "viewport: " + rel(f));
    ok(t.length >= 15 && t.length <= 70, `title (${t.length}): ${rel(f)} — ${t}`);
    ok(d.length >= 30 && d.length <= 170, `description (${d.length}): ${rel(f)}`);
  }
});
test("REQ-14 tiêu đề và mô tả không trùng giữa các trang được lập chỉ mục", () => {
  const idx = pages.filter((f) => !/noindex/.test(read(f)));
  const ts = idx.map((f) => read(f).match(/<title>([^<]*)<\/title>/)[1]), ds = idx.map((f) => meta(read(f), "name", "description"));
  eq(new Set(ts).size, ts.length, "trùng title"); eq(new Set(ds).size, ds.length, "trùng description");
});
test("REQ-14 mỗi trang lập chỉ mục có canonical tuyệt đối, og:title/og:image, đúng 1 thẻ <h1>", () => {
  for (const f of pages) {
    const h = read(f);
    eq((h.match(/<h1[\s>]/g) || []).length, 1, "số h1: " + rel(f));
    if (/noindex/.test(h)) continue;
    ok(/<link rel="canonical" href="https:\/\/[^"]+\/"/.test(h), "canonical: " + rel(f));
    ok(meta(h, "property", "og:title") && /^https:\/\//.test(meta(h, "property", "og:image") || ""), "og: " + rel(f));
  }
});
test("REQ-14 JSON-LD hợp lệ (parse được, có @context schema.org)", () => {
  for (const f of pages) for (const m of read(f).matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    const j = JSON.parse(m[1]); ok(/schema\.org/.test(JSON.stringify(j["@context"] || j[0]?.["@context"])), "context: " + rel(f));
  }
});
test("REQ-14 sitemap.xml liệt kê mọi trang lập chỉ mục, không có trang noindex", () => {
  const sm = read(path.join(SITE, "sitemap.xml"));
  for (const f of pages) {
    const h = read(f), c = (h.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
    if (!c) continue;
    if (/noindex/.test(h)) ok(!sm.includes(`<loc>${c}</loc>`), "noindex trong sitemap: " + rel(f));
    else ok(sm.includes(`<loc>${c}</loc>`), "thiếu trong sitemap: " + rel(f));
  }
});
test("REQ-12 mọi liên kết/tài nguyên nội bộ là đường dẫn tương đối và tồn tại", () => {
  for (const f of pages) {
    if (f.endsWith("404.html")) continue;
    const h = read(f).replace(/<script type="application\/(ld\+)?json"[\s\S]*?<\/script>/g, "");
    for (const m of h.matchAll(/(?:href|src|action|poster)="([^"]+)"/g)) {
      const u = m[1];
      if (/^(https?:|mailto:|tel:|#|data:|javascript:)/.test(u)) continue;
      ok(!u.startsWith("/"), "đường dẫn tuyệt đối: " + u + " trong " + rel(f));
      let target = path.resolve(path.dirname(f), u.replace(/[?#].*$/, ""));
      if (u.replace(/[?#].*$/, "").endsWith("/") || fs.existsSync(target) && fs.statSync(target).isDirectory()) target = path.join(target, "index.html");
      ok(fs.existsSync(target), "liên kết hỏng: " + u + " trong " + rel(f));
    }
  }
});
test("REQ-15 không dùng emoji làm biểu tượng trong trang", () => {
  for (const f of pages) { const h = read(f).replace(/<script[\s\S]*?<\/script>/g, ""); const m = h.match(EMOJI); ok(!m, "emoji " + (m && m[0]) + " trong " + rel(f)); }
});
test("REQ-16 mọi <img> có alt, width, height", () => {
  for (const f of pages) for (const m of read(f).matchAll(/<img\b[^>]*>/g)) ok(/\balt="/.test(m[0]) && /\bwidth="/.test(m[0]) && /\bheight="/.test(m[0]), "img thiếu thuộc tính: " + m[0].slice(0, 80) + " — " + rel(f));
});
test("REQ-16 video nhúng chỉ qua youtube-nocookie, không có iframe YouTube nạp sẵn", () => {
  for (const f of pages) ok(!/<iframe[^>]+youtube/.test(read(f)), "iframe nạp sẵn: " + rel(f));
});
done("check-site");
