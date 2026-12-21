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

  SD.pages.resources = {
    title: "QR & học liệu",
    render: function (el) {
      if (typeof window.qrcode !== "function") { el.innerHTML = '<div class="notice warn">Không tải được thư viện QR.</div>'; return; }
      var base = SD.qr.baseUrl();
      var targets = [["", "Trang chủ"], ["#/lan-dieu", "Kho làn điệu"], ["#/tro-choi", "Trò chơi trắc nghiệm"], ["#/tu-dien", "Từ điển mini"], ["#/ban-do", "Bản đồ hành trình"], ["#/dong-gop", "Góc đóng góp"]]
        .concat((SD.songs || []).map(function (s) { return ["#/lan-dieu/" + s.id, "Bài: " + s.title]; }));
      var docs = [
        ["loi-hat", "📜", "Tập lời hát Soọng Cô (3 cột)", "Toàn bộ lời: chữ gốc – phiên âm – dịch nghĩa, kèm nguồn"],
        ["tu-dien", "📖", "Bảng từ điển mini Sán Dìu – Việt", "Dùng làm phiếu tra cứu trong lớp"],
        ["phieu-trac-nghiem", "📝", "Phiếu trắc nghiệm văn hóa", "20 câu hỏi, trang cuối có đáp án cho giáo viên"],
        ["poster-qr", "🪧", "Poster mã QR khổ A4", "Dán ở lớp học, nhà văn hóa xóm, điểm du lịch"]
      ];
      el.innerHTML =
        '<div class="page-head"><div class="eyebrow">Học liệu</div><h1>Mã QR &amp; học liệu in ấn</h1>' +
        "<p>Quét mã để mở trang trên điện thoại. Học liệu in được tạo tự động từ dữ liệu mới nhất của trang web.</p></div>" +
        '<div class="grid cols-2"><div class="card stack"><h2>📱 Mã QR</h2>' +
          '<label for="qr-target" class="small muted">Mã QR dẫn tới:</label><select id="qr-target" class="input">' +
          targets.map(function (t, i) { return '<option value="' + i + '">' + U.esc(t[1]) + "</option>"; }).join("") + "</select>" +
          '<div class="qr-box" id="qr-box"></div><p class="small muted" style="word-break:break-all" id="qr-url"></p>' +
          '<div class="row"><a class="btn primary" id="qr-dl" download="qr-soong-co.png">⬇️ Tải ảnh QR (PNG)</a><button type="button" class="btn" id="qr-copy">📋 Sao chép link</button></div>' +
          (/^(localhost|127\.)/.test(location.hostname) || location.protocol === "file:" ? '<p class="small muted">Đang xem bản chạy thử trên máy; mã QR trỏ tới địa chỉ công khai trong <code>data/config.js</code>.</p>' : "") +
        "</div>" +
        '<div class="card stack"><h2>🖨️ Tải học liệu in ấn</h2><p class="small muted">Mở trang in → chọn <b>In</b> hoặc <b>Lưu dưới dạng PDF</b>.</p><div class="dl-list">' +
          docs.map(function (d) {
            return '<a class="dl" href="print.html?doc=' + d[0] + '" target="_blank" rel="noopener"><span class="ico" aria-hidden="true">' + d[1] + "</span><span><strong>" + d[2] + '</strong><span class="small muted">' + d[3] + "</span></span></a>";
          }).join("") +
        "</div></div></div>";

      var sel = U.$("#qr-target", el), box = U.$("#qr-box", el), dl = U.$("#qr-dl", el), urlEl = U.$("#qr-url", el);
      function draw() {
        var t = targets[parseInt(sel.value, 10)], url = base + t[0];
        var c = SD.qr.canvas(url, 8, 4);
        c.setAttribute("role", "img"); c.setAttribute("aria-label", "Mã QR tới " + t[1]);
        box.innerHTML = ""; box.appendChild(c);
        urlEl.textContent = url; dl.href = c.toDataURL("image/png");
        dl.setAttribute("download", "qr-" + (t[0].replace(/[^a-z0-9-]+/gi, "-").replace(/^-+|-+$/g, "") || "trang-chu") + ".png");
        el.setAttribute("data-qr-url", url);
      }
      sel.addEventListener("change", draw);
      U.$("#qr-copy", el).addEventListener("click", function () {
        var url = urlEl.textContent;
        if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { U.toast("Đã sao chép link."); }, function () { U.toast(url); });
        else U.toast(url);
      });
      draw();
    }
  };
})();
