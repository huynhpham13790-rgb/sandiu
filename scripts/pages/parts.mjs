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

/* Các mảnh HTML của bài hát nằm ở assets/js/song-view.js, dùng chung với trình duyệt (ADR-013) */
export const lyricTable = (SD, song, { interactive = true } = {}) => SD.songView.lyrics(song, interactive);

/* Thẻ video YouTube — chỉ nạp khi bấm (youtube-nocookie), ADR-005 */
export const ytFacade = (SD, v) => SD.songView.yt(v.id, v.title, v.start, true);
export function videoCard(SD, v, R = "") {
  const song = v.song && SD.songs.find((s) => s.id === v.song);
  return `<article class="vcard" id="v-${esc(v.id)}">${ytFacade(SD, v)}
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
export const lockBar = (SD, id, name, src) => SD.songView.lock(id, name, src);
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
    <a href="${R}lan-dieu/"${current === "all" ? ' aria-current="page"' : ""}>${icon("list-music")}<span>Tất cả làn điệu</span><span class="count" data-count="all">${SD.songs.length}</span></a>
    ${SD.themes.map((t) => `<a href="${R}lan-dieu/${t.id}/"${current === t.id ? ' aria-current="page"' : ""}>${icon(t.icon)}<span>${esc(t.name)}</span><span class="count" data-count="${t.id}">${themeCount(t.id)}</span></a>`).join("")}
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
/* Bài có sẵn (data/songs.js) → thêm tên vùng cho song-view.js */
export const viewSong = (s) => { const r = regionOf(s); return { ...s, regionName: r.name, regionSub: r.sub }; };
export function songCard(SD, s, R) {
  return SD.songView.card(viewSong(s), R, { photo: s.photo && SD.photos[s.photo] ? photo(SD, s.photo, { rel: R, sizes: "112px" }) : "", rec: !!s.media || (SD.videos || []).some((v) => v.song === s.id) });
}
/* Chủ đề cho trang có bài đăng từ trang quản trị (trình duyệt không tải data/songs.js) */
export const themeData = (SD) => `<script type="application/json" id="theme-data">${JSON.stringify(SD.themes.map(({ id, name, icon }) => ({ id, name, icon })))}</script>`;

/* REQ-08 — Thẻ mời vào nhóm Zalo: máy tính thì quét mã, điện thoại thì bấm nút
   (trên máy tính link này chỉ mở trang chủ Zalo nên CSS ẩn nút). Không có link thì không hiện */
export function zaloCard(SD, R) {
  const z = SD.config.zalo;
  if (!z || !z.link) return "";
  return `<div class="card zalo" id="nhom-zalo">
  <div class="zalo-qr"><img src="${R}${esc(z.qrImage)}" alt="Mã QR vào nhóm Zalo ${esc(z.name)}" width="750" height="750" loading="lazy" decoding="async"></div>
  <div><span class="eyebrow">Nhóm Zalo</span><h2>${esc(z.name)}</h2>
    <p>Vào nhóm để hỏi đáp, chia sẻ và cùng học hát Soọng Cô.</p>
    <p class="on-mouse">Mở Zalo trên điện thoại, chọn quét mã QR rồi quét mã này.</p>
    <p class="on-touch">Bấm nút để mở Zalo, hoặc đưa mã này cho người bên cạnh quét.</p>
    <a class="btn btn-red on-touch" href="${esc(z.link)}" target="_blank" rel="noopener">${icon("users")} Vào nhóm Zalo</a></div></div>`;
}
