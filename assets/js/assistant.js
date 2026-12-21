/* REQ-07 — Trợ lý AI mini hỏi – đáp (ADR-002): truy hồi trên kho tri thức data/knowledge.js, chạy tại trình duyệt.
 * SD.assistant.answer(câu hỏi) là điểm thay thế duy nhất nếu sau này nối với mô hình AI trực tuyến. */
(function () {
  "use strict";
  var SD = window.SD, U = SD.util;

  /* Từ dừng (đã bỏ dấu). Tránh từ trùng với từ có nghĩa sau khi bỏ dấu: dau (dâu), trong (trống), the (thể), vay (váy)… */
  var STOP = ("la gi co khong cua va nao nhu o bao nhieu duoc cho minh oi a nhe ai nhung cac mot nay kia thi de hay hoi biet muon xin giup").split(" ");
  var stop = {}; STOP.forEach(function (w) { stop[w] = 1; });

  function tokens(s) { return U.fold(s).replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(function (w) { return w.length > 1 && !stop[w]; }); }

  var index = null;
  function build() {
    var docs = (SD.knowledge || []).map(function (e) {
      var kwPhrases = (e.kw || []).map(U.fold);
      return {
        e: e, kwPhrases: kwPhrases,
        kw: set(tokens((e.kw || []).join(" "))), q: set(tokens((e.q || []).join(" "))), a: set(tokens(e.a))
      };
    });
    var df = {};
    docs.forEach(function (d) { Object.keys(Object.assign({}, d.kw, d.q, d.a)).forEach(function (w) { df[w] = (df[w] || 0) + 1; }); });
    var N = docs.length || 1;
    var idf = function (w) { return Math.log(1 + N / (df[w] || 0.5)); };
    index = { docs: docs, idf: idf };
  }
  function set(arr) { var o = {}; arr.forEach(function (w) { o[w] = 1; }); return o; }

  var A = SD.assistant = SD.assistant || {};

  /* Trả về { type: "answer"|"smalltalk"|"none", entry, text, alternatives[] } */
  A.answer = function (question) {
    if (!index) build();
    var qf = U.fold(question).replace(/[?!.,;:]/g, " ").replace(/\s+/g, " ").trim();
    if (!qf) return { type: "none", text: "Bạn hãy nhập câu hỏi nhé.", alternatives: [] };
    var qt = tokens(qf);

    /* Câu chào ngắn */
    if (qf.split(" ").length <= 5) {
      var st = (SD.smallTalk || []).filter(function (s) {
        return s.kw.some(function (k) { var kf = U.fold(k); return (" " + qf + " ").indexOf(" " + kf + " ") >= 0; });
      })[0];
      if (st && qt.length <= 2) return { type: "smalltalk", text: st.a, alternatives: [] };
    }

    /* key = điểm từ từ khóa + câu hỏi mẫu; chỉ khớp chữ trong phần trả lời thì KHÔNG đủ để trả lời (tránh trả lời nhầm) */
    var scored = index.docs.map(function (d) {
      var key = 0, s = 0, hit = 0, multi = 0;
      d.kwPhrases.forEach(function (p) {
        if (p && (" " + qf + " ").indexOf(" " + p + " ") >= 0) { var n = p.split(" ").length; key += 2 + 1.5 * n; if (n > 1) multi++; }
      });
      qt.forEach(function (w) {
        var i = index.idf(w);
        if (d.kw[w]) { key += 1.5 * i; hit++; } else if (d.q[w]) { key += 1.0 * i; hit++; } else if (d.a[w]) s += 0.35 * i;
      });
      /* độ phủ: tỉ lệ từ của câu hỏi nằm trong từ khóa / câu hỏi mẫu */
      var cov = qt.length ? hit / qt.length : (multi ? 1 : 0);
      return { d: d, s: key + s, key: key, ok: key >= 3.5 && (cov >= 0.6 || (multi > 0 && cov >= 0.4)) };
    }).sort(function (x, y) { return (y.ok - x.ok) || (y.s - x.s); });

    var best = scored[0];
    var alts = scored.slice(1, 4).filter(function (x) { return x.key > 2; }).map(function (x) { return x.d.e; });
    if (!best || !best.ok) {
      return { type: "none", text: "Mình chưa có dữ liệu đáng tin cậy để trả lời câu này, nên không đoán bừa. Bạn có thể thử một câu hỏi gợi ý bên dưới, hoặc gửi câu hỏi/tư liệu ở mục Đóng góp để nhóm bổ sung.", alternatives: alts.length ? alts : A.starters(3) };
    }
    return { type: "answer", entry: best.d.e, text: best.d.e.a, score: best.s, alternatives: alts };
  };
  A.starters = function (n) {
    var ids = ["soong-co-la-gi", "di-san", "trang-phuc-nu", "nghe-nhan-thong", "chang-dem-hat", "nguon-goc-truyen-thuyet", "hat-dam-cuoi"];
    return ids.map(function (id) { return (SD.knowledge || []).filter(function (e) { return e.id === id; })[0]; }).filter(Boolean).slice(0, n || ids.length);
  };

  /* ---------- Khung chat ---------- */
  var ui = {};
  function ROOT() { return (document.body && document.body.getAttribute("data-root")) || ""; }
  /* Kho tri thức chỉ tải khi mở trợ lý lần đầu (trang nhẹ hơn) */
  function need(cb) {
    if (SD.knowledge && SD.sources) return cb();
    var files = [];
    if (!SD.sources) files.push("data/sources.js");
    if (!SD.knowledge) files.push("data/knowledge.js");
    var left = files.length;
    files.forEach(function (f) {
      var s = document.createElement("script"); s.src = ROOT() + f;
      s.onload = function () { if (--left === 0) cb(); };
      s.onerror = function () { addMsg("bot", "Không tải được kho tri thức. Kiểm tra kết nối mạng rồi thử lại."); };
      document.head.appendChild(s);
    });
  }
  function addMsg(kind, html) {
    var m = document.createElement("div");
    m.className = "msg " + kind; m.innerHTML = html;
    ui.log.appendChild(m); ui.log.scrollTop = ui.log.scrollHeight;
    return m;
  }
  function suggest(list) {
    ui.suggest.innerHTML = "";
    (list || []).forEach(function (e) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "chip"; b.textContent = e.q[0];
      b.addEventListener("click", function () { ask(e.q[0]); });
      ui.suggest.appendChild(b);
    });
  }
  function ask(text) {
    text = String(text || "").trim(); if (!text) return;
    addMsg("user", U.esc(text));
    var r = A.answer(text);
    var html = U.esc(r.text);
    if (r.entry) {
      html += U.sourceLine(r.entry.src);
      if (r.entry.link) html += '<a class="msg-link" href="' + ROOT() + U.esc(r.entry.link) + '" data-close-assistant-mobile>Xem trong trang →</a>';
    } else if (r.type === "none") {
      html += '<a class="msg-link" href="' + ROOT() + 'dong-gop/" data-close-assistant-mobile>Gửi đóng góp →</a>';
    }
    addMsg("bot", html);
    suggest(r.alternatives && r.alternatives.length ? r.alternatives : A.starters(4));
  }
  A.ask = ask;
  A.open = function () {
    if (!ui.box) return;
    ui.box.hidden = false;
    need(function () {
      if (!ui.greeted) {
        ui.greeted = true;
        addMsg("bot", "Xin chào! Mình là trợ lý Soọng Cô.\nMình trả lời dựa trên tư liệu đã có nguồn về hát Soọng Cô, người Sán Dìu và các nghệ nhân Nam Hòa. Bạn muốn hỏi gì?");
        suggest(A.starters(5));
      }
      ui.ready = true;
    });
    setTimeout(function () { ui.input.focus(); }, 50);
  };
  A.close = function () { if (ui.box) ui.box.hidden = true; };

  A.init = function () {
    ui.box = U.$("#assistant"); ui.log = U.$("#assistant-log"); ui.suggest = U.$("#assistant-suggest");
    ui.form = U.$("#assistant-form"); ui.input = U.$("#assistant-input");
    if (!ui.box) return;
    ui.form.addEventListener("submit", function (e) { e.preventDefault(); var v = ui.input.value; ui.input.value = ""; need(function () { ask(v); }); });
    document.addEventListener("click", function (e) {
      var t = e.target.closest ? e.target.closest("[data-open-assistant],[data-close-assistant],[data-close-assistant-mobile]") : null;
      if (!t) return;
      if (t.hasAttribute("data-open-assistant")) { e.preventDefault(); A.open(); }
      else if (t.hasAttribute("data-close-assistant")) A.close();
      else if (t.hasAttribute("data-close-assistant-mobile") && window.innerWidth < 720) A.close();
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !ui.box.hidden) A.close(); });
  };
  if (typeof document !== "undefined" && document.getElementById("assistant")) A.init();
})();
