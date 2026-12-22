// REQ-16, REQ-17 — Thư viện video: video của nhóm dự án (ADR-007) ở trên cùng, rồi video công khai chỉ nhúng (ADR-005).
import { esc, icon, breadcrumbs, photo, credit } from "../lib/site.mjs";
import { videoCard, videoLd, teamVideoCard, teamVideoLd, pick } from "./parts.mjs";

const GROUPS = [
  { id: "nam-hoa", name: "Nam Hòa – Đồng Hỷ", test: (v) => /Nam Hòa|Đồng Hỷ/.test(v.region) },
  { id: "thai-nguyen", name: "Nơi khác ở Thái Nguyên", test: (v) => /Thái Nguyên/.test(v.region) && !/Nam Hòa|Đồng Hỷ/.test(v.region) },
  { id: "vung-khac", name: "Các vùng Sán Dìu khác", test: (v) => !/Thái Nguyên|Nam Hòa|Đồng Hỷ/.test(v.region) }
];

export default function recordings(SD) {
  const R = "../";
  const vids = SD.videos || [], team = SD.teamVideos || [];
  const crumbs = [{ label: "Trang chủ", path: "" }, { label: "Thư viện video", path: "ghi-am/" }];
  const bg = pick(SD, ["performance", "people", "festival", "landscape"]);
  const body = `
<section class="page-hero${bg ? " has-img" : ""}">${bg ? `<div class="bg">${photo(SD, bg, { rel: R })}</div>` : ""}
  <div class="wrap">${breadcrumbs(crumbs, R)}<span class="eyebrow" style="color:#f0b39f">Hình ảnh &amp; giọng hát thật</span><h1>Thư viện video Soọng Cô</h1>
  <p>Video nhóm dự án quay cùng các nghệ nhân, và các bản ghi Soọng Cô công khai của đài truyền hình, báo chí, cộng đồng. Video chỉ tải khi bạn bấm xem.</p></div>
  ${bg ? credit(SD.photos[bg]) : ""}
</section>
<section class="band tight"><div class="wrap">
  <div id="cloud-videos" hidden style="margin-bottom:48px"><h2>Video mới đăng</h2><div class="grid g3"></div>
    <p style="text-align:center;margin-top:22px"><button type="button" class="btn btn-line" id="cloud-more" hidden>Xem thêm video</button></p></div>
  ${team.length ? `<h2 id="nhom-du-an">Video của nhóm dự án <span class="badge red" style="vertical-align:middle">${team.length} video</span></h2>
  <div class="grid g3 team-grid" style="margin-bottom:48px">${team.map((v) => teamVideoCard(v, R)).join("")}</div>
  <h2 id="youtube">Video Soọng Cô trên YouTube</h2>` : ""}
  <div class="notice info" style="margin-bottom:22px">${icon("info")}<div><p>Các video dưới đây được nhóm tìm trên YouTube, đã kiểm tra nhúng được và xem khung hình để chắc có người biểu diễn; <b>chưa nghe hết từng video</b>. Mô tả ghi “theo tiêu đề” là lấy từ tiêu đề / mô tả của kênh đăng. Thầy cô, bà con thấy video nào không đúng Soọng Cô hoặc muốn gợi ý đoạn hát hay, xin báo ở <a href="${R}dong-gop/">Góc đóng góp</a>.</p></div></div>
  ${vids.length ? GROUPS.map((g) => {
    const list = vids.filter(g.test);
    if (!list.length) return "";
    return `<h3 id="${g.id}" style="margin-top:12px;font-size:24px">${esc(g.name)} <span class="badge info" style="vertical-align:middle">${list.length} video</span></h3>
      <div class="grid g3" style="margin-bottom:44px">${list.map((v) => videoCard(SD, v, R)).join("")}</div>`;
  }).join("") : `<div class="empty">${icon("headphones")}<p>Chưa có bản ghi nào được kiểm chứng.</p></div>`}
  <div class="grid g2">
    <div class="notice info">${icon("info")}<div><p><b>Về bản quyền:</b> video YouTube thuộc quyền của kênh đăng tải; trang chỉ nhúng bằng trình phát chính thức của YouTube (chế độ không cookie), không tải về hay cắt ghép lại. Bản ghi ở vùng khác được ghi rõ vùng để tránh nhầm với Nam Hòa.</p></div></div>
    <div class="notice">${icon("hand-heart")}<div><p><b>Gia đình bạn có bản ghi ông bà hát Soọng Cô?</b> Bản ghi của chính nghệ nhân Nam Hòa là tư liệu quý nhất. <a href="${R}dong-gop/">Gửi cho dự án →</a></p></div></div>
  </div>
</div></section>`;
  return [{
    path: "ghi-am/", title: "Thư viện video hát Soọng Cô",
    description: `Xem nghệ nhân Sán Dìu hát Soọng Cô: ${team.length} video nhóm dự án quay và ${vids.length} video công khai ở Nam Hòa, Đồng Hỷ, Thái Nguyên.`,
    scripts: ["data/config.js", "assets/js/cloud.js", "assets/js/pages/library-videos.js"],
    body, crumbs, jsonld: [...team.map((v) => teamVideoLd(SD, v)), ...vids.map(videoLd)]
  }];
}
