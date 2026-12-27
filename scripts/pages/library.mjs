// REQ-02, REQ-03, REQ-14, REQ-15, REQ-20 — Kho làn điệu (tất cả / theo chủ đề / theo vùng), trang từng bài hát, trang cho bài quản trị viên đăng.
import { esc, icon, breadcrumbs, sourceLine, badge, photo, credit } from "../lib/site.mjs";
import { lyricTable, songSidebar, themeChips, songCard, REGIONS, viewSong, themeData, ytFacade, videoLd, PAY_JS, lockBar, wordLocked, wordLockNote } from "./parts.mjs";

const LIB_CRUMB = { label: "Kho làn điệu", path: "lan-dieu/" };
const HOME = { label: "Trang chủ", path: "" };
const SONG_JS = ["assets/js/song-view.js", "assets/js/pages/library-songs.js"]; /* REQ-20: bài đăng, sửa từ trang quản trị */

function listPage(SD, { path, title, h1, intro, songs, current, crumbs, note, description }) {
  const R = "../".repeat(path.split("/").filter(Boolean).length);
  const body = `<div class="with-side">${songSidebar(SD, R, current)}
  <div class="content">
    <div class="content-top">${breadcrumbs(crumbs, R)}</div>
    ${themeChips(SD, R, current)}
    <header class="page-title"><span class="eyebrow">Kho làn điệu Soọng Cô</span><h1>${esc(h1)}</h1></header>
    ${SD.photos.lyrics ? `<div class="lib-banner">${photo(SD, "lyrics", { rel: R, sizes: "(max-width: 900px) 100vw, 70vw" })}${credit(SD.photos.lyrics)}</div>` : ""}
    <p class="theme-intro">${esc(intro)}</p>
    ${note ? `<div class="notice warn" id="lib-note" style="margin-bottom:22px">${icon("triangle-alert")}<div><p>${esc(note)} <a href="${R}dong-gop/">Gửi đóng góp →</a></p></div></div>` : ""}
    <div class="song-list" id="song-list" data-list="${current}">${songs.map((s) => songCard(SD, s, R)).join("")}</div>
    <p class="empty" id="song-empty" hidden>${icon("search")}<br>Không có bài nào khớp từ khóa.</p>
    ${songs.length ? "" : `<div class="empty" id="lib-none">${icon("list-music")}<p>Chủ đề này chưa có bài hát đã được kiểm chứng.</p></div>`}
  </div></div>`;
  return {
    path, title, description, body, crumbs, mainClass: "lib", scripts: ["data/config.js", "assets/js/cloud.js", ...SONG_JS], inline: themeData(SD),
    jsonld: [{
      "@context": "https://schema.org", "@type": "ItemList", name: h1,
      itemListElement: songs.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: SD.config.siteUrl + `bai-hat/${s.id}/`, name: s.title }))
    }]
  };
}

/* Khung trang bài hát. Các chỗ có id="s-…" được assets/js/pages/library-songs.js điền lại khi bài do quản trị viên đăng hoặc sửa */
function songFrame(SD, R, o) {
  return `<div class="with-side">${songSidebar(SD, R, o.current)}
  <div class="content">
    <div class="content-top">${breadcrumbs(o.crumbs, R)}</div>
    ${o.shell ? '<p class="empty" id="s-load" role="status">Đang tải bài hát…</p>' : ""}
    <article class="song" id="s-song" itemscope itemtype="https://schema.org/MusicComposition"${o.shell ? " hidden" : ""}>
    <header class="page-title">
      <h1 itemprop="name" id="s-title">${esc(o.title)}</h1>
      <ul class="meta-line" id="s-meta">${o.meta}</ul>
      <p id="s-badges" style="display:flex;gap:6px;flex-wrap:wrap">${o.badges}</p>
      <p id="s-edit" hidden><a class="btn btn-line" href="${R}quan-tri/" rel="nofollow">${icon("pencil")} Sửa bài này</a></p>
    </header>

    <nav class="tabs" role="tablist" aria-label="Nội dung bài hát">
      <a href="#hoc" role="tab" aria-selected="true" aria-controls="hoc">Học từng câu</a>
      <a href="#ghi-am" role="tab" aria-selected="false" aria-controls="ghi-am">Nghe bản ghi thật</a>
      <a href="#chu-giai" role="tab" aria-selected="false" aria-controls="chu-giai">Bản dịch &amp; chú giải</a>
      <a href="#nguon" role="tab" aria-selected="false" aria-controls="nguon">Nguồn tư liệu</a>
    </nav>

    <section class="tabpanel lesson card frame" id="hoc" role="tabpanel">
      <h2 id="s-h2">${o.h2}</h2>
      <div id="s-notes">${o.notes}</div>
      <div id="s-lock">${o.lock}</div>
      <div class="layer-row" role="group" aria-label="Chọn cột hiển thị"><span>Hiện cột:</span>
        <button type="button" class="chip" data-layer="sd" aria-pressed="true">Chữ gốc</button>
        <button type="button" class="chip" data-layer="pa" aria-pressed="true">Phiên âm</button>
        <button type="button" class="chip" data-layer="vn" aria-pressed="true">Dịch nghĩa</button></div>
      <div id="s-lyrics" itemprop="lyrics" itemscope itemtype="https://schema.org/CreativeWork">${o.lyrics}</div>
      <div id="s-sdnote">${o.sdNote}</div>
      <div class="lesson-actions">
        <button type="button" class="btn btn-red" data-act="replay">${icon("play")} Nghe lại câu đang học</button>
        <button type="button" class="act" data-act="loop" aria-pressed="false">${icon("repeat-1")} Lặp lại câu</button>
        <button type="button" class="act" data-act="slow" aria-pressed="false">${icon("snail")} Phát chậm</button>
        ${o.shell ? "" : `<a class="act" id="s-print" href="${R}print.html?doc=loi-hat&amp;bai=${o.id}">${icon("printer")} In lời bài này</a>`}
      </div>
    </section>

    <section class="tabpanel" id="ghi-am" role="tabpanel">
      <div id="s-rec">${o.rec}</div>
      ${o.related || ""}
      <p style="margin-top:18px"><a class="link-arrow" href="${R}ghi-am/">Vào thư viện video ${icon("arrow-right")}</a></p>
    </section>

    <section class="tabpanel" id="chu-giai" role="tabpanel">
      <div class="card" id="s-context">${o.context}</div>
      ${o.words || ""}
    </section>

    <section class="tabpanel" id="nguon" role="tabpanel">
      <div class="card"><dl class="kv" id="s-source">${o.source}</dl>${o.sourceLine || ""}</div>
    </section>
    </article>
    ${o.pn || ""}
  </div></div>

  <div class="pbar" id="pbar" role="region" aria-label="Trình phát"${o.shell ? " hidden" : ""}>
    <div class="seg" aria-hidden="true">${o.segs}</div>
    <div class="pbar-in">
      <div class="now"><div class="cover">${o.cover}</div><div style="min-width:0"><strong>${esc(o.title)}</strong><small>${esc(o.sub)}</small></div></div>
      <div class="ctl">
        <button type="button" class="b-prev" aria-label="Câu trước">${icon("skip-back")}</button>
        <button type="button" class="b-play" aria-label="Phát">${icon("play")}</button>
        <button type="button" class="b-next" aria-label="Câu sau">${icon("skip-forward")}</button>
        <select class="rate" aria-label="Tốc độ phát"><option value="0.75">0.75×</option><option value="1" selected>1.0×</option><option value="1.25">1.25×</option></select>
      </div>
      <div class="track"><span class="time t-cur">0:00</span>
        <div class="prog" role="slider" tabindex="0" aria-label="Tiến trình" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span class="rail"></span><span class="fill"></span><span class="knob"></span></div>
        <span class="time t-dur">0:00</span><span class="mode">${icon("info")}<span class="mode-txt"></span></span></div>
    </div>
  </div>`;
}

function songPage(SD, raw, idx) {
  const R = "../../", cfg = SD.config, V = SD.songView, s = viewSong(raw);
  const theme = SD.themes.find((t) => t.id === s.theme);
  const lines = SD.util.songLines(s);
  const vids = (SD.videos || []).filter((v) => v.song === s.id);
  /* Cùng vùng; ưu tiên video có chính người hát của bài (vd. nghệ nhân Trịnh Ngọc Thông) */
  const who = (s.performer || "").replace(/^Nghệ nhân\s+/i, "");
  const related = (SD.videos || []).filter((v) => v.song !== s.id && (s.isNamHoa ? /Nam Hòa|Đồng Hỷ|Thái Nguyên/.test(v.region) : /Lục Ngạn|Bắc Giang/.test(v.region)))
    .sort((a, b) => (who && (b.performers || "").includes(who) ? 1 : 0) - (who && (a.performers || "").includes(who) ? 1 : 0)).slice(0, 2);
  const words = SD.dictionary.filter((e) => SD.dict.examples(e, 50).some((x) => x.song.id === s.id));
  const prev = SD.songs[idx - 1], next = SD.songs[idx + 1];
  const crumbs = [HOME, LIB_CRUMB, { label: theme.name, path: `lan-dieu/${theme.id}/` }, { label: s.title, path: `bai-hat/${s.id}/` }];
  const sync = vids.find((v) => v.sync);
  const media = s.media || null, hasRec = !!(media || vids.length);
  const data = {
    id: s.id, title: s.title,
    lines: lines.map((l) => ({ pa: l.pa, vn: l.vn, t: l.t })), spl: cfg.secondsPerLine,
    media: media ? { type: media.type, src: R + media.src, credit: media.credit || "" } : null,
    video: sync ? { id: sync.id, start: sync.start || 0 } : null
  };
  const body = songFrame(SD, R, {
    id: s.id, current: s.theme, crumbs, title: s.title, meta: V.meta(s), badges: V.badges(s, hasRec),
    notes: V.notes(s, R, { sync, hear: vids.length || related.length }), lock: lockBar(SD, "hat-" + s.id, s.title, media ? R + media.src : ""),
    h2: V.heading(s), lyrics: lyricTable(SD, s), sdNote: V.sdNote(s, R), segs: V.segs(s), cover: icon(theme.icon), sub: V.sub(s),
    rec: vids.length ? `<h2 class="sr">Bản ghi của bài này</h2><div class="grid g2">${vids.map((v) => ytFacade(SD, v)).join("")}</div>` : media ? V.recMedia(media.credit) : V.recNone(s.title, R),
    related: related.length ? `<h3 style="margin-top:28px">Nghe giọng Soọng Cô thật cùng vùng</h3><div class="grid g2">${related.map((v) => `<div>${ytFacade(SD, v)}<p class="small muted" style="margin-top:8px">${esc(v.title)} — ${esc(v.channel)}</p></div>`).join("")}</div>` : "",
    context: V.context(s),
    words: words.length ? `<div class="card" style="margin-top:18px"><h2 style="font-size:24px">Từ ngữ trong bài</h2>
        <dl class="words">${words.map((e) => `<div class="wrow"><dt><a href="${R}tu-dien/#tu-${encodeURIComponent(SD.util.fold(e.word).replace(/ /g, "-"))}">${esc(e.word)}</a> ${badge(SD, e.status)}</dt><dd${wordLocked(SD, e) ? ' class="dict-locked"' : ""}><span class="mean">${esc(e.mean)}</span>${wordLocked(SD, e) ? wordLockNote(e) : ""}</dd></div>`).join("")}</dl></div>` : "",
    source: V.source(s, media ? media.credit || "Có" : vids.length ? `${vids.length} video nhúng` : "Chưa có"), sourceLine: sourceLine(SD, s.source),
    pn: `<nav class="pn" aria-label="Bài trước, bài sau">
      ${prev ? `<a class="pn-a" href="${R}bai-hat/${prev.id}/">${icon("arrow-left")}<span><small>Bài trước</small>${esc(prev.title)}</span></a>` : "<span></span>"}
      ${next ? `<a class="pn-a next" href="${R}bai-hat/${next.id}/"><span><small>Bài sau</small>${esc(next.title)}</span>${icon("arrow-right")}</a>` : ""}
    </nav>`
  });

  return {
    path: `bai-hat/${s.id}/`, title: `${s.title} — lời Soọng Cô 3 lớp`,
    description: `Lời bài hát Soọng Cô “${s.title}” (${theme.name}, ${s.region}): phiên âm Sán Dìu, dịch nghĩa tiếng Việt, học từng câu${hasRec ? ", nghe bản ghi thật" : ""}. Mở đầu: “${lines[0].pa}”.`,
    body, crumbs, bodyClass: "has-pbar", mainClass: "lib", ogType: "article", priority: s.isNamHoa ? "0.9" : "0.6",
    scripts: [...PAY_JS, "assets/js/player.js", ...SONG_JS],
    inline: `<script type="application/json" id="song-data">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>${themeData(SD)}`,
    jsonld: [{
      "@context": "https://schema.org", "@type": "MusicComposition", name: s.title, inLanguage: "vi",
      genre: "Dân ca Sán Dìu — hát Soọng Cô", url: cfg.siteUrl + `bai-hat/${s.id}/`,
      locationCreated: { "@type": "Place", name: s.region },
      lyrics: { "@type": "CreativeWork", text: lines.slice(0, V.free()).map((l) => `${l.pa} — ${l.vn}`).join("\n") },
      citation: [].concat(s.source).map((id) => SD.sources[id].url)
    }, ...vids.map(videoLd)]
  };
}

/* REQ-20, ADR-013 — bai-hat/?id=…: bài quản trị viên đăng, nội dung nạp từ Firebase khi mở trang */
function songShell(SD) {
  const R = "../", crumbs = [HOME, LIB_CRUMB, { label: "Bài hát", path: "bai-hat/" }];
  return {
    path: "bai-hat/", title: "Bài hát Soọng Cô", noindex: true, crumbs, bodyClass: "has-pbar", mainClass: "lib",
    description: "Lời bài hát Soọng Cô do quản trị viên đăng: chữ gốc, phiên âm Sán Dìu, dịch nghĩa tiếng Việt và bản ghi.",
    body: songFrame(SD, R, { shell: true, current: "", crumbs, title: "Bài hát Soọng Cô", meta: "", badges: "", notes: "", lock: "", h2: "Bản dịch &amp; học lời ca", lyrics: "", sdNote: "", rec: "", context: "", source: "", segs: "", cover: "", sub: "" }),
    scripts: [...PAY_JS, "assets/js/player.js", ...SONG_JS], inline: themeData(SD)
  };
}

export default function library(SD) {
  const out = [];
  out.push(listPage(SD, {
    path: "lan-dieu/", title: "Kho làn điệu Soọng Cô theo chủ đề", h1: "Kho làn điệu Soọng Cô",
    intro: "Lời hát Soọng Cô có nguồn công bố, xếp theo chủ đề và vùng sưu tầm. Mỗi bài có lời song song 3 lớp: chữ gốc – phiên âm – dịch nghĩa, học được từng câu.",
    songs: SD.songs, current: "all", crumbs: [HOME, LIB_CRUMB],
    description: `Kho ${SD.songs.length} bài hát Soọng Cô của người Sán Dìu: hát mừng quê hương, hát khi hái chè & lao động, hát giao duyên, hát đám cưới — lời phiên âm và dịch nghĩa.`
  }));
  for (const t of SD.themes) {
    const songs = SD.songs.filter((s) => s.theme === t.id);
    out.push(listPage(SD, {
      path: `lan-dieu/${t.id}/`, title: `${t.name} — Soọng Cô Sán Dìu`, h1: t.name, intro: t.desc, note: t.note,
      songs, current: t.id, crumbs: [HOME, LIB_CRUMB, { label: t.name, path: `lan-dieu/${t.id}/` }],
      description: `${t.name}: ${t.desc} ${songs.length} bài có lời phiên âm và dịch nghĩa.`
    }));
  }
  for (const r of REGIONS) {
    const songs = SD.songs.filter(r.test);
    if (!songs.length) continue;
    out.push(listPage(SD, {
      path: `lan-dieu/${r.id}/`, title: `Soọng Cô ${r.name}${r.sub ? " – " + r.sub : ""}`, h1: `Làn điệu ${r.name}${r.sub ? " – " + r.sub : ""}`,
      intro: r.id === "nam-hoa" ? "Các bài Soọng Cô có bản ghi giọng hát ở xã Nam Hòa do nhóm dự án sưu tầm. Phần chữ lấy từ tư liệu đã công bố, nguồn ghi ở từng bài." :
        r.id === "luc-ngan" ? "Tư liệu đã công bố về hát Soọng Cô của người Sán Dìu ở Lục Ngạn (Bắc Giang) — dùng để tham khảo, so sánh với lời hát Nam Hòa." : "Bài hát chưa ghi rõ nơi sưu tầm trong nguồn công bố.",
      songs, current: r.id, crumbs: [HOME, LIB_CRUMB, { label: r.name, path: `lan-dieu/${r.id}/` }],
      description: `Các bài hát Soọng Cô sưu tầm ở ${r.name}${r.sub ? ", " + r.sub : ""}: lời phiên âm Sán Dìu và dịch nghĩa tiếng Việt.`
    }));
  }
  SD.songs.forEach((s, i) => out.push(songPage(SD, s, i)));
  out.push(songShell(SD));
  return out;
}
