// REQ-16, REQ-17 — Thư viện ghi âm: bản ghi giọng hát thật (video công khai, chỉ nhúng — ADR-005).
import { esc, icon, breadcrumbs, photo, credit } from "../lib/site.mjs";
import { videoCard, videoLd, pick } from "./parts.mjs";

const GROUPS = [
  { id: "nam-hoa", name: "Nam Hòa – Đồng Hỷ", test: (v) => /Nam Hòa|Đồng Hỷ/.test(v.region) },
  { id: "thai-nguyen", name: "Nơi khác ở Thái Nguyên", test: (v) => /Thái Nguyên/.test(v.region) && !/Nam Hòa|Đồng Hỷ/.test(v.region) },
  { id: "vung-khac", name: "Các vùng Sán Dìu khác", test: (v) => !/Thái Nguyên|Nam Hòa|Đồng Hỷ/.test(v.region) }
];

export default function recordings(SD) {
  const R = "../";
  const vids = SD.videos || [];
  const crumbs = [{ label: "Trang chủ", path: "" }, { label: "Thư viện ghi âm", path: "ghi-am/" }];
  const bg = pick(SD, ["performance", "people", "festival", "landscape"]);
  const body = `
<section class="page-hero${bg ? " has-img" : ""}">${bg ? `<div class="bg">${photo(SD, bg, { rel: R })}</div>` : ""}
  <div class="wrap">${breadcrumbs(crumbs, R)}<span class="eyebrow" style="color:#f0b39f">Giọng hát thật</span><h1>Thư viện ghi âm Soọng Cô</h1>
  <p>Nghe – xem nghệ nhân Sán Dìu hát Soọng Cô qua các bản ghi công khai của đài truyền hình, báo chí và cộng đồng. Video được nhúng trực tiếp từ YouTube và chỉ tải khi bạn bấm xem.</p></div>
  ${bg ? credit(SD.photos[bg]) : ""}
</section>
<section class="band tight"><div class="wrap">
  <div class="notice info" style="margin-bottom:22px">${icon("info")}<div><p>Video được nhóm tìm trên YouTube, đã kiểm tra nhúng được và xem khung hình để chắc có người biểu diễn; <b>chưa nghe hết từng video</b>. Mô tả ghi “theo tiêu đề” là lấy từ tiêu đề / mô tả của kênh đăng. Thầy cô, bà con thấy video nào không đúng Soọng Cô hoặc muốn gợi ý đoạn hát hay, xin báo ở <a href="${R}dong-gop/">Góc đóng góp</a>.</p></div></div>
  ${vids.length ? GROUPS.map((g) => {
    const list = vids.filter(g.test);
    if (!list.length) return "";
    return `<h2 id="${g.id}" style="margin-top:12px">${esc(g.name)} <span class="badge info" style="vertical-align:middle">${list.length} video</span></h2>
      <div class="grid g3" style="margin-bottom:44px">${list.map((v) => videoCard(SD, v, R)).join("")}</div>`;
  }).join("") : `<div class="empty">${icon("headphones")}<p>Chưa có bản ghi nào được kiểm chứng.</p></div>`}
  <div class="grid g2">
    <div class="notice info">${icon("info")}<div><p><b>Về bản quyền:</b> các video thuộc quyền của kênh đăng tải. Trang chỉ nhúng bằng trình phát chính thức của YouTube (chế độ không cookie), không tải về hay cắt ghép lại. Bản ghi ở vùng khác được ghi rõ vùng để tránh nhầm với Nam Hòa.</p></div></div>
    <div class="notice">${icon("hand-heart")}<div><p><b>Gia đình bạn có bản ghi ông bà hát Soọng Cô?</b> Bản ghi của chính nghệ nhân Nam Hòa là tư liệu quý nhất. <a href="${R}dong-gop/">Gửi cho dự án →</a></p></div></div>
  </div>
</div></section>`;
  return [{
    path: "ghi-am/", title: "Thư viện ghi âm — giọng hát Soọng Cô thật",
    description: `Nghe nghệ nhân Sán Dìu hát Soọng Cô: ${vids.length} bản ghi video công khai ở Nam Hòa, Đồng Hỷ, Thái Nguyên và các vùng Sán Dìu khác.`,
    body, crumbs, jsonld: vids.map(videoLd)
  }];
}
