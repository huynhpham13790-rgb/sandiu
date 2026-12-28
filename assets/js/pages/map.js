/* REQ-06 — Bản đồ số "Hành trình Soọng Cô & Vùng chè Nam Hòa" (Leaflet + OpenStreetMap).
 * Danh sách điểm và nút lọc được dựng sẵn trong HTML (scripts/pages/map.mjs); tệp này chỉ vẽ bản đồ và gắn sự kiện. */
(function () {
  "use strict";
  var SD = window.SD, U = SD.util;
  var el = document.getElementById("map");
  if (!el) return;
  var ROOT = document.body.getAttribute("data-root") || "";
  function I(n) { return (SD.icons || {})[n] || ""; }
  function typeOf(id) { return (SD.placeTypes || []).filter(function (t) { return t.id === id; })[0] || { name: id, color: "#555" }; }
  function journeyNo(id) { var i = (SD.journey || []).indexOf(id); return i >= 0 ? i + 1 : ""; }
  function isApprox(p) { return p.status === "minh-hoa"; }

  function popup(p) {
    var t = typeOf(p.type);
    var songs = (p.songs || []).map(U.songById).filter(Boolean);
    var srcs = [].concat(p.source || []).map(function (id) { var s = U.source(id); return s ? '<a href="' + U.esc(s.url) + '" target="_blank" rel="noopener">' + U.esc(s.publisher) + "</a>" : ""; }).join("; ");
    return "<h3>" + U.esc(p.name) + "</h3>" +
      '<span class="badge" style="background:' + t.color + ';color:#fff">' + U.esc(t.name) + "</span> " +
      (isApprox(p) ? '<span class="badge warn">Vị trí ước lượng</span>' : "") +
      '<p style="margin:6px 0">' + U.esc(p.desc) + "</p>" +
      (p.tour ? '<p><a class="btn btn-red btn-sm" href="#tham-quan-360" data-tour-open>' + I("play") + " Tham quan 360°</a></p>" : "") +
      (songs.length ? "<p>" + songs.map(function (s) { return '<a href="' + ROOT + "bai-hat/" + s.id + '/">' + I("music") + " " + U.esc(s.title) + "</a>"; }).join(", ") + "</p>" : "") +
      (isApprox(p) ? '<p class="small muted">Tọa độ chưa kiểm chứng — điểm đặt gần đúng để minh họa hành trình.</p>'
        : '<a href="https://www.google.com/maps/dir/?api=1&destination=' + p.lat + "," + p.lng + '" target="_blank" rel="noopener">' + I("navigation") + " Chỉ đường (Google Maps)</a>") +
      (srcs ? '<p class="small muted" style="margin-top:6px">Nguồn: ' + srcs + "</p>" : "");
  }

  if (typeof window.L === "undefined") {
    el.innerHTML = '<div class="empty">Không tải được thư viện bản đồ. Danh sách điểm vẫn hiển thị bên cạnh.</div>';
    return;
  }
  var places = SD.places || [], types = SD.placeTypes || [];
  var map = L.map(el, { scrollWheelZoom: false }).setView([SD.mapCenter.lat, SD.mapCenter.lng], SD.mapCenter.zoom);
  if (window.innerWidth < 640) map.zoomControl.setPosition("bottomleft"); /* khung hẹp: nút +/- không đè lên tiêu đề chú thích */
  var OSM = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
  /* Lớp 1: ảnh nền lưu trong web — hiện ngay, không phụ thuộc máy chủ ngoài */
  if (SD.basemap) {
    map.createPane("nen").style.zIndex = 150;
    L.imageOverlay(ROOT + SD.basemap.src, SD.basemap.bounds, { pane: "nen", attribution: OSM, alt: "" }).addTo(map);
  }
  /* Lớp 2: nền chi tiết trực tuyến. Máy chủ nào không tải được ô nào thì chuyển sang máy chủ kế tiếp; hết thì còn lớp 1 */
  var TILES = [
    { url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png", opt: { maxZoom: 19, attribution: OSM } },
    { url: "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png", opt: { maxZoom: 19, subdomains: "abcd", attribution: OSM + ' &copy; <a href="https://carto.com/attributions">CARTO</a>' } }
  ];
  function useTiles(i) {
    if (!TILES[i]) return;
    var layer = L.tileLayer(TILES[i].url, TILES[i].opt), got = 0, bad = 0, left = false, timer;
    function next() { if (left || got) return; left = true; clearTimeout(timer); map.removeLayer(layer); useTiles(i + 1); }
    layer.on("tileload", function () { got++; });
    layer.on("tileerror", function () { bad++; if (bad >= 3) next(); });
    layer.addTo(map);
    timer = setTimeout(next, 6000);
  }
  useTiles(0);
  var markers = {}, groups = {};
  types.forEach(function (t) { groups[t.id] = L.layerGroup().addTo(map); });
  places.forEach(function (p) {
    var t = typeOf(p.type);
    var icon = L.divIcon({ className: "", iconSize: [34, 34], iconAnchor: [17, 34], popupAnchor: [0, -30],
      html: '<div class="pin' + (isApprox(p) ? " approx" : "") + '" style="background:' + t.color + '"><span>' + (journeyNo(p.id) || "•") + "</span></div>" });
    var m = L.marker([p.lat, p.lng], { icon: icon, title: p.name, alt: p.name }).bindPopup(popup(p), { maxWidth: 300 });
    (groups[p.type] || groups[types[0].id]).addLayer(m);
    markers[p.id] = m;
  });
  var path = (SD.journey || []).map(function (id) { return markers[id] && markers[id].getLatLng(); }).filter(Boolean);
  if (path.length > 1) L.polyline(path, { color: "#b8372a", weight: 3, dashArray: "6 8", opacity: .85 }).addTo(map);
  var all = places.filter(function (p) { return !p.far; }).map(function (p) { return [p.lat, p.lng]; });
  if (all.length) map.fitBounds(all, { padding: [36, 36] });
  setTimeout(function () { map.invalidateSize(); }, 150);

  U.$$("[data-type]").forEach(function (b) {
    b.addEventListener("click", function () {
      var id = b.getAttribute("data-type"), on = b.getAttribute("aria-pressed") !== "true";
      b.setAttribute("aria-pressed", String(on));
      if (on) groups[id].addTo(map); else map.removeLayer(groups[id]);
      U.$$('#place-list [data-ptype="' + id + '"]').forEach(function (x) { x.hidden = !on; });
    });
  });
  var list = document.getElementById("place-list");
  if (list) list.addEventListener("click", function (e) {
    var b = e.target.closest(".place"); if (!b) return;
    var m = markers[b.getAttribute("data-id")]; if (!m) return;
    map.setView(m.getLatLng(), 15, { animate: false });
    m.openPopup();
    if (window.innerWidth < 1000) el.scrollIntoView({ behavior: "smooth", block: "center" });
  });
  SD.currentMap = map;
})();
