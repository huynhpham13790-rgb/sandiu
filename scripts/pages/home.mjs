// REQ-01, REQ-15 — Trang chủ kiểu cổng di sản: ảnh nền toàn chiều rộng, số liệu, thẻ khám phá có ảnh, giới thiệu, học thử, nghệ nhân.
import { esc, icon, ORNAMENT, photo, credit, creditText, sourceLine, counters } from "../lib/site.mjs";
import { lyricTable, videoCard, teamVideoCard, pick, ytFacade, zaloCard, PAY_JS } from "./parts.mjs";

export default function home(SD) {
  const R = "";
  const cfg = SD.config;
  const P = SD.photos || {};
  const heroKey = pick(SD, ["hero", "tea-hills", "landscape"]);
  const nam = SD.songs.find((s) => s.isNamHoa) || SD.songs[0];
  const team = (SD.teamVideos || []).filter((v) => v.featured).slice(0, 3);
  const vids = team.length ? [] : (SD.videos || []).filter((v) => v.featured).slice(0, 3);
  const realVideos = (SD.videos || []).length + (SD.teamVideos || []).length;

  const cards = [
    { href: "lan-dieu/", tag: `${SD.songs.length} bài có lời`, title: "Kho làn điệu", desc: "Lời Soọng Cô song song 3 lớp: chữ gốc – phiên âm – dịch nghĩa, chạy theo nhịp hát; học từng câu.", link: "Khám phá kho làn điệu", photo: pick(SD, ["book", "costume", "people"]), lyric: true, ic: "list-music", color: "" },
    { href: "ghi-am/", tag: realVideos ? `${realVideos} video thật` : "Giọng hát thật", title: "Thư viện video", desc: "Video nhóm dự án quay cùng nghệ nhân, và các bản ghi Soọng Cô của đài, báo, cộng đồng.", link: "Xem video", photo: pick(SD, ["performance", "people", "festival"]), video: true, ic: "video", color: "red" },
    { href: "ban-do/", tag: `${SD.places.length} địa điểm`, title: "Bản đồ hành trình", desc: "Hành trình Soọng Cô & vùng chè Nam Hòa: điểm sinh hoạt, truyền dạy, bảo tàng. Tham quan 360° đình làng Đồng Chốc.", link: "Xem bản đồ số", photo: pick(SD, ["tea", "landscape"]), ic: "map", color: "" }
  ];
  const small = [
    ["hoc-doi-dap/", "gamepad-2", "Học hát đối đáp", "Đoán nghĩa, nối câu xướng – đáp, thi đấu theo đội trong tiết học."],
    ["nghe-nhan/", "users", "Kho nghệ nhân", "Những người giữ lửa Soọng Cô ở Na Quán, Chí Son."],
    ["tu-dien/", "book-a", "Từ điển Sán Dìu – Việt", `${SD.dictionary.length} mục từ, tra không cần gõ dấu.`],
    ["hoi-dap/", "message-circle-question", "Hỏi đáp & trợ lý", `${SD.knowledge.length} câu hỏi thường gặp có nguồn.`]
  ];

  /* Hình cho thẻ: ảnh được phép → ảnh; thẻ kho làn điệu → trích câu hát thật; thẻ ghi âm → ảnh xem trước của video nổi bật */
  const fv = (SD.videos || []).find((v) => v.featured);
  const cardMedia = (c) => {
    if (c.photo) return photo(SD, c.photo, { rel: R, sizes: "(max-width: 640px) 100vw, 33vw" }) + (c.video ? `<span class="vplay">${icon("play")}</span>` : "");
    if (c.lyric) { const l = SD.util.songLines(nam)[0]; return `<div class="art lyric-art"><span class="q">${icon("quote")}</span><b>${esc(l.pa)}</b><i>${esc(l.vn)}</i><small>${esc(nam.title)} · ${esc(nam.region)}</small></div>`; }
    if (c.video && fv) return `<img src="https://i.ytimg.com/vi/${esc(fv.id)}/hqdefault.jpg" alt="Ảnh xem trước video: ${esc(fv.title)}" width="480" height="360" loading="lazy"><span class="credit">Video: ${esc(fv.channel)}</span><span class="vplay">${icon("play")}</span>`;
    return `<div class="art">${icon(c.ic)}</div>`;
  };
  /* Ưu tiên ảnh người hát (khi có ảnh được phép); chưa có thì cho nghe ngay một bản ghi thật ở Nam Hòa */
  const introMedia = () => {
    const k = pick(SD, ["people", "costume", "performance"]);
    if (k) return photo(SD, k, { rel: R, caption: true, sizes: "(max-width: 900px) 100vw, 50vw" });
    const v = (SD.videos || []).find((x) => /Nam Hòa/.test(x.region));
    if (v) return `${ytFacade(SD, v)}<p class="small muted" style="margin-top:8px">${icon("video")} ${esc(v.title)} — kênh ${esc(v.channel)}. <a href="ghi-am/">Nghe thêm bản ghi</a></p>`;
    return k ? "" : `<div class="ph-art">${icon("music", "big")}</div>`;
  };
  const body = `
<section class="hero">
  ${heroKey ? `<div class="hero-bg">${photo(SD, heroKey, { rel: R, eager: true })}</div>` : ""}
  <div class="wrap"><div class="hero-inner">
    <span class="eyebrow">Di sản văn hóa phi vật thể quốc gia</span>
    <div class="divider" aria-hidden="true"></div>
    <h1>Văn hóa hát Soọng&nbsp;Cô <span>người Sán Dìu Nam&nbsp;Hòa</span></h1>
    <p class="lead">Lưu giữ và học hát làn điệu dân ca đối đáp của đồng bào Sán Dìu ở xã Nam Hòa, tỉnh Thái Nguyên — lời ba lớp, giọng hát thật, bản đồ và trò chơi cho tiết Giáo dục địa phương.</p>
    <div class="hero-cta"><a class="btn btn-red" href="lan-dieu/">${icon("play")} Nghe làn điệu</a><a class="btn btn-ghost-light" href="hoc-doi-dap/">Học hát đối đáp ${icon("arrow-right")}</a></div>
  </div></div>
  ${heroKey ? credit(P[heroKey]) : ""}
</section>

<div class="wrap"><div class="stats" role="list" aria-label="Số liệu nhanh">
  <div class="stat" role="listitem"><b>2015</b><span>Di sản quốc gia (QĐ 3465)</span></div>
  <div class="stat" role="listitem"><b>${SD.songs.length}</b><span>bài hát có lời 3 lớp</span></div>
  <div class="stat" role="listitem"><b>${realVideos || SD.dictionary.length}</b><span>${realVideos ? "video về Soọng Cô" : "mục từ điển"}</span></div>
  <div class="stat" role="listitem"><b>5.000+</b><span>bài cổ nghệ nhân Trịnh Ngọc Thông sưu tầm</span></div>
</div>${counters(SD)}</div>

<section class="band">
  <div class="wrap">
    <div class="sec-head"><span class="eyebrow">Khám phá hệ thống di sản</span><h2>${ORNAMENT}<span>Nội dung &amp; hoạt động tiêu biểu</span>${ORNAMENT}</h2></div>
    <div class="grid g3">
      ${cards.map((c) => `<a class="pcard" href="${c.href}">
        <div class="media">${cardMedia(c)}<span class="tag">${esc(c.tag)}</span>${c.photo ? `<span class="credit">${esc(creditText(P[c.photo]))}</span>` : ""}</div>
        <div class="body"><h3>${esc(c.title)}</h3><p>${esc(c.desc)}</p><span class="link-arrow${c.color ? " red" : ""}">${esc(c.link)} ${icon("arrow-right")}</span></div></a>`).join("")}
    </div>
    <div class="grid g4" style="margin-top:24px">
      ${small.map(([h, ic, t, d]) => `<a class="mode-card" href="${h}" style="text-decoration:none"><span class="ico">${icon(ic)}</span><strong>${esc(t)}</strong><span>${esc(d)}</span></a>`).join("")}
    </div>
  </div>
</section>

<section class="band white">
  <div class="wrap split">
    <div>${introMedia()}</div>
    <div>
      <span class="eyebrow">Soọng Cô là gì?</span>
      <h2>Làn điệu đối đáp không cần nhạc đệm</h2>
      <p>Theo tiếng Sán Dìu, <b>“Soọng”</b> là hát, <b>“Cô”</b> là ca. Mỗi bài thường là một bài thơ <b>thất ngôn tứ tuyệt</b> (4 câu, 7 chữ) ghi bằng chữ Hán – Nôm, được hát đối đáp nam nữ bằng giọng mộc, không nhạc đệm — trong đêm hát giao duyên, đám cưới, mừng nhà mới, ngày hội.</p>
      <ul class="facts">
        <li><b>2010</b><span>Bà Miêu Thị Nguyệt bắt tay sưu tầm, sao chép các bài Soọng Cô ở Nam Hòa.</span></li>
        <li><b>2012</b><span>Ra mắt Câu lạc bộ Soọng Cô xã Nam Hòa.</span></li>
        <li><b>2015</b><span>“Hát Sọong cô của người Sán Dìu” (Đồng Hỷ) vào Danh mục di sản văn hóa phi vật thể quốc gia — QĐ 3465/QĐ-BVHTTDL.</span></li>
        <li><b>2023</b><span>Lớp truyền dạy tại xóm Bờ Suối: 35 học viên người Sán Dìu.</span></li>
      </ul>
      ${sourceLine(SD, ["S1", "S2", "S3", "S7"])}
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div class="sec-head left"><span class="eyebrow">Học thử một bài của Nam Hòa</span><h2>${esc(nam.title)}</h2><p>${esc(nam.performer)} · ${esc(nam.region)}. Bấm vào bài để nghe theo nhịp, học từng câu và chơi trò chơi.</p></div>
    <div class="card frame">${lyricTable(SD, nam, { interactive: false })}
      <div class="lesson-actions"><a class="btn btn-red" href="bai-hat/${nam.id}/">${icon("play")} Học từng câu bài này</a><a class="link-arrow" href="lan-dieu/">Xem tất cả làn điệu ${icon("arrow-right")}</a></div>
      ${sourceLine(SD, nam.source)}
    </div>
  </div>
</section>

${team.length ? `<section class="band cream"><div class="wrap">
  <div class="sec-head"><span class="eyebrow">Hình ảnh &amp; giọng hát thật</span><h2>${ORNAMENT}<span>Trên nương chè cùng nghệ nhân</span>${ORNAMENT}</h2><p>Video nhóm dự án quay cùng các ông, các bà người Sán Dìu — bấm để xem ngay.</p></div>
  <div class="grid g3">${team.map((v) => teamVideoCard(SD, v, R)).join("")}</div>
  <p style="text-align:center;margin-top:26px"><a class="btn btn-navy" href="ghi-am/">${icon("video")} Vào thư viện video</a></p>
</div></section>` : ""}

${vids.length ? `<section class="band cream"><div class="wrap">
  <div class="sec-head"><span class="eyebrow">Giọng hát thật</span><h2>${ORNAMENT}<span>Nghe nghệ nhân hát Soọng Cô</span>${ORNAMENT}</h2><p>Bản ghi công khai của đài, báo và cộng đồng — nhúng trực tiếp, chỉ tải khi bạn bấm xem.</p></div>
  <div class="grid g3">${vids.map((v) => videoCard(SD, v, R)).join("")}</div>
  <p style="text-align:center;margin-top:26px"><a class="btn btn-navy" href="ghi-am/">${icon("video")} Vào thư viện video</a></p>
</div></section>` : ""}

<section class="band" id="home-posts" hidden><div class="wrap">
  <div class="sec-head"><span class="eyebrow">Thầy cô &amp; học sinh</span><h2>${ORNAMENT}<span>Bài viết mới</span>${ORNAMENT}</h2></div>
  <div class="grid g3"></div>
  <p style="text-align:center;margin-top:26px"><a class="btn btn-navy" href="bai-viet/">${icon("file-text")} Tất cả bài viết</a></p>
</div></section>

<section class="band navy">
  <div class="wrap quote-band">
    ${icon("quote")}
    <blockquote>“Không có những phương án bảo tồn cụ thể thì sớm muộn gì làn điệu này cũng mai một.”</blockquote>
    <cite>— Nghệ nhân Trịnh Ngọc Thông, xóm Na Quán</cite>
    ${sourceLine(SD, ["S2"])}
  </div>
</section>

<section class="band white">
  <div class="wrap">
    <div class="sec-head"><span class="eyebrow">Những người giữ lửa</span><h2>${ORNAMENT}<span>Nghệ nhân Soọng Cô Nam Hòa</span>${ORNAMENT}</h2></div>
    <div class="grid g4">${(SD.artisans || []).map((a) => `<a class="card" href="nghe-nhan/#${a.id}" style="text-decoration:none;color:inherit;text-align:center">
      ${portrait(a, "", "margin:6px auto 16px")}
      <h3 style="margin-bottom:4px">${esc(a.name)}</h3><p class="small muted" style="margin:0">${a.born ? "Sinh " + a.born + " · " : ""}${esc(a.place)}</p>
      <p class="small" style="color:var(--red);font-weight:600;margin:8px 0 0">${esc(a.role)}</p></a>`).join("")}</div>
  </div>
</section>

<section class="band tight cream">
  <div class="wrap split">
    <div><span class="eyebrow">Cộng đồng cùng làm</span><h2>Nhà bạn có người biết hát Soọng Cô?</h2>
      <p>Hãy ghi âm ông bà hát vài câu và gửi cho dự án, góp ý lời – phiên âm – dịch nghĩa, hoặc chỉ cho chúng tôi vị trí điểm sinh hoạt văn hóa của xóm.</p>
      <div class="hero-cta"><a class="btn btn-red" href="dong-gop/">${icon("hand-heart")} Gửi đóng góp</a><a class="btn btn-line" href="hoc-lieu/">${icon("qr-code")} Mã QR &amp; học liệu in</a></div></div>
    <div class="notice info">${icon("info")}<div><p><b>Trung thực nội dung:</b> mọi lời hát, từ ngữ, ảnh và vị trí đều ghi nguồn và nhãn kiểm định. Trang không dùng ảnh hay lời hát do AI tạo ra; chữ Hán phục dựng có gắn nhãn riêng.</p><p><a href="nguon/">Xem nguồn &amp; tình trạng kiểm định →</a></p></div></div>
  </div>
  <div class="wrap">${zaloCard(SD, R)}</div>
</section>`;

  return [{
    path: "", title: "Dân ca Sán Dìu Nam Hòa, Thái Nguyên",
    description: "Hát Soọng Cô (Sọng cô) của người Sán Dìu ở xã Nam Hòa, Thái Nguyên — di sản văn hóa phi vật thể quốc gia. Lời hát 3 lớp, giọng hát thật, từ điển Sán Dìu – Việt, bản đồ và trò chơi học tập.",
    scripts: [...PAY_JS, "assets/js/pages/posts.js"],
    body, bodyClass: "home", priority: "1.0",
    ogImage: heroKey ? P[heroKey].src : null,
    preload: heroKey ? `<link rel="preload" as="image" href="${P[heroKey].src}">` : "",
    jsonld: [{
      "@context": "https://schema.org", "@type": "WebSite", name: cfg.siteName, alternateName: [cfg.brandName, "Soọng Cô Nam Hòa"], url: cfg.siteUrl, inLanguage: "vi",
      description: cfg.tagline,
      potentialAction: { "@type": "SearchAction", target: cfg.siteUrl + "tim-kiem/?q={q}", "query-input": "required name=q" }
    }, {
      "@context": "https://schema.org", "@type": "CreativeWork", name: "Hát Sọong cô của người Sán Dìu",
      about: "Nghệ thuật trình diễn dân gian — di sản văn hóa phi vật thể quốc gia (QĐ 3465/QĐ-BVHTTDL, 13/10/2015)",
      locationCreated: { "@type": "Place", name: "Xã Nam Hòa, tỉnh Thái Nguyên, Việt Nam" }, inLanguage: "vi"
    }]
  }];
}
/* Ảnh chân dung nghệ nhân (ADR-010); chưa có ảnh thì hiện chữ viết tắt */
export const portrait = (a, rel, style = "") => a.photo
  ? `<div class="mono"${style ? ` style="${style}"` : ""}><img src="${rel}${a.photo.src}" alt="Chân dung ${esc(a.name)}" width="360" height="360" loading="lazy" decoding="async"></div>`
  : `<div class="mono"${style ? ` style="${style}"` : ""} aria-hidden="true">${esc(initials(a.name))}</div>`;
export function initials(name) { const w = name.split(" "); return (w[w.length - 2] || "")[0] + w[w.length - 1][0]; }
