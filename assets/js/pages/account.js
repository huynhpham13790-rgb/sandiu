/* REQ-19, ADR-011 — Trang tai-khoan/: đăng ký, đăng nhập, nạp tiền bằng mã VietQR, xem các bài đã mở. */
(function () {
  "use strict";
  var SD = window.SD, U = SD.util, C = SD.cloud, P = SD.pay, $ = U.$, ask = null, bank = null, asked = false, timer = 0, pack = P.packs[0];
  var ITEMS = JSON.parse($("#ac-items").textContent);
  function say(el, msg, bad) { el.textContent = msg; el.className = "ad-msg" + (bad ? " bad" : ""); }
  function money(n) { return n + ".000đ"; }

  P.onchange = function () { /* chạy sau mỗi lần tải lại ví */
    var u = P.state.user, w = P.state.wallet;
    $("#ac-off").hidden = C.ready(); $("#ac-guest").hidden = !C.ready() || !!u; $("#ac-panel").hidden = !u || P.state.admin; $("#ac-admin").hidden = !P.state.admin;
    say($("#ac-msg"), P.state.error, true);
    if (!u || P.state.admin) return;
    $("#ac-name").textContent = w ? w.ten : C.shortName(u.email); $("#ac-tk").textContent = C.shortName(u.email);
    $("#ac-luot").textContent = w ? w.luot : "–";
    $("#ac-dict").textContent = P.dictOpen() ? "Đã mở hết" : "Đang xem thử";
    /* Bài quản trị viên đăng (REQ-20) không có trong danh sách dựng sẵn → hỏi tên một lần */
    var la = P.state.owned.filter(function (id) { return id.indexOf("hat-") === 0 && !ITEMS.some(function (i) { return i.id === id; }); });
    if (la.length && !asked) { asked = true; C.songs().then(function (l) { l.forEach(function (d) { if (!d.goc) ITEMS.push({ id: "hat-" + d.id, name: d.tieuDe, href: "bai-hat/?id=" + encodeURIComponent(d.id), src: "", rec: d.soAm }); }); P.onchange(); }, function () { asked = false; }); }
    var own = ITEMS.filter(function (i) { return P.owns(i.id); });
    $("#ac-owned").innerHTML = own.length ? own.map(function (i) { return '<li><a href="../' + U.esc(i.href) + '">' + U.esc(i.name) + '</a><small>' + (i.id.indexOf("hat-") ? "Video" : i.src || i.rec ? "Lời và bản ghi" : "Lời bài hát") + "</small>" + (i.src ? '<a class="btn btn-line" href="../' + U.esc(i.src) + '" download>Tải về</a>' : "") + "</li>"; }).join("") : '<li class="muted">Chưa mở bài nào. Vào bài muốn nghe rồi bấm “Mở cả bài”.</li>';
    topup();
  };
  async function topup() {
    var m = $("#ac-pay-msg");
    try { var r = await Promise.all([C.topup(), C.bank()]); ask = r[0]; bank = r[1]; } catch (e) { return say(m, C.message(e), true); }
    say(m, ""); draw();
  }
  function draw() {
    clearTimeout(timer);
    var img = SD.config.pay.qrImage, on = !!(bank || img);
    $("#ac-nobank").hidden = on; $("#ac-packs").hidden = !on || !!ask; $("#ac-wait").hidden = !on || !ask;
    if (!on || !ask) return;
    var box = $("#ac-qr"), c;
    U.$$(".ac-tk").forEach(function (n) { n.hidden = !bank; }); $("#ac-tay").hidden = !!bank;
    if (bank) {
      c = SD.qr.canvas(P.vietqr(bank, ask.goi * 1000, ask.ma), 6, 4); c.setAttribute("role", "img"); c.setAttribute("aria-label", "Mã QR chuyển khoản " + money(ask.goi));
      $("#ac-bank").textContent = P.banks[bank.bin] || "Mã ngân hàng " + bank.bin; $("#ac-so").textContent = bank.so; $("#ac-chu").textContent = bank.chu;
    } else { c = new Image(); c.src = "../" + img; c.alt = "Mã QR nhận chuyển khoản"; } /* ảnh cố định: khách tự nhập số tiền, nội dung */
    box.innerHTML = ""; box.appendChild(c);
    $("#ac-tien").textContent = money(ask.goi); $("#ac-ma").textContent = ask.ma;
    timer = setTimeout(poll, 20000);
  }
  /* Đang chờ duyệt: hỏi lại mỗi 20 giây khi thẻ đang mở */
  async function poll() {
    if (!C.user() || !ask) return;
    if (document.hidden) { timer = setTimeout(poll, 20000); return; }
    var old = P.state.wallet ? P.state.wallet.daNap : 0;
    try { if (!(await C.topup())) { await P.load(); U.toast(P.state.wallet && P.state.wallet.daNap > old ? "Đã duyệt! Bạn có thêm lượt mở khóa." : "Yêu cầu nạp không được duyệt."); return; } } catch (e) { /* thử lại lần sau */ }
    timer = setTimeout(poll, 20000);
  }

  function form(id, run) {
    var f = $(id), m = $(".ad-msg", f), b = $("button[type=submit]", f);
    f.addEventListener("submit", async function (e) {
      e.preventDefault(); var bad = run.check && run.check(); if (bad) return say(m, bad, true);
      b.disabled = true; say(m, "Đang xử lý…");
      try { await run.go(); f.reset(); say(m, run.done || ""); if (run.reload !== false) { await P.load(); back(); } }
      catch (x) { say(m, C.message(x), true); if (C.user() && run.reload !== false) await P.load(); }
      b.disabled = false;
    });
  }
  function back() {
    var v = ""; try { v = sessionStorage.getItem("sd:ve") || ""; } catch (e) { /* bỏ qua */ }
    var a = $("#ac-back"); a.hidden = !/^\/(?!\/)/.test(v); if (!a.hidden) a.href = v;
  }
  form("#ac-login", { go: function () { return C.memberLogin($("#ac-l-tk").value, $("#ac-l-mk").value, $("#ac-l-nho").checked); } });
  form("#ac-reg", {
    check: function () {
      if (!$("#ac-r-ten").value.trim()) return "Chưa nhập tên.";
      if (!C.userName($("#ac-r-tk").value)) return "Tên đăng nhập gồm 3–30 chữ thường không dấu hoặc số, ví dụ: lan2010.";
      if ($("#ac-r-mk").value.length < 6) return "Mật khẩu cần ít nhất 6 ký tự.";
      if ($("#ac-r-mk").value !== $("#ac-r-mk2").value) return "Hai lần nhập mật khẩu không giống nhau.";
    },
    go: function () { return C.signUp($("#ac-r-ten").value.trim(), C.userName($("#ac-r-tk").value), $("#ac-r-mk").value, $("#ac-r-nho").checked); }
  });
  form("#ac-pw", {
    reload: false, done: "Đã đổi mật khẩu.",
    check: function () { if ($("#ac-pw-new").value.length < 6) return "Mật khẩu mới cần ít nhất 6 ký tự."; },
    go: function () { return C.changePassword($("#ac-pw-old").value, $("#ac-pw-new").value); }
  });
  U.$$("[data-ac]").forEach(function (b) {
    b.addEventListener("click", function () {
      U.$$("[data-ac]").forEach(function (x) { var on = x === b; x.setAttribute("aria-pressed", on); x.classList.toggle("btn-navy", on); x.classList.toggle("btn-line", !on); $("#ac-" + x.getAttribute("data-ac")).hidden = !on; });
    });
  });
  $("#ac-logout").addEventListener("click", function () { clearTimeout(timer); C.logout(); P.load(); });
  $("#ac-packs").addEventListener("change", function (e) { pack = P.packs[Number(e.target.value)]; });
  $("#ac-ask").addEventListener("click", async function () {
    var b = this, m = $("#ac-pay-msg"); b.disabled = true; say(m, "Đang tạo mã…");
    try { await C.askTopup(P.state.wallet || await C.wallet(), pack[0], P.code()); await topup(); }
    catch (e) { say(m, C.message(e), true); if (e.message === "DANG_CHO") await topup(); }
    b.disabled = false;
  });
  $("#ac-cancel").addEventListener("click", async function () {
    var b = this; if (!b.classList.contains("arm")) { b.classList.add("arm"); b.textContent = "Bấm lần nữa để hủy (chỉ khi chưa chuyển tiền)"; setTimeout(function () { b.classList.remove("arm"); b.textContent = "Hủy yêu cầu"; }, 5000); return; }
    b.disabled = true; try { await C.cancelTopup(); await topup(); } catch (e) { say($("#ac-pay-msg"), C.message(e), true); } b.disabled = false;
  });
  $("#ac-copy").addEventListener("click", function () { var t = ask.ma; if (navigator.clipboard) navigator.clipboard.writeText(t).then(function () { U.toast("Đã sao chép " + t); }, function () { U.toast(t); }); else U.toast(t); });
  $("#ac-check").addEventListener("click", async function () { this.disabled = true; clearTimeout(timer); await P.load(); this.disabled = false; if (ask) U.toast("Chưa duyệt. Quản trị viên đang kiểm tra tiền về."); });
  back(); P.onchange();
})();
