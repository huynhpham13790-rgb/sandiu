// REQ-02, REQ-03, REQ-14, REQ-15 — Kho làn điệu (tất cả / theo chủ đề / theo vùng) và trang từng bài hát.
import { esc, icon, breadcrumbs, sourceLine, badge, photo, credit } from "../lib/site.mjs";
import { lyricTable, songSidebar, themeChips, songCard, REGIONS, regionOf, ytFacade, videoLd, PAY_JS, lockBar, wordLocked, wordLockNote, freeLines } from "./parts.mjs";

const LIB_CRUMB = { label: "Kho làn điệu", path: "lan-dieu/" };
const HOME = { label: "Trang chủ", path: "" };

function listPage(SD, { path, title, h1, intro, songs, current, crumbs, note, description }) {
  const R = "../".repeat(path.split("/").filter(Boolean).length);
  const body = `<div class="with-side">${songSidebar(SD, R, current)}
  <div class="content">
    <div class="content-top">${breadcrumbs(crumbs, R)}</div>
    ${themeChips(SD, R, current)}
    <header class="page-title"><span class="eyebrow">Kho làn điệu Soọng Cô</span><h1>${esc(h1)}</h1></header>
    ${SD.photos.lyrics ? `<div class="lib-banner">${photo(SD, "lyrics", { rel: R, sizes: "(max-width: 900px) 100vw, 70vw" })}${credit(SD.photos.lyrics)}</div>` : ""}
    <p class="theme-intro">${esc(intro)}</p>
    ${note ? `<div class="notice warn" style="margin-bottom:22px">${icon("triangle-alert")}<div><p>${esc(note)} <a href="${R}dong-gop/">Gửi đóng góp →</a></p></div></div>` : ""}
    ${songs.length ? `<div class="song-list" id="song-list">${songs.map((s) => songCard(SD, s, R)).join("")}</div>
    <p class="empty" id="song-empty" hidden>${icon("search")}<br>Không có bài nào khớp từ khóa.</p>`
      : `<div class="empty">${icon("list-music")}<p>Chủ đề này chưa có bài hát đã được kiểm chứng.</p></div>`}
  </div></div>`;
  return {
    path, title, description, body, crumbs, mainClass: "lib", scripts: [],
    jsonld: [{
      "@context": "https://schema.org", "@type": "ItemList", name: h1,
      itemListElement: songs.map((s, i) => ({ "@type": "ListItem", position: i + 1, url: SD.config.siteUrl + `bai-hat/${s.id}/`, name: s.title }))
    }]
  };
}

function songPage(SD, s, idx) {
  const R = "../../";
  const cfg = SD.config;
  const theme = SD.themes.find((t) => t.id === s.theme);
  const region = regionOf(s);
  const lines = SD.util.songLines(s);
  const sevens = lines.every((l) => l.pa.split(/\s+/).filter(Boolean).length === 7);
  const vids = (SD.videos || []).filter((v) => v.song === s.id);
  /* Cùng vùng; ưu tiên video có chính người hát của bài (vd. nghệ nhân Trịnh Ngọc Thông) */
  const who = (s.performer || "").replace(/^Nghệ nhân\s+/i, "");
  const related = (SD.videos || []).filter((v) => v.song !== s.id && (s.isNamHoa ? /Nam Hòa|Đồng Hỷ|Thái Nguyên/.test(v.region) : /Lục Ngạn|Bắc Giang/.test(v.region)))
    .sort((a, b) => (who && (b.performers || "").includes(who) ? 1 : 0) - (who && (a.performers || "").includes(who) ? 1 : 0)).slice(0, 2);
  const words = SD.dictionary.filter((e) => SD.dict.examples(e, 50).some((x) => x.song.id === s.id));
  const prev = SD.songs[idx - 1], next = SD.songs[idx + 1];
  const crumbs = [HOME, LIB_CRUMB, { label: theme.name, path: `lan-dieu/${theme.id}/` }, { label: s.title, path: `bai-hat/${s.id}/` }];
  const sync = vids.find((v) => v.sync);
  const media = s.media || null;
  const noVoice = lines.some((l) => l.t !== undefined) ? lines.filter((l) => l.t === undefined) : []; /* ADR-012 */
  const data = {
    id: s.id, title: s.title, sub: `${theme.name} • ${region.name}${region.sub ? ", " + region.sub : ""}`,
    lines: lines.map((l) => ({ pa: l.pa, vn: l.vn, t: l.t })), spl: cfg.secondsPerLine,
    media: media ? { type: media.type, src: R + media.src, credit: media.credit || "" } : null,
    video: sync ? { id: sync.id, start: sync.start || 0 } : null
  };

  const body = `<div class="with-side">${songSidebar(SD, R, s.theme)}
  <div class="content">
    <div class="content-top">${breadcrumbs(crumbs, R)}</div>
    <article class="song" itemscope itemtype="https://schema.org/MusicComposition">
    <header class="page-title">
      <h1 itemprop="name">${esc(s.title)}</h1>
      <ul class="meta-line">
        <li>Điệu: <b>${esc(theme.name)}</b></li>
        ${sevens ? "<li>Thể thơ: <b>Thất ngôn (7 chữ)</b></li>" : ""}
        <li>Địa phương: <b>${esc(s.region)}</b></li>
        <li>${/^Nghệ nhân /.test(s.performer) ? "Người hát" : "Tư liệu"}: <b>${esc(s.performer)}</b></li>
      </ul>
      <p style="display:flex;gap:6px;flex-wrap:wrap">${badge(SD, s.status)}${s.isNamHoa ? `<span class="badge red">${icon("map-pin")} Giọng hát Nam Hòa</span>` : `<span class="badge info">Tư liệu vùng ${esc(region.name)}${region.sub ? " – " + esc(region.sub) : ""}</span>`}${media || vids.length ? `<span class="badge ok">${icon(media ? "headphones" : "video")} Có bản ghi thật</span>` : ""}</p>
    </header>

    <nav class="tabs" role="tablist" aria-label="Nội dung bài hát">
      <a href="#hoc" role="tab" aria-selected="true" aria-controls="hoc">Học từng câu</a>
      <a href="#ghi-am" role="tab" aria-selected="false" aria-controls="ghi-am">Nghe bản ghi thật</a>
      <a href="#chu-giai" role="tab" aria-selected="false" aria-controls="chu-giai">Bản dịch &amp; chú giải</a>
      <a href="#nguon" role="tab" aria-selected="false" aria-controls="nguon">Nguồn tư liệu</a>
    </nav>

    <section class="tabpanel lesson card frame" id="hoc" role="tabpanel">
      <h2>Bản dịch &amp; học lời ca${sevens ? " (7 chữ)" : ""}</h2>
      ${media || sync ? "" : `<div class="notice info mode-note">${icon("info")}<div><p>Bài này <b>chưa có bản ghi khớp lời</b>. Trình phát đang <b>chạy lời theo nhịp</b> (${cfg.secondsPerLine} giây/câu 7 chữ) để bạn đọc theo<span class="say-hint">; nút ${icon("volume-2")} đọc thử bằng giọng máy — chỉ để tham khảo cách đọc chữ quốc ngữ.</span><span class="say-none">.</span>${vids.length || related.length ? " Nghe giọng hát thật ở tab <a href=\"#ghi-am\">Nghe bản ghi thật</a>." : ""}</p></div></div>`}
      ${media && noVoice.length ? `<div class="notice info mode-note">${icon("info")}<div><p>Bản ghi mới có ${lines.length - noVoice.length} câu đầu. ${noVoice.length} câu${noVoice[0].partLabel ? ` phần <b>${esc(noVoice[0].partLabel)}</b>` : " sau"} <b>chưa có giọng hát</b>, ai có bản ghi mời <a href="${R}dong-gop/">gửi cho dự án</a>.</p></div></div>` : ""}
      ${lockBar(SD, "hat-" + s.id, s.title, media ? R + media.src : "")}
      <div class="layer-row" role="group" aria-label="Chọn cột hiển thị"><span>Hiện cột:</span>
        <button type="button" class="chip" data-layer="sd" aria-pressed="true">Chữ gốc</button>
        <button type="button" class="chip" data-layer="pa" aria-pressed="true">Phiên âm</button>
        <button type="button" class="chip" data-layer="vn" aria-pressed="true">Dịch nghĩa</button></div>
      <div itemprop="lyrics" itemscope itemtype="https://schema.org/CreativeWork">${lyricTable(SD, s)}</div>
      ${SD.util.songLines(s).some((l) => l.sd && l.sdStatus === "suy-luan") ? `<p class="small muted sd-note">${icon("scroll-text")} <b>Về cột chữ gốc:</b> lời Soọng Cô vốn được chép tay bằng chữ Hán đọc theo âm Sán Dìu, nhưng các tài liệu đã công bố mà nhóm tìm được chỉ in phiên âm và dịch nghĩa. Chữ Hán ở cột này là <b>bản phục dựng</b> từ phiên âm và lời dịch (đối chiếu cách đọc tiếng Quảng Đông – Hán Việt), <b>chưa được nghệ nhân kiểm chứng</b>; chữ mờ gạch chấm là chữ chưa chắc. Ai có sách hát chép tay hoặc thấy chữ sai, mời <a href="${R}dong-gop/">góp ý ở Góc đóng góp</a>.</p>` : SD.util.songLines(s).some((l) => l.sd) ? "" : `<p class="small muted sd-note">${icon("scroll-text")} <b>Vì sao cột chữ gốc còn trống?</b> Lời Soọng Cô được chép tay bằng chữ Hán đọc theo âm Sán Dìu, trong sách riêng của các nghệ nhân. Ai có sách hát chép tay, mời <a href="${R}dong-gop/">gửi ảnh trang sách ở Góc đóng góp</a>.</p>`}
      <div class="lesson-actions">
        <button type="button" class="btn btn-red" data-act="replay">${icon("play")} Nghe lại câu đang học</button>
        <button type="button" class="act" data-act="loop" aria-pressed="false">${icon("repeat-1")} Lặp lại câu</button>
        <button type="button" class="act" data-act="slow" aria-pressed="false">${icon("snail")} Phát chậm</button>
        <a class="act" href="${R}print.html?doc=loi-hat&amp;bai=${s.id}">${icon("printer")} In lời bài này</a>
      </div>
    </section>

    <section class="tabpanel" id="ghi-am" role="tabpanel">
      ${vids.length ? `<h2 class="sr">Bản ghi của bài này</h2><div class="grid g2">${vids.map((v) => ytFacade(v)).join("")}</div>` : media ? `<div class="card"><h2 style="font-size:24px">${icon("headphones")} Bản ghi của bài này</h2><p>Nguồn bản ghi: ${esc(media.credit)}. Bấm Phát ở thanh dưới màn hình, lời sáng lên theo từng câu hát.</p><p><a class="btn btn-red" href="#hoc">Xem lời khi nghe ${icon("arrow-right")}</a></p></div>` : `<div class="notice warn">${icon("triangle-alert")}<div><p><b>Chưa có bản ghi của chính bài này.</b> Nếu bạn có bản ghi âm/video nghệ nhân hát bài “${esc(s.title)}”, hãy <a href="${R}dong-gop/">gửi cho dự án</a>.</p></div></div>`}
      ${related.length ? `<h3 style="margin-top:28px">Nghe giọng Soọng Cô thật cùng vùng</h3><div class="grid g2">${related.map((v) => `<div>${ytFacade(v)}<p class="small muted" style="margin-top:8px">${esc(v.title)} — ${esc(v.channel)}</p></div>`).join("")}</div>` : ""}
      <p style="margin-top:18px"><a class="link-arrow" href="${R}ghi-am/">Vào thư viện video ${icon("arrow-right")}</a></p>
    </section>

    <section class="tabpanel" id="chu-giai" role="tabpanel">
      <div class="card"><h2 style="font-size:24px">Hoàn cảnh bài hát</h2><p>${esc(s.context)}</p>
      ${s.note ? `<div class="notice">${icon("pencil")}<div><p><b>Ghi chú biên soạn:</b> ${esc(s.note)}</p></div></div>` : ""}</div>
      ${words.length ? `<div class="card" style="margin-top:18px"><h2 style="font-size:24px">Từ ngữ trong bài</h2>
        <dl class="words">${words.map((e) => `<div class="wrow"><dt><a href="${R}tu-dien/#tu-${encodeURIComponent(SD.util.fold(e.word).replace(/ /g, "-"))}">${esc(e.word)}</a> ${badge(SD, e.status)}</dt><dd${wordLocked(SD, e) ? ' class="dict-locked"' : ""}><span class="mean">${esc(e.mean)}</span>${wordLocked(SD, e) ? wordLockNote(e) : ""}</dd></div>`).join("")}</dl></div>` : ""}
    </section>

    <section class="tabpanel" id="nguon" role="tabpanel">
      <div class="card"><dl class="kv">
        <div><dt>Nơi sưu tầm</dt><dd>${esc(s.region)}</dd></div>
        <div><dt>Người hát / tư liệu</dt><dd>${esc(s.performer)}</dd></div>
        <div><dt>Trạng thái</dt><dd>${badge(SD, s.status)}</dd></div>
        <div><dt>Bản ghi</dt><dd>${media ? esc(media.credit || "Có") : vids.length ? `${vids.length} video nhúng` : "Chưa có"}</dd></div>
      </dl>${sourceLine(SD, s.source)}</div>
    </section>
    </article>

    <nav class="pn" aria-label="Bài trước, bài sau">
      ${prev ? `<a class="pn-a" href="${R}bai-hat/${prev.id}/">${icon("arrow-left")}<span><small>Bài trước</small>${esc(prev.title)}</span></a>` : "<span></span>"}
      ${next ? `<a class="pn-a next" href="${R}bai-hat/${next.id}/"><span><small>Bài sau</small>${esc(next.title)}</span>${icon("arrow-right")}</a>` : ""}
    </nav>
  </div></div>

  <div class="pbar" id="pbar" role="region" aria-label="Trình phát">
    <div class="seg" aria-hidden="true">${lines.map(() => "<i><b></b></i>").join("")}</div>
    <div class="pbar-in">
      <div class="now"><div class="cover">${icon(theme.icon)}</div><div style="min-width:0"><strong>${esc(s.title)}</strong><small>${esc(data.sub)}</small></div></div>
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

  return {
    path: `bai-hat/${s.id}/`, title: `${s.title} — lời Soọng Cô 3 lớp`,
    description: `Lời bài hát Soọng Cô “${s.title}” (${theme.name}, ${s.region}): phiên âm Sán Dìu, dịch nghĩa tiếng Việt, học từng câu${media || vids.length ? ", nghe bản ghi thật" : ""}. Mở đầu: “${lines[0].pa}”.`,
    body, crumbs, bodyClass: "has-pbar", mainClass: "lib", ogType: "article", priority: s.isNamHoa ? "0.9" : "0.6",
    scripts: [...PAY_JS, "assets/js/player.js"],
    inline: `<script type="application/json" id="song-data">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`,
    jsonld: [{
      "@context": "https://schema.org", "@type": "MusicComposition", name: s.title, inLanguage: "vi",
      genre: "Dân ca Sán Dìu — hát Soọng Cô", url: cfg.siteUrl + `bai-hat/${s.id}/`,
      locationCreated: { "@type": "Place", name: s.region },
      lyrics: { "@type": "CreativeWork", text: lines.slice(0, freeLines(SD, s)).map((l) => `${l.pa} — ${l.vn}`).join("\n") },
      citation: [].concat(s.source).map((id) => SD.sources[id].url)
    }, ...vids.map(videoLd)]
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
  return out;
}
