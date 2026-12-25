// REQ-04, REQ-14 — Từ điển Sán Dìu – Việt: mọi mục dựng sẵn trong HTML (máy tìm kiếm đọc được); JS chỉ lọc/tìm.
import { esc, icon, breadcrumbs, badge, sourceLine, photo, credit } from "../lib/site.mjs";
import { PAY_JS, wordLocked, wordLockNote } from "./parts.mjs";

export const wordId = (SD, w) => "tu-" + encodeURIComponent(SD.util.fold(w).replace(/ /g, "-"));

export default function dictionary(SD) {
  const R = "../";
  const crumbs = [{ label: "Trang chủ", path: "" }, { label: "Từ điển Sán Dìu – Việt", path: "tu-dien/" }];
  const groups = SD.dictGroups || [];
  const body = `
<section class="page-hero has-img"><div class="bg">${photo(SD, "students", { rel: R })}</div><div class="wrap">${breadcrumbs(crumbs, R)}<span class="eyebrow" style="color:#f0b39f">Từ điển mini</span><h1>Từ điển Sán Dìu – Việt</h1>
  <p>${SD.dictionary.length} từ đặc trưng trong lời hát Soọng Cô, kèm câu ví dụ lấy từ chính lời hát. Gõ có dấu hay không dấu đều tìm được.</p></div>${credit(SD.photos.students)}</section>
<section class="band tight"><div class="wrap">
  <div class="dict-tools">
    <div class="dict-search">${icon("search")}<label class="sr" for="dict-q">Tìm từ</label><input id="dict-q" type="search" placeholder="Ví dụ: soong, khach, cưới…" autocomplete="off"></div>
    <div class="chips" role="group" aria-label="Lọc theo nhóm"><button type="button" class="chip" data-g="tat-ca" aria-pressed="true">Tất cả</button>${groups.map((g) => `<button type="button" class="chip" data-g="${g.id}" aria-pressed="false">${esc(g.name)}</button>`).join("")}</div>
  </div>
  ${SD.config.pay.enabled ? `<div class="notice" id="dict-buy">${icon("book-a")}<div><p><b>Đang xem thử ${SD.config.pay.freeWords} từ.</b> Nạp một gói bất kỳ để xem hết ${SD.dictionary.length} từ. <button type="button" class="linklike" data-buy="">Mở khóa từ điển</button></p></div></div>` : ""}
  <p class="small muted" id="dict-count" aria-live="polite">${SD.dictionary.length} mục</p>
  <div class="entries" id="dict-list">${SD.dictionary.map((e) => {
    const ex = SD.dict.examples(e, 2);
    return `<article class="entry${wordLocked(SD, e) ? " dict-locked" : ""}" id="${wordId(SD, e.word)}" data-word="${esc(e.word)}" data-group="${e.group}">
      <div class="entry-head"><h2 class="entry-word">${esc(e.word)}</h2><button type="button" class="say-btn" data-say-word="${esc(e.word)}" aria-label="Nghe đọc “${esc(e.word)}” bằng giọng máy">${icon("volume-2")}</button>${badge(SD, e.status)}</div>
      ${wordLocked(SD, e) ? wordLockNote(e) : ""}${e.variants && e.variants.length ? `<div class="var">Cách ghi khác: ${esc(e.variants.join(", "))}</div>` : ""}
      <p class="mean">${esc(e.mean)}</p>${e.note ? `<p class="note">${esc(e.note)}</p>` : ""}
      ${ex.length ? `<div class="entry-ex"><ul>${ex.map((x) => `<li>${icon("music")} <i>“${esc(x.line.pa)}”</i> — ${esc(x.line.vn)} · <a href="${R}bai-hat/${x.song.id}/">${esc(x.song.title)}</a></li>`).join("")}</ul></div>` : ""}
      ${sourceLine(SD, e.source)}</article>`;
  }).join("")}</div>
  <p class="empty" id="dict-empty" hidden>${icon("search")}<br>Chưa có từ này trong từ điển. <a href="${R}dong-gop/">Đề xuất thêm từ →</a></p>
  <div class="notice warn" style="margin-top:28px">${icon("triangle-alert")}<div><p>Mục có nhãn <b>“Suy luận – cần xác nhận”</b> được suy ra từ đối chiếu lời hát với lời dịch, cần nghệ nhân xác nhận. Nút ${icon("volume-2")} dùng giọng máy đọc theo chữ quốc ngữ — <b>không phải</b> phát âm chuẩn tiếng Sán Dìu.</p></div></div>
</div></section>`;
  return [{
    path: "tu-dien/", title: "Từ điển Sán Dìu – Việt (từ trong lời hát Soọng Cô)",
    description: `Từ điển mini Sán Dìu – Việt: ${SD.dictionary.length} từ trong lời hát Soọng Cô như soọng cô, hác (khách), sếnh cô… kèm câu ví dụ, nguồn và trạng thái kiểm định.`,
    body, crumbs, scripts: [...PAY_JS, "data/dictionary.js", "assets/js/pages/dictionary.js"],
    jsonld: [{
      "@context": "https://schema.org", "@type": "DefinedTermSet", name: "Từ điển Sán Dìu – Việt (Soọng Cô)", inLanguage: "vi",
      hasDefinedTerm: SD.dictionary.map((e) => ({ "@type": "DefinedTerm", name: e.word, ...(wordLocked(SD, e) ? {} : { description: e.mean }), url: SD.config.siteUrl + "tu-dien/#" + wordId(SD, e.word) }))
    }]
  }];
}
