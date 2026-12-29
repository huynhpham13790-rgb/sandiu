/* Khung trang phía trình duyệt (REQ-10, REQ-15): menu kéo, menu "Thêm", ô tìm kiếm nhanh, chuyển hướng liên kết cũ "#/…",
 * tab trong trang bài hát, video nhúng. Nội dung trang đã được dựng sẵn bởi scripts/build.mjs (ADR-004). */
(function () {
  "use strict";
  var SD = window.SD, U = SD.util;
  var ROOT = document.body.getAttribute("data-root") || "";
  document.documentElement.classList.add("js");

  /* 1. Liên kết kiểu cũ (mã QR đã in của bản 1.0): #/lan-dieu/ID → bai-hat/ID/ … */
  function legacy() {
    var h = location.hash;
    if (/^#\/[a-z-]*/.test(h) || h === "#/") {
      var r = h.replace(/^#\/?/, ""), q = "", qi = r.indexOf("?");
      if (qi >= 0) { q = r.slice(qi + 1); r = r.slice(0, qi); }
      var seg = r.split("/").filter(Boolean), dest = null;
      var simple = { "": "", "lan-dieu": "lan-dieu/", "tu-dien": "tu-dien/", "tro-choi": "hoc-doi-dap/", "ban-do": "ban-do/", "dong-gop": "dong-gop/", "hoc-lieu": "hoc-lieu/", "nguon": "nguon/", "tro-ly": "hoi-dap/" };
      if (seg[0] === "lan-dieu" && seg[1]) dest = "bai-hat/" + seg[1] + "/";
      else if (seg[0] === "lan-dieu" && /chu-de=/.test(q)) dest = "lan-dieu/" + q.replace(/.*chu-de=([a-z-]+).*/, "$1") + "/";
      else if (simple.hasOwnProperty(seg[0] || "")) dest = simple[seg[0] || ""];
      if (dest !== null && (dest !== "" || ROOT !== "")) { location.replace(ROOT + dest); return true; }
      if (dest === "") history.replaceState(null, "", location.pathname + location.search);
    }
    return false;
  }
  if (legacy()) return;
  window.addEventListener("hashchange", legacy);

  /* 1b. Đang đăng nhập quản trị trong thẻ này → hiện nút "Quản trị" ở mọi trang (REQ-18). Quyền thật vẫn do luật Firestore giữ */
  SD.adminNav = function () {
    var s = null; try { s = JSON.parse(sessionStorage.getItem("sd:phien") || "null"); } catch (e) { /* chế độ riêng tư */ }
    U.$$("[data-adm]").forEach(function (a) { a.hidden = !s || s.vai === "khach"; });
  };
  SD.adminNav();
  window.addEventListener("pageshow", SD.adminNav); /* bấm Quay lại sau khi đăng xuất */

  /* 2. Menu kéo (điện thoại) */
  var drawer = U.$("#drawer"), lastFocus = null;
  function openDrawer() { lastFocus = document.activeElement; drawer.hidden = false; U.$$("[aria-controls=drawer]").forEach(function (b) { b.setAttribute("aria-expanded", "true"); }); var f = U.$("a,button,input", drawer); if (f) f.focus(); }
  function closeDrawer() { drawer.hidden = true; U.$$("[aria-controls=drawer]").forEach(function (b) { b.setAttribute("aria-expanded", "false"); }); if (lastFocus) lastFocus.focus(); }
  U.$$("[aria-controls=drawer]").forEach(function (b) { b.addEventListener("click", openDrawer); });
  if (drawer) drawer.addEventListener("click", function (e) { if (e.target === drawer || e.target.closest("[data-close-drawer]")) closeDrawer(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { if (drawer && !drawer.hidden) closeDrawer(); closeMore(); } });

  /* 3. Menu "Thêm" (máy tính) */
  var moreBtn = U.$(".more-btn"), moreMenu = U.$("#more-menu");
  function closeMore() { if (moreMenu && !moreMenu.hidden) { moreMenu.hidden = true; moreBtn.setAttribute("aria-expanded", "false"); } }
  if (moreBtn) {
    moreBtn.addEventListener("click", function (e) { e.stopPropagation(); var open = moreMenu.hidden; moreMenu.hidden = !open; moreBtn.setAttribute("aria-expanded", String(open)); });
    document.addEventListener("click", function (e) { if (!e.target.closest(".more-dd")) closeMore(); });
  }

  /* 4. Tìm kiếm nhanh (chỉ mục sinh lúc dựng trang: assets/js/search-index.js — chỉ tải khi cần) */
  var idxLoading = null;
  function loadIndex(cb) {
    if (SD.searchIndex) return cb();
    if (!idxLoading) {
      idxLoading = [];
      var s = document.createElement("script"); s.src = ROOT + "assets/js/search-index.js";
      s.onload = function () { idxLoading.forEach(function (f) { f(); }); cloudIndex(); };
      document.head.appendChild(s);
    }
    idxLoading.push(cb);
  }
  /* Bài hát quản trị viên đăng (REQ-20): thêm vào kết quả tìm khi tải xong, không có mạng thì thôi */
  function cloudIndex() {
    var files = ["data/config.js", "assets/js/cloud.js", "assets/js/song-view.js"].slice(SD.config ? 1 : 0).filter(function (f) { return !(/cloud/.test(f) && SD.cloud) && !(/song-view/.test(f) && SD.songView); });
    (function next() {
      if (files.length) { var s = document.createElement("script"); s.src = ROOT + files.shift(); s.onload = next; document.head.appendChild(s); return; }
      if (!SD.cloud.ready()) return;
      SD.cloud.songs().then(function (l) {
        l.map(SD.songView.fromDoc).forEach(function (s) {
          var L = U.songLines(s), it = { t: s.title, u: SD.songView.href(s), k: "Bài hát", d: L[0] ? L[0].pa : "", x: L.map(function (x) { return x.pa + " " + x.vn; }).join(" ") };
          SD.searchIndex = SD.searchIndex.filter(function (o) { return o.u !== it.u; }); SD.searchIndex.push(it);
        });
        U.$$("form[data-search] input, #q-page").forEach(function (i) { if (i.value.trim()) i.dispatchEvent(new Event("input", { bubbles: true })); });
      }, function () { /* bỏ qua */ });
    })();
  }
  SD.search = function (q, limit) {
    var qf = U.fold(q); if (!qf) return [];
    var words = qf.split(" ");
    return (SD.searchIndex || []).map(function (it) {
      var t = U.fold(it.t), d = U.fold(it.d || ""), x = U.fold(it.x || ""), s = 0;
      if (t === qf) s += 100; else if (t.indexOf(qf) === 0) s += 60; else if (t.indexOf(qf) >= 0) s += 40;
      if (d.indexOf(qf) >= 0) s += 15; if (x.indexOf(qf) >= 0) s += 10;
      if (!s && words.length > 1 && words.every(function (w) { return (t + " " + d + " " + x).indexOf(w) >= 0; })) s = 8;
      return s ? { it: it, s: s } : null;
    }).filter(Boolean).sort(function (a, b) { return b.s - a.s; }).slice(0, limit || 8).map(function (x) { return x.it; });
  };
  function resultHtml(list) {
    if (!list.length) return '<div class="none">Không thấy kết quả. Thử gõ từ khác hoặc <a href="' + ROOT + 'hoi-dap/">xem hỏi đáp</a>.</div>';
    return list.map(function (it) { return '<a href="' + ROOT + it.u + '"><b>' + U.esc(it.t) + "</b><small>" + U.esc(it.k) + (it.d ? " · " + U.esc(it.d) : "") + "</small></a>"; }).join("");
  }
  U.$$("form[data-search]").forEach(function (f) {
    var input = U.$("input", f), box = U.$(".sresults", f), sel = -1;
    input.addEventListener("focus", function () { loadIndex(function () {}); });
    input.addEventListener("input", function () {
      loadIndex(function () {
        var v = input.value.trim(); sel = -1;
        if (!v) { box.hidden = true; return; }
        box.innerHTML = resultHtml(SD.search(v, 8)); box.hidden = false;
      });
    });
    input.addEventListener("keydown", function (e) {
      var items = U.$$("a", box); if (box.hidden || !items.length) return;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault(); sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
        items.forEach(function (a, i) { a.classList.toggle("on", i === sel); });
      } else if (e.key === "Enter" && sel >= 0) { e.preventDefault(); location.href = items[sel].href; }
    });
    document.addEventListener("click", function (e) { if (!f.contains(e.target)) box.hidden = true; });
  });
  /* Trang /tim-kiem/ (khi không có JS ô tìm kiếm gửi về đây) */
  var sp = U.$("#search-page");
  if (sp) {
    var qi2 = U.$("#q-page"), out = U.$("#search-results");
    var run = function () { var v = qi2.value.trim(); out.innerHTML = v ? '<div class="sresults" style="position:static;box-shadow:none">' + resultHtml(SD.search(v, 30)) + "</div>" : ""; };
    qi2.value = new URLSearchParams(location.search).get("q") || "";
    sp.addEventListener("submit", function (e) { e.preventDefault(); run(); });
    qi2.addEventListener("input", run);
    loadIndex(run);
  }

  /* 5. Tab trong trang (bài hát) — không có JS thì mọi phần đều hiện */
  U.$$(".tabs").forEach(function (tabs) {
    var links = U.$$("a[role=tab]", tabs);
    function show(id, focus) {
      links.forEach(function (a) {
        var on = a.getAttribute("aria-controls") === id;
        a.setAttribute("aria-selected", String(on));
        var p = document.getElementById(a.getAttribute("aria-controls")); if (p) p.hidden = !on;
      });
      if (focus) tabs.scrollIntoView({ block: "nearest" });
    }
    links.forEach(function (a) { a.addEventListener("click", function (e) { e.preventDefault(); show(a.getAttribute("aria-controls"), true); history.replaceState(null, "", "#" + a.getAttribute("aria-controls")); }); });
    var start = location.hash.slice(1);
    show(links.some(function (a) { return a.getAttribute("aria-controls") === start; }) ? start : links[0].getAttribute("aria-controls"));
    document.addEventListener("click", function (e) {
      var a = e.target.closest("a[href^='#']"); if (!a || a.getAttribute("role") === "tab") return;
      var id = a.getAttribute("href").slice(1);
      if (links.some(function (l) { return l.getAttribute("aria-controls") === id; })) { e.preventDefault(); show(id, true); }
    });
  });

  /* 5b. Dải lượt truy cập, lượt tải về (REQ-22): tính theo ngày hiện tại từ cấu hình data/config.js */
  var ds = U.$$(".counters");
  if (ds.length) {
    var now = Date.now(), put = function (k, cfg) {
      var txt = U.demoCount(cfg, now).toLocaleString("vi-VN");
      U.$$('.counters [data-n="' + k + '"]').forEach(function (b) { b.textContent = txt; });
    };
    put("visits", JSON.parse(ds[0].getAttribute("data-visits")));
    put("downloads", JSON.parse(ds[0].getAttribute("data-downloads")));
  }

  /* 6. Lọc nhanh danh sách bài (ô tìm ở thanh bên kho làn điệu) */
  var filt = U.$("[data-filter-songs]"), list = U.$("#song-list");
  if (filt && list) {
    filt.form.addEventListener("submit", function (e) { e.preventDefault(); });
    filt.addEventListener("input", function () {
      var v = U.fold(filt.value), n = 0;
      U.$$(".scard", list).forEach(function (c) { var ok = !v || c.getAttribute("data-title").indexOf(v) >= 0; c.hidden = !ok; if (ok) n++; });
      var em = U.$("#song-empty"); if (em) em.hidden = n > 0;
    });
  }
})();
