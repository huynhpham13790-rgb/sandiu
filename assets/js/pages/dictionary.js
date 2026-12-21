/* REQ-04 — Từ điển mini Sán Dìu – Việt: tìm không cần dấu, lọc nhóm, nghe đọc (giọng máy), ví dụ tự tìm trong lời hát. */
(function () {
  "use strict";
  var SD = window.SD, U = SD.util;

  /* Hàm thuần — dùng chung cho trang và kiểm thử */
  var D = SD.dict = {
    forms: function (e) { return [e.word].concat(e.variants || []); },
    /* Tìm ví dụ: câu phiên âm chứa trọn từ (so khớp theo ranh giới từ, không dấu) */
    examples: function (e, limit) {
      var forms = D.forms(e).map(U.fold), out = [];
      (SD.songs || []).forEach(function (s) {
        U.songLines(s).forEach(function (l) {
          var pf = " " + U.fold(l.pa).replace(/[,.;:!?]/g, " ").replace(/\s+/g, " ") + " ";
          if (forms.some(function (f) { return pf.indexOf(" " + f + " ") >= 0; })) out.push({ song: s, line: l });
        });
      });
      return out.slice(0, limit || 3);
    },
    search: function (q, group) {
      var qf = U.fold(q);
      return (SD.dictionary || []).map(function (e, i) {
        if (group && group !== "tat-ca" && e.group !== group) return null;
        if (!qf) return { e: e, r: 100 + i };
        var forms = D.forms(e).map(U.fold), mean = U.fold(e.mean), note = U.fold(e.note || "");
        var r = null;
        if (forms.indexOf(qf) >= 0) r = 0;
        else if (forms.some(function (f) { return f.indexOf(qf) === 0; })) r = 1;
        else if (forms.some(function (f) { return f.indexOf(qf) >= 0; })) r = 2;
        else if ((" " + mean + " ").indexOf(" " + qf + " ") >= 0) r = 3;
        else if (mean.indexOf(qf) >= 0) r = 4;
        else if (note.indexOf(qf) >= 0) r = 5;
        return r == null ? null : { e: e, r: r * 1000 + i };
      }).filter(Boolean).sort(function (a, b) { return a.r - b.r; }).map(function (x) { return x.e; });
    }
  };

  function highlight(text, q) {
    var qf = U.fold(q); if (!qf) return U.esc(text);
    var folded = U.fold(text);
    if (folded.length !== text.length) return U.esc(text);
    var i = folded.indexOf(qf); if (i < 0) return U.esc(text);
    return U.esc(text.slice(0, i)) + "<mark>" + U.esc(text.slice(i, i + qf.length)) + "</mark>" + U.esc(text.slice(i + qf.length));
  }
  D.highlight = highlight;

  /* ---------- Trang /tu-dien/: các mục đã dựng sẵn; ở đây chỉ lọc + sắp xếp + tô sáng ---------- */
  if (typeof document === "undefined") return;
  var input = document.getElementById("dict-q");
  if (!input) return;
  var list = document.getElementById("dict-list"), empty = document.getElementById("dict-empty"), count = document.getElementById("dict-count");
  var nodes = {};
  U.$$(".entry", list).forEach(function (n) { nodes[n.getAttribute("data-word")] = n; });
  var group = "tat-ca";
  var params = new URLSearchParams(location.search);
  if (params.get("q")) input.value = params.get("q");

  function apply() {
    var q = input.value, res = D.search(q, group), shown = {};
    res.forEach(function (e) {
      var n = nodes[e.word]; if (!n) return;
      shown[e.word] = true; n.hidden = false; list.appendChild(n);
      U.$(".entry-word", n).innerHTML = highlight(e.word, q);
    });
    Object.keys(nodes).forEach(function (w) { if (!shown[w]) nodes[w].hidden = true; });
    empty.hidden = res.length > 0;
    count.textContent = res.length + " mục";
  }
  input.addEventListener("input", function () {
    clearTimeout(apply._t); apply._t = setTimeout(function () {
      apply();
      var u = new URL(location.href); if (input.value) u.searchParams.set("q", input.value); else u.searchParams.delete("q");
      history.replaceState(null, "", u.pathname + u.search + u.hash);
    }, 120);
  });
  U.$$("[data-g]").forEach(function (b) {
    b.addEventListener("click", function () {
      group = b.getAttribute("data-g");
      U.$$("[data-g]").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      apply();
    });
  });
  list.addEventListener("click", function (e) {
    var b = e.target.closest("[data-say-word]"); if (b) U.speak(b.getAttribute("data-say-word"), 0.8);
  });
  if (input.value) apply();
  if (location.hash) { var t = document.getElementById(decodeURIComponent(location.hash.slice(1))) || document.getElementById(location.hash.slice(1)); if (t) t.classList.add("flash"); }
})();
