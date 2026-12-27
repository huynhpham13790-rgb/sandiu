/* REQ-20, ADR-013 — Bài hát quản trị viên đăng hoặc sửa (Firestore), ghép vào trang đã dựng sẵn:
 *  - Kho làn điệu: thêm thẻ bài mới ở cuối, thay thẻ của bài có sẵn đã được sửa;
 *  - bai-hat/?id=…: vẽ cả bài; bai-hat/<id>/: nếu có bản sửa thì vẽ lại theo bản sửa.
 * Mất mạng hoặc chưa kết nối Firebase thì trang dựng sẵn vẫn dùng bình thường. */
(function () {
  "use strict";
  var SD = window.SD, U = SD.util, C = SD.cloud, V = SD.songView, $ = U.$, ROOT = document.body.getAttribute("data-root") || "";
  var td = $("#theme-data"); if (td && !SD.themes) SD.themes = JSON.parse(td.textContent);
  function hasRec(s) { return !!(s.media || C.youtubeId(s.youtube)); }

  /* ---------- Kho làn điệu ---------- */
  async function list(box) {
    var docs; try { docs = await C.songs(); } catch (e) { return; }
    var cur = box.getAttribute("data-list");
    docs.map(V.fromDoc).forEach(function (s) {
      var old = s.builtin ? U.$$(".scard", box).filter(function (c) { return c.getAttribute("data-id") === s.id; })[0] : null, html = V.card(s, ROOT, { rec: hasRec(s) });
      var here = cur === "all" || cur === s.theme || cur === "nam-hoa" && s.isNamHoa;
      if (old && here) old.outerHTML = html; else if (old) old.remove(); else if (here) box.insertAdjacentHTML("beforeend", html);
    });
    var n = U.$$(".scard", box).length, c = $('[data-count="' + cur + '"]'); if (c) c.textContent = n;
    ["#lib-none", "#lib-note"].forEach(function (q) { var el = $(q); if (el) el.hidden = n > 0; });
    var f = $("[data-filter-songs]"); if (f && f.value) f.dispatchEvent(new Event("input", { bubbles: true }));
  }

  /* ---------- Trang bài hát ---------- */
  function clone(el) { if (el) el.replaceWith(el.cloneNode(true)); } /* bỏ các nút đã gắn với trình phát cũ */
  function editLink(id) { var e = $("#s-edit"); if (!e) return; e.hidden = !C.isAdmin(); $("a", e).href = ROOT + "quan-tri/#sua-hat-" + id; }
  function fill(d) {
    var s = V.fromDoc(d), yt = C.youtubeId(s.youtube), base = $("#song-data"), media = null; base = base ? JSON.parse(base.textContent) : null;
    if (SD.currentPlayer) SD.currentPlayer.destroy();
    if (d.soAm) media = { type: "audio", credit: s.performer || "quản trị viên đăng", load: function () {
      return C.audio(d).then(function (b) { var u = URL.createObjectURL(b); var l = $("#s-lock [data-lock]"); if (l) { l.setAttribute("data-src", u); SD.pay.render(); } return u; });
    } };
    else if (d.loaiAm === "goc" && base && base.media) media = base.media;
    if (!media) s.media = null;
    document.title = s.title + " | " + SD.config.siteName;
    $("#s-title").textContent = s.title; $("#s-meta").innerHTML = V.meta(s); $("#s-badges").innerHTML = V.badges(s, hasRec(s)); $("#s-h2").innerHTML = V.heading(s);
    $("#s-notes").innerHTML = V.notes(s, ROOT, { hear: !!yt });
    $("#s-lock").innerHTML = V.lock("hat-" + s.id, s.title, media ? media.src : "", media && !media.src ? U.fold(s.title).replace(/[^a-z0-9]+/g, "-") + ({ "audio/mpeg": ".mp3", "audio/wav": ".wav", "audio/aac": ".aac", "audio/ogg": ".ogg" }[d.loaiAm] || ".m4a") : "");
    $("#s-lyrics").innerHTML = V.lyrics(s, true); $("#s-sdnote").innerHTML = V.sdNote(s, ROOT);
    if (yt || media && media.load || !hasRec(s)) $("#s-rec").innerHTML = (yt ? V.yt(yt, s.title) : "") + (media ? V.recMedia(media.credit) : "") || V.recNone(s.title, ROOT);
    $("#s-context").innerHTML = V.context(s); $("#s-source").innerHTML = V.source(s, media ? media.credit : yt ? "Video YouTube" : "Chưa có");
    var pr = $("#s-print"); if (pr) pr.remove(); /* bản in lấy lời từ data/songs.js nên không khớp bài đã sửa */
    clone($("#pbar")); clone($(".layer-row")); clone($(".lesson-actions"));
    $("#pbar .seg").innerHTML = V.segs(s); $("#pbar .cover").innerHTML = (SD.icons || {})[V.theme(s.theme).icon] || ""; $("#pbar .now strong").textContent = s.title; $("#pbar .now small").textContent = V.sub(s);
    U.$$(".crumbs [aria-current]").forEach(function (n) { n.textContent = s.title; });
    ["#s-song", "#pbar"].forEach(function (q) { $(q).hidden = false; }); var l = $("#s-load"); if (l) l.hidden = true;
    SD.startPlayer({ id: s.id, title: s.title, lines: U.songLines(s).map(function (x) { return { pa: x.pa, vn: x.vn, t: x.t }; }), spl: SD.config.secondsPerLine, media: media });
    SD.pay.render(); editLink(s.id);
  }
  async function song() {
    var data = $("#song-data"), load = $("#s-load"), id = data ? JSON.parse(data.textContent).id : new URLSearchParams(location.search).get("id") || "";
    function none(msg) { if (load) load.innerHTML = U.esc(msg) + '<br><a class="btn btn-line" href="' + ROOT + 'lan-dieu/">Vào Kho làn điệu</a>'; }
    if (data) editLink(id);
    if (!C.ready()) return none("Mục này đang được chuẩn bị.");
    if (!/^[a-z0-9-]{1,56}$/.test(id)) return none("Chưa chọn bài hát.");
    try { var d = await C.song(id); if (!d) return none("Bài này không còn nữa."); fill(d); } catch (e) { none(C.message(e)); }
  }
  SD.librarySongs = { start: function () { var b = $("#song-list"); return b && C.ready() ? list(b) : $("#s-song") ? song() : Promise.resolve(); } };
  SD.librarySongs.start();
})();
