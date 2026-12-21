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
          explain: "Trích bài “" + x.song.title + "” (" + x.song.region + ").", source: x.song.source, link: "bai-hat/" + x.song.id + "/" };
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

  /* ---------- Giao diện (REQ-05, REQ-15) — gắn vào #quiz-app trên trang /hoc-doi-dap/ ---------- */
  function I(n) { return (SD.icons || {})[n] || ""; }
  var ROOT = (typeof document !== "undefined" && document.body && document.body.getAttribute("data-root")) || "";
  var MODES = [
    { id: "doan-nghia", ico: "music", name: "Đoán nghĩa câu hát", desc: "Đọc câu phiên âm Sán Dìu, chọn nghĩa đúng (8 câu)" },
    { id: "noi-doi-dap", ico: "puzzle", name: "Nối câu đối đáp", desc: "Nối lời xướng – lời đáp, chặng hát, từ vựng (3 vòng)" },
    { id: "van-hoa", ico: "award", name: "Tìm hiểu văn hóa Sán Dìu", desc: "Di sản, trang phục, lề lối hát, nghệ nhân (10 câu)" },
    { id: "tong-hop", ico: "trophy", name: "Thử thách tổng hợp", desc: "Trộn cả 3 dạng (10 câu)" }
  ];

  var S = null; // trạng thái ván chơi

  function menu(el) {
    var best = U.store.get("best", {});
    var teamsSaved = U.store.get("teams", ["Đội Chè Xanh", "Đội Yếm Đỏ"]);
    el.innerHTML =
      '<div class="mode-grid">' + MODES.map(function (m) {
        return '<button type="button" class="mode-card" data-mode="' + m.id + '"><span class="ico">' + I(m.ico) + "</span><strong>" + m.name + "</strong><span>" + m.desc +
          (best[m.id] != null ? ' · <b style="color:var(--red)">Kỷ lục: ' + best[m.id] + "%</b>" : "") + "</span></button>";
      }).join("") + "</div>" +
      '<div class="card team-setup"><label style="display:flex;gap:14px;align-items:center;justify-content:space-between;cursor:pointer"><span><strong style="font-family:var(--serif);font-size:20px;color:var(--navy)">' + I("users") + ' Thi đấu theo đội</strong><br><span class="small muted">Các đội lần lượt trả lời; bảng điểm hiện trên màn hình (chiếu lên máy chiếu).</span></span>' +
      '<input type="checkbox" id="team-on" style="width:26px;height:26px;accent-color:var(--red)"></label>' +
      '<div id="team-box" hidden style="margin-top:14px;display:grid;gap:10px;grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">' +
        [0, 1, 2, 3].map(function (i) {
          return '<input type="text" class="team-name" maxlength="24" placeholder="Tên đội ' + (i + 1) + (i > 1 ? " (để trống nếu không dùng)" : "") + '" value="' + U.esc(teamsSaved[i] || "") + '" aria-label="Tên đội ' + (i + 1) + '">';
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
    el.scrollIntoView({ block: "start", behavior: "smooth" });
  }

  function header() {
    var q = S.qs[S.i];
    var h = '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><span class="badge info">' + U.esc(q.kind) + "</span><span>Câu <b>" + (S.i + 1) + "</b>/" + S.qs.length +
      (S.teams ? "" : " · <b>" + S.score + "</b> điểm") + "</span></div>" +
      '<div class="q-progress"><span style="width:' + (S.i / S.qs.length * 100) + '%"></span></div>';
    if (S.teams) {
      var turn = S.i % S.teams.length;
      h += '<div class="scoreboard">' + S.teams.map(function (t, k) {
        return '<span class="team' + (k === turn ? " turn" : "") + '">' + U.esc(t.name) + ": <b>" + t.score + "</b></span>";
      }).join("") + "</div>";
    }
    return h;
  }
  function award(p) {
    S.score += p;
    if (S.teams) S.teams[S.i % S.teams.length].score += p;
  }
  function nextBtn() {
    return '<div style="display:flex;justify-content:flex-end;margin-top:16px"><button type="button" class="btn btn-red" id="q-next">' + (S.i + 1 < S.qs.length ? "Câu tiếp " + I("arrow-right") : "Xem kết quả " + I("trophy")) + "</button></div>";
  }
  function bindNext() {
    var b = U.$("#q-next", S.el); b.focus();
    b.addEventListener("click", function () { S.i++; if (S.i < S.qs.length) show(); else result(); });
  }
  function src(ids) {
    ids = [].concat(ids || []).filter(Boolean); if (!ids.length) return "";
    return '<p class="src-line">' + I("library") + "<span>Nguồn: " + ids.map(function (id) {
      var s = U.source(id); return s ? '<a href="' + U.esc(s.url) + '" target="_blank" rel="noopener">' + U.esc(s.publisher) + "</a>" : U.esc(id);
    }).join("; ") + "</span></p>";
  }

  function show() {
    var q = S.qs[S.i], el = S.el;
    if (q.type === "mcq") {
      el.innerHTML = '<div class="card quiz-box">' + header() + '<div class="question">' + U.esc(q.q) + "</div>" +
        (q.lyric ? '<div class="q-lyric"><div class="small" style="color:#b9bfd6">Phiên âm tiếng Sán Dìu</div><div class="pa">“' + U.esc(q.lyric) + "”</div></div>" : "") +
        '<div class="opts">' + q.options.map(function (o, i) {
          return '<button type="button" class="opt" data-i="' + i + '"><b>' + "ABCD"[i] + ".</b> " + U.esc(o) + "</button>";
        }).join("") + '</div><div id="q-after"></div></div>';
      U.$$(".opt", el).forEach(function (b) {
        b.addEventListener("click", function () {
          var pick = parseInt(b.getAttribute("data-i"), 10), ok = pick === q.answer;
          U.$$(".opt", el).forEach(function (x, i) { x.disabled = true; if (i === q.answer) x.classList.add("correct"); });
          if (!ok) { b.classList.add("wrong"); S.wrong.push({ q: q.q + (q.lyric ? " “" + q.lyric + "”" : ""), a: q.options[q.answer] }); }
          else award(PTS);
          U.$("#q-after", el).innerHTML = '<div class="explain notice ' + (ok ? "" : "warn") + '">' + I(ok ? "circle-check" : "circle-x") + "<div><p>" + (ok ? "<b>Chính xác!</b> +" + PTS + " điểm. " : "<b>Chưa đúng.</b> Đáp án: <b>" + U.esc(q.options[q.answer]) + "</b>. ") +
            U.esc(q.explain || "") + (q.link ? ' <a href="' + ROOT + q.link + '" target="_blank" rel="noopener">Xem bài hát</a>' : "") + "</p>" + src(q.source) + "</div></div>" + nextBtn();
          bindNext();
        });
      });
    } else {
      var paired = 0, mistakes = 0, sel = null;
      el.innerHTML = '<div class="card quiz-box">' + header() + '<div class="question">' + U.esc(q.q) + '</div><p class="small muted">Chạm một ô bên trái rồi chạm ô tương ứng bên phải.</p>' +
        '<div class="match"><div class="col">' + q.pairs.map(function (p, i) {
          return '<button type="button" class="mitem" data-side="l" data-k="' + i + '">' + U.esc(p.l) + (p.lSub ? '<br><small class="muted">' + U.esc(p.lSub) + "</small>" : "") + "</button>";
        }).join("") + '</div><div class="col">' + q.rightOrder.map(function (k) {
          var p = q.pairs[k];
          return '<button type="button" class="mitem" data-side="r" data-k="' + k + '">' + U.esc(p.r) + (p.rSub ? '<br><small class="muted">' + U.esc(p.rSub) + "</small>" : "") + "</button>";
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
              U.$("#q-after", el).innerHTML = '<div class="explain notice ' + (mistakes ? "warn" : "") + '">' + I(mistakes ? "info" : "circle-check") + "<div><p>" + (mistakes ? "Hoàn thành với " + mistakes + " lần nối sai. +" + p + " điểm." : "<b>Nối đúng tất cả ngay lần đầu!</b> +" + p + " điểm.") + "</p></div></div>" + nextBtn();
              bindNext();
            }
          } else {
            mistakes++;
            [a, b].forEach(function (x) { x.classList.add("shake"); setTimeout(function () { x.classList.remove("shake"); }, 450); });
          }
        });
      });
    }
  }

  function result() {
    var el = S.el, pct = S.max ? Math.round(S.score / S.max * 100) : 0;
    var msg = pct >= 90 ? "Xuất sắc! Bạn là “nghệ nhân nhí” Soọng Cô." : pct >= 70 ? "Rất tốt! Bạn hiểu khá sâu về Soọng Cô." : pct >= 50 ? "Khá! Hãy nghe thêm vài làn điệu nhé." : "Cố gắng thêm nhé — ghé Kho làn điệu và Từ điển để ôn lại.";
    var html = '<div class="card quiz-box" style="text-align:center"><span class="eyebrow">Kết quả</span>';
    if (S.teams) {
      var rank = S.teams.slice().sort(function (a, b) { return b.score - a.score; });
      var tie = rank.length > 1 && rank[0].score === rank[1].score;
      html += "<h2>" + (tie ? "Hòa điểm!" : I("trophy") + " " + U.esc(rank[0].name) + " chiến thắng!") + "</h2>" +
        '<ol style="text-align:left;max-width:360px;margin:10px auto">' + rank.map(function (t) { return "<li><b>" + U.esc(t.name) + "</b>: " + t.score + " điểm</li>"; }).join("") + "</ol>";
    } else {
      var best = U.store.get("best", {});
      var isBest = best[S.mode] == null || pct > best[S.mode];
      if (isBest) { best[S.mode] = pct; U.store.set("best", best); }
      html += '<div class="score-big">' + S.score + '<small style="font-size:.35em;color:var(--muted)">/' + S.max + "</small></div><p><b>" + pct + "%</b>" + (isBest ? " · Kỷ lục mới!" : "") + "</p><p>" + msg + "</p>";
    }
    html += '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><button type="button" class="btn btn-red" id="q-again">' + I("rotate-ccw") + ' Chơi lại</button><button type="button" class="btn btn-line" id="q-menu">Chọn chế độ khác</button></div></div>';
    if (S.wrong.length) {
      html += '<div class="card quiz-box" style="margin-top:18px"><h2 style="font-size:24px">Ôn lại câu chưa đúng</h2><ul class="review">' + S.wrong.map(function (w) { return "<li>" + U.esc(w.q) + '<br><span class="small">→ ' + U.esc(w.a) + "</span></li>"; }).join("") + "</ul></div>";
    }
    el.innerHTML = html;
    var mode = S.mode, teams = S.teams && S.teams.map(function (t) { return t.name; });
    U.$("#q-again", el).addEventListener("click", function () { start(el, mode, teams); });
    U.$("#q-menu", el).addEventListener("click", function () { S = null; menu(el); });
  }

  SD.quizUI = { menu: menu };
  if (typeof document !== "undefined") {
    var app = document.getElementById("quiz-app");
    if (app) menu(app);
  }
})();
