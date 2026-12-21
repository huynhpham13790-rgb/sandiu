/* REQ-06 — Bản đồ số "Hành trình Soọng Cô & Vùng chè Nam Hòa" (Leaflet + OpenStreetMap). */
(function () {
  "use strict";
  var SD = window.SD, U = SD.util;
  var map = null;

  function typeOf(id) { return (SD.placeTypes || []).filter(function (t) { return t.id === id; })[0] || { name: id, color: "#555" }; }
  function journeyNo(id) { var i = (SD.journey || []).indexOf(id); return i >= 0 ? i + 1 : ""; }
  function isApprox(p) { return p.status === "minh-hoa"; }

  function popup(p) {
    var t = typeOf(p.type);
    var songs = (p.songs || []).map(U.songById).filter(Boolean);
    return "<h3>" + U.esc(p.name) + "</h3>" +
      '<span class="badge" style="background:' + t.color + ';color:#fff">' + U.esc(t.name) + "</span> " +
      (isApprox(p) ? '<span class="badge warn">Vị trí minh họa</span>' : "") +
      "<p style=\"margin:6px 0\">" + U.esc(p.desc) + "</p>" +
      (songs.length ? "<p>🎵 " + songs.map(function (s) { return '<a href="#/lan-dieu/' + s.id + '">' + U.esc(s.title) + "</a>"; }).join(", ") + "</p>" : "") +
      (isApprox(p) ? '<p class="small muted">Tọa độ chưa xác định — điểm đặt tạm để minh họa hành trình.</p>'
        : '<a href="https://www.google.com/maps/dir/?api=1&destination=' + p.lat + "," + p.lng + '" target="_blank" rel="noopener">🧭 Chỉ đường (Google Maps)</a>') +
      U.sourceLine(p.source);
  }

  SD.pages.map = {
    title: "Bản đồ hành trình",
    render: function (el) {
      var places = SD.places || [], types = SD.placeTypes || [];
      var approxCount = places.filter(isApprox).length;
      el.innerHTML =
        '<div class="page-head"><div class="eyebrow">Bản đồ số</div><h1>Hành trình Soọng Cô &amp; Vùng chè Nam Hòa</h1>' +
        "<p>Ghim các điểm sinh hoạt Soọng Cô, nơi truyền dạy, nhà văn hóa xóm và nương chè — gợi ý một hành trình trải nghiệm văn hóa.</p></div>" +
        (approxCount ? '<div class="notice warn" style="margin-bottom:10px">📍 ' + approxCount + " điểm có ghim <b>nét đứt</b> là <b>vị trí minh họa</b> (chưa có tọa độ thật của xóm). Chỉ ghim ở cấp xóm, không ghim nhà riêng. Bạn biết vị trí chính xác? <a href=\"#/dong-gop\">Gửi đóng góp</a>.</div>" : "") +
        '<div class="chips" role="group" aria-label="Lọc loại điểm">' + types.map(function (t) {
          return '<button type="button" class="chip" data-type="' + t.id + '" aria-pressed="true"><span class="dot" style="background:' + t.color + '"></span>' + U.esc(t.name) + "</button>";
        }).join("") + "</div>" +
        '<div id="map" class="map-box" role="region" aria-label="Bản đồ"></div>' +
        '<div class="section"><h2>🚶 Hành trình gợi ý</h2><div class="place-list" id="place-list"></div></div>' +
        '<div class="section stack" id="gaps"></div>';

      var listEl = U.$("#place-list", el);
      var ordered = (SD.journey || []).map(function (id) { return places.filter(function (p) { return p.id === id; })[0]; }).filter(Boolean)
        .concat(places.filter(function (p) { return (SD.journey || []).indexOf(p.id) < 0; }));
      listEl.innerHTML = ordered.map(function (p) {
        var t = typeOf(p.type);
        return '<button type="button" class="place" data-id="' + p.id + '" data-ptype="' + p.type + '"><span class="num" style="background:' + t.color + '">' + (journeyNo(p.id) || "•") + "</span>" +
          '<span><strong>' + U.esc(p.name) + "</strong>" + (isApprox(p) ? ' <span class="badge warn">minh họa</span>' : "") +
          '<br><span class="small muted">' + U.esc(p.desc) + "</span></span></button>";
      }).join("");
      U.$("#gaps", el).innerHTML = (SD.placeGaps || []).map(function (g) {
        var t = typeOf(g.type);
        return '<div class="notice info"><b style="color:' + t.color + '">● ' + U.esc(t.name) + ":</b> " + U.esc(g.text) + ' <a href="#/dong-gop">Đóng góp →</a></div>';
      }).join("");

      if (typeof window.L === "undefined") {
        U.$("#map", el).innerHTML = '<div class="empty">Không tải được thư viện bản đồ. Danh sách điểm vẫn hiển thị bên dưới.</div>';
        return;
      }
      map = L.map(U.$("#map", el), { scrollWheelZoom: false, tap: true }).setView([SD.mapCenter.lat, SD.mapCenter.lng], SD.mapCenter.zoom);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      }).addTo(map);
      var markers = {}, groups = {};
      types.forEach(function (t) { groups[t.id] = L.layerGroup().addTo(map); });
      places.forEach(function (p) {
        var t = typeOf(p.type);
        var icon = L.divIcon({ className: "", iconSize: [30, 30], iconAnchor: [15, 30], popupAnchor: [0, -28],
          html: '<div class="pin' + (isApprox(p) ? " approx" : "") + '" style="background:' + t.color + '"><span>' + (journeyNo(p.id) || "•") + "</span></div>" });
        var m = L.marker([p.lat, p.lng], { icon: icon, title: p.name, alt: p.name }).bindPopup(popup(p), { maxWidth: 280 });
        (groups[p.type] || groups[types[0].id]).addLayer(m);
        markers[p.id] = m;
      });
      var path = (SD.journey || []).map(function (id) { return markers[id] && markers[id].getLatLng(); }).filter(Boolean);
      if (path.length > 1) L.polyline(path, { color: "#b23a2b", weight: 3, dashArray: "6 8", opacity: .8 }).addTo(map);
      var all = places.map(function (p) { return [p.lat, p.lng]; });
      if (all.length) map.fitBounds(all, { padding: [30, 30] });
      setTimeout(function () { if (map) map.invalidateSize(); }, 150);

      U.$$("[data-type]", el).forEach(function (b) {
        b.addEventListener("click", function () {
          var id = b.getAttribute("data-type"), on = b.getAttribute("aria-pressed") !== "true";
          b.setAttribute("aria-pressed", String(on));
          if (on) groups[id].addTo(map); else map.removeLayer(groups[id]);
          U.$$('.place[data-ptype="' + id + '"]', el).forEach(function (x) { x.hidden = !on; });
        });
      });
      listEl.addEventListener("click", function (e) {
        var b = e.target.closest(".place"); if (!b) return;
        var m = markers[b.getAttribute("data-id")]; if (!m) return;
        map.setView(m.getLatLng(), 15, { animate: false });
        m.openPopup();
        U.$("#map", el).scrollIntoView({ behavior: "smooth", block: "center" });
      });
      SD.currentMap = map;
    },
    /* Rời trang: dừng hiệu ứng, rồi HOÃN gỡ bản đồ ~0,4s — bộ hẹn giờ kết thúc hiệu ứng zoom của Leaflet (250ms)
     * vẫn chạy sau khi gỡ và gây lỗi "_leaflet_pos" nếu gỡ ngay (lỗi phát hiện bởi tests/e2e.html). */
    leave: function () {
      if (!map) return;
      var m = map; map = null; SD.currentMap = null;
      try { m.stop(); m.closePopup(); } catch (e) { /* */ }
      setTimeout(function () { try { m.off(); m.remove(); } catch (e) { /* đã gỡ */ } }, 400);
    }
  };
})();
