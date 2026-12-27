/* REQ-03 — Trình phát lời song song 3 cột: Chữ gốc Sán Dìu – Phiên âm – Dịch nghĩa (trang /bai-hat/<id>/).
 * Bảng lời và thanh phát được dựng sẵn trong HTML (scripts/pages/library.mjs); tệp này gắn điều khiển.
 * Hai chế độ:
 *  - "media": có file audio/video (song.media) → đồng bộ theo currentTime; câu thiếu mốc t thì chia đều theo thời lượng.
 *  - "nhip":  chưa có bản ghi → đồng hồ nội bộ chạy lời theo nhịp (SD.config.secondsPerLine).
 * Hàm tính thời gian (SD.playerTiming) là hàm thuần — được kiểm thử ở tests/unit.mjs */
(function () {
  "use strict";
  var SD = window.SD, U = SD.util;

  var T = SD.playerTiming = {
    syllables: function (s) { return String(s || "").split(/[\s,.;:!?–-]+/).filter(Boolean).length; },
    /* Trả về mảng {start, end}. lines[i].t (nếu đủ cho mọi câu) được ưu tiên.
     * Có bản ghi mà chỉ mấy câu đầu có t: bản ghi mới có phần đầu, các câu sau nhận start = Infinity (ADR-012). */
    compute: function (lines, secondsPerLine, mediaDuration) {
      var n = lines.length, out = [], i;
      if (!n) return out;
      var k = 0;
      while (k < n && typeof lines[k].t === "number" && lines[k].t >= 0) k++;
      if (k && k < n && mediaDuration) {
        out = T.compute(lines.slice(0, k), secondsPerLine, mediaDuration);
        while (out.length < n) out.push({ start: Infinity, end: Infinity });
        return out;
      }
      if (k === n) {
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

  if (typeof document === "undefined") return;
  function I(n) { return (SD.icons || {})[n] || ""; }
  /* Gắn trình phát vào bảng lời và thanh phát đang có trên trang. Trang bài do quản trị viên đăng, sửa gọi lại hàm này (REQ-20) */
  SD.startPlayer = function (D) {
  var table = document.getElementById("lyrics"), bar = document.getElementById("pbar"); if (!table || !bar) return;

  var rows = U.$$("tr.lrow", table), segs = U.$$(".seg i", bar);
  var el = { play: U.$(".b-play", bar), prev: U.$(".b-prev", bar), next: U.$(".b-next", bar), rate: U.$(".rate", bar),
    prog: U.$(".prog", bar), fill: U.$(".fill", bar), knob: U.$(".knob", bar), cur: U.$(".t-cur", bar), dur: U.$(".t-dur", bar), mode: U.$(".mode-txt", bar) };
  var media = null, mode = "nhip", times = T.compute(D.lines, D.spl || 5), duration = times.length ? times[times.length - 1].end : 0;
  var clock = { playing: false, base: 0, startedAt: 0, rate: 1 }, wait = false, raf = 0, lastIdx = -2, loopIdx = -1;

  /* Có bản ghi (audio/video trong media/) → đồng bộ theo bản ghi; lỗi tải → quay về chạy nhịp */
  if (D.media && (D.media.src || D.media.load)) {
    media = document.createElement(D.media.type === "video" ? "video" : "audio");
    media.preload = "metadata"; media.setAttribute("playsinline", ""); if (D.media.src) media.src = D.media.src;
    if (D.media.type === "video") { media.className = "song-video"; media.controls = false; table.parentNode.parentNode.insertBefore(media, table.parentNode); }
    mode = "media";
    if (SD.pay) SD.pay.guard(media, "hat-" + D.id, D.title);
    media.addEventListener("loadedmetadata", function () { times = T.compute(D.lines, D.spl, media.duration); duration = media.duration; render(true); });
    media.addEventListener("error", function () { media = null; mode = "nhip"; times = T.compute(D.lines, D.spl || 5); duration = times[times.length - 1].end; setModeLabel(); render(true); U.toast("Không tải được bản ghi — chuyển sang chạy lời theo nhịp."); });
    /* Bản ghi lưu ở Firebase: phải tải về rồi mới phát được */
    if (!D.media.src) D.media.load().then(function (u) { if (!media) return; media.src = u; if (wait) { wait = false; play(); } }, function () { if (media) media.dispatchEvent(new Event("error")); });
    media.addEventListener("ended", function () { render(true); });
    media.addEventListener("play", function () { render(true); }); media.addEventListener("pause", function () { render(true); });
  }
  function setModeLabel() { el.mode.textContent = mode === "media" ? "Bản ghi: " + (D.media.credit || "nghệ nhân") : "Chạy lời theo nhịp (chưa có bản ghi khớp lời)"; }
  setModeLabel();

  /* REQ-19: bài chưa mở khóa thì chỉ học được mấy câu đầu */
  function locked(i) { return i >= 0 && !!rows[i] && rows[i].classList.contains("locked"); }
  /* ADR-012: câu chưa có giọng hát trong bản ghi */
  function silent(i) { return !!times[i] && times[i].start === Infinity; }
  function ask() { pause(); SD.pay.prompt("hat-" + D.id, D.title); }
  function now() {
    if (mode === "media" && media) return media.currentTime || 0;
    return clock.playing ? clock.base + (performance.now() - clock.startedAt) / 1000 * clock.rate : clock.base;
  }
  function isPlaying() { return mode === "media" && media ? !media.paused && !media.ended : clock.playing; }
  function play() {
    if (media && !media.src) { wait = true; U.toast("Đang tải bản ghi, xong sẽ tự phát…"); return; }
    if (now() >= duration - 0.05) seek(0);
    if (mode === "media" && media) { var p = media.play(); if (p && p.catch) p.catch(function () {}); }
    else { clock.startedAt = performance.now(); clock.playing = true; }
    loop();
  }
  function pause() {
    wait = false;
    if (mode === "media" && media) media.pause();
    else if (clock.playing) { clock.base = now(); clock.playing = false; }
    render(true);
  }
  function seek(t) {
    if (mode === "nhip" && locked(T.activeIndex(times, t))) return ask();
    t = Math.max(0, Math.min(duration, t));
    if (mode === "media" && media) { try { media.currentTime = t; } catch (e) { /* chưa sẵn sàng */ } }
    else { clock.base = t; clock.startedAt = performance.now(); }
    render(true);
  }
  function goLine(i) { i = Math.max(0, Math.min(times.length - 1, i)); if (locked(i)) { ask(); return false; }
    if (silent(i)) { U.toast("Câu này chưa có trong bản ghi."); return false; }
    seek(times[i].start + 0.001); return true;
  }
  function setRate(r) {
    clock.base = now(); clock.startedAt = performance.now(); clock.rate = r;
    if (media) media.playbackRate = r;
    el.rate.value = String(r);
    U.$$('[data-act="slow"]').forEach(function (b) { b.setAttribute("aria-pressed", String(r < 1)); });
  }
  function loop() {
    cancelAnimationFrame(raf);
    var t = now(), li = T.activeIndex(times, t);
    if (mode === "nhip" && locked(li)) { seek(times[li].start - 0.01); return ask(); }
    if (loopIdx >= 0 && times[loopIdx] && t >= times[loopIdx].end - 0.02) { seek(times[loopIdx].start + 0.001); t = now(); }
    if (mode === "nhip" && clock.playing && t >= duration) { clock.base = duration; clock.playing = false; }
    render(false);
    if (isPlaying()) raf = requestAnimationFrame(loop);
  }
  function inView(row) {
    var r = row.getBoundingClientRect(), top = 90, bottom = window.innerHeight - bar.offsetHeight - (window.innerWidth <= 1300 ? 70 : 10);
    if (r.top < top || r.bottom > bottom) window.scrollBy({ top: r.top - (top + bottom) / 2 + r.height / 2, behavior: "smooth" });
  }
  function render(force) {
    var t = now(), idx = T.activeIndex(times, t), playing = isPlaying();
    var pct = duration ? Math.min(100, t / duration * 100) : 0;
    el.fill.style.width = pct + "%"; el.knob.style.left = pct + "%";
    el.prog.setAttribute("aria-valuenow", String(Math.round(pct)));
    el.cur.textContent = T.fmt(t); el.dur.textContent = T.fmt(duration);
    segs.forEach(function (s, i) {
      var b = s.firstChild, w = i < idx ? 100 : i > idx ? 0 : Math.min(100, Math.max(0, (t - times[i].start) / (times[i].end - times[i].start) * 100));
      b.style.width = w + "%";
    });
    if (force || el.play._p !== playing) {
      el.play._p = playing;
      el.play.innerHTML = I(playing ? "pause" : "play");
      el.play.setAttribute("aria-label", playing ? "Tạm dừng" : "Phát");
    }
    if (idx !== lastIdx) {
      rows.forEach(function (r, i) { r.classList.toggle("active", i === idx); if (i === idx) r.setAttribute("aria-current", "true"); else r.removeAttribute("aria-current"); });
      if (idx >= 0 && playing && rows[idx]) inView(rows[idx]);
      lastIdx = idx; self.activeIndex = idx;
    }
  }

  /* Điều khiển */
  el.play.addEventListener("click", function () { if (isPlaying()) pause(); else play(); });
  el.prev.addEventListener("click", function () { var i = T.activeIndex(times, now()); goLine(i - 1); });
  el.next.addEventListener("click", function () { var i = T.activeIndex(times, now()); goLine(i + 1); });
  el.rate.addEventListener("change", function () { setRate(parseFloat(el.rate.value)); });
  function progTo(e) { var r = el.prog.getBoundingClientRect(); seek((e.clientX - r.left) / r.width * duration); }
  el.prog.addEventListener("pointerdown", function (e) {
    progTo(e); el.prog.setPointerCapture(e.pointerId);
    var mv = function (ev) { progTo(ev); }, up = function () { el.prog.removeEventListener("pointermove", mv); el.prog.removeEventListener("pointerup", up); };
    el.prog.addEventListener("pointermove", mv); el.prog.addEventListener("pointerup", up);
  });
  el.prog.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { seek(now() + 2); e.preventDefault(); } else if (e.key === "ArrowLeft") { seek(now() - 2); e.preventDefault(); }
  });
  table.addEventListener("click", function (e) {
    if (e.target.closest("tr.locked")) return ask();
    var say = e.target.closest("[data-say]");
    if (say) { e.stopPropagation(); U.speak(D.lines[+say.getAttribute("data-say")].pa, 0.8); return; }
    var row = e.target.closest("tr.lrow"); if (!row) return;
    if (goLine(+row.getAttribute("data-i")) && !isPlaying()) play();
  });
  table.addEventListener("keydown", function (e) {
    var row = e.target.closest("tr.lrow"); if (!row || (e.key !== "Enter" && e.key !== " ")) return;
    e.preventDefault(); if (row.classList.contains("locked")) return ask(); if (goLine(+row.getAttribute("data-i")) && !isPlaying()) play();
  });
  U.$$("[data-act]").forEach(function (b) {
    b.addEventListener("click", function () {
      var a = b.getAttribute("data-act"), i = Math.max(0, T.activeIndex(times, now()));
      if (a === "replay") { goLine(i); play(); }
      else if (a === "loop") { loopIdx = loopIdx >= 0 ? -1 : i; b.setAttribute("aria-pressed", String(loopIdx >= 0)); U.toast(loopIdx >= 0 ? "Đang lặp lại câu " + (i + 1) : "Đã tắt lặp câu"); }
      else if (a === "slow") setRate(clock.rate < 1 ? 1 : 0.75);
    });
  });
  /* Bật/tắt cột — luôn giữ ít nhất 1 cột */
  var layers = U.store.get("layers", { sd: true, pa: true, vn: true });
  function applyLayers() {
    ["sd", "pa", "vn"].forEach(function (k) {
      table.classList.toggle("hide-" + k, !layers[k]);
      var b = U.$('[data-layer="' + k + '"]'); if (b) b.setAttribute("aria-pressed", String(!!layers[k]));
    });
  }
  U.$$("[data-layer]").forEach(function (b) {
    b.addEventListener("click", function () {
      var k = b.getAttribute("data-layer"), next = Object.assign({}, layers); next[k] = !next[k];
      if (!next.sd && !next.pa && !next.vn) { U.toast("Cần giữ ít nhất một cột."); return; }
      layers = next; U.store.set("layers", layers); applyLayers();
    });
  });
  applyLayers();
  var self = SD.currentPlayer = {
    play: play, pause: pause, seek: seek, goLine: goLine, isPlaying: isPlaying, activeIndex: -1, media: media,
    getMode: function () { return mode; }, getTimes: function () { return times; }, setRate: setRate,
    destroy: function () { pause(); cancelAnimationFrame(raf); if (media) { media.removeAttribute("src"); media = null; } }
  };
  render(true);
  };

  document.addEventListener("keydown", function (e) {
    var p = SD.currentPlayer; if (!p || e.key !== " " || e.target.closest("input,textarea,select,button,a,[role=slider],tr.lrow,video")) return;
    e.preventDefault(); if (p.isPlaying()) p.pause(); else p.play();
  });
  var dataEl = document.getElementById("song-data");
  if (dataEl) SD.startPlayer(JSON.parse(dataEl.textContent));
})();
