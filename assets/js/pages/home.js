/* REQ-01 — Trang chủ: giới thiệu dự án, bản sắc Sán Dìu ở Nam Hòa, mục tiêu bảo tồn Soọng Cô. */
(function () {
  "use strict";
  var SD = window.SD, U = SD.util;

  var heroArt =
    '<svg class="hero-art" viewBox="0 0 400 120" preserveAspectRatio="none" aria-hidden="true">' +
    '<circle cx="320" cy="34" r="20" fill="#f3c6bd" opacity=".9"/>' +
    '<path d="M0 70 C60 40 120 50 170 66 C220 82 270 40 330 52 C370 60 390 70 400 66 V120 H0Z" fill="#34467f"/>' +
    '<path d="M0 88 C70 64 130 72 200 86 C260 98 320 70 400 80 V120 H0Z" fill="#2e7d4f"/>' +
    '<g stroke="#5fae7f" stroke-width="3" fill="none" opacity=".8">' +
    '<path d="M10 104 C80 88 150 92 220 102 C290 112 340 92 395 96"/>' +
    '<path d="M0 114 C70 100 150 104 230 112 C300 120 350 104 400 108"/></g>' +
    '<path d="M0 116 H400 V120 H0Z" fill="#b23a2b"/></svg>';

  SD.pages.home = {
    title: "",
    render: function (el) {
      var songs = SD.songs || [], dict = SD.dictionary || [], quiz = SD.quizCulture || [];
      var features = [
        ["#/lan-dieu", "🎶", "Kho làn điệu", "Nghe – xem lời 3 cột: chữ gốc, phiên âm, dịch nghĩa"],
        ["#/tu-dien", "📖", "Từ điển mini", "Tra nhanh từ Sán Dìu – Việt, không cần gõ dấu"],
        ["#/tro-choi", "🎯", "Trò chơi", "Đoán nghĩa, nối câu đối đáp, thi đấu theo đội"],
        ["#/ban-do", "🗺️", "Bản đồ hành trình", "Soọng Cô & vùng chè Nam Hòa"],
        ["#/tro-ly", "💬", "Trợ lý hỏi – đáp", "Hỏi về lịch sử, trang phục, lời hát"],
        ["#/dong-gop", "🎙️", "Góc đóng góp", "Gửi bản ghi làn điệu, góp ý hoàn thiện"],
        ["#/hoc-lieu", "🖨️", "QR & học liệu", "Mã QR, phiếu in cho tiết Giáo dục địa phương"],
        ["#/nguon", "📚", "Nguồn tham khảo", "Tư liệu gốc và trạng thái kiểm định"]
      ];
      el.innerHTML =
        '<section class="hero">' +
          '<div class="eyebrow">Di sản văn hóa phi vật thể quốc gia</div>' +
          "<h1>Hát Soọng Cô của người Sán Dìu ở Nam Hòa</h1>" +
          "<p>" + U.esc(SD.config.tagline) + ". Nghe làn điệu, đọc lời song song ba cột, tra từ, chơi trò chơi và khám phá hành trình văn hóa — ngay trên điện thoại.</p>" +
          '<div class="hero-actions"><a class="btn red" href="#/lan-dieu">🎶 Nghe làn điệu</a><a class="btn" href="#/tro-choi">🎯 Chơi trắc nghiệm</a></div>' +
          heroArt +
        "</section>" +

        '<section class="section stats" aria-label="Số liệu nhanh">' +
          '<div class="stat"><b>' + songs.length + "</b><span>bài hát có lời</span></div>" +
          '<div class="stat"><b>' + dict.length + "</b><span>mục từ điển</span></div>" +
          '<div class="stat"><b>' + quiz.length + "+</b><span>câu hỏi</span></div>" +
        "</section>" +

        '<section class="section card heritage">' +
          '<div class="seal" aria-hidden="true">🏛️</div><div>' +
          "<h2>Soọng Cô là gì?</h2>" +
          "<p>Theo tiếng Sán Dìu, <b>\"Soọng\"</b> là hát, <b>\"Cô\"</b> là ca. Đây là làn điệu dân ca trữ tình với lời hát đối đáp nam nữ, mỗi bài thường là một bài thơ <b>thất ngôn tứ tuyệt</b> ghi bằng chữ Hán Nôm. Soọng Cô được hát không cần nhạc đệm — chỉ giọng hát mộc mạc, chân thành.</p>" +
          "<p><b>Hát Sọong cô của người Sán Dìu</b> (huyện Đồng Hỷ cũ, Thái Nguyên) được đưa vào Danh mục di sản văn hóa phi vật thể quốc gia theo <b>Quyết định 3465/QĐ-BVHTTDL ngày 13/10/2015</b>.</p>" +
          U.sourceLine(["S1", "S2", "S7"]) +
        "</div></section>" +

        '<section class="section"><div class="eyebrow">Bản sắc Sán Dìu ở Nam Hòa</div>' +
          '<div class="grid cols-2">' +
            '<div class="card"><h3>🏘️ Cộng đồng</h3><p>Xã Nam Hòa (tỉnh Thái Nguyên; từ 01/7/2025 gồm cả xã Cây Thị cũ) có đông đồng bào Sán Dìu, với tiếng nói, chữ viết và kho tàng văn hóa riêng. Ở xóm Na Quán, người Sán Dìu chiếm hơn 90% dân số.</p>' + U.sourceLine(["S1", "S2", "S8"]) + "</div>" +
            '<div class="card"><h3>👵 Những người giữ lửa</h3><p>Nghệ nhân <b>Trịnh Ngọc Thông</b> (sinh 1943) đã sưu tầm, dịch lại hơn 5.000 bài Soọng Cô chữ Hán cổ; bà <b>Miêu Thị Nguyệt</b> (sinh 1942) đặt nền móng cho CLB Soọng Cô xã từ năm 2012; nghệ nhân <b>Vi Thị Chanh</b> (xóm Chí Son) mở lớp dạy các cháu.</p>' + U.sourceLine(["S2", "S1"]) + "</div>" +
          "</div>" +
          '<p class="quote section">"Không có những phương án bảo tồn cụ thể thì sớm muộn gì làn điệu này cũng mai một." — Nghệ nhân Trịnh Ngọc Thông</p>' + U.sourceLine("S2") +
        "</section>" +

        '<section class="section card"><h2>🎯 Mục tiêu của dự án</h2><ul>' +
          "<li><b>Số hóa</b> lời hát Soọng Cô theo 3 lớp: chữ gốc – phiên âm – dịch nghĩa, gắn với bản ghi âm của nghệ nhân.</li>" +
          "<li><b>Truyền dạy</b> cho học sinh qua trò chơi, phiếu học tập dùng ngay trong tiết Giáo dục địa phương.</li>" +
          "<li><b>Lan tỏa</b> tới du khách qua bản đồ hành trình Soọng Cô & vùng chè Nam Hòa.</li>" +
          "<li><b>Cộng đồng cùng làm</b>: bà con, học sinh gửi thêm bản ghi, góp ý hoàn thiện.</li></ul></section>" +

        '<section class="section"><h2>Khám phá</h2><div class="feature-grid">' +
          features.map(function (f) {
            return '<a class="feature" href="' + f[0] + '"' + (f[0] === "#/tro-ly" ? " data-open-assistant" : "") + '><span class="ico" aria-hidden="true">' + f[1] + "</span><strong>" + f[2] + '</strong><span class="small">' + f[3] + "</span></a>";
          }).join("") +
        "</div></section>" +

        '<section class="section notice info">ℹ️ Mọi lời hát, từ ngữ và thông tin trên trang đều ghi nguồn và nhãn trạng thái kiểm định. Nội dung đang được bổ sung cùng nghệ nhân Nam Hòa — xem <a href="#/nguon">Nguồn tham khảo</a>.</section>';
    }
  };
})();
