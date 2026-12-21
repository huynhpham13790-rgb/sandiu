/* REQ-08 — Góc đóng góp cộng đồng: nhúng Google Form (link cấu hình ở data/config.js → googleFormUrl). */
(function () {
  "use strict";
  var SD = window.SD, U = SD.util;

  /* Hàm thuần: chuẩn hóa link Form → { embed, open } hoặc null nếu không hợp lệ */
  SD.formLink = function (url) {
    url = String(url || "").trim();
    if (!url) return null;
    var m = url.match(/^https:\/\/docs\.google\.com\/forms\/(?:u\/\d+\/)?d\/(e\/)?([A-Za-z0-9_-]+)/);
    if (m) {
      var base = "https://docs.google.com/forms/d/" + (m[1] || "") + m[2] + "/viewform";
      return { embed: base + "?embedded=true", open: base };
    }
    if (/^https:\/\/forms\.gle\/[A-Za-z0-9]+$/.test(url)) return { embed: null, open: url };
    return null;
  };

  SD.pages.contribute = {
    title: "Góc đóng góp",
    render: function (el) {
      var link = SD.formLink(SD.config.googleFormUrl);
      var formHtml;
      if (link && link.embed) {
        formHtml = '<div class="card"><p class="row" style="justify-content:space-between"><b>📝 Biểu mẫu đóng góp</b><a class="btn small" href="' + U.esc(link.open) + '" target="_blank" rel="noopener">Mở toàn màn hình ↗</a></p>' +
          '<iframe class="form-embed" src="' + U.esc(link.embed) + '" title="Biểu mẫu đóng góp Soọng Cô" loading="lazy">Đang tải…</iframe></div>';
      } else if (link) {
        formHtml = '<div class="card" style="text-align:center"><p>📝 Biểu mẫu đóng góp mở ở trang Google Forms.</p><a class="btn primary" href="' + U.esc(link.open) + '" target="_blank" rel="noopener">Mở biểu mẫu ↗</a></div>';
      } else {
        formHtml = '<div class="notice warn"><b>⚙️ Biểu mẫu chưa được cấu hình.</b> Ban quản trị cần tạo Google Form và dán đường link vào mục <code>googleFormUrl</code> trong file <code>data/config.js</code> (hướng dẫn chi tiết trong <code>docs/content-guide.md</code>).</div>' +
          '<div class="card section"><h3>Gợi ý các câu hỏi cho Google Form</h3><ol>' +
          "<li>Họ tên người gửi, lớp/xóm (tùy chọn)</li><li>Loại đóng góp: bản ghi làn điệu mới · sửa lời/phiên âm/dịch nghĩa · từ vựng mới · tọa độ địa điểm · góp ý giao diện</li>" +
          "<li>Tên bài / chủ đề (Hát mừng quê hương, Hát khi hái chè, Hát giao duyên, Hát đám cưới…)</li><li>Người hát (nghệ nhân) và xóm — <i>đã được người hát đồng ý công khai chưa?</i></li>" +
          "<li>Tải lên file ghi âm / video (Google Form hỗ trợ “Tải tệp lên”)</li><li>Lời hát: chữ gốc · phiên âm · dịch nghĩa (nếu có)</li><li>Góp ý khác</li></ol></div>";
      }
      el.innerHTML =
        '<div class="page-head"><div class="eyebrow">Cộng đồng cùng làm</div><h1>Góc đóng góp</h1>' +
        "<p>Bà con, thầy cô và các em học sinh có thể gửi thêm bản ghi âm làn điệu mới, sửa lời – phiên âm – dịch nghĩa, hoặc góp ý hoàn thiện trang web.</p></div>" +
        formHtml +
        '<div class="grid cols-2 section">' +
          '<div class="card"><h3>🎙️ Mẹo ghi âm làn điệu (30–60 giây)</h3><ul>' +
            "<li>Xin phép nghệ nhân trước khi ghi và hỏi ý kiến về việc đăng lên mạng.</li>" +
            "<li>Chọn nơi yên tĩnh, để điện thoại cách người hát khoảng 30–50 cm.</li>" +
            "<li>Đầu bản ghi đọc rõ: tên bài, tên người hát, xóm, ngày ghi.</li>" +
            "<li>Nếu được, nhờ nghệ nhân đọc chậm từng câu để ghi lại phiên âm và nghĩa.</li></ul></div>" +
          '<div class="card"><h3>✅ Nội dung được tiếp nhận thế nào?</h3><p>Nhóm thực hiện đối chiếu với nghệ nhân, sau đó cập nhật lên web kèm ghi công người đóng góp. Mỗi nội dung có nhãn trạng thái:</p><p class="row">' +
            Object.keys(SD.statusLabels).map(function (k) { return U.statusBadge(k); }).join(" ") + "</p></div>" +
        "</div>";
    }
  };
})();
