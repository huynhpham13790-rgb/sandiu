// REQ-06, REQ-16, REQ-21 — Bản đồ hành trình: danh sách điểm dựng sẵn (SEO + chạy khi chưa tải bản đồ), Leaflet vẽ bằng assets/js/pages/map.js.
import { esc, icon, breadcrumbs, sourceLine, photo, credit, creditText } from "../lib/site.mjs";
import { pick, teamVideoLd } from "./parts.mjs";

/* REQ-21 — Tham quan 360°: ảnh bìa + nút bắt đầu dựng sẵn, assets/js/pages/tour360.js vẽ ảnh toàn cảnh khi bấm */
function tourSection(SD, id, R) {
  const t = SD.tours[id], v = t.video;
  const btn = (act, ic, label) => `<button type="button" data-act="${act}" aria-label="${label}" title="${label}">${icon(ic)}</button>`;
  return `<section class="band tight cream" id="tham-quan-360"><div class="wrap">
  <div class="sec-head left"><span class="eyebrow">Tham quan 360°</span><h2>${esc(t.title)}</h2>
    <p>Đi từ cổng, qua sân, vào trong đình${t.voice ? ", vừa đi vừa nghe thuyết minh" : ""}.</p></div>
  <div class="t360-cols"><div class="t360" id="tour" data-tour="${esc(id)}">
    <div class="t360-stage">
      <canvas tabindex="0" role="img" aria-label="Ảnh toàn cảnh 360° ${esc(t.title)}. Dùng phím mũi tên để nhìn quanh."></canvas>
      <div class="t360-pins"></div>
      <div class="t360-name" aria-live="polite" hidden></div>
      ${t.voice ? `<button type="button" class="t360-vbtn" data-act="voice" aria-pressed="false" hidden><span class="on">${icon("pause")}</span><span class="off">${icon("volume-2")}</span><b>Thuyết minh</b></button>
      <p class="t360-cap" aria-live="off" hidden></p><audio class="t360-voice" preload="none" src="${R}${esc(t.voice.src)}"></audio>` : ""}
      <div class="t360-hint" hidden>Kéo để nhìn quanh</div>
      <div class="t360-msg" role="status" hidden></div>
      <div class="t360-ctl" hidden>${btn("left", "chevron-left", "Xoay trái")}${btn("right", "chevron-right", "Xoay phải")}${btn("out", "minus", "Thu nhỏ")}${btn("in", "plus", "Phóng to")}${btn("full", "maximize", "Toàn màn hình")}</div>
      <button type="button" class="t360-start"><img src="${R}${esc(t.poster)}" alt="Mặt trước ${esc(t.title)}, nhìn từ sân" width="1600" height="900" loading="lazy" decoding="async"><span class="btn btn-red">${icon("play")} Bắt đầu tham quan${t.voice ? "<small>có giọng thuyết minh</small>" : ""}</span></button>
    </div>
    <div class="t360-strip" role="group" aria-label="Các vị trí trong đình">${t.scenes.map((s) => `<button type="button" data-scene="${esc(s.id)}" aria-pressed="false"><img src="${R}assets/img/360/${esc(s.id)}-nho.webp" alt="" width="400" height="225" loading="lazy" decoding="async"><span>${esc(s.name)}</span></button>`).join("")}</div>
  </div>
  <div class="t360-side">
    <video class="tv" controls playsinline preload="none" width="${v.w}" height="${v.h}" poster="${R}${esc(v.poster)}" src="${R}${esc(v.src)}" aria-label="${esc(v.title)}"></video>
    <p class="small muted">Video có lời thuyết minh, ${v.seconds} giây</p>
    <details open><summary>Về ngôi đình</summary>${t.intro.map((p) => `<p>${esc(p)}</p>`).join("")}${sourceLine(SD, t.source)}
      <p class="small muted">Ảnh: ${esc(t.author)}. Bảng ghi tên người công đức trong đình đã được làm mờ.</p></details>
  </div></div>
</div></section>`;
}

export default function map(SD) {
  const R = "../";
  const crumbs = [{ label: "Trang chủ", path: "" }, { label: "Bản đồ hành trình", path: "ban-do/" }];
  const types = SD.placeTypes;
  const typeOf = (id) => types.find((t) => t.id === id) || { name: id, color: "#555" };
  const journeyNo = (id) => { const i = (SD.journey || []).indexOf(id); return i >= 0 ? i + 1 : ""; };
  const places = SD.places;
  const ordered = (SD.journey || []).map((id) => places.find((p) => p.id === id)).filter(Boolean).concat(places.filter((p) => !(SD.journey || []).includes(p.id)));
  const approx = places.filter((p) => p.status === "minh-hoa").length;
  const tours = places.filter((p) => p.tour);
  const bg = pick(SD, ["tea", "landscape"]);
  const body = `
<section class="page-hero${bg ? " has-img" : ""}">${bg ? `<div class="bg">${photo(SD, bg, { rel: R })}</div>` : ""}<div class="wrap">${breadcrumbs(crumbs, R)}<span class="eyebrow" style="color:#f0b39f">Bản đồ số</span><h1>Hành trình Soọng Cô &amp; Vùng chè Nam Hòa</h1>
  <p>Điểm sinh hoạt, truyền dạy Soọng Cô, nhà văn hóa, vùng chè và nơi lưu giữ tư liệu — gợi ý một hành trình trải nghiệm văn hóa Sán Dìu ở Thái Nguyên.</p>
  ${tours.length ? `<div class="hero-cta"><a class="btn btn-red" href="#tham-quan-360" data-tour-open>${icon("play")} Tham quan đình làng 360°</a><a class="btn btn-ghost-light" href="#xem-ban-do">${icon("map")} Xem bản đồ</a></div>` : ""}</div>
  ${bg ? credit(SD.photos[bg]) : ""}</section>
${tours.map((p) => tourSection(SD, p.tour, R)).join("")}
<section class="band tight" id="xem-ban-do"><div class="wrap">
  <div class="sec-head left"><span class="eyebrow">Bản đồ</span><h2>Các điểm trong hành trình</h2></div>
  ${approx ? `<div class="notice warn" style="margin-bottom:16px">${icon("triangle-alert")}<div><p>${approx} điểm có ghim <b>nét đứt</b> là <b>vị trí ước lượng</b> (chưa có tọa độ được kiểm chứng). Chỉ ghim ở cấp xóm và nơi công cộng, không ghim nhà riêng. Bạn biết vị trí chính xác? <a href="${R}dong-gop/">Gửi đóng góp</a>.</p></div></div>` : ""}
  <div class="chips" role="group" aria-label="Lọc loại điểm" style="margin-bottom:16px">${types.filter((t) => places.some((p) => p.type === t.id)).map((t) => `<button type="button" class="chip" data-type="${t.id}" aria-pressed="true"><span style="width:12px;height:12px;border-radius:50%;background:${t.color};display:inline-block"></span>${esc(t.name)}</button>`).join("")}</div>
  <div class="map-layout">
    <div id="map" role="region" aria-label="Bản đồ tương tác"></div>
    <div><h2 style="font-size:24px">${icon("route")} Hành trình gợi ý</h2>
      <div class="place-list" id="place-list">${ordered.map((p) => {
        const t = typeOf(p.type);
        return `<button type="button" class="place" data-id="${p.id}" data-ptype="${p.type}"><span class="num" style="background:${t.color}">${journeyNo(p.id) || "•"}</span>
          <span><strong>${esc(p.name)}</strong>${p.status === "minh-hoa" ? ' <span class="badge warn">ước lượng</span>' : ""}<small style="display:block">${esc(t.name)}</small><small style="display:block;margin-top:4px">${esc(p.desc)}</small>${p.photo && SD.photos && SD.photos[p.photo] ? `<span class="place-ph">${photo(SD, p.photo, { rel: R, sizes: "420px" })}<small>${esc(creditText(SD.photos[p.photo]))}</small></span>` : ""}</span></button>${p.tour ? `<a class="btn btn-red btn-sm place-360" href="#tham-quan-360" data-tour-open data-ptype="${p.type}">${icon("play")} Tham quan 360°</a>` : ""}`;
      }).join("")}</div>
      ${(SD.placeGaps || []).map((g) => `<div class="notice info" style="margin-top:12px">${icon("info")}<div><p><b>${esc(typeOf(g.type).name)}:</b> ${esc(g.text)}${g.source ? ` <a href="${R}nguon/#src-${g.source}">[${g.source}]</a>` : ""} <a href="${R}dong-gop/">Đóng góp →</a></p></div></div>`).join("")}
    </div>
  </div>
  ${sourceLine(SD, [...new Set(places.flatMap((p) => [].concat(p.source)))])}
</div></section>`;
  return [{
    path: "ban-do/", title: "Bản đồ hành trình Soọng Cô & vùng chè Nam Hòa",
    description: `Bản đồ số ${places.length} địa điểm: câu lạc bộ, nơi truyền dạy hát Soọng Cô, nhà văn hóa, vùng chè ở Nam Hòa, Thái Nguyên. Tham quan 360° đình làng Đồng Chốc.`,
    body, crumbs,
    styles: ["assets/vendor/leaflet/leaflet.css"],
    scripts: ["data/sources.js", "data/songs.js", "data/places.js", "assets/vendor/leaflet/leaflet.js", "assets/js/pages/map.js", "assets/js/pages/tour360.js"],
    jsonld: [...tours.map((p) => ({ ...teamVideoLd(SD, SD.tours[p.tour].video), isAccessibleForFree: true, url: undefined, contentUrl: SD.config.siteUrl + SD.tours[p.tour].video.src })), {
      "@context": "https://schema.org", "@type": "ItemList", name: "Hành trình Soọng Cô & vùng chè Nam Hòa",
      itemListElement: ordered.filter((p) => p.status !== "minh-hoa").map((p, i) => ({
        "@type": "ListItem", position: i + 1,
        item: { "@type": "Place", name: p.name, description: p.desc, geo: { "@type": "GeoCoordinates", latitude: p.lat, longitude: p.lng } }
      }))
    }]
  }];
}
