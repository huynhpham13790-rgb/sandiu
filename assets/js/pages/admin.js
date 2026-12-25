/* REQ-18, REQ-19 — Trang quản trị: đăng nhập, đăng và xóa bài viết, video của Thư viện (ADR-009), duyệt nạp tiền (ADR-011). Quyền thật nằm ở firebase/firestore.rules, trang này chỉ là giao diện. */
(function () {
  "use strict";
  var SD = window.SD, U = SD.util, C = SD.cloud, $ = U.$, MAX = 6;
  var login = $("#ad-login"), panel = $("#ad-panel"), form = $("#ad-post"), posts, videos, pay;
  var pics = []; /* [{full, thumb}] */
  function say(el, msg, bad) { el.textContent = msg; el.className = "ad-msg" + (bad ? " bad" : ""); }
  function show() {
    var u = C.user(), on = C.ready(); if (u && u.vai === "khach") u = null; /* tài khoản khách không phải admin */
    $("#ad-off").hidden = on; login.hidden = !on || !!u; panel.hidden = !on || !u;
    if (on && u) { $("#ad-who").textContent = String(u.email).replace(/@vanhoasoongco\.github\.io$/, ""); posts.load(); videos.load(); pay.load(); }
  }
  function failed(e, el) { say(el, C.message(e), true); if (!C.user()) { show(); say($("#ad-login-msg"), C.message(e), true); } }

  login.addEventListener("submit", async function (e) {
    e.preventDefault(); var b = $("button", login), m = $("#ad-login-msg"); b.disabled = true; say(m, "Đang đăng nhập…");
    try { await C.login($("#ad-email").value.trim(), $("#ad-pass").value); say(m, ""); $("#ad-pass").value = ""; show(); }
    catch (x) { say(m, C.message(x), true); }
    b.disabled = false;
  });
  $("#ad-logout").addEventListener("click", function () { C.logout(); posts.clear(); videos.clear(); pay.clear(); show(); });

  $("#ad-pw").addEventListener("submit", async function (e) {
    e.preventDefault(); var m = $("#ad-pw-msg"), b = $("#ad-pw button"), n = $("#ad-pw-new").value;
    if (n.length < 8) return say(m, "Mật khẩu mới cần ít nhất 8 ký tự.", true);
    if (n !== $("#ad-pw-again").value) return say(m, "Hai lần nhập mật khẩu mới không giống nhau.", true);
    b.disabled = true; say(m, "Đang đổi…");
    try { await C.changePassword($("#ad-pw-old").value, n); $("#ad-pw").reset(); say(m, "Đã đổi mật khẩu."); }
    catch (x) { if (/INVALID_LOGIN|INVALID_PASSWORD/.test(x.message)) say(m, "Mật khẩu hiện tại chưa đúng.", true); else failed(x, m); }
    b.disabled = false;
  });

  /* Thu nhỏ ảnh ngay trên máy: ảnh lớn ≤ 1400px, ảnh bìa 480px; vẽ lại nên cũng mất luôn vị trí GPS trong ảnh */
  function draw(img, w, limit) {
    var k = Math.min(1, w / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement("canvas"), out, q = .82;
    c.width = Math.max(1, Math.round(img.naturalWidth * k)); c.height = Math.max(1, Math.round(img.naturalHeight * k));
    var x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
    do { out = c.toDataURL("image/jpeg", q); q -= .1; } while (out.length > limit && q > .25);
    return out.length > limit ? draw(img, Math.round(w * .7), limit) : out;
  }
  function read(file) {
    return new Promise(function (ok, no) {
      var u = URL.createObjectURL(file), i = new Image();
      i.onload = function () { try { ok({ full: draw(i, 1400, 560000), thumb: draw(i, 480, 60000) }); } catch (e) { no(e); } URL.revokeObjectURL(u); };
      i.onerror = function () { URL.revokeObjectURL(u); no(new Error("anh")); }; i.src = u;
    });
  }
  function preview() {
    $("#ad-pics").innerHTML = pics.map(function (p, n) { return '<span class="ad-pic"><img src="' + p.thumb + '" alt="Ảnh ' + (n + 1) + '"><button type="button" data-x="' + n + '" aria-label="Bỏ ảnh ' + (n + 1) + '">' + ((SD.icons || {}).x || "×") + "</button></span>"; }).join("");
  }
  $("#ad-files").addEventListener("change", async function (e) {
    var fs = Array.prototype.slice.call(e.target.files), m = $("#ad-post-msg"), bad = 0; e.target.value = "";
    say(m, "Đang xử lý ảnh…");
    for (var i = 0; i < fs.length && pics.length < MAX; i++) { try { pics.push(await read(fs[i])); } catch (x) { bad++; } }
    preview();
    say(m, bad ? "Có " + bad + " tệp không đọc được. Hãy dùng ảnh JPG hoặc PNG." : fs.length && pics.length >= MAX ? "Mỗi bài tối đa " + MAX + " ảnh." : "", !!bad);
  });
  $("#ad-pics").addEventListener("click", function (e) { var b = e.target.closest("[data-x]"); if (b) { pics.splice(Number(b.getAttribute("data-x")), 1); preview(); } });

  form.addEventListener("submit", async function (e) {
    e.preventDefault(); var m = $("#ad-post-msg"), b = $("#ad-send"), link = $("#ad-yt").value.trim(), id = C.youtubeId(link);
    var p = { tieuDe: $("#ad-title").value.trim(), noiDung: $("#ad-text").value.trim(), tacGia: $("#ad-author").value.trim(), youtube: id, thumb: pics[0] ? pics[0].thumb : "" };
    if (!p.tieuDe) return say(m, "Chưa nhập tiêu đề.", true);
    if (link && !id) return say(m, "Link YouTube chưa đúng. Mở video, bấm Chia sẻ rồi sao chép link.", true);
    if (!p.noiDung && !id && !pics.length) return say(m, "Bài cần có nội dung, link video hoặc ảnh.", true);
    b.disabled = true; say(m, "Đang đăng…");
    try { await C.create(p, pics.map(function (x) { return x.full; })); form.reset(); pics = []; preview(); say(m, "Đã đăng. Bài đã hiện trên web."); await posts.load(); }
    catch (x) { failed(x, m); }
    b.disabled = false;
  });

  /* Danh sách đã đăng (dùng chung cho bài viết và video). Bấm hai lần mới xóa, vì xóa là mất hẳn */
  function manager(o) {
    var rows = [], armed = null, ul = $(o.ul), m = $(o.msg), btn = $(o.more);
    function disarm(b) { b.textContent = "Xóa"; b.classList.remove("arm"); }
    async function load(more) {
      try {
        var l = await C.list(20, more && rows.length ? rows[rows.length - 1].tao : null, o.col);
        rows = more ? rows.concat(l) : l; btn.hidden = l.length < 20; say(m, rows.length ? "" : o.none);
        ul.innerHTML = rows.map(function (p, n) {
          return '<li><a href="' + U.esc(o.href(p)) + '" target="_blank" rel="noopener">' + U.esc(p.tieuDe) + "</a><small>" + U.esc(new Date(p.tao).toLocaleString("vi-VN")) + '</small><button type="button" class="btn btn-line ad-del" data-n="' + n + '">Xóa</button></li>';
        }).join("");
      } catch (e) { say(m, C.message(e), true); }
    }
    btn.addEventListener("click", function () { load(true); });
    ul.addEventListener("click", async function (e) {
      var b = e.target.closest(".ad-del"); if (!b) return;
      if (armed !== b) {
        if (armed) disarm(armed);
        armed = b; b.textContent = "Bấm lần nữa để xóa hẳn"; b.classList.add("arm");
        setTimeout(function () { if (armed === b) { armed = null; disarm(b); } }, 5000); return;
      }
      armed = null; b.disabled = true;
      try { await o.remove(rows[Number(b.getAttribute("data-n"))]); U.toast(o.done); await load(); }
      catch (x) { b.disabled = false; disarm(b); failed(x, m); }
    });
    return { load: load, clear: function () { rows = []; ul.innerHTML = ""; } };
  }
  posts = manager({ col: "bai", ul: "#ad-list", msg: "#ad-list-msg", more: "#ad-more", none: "Chưa có bài nào.", done: "Đã xóa bài.",
    href: function (p) { return "../bai-viet/?id=" + encodeURIComponent(p.id); }, remove: function (p) { return C.remove(p); } });
  videos = manager({ col: "video", ul: "#ad-vlist", msg: "#ad-vlist-msg", more: "#ad-vmore", none: "Chưa đăng video nào từ trang này.", done: "Đã xóa video khỏi thư viện.",
    href: function (v) { return "https://youtu.be/" + encodeURIComponent(v.id); }, remove: function (v) { return C.removeVideo(v); } });

  $("#ad-vpost").addEventListener("submit", async function (e) {
    e.preventDefault(); var m = $("#ad-vpost-msg"), b = $("#ad-vsend"), id = C.youtubeId($("#ad-vyt").value), t = $("#ad-vtitle").value.trim();
    if (!id) return say(m, "Link YouTube chưa đúng. Mở video, bấm Chia sẻ rồi sao chép link.", true);
    if (!t) return say(m, "Chưa nhập tên video.", true);
    b.disabled = true; say(m, "Đang đăng…");
    try { await C.createVideo({ tieuDe: t, moTa: $("#ad-vtext").value.trim(), youtube: id }); $("#ad-vpost").reset(); say(m, "Đã đăng. Video đã hiện ở đầu Thư viện video."); await videos.load(); }
    catch (x) { failed(x, m); }
    b.disabled = false;
  });
  /* ---------- Nạp tiền (REQ-19): duyệt là cộng lượt ngay nên cũng phải bấm hai lần ---------- */
  pay = (function () {
    var P = SD.pay, rows = [], armed = null, ul = $("#ad-nap"), m = $("#ad-nap-msg");
    function who(n) { return "<b>" + U.esc(n.ten) + "</b> (" + U.esc(n.tk) + ")<br>Nội dung <b>" + U.esc(n.ma) + "</b>, số tiền <b>" + n.goi + ".000đ</b>"; }
    function time(n) { return "<small>" + U.esc(new Date(n.tao).toLocaleString("vi-VN")) + "</small>"; }
    function disarm() { if (armed) { armed.textContent = armed.getAttribute("data-t"); armed.classList.remove("arm"); armed = null; } }
    $("#ad-bin").innerHTML = Object.keys(P.banks).map(function (k) { return '<option value="' + k + '">' + P.banks[k] + "</option>"; }).join("");
    async function load(keep) {
      try {
        var r = await Promise.all([C.topups("nap"), C.topups("so_nap", 20), C.bank()]); rows = r[0]; armed = null;
        $("#ad-napn").textContent = rows.length ? "(" + rows.length + ")" : "";
        if (!keep) say(m, rows.length ? "" : "Không có yêu cầu nào đang chờ.");
        ul.innerHTML = rows.map(function (n, i) { return "<li><span>" + who(n) + "</span>" + time(n) + '<span class="pay-act"><button type="button" class="btn btn-navy" data-t="Duyệt" data-ok="' + i + '">Duyệt</button><button type="button" class="btn btn-line" data-t="Từ chối" data-no="' + i + '">Từ chối</button></span></li>'; }).join("");
        $("#ad-so").innerHTML = r[1].map(function (n) { return "<li><span>" + who(n) + "</span>" + time(n) + "</li>"; }).join("") || '<li class="muted">Chưa duyệt lần nào.</li>';
        if (r[2]) { $("#ad-bin").value = r[2].bin; $("#ad-so-tk").value = r[2].so; $("#ad-chu").value = r[2].chu; }
      } catch (e) { say(m, C.message(e), true); }
    }
    ul.addEventListener("click", async function (e) {
      var b = e.target.closest("button"); if (!b) return;
      var ok = b.hasAttribute("data-ok"), n = rows[Number(b.getAttribute(ok ? "data-ok" : "data-no"))];
      if (armed !== b) { disarm(); armed = b; b.textContent = ok ? "Tiền đã về, duyệt" : "Bấm lần nữa để từ chối"; b.classList.add("arm"); setTimeout(function () { if (armed === b) disarm(); }, 6000); return; }
      armed = null; U.$$("button", ul).forEach(function (x) { x.disabled = true; });
      try {
        if (ok) await C.approve(n, P.packs.filter(function (p) { return p[0] === n.goi; })[0][1]); else await C.reject(n);
        say(m, (ok ? "Đã duyệt cho " : "Đã từ chối ") + n.ten + ".");
      } catch (x) { failed(x, m); }
      await load(true);
    });
    $("#ad-nap-re").addEventListener("click", function () { load(); });
    $("#ad-bank").addEventListener("submit", async function (e) {
      e.preventDefault(); var mm = $("#ad-bank-msg"), so = $("#ad-so-tk").value.replace(/[\s.-]/g, ""), chu = $("#ad-chu").value.trim();
      if (!/^[0-9A-Za-z]{4,19}$/.test(so)) return say(mm, "Số tài khoản chỉ gồm 4–19 chữ số hoặc chữ cái.", true);
      if (!chu) return say(mm, "Chưa nhập tên chủ tài khoản.", true);
      try { await C.saveBank({ bin: $("#ad-bin").value, so: so, chu: chu }); say(mm, "Đã lưu. Hãy tự quét thử mã ở trang Tài khoản trước khi mời mọi người nạp."); } catch (x) { failed(x, mm); }
    });
    return { load: load, clear: function () { rows = []; ul.innerHTML = $("#ad-so").innerHTML = ""; $("#ad-bank").reset(); $("#ad-napn").textContent = ""; } };
  })();
  U.$$("[data-ad]").forEach(function (b) {
    b.addEventListener("click", function () {
      U.$$("[data-ad]").forEach(function (x) { var on = x === b; x.setAttribute("aria-pressed", on); x.classList.toggle("btn-navy", on); x.classList.toggle("btn-line", !on); $("#ad-sec-" + x.getAttribute("data-ad")).hidden = !on; });
    });
  });
  SD.admin = { show: show }; show();
})();
