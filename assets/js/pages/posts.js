/* REQ-18 — Trang Bài viết: danh sách (mới nhất trước) và xem một bài (?id=…). Cũng vẽ mục "Bài viết mới" ở trang chủ. */
(function () {
  "use strict";
  var SD = window.SD, U = SD.util, C = SD.cloud, PAGE = 12;
  function I(n) { return (SD.icons || {})[n] || ""; }
  function date(s) { var d = new Date(s); return isNaN(d) ? "" : d.toLocaleDateString("vi-VN"); }
  function meta(p) { return '<p class="meta">' + I("clock") + " " + U.esc(date(p.tao)) + (p.sua ? " · sửa ngày " + U.esc(date(p.sua)) : "") + (p.tacGia ? " · " + U.esc(p.tacGia) : "") + "</p>"; }
  function text(s) { return String(s || "").trim().split(/\n\s*\n/).map(function (x) { return x ? "<p>" + U.esc(x).replace(/\n/g, "<br>") + "</p>" : ""; }).join(""); }
  function yt(p) {
    return '<div class="yt" data-yt="' + p.youtube + '" data-start="0"><button type="button" style="background-image:url(\'https://i.ytimg.com/vi/' + p.youtube + '/hqdefault.jpg\')" aria-label="Phát video: ' + U.esc(p.tieuDe) + '"><span class="play">' + I("play") + '</span></button></div>';
  }
  function clean(p) { p.youtube = C.youtubeId(p.youtube); if (!C.isImage(p.thumb)) p.thumb = ""; return p; }
  function card(p, root) {
    var src = p.thumb || (p.youtube ? "https://i.ytimg.com/vi/" + p.youtube + "/hqdefault.jpg" : "");
    var short = String(p.noiDung || "").replace(/\s+/g, " ").trim(); if (short.length > 140) short = short.slice(0, 140).replace(/\s+\S*$/, "") + "…";
    return '<a class="pcard post" href="' + root + "bai-viet/?id=" + encodeURIComponent(p.id) + '"><div class="media">' +
      (src ? '<img src="' + src + '" alt="" width="480" height="300" loading="lazy">' : '<div class="art">' + I("file-text") + "</div>") +
      (p.youtube ? '<span class="vplay">' + I("play") + "</span>" : "") + '</div><div class="body"><h3>' + U.esc(p.tieuDe) + "</h3>" + meta(p) + (short ? "<p>" + U.esc(short) + "</p>" : "") + "</div></a>";
  }
  function empty(msg) { return '<div class="empty">' + I("file-text") + "<p>" + U.esc(msg) + "</p></div>"; }

  async function home(el) {
    try {
      var l = (await C.list(3)).map(clean); if (!l.length) return;
      U.$(".grid", el).innerHTML = l.map(function (p) { return card(p, ""); }).join(""); el.hidden = false;
    } catch (e) { /* trang chủ: không có thì thôi, không báo lỗi */ }
  }
  async function list(el) {
    var last = null;
    el.innerHTML = '<div class="grid g3" id="post-list"></div><p style="text-align:center;margin-top:26px"><button type="button" class="btn btn-line" id="post-more" hidden>Xem thêm bài cũ hơn</button></p>';
    var box = U.$("#post-list"), more = U.$("#post-more");
    async function load() {
      more.disabled = true;
      try {
        var l = (await C.list(PAGE, last)).map(clean);
        if (!l.length && !last) { el.innerHTML = empty("Chưa có bài viết nào."); return; }
        box.insertAdjacentHTML("beforeend", l.map(function (p) { return card(p, "../"); }).join(""));
        if (l.length) last = l[l.length - 1].tao;
        more.hidden = l.length < PAGE;
      } catch (e) { if (last) U.toast(C.message(e)); else el.innerHTML = empty(C.message(e)); }
      more.disabled = false;
    }
    more.addEventListener("click", load); await load();
  }
  async function one(el, id) {
    try {
      var p = clean(await C.get(id));
      document.title = p.tieuDe + " | " + SD.config.siteName;
      U.$(".page-hero h1").textContent = p.tieuDe; U.$("#post-intro").hidden = true;
      el.innerHTML = '<article class="card post-full">' + meta(p) + (p.youtube ? yt(p) : "") + '<div class="post-text">' + text(p.noiDung) + '</div><div class="post-imgs"></div></article><p style="margin-top:22px"><a class="btn btn-line" href="./">Tất cả bài viết</a>' + (C.isAdmin() ? ' <a class="btn btn-line" href="../quan-tri/#sua-bai-' + encodeURIComponent(p.id) + '">' + I("pencil") + " Sửa bài này</a>" : "") + "</p>";
      var im = await C.images(p);
      U.$(".post-imgs", el).innerHTML = im.map(function (d, i) { return '<img src="' + d + '" alt="Ảnh ' + (i + 1) + " của bài: " + U.esc(p.tieuDe) + '">'; }).join("");
    } catch (e) { el.innerHTML = empty(e.status === 404 ? "Bài này không còn nữa." : C.message(e)) + '<p style="text-align:center"><a class="btn btn-line" href="./">Tất cả bài viết</a></p>'; }
  }
  SD.posts = { start: function () {
    var h = U.$("#home-posts"), el = U.$("#posts");
    if (h && C.ready()) return home(h);
    if (!el) return;
    if (!C.ready()) { el.innerHTML = empty("Mục bài viết đang được chuẩn bị."); return; }
    var id = new URLSearchParams(location.search).get("id");
    return id ? one(el, id) : list(el);
  }, card: card };
  SD.posts.start();
})();
