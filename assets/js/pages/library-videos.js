/* REQ-18 — Mục "Video mới đăng" ở đầu Thư viện video: video do quản trị viên thêm (ADR-009). Không có hoặc lỗi mạng thì mục này ẩn. */
(function () {
  "use strict";
  var SD = window.SD, U = SD.util, C = SD.cloud, PAGE = 12;
  function card(v) {
    var id = C.youtubeId(v.youtube), t = U.esc(v.tieuDe), d = new Date(v.tao); if (!id) return "";
    return '<article class="vcard"><div class="yt" data-yt="' + id + '" data-start="0"><button type="button" style="background-image:url(\'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg\')" aria-label="Phát video: ' + t + '"><span class="play">' + ((SD.icons || {}).play || "") + "</span></button></div>" +
      '<div class="body"><h3>' + t + "</h3>" + (v.moTa ? "<p>" + U.esc(v.moTa).replace(/\n/g, "<br>") + "</p>" : "") + (isNaN(d) ? "" : '<p class="meta">Đăng ngày ' + d.toLocaleDateString("vi-VN") + "</p>") + (C.isAdmin() ? '<p><a class="btn btn-line" href="../quan-tri/#sua-video-' + id + '">Sửa video này</a></p>' : "") + "</div></article>";
  }
  SD.libraryVideos = { start: async function () {
    var box = U.$("#cloud-videos"), grid = U.$("#cloud-videos .grid"), more = U.$("#cloud-more"), last = null;
    if (!box || !C.ready()) return;
    grid.innerHTML = "";
    async function load() {
      more.disabled = true;
      try {
        var l = await C.list(PAGE, last, "video");
        if (l.length) { last = l[l.length - 1].tao; grid.insertAdjacentHTML("beforeend", l.map(card).join("")); box.hidden = false; }
        more.hidden = l.length < PAGE;
      } catch (e) { if (last) U.toast(C.message(e)); }
      more.disabled = false;
    }
    more.onclick = load; await load();
  } };
  SD.libraryVideos.start();
})();
