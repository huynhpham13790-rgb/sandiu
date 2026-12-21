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
    // ánh xạ chỉ số trên chuỗi đã bỏ dấu về chuỗi gốc (độ dài ký tự sau NFC thường bằng nhau)
    if (folded.length !== text.length) return U.esc(text);
    var i = folded.indexOf(qf); if (i < 0) return U.esc(text);
    return U.esc(text.slice(0, i)) + "<mark>" + U.esc(text.slice(i, i + qf.length)) + "</mark>" + U.esc(text.slice(i + qf.length));
  }

  SD.pages.dictionary = {
    title: "Từ điển Sán Dìu – Việt",
    render: function (el, params, query) {
      var state = { q: (query && query.q) || "", g: (query && query.nhom) || "tat-ca" };
      var groups = SD.dictGroups || [];
      el.innerHTML =
        '<div class="page-head"><div class="eyebrow">Từ điển mini</div><h1>Từ điển Sán Dìu – Việt</h1>' +
        "<p>Tra nhanh nghĩa và cách đọc các từ đặc trưng trong lời hát Soọng Cô. Gõ có dấu hay không dấu đều được.</p></div>" +
        '<div class="search-wrap"><span class="s-ico" aria-hidden="true">🔎</span>' +
        '<label class="sr-only" for="dict-q">Tìm từ</label><input id="dict-q" class="input" type="search" placeholder="Ví dụ: soong, khach, cưới…" value="' + U.esc(state.q) + '" autocomplete="off"></div>' +
        '<div class="chips" style="margin-top:10px" role="group" aria-label="Lọc theo nhóm">' +
          '<button type="button" class="chip" data-g="tat-ca">Tất cả</button>' +
          groups.map(function (g) { return '<button type="button" class="chip" data-g="' + g.id + '">' + U.esc(g.name) + "</button>"; }).join("") +
        "</div>" +
        '<p class="small muted" id="dict-count" aria-live="polite"></p>' +
        '<div class="dict-list" id="dict-list"></div>' +
        '<div class="notice warn section">⚠️ Mục có nhãn <b>“Suy luận – cần xác nhận”</b> là nghĩa suy ra từ việc đối chiếu câu phiên âm với câu dịch, cần nghệ nhân xác nhận. Nút 🔊 dùng giọng máy đọc theo chữ quốc ngữ — chỉ để tham khảo, cách phát âm chuẩn cần nghe nghệ nhân.</div>';

      var input = U.$("#dict-q", el), list = U.$("#dict-list", el), count = U.$("#dict-count", el);
      function draw() {
        U.$$("[data-g]", el).forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-g") === state.g)); });
        var res = D.search(state.q, state.g);
        count.textContent = res.length + " mục" + (state.q ? " khớp với “" + state.q + "”" : "");
        if (!res.length) {
          list.innerHTML = '<div class="empty"><div class="big">🤔</div><p>Chưa có từ này trong từ điển.</p><a class="btn small" href="#/dong-gop">Đề xuất thêm từ</a></div>';
          return;
        }
        list.innerHTML = res.map(function (e) {
          var g = groups.filter(function (x) { return x.id === e.group; })[0];
          var ex = D.examples(e, 2);
          return '<article class="entry"><div class="entry-head"><span class="entry-word">' + highlight(e.word, state.q) + "</span>" +
            (U.canSpeak() ? '<button type="button" class="speak" data-say="' + U.esc(e.word) + '" aria-label="Nghe đọc ' + U.esc(e.word) + ' (giọng máy)">🔊</button>' : "") +
            U.statusBadge(e.status) + "</div>" +
            (e.variants && e.variants.length ? '<div class="small muted">Cách ghi khác: ' + e.variants.map(U.esc).join(", ") + "</div>" : "") +
            '<p class="entry-mean">' + highlight(e.mean, state.q) + "</p>" +
            (e.note ? '<p class="small muted">' + U.esc(e.note) + "</p>" : "") +
            (ex.length ? '<div class="entry-ex">' + ex.map(function (x) {
              return "🎵 <em>“" + U.esc(x.line.pa) + "”</em> — " + U.esc(x.line.vn) + ' · <a href="#/lan-dieu/' + x.song.id + '">' + U.esc(x.song.title) + "</a>";
            }).join("<br>") + "</div>" : "") +
            '<div class="row" style="margin-top:8px;justify-content:space-between"><span class="badge info">' + U.esc(g ? g.name : "") + "</span>" + U.sourceLine(e.source) + "</div>" +
            "</article>";
        }).join("");
      }
      var tmr;
      input.addEventListener("input", function () { clearTimeout(tmr); tmr = setTimeout(function () { state.q = input.value; draw(); }, 80); });
      U.$$("[data-g]", el).forEach(function (b) { b.addEventListener("click", function () { state.g = b.getAttribute("data-g"); draw(); }); });
      list.addEventListener("click", function (e) {
        var b = e.target.closest("[data-say]"); if (b) U.speak(b.getAttribute("data-say"));
      });
      draw();
    }
  };
})();
