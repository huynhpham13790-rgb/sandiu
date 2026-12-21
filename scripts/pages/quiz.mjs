// REQ-05 — Học hát đối đáp & trò chơi (quiz chạy bằng assets/js/pages/quiz.js, gắn vào #quiz-app).
import { esc, icon, breadcrumbs, photo, credit } from "../lib/site.mjs";
import { pick } from "./parts.mjs";

export default function quiz(SD) {
  const R = "../";
  const crumbs = [{ label: "Trang chủ", path: "" }, { label: "Học đối đáp", path: "hoc-doi-dap/" }];
  const bg = pick(SD, ["people", "performance", "festival", "tea"]);
  const pairs = SD.dialoguePairs.map((id) => SD.songs.find((s) => s.id === id)).filter(Boolean);
  const body = `
<section class="page-hero${bg ? " has-img" : ""}">${bg ? `<div class="bg">${photo(SD, bg, { rel: R })}</div>` : ""}
  <div class="wrap">${breadcrumbs(crumbs, R)}<span class="eyebrow" style="color:#f0b39f">Học tương tác</span><h1>Học hát đối đáp &amp; trò chơi</h1>
  <p>Đoán nghĩa câu hát, nối lời xướng với lời đáp, tìm hiểu văn hóa Sán Dìu — chơi một mình hoặc chia đội thi đấu ngay trong tiết Giáo dục địa phương. Mỗi câu đúng 10 điểm.</p></div>
  ${bg ? credit(SD.photos[bg]) : ""}
</section>
<section class="band tight"><div class="wrap">
  <div id="quiz-app" aria-live="polite"><noscript><div class="notice warn">${icon("triangle-alert")}<div><p>Cần bật JavaScript để chơi.</p></div></div></noscript></div>
</div></section>
<section class="band white tight"><div class="wrap">
  <div class="sec-head left"><span class="eyebrow">Hát đối đáp là gì?</span><h2>Một bên xướng – một bên đáp</h2>
  <p>Trong đêm hát Soọng Cô, hai bên nam – nữ (hoặc họ nhà trai – họ nhà gái) hát đố và hát đáp. Người đi hát phải thuộc sách hát, trích những câu hợp cảnh hợp tình để đáp lại. Các bài có đủ lời xướng – đáp để luyện:</p></div>
  <div class="grid g3">${pairs.map((s) => `<a class="pcard" href="${R}bai-hat/${s.id}/"><div class="body"><span class="eyebrow" style="margin:0">${esc(s.parts.map((p) => p.label).join(" ↔ "))}</span><h3>${esc(s.title)}</h3><p>“${esc(s.parts[0].lines[0].pa)}…”</p><span class="link-arrow red">Học từng câu ${icon("arrow-right")}</span></div></a>`).join("")}</div>
</div></section>`;
  return [{
    path: "hoc-doi-dap/", title: "Học hát đối đáp — trò chơi Soọng Cô cho học sinh",
    description: "Trò chơi học Soọng Cô: đoán nghĩa câu hát Sán Dìu, nối lời xướng – đáp, trắc nghiệm văn hóa Sán Dìu, thi đấu theo đội cho tiết Giáo dục địa phương.",
    body, crumbs, scripts: ["data/sources.js", "data/songs.js", "data/dictionary.js", "data/quiz.js", "assets/js/pages/quiz.js"]
  }];
}
