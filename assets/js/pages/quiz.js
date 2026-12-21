/* REQ-05 — Góc trò chơi: đoán nghĩa câu hát, nối câu đối đáp, tìm hiểu văn hóa; tính điểm; thi đấu theo đội. */
(function () {
  "use strict";
  var SD = window.SD, U = SD.util;
  var PTS = 10;

  /* ---------- Sinh câu hỏi (hàm thuần, nhận rnd để kiểm thử) ---------- */
  var G = SD.quizGen = {
    allLines: function () {
      var out = [];
      (SD.songs || []).forEach(function (s) { U.songLines(s).forEach(function (l) { if (l.pa && l.vn) out.push({ song: s, line: l }); }); });
      return out;
    },
    guess: function (n, rnd) {
      var all = G.allLines(), pool = all.filter(function (x) { return x.line.pa.split(/\s+/).length >= 4; });
      return U.shuffle(pool, rnd).slice(0, n).map(function (x) {
        var wrong = U.shuffle(all.filter(function (y) { return y.line.vn !== x.line.vn && y.song.id !== x.song.id; }), rnd)
          .map(function (y) { return y.line.vn; })
          .filter(function (v, i, a) { return a.indexOf(v) === i; }).slice(0, 3);
        var opts = U.shuffle([x.line.vn].concat(wrong), rnd);
        return { type: "mcq", kind: "Đoán nghĩa câu hát", q: "Câu hát này có nghĩa là gì?", lyric: x.line.pa,
          options: opts, answer: opts.indexOf(x.line.vn),
          explain: "Trích bài “" + x.song.title + "” (" + x.song.region + ").", source: x.song.source, link: "#/lan-dieu/" + x.song.id };
      });
    },
    culture: function (n, rnd) {
      return U.shuffle(SD.quizCulture || [], rnd).slice(0, n).map(function (c) {
        var idx = U.shuffle(c.options.map(function (_, i) { return i; }), rnd);
        return { type: "mcq", kind: "Văn hóa Sán Dìu", q: c.q, options: idx.map(function (i) { return c.options[i]; }),
          answer: idx.indexOf(c.answer), explain: c.explain, source: c.source };
      });
    },
    match: function (kind, rnd) {
      var pairs = [], title = "";
      if (kind === "doi-dap") {
        title = "Nối lời xướng với lời đáp tương ứng";
        (SD.dialoguePairs || []).forEach(function (id) {
          var s = U.songById(id); if (!s || s.parts.length < 2) return;
          var a = s.parts[0], b = s.parts[1];
          pairs.push({ l: a.lines[0].vn, lSub: a.label + ": " + a.lines[0].pa, r: b.lines[0].vn, rSub: b.label + ": " + b.lines[0].pa });
        });
      } else {
        var grp = kind === "chang-hat" ? ["dem-hat"] : ["hat", "doi-song"];
        title = kind === "chang-hat" ? "Nối tên chặng hát đêm giao duyên với ý nghĩa" : "Nối từ Sán Dìu với nghĩa tiếng Việt";
        /* chỉ dùng mục có nguồn công bố (không dùng mục suy luận / minh họa) */
        var words = (SD.dictionary || []).filter(function (e) { return grp.indexOf(e.group) >= 0 && (e.status === "nguon-cong-bo" || e.status === "da-kiem-dinh"); });
        U.shuffle(words, rnd).slice(0, 4).forEach(function (e) { pairs.push({ l: e.word, r: e.mean.split(" — ")[0] }); });
      }
      return { type: "match", kind: "Nối câu đối đáp", q: title, pairs: pairs, rightOrder: U.shuffle(pairs.map(function (_, i) { return i; }), rnd) };
    },
    build: function (mode, rnd) {
      if (mode === "doan-nghia") return G.guess(8, rnd);
      if (mode === "noi-doi-dap") return [G.match("doi-dap", rnd), G.match("chang-hat", rnd), G.match("tu-vung", rnd)];
      if (mode === "van-hoa") return G.culture(10, rnd);
      return U.shuffle(G.culture(4, rnd).concat(G.guess(4, rnd)), rnd).concat([G.match("doi-dap", rnd), G.match("chang-hat", rnd)]);
    },
    /* Điểm của câu nối: tỉ lệ cặp đúng ngay lần đầu */
    matchScore: function (pairsTotal, mistakes) { return Math.max(0, Math.round(PTS * (pairsTotal - Math.min(mistakes, pairsTotal)) / pairsTotal)); }
  };

  var MODES = [
    { id: "doan-nghia", ico: "🎵", name: "Đoán nghĩa câu hát", desc: "Đọc câu phiên âm Sán Dìu, chọn nghĩa đúng (8 câu)" },
    { id: "noi-doi-dap", ico: "🔗", name: "Nối câu đối đáp", desc: "Nối lời xướng – lời đáp, chặng hát, từ vựng (3 vòng)" },
    { id: "van-hoa", ico: "🏮", name: "Tìm hiểu văn hóa Sán Dìu", desc: "Di sản, trang phục, lề lối hát, nghệ nhân (10 câu)" },
    { id: "tong-hop", ico: "🏆", name: "Thử thách tổng hợp", desc: "Trộn cả 3 dạng (10 câu)" }
  ];

  var S = null; // trạng thái ván chơi

  function menu(el) {
    var best = U.store.get("best", {});
    var teamsSaved = U.store.get("teams", ["Đội Chè Xanh", "Đội Yếm Đỏ"]);
    el.innerHTML =
      '<div class="page-head"><div class="eyebrow">Góc trò chơi</div><h1>Trắc nghiệm Soọng Cô</h1>' +
      "<p>Chơi một mình hoặc chia đội thi đấu ngay trong tiết Giáo dục địa phương. Mỗi câu đúng được " + PTS + " điểm.</p></div>" +
      '<div class="quiz-modes">' + MODES.map(function (m) {
        return '<button type="button" class="mode" data-mode="' + m.id + '"><span class="ico" aria-hidden="true">' + m.ico + "</span><span><strong>" + m.name + '</strong><span class="small muted">' + m.desc +
          (best[m.id] != null ? " · Kỷ lục: " + best[m.id] + "%" : "") + "</span></span></button>";
      }).join("") + "</div>" +
      '<div class="card section"><label class="row" style="justify-content:space-between;cursor:pointer"><span><strong>👥 Thi đấu theo đội</strong><br><span class="small muted">Các đội lần lượt trả lời; bảng điểm hiện trên màn hình (chiếu lên máy chiếu).</span></span>' +
      '<input type="checkbox" id="team-on" style="width:24px;height:24px"></label>' +
      '<div id="team-box" class="teams" hidden style="margin-top:10px">' +
        [0, 1, 2, 3].map(function (i) {
          return '<input class="input team-name" maxlength="24" placeholder="Tên đội ' + (i + 1) + (i > 1 ? " (để trống nếu không dùng)" : "") + '" value="' + U.esc(teamsSaved[i] || "") + '" aria-label="Tên đội ' + (i + 1) + '">';
        }).join("") + "</div></div>";
    var on = U.$("#team-on", el), box = U.$("#team-box", el);
    on.addEventListener("change", function () { box.hidden = !on.checked; });
    U.$$("[data-mode]", el).forEach(function (b) {
      b.addEventListener("click", function () {
        var teams = null;
        if (on.checked) {
          teams = U.$$(".team-name", el).map(function (i) { return i.value.trim(); }).filter(Boolean);
          if (teams.length < 2) { U.toast("Cần ít nhất 2 đội."); return; }
          U.store.set("teams", teams);
        }
        start(el, b.getAttribute("data-mode"), teams);
      });
    });
  }

  function start(el, mode, teams) {
    var qs = G.build(mode);
    S = { el: el, mode: mode, qs: qs, i: 0, score: 0, max: qs.length * PTS, wrong: [],
      teams: teams ? teams.map(function (n) { return { name: n, score: 0 }; }) : null };
    show();
  }

  function header() {
    var q = S.qs[S.i];
    var h = '<div class="quiz-top"><span class="badge info">' + U.esc(q.kind) + "</span><span>Câu " + (S.i + 1) + "/" + S.qs.length +
      (S.teams ? "" : " · <b>" + S.score + "</b> điểm") + "</span></div>" +
      '<div class="qprogress"><span style="width:' + (S.i / S.qs.length * 100) + '%"></span></div>';
    if (S.teams) {
      var turn = S.i % S.teams.length;
      h += '<div class="scoreboard">' + S.teams.map(function (t, k) {
        return '<span class="team' + (k === turn ? " turn" : "") + '">' + (k === turn ? "👉 " : "") + U.esc(t.name) + ": <b>" + t.score + "</b></span>";
      }).join("") + "</div>";
    }
    return h;
  }
  function award(p) {
    S.score += p;
    if (S.teams) S.teams[S.i % S.teams.length].score += p;
  }
  function nextBtn() {
    return '<div class="row section" style="justify-content:flex-end"><button type="button" class="btn primary" id="q-next">' + (S.i + 1 < S.qs.length ? "Câu tiếp →" : "Xem kết quả 🏁") + "</button></div>";
  }
  function bindNext() {
    var b = U.$("#q-next", S.el); b.focus();
    b.addEventListener("click", function () { S.i++; if (S.i < S.qs.length) show(); else result(); });
  }

  function show() {
    var q = S.qs[S.i], el = S.el;
    if (q.type === "mcq") {
      el.innerHTML = header() + '<div class="card"><div class="question">' + U.esc(q.q) + "</div>" +
        (q.lyric ? '<div class="q-lyric"><div class="small muted">Phiên âm tiếng Sán Dìu</div><div class="pa">“' + U.esc(q.lyric) + "”</div></div>" : "") +
        '<div class="options">' + q.options.map(function (o, i) {
          return '<button type="button" class="opt" data-i="' + i + '"><b>' + "ABCD"[i] + ".</b> " + U.esc(o) + "</button>";
        }).join("") + '</div><div id="q-after"></div></div>';
      U.$$(".opt", el).forEach(function (b) {
        b.addEventListener("click", function () {
          var pick = parseInt(b.getAttribute("data-i"), 10), ok = pick === q.answer;
          U.$$(".opt", el).forEach(function (x, i) { x.disabled = true; if (i === q.answer) x.classList.add("correct"); });
          if (!ok) { b.classList.add("wrong"); S.wrong.push({ q: q.q + (q.lyric ? " “" + q.lyric + "”" : ""), a: q.options[q.answer] }); }
          else award(PTS);
          U.$("#q-after", el).innerHTML = '<div class="explain notice ' + (ok ? "ok" : "warn") + '">' + (ok ? "✅ Chính xác! +" + PTS + " điểm. " : "❌ Chưa đúng. Đáp án: <b>" + U.esc(q.options[q.answer]) + "</b>. ") +
            U.esc(q.explain || "") + (q.link ? ' <a href="' + q.link + '" target="_blank" rel="noopener">Xem bài hát</a>' : "") + U.sourceLine(q.source) + "</div>" + nextBtn();
          bindNext();
        });
      });
    } else {
      var paired = 0, mistakes = 0, sel = null;
      el.innerHTML = header() + '<div class="card"><div class="question">' + U.esc(q.q) + '</div><p class="small muted">Chạm một ô bên trái rồi chạm ô tương ứng bên phải.</p>' +
        '<div class="match"><div class="match-col">' + q.pairs.map(function (p, i) {
          return '<button type="button" class="mitem" data-side="l" data-k="' + i + '">' + U.esc(p.l) + (p.lSub ? "<small>" + U.esc(p.lSub) + "</small>" : "") + "</button>";
        }).join("") + '</div><div class="match-col">' + q.rightOrder.map(function (k) {
          var p = q.pairs[k];
          return '<button type="button" class="mitem" data-side="r" data-k="' + k + '">' + U.esc(p.r) + (p.rSub ? "<small>" + U.esc(p.rSub) + "</small>" : "") + "</button>";
        }).join("") + '</div></div><div id="q-after"></div></div>';
      U.$$(".mitem", el).forEach(function (b) {
        b.addEventListener("click", function () {
          if (b.classList.contains("paired")) return;
          if (!sel || sel.getAttribute("data-side") === b.getAttribute("data-side")) {
            if (sel) sel.classList.remove("sel");
            sel = b; b.classList.add("sel"); return;
          }
          var a = sel; sel = null; a.classList.remove("sel");
          if (a.getAttribute("data-k") === b.getAttribute("data-k")) {
            a.classList.add("paired"); b.classList.add("paired"); a.disabled = b.disabled = true; paired++;
            if (paired === q.pairs.length) {
              var p = G.matchScore(q.pairs.length, mistakes); award(p);
              if (mistakes) S.wrong.push({ q: q.q, a: "Nối sai " + mistakes + " lần" });
              U.$("#q-after", el).innerHTML = '<div class="explain notice ' + (mistakes ? "warn" : "ok") + '">' + (mistakes ? "Hoàn thành với " + mistakes + " lần nối sai. +" + p + " điểm." : "🎉 Nối đúng tất cả ngay lần đầu! +" + p + " điểm.") + "</div>" + nextBtn();
              bindNext();
            }
          } else {
            mistakes++;
            [a, b].forEach(function (x) { x.classList.add("bad"); setTimeout(function () { x.classList.remove("bad"); }, 450); });
          }
        });
      });
    }
  }

  function result() {
    var el = S.el, pct = S.max ? Math.round(S.score / S.max * 100) : 0;
    var msg = pct >= 90 ? "Xuất sắc! Bạn là “nghệ nhân nhí” Soọng Cô 🏅" : pct >= 70 ? "Rất tốt! Bạn hiểu khá sâu về Soọng Cô 👏" : pct >= 50 ? "Khá! Hãy nghe thêm vài làn điệu nhé 🎶" : "Cố gắng thêm nhé — ghé Kho làn điệu và Từ điển để ôn lại 📖";
    var html = '<div class="card" style="text-align:center"><div class="eyebrow">Kết quả</div>';
    if (S.teams) {
      var rank = S.teams.slice().sort(function (a, b) { return b.score - a.score; });
      var tie = rank.length > 1 && rank[0].score === rank[1].score;
      html += "<h1>" + (tie ? "🤝 Hòa điểm!" : "🏆 " + U.esc(rank[0].name) + " chiến thắng!") + "</h1>" +
        '<ol style="text-align:left;max-width:360px;margin:10px auto">' + rank.map(function (t) { return "<li><b>" + U.esc(t.name) + "</b>: " + t.score + " điểm</li>"; }).join("") + "</ol>";
    } else {
      var best = U.store.get("best", {});
      var isBest = best[S.mode] == null || pct > best[S.mode];
      if (isBest) { best[S.mode] = pct; U.store.set("best", best); }
      html += '<div class="score-big">' + S.score + "<small style=\"font-size:1.2rem\">/" + S.max + "</small></div><p><b>" + pct + "%</b>" + (isBest ? " · 🎉 Kỷ lục mới!" : "") + "</p><p>" + msg + "</p>";
    }
    html += '<div class="row" style="justify-content:center"><button type="button" class="btn primary" id="q-again">↺ Chơi lại</button><button type="button" class="btn" id="q-menu">Chọn chế độ khác</button></div></div>';
    if (S.wrong.length) {
      html += '<div class="card section"><h2>Ôn lại</h2><ul class="review">' + S.wrong.map(function (w) { return "<li>" + U.esc(w.q) + "<br><span class=\"small\">→ " + U.esc(w.a) + "</span></li>"; }).join("") + "</ul></div>";
    }
    el.innerHTML = html;
    var mode = S.mode, teams = S.teams && S.teams.map(function (t) { return t.name; });
    U.$("#q-again", el).addEventListener("click", function () { start(el, mode, teams); });
    U.$("#q-menu", el).addEventListener("click", function () { menu(el); });
  }

  SD.pages.quiz = {
    title: "Trò chơi",
    render: function (el) { S = null; menu(el); },
    leave: function () { S = null; }
  };
})();
