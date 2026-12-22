/* REQ-18 — Trang quản trị: đăng nhập, đăng bài, xóa bài (ADR-009). Quyền thật nằm ở firebase/firestore.rules, trang này chỉ là giao diện. */
(function () {
  "use strict";
  var SD = window.SD, U = SD.util, C = SD.cloud, $ = U.$, MAX = 6;
  var login = $("#ad-login"), panel = $("#ad-panel"), form = $("#ad-post"), list = $("#ad-list");
  var pics = []; /* [{full, thumb}] */
  function say(el, msg, bad) { el.textContent = msg; el.className = "ad-msg" + (bad ? " bad" : ""); }
  function show() {
    var u = C.user(), on = C.ready();
    $("#ad-off").hidden = on; login.hidden = !on || !!u; panel.hidden = !on || !u;
    if (on && u) { $("#ad-who").textContent = String(u.email).replace(/@vanhoasoongco\.github\.io$/, ""); refresh(); }
  }
  function failed(e, el) { say(el, C.message(e), true); if (!C.user()) { show(); say($("#ad-login-msg"), C.message(e), true); } }

  login.addEventListener("submit", async function (e) {
    e.preventDefault(); var b = $("button", login), m = $("#ad-login-msg"); b.disabled = true; say(m, "Đang đăng nhập…");
    try { await C.login($("#ad-email").value.trim(), $("#ad-pass").value); say(m, ""); $("#ad-pass").value = ""; show(); }
    catch (x) { say(m, C.message(x), true); }
    b.disabled = false;
  });
  $("#ad-logout").addEventListener("click", function () { C.logout(); list.innerHTML = ""; show(); });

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
    try { await C.create(p, pics.map(function (x) { return x.full; })); form.reset(); pics = []; preview(); say(m, "Đã đăng. Bài đã hiện trên web."); await refresh(); }
    catch (x) { failed(x, m); }
    b.disabled = false;
  });

  var rows = [], armed = null;
  async function refresh(more) {
    var m = $("#ad-list-msg"), btn = $("#ad-more");
    try {
      var l = await C.list(20, more && rows.length ? rows[rows.length - 1].tao : null);
      rows = more ? rows.concat(l) : l; btn.hidden = l.length < 20; say(m, rows.length ? "" : "Chưa có bài nào.");
      list.innerHTML = rows.map(function (p, n) {
        return '<li><a href="../bai-viet/?id=' + encodeURIComponent(p.id) + '" target="_blank" rel="noopener">' + U.esc(p.tieuDe) + "</a><small>" + U.esc(new Date(p.tao).toLocaleString("vi-VN")) + '</small><button type="button" class="btn btn-line ad-del" data-n="' + n + '">Xóa</button></li>';
      }).join("");
    } catch (e) { say(m, C.message(e), true); }
  }
  $("#ad-more").addEventListener("click", function () { refresh(true); });
  /* Bấm hai lần mới xóa, vì xóa là mất hẳn */
  list.addEventListener("click", async function (e) {
    var b = e.target.closest(".ad-del"); if (!b) return;
    if (armed !== b) {
      if (armed) { armed.textContent = "Xóa"; armed.classList.remove("arm"); }
      armed = b; b.textContent = "Bấm lần nữa để xóa hẳn"; b.classList.add("arm");
      setTimeout(function () { if (armed === b) { armed = null; b.textContent = "Xóa"; b.classList.remove("arm"); } }, 5000); return;
    }
    armed = null; b.disabled = true;
    try { await C.remove(rows[Number(b.getAttribute("data-n"))]); U.toast("Đã xóa bài."); await refresh(); }
    catch (x) { b.disabled = false; b.textContent = "Xóa"; b.classList.remove("arm"); failed(x, $("#ad-list-msg")); }
  });
  SD.admin = { show: show }; show();
})();
