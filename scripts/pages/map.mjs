// REQ-06, REQ-16 — Bản đồ hành trình: danh sách điểm dựng sẵn (SEO + chạy khi chưa tải bản đồ), Leaflet vẽ bằng assets/js/pages/map.js.
import { esc, icon, breadcrumbs, sourceLine, photo, credit } from "../lib/site.mjs";
import { pick } from "./parts.mjs";

export default function map(SD) {
  const R = "../";
  const crumbs = [{ label: "Trang chủ", path: "" }, { label: "Bản đồ hành trình", path: "ban-do/" }];
  const types = SD.placeTypes;
  const typeOf = (id) => types.find((t) => t.id === id) || { name: id, color: "#555" };
  const journeyNo = (id) => { const i = (SD.journey || []).indexOf(id); return i >= 0 ? i + 1 : ""; };
  const places = SD.places;
  const ordered = (SD.journey || []).map((id) => places.find((p) => p.id === id)).filter(Boolean).concat(places.filter((p) => !(SD.journey || []).includes(p.id)));
  const approx = places.filter((p) => p.status === "minh-hoa").length;
  const bg = pick(SD, ["tea", "tea-2", "landscape"]);
  const body = `
<section class="page-hero${bg ? " has-img" : ""}">${bg ? `<div class="bg">${photo(SD, bg, { rel: R })}</div>` : ""}<div class="wrap">${breadcrumbs(crumbs, R)}<span class="eyebrow" style="color:#f0b39f">Bản đồ số</span><h1>Hành trình Soọng Cô &amp; Vùng chè Nam Hòa</h1>
  <p>Điểm sinh hoạt, truyền dạy Soọng Cô, nhà văn hóa, vùng chè và nơi lưu giữ tư liệu — gợi ý một hành trình trải nghiệm văn hóa Sán Dìu ở Thái Nguyên.</p></div>
  ${bg ? credit(SD.photos[bg]) : ""}</section>
<section class="band tight"><div class="wrap">
  ${approx ? `<div class="notice warn" style="margin-bottom:16px">${icon("triangle-alert")}<div><p>${approx} điểm có ghim <b>nét đứt</b> là <b>vị trí ước lượng</b> (chưa có tọa độ được kiểm chứng). Chỉ ghim ở cấp xóm và nơi công cộng, không ghim nhà riêng. Bạn biết vị trí chính xác? <a href="${R}dong-gop/">Gửi đóng góp</a>.</p></div></div>` : ""}
  <div class="chips" role="group" aria-label="Lọc loại điểm" style="margin-bottom:16px">${types.filter((t) => places.some((p) => p.type === t.id)).map((t) => `<button type="button" class="chip" data-type="${t.id}" aria-pressed="true"><span style="width:12px;height:12px;border-radius:50%;background:${t.color};display:inline-block"></span>${esc(t.name)}</button>`).join("")}</div>
  <div class="map-layout">
    <div id="map" role="region" aria-label="Bản đồ tương tác"></div>
    <div><h2 style="font-size:24px">${icon("route")} Hành trình gợi ý</h2>
      <div class="place-list" id="place-list">${ordered.map((p) => {
        const t = typeOf(p.type);
        return `<button type="button" class="place" data-id="${p.id}" data-ptype="${p.type}"><span class="num" style="background:${t.color}">${journeyNo(p.id) || "•"}</span>
          <span><strong>${esc(p.name)}</strong>${p.status === "minh-hoa" ? ' <span class="badge warn">ước lượng</span>' : ""}<small style="display:block">${esc(t.name)}</small><small style="display:block;margin-top:4px">${esc(p.desc)}</small>${p.photo && SD.photos && SD.photos[p.photo] ? `<span class="place-ph">${photo(SD, p.photo, { rel: R, sizes: "420px" })}<small>${esc(SD.photos[p.photo].author)} · ${esc(SD.photos[p.photo].license)}</small></span>` : ""}</span></button>`;
      }).join("")}</div>
      ${(SD.placeGaps || []).map((g) => `<div class="notice info" style="margin-top:12px">${icon("info")}<div><p><b>${esc(typeOf(g.type).name)}:</b> ${esc(g.text)}${g.source ? ` <a href="${R}nguon/#src-${g.source}">[${g.source}]</a>` : ""} <a href="${R}dong-gop/">Đóng góp →</a></p></div></div>`).join("")}
    </div>
  </div>
  ${sourceLine(SD, [...new Set(places.flatMap((p) => [].concat(p.source)))])}
</div></section>`;
  return [{
    path: "ban-do/", title: "Bản đồ hành trình Soọng Cô & vùng chè Nam Hòa",
    description: `Bản đồ số ${places.length} địa điểm: câu lạc bộ, nơi truyền dạy hát Soọng Cô, nhà văn hóa, vùng chè ở Nam Hòa – Thái Nguyên và Bảo tàng Văn hóa các dân tộc Việt Nam.`,
    body, crumbs,
    styles: ["assets/vendor/leaflet/leaflet.css"],
    scripts: ["data/sources.js", "data/songs.js", "data/places.js", "assets/vendor/leaflet/leaflet.js", "assets/js/pages/map.js"],
    jsonld: [{
      "@context": "https://schema.org", "@type": "ItemList", name: "Hành trình Soọng Cô & vùng chè Nam Hòa",
      itemListElement: ordered.filter((p) => p.status !== "minh-hoa").map((p, i) => ({
        "@type": "ListItem", position: i + 1,
        item: { "@type": "Place", name: p.name, description: p.desc, geo: { "@type": "GeoCoordinates", latitude: p.lat, longitude: p.lng } }
      }))
    }]
  }];
}
