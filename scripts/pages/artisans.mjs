// REQ-17 — Kho nghệ nhân: tiểu sử từ nguồn công bố (không đăng ảnh chân dung khi chưa được phép — ADR-005).
import { esc, icon, breadcrumbs, sourceLine, badge, photo, credit } from "../lib/site.mjs";
import { pick } from "./parts.mjs";
import { initials } from "./home.mjs";

export default function artisans(SD) {
  const R = "../";
  const crumbs = [{ label: "Trang chủ", path: "" }, { label: "Nghệ nhân", path: "nghe-nhan/" }];
  const bg = pick(SD, ["costume", "people", "tea-2", "landscape"]);
  const list = SD.artisans || [];
  const body = `
<section class="page-hero${bg ? " has-img" : ""}">${bg ? `<div class="bg">${photo(SD, bg, { rel: R })}</div>` : ""}
  <div class="wrap">${breadcrumbs(crumbs, R)}<span class="eyebrow" style="color:#f0b39f">Những người giữ lửa</span><h1>Kho nghệ nhân Soọng Cô Nam Hòa</h1>
  <p>Những nghệ nhân đã sưu tầm, ghi chép, truyền dạy làn điệu Soọng Cô cho thế hệ sau — theo thông tin báo chí và cổng thông tin xã đã công bố.</p></div>
  ${bg ? credit(SD.photos[bg]) : ""}
</section>
<section class="band tight"><div class="wrap">
  <div class="grid g2">${list.map((a) => {
    const songs = (a.songs || []).map((id) => SD.songs.find((s) => s.id === id)).filter(Boolean);
    return `<article class="card artisan" id="${a.id}">
      <div class="mono" aria-hidden="true">${esc(initials(a.name))}</div>
      <div><h2 style="font-size:26px;margin-bottom:2px">${esc(a.name)}</h2><div class="role">${esc(a.role)}</div>
      <div class="place">${icon("map-pin")} ${esc(a.place)}${a.born ? ` · sinh năm ${a.born}` : ""}</div>
      <ul>${a.facts.map((f) => `<li>${esc(f)}</li>`).join("")}</ul>
      ${a.quote ? `<blockquote>“${esc(a.quote)}”</blockquote>` : ""}
      ${songs.length ? `<p>${icon("music")} Bài đã có lời: ${songs.map((s) => `<a href="${R}bai-hat/${s.id}/">${esc(s.title)}</a>`).join(", ")}</p>` : ""}
      ${badge(SD, a.status)}${sourceLine(SD, a.source)}</div></article>`;
  }).join("")}</div>
  <div class="notice info" style="margin-top:28px">${icon("info")}<div><p>Ảnh chân dung nghệ nhân chỉ được đăng khi có sự đồng ý của nghệ nhân và người chụp. Thầy cô, các em có thể chụp ảnh, ghi âm nghệ nhân (khi được phép) và <a href="${R}dong-gop/">gửi cho dự án</a>. Thông tin chưa thống nhất giữa các nguồn được ghi rõ để cùng xác minh.</p></div></div>
</div></section>`;
  return [{
    path: "nghe-nhan/", title: "Nghệ nhân hát Soọng Cô ở Nam Hòa",
    description: "Nghệ nhân Soọng Cô xã Nam Hòa, Thái Nguyên: Trịnh Ngọc Thông, Miêu Thị Nguyệt, Vi Thị Chanh, Hoàng Văn Phúc — tiểu sử, đóng góp và nguồn tư liệu.",
    body, crumbs,
    jsonld: list.map((a) => ({
      "@context": "https://schema.org", "@type": "Person", name: a.name, birthDate: a.born ? String(a.born) : undefined,
      jobTitle: a.role, homeLocation: { "@type": "Place", name: a.place + ", tỉnh Thái Nguyên" },
      knowsAbout: "Hát Soọng Cô (dân ca Sán Dìu)", subjectOf: [].concat(a.source).map((id) => ({ "@type": "CreativeWork", url: SD.sources[id].url, name: SD.sources[id].title }))
    }))
  }];
}
