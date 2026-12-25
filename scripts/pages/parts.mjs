// REQ-02, REQ-03, REQ-15, REQ-16 — Mảnh giao diện dùng chung khi dựng trang.
import { esc, icon, photo } from "../lib/site.mjs";

/* Ảnh đầu tiên có trong data/media.js trong danh sách khóa */
export function pick(SD, keys) { return keys.find((k) => (SD.photos || {})[k]) || null; }

export const REGIONS = [
  { id: "nam-hoa", name: "Nam Hòa", sub: "Thái Nguyên", test: (s) => !!s.isNamHoa },
  { id: "luc-ngan", name: "Lục Ngạn", sub: "Bắc Giang", test: (s) => /Lục Ngạn/.test(s.region) },
  { id: "chua-ro-noi", name: "Chưa rõ nơi sưu tầm", sub: "", test: (s) => !s.isNamHoa && !/Lục Ngạn/.test(s.region) }
];
export const regionOf = (s) => REGIONS.find((r) => r.test(s));

export const freeLines = (SD, s) => SD.config.pay.enabled ? SD.config.pay.freeLines : Infinity;
/* Bảng lời 3 cột: Chữ gốc – Phiên âm – Dịch nghĩa (REQ-03) */
/* Chữ gốc: "[字]" = chữ chưa chắc (hai lượt phục dựng không trùng nhau) — xem docs/contracts/data.md, ADR-006 */
export const sdHtml = (sd) => esc(sd).replace(/\[([^\]]+)\]/g, '<span class="unsure" title="Chữ chưa chắc">$1</span>');
const RECON_TITLE = "Chữ Hán phục dựng từ phiên âm và lời dịch (không có bản chép tay gốc) — chưa được nghệ nhân kiểm chứng. Chữ mờ gạch chấm là chữ chưa chắc.";
export function lyricTable(SD, song, { interactive = true } = {}) {
  let lines = SD.util.songLines(song);
  const free = freeLines(SD, song); /* REQ-19: các câu sau bị làm mờ; bảng không tương tác (trang chủ) chỉ in phần miễn phí */
  if (!interactive) lines = lines.slice(0, free);
  const recon = lines.some((l) => l.sd && l.sdStatus === "suy-luan");
  let i = 0;
  const rows = [];
  for (const l of lines) {
    if (l.first && l.partLabel) rows.push(`<tr class="part"><td colspan="3">${esc(l.partLabel)}</td></tr>`);
    rows.push(`<tr class="lrow${i >= free ? " locked" : ""}" data-i="${i}"${interactive ? ' tabindex="0"' : ""}>
      <td class="sd${l.sd ? " has" : ""}${l.sdStatus === "suy-luan" ? " recon" : ""}"${l.sdStatus === "suy-luan" ? ` title="${RECON_TITLE}"` : ""} lang="${l.sd ? "zh-Hant" : "vi"}">${l.sd ? sdHtml(l.sd) : "Chữ gốc chờ nghệ nhân số hóa"}</td>
      <td class="pa">${esc(l.pa)}${interactive ? `<button type="button" class="say" data-say="${i}" aria-label="Đọc câu này bằng giọng máy" title="Giọng máy đọc theo chữ quốc ngữ — chỉ tham khảo">${icon("volume-2")}</button>` : ""}</td>
      <td class="vn">${esc(l.vn)}</td></tr>`);
    i++;
  }
  return `<div class="ltable-wrap"><table class="ltable" id="${interactive ? "lyrics" : ""}">
    <thead><tr><th scope="col">Chữ gốc Sán Dìu${recon ? ` <span class="badge warn sd-badge" title="${RECON_TITLE}">phục dựng – chưa kiểm chứng</span>` : ""}</th><th scope="col">Phiên âm Sán Dìu</th><th scope="col">Dịch nghĩa tiếng Việt</th></tr></thead>
    <tbody>${rows.join("")}</tbody></table></div>`;
}

/* Thẻ video YouTube — chỉ nạp khi bấm (youtube-nocookie), ADR-005 */
export function ytFacade(v, { start } = {}) {
  const s = start != null ? start : (v.start || 0);
  return `<div class="yt" data-yt="${esc(v.id)}" data-start="${s}">
    <button type="button" style="background-image:url('https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg')" aria-label="Phát video: ${esc(v.title)}">
      <span class="play">${icon("play")}</span><span class="cap">${esc(v.title)}</span></button></div>`;
}
export function videoCard(SD, v, R = "") {
  const song = v.song && SD.songs.find((s) => s.id === v.song);
  return `<article class="vcard" id="v-${esc(v.id)}">${ytFacade(v)}
    <div class="body"><h3>${esc(v.title)}</h3>
      <p class="meta">${icon("map-pin")} ${esc(v.region)}${v.performers ? " · " + esc(v.performers) : ""}</p>
      ${v.content ? `<p class="small muted" style="margin:0">${esc(v.content)}</p>` : ""}
      <div class="row"><span class="badge info">${icon("video")} ${esc(v.channel)}</span>${v.published ? `<span class="badge info">${esc(v.published)}</span>` : ""}
      ${song ? `<a class="badge ok" href="${R}bai-hat/${song.id}/">Có lời: ${esc(song.title)}</a>` : ""}
      <a class="badge" href="https://www.youtube.com/watch?v=${esc(v.id)}" target="_blank" rel="noopener" style="background:var(--paper);color:var(--navy)">${icon("external-link")} YouTube</a></div>
    </div></article>`;
}
/* Video do nhóm dự án quay — phát thẳng từ media/video/, chỉ tải khi bấm (preload="none"), ADR-007 */
export const mmss = (s) => Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
/* REQ-19: các mục cần mở khóa; mã "hat-<id bài>" hoặc "vid-<id video>" lưu trong Firestore nên không đổi id sau khi đã bán */
export const PAY_JS = ["data/config.js", "assets/js/cloud.js", "assets/js/pay.js"];
export const lockItems = (SD) => [
  ...SD.songs.map((s) => ({ id: "hat-" + s.id, name: s.title, href: `bai-hat/${s.id}/`, src: s.media ? s.media.src : "" })),
  ...(SD.teamVideos || []).map((v) => ({ id: "vid-" + v.id, name: v.title, href: `ghi-am/#v-${v.id}`, src: v.src }))];
export const lockBar = (SD, id, name, src) => SD.config.pay.enabled ? `<div class="lock" data-lock="${esc(id)}" data-name="${esc(name)}" data-src="${esc(src)}"></div>` : "";
/* Từ điển: chỉ số từ đầu tiên xem miễn phí */
export const wordLocked = (SD, e) => SD.config.pay.enabled && SD.dictionary.indexOf(e) >= SD.config.pay.freeWords;
export const wordLockNote = (e) => `<button type="button" class="dict-buy" data-buy="" data-name="${esc(e.word)}">${icon("book-a")} Mở khóa để xem nghĩa</button>`;
export function teamVideoCard(SD, v, R = "") {
  return `<article class="vcard tvcard" id="v-${esc(v.id)}">
    <video class="tv" data-item="vid-${esc(v.id)}"${SD.config.pay.enabled ? ' controlslist="nodownload"' : ""} controls playsinline preload="none" width="${v.w}" height="${v.h}" poster="${R}${esc(v.poster)}" src="${R}${esc(v.src)}" aria-label="${esc(v.title)}"></video>
    <div class="body"><h3>${esc(v.title)}</h3>
      ${v.place ? `<p class="meta">${icon("map-pin")} ${esc(v.place)}</p>` : ""}
      <p class="small muted" style="margin:0">${esc(v.content)}</p>
      <div class="row"><span class="badge red">${icon("video")} Nhóm dự án quay</span><span class="badge info">${icon("clock")} ${mmss(v.seconds)}</span></div>
      ${lockBar(SD, "vid-" + v.id, v.title, R + v.src)}
    </div></article>`;
}
export function teamVideoLd(SD, v) {
  const u = SD.config.siteUrl;
  return { "@context": "https://schema.org", "@type": "VideoObject", name: v.title, description: v.content, thumbnailUrl: u + v.poster,
    uploadDate: v.date, duration: `PT${v.seconds}S`, ...(SD.config.pay.enabled ? { isAccessibleForFree: false, url: u + "ghi-am/#v-" + v.id } : { contentUrl: u + v.src }), publisher: { "@type": "Organization", name: v.author } };
}
export function videoLd(v) {
  return {
    "@context": "https://schema.org", "@type": "VideoObject", name: v.title,
    description: v.content || v.title, thumbnailUrl: `https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`,
    uploadDate: /^\d{4}-\d{2}-\d{2}$/.test(v.published || "") ? v.published : undefined,
    embedUrl: `https://www.youtube-nocookie.com/embed/${v.id}`, contentUrl: `https://www.youtube.com/watch?v=${v.id}`,
    publisher: { "@type": "Organization", name: v.channel }
  };
}

/* Thanh bên chàm (theo trang mẫu): Chủ đề / Địa phương / Tư liệu */
export function songSidebar(SD, R, current) {
  const themeCount = (id) => SD.songs.filter((s) => s.theme === id).length;
  const regionCount = (r) => SD.songs.filter(r.test).length;
  return `<aside class="side" aria-label="Danh mục làn điệu"><div class="side-in">
    <form class="side-search" role="search" action="${R}tim-kiem/"><label class="sr" for="q-side">Tìm làn điệu</label>${icon("search")}<input id="q-side" name="q" type="search" placeholder="Tìm làn điệu…" data-filter-songs></form>
    <h2>Chủ đề</h2>
    <a href="${R}lan-dieu/"${current === "all" ? ' aria-current="page"' : ""}>${icon("list-music")}<span>Tất cả làn điệu</span><span class="count">${SD.songs.length}</span></a>
    ${SD.themes.map((t) => `<a href="${R}lan-dieu/${t.id}/"${current === t.id ? ' aria-current="page"' : ""}>${icon(t.icon)}<span>${esc(t.name)}</span><span class="count">${themeCount(t.id)}</span></a>`).join("")}
    <hr><h2>Địa phương</h2>
    ${REGIONS.filter((r) => regionCount(r)).map((r) => `<a href="${R}lan-dieu/${r.id}/"${current === r.id ? ' aria-current="page"' : ""}>${icon("map-pin")}<span>${esc(r.name)}</span>${r.sub ? `<span class="pill">${esc(r.sub)}</span>` : `<span class="count">${regionCount(r)}</span>`}</a>`).join("")}
    <hr><h2>Tư liệu &amp; học tập</h2>
    <a href="${R}hoc-doi-dap/">${icon("gamepad-2")}<span>Học hát đối đáp</span></a>
    <a href="${R}nghe-nhan/">${icon("users")}<span>Kho nghệ nhân</span></a>
    <a href="${R}ghi-am/">${icon("video")}<span>Thư viện video</span></a>
    <a href="${R}tu-dien/">${icon("book-a")}<span>Từ điển Sán Dìu – Việt</span></a>
    <a href="${R}hoc-lieu/">${icon("printer")}<span>Học liệu in</span></a>
  </div></aside>`;
}
export function themeChips(SD, R, current) {
  return `<nav class="chips mobile-chips" aria-label="Chủ đề">
    <a class="chip" href="${R}lan-dieu/"${current === "all" ? ' aria-current="page"' : ""}>Tất cả</a>
    ${SD.themes.map((t) => `<a class="chip" href="${R}lan-dieu/${t.id}/"${current === t.id ? ' aria-current="page"' : ""}>${icon(t.icon)}${esc(t.name)}</a>`).join("")}
    ${REGIONS.filter((r) => SD.songs.some(r.test)).map((r) => `<a class="chip" href="${R}lan-dieu/${r.id}/"${current === r.id ? ' aria-current="page"' : ""}>${icon("map-pin")}${esc(r.name)}</a>`).join("")}
  </nav>`;
}
export function songCard(SD, s, R) {
  const t = SD.themes.find((x) => x.id === s.theme);
  const hasVideo = !!s.media || (SD.videos || []).some((v) => v.song === s.id);
  const img = s.photo && SD.photos[s.photo];
  return `<a class="scard" href="${R}bai-hat/${s.id}/" data-title="${esc(SD.util.fold(s.title + " " + s.parts[0].lines[0].pa))}">
    <div class="thumb${img ? " has-img" : ""}">${img ? photo(SD, s.photo, { rel: R, sizes: "112px" }) : ""}${icon(t ? t.icon : "music")}</div>
    <div class="body"><h3>${esc(s.title)}</h3><p class="first">“${esc(s.parts[0].lines[0].pa)}…”</p>
      <div class="row">${s.isNamHoa ? `<span class="badge red">${icon("map-pin")} Nam Hòa</span>` : `<span class="badge info">${esc(regionOf(s).name)}</span>`}
      ${hasVideo ? `<span class="badge ok">${icon(s.media ? "headphones" : "video")} Có bản ghi</span>` : ""}<span class="badge info">${SD.util.songLines(s).length} câu</span></div></div></a>`;
}
