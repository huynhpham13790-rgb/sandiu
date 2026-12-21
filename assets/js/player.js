/* REQ-03 — Trình phát lời song song 3 cột: Chữ gốc Sán Dìu – Phiên âm – Dịch nghĩa.
 * Hai chế độ:
 *  - "media": có file audio/video (song.media) → đồng bộ theo currentTime; câu thiếu mốc t thì chia đều theo thời lượng.
 *  - "nhip":  chưa có bản ghi → đồng hồ nội bộ chạy lời theo nhịp (SD.config.secondsPerLine).
 * Hàm tính thời gian (SD.playerTiming) là hàm thuần — được kiểm thử ở tests/unit.mjs */
(function () {
  "use strict";
  var SD = window.SD, U = SD.util;

  var T = SD.playerTiming = {
    syllables: function (s) { return String(s || "").split(/[\s,.;:!?–-]+/).filter(Boolean).length; },
    /* Trả về mảng {start, end}. lines[i].t (nếu đủ cho mọi câu) được ưu tiên. */
    compute: function (lines, secondsPerLine, mediaDuration) {
      var n = lines.length, out = [], i;
      if (!n) return out;
      var allT = lines.every(function (l) { return typeof l.t === "number" && l.t >= 0; });
      if (allT) {
        for (i = 0; i < n; i++) {
          var end = i + 1 < n ? lines[i + 1].t : (mediaDuration || lines[i].t + (secondsPerLine || 5));
          out.push({ start: lines[i].t, end: Math.max(end, lines[i].t + 0.2) });
        }
        return out;
      }
      var spl = secondsPerLine || 5;
      var w = lines.map(function (l) { return Math.max(0.5, T.syllables(l.pa || l.vn) / 7); });
      var total = w.reduce(function (a, b) { return a + b; }, 0);
      var scale = mediaDuration ? mediaDuration / total : spl;
      var t = 0;
      for (i = 0; i < n; i++) { var d = w[i] * scale; out.push({ start: t, end: t + d }); t += d; }
      return out;
    },
    activeIndex: function (times, t) {
      var idx = -1;
      for (var i = 0; i < times.length; i++) { if (t >= times[i].start - 0.001) idx = i; else break; }
      return idx;
    },
    fmt: function (s) { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2); }
  };

  SD.LyricPlayer = function (root, song) {
    var self = this;
    var lines = U.songLines(song);
    var spl = (SD.config && SD.config.secondsPerLine) || 5;
    var media = null, mode = "nhip", times = T.compute(lines, spl), duration = times.length ? times[times.length - 1].end : 0;
    var clock = { playing: false, base: 0, startedAt: 0, rate: 1 };
    var raf = 0, lastIdx = -2;
    var layers = U.store.get("layers", { sd: true, pa: true, vn: true });

    var html = [];
    html.push('<div class="player" data-mode="nhip">');
    if (song.media && song.media.type === "video") html.push('<div class="player-media"><video playsinline preload="metadata"></video></div>');
    html.push('<div class="player-bar"><div class="player-status"><span class="p-mode"></span><span class="p-time">0:00 / 0:00</span></div>');
    html.push('<div class="progress" role="slider" tabindex="0" aria-label="Tiến trình bài hát" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span></span></div>');
    html.push('<div class="controls">' +
      '<button type="button" class="b-prev" aria-label="Câu trước">⏮</button>' +
      '<button type="button" class="play b-play" aria-label="Phát">▶</button>' +
      '<button type="button" class="b-next" aria-label="Câu sau">⏭</button>' +
      '<button type="button" class="b-restart" aria-label="Phát lại từ đầu">↺</button>' +
      '<select class="b-rate" aria-label="Tốc độ"><option value="0.75">0.75×</option><option value="1" selected>1×</option><option value="1.25">1.25×</option></select>' +
      "</div></div>");
    html.push('<div class="layer-toggles" role="group" aria-label="Chọn cột hiển thị">' +
      '<button type="button" class="chip" data-layer="sd" aria-pressed="true" title="Tiếng Sán Dìu (chữ gốc)">Chữ gốc</button>' +
      '<button type="button" class="chip" data-layer="pa" aria-pressed="true" title="Phiên âm tiếng Việt">Phiên âm</button>' +
      '<button type="button" class="chip" data-layer="vn" aria-pressed="true">Dịch nghĩa</button>' +
      (U.canSpeak() ? '<button type="button" class="chip b-speak" title="Giọng máy đọc câu phiên âm theo chữ quốc ngữ — chỉ tham khảo, không thay cho nghệ nhân">🔊 Đọc câu</button>' : "") +
      "</div>");
    html.push('<div class="lyrics"><div class="lyrics-head"><span class="h-sd">Tiếng Sán Dìu (chữ gốc)</span><span class="h-pa">Phiên âm tiếng Việt</span><span class="h-vn">Dịch nghĩa</span></div>');
    lines.forEach(function (l, i) {
      if (l.first && l.partLabel) html.push('<div class="part-label">' + U.esc(l.partLabel) + "</div>");
      html.push('<button type="button" class="line" data-i="' + i + '">' +
        '<span class="c sd' + (l.sd ? "" : " missing") + '">' + (l.sd ? U.esc(l.sd) : "Chữ gốc đang chờ nghệ nhân số hóa") + "</span>" +
        '<span class="c pa">' + U.esc(l.pa) + "</span>" +
        '<span class="c vn">' + U.esc(l.vn) + "</span></button>");
    });
    html.push("</div></div>");
    root.innerHTML = html.join("");

    var el = {
      player: U.$(".player", root), mode: U.$(".p-mode", root), time: U.$(".p-time", root), prog: U.$(".progress", root),
      bar: U.$(".progress span", root), play: U.$(".b-play", root), lyrics: U.$(".lyrics", root), lines: U.$$(".line", root),
      rate: U.$(".b-rate", root)
    };
    applyLayers();

    function setModeLabel() {
      el.player.setAttribute("data-mode", mode);
      el.mode.textContent = mode === "media" ? "🎧 Bản ghi" + (song.media && song.media.credit ? " · " + song.media.credit : "") : "⏱ Chạy lời theo nhịp (chưa có bản ghi)";
    }
    function now() {
      if (mode === "media") return media.currentTime || 0;
      if (!clock.playing) return clock.base;
      return clock.base + (performance.now() - clock.startedAt) / 1000 * clock.rate;
    }
    function isPlaying() { return mode === "media" ? !media.paused && !media.ended : clock.playing; }
    function seek(t) {
      t = Math.max(0, Math.min(t, duration || 0));
      if (mode === "media") { try { media.currentTime = t; } catch (e) { /* chưa sẵn sàng */ } }
      else { clock.base = t; clock.startedAt = performance.now(); }
      tick(true);
    }
    function play() {
      if (mode === "media") { var p = media.play(); if (p && p.catch) p.catch(function () { fallback("Không phát được bản ghi — chuyển sang chạy lời theo nhịp."); play(); }); }
      else { if (now() >= duration - 0.05) clock.base = 0; clock.playing = true; clock.startedAt = performance.now(); }
      loop();
      updatePlayBtn();
    }
    function pause() {
      if (mode === "media") media.pause(); else { clock.base = now(); clock.playing = false; }
      updatePlayBtn();
    }
    function updatePlayBtn() {
      var p = isPlaying();
      el.play.textContent = p ? "⏸" : "▶";
      el.play.setAttribute("aria-label", p ? "Tạm dừng" : "Phát");
    }
    function loop() { cancelAnimationFrame(raf); raf = requestAnimationFrame(function step() { tick(false); if (isPlaying()) raf = requestAnimationFrame(step); else updatePlayBtn(); }); }
    function tick(force) {
      var t = now();
      if (mode === "nhip" && clock.playing && t >= duration) { clock.base = duration; clock.playing = false; t = duration; updatePlayBtn(); }
      var idx = T.activeIndex(times, t);
      el.time.textContent = T.fmt(t) + " / " + T.fmt(duration);
      var pct = duration ? Math.min(100, t / duration * 100) : 0;
      el.bar.style.width = pct + "%";
      el.prog.setAttribute("aria-valuenow", String(Math.round(pct)));
      if (idx !== lastIdx || force) {
        lastIdx = idx;
        el.lines.forEach(function (b, i) { b.classList.toggle("active", i === idx); b.classList.toggle("done", i < idx); b.setAttribute("aria-current", i === idx ? "true" : "false"); });
        var cur = el.lines[idx];
        if (cur && isPlaying()) {
          var top = cur.offsetTop - el.lyrics.offsetTop - el.lyrics.clientHeight / 3;
          el.lyrics.scrollTop = Math.max(0, top);
        }
        self.activeIndex = idx;
      }
    }
    function goLine(i) {
      i = Math.max(0, Math.min(lines.length - 1, i));
      seek(times[i].start + 0.01);
    }
    function applyLayers() {
      ["sd", "pa", "vn"].forEach(function (k) {
        el.lyrics.classList.toggle("hide-" + k, !layers[k]);
        var b = U.$('[data-layer="' + k + '"]', root); if (b) b.setAttribute("aria-pressed", layers[k] ? "true" : "false");
      });
    }
    function fallback(msg) {
      if (media) { try { media.pause(); } catch (e) { /* */ } }
      mode = "nhip"; times = T.compute(lines, spl); duration = times.length ? times[times.length - 1].end : 0;
      setModeLabel(); tick(true); if (msg) U.toast(msg);
    }

    /* Khởi tạo media nếu có */
    if (song.media && song.media.src) {
      media = song.media.type === "video" ? U.$("video", root) : new Audio();
      media.preload = "metadata";
      media.src = song.media.src;
      mode = "media";
      media.addEventListener("loadedmetadata", function () { times = T.compute(lines, spl, media.duration); duration = media.duration || duration; tick(true); });
      media.addEventListener("error", function () { if (mode === "media") fallback("Chưa tìm thấy file bản ghi — đang chạy lời theo nhịp."); });
      media.addEventListener("play", function () { loop(); updatePlayBtn(); });
      media.addEventListener("pause", updatePlayBtn);
      media.addEventListener("ended", function () { updatePlayBtn(); tick(true); });
      media.addEventListener("seeked", function () { tick(true); });
    }
    setModeLabel();

    /* Sự kiện */
    el.play.addEventListener("click", function () { isPlaying() ? pause() : play(); });
    U.$(".b-prev", root).addEventListener("click", function () { goLine((self.activeIndex > 0 ? self.activeIndex : 0) - 1); });
    U.$(".b-next", root).addEventListener("click", function () { goLine((self.activeIndex == null ? -1 : self.activeIndex) + 1); });
    U.$(".b-restart", root).addEventListener("click", function () { seek(0); play(); });
    el.rate.addEventListener("change", function () {
      var r = parseFloat(el.rate.value) || 1;
      if (mode === "media") media.playbackRate = r; else { clock.base = now(); clock.startedAt = performance.now(); clock.rate = r; }
    });
    el.prog.addEventListener("click", function (e) {
      var rect = el.prog.getBoundingClientRect();
      seek((e.clientX - rect.left) / rect.width * duration);
    });
    el.prog.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { seek(now() + 2); e.preventDefault(); }
      if (e.key === "ArrowLeft") { seek(now() - 2); e.preventDefault(); }
    });
    el.lines.forEach(function (b) {
      b.addEventListener("click", function () { goLine(parseInt(b.getAttribute("data-i"), 10)); if (!isPlaying()) play(); });
    });
    U.$$("[data-layer]", root).forEach(function (b) {
      b.addEventListener("click", function () {
        var k = b.getAttribute("data-layer");
        var on = ["sd", "pa", "vn"].filter(function (x) { return layers[x]; });
        if (layers[k] && on.length === 1) { U.toast("Cần giữ ít nhất một cột."); return; }
        layers[k] = !layers[k]; U.store.set("layers", layers); applyLayers();
      });
    });
    var sp = U.$(".b-speak", root);
    if (sp) sp.addEventListener("click", function () {
      var i = self.activeIndex >= 0 ? self.activeIndex : 0;
      if (isPlaying()) pause();
      U.speak(lines[i].pa);
    });

    tick(true);

    /* API công khai */
    self.play = play; self.pause = pause; self.seek = seek; self.goLine = goLine;
    self.isPlaying = isPlaying; self.getMode = function () { return mode; };
    self.media = media; /* để kiểm thử tự động (tests/e2e.html) điều khiển bản ghi */
    self.getTimes = function () { return times; };
    self.destroy = function () {
      cancelAnimationFrame(raf);
      if (media) { try { media.pause(); media.removeAttribute("src"); media.load(); } catch (e) { /* */ } }
      if (U.canSpeak()) window.speechSynthesis.cancel();
    };
  };
})();
