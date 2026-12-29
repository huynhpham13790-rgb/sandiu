// REQ-14, REQ-15 — Khung trang dùng chung cho bộ dựng tĩnh (ADR-004): nạp dữ liệu, icon, layout, meta SEO, JSON-LD.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
export const DATA_FILES = ["config", "sources", "songs", "dictionary", "quiz", "places", "knowledge", "artisans", "media"];

/* Nạp data/*.js + tiện ích lõi vào "cửa sổ giả" để dựng trang trong Node */
export function loadSD() {
  const ctx = { console, Math, JSON, Date };
  ctx.window = ctx;
  vm.createContext(ctx);
  for (const f of DATA_FILES) {
    const p = path.join(ROOT, "data", f + ".js");
    if (fs.existsSync(p)) vm.runInContext(fs.readFileSync(p, "utf8"), ctx, { filename: p });
  }
  for (const f of ["assets/js/core.js", "assets/js/song-view.js", "assets/js/pages/dictionary.js", "assets/js/pages/contribute.js"]) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), ctx, { filename: f });
  }
  ctx.SD.icons = new Proxy({}, { get: (_, n) => icon(n) }); /* cho assets/js/song-view.js */
  return ctx.SD;
}

export const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- Icon Lucide (ISC) — chèn thẳng SVG vào HTML ---------- */
const iconCache = {};
export function icon(name, cls = "") {
  if (!iconCache[name]) {
    const p = path.join(ROOT, "assets/vendor/lucide/icons", name + ".svg");
    if (!fs.existsSync(p)) throw new Error("Thiếu icon: " + name);
    iconCache[name] = fs.readFileSync(p, "utf8").replace(/<!--.*?-->\s*/s, "").replace(/\s*\n\s*/g, " ")
      .replace(/class="[^"]*"/, "").replace(/ width="24" height="24"/, "").trim();
  }
  return iconCache[name].replace("<svg", `<svg class="i${cls ? " " + cls : ""}" aria-hidden="true" focusable="false"`);
}
/* Bản đồ icon cho JS phía trình duyệt (trình phát, quiz...) */
export function iconScript(names) {
  const o = {};
  for (const n of names) o[n] = icon(n);
  return "window.SD=window.SD||{};SD.icons=" + JSON.stringify(o) + ";";
}

/* ---------- Đồ họa cách điệu (vẽ tay, không phải ảnh thật — ADR-005) ---------- */
export const LOGO = `<svg class="logo-mark" viewBox="0 0 48 48" aria-hidden="true"><g fill="none" stroke-linejoin="round">
<path d="M24 3 45 24 24 45 3 24Z" stroke="#b8372a" stroke-width="3"/>
<path d="M24 11 37 24 24 37 11 24Z" stroke="#1c2647" stroke-width="2.6"/>
<path d="M24 3v8M24 37v8M3 24h8M37 24h8" stroke="#b8372a" stroke-width="2.6"/></g>
<path d="M24 18 30 24 24 30 18 24Z" fill="#c8962b"/>
<g fill="#b8372a"><circle cx="13.5" cy="13.5" r="2.2"/><circle cx="34.5" cy="13.5" r="2.2"/><circle cx="13.5" cy="34.5" r="2.2"/><circle cx="34.5" cy="34.5" r="2.2"/></g></svg>`;

export const ORNAMENT = `<svg class="orn" viewBox="0 0 64 14" aria-hidden="true"><g fill="none" stroke-width="1.6">
<path d="M8 1 14 7 8 13 2 7Z" stroke="#b8372a"/><path d="M32 1 38 7 32 13 26 7Z" stroke="#2e6b3f"/><path d="M56 1 62 7 56 13 50 7Z" stroke="#b8372a"/>
<path d="M20 3v8M16 7h8M44 3v8M40 7h8" stroke="#c8962b"/></g><g fill="#1c2647"><path d="M8 5 10 7 8 9 6 7Z"/><path d="M32 5 34 7 32 9 30 7Z"/><path d="M56 5 58 7 56 9 54 7Z"/></g></svg>`;

/* ---------- Điều hướng ---------- */
export const NAV = [
  { path: "", label: "Trang chủ", icon: "house" },
  { path: "lan-dieu/", label: "Kho làn điệu", icon: "list-music" },
  { path: "ghi-am/", label: "Thư viện video", short: "Video", icon: "video" },
  { path: "hoc-doi-dap/", label: "Học đối đáp", short: "Học", icon: "gamepad-2" },
  { path: "ban-do/", label: "Bản đồ", icon: "map" },
  { path: "nghe-nhan/", label: "Nghệ nhân", icon: "users" },
  { path: "tu-dien/", label: "Từ điển", icon: "book-a" }
];
export const NAV_MORE = [
  { path: "bai-viet/", label: "Bài viết", icon: "file-text" },
  { path: "tai-khoan/", label: "Tài khoản & nạp tiền", icon: "user-round" },
  { path: "hoi-dap/", label: "Hỏi đáp về Soọng Cô", icon: "message-circle-question" },
  { path: "dong-gop/", label: "Góc đóng góp", icon: "hand-heart" },
  { path: "hoc-lieu/", label: "Mã QR & học liệu in", icon: "qr-code" },
  { path: "nguon/", label: "Nguồn & kiểm định", icon: "library" }
];
const BOTTOM = ["", "lan-dieu/", "ghi-am/", "hoc-doi-dap/"];

/* ---------- Ảnh (ảnh thật có giấy phép, data/media.js) ---------- */
export function photo(SD, key, { rel, cls = "", sizes = "100vw", eager = false, caption = false } = {}) {
  const p = (SD.photos || {})[key];
  if (!p) return "";
  const img = `<img class="${cls}"${p.focus != null ? ` style="object-position:center ${p.focus}%"` : ""} src="${rel}${p.src}" ${p.srcSmall ? `srcset="${rel}${p.srcSmall} 800w, ${rel}${p.src} ${p.w}w" sizes="${sizes}"` : ""} width="${p.w}" height="${p.h}" alt="${esc(p.alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  return caption ? `<figure class="ph">${img}${credit(p)}</figure>` : img;
}
export function credit(p) {
  if (!p) return "";
  if (p.own) return `<figcaption class="credit">${p.caption ? esc(p.caption) + " · " : ""}Ảnh: ${esc(p.author)}</figcaption>`;
  return `<figcaption class="credit">${p.caption ? esc(p.caption) + " · " : ""}Ảnh: <a href="${esc(p.page)}" target="_blank" rel="noopener">${esc(p.author)}</a> · <a href="${esc(p.licenseUrl)}" target="_blank" rel="noopener license">${esc(p.license)}</a></figcaption>`;
}

/* Ghi công ngắn (không liên kết) — ảnh của nhóm không có giấy phép tự do nên chỉ ghi tác giả */
export const creditText = (p) => (p.own ? `Ảnh: ${p.author}` : `${p.author} · ${p.license}`);

/* ---------- JSON-LD ---------- */
export function ld(obj) { return `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`; }
export function breadcrumbLd(SD, crumbs) {
  return {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: SD.config.siteUrl + c.path }))
  };
}
export function breadcrumbs(crumbs, rel) {
  return `<nav class="crumbs" aria-label="Đường dẫn"><ol>${crumbs.map((c, i) => i === crumbs.length - 1
    ? `<li aria-current="page">${esc(c.label)}</li>` : `<li><a href="${rel}${c.path}">${esc(c.label)}</a>${icon("chevron-right")}</li>`).join("")}</ol></nav>`;
}

/* Dòng nguồn có liên kết */
export function sourceLine(SD, ids) {
  ids = [].concat(ids || []).filter(Boolean);
  if (!ids.length) return "";
  return `<p class="src-line">${icon("library")}<span>Nguồn: ${ids.map((id) => {
    const s = SD.sources[id]; if (!s) return esc(id);
    return `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.publisher)}${s.date ? " (" + esc(s.date) + ")" : ""}</a>`;
  }).join("; ")}</span></p>`;
}
export function badge(SD, status) {
  const s = (SD.statusLabels || {})[status]; if (!s) return "";
  return `<span class="badge ${s.tone}" title="${esc(s.hint)}">${esc(s.label)}</span>`;
}

/* ---------- Khung trang ---------- */
export function layout(SD, page) {
  /* Mô tả tối đa ~160 ký tự (Google cắt phần dư) — cắt ở ranh giới từ */
  if (page.description.length > 160) page = { ...page, description: page.description.slice(0, 157).replace(/[\s,.;:–-]+\S*$/, "") + "…" };
  const depth = page.path.split("/").filter(Boolean).length;
  const rel = page.base ? page.base : "../".repeat(depth) || "./";
  const R = rel === "./" ? "" : rel;
  const cfg = SD.config;
  const canonical = cfg.siteUrl + page.path;
  const title = page.path === "" ? `${cfg.siteName} — ${page.title}` : (page.title.length + cfg.siteName.length + 3 <= 70 ? `${page.title} | ${cfg.siteName}` : page.title);
  const ogImg = page.ogImage ? cfg.siteUrl + page.ogImage : cfg.siteUrl + "assets/img/og.jpg";
  const active = (p) => (p === "" ? page.path === "" : page.path.startsWith(p));
  const navLinks = NAV.map((n) => `<a href="${R}${n.path}"${active(n.path) ? ' aria-current="page"' : ""}>${esc(n.label)}</a>`).join("");
  const moreLinks = NAV_MORE.map((n) => `<a href="${R}${n.path}"${active(n.path) ? ' aria-current="page"' : ""}>${icon(n.icon)}<span>${esc(n.label)}</span></a>`).join("");
  const scripts = [...new Set(["assets/js/core.js", "assets/js/icons.js", "assets/js/app.js", "assets/js/assistant.js", "assets/js/video.js", ...(page.scripts || [])])];
  const ldBlocks = [].concat(page.jsonld || []);
  if (page.crumbs) ldBlocks.push(breadcrumbLd(SD, page.crumbs));

  return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(page.description)}">
${page.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${canonical}">`}
<meta name="theme-color" content="#1c2647">
<meta property="og:type" content="${page.ogType || "website"}">
<meta property="og:site_name" content="${esc(cfg.siteName)}">
<meta property="og:locale" content="vi_VN">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${ogImg}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${R}assets/img/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&family=Playfair+Display:wght@600;700;800&display=swap">
<link rel="stylesheet" href="${R}assets/css/site.css">
${(page.styles || []).map((s) => `<link rel="stylesheet" href="${R}${s}">`).join("\n")}
${page.preload || ""}
${ldBlocks.map(ld).join("\n")}
</head>
<body class="${page.bodyClass || ""}" data-root="${R}">
<a class="skip" href="#noi-dung">Bỏ qua tới nội dung</a>
<header class="site-header">
  <div class="wrap hdr">
    <a class="brand" href="${R || "./"}" aria-label="${esc(cfg.brandName)} — Trang chủ">${LOGO}<span class="brand-txt"><strong>${esc(cfg.brandName)}</strong><small>${esc(cfg.tagline)}</small></span></a>
    <nav class="topnav" aria-label="Điều hướng chính">${navLinks}
      <div class="more-dd"><button type="button" class="more-btn" aria-expanded="false" aria-controls="more-menu">Thêm ${icon("chevron-down")}</button>
      <div class="more-menu" id="more-menu" hidden>${moreLinks}</div></div>
    </nav>
    <form class="hsearch" role="search" action="${R}tim-kiem/" data-search>
      <label class="sr" for="q-top">Tìm kiếm</label>
      ${icon("search")}<input id="q-top" name="q" type="search" placeholder="Tìm làn điệu, từ, nghệ nhân…" autocomplete="off">
      <div class="sresults" hidden></div>
    </form>
    <a class="btn-adm" href="${R}quan-tri/" rel="nofollow" data-adm hidden>${icon("pencil")}<span>Quản trị</span></a>
    <button type="button" class="btn-ai" data-open-assistant>${icon("message-circle")}<span>Hỏi trợ lý</span></button>
    <button type="button" class="icon-btn menu-btn" aria-label="Mở menu" aria-expanded="false" aria-controls="drawer">${icon("menu")}</button>
  </div>
  <div class="brocade" aria-hidden="true"></div>
</header>
<div class="drawer" id="drawer" hidden>
  <div class="drawer-panel" role="dialog" aria-label="Menu">
    <div class="drawer-head">${LOGO}<strong>${esc(cfg.brandName)}</strong><button type="button" class="icon-btn" data-close-drawer aria-label="Đóng menu">${icon("x")}</button></div>
    <form class="hsearch in-drawer" role="search" action="${R}tim-kiem/" data-search><label class="sr" for="q-dr">Tìm kiếm</label>${icon("search")}<input id="q-dr" name="q" type="search" placeholder="Tìm làn điệu, từ, nghệ nhân…" autocomplete="off"><div class="sresults" hidden></div></form>
    <nav class="drawer-nav" aria-label="Tất cả trang"><a href="${R}quan-tri/" rel="nofollow" data-adm hidden>${icon("pencil")}<span>Quản trị nội dung</span></a>${NAV.map((n) => `<a href="${R}${n.path}"${active(n.path) ? ' aria-current="page"' : ""}>${icon(n.icon)}<span>${esc(n.label)}</span></a>`).join("")}${moreLinks}</nav>
  </div>
</div>
<main id="noi-dung" class="${page.mainClass || ""}">
${page.body}
</main>
<footer class="site-footer">
  <div class="brocade" aria-hidden="true"></div>
  <div class="wrap">${counters(SD)}</div>
  <div class="wrap foot">
    <div class="foot-brand">${LOGO}<div><strong>${esc(cfg.brandName)}</strong><p>${esc(cfg.tagline)}.</p>${cfg.author ? `<p>Thực hiện: ${esc(cfg.author)}</p>` : ""}${cfg.zalo && cfg.zalo.link ? `<a class="foot-zalo" href="${R}dong-gop/#nhom-zalo">${icon("users")} Vào nhóm Zalo</a>` : ""}</div></div>
    <div><h2>Khám phá</h2>${NAV.slice(1).map((n) => `<a href="${R}${n.path}">${esc(n.label)}</a>`).join("")}</div>
    <div><h2>Tư liệu</h2>${NAV_MORE.map((n) => `<a href="${R}${n.path}">${esc(n.label)}</a>`).join("")}<a href="${R}tools/dong-bo-loi.html">Công cụ đồng bộ lời (giáo viên)</a><a href="${R}quan-tri/" rel="nofollow">Quản trị nội dung</a></div>
    <div><h2>Trung thực nội dung</h2><p>Mọi lời hát, từ ngữ, ảnh và vị trí đều ghi nguồn &amp; nhãn kiểm định. Phiên âm, lời dịch lấy từ tư liệu; chữ Hán phục dựng có gắn nhãn riêng.</p><p class="small">Bản đồ © OpenStreetMap · Icon Lucide (ISC)</p></div>
  </div>
</footer>
<nav class="bottomnav" aria-label="Điều hướng nhanh">
${BOTTOM.map((p) => { const n = NAV.find((x) => x.path === p); return `<a href="${R}${p}"${active(p) ? ' aria-current="page"' : ""}>${icon(n.icon)}<span>${esc(n.short || n.label)}</span></a>`; }).join("")}
<button type="button" class="more-open" aria-controls="drawer" aria-expanded="false">${icon("ellipsis")}<span>Thêm</span></button>
</nav>
<button type="button" class="fab-ai" data-open-assistant aria-label="Hỏi trợ lý Soọng Cô">${icon("message-circle")}</button>
<aside class="assistant" id="assistant" hidden aria-label="Trợ lý hỏi đáp Soọng Cô">
  <div class="as-head"><div class="as-title">${icon("message-circle-question")}<div><strong>Trợ lý Soọng Cô</strong><small>Trả lời từ tư liệu có nguồn · không bịa</small></div></div>
  <button type="button" class="icon-btn" data-close-assistant aria-label="Đóng trợ lý">${icon("x")}</button></div>
  <div class="as-log" id="assistant-log" aria-live="polite"></div>
  <div class="as-suggest" id="assistant-suggest"></div>
  <form class="as-form" id="assistant-form"><label class="sr" for="assistant-input">Câu hỏi</label><input id="assistant-input" autocomplete="off" placeholder="Hỏi về Soọng Cô, trang phục, nghệ nhân…"><button type="submit" aria-label="Gửi">${icon("send")}</button></form>
</aside>
<div class="toast" id="toast" role="status" hidden></div>
${page.inline || ""}
${scripts.map((s) => `<script src="${R}${s}" defer></script>`).join("\n")}
</body>
</html>
`;
}

/* REQ-22: lượt truy cập, lượt tải về ở trang chủ và chân trang (ADR-015) */
export function counters(SD) {
  const d = SD.config.demoStats;
  if (!d || !d.enabled) return "";
  const now = Date.now();
  const v = SD.util.demoCount(d.visits, now).toLocaleString("vi-VN");
  const dl = SD.util.demoCount(d.downloads, now).toLocaleString("vi-VN");
  return `<div class="counters" data-visits="${esc(JSON.stringify(d.visits))}" data-downloads="${esc(JSON.stringify(d.downloads))}">
    <span>${icon("users")}<b data-n="visits">${v}</b> lượt truy cập</span><span>${icon("download")}<b data-n="downloads">${dl}</b> lượt tải về</span></div>`;
}
