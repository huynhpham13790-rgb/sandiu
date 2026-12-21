/* Lõi ứng dụng: tiện ích + bộ định tuyến hash. REQ-12 (chạy tĩnh, đường dẫn tương đối) */
(function () {
  "use strict";
  var SD = window.SD = window.SD || {};
  SD.pages = SD.pages || {};

  var U = SD.util = {};

  /* Bỏ dấu tiếng Việt + chữ thường — để tìm kiếm không cần gõ dấu (REQ-04, REQ-07) */
  U.fold = function (s) {
    return String(s == null ? "" : s).toLowerCase().normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/\s+/g, " ").trim();
  };
  U.esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  U.$ = function (sel, root) { return (root || document).querySelector(sel); };
  U.$$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  U.shuffle = function (arr, rnd) {
    var a = arr.slice(), r = rnd || Math.random;
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  };
  U.store = {
    get: function (k, d) { try { var v = localStorage.getItem("sd:" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem("sd:" + k, JSON.stringify(v)); } catch (e) { /* chế độ riêng tư */ } }
  };
  U.toast = function (msg) {
    var t = U.$("#toast"); if (!t) return;
    t.textContent = msg; t.hidden = false;
    clearTimeout(U._tt); U._tt = setTimeout(function () { t.hidden = true; }, 2600);
  };
  U.source = function (id) { return (SD.sources || {})[id]; };
  /* Dòng "Nguồn: ..." có liên kết */
  U.sourceLine = function (ids) {
    ids = [].concat(ids || []).filter(Boolean);
    if (!ids.length) return "";
    return '<div class="src-line">Nguồn: ' + ids.map(function (id) {
      var s = U.source(id); if (!s) return U.esc(id);
      return '<a href="' + U.esc(s.url) + '" target="_blank" rel="noopener">' + U.esc(s.publisher) + (s.date ? " (" + U.esc(s.date) + ")" : "") + "</a>";
    }).join("; ") + "</div>";
  };
  U.statusBadge = function (status) {
    var s = (SD.statusLabels || {})[status]; if (!s) return "";
    return '<span class="badge ' + s.tone + '" title="' + U.esc(s.hint) + '">' + U.esc(s.label) + "</span>";
  };
  U.themeById = function (id) { return (SD.themes || []).filter(function (t) { return t.id === id; })[0]; };
  U.songById = function (id) { return (SD.songs || []).filter(function (s) { return s.id === id; })[0]; };
  /* Tất cả câu của bài, phẳng hóa, kèm nhãn phần */
  U.songLines = function (song) {
    var out = [];
    (song.parts || []).forEach(function (p, pi) {
      p.lines.forEach(function (l, li) { out.push({ sd: l.sd || "", pa: l.pa || "", vn: l.vn || "", t: l.t, part: pi, partLabel: p.label || "", first: li === 0 }); });
    });
    return out;
  };
  /* Đọc bằng giọng máy (Web Speech API) — chỉ để tham khảo cách đọc chữ quốc ngữ */
  U.canSpeak = function () { return "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined"; };
  U.speak = function (text, rate) {
    if (!U.canSpeak()) { U.toast("Trình duyệt chưa hỗ trợ đọc thành tiếng."); return; }
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = "vi-VN"; u.rate = rate || 0.85;
    var vs = window.speechSynthesis.getVoices().filter(function (v) { return /^vi/i.test(v.lang); });
    if (vs.length) u.voice = vs[0];
    window.speechSynthesis.speak(u);
  };

  /* ---------------- Bộ định tuyến ----------------
   * #/            → home
   * #/lan-dieu    → library   (#/lan-dieu?chu-de=giao-duyen)
   * #/lan-dieu/ID → library (chi tiết bài)
   * ... mỗi trang đăng ký SD.pages[key] = { title, render(el, params, query) , leave() } */
  var routes = {
    "": "home", "lan-dieu": "library", "tu-dien": "dictionary", "tro-choi": "quiz", "ban-do": "map",
    "dong-gop": "contribute", "hoc-lieu": "resources", "nguon": "sources", "tro-ly": "home"
  };
  var current = null;
  SD.router = {
    parse: function (hash) {
      var h = (hash || "").replace(/^#\/?/, "");
      var qi = h.indexOf("?"), q = {}, path = h;
      if (qi >= 0) {
        path = h.slice(0, qi);
        h.slice(qi + 1).split("&").forEach(function (kv) {
          if (!kv) return; var p = kv.split("="); q[decodeURIComponent(p[0])] = decodeURIComponent((p[1] || "").replace(/\+/g, " "));
        });
      }
      var seg = path.split("/").filter(Boolean).map(decodeURIComponent);
      return { key: seg[0] || "", params: seg.slice(1), query: q };
    },
    go: function (hash) { if (location.hash === hash) SD.router.render(); else location.hash = hash; },
    render: function () {
      var r = SD.router.parse(location.hash);
      var pageName = routes.hasOwnProperty(r.key) ? routes[r.key] : null;
      var main = U.$("#main");
      if (current && current.leave) { try { current.leave(); } catch (e) { console.error(e); } }
      var page = pageName && SD.pages[pageName];
      if (!page) {
        main.innerHTML = '<div class="empty"><div class="big">🧭</div><h1>Không tìm thấy trang</h1><p>Đường dẫn không tồn tại.</p><a class="btn primary" href="#/">Về trang chủ</a></div>';
        document.title = "Không tìm thấy — " + SD.config.siteName; current = null; return;
      }
      current = page;
      main.innerHTML = "";
      page.render(main, r.params, r.query);
      document.title = (page.title ? page.title + " — " : "") + SD.config.siteName;
      if (SD.app && SD.app.markActive) SD.app.markActive(r.key);
      if (r.key === "tro-ly" && SD.assistant) SD.assistant.open();
      if (!SD.router._first) window.scrollTo(0, 0);
      SD.router._first = false;
    }
  };
  SD.router._first = true;
})();
