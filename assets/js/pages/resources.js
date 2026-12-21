/* REQ-09 — Khu vực QR Code & tải học liệu in ấn. QR sinh tại chỗ (thư viện qrcode-generator, MIT). */
(function () {
  "use strict";
  var SD = window.SD, U = SD.util;

  SD.qr = {
    baseUrl: function () {
      var u = (SD.config.siteUrl || "").trim();
      if (!u) u = location.href.split("#")[0].replace(/[^/]*$/, "");
      return u.replace(/\/?$/, "/");
    },
    /* Vẽ QR lên canvas, trả về canvas */
    canvas: function (text, scale, margin) {
      var qr = window.qrcode(0, "M"); qr.addData(text, "Byte"); qr.make();
      var n = qr.getModuleCount(); scale = scale || 8; margin = margin == null ? 4 : margin;
      var size = (n + margin * 2) * scale, c = document.createElement("canvas");
      c.width = c.height = size;
      var g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, size, size); g.fillStyle = "#1f2430";
      for (var r = 0; r < n; r++) for (var k = 0; k < n; k++) if (qr.isDark(r, k)) g.fillRect((k + margin) * scale, (r + margin) * scale, scale, scale);
      return c;
    }
  };

  /* Trang /hoc-lieu/: danh sách đích QR dựng sẵn trong <select id="qr-target"> (value = đường dẫn tương đối) */
  if (typeof document === "undefined") return;
  var sel = document.getElementById("qr-target");
  if (!sel) return;
  var page = document.getElementById("qr-page"), box = U.$("#qr-box"), dl = U.$("#qr-dl"), urlEl = U.$("#qr-url");
  if (typeof window.qrcode !== "function") { box.innerHTML = '<div class="notice warn">Không tải được thư viện QR.</div>'; return; }
  var base = SD.qr.baseUrl();
  function draw() {
    var path = sel.value, label = sel.options[sel.selectedIndex].text, url = base + path;
    var c = SD.qr.canvas(url, 8, 4);
    c.setAttribute("role", "img"); c.setAttribute("aria-label", "Mã QR tới " + label);
    box.innerHTML = ""; box.appendChild(c);
    urlEl.textContent = url; dl.href = c.toDataURL("image/png");
    dl.setAttribute("download", "qr-" + (path.replace(/[^a-z0-9-]+/gi, "-").replace(/^-+|-+$/g, "") || "trang-chu") + ".png");
    page.setAttribute("data-qr-url", url);
  }
  sel.addEventListener("change", draw);
  U.$("#qr-copy").addEventListener("click", function () {
    var url = urlEl.textContent;
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { U.toast("Đã sao chép link."); }, function () { U.toast(url); });
    else U.toast(url);
  });
  draw();
})();
