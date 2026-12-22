// REQ-07, REQ-14 — Hỏi đáp về Soọng Cô: toàn bộ kho tri thức của trợ lý hiện thành trang FAQ (JSON-LD FAQPage).
import { esc, icon, breadcrumbs, sourceLine, photo, credit } from "../lib/site.mjs";

export default function faq(SD) {
  const R = "../";
  const crumbs = [{ label: "Trang chủ", path: "" }, { label: "Hỏi đáp", path: "hoi-dap/" }];
  const link = (l) => l || "";
  const body = `
<section class="page-hero has-img"><div class="bg">${photo(SD, "dinh-wide", { rel: R })}</div><div class="wrap">${breadcrumbs(crumbs, R)}<span class="eyebrow" style="color:#f0b39f">Hỏi – đáp</span><h1>Hỏi đáp về hát Soọng Cô</h1>
  <p>${SD.knowledge.length} câu hỏi thường gặp về Soọng Cô, người Sán Dìu và Nam Hòa — mỗi câu trả lời đều có nguồn. Đây cũng là dữ liệu mà Trợ lý dùng để trả lời.</p></div>${credit(SD.photos["dinh-wide"])}</section>
<section class="band tight"><div class="wrap" style="max-width:980px">
  <p><button type="button" class="btn btn-red" data-open-assistant>${icon("message-circle")} Hỏi trợ lý bằng lời của bạn</button></p>
  <div class="faq">${SD.knowledge.map((k) => `<details id="${k.id}"><summary>${esc(k.q[0])}${icon("chevron-down")}</summary>
    <div class="ans"><p>${esc(k.a)}</p>${k.link ? `<p><a class="link-arrow red" href="${R}${link(k.link)}">Xem thêm ${icon("arrow-right")}</a></p>` : ""}${sourceLine(SD, k.src)}</div></details>`).join("")}</div>
</div></section>`;
  return [{
    path: "hoi-dap/", title: "Hỏi đáp về hát Soọng Cô và người Sán Dìu",
    description: "Soọng Cô là gì? Hát vào dịp nào, trang phục Sán Dìu, nghệ nhân Nam Hòa, di sản quốc gia năm 2015… Giải đáp có nguồn về hát Soọng Cô của người Sán Dìu.",
    body, crumbs,
    jsonld: [{
      "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: SD.knowledge.filter((k) => k.id !== "ve-trang-web").map((k) => ({ "@type": "Question", name: k.q[0], acceptedAnswer: { "@type": "Answer", text: k.a } }))
    }]
  }];
}
