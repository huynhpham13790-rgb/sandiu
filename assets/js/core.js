/* Lõi: tiện ích dùng chung cho trình duyệt và bộ dựng trang (scripts/lib/site.mjs). REQ-12 */
(function () {
  "use strict";
  var SD = window.SD = window.SD || {};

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
  /* REQ-22: tính lượt truy cập / lượt tải về theo ngày Việt Nam (UTC+7); bắt đầu từ start và mỗi hôm tăng ngẫu nhiên trong [min, max] */
  U.demoCount = function (cfg, now) {
    var day = Math.floor((now + 7 * 36e5) / 864e5) - Math.floor(Date.parse(cfg.from + "T00:00:00Z") / 864e5);
    var n = cfg.start, min = cfg.min, span = cfg.max - cfg.min + 1, s = (cfg.seed || 7) | 0;
    for (var d = 1; d <= day; d++) {
      s = (s + 0x6D2B79F5) | 0;
      var t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      var r = ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      n += min + Math.floor(r * span);
    }
    return n;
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
      p.lines.forEach(function (l, li) { out.push({ sd: l.sd || "", sdStatus: l.sdStatus || "", pa: l.pa || "", vn: l.vn || "", t: l.t, part: pi, partLabel: p.label || "", first: li === 0 }); });
    });
    return out;
  };
  /* Đọc bằng giọng máy (Web Speech API) — chỉ để tham khảo cách đọc chữ quốc ngữ.
   * CHỈ đọc khi máy có giọng tiếng Việt: không có thì báo, tuyệt đối không để trình duyệt đọc bằng giọng tiếng Anh/Đức… */
  U.canSpeak = function () { return "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined"; };
  U.viVoice = function (cb) {
    if (!U.canSpeak()) return cb(null);
    var pick = function () { return window.speechSynthesis.getVoices().filter(function (v) { return /^vi([-_]|$)/i.test(v.lang); })[0] || null; };
    var v = pick();
    if (v || window.speechSynthesis.getVoices().length) return cb(v);
    var done = false, fin = function () { if (done) return; done = true; cb(pick()); };
    window.speechSynthesis.addEventListener("voiceschanged", fin, { once: true });
    setTimeout(fin, 1500);
  };
  U.speak = function (text, rate) {
    if (!U.canSpeak()) { U.toast("Trình duyệt chưa hỗ trợ đọc thành tiếng."); return; }
    U.viVoice(function (voice) {
      if (!voice) { U.toast("Máy này chưa có giọng đọc tiếng Việt nên không đọc được (điện thoại Android/iPhone thường có sẵn). Hãy nghe giọng thật ở tab Nghe bản ghi thật."); return; }
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = voice.lang; u.voice = voice; u.rate = rate || 0.85;
      window.speechSynthesis.speak(u);
    });
  };
  /* Ẩn mọi nút đọc giọng máy nếu máy không có giọng tiếng Việt */
  var checkVoice = function () {
    if (!document.querySelector("[data-say],[data-say-word]")) return;
    U.viVoice(function (v) { if (!v) document.documentElement.classList.add("no-vi-voice"); });
  };
  if (typeof document !== "undefined") { if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", checkVoice); else checkVoice(); }

})();
