/* REQ-08 — Góc đóng góp cộng đồng: chuẩn hóa link Google Form (data/config.js → googleFormUrl) để nhúng. */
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

  /* Trang /dong-gop/ được dựng sẵn bởi scripts/pages/misc.mjs (dùng SD.formLink ở trên). */
})();
