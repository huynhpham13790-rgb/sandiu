/* REQ-19, ADR-011 — Nghe thử, đăng nhập, dùng lượt để mở khóa bản ghi, video của nhóm và từ điển.
 * Khóa ở giao diện: đủ cho người xem bình thường, không chống được người cố tình lấy tệp (tệp vẫn công khai trên GitHub).
 * Số lượt thì chắc chắn: chỉ admin duyệt mới tăng, do firebase/firestore.rules quyết định. */
(function () {
  "use strict";
  var SD = window.SD, C = SD.cloud, cfg = (SD.config || {}).pay || {}, P = SD.pay = { trial: cfg.trialSeconds || 15, packs: cfg.packs || [] };

  /* ---------- Hàm thuần (có kiểm thử đơn vị) ---------- */
  /* CRC-16/CCITT-FALSE, dùng ở cuối mã VietQR */
  P.crc = function (s) {
    var c = 0xFFFF;
    for (var i = 0; i < s.length; i++) { c ^= s.charCodeAt(i) << 8; for (var k = 0; k < 8; k++) c = (c & 0x8000 ? (c << 1) ^ 0x1021 : c << 1) & 0xFFFF; }
    return ("000" + c.toString(16).toUpperCase()).slice(-4);
  };
  /* Nội dung mã VietQR chuyển khoản: có số tiền (đồng) và nội dung thì là mã một lần, không có thì là mã chung */
  P.vietqr = function (b, dong, nd) {
    function f(id, v) { return id + ("0" + v.length).slice(-2) + v; }
    var s = f("00", "01") + f("01", dong ? "12" : "11") + f("38", f("00", "A000000727") + f("01", f("00", b.bin) + f("01", b.so)) + f("02", "QRIBFTTA")) +
      f("53", "704") + (dong ? f("54", String(dong)) : "") + f("58", "VN") + (nd ? f("62", f("08", nd)) : "") + "6304";
    return s + P.crc(s);
  };
  P.code = function () { return "SC" + String(100000 + crypto.getRandomValues(new Uint32Array(1))[0] % 900000); };
  /* Mã ngân hàng của NAPAS; thêm ngân hàng khác thì đối chiếu mã với một mã QR thật của ngân hàng đó */
  P.banks = { "970405": "Agribank" };

  /* ---------- Trạng thái ---------- */
  var st = P.state = { user: null, admin: false, wallet: null, owned: [], error: "" };
  /* Quản trị viên xem được hết, không cần ví và lượt */
  P.owns = function (item) { return !cfg.enabled || st.admin || st.owned.indexOf(item) >= 0; };
  P.dictOpen = function () { return !cfg.enabled || st.admin || !!(st.wallet && st.wallet.daNap > 0); };
  P.load = async function () {
    st.user = C && C.ready() ? C.user() : null; st.admin = !!st.user && C.isAdmin(); st.wallet = null; st.owned = []; st.error = "";
    if (st.user && !st.admin) {
      try { var r = await Promise.all([C.wallet(), C.owned()]); st.wallet = r[0]; st.owned = r[1]; }
      catch (e) { st.error = C.message(e); st.user = C.user(); }
    }
    P.render(); return st;
  };
  if (typeof document === "undefined") return;

  var U = SD.util, ROOT = document.body.getAttribute("data-root") || "";
  function I(n) { return (SD.icons || {})[n] || ""; }
  /* Nhớ trang đang xem để quay lại sau khi đăng nhập / nạp tiền */
  P.goAccount = function () { try { sessionStorage.setItem("sd:ve", location.pathname + location.hash); } catch (e) { /* bỏ qua */ } location.href = ROOT + "tai-khoan/"; };

  /* ---------- Hộp mở khóa ---------- */
  var dlg = null;
  function box() {
    if (dlg) return dlg;
    dlg = document.createElement("dialog"); dlg.className = "pay-dlg"; dlg.setAttribute("aria-labelledby", "pay-h");
    document.body.appendChild(dlg);
    dlg.addEventListener("click", function (e) {
      if (e.target === dlg || e.target.closest("[data-x]")) return dlg.close();
      if (e.target.closest("[data-go]")) return P.goAccount();
      var b = e.target.closest("[data-unlock]"); if (b) unlock(b);
    });
    return dlg;
  }
  async function unlock(b) {
    var item = b.getAttribute("data-unlock"), m = U.$(".ad-msg", dlg); b.disabled = true; m.textContent = "Đang mở khóa…"; m.className = "ad-msg";
    try { await C.unlock(item); await P.load(); dlg.close(); U.toast("Đã mở khóa. Bạn nghe, xem cả bài thoải mái."); }
    catch (e) { await P.load(); if (P.owns(item)) return dlg.close(); m.textContent = C.message(e); m.className = "ad-msg bad"; b.disabled = false; }
  }
  P.priceText = function () { return P.packs.map(function (p) { return p[0] + ".000đ được " + p[1] + " bài"; }).join(", "); };
  /* item = null: từ điển */
  P.prompt = function (item, name) {
    var d = box(), w = st.wallet, body, act;
    if (d.open) return;
    if (!st.user) { body = item ? "Đăng ký hoặc đăng nhập, nạp tiền rồi mở khóa để nghe, xem cả bài và tải bản ghi về máy." : "Đăng ký hoặc đăng nhập rồi nạp một gói bất kỳ để xem hết từ điển."; act = '<button type="button" class="btn btn-red" data-go>Đăng ký / Đăng nhập</button>'; }
    else if (!w) { body = st.error || "Đang tải tài khoản, thử lại sau vài giây."; act = '<button type="button" class="btn btn-red" data-go>Vào tài khoản</button>'; }
    else if (item && w.luot > 0) { body = "Bạn còn " + w.luot + " lượt. Dùng 1 lượt để mở bài này; mở rồi thì nghe, xem không giới hạn."; act = '<button type="button" class="btn btn-red" data-unlock="' + U.esc(item) + '">Dùng 1 lượt để mở</button>'; }
    else { body = item ? "Bạn đã hết lượt mở khóa." : "Nạp một gói bất kỳ để xem hết từ điển."; act = '<button type="button" class="btn btn-red" data-go>Nạp tiền</button>'; }
    d.innerHTML = '<h2 id="pay-h">' + (item ? "Mở khóa cả bài" : "Mở khóa từ điển") + "</h2>" + (name ? "<p><b>" + U.esc(name) + "</b></p>" : "") + "<p>" + U.esc(body) + '</p><p class="small muted">Giá: ' + U.esc(P.priceText()) + '.</p><div class="pay-act">' + act + '<button type="button" class="btn btn-line" data-x>Để sau</button></div><p class="ad-msg" role="status"></p>';
    if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
    d.showModal();
  };

  /* ---------- Chặn ở đúng mốc nghe thử, dù bấm phát, tua hay bấm vào câu ---------- */
  P.guard = function (m, item, name) {
    function stop() {
      if (P.owns(item) || m.currentTime < P.trial) return;
      m.pause(); m.currentTime = P.trial - 0.05;
      if (m.webkitDisplayingFullscreen && m.webkitExitFullscreen) m.webkitExitFullscreen(); /* iPhone */
      P.prompt(item, name);
    }
    m.addEventListener("timeupdate", stop); m.addEventListener("seeking", stop);
    m.addEventListener("play", function () {
      if (P.owns(item)) return;
      if (dlg && dlg.open) return m.pause();
      if (m.currentTime >= P.trial - 0.3) m.currentTime = 0; /* nghe thử lại từ đầu */
    });
  };

  P.render = function () {
    U.$$("[data-lock]").forEach(function (n) {
      var item = n.getAttribute("data-lock"), name = n.getAttribute("data-name"), src = n.getAttribute("data-src"), file = n.getAttribute("data-file"), v = n.closest(".vcard"), on = P.owns(item);
      if (v && (v = U.$("video", v))) { if (on) v.removeAttribute("controlslist"); else v.setAttribute("controlslist", "nodownload"); }
      n.innerHTML = on
        ? '<span class="badge ok">' + I("circle-check") + (st.admin ? ' Quản trị viên: xem hết' : ' Đã mở khóa') + '</span>' + (src ? '<a class="btn btn-line" href="' + U.esc(src) + '" download="' + U.esc(file || "") + '">' + I("download") + " Tải về máy</a>" : "")
        : '<span class="badge warn">' + I("clock") + (src || file ? " Nghe thử " + P.trial + " giây" : " Xem thử " + cfg.freeLines + " câu đầu") + '</span><button type="button" class="btn btn-red" data-buy="' + U.esc(item) + '" data-name="' + U.esc(name) + '">Mở cả bài</button>';
    });
    var tb = U.$("#lyrics"), sd = U.$("#hoc [data-lock]");
    if (tb && sd && P.owns(sd.getAttribute("data-lock"))) U.$$("tr.locked", tb).forEach(function (n) { n.classList.remove("locked"); });
    if (P.dictOpen()) U.$$(".dict-locked").forEach(function (n) { n.classList.remove("dict-locked"); });
    var u = U.$("#dict-buy"); if (u) u.hidden = P.dictOpen();
    if (P.onchange) P.onchange();
  };
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-buy]"); if (!b) return;
    P.prompt(b.getAttribute("data-buy") || null, b.getAttribute("data-name"));
  });
  U.$$("video[data-item]").forEach(function (v) {
    v.addEventListener("contextmenu", function (e) { if (!P.owns(v.getAttribute("data-item"))) e.preventDefault(); });
    P.guard(v, v.getAttribute("data-item"), v.getAttribute("aria-label"));
  });
  P.load();
})();
