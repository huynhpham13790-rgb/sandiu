/* Khởi động ứng dụng: dựng điều hướng, chân trang, trợ lý, bộ định tuyến. REQ-10 (điều hướng dưới cho điện thoại) */
(function () {
  "use strict";
  var SD = window.SD, U = SD.util;

  var NAV = [
    { key: "", href: "#/", ico: "🏠", label: "Trang chủ", bottom: true },
    { key: "lan-dieu", href: "#/lan-dieu", ico: "🎶", label: "Làn điệu", bottom: true },
    { key: "tu-dien", href: "#/tu-dien", ico: "📖", label: "Từ điển", bottom: true },
    { key: "tro-choi", href: "#/tro-choi", ico: "🎯", label: "Trò chơi", bottom: true },
    { key: "ban-do", href: "#/ban-do", ico: "🗺️", label: "Bản đồ" },
    { key: "dong-gop", href: "#/dong-gop", ico: "🎙️", label: "Đóng góp" },
    { key: "hoc-lieu", href: "#/hoc-lieu", ico: "🖨️", label: "QR & học liệu" },
    { key: "nguon", href: "#/nguon", ico: "📚", label: "Nguồn" }
  ];
  var MORE_KEYS = ["ban-do", "dong-gop", "hoc-lieu", "nguon"];

  SD.app = {
    markActive: function (key) {
      U.$$("[data-nav]").forEach(function (a) {
        var on = a.getAttribute("data-nav") === key;
        a.classList.toggle("active", on);
        if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
      });
      var more = U.$("#more-btn");
      if (more) more.classList.toggle("active", MORE_KEYS.indexOf(key) >= 0);
      closeSheet();
    }
  };
  function openSheet() { U.$("#more-sheet").hidden = false; }
  function closeSheet() { var s = U.$("#more-sheet"); if (s) s.hidden = true; }

  function build() {
    U.$("#topnav").innerHTML = NAV.map(function (n) { return '<a data-nav="' + n.key + '" href="' + n.href + '">' + n.label + "</a>"; }).join("");
    U.$("#bottomnav").innerHTML = NAV.filter(function (n) { return n.bottom; }).map(function (n) {
      return '<a data-nav="' + n.key + '" href="' + n.href + '"><span class="ico" aria-hidden="true">' + n.ico + "</span>" + n.label + "</a>";
    }).join("") + '<button type="button" id="more-btn" aria-haspopup="dialog"><span class="ico" aria-hidden="true">☰</span>Thêm</button>';
    U.$("#more-grid").innerHTML = NAV.concat([{ key: "tro-ly", href: "#/tro-ly", ico: "💬", label: "Trợ lý AI" }]).map(function (n) {
      return '<a data-nav="' + n.key + '" href="' + n.href + '"' + (n.key === "tro-ly" ? " data-open-assistant" : "") + '><span class="ico" aria-hidden="true">' + n.ico + "</span>" + n.label + "</a>";
    }).join("");
    U.$("#more-btn").addEventListener("click", openSheet);
    U.$$("[data-close-sheet]").forEach(function (b) { b.addEventListener("click", closeSheet); });
    U.$("#more-grid").addEventListener("click", function (e) { if (e.target.closest("a")) closeSheet(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeSheet(); });

    var c = SD.config;
    U.$("#site-footer").innerHTML =
      "<p><b>" + U.esc(c.siteName) + "</b> — " + U.esc(c.tagline) + ".</p>" +
      (c.author ? "<p>Thực hiện: " + U.esc(c.author) + "</p>" : "") +
      '<p><a href="#/nguon">Nguồn tham khảo</a> · <a href="#/hoc-lieu">Mã QR</a> · <a href="tools/dong-bo-loi.html">Công cụ giáo viên: đồng bộ lời</a></p>' +
      "<p>Bản đồ © OpenStreetMap. Lời hát thuộc về cộng đồng Sán Dìu và các nguồn đã ghi.</p>";
  }

  function boot() {
    build();
    SD.assistant.init();
    window.addEventListener("hashchange", SD.router.render);
    SD.router.render();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
