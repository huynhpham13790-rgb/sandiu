/* REQ-11 — Trang "Nguồn tham khảo & trạng thái nội dung" (minh bạch nguồn gốc dữ liệu). */
(function () {
  "use strict";
  var SD = window.SD, U = SD.util;

  function count(list, st) { return (list || []).filter(function (x) { return x.status === st; }).length; }

  SD.pages.sources = {
    title: "Nguồn tham khảo",
    render: function (el) {
      var songs = SD.songs || [], dict = SD.dictionary || [], places = SD.places || [];
      var withMedia = songs.filter(function (s) { return s.media; }).length;
      var withSd = songs.filter(function (s) { return U.songLines(s).some(function (l) { return l.sd; }); }).length;
      var rows = [
        ["Bài hát có lời (phiên âm + dịch)", songs.length, songs.filter(function (s) { return s.isNamHoa; }).length + " bài sưu tầm tại Nam Hòa"],
        ["Bài có bản ghi âm / video", withMedia, withMedia ? "" : "Chưa có — cần nghệ nhân thu âm"],
        ["Bài có chữ gốc (Hán Nôm Sán Dìu)", withSd, withSd ? "" : "Chưa có — cần số hóa"],
        ["Mục từ điển", dict.length, count(dict, "nguon-cong-bo") + " có nguồn · " + count(dict, "suy-luan") + " suy luận cần xác nhận"],
        ["Câu hỏi văn hóa", (SD.quizCulture || []).length, "Đều có nguồn"],
        ["Điểm bản đồ", places.length, count(places, "minh-hoa") + " điểm vị trí minh họa"],
        ["Mục tri thức cho trợ lý", (SD.knowledge || []).length, "Đều có nguồn"]
      ];
      el.innerHTML =
        '<div class="page-head"><div class="eyebrow">Minh bạch</div><h1>Nguồn tham khảo &amp; trạng thái nội dung</h1>' +
        "<p>Trang web chỉ dùng tư liệu đã công bố hoặc do nghệ nhân cung cấp. Không tự sáng tác lời tiếng Sán Dìu.</p></div>" +
        '<div class="card"><h2>📊 Tình trạng dữ liệu</h2><div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:.92rem">' +
        rows.map(function (r) { return '<tr style="border-bottom:1px solid var(--line)"><td style="padding:8px 4px">' + U.esc(r[0]) + '</td><td style="padding:8px 4px;font-weight:800;color:var(--red)">' + r[1] + '</td><td style="padding:8px 4px" class="small muted">' + U.esc(r[2]) + "</td></tr>"; }).join("") +
        "</table></div></div>" +
        '<div class="card section"><h2>🏷️ Nhãn trạng thái</h2>' + Object.keys(SD.statusLabels).map(function (k) {
          var s = SD.statusLabels[k]; return "<p>" + U.statusBadge(k) + " " + U.esc(s.hint) + "</p>";
        }).join("") + "</div>" +
        '<div class="card section"><h2>📚 Danh mục nguồn</h2><ol>' + Object.keys(SD.sources).map(function (id) {
          var s = SD.sources[id];
          return '<li id="src-' + id + '" style="margin-bottom:8px"><b>[' + id + "]</b> " + U.esc(s.title) + ". <i>" + U.esc(s.publisher) + "</i>" + (s.date ? ", " + U.esc(s.date) : "") +
            '. <a href="' + U.esc(s.url) + '" target="_blank" rel="noopener">Xem nguồn ↗</a></li>';
        }).join("") + "</ol></div>" +
        '<div class="card section"><h2>🙏 Ghi công</h2><p>Trân trọng cảm ơn các nghệ nhân Soọng Cô xã Nam Hòa và các tác giả, cơ quan báo chí đã ghi chép, công bố tư liệu. Bản đồ © những người đóng góp OpenStreetMap. Thư viện: Leaflet (BSD-2), qrcode-generator (MIT).</p></div>';
    }
  };
})();
