// REQ-12, REQ-14 — Bộ dựng trang tĩnh (ADR-004): data/*.js → _site/ (mỗi trang một index.html có sẵn nội dung + meta SEO).
// Chạy: npm run build   (không cần gói npm nào)
import fs from "node:fs";
import path from "node:path";
import { ROOT, loadSD, layout, iconScript, esc } from "./lib/site.mjs";
import home from "./pages/home.mjs";
import library from "./pages/library.mjs";
import recordings from "./pages/recordings.mjs";
import artisans from "./pages/artisans.mjs";
import dictionary from "./pages/dictionary.mjs";
import quiz from "./pages/quiz.mjs";
import map from "./pages/map.mjs";
import faq from "./pages/faq.mjs";
import posts from "./pages/posts.mjs";
import account from "./pages/account.mjs";
import { wordLocked, REGIONS } from "./pages/parts.mjs";
import misc from "./pages/misc.mjs";

const OUT = path.join(ROOT, "_site");
const SD = loadSD();
const cfg = SD.config;
const BASE = new URL(cfg.siteUrl).pathname; // "/" (trước ADR-008: "/sandiu/")

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

/* 1. Tệp tĩnh */
const COPY = ["assets", "data", "media", "tools", "print.html", ".nojekyll", "tests/e2e.html"];
for (const c of COPY) {
  const src = path.join(ROOT, c);
  if (fs.existsSync(src)) fs.cpSync(src, path.join(OUT, c), { recursive: true });
}
/* Icon cho JS phía trình duyệt */
const CLIENT_ICONS = ["play", "pause", "skip-back", "skip-forward", "repeat", "repeat-1", "rotate-ccw", "volume-2", "snail", "check", "circle-check",
  "circle-x", "x", "arrow-right", "trophy", "target", "puzzle", "music", "users", "shuffle", "map-pin", "navigation", "external-link", "info",
  "library", "message-circle-question", "headphones", "list-music", "book-a", "gamepad-2", "award", "clock", "copy", "download", "triangle-alert", "search", "file-text",
  "pencil", "video", "scroll-text", "house", "sprout", "heart", "flower-2"];
fs.writeFileSync(path.join(OUT, "assets/js/icons.js"), "/* Sinh tự động bởi scripts/build.mjs — icon Lucide (ISC) */\n" + iconScript(CLIENT_ICONS) + "\n");

/* 2. Trang */
const pages = [home, library, recordings, artisans, dictionary, quiz, map, faq, posts, account, misc].flatMap((m) => m(SD));
const seen = new Set();
for (const p of pages) {
  if (seen.has(p.path)) throw new Error("Trùng đường dẫn: " + p.path);
  seen.add(p.path);
  const file = p.file ? path.join(OUT, p.file) : path.join(OUT, p.path, "index.html");
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, layout(SD, p));
}

/* 2b. Trang vùng không còn bài (v2.9.1): giữ địa chỉ cũ, chuyển về Kho làn điệu */
for (const r of REGIONS) {
  const p = `lan-dieu/${r.id}/`;
  if (seen.has(p)) continue;
  fs.mkdirSync(path.join(OUT, p), { recursive: true });
  fs.writeFileSync(path.join(OUT, p, "index.html"), `<!DOCTYPE html><html lang="vi"><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=../"><title>Kho làn điệu</title><a href="../">Kho làn điệu Soọng Cô</a></html>\n`);
}

/* 3. Chỉ mục tìm kiếm ô tìm kiếm đầu trang */
const idx = [];
for (const p of pages) if (!p.noindex && p.path !== "") idx.push({ t: p.title, u: p.path, k: "Trang", d: p.description.slice(0, 110) });
for (const s of SD.songs) idx.push({ t: s.title, u: `bai-hat/${s.id}/`, k: "Bài hát", d: s.parts[0].lines[0].pa, x: SD.util.songLines(s).map((l) => l.pa + " " + l.vn).join(" ") });
for (const e of SD.dictionary) idx.push({ t: e.word, u: `tu-dien/#tu-${encodeURIComponent(SD.util.fold(e.word).replace(/ /g, "-"))}`, k: "Từ điển", d: wordLocked(SD, e) ? "Mở khóa để xem nghĩa" : e.mean, x: (e.variants || []).join(" ") });
for (const a of SD.artisans || []) idx.push({ t: a.name, u: `nghe-nhan/#${a.id}`, k: "Nghệ nhân", d: a.role });
for (const v of SD.teamVideos || []) idx.push({ t: v.title, u: `ghi-am/#v-${v.id}`, k: "Video", d: v.content });
for (const v of SD.videos || []) idx.push({ t: v.title, u: `ghi-am/#v-${v.id}`, k: "Video", d: v.region });
for (const p of SD.places) if (p.tour) idx.push({ t: SD.tours[p.tour].title, u: "ban-do/#tham-quan-360", k: "Tham quan 360°", d: SD.tours[p.tour].intro[0] });
for (const k of SD.knowledge) idx.push({ t: k.q[0], u: `hoi-dap/#${k.id}`, k: "Hỏi đáp", d: k.a.slice(0, 110), x: k.kw.join(" ") });
fs.writeFileSync(path.join(OUT, "assets/js/search-index.js"), "/* Sinh tự động — scripts/build.mjs */\nwindow.SD=window.SD||{};SD.searchIndex=" + JSON.stringify(idx) + ";\n");

/* 4. SEO: sitemap, robots */
const today = new Date().toISOString().slice(0, 10);
const urls = pages.filter((p) => !p.noindex && !p.file).map((p) => `  <url><loc>${esc(cfg.siteUrl + p.path)}</loc><lastmod>${today}</lastmod><priority>${p.path === "" ? "1.0" : p.priority || "0.7"}</priority></url>`);
fs.writeFileSync(path.join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: ${BASE}tests/\nDisallow: ${BASE}tools/\nDisallow: ${BASE}tim-kiem/\n\nSitemap: ${cfg.siteUrl}sitemap.xml\n`);

console.log(`Đã dựng ${pages.length} trang → _site/ (${urls.length} URL trong sitemap)`);
