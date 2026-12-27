/* REQ-20, ADR-013 — Trang quản trị, mục Kho làn điệu: thêm bài hát, sửa bài đã đăng và 10 bài có sẵn, khớp lời với bản ghi. */
(function () {
  "use strict";
  var SD = window.SD, U = SD.util, C = SD.cloud, V = SD.songView, $ = U.$;
  var TYPES = { mp3: "audio/mpeg", m4a: "audio/mp4", mp4: "audio/mp4", aac: "audio/aac", wav: "audio/wav", ogg: "audio/ogg", opus: "audio/ogg" };
  /* ctx: { say, failed } của admin.js */
  SD.adminSongs = function (ctx) {
    var form = $("#ad-song"), msg = $("#ad-song-msg"), ul = $("#ad-slist"), lm = $("#ad-slist-msg"), au = $("#ad-au"), say = ctx.say;
    var rows = [], cur = null, times = [], armed = null, seq = 0, sound = { kind: "" }; /* kind: "" | "goc" (bản ghi có sẵn) | "cu" (đang lưu ở Firebase) | "moi" (vừa chọn) */
    $("#ad-s-theme").innerHTML = SD.themes.map(function (t) { return '<option value="' + t.id + '">' + U.esc(t.name) + "</option>"; }).join("");
    function val(id) { return $("#ad-s-" + id).value.trim(); }

    /* ---------- Bản ghi ---------- */
    function setSound(s, url) {
      if (sound.url && /^blob:/.test(sound.url)) URL.revokeObjectURL(sound.url);
      sound = s; sound.url = url || ""; if (url) au.src = url; else au.removeAttribute("src"); au.load();
      $("#ad-s-rec").hidden = !s.kind; $("#ad-s-recname").textContent = s.name || ""; lines();
    }
    $("#ad-s-file").addEventListener("change", async function (e) {
      var f = e.target.files[0], m = $("#ad-s-filemsg"), type; e.target.value = ""; if (!f) return;
      type = TYPES[(f.name.split(".").pop() || "").toLowerCase()];
      if (!type) return say(m, "Tệp này chưa dùng được. Hãy chọn tệp mp3 hoặc m4a.", true);
      if (f.size > C.AUDIO_MAX) return say(m, "Tệp nặng " + (f.size / 1048576).toFixed(1).replace(".", ",") + " MB, tối đa 6 MB. Hãy đăng lên YouTube rồi dán link, hoặc chọn tệp nhẹ hơn.", true);
      say(m, "Đang đọc tệp…");
      var my = ++seq, buf = new Uint8Array(await f.arrayBuffer()), url = URL.createObjectURL(new Blob([buf], { type: type })), probe = new Audio();
      var good = await new Promise(function (ok) { probe.onloadedmetadata = function () { ok(true); }; probe.onerror = function () { ok(false); }; probe.preload = "metadata"; probe.src = url; });
      if (my !== seq) return URL.revokeObjectURL(url);
      if (!good) { URL.revokeObjectURL(url); return say(m, "Trình duyệt không đọc được tệp này. Hãy đổi sang mp3 rồi thử lại.", true); }
      times = []; setSound({ kind: "moi", bytes: buf, type: type, name: f.name }, url); say(m, "");
    });
    $("#ad-s-recdel").addEventListener("click", function () { seq++; times = []; setSound({ kind: "" }); say($("#ad-s-filemsg"), ""); });

    /* ---------- Khớp lời: đang phát, bắt đầu hát câu nào thì bấm nút ---------- */
    function list() { return $("#ad-s-pa").value.split(/\r?\n/).map(function (x) { return x.trim(); }).filter(function (x) { return x && x[0] !== "#"; }); }
    function next() { var i = 0; while (typeof times[i] === "number") i++; return i; }
    function lines() {
      var L = list(), n; times.length = L.length; n = next();
      $("#ad-sync").hidden = !sound.kind || !L.length;
      $("#ad-lines").innerHTML = L.map(function (x, i) {
        return "<li" + (i === n ? ' class="cur"' : "") + "><span>" + U.esc(x) + '</span><input type="number" step="0.1" min="0" inputmode="decimal" data-t="' + i + '" aria-label="Giây bắt đầu câu ' + (i + 1) + '" value="' + (typeof times[i] === "number" ? times[i] : "") + '"></li>';
      }).join("");
      hint();
    }
    function hint() {
      var n = next(), all = list().length, b = $("#ad-mark"); b.disabled = n >= all; b.textContent = n < all ? "Đánh dấu câu " + (n + 1) : "Đã đánh dấu đủ " + all + " câu";
      $("#ad-mark-undo").disabled = $("#ad-mark-re").disabled = !times.some(function (t) { return typeof t === "number"; });
      say($("#ad-sync-msg"), !n ? "Chưa đánh dấu thì web chia đều thời gian theo số chữ." : n < all ? "Còn " + (all - n) + " câu chưa đánh dấu. Nếu lưu bây giờ, web hiểu là bản ghi chưa có các câu đó." : "");
    }
    $("#ad-s-pa").addEventListener("input", lines);
    $("#ad-mark").addEventListener("click", function () { var i = next(); times[i] = Math.round(au.currentTime * 100) / 100; lines(); var li = $("#ad-lines .cur") || $("#ad-lines").lastChild; if (li) li.scrollIntoView({ block: "nearest" }); });
    $("#ad-mark-undo").addEventListener("click", function () { var i = times.length - 1; while (i >= 0 && typeof times[i] !== "number") i--; if (i < 0) return; times[i] = undefined; lines(); if (sound.url) au.currentTime = Math.max(0, i ? times[i - 1] || 0 : 0); });
    $("#ad-mark-re").addEventListener("click", function () { times = []; lines(); au.currentTime = 0; });
    $("#ad-lines").addEventListener("change", function (e) { var i = e.target.getAttribute("data-t"); if (i === null) return; times[Number(i)] = e.target.value === "" ? undefined : Number(e.target.value); lines(); });

    /* ---------- Mở, đóng, lưu ---------- */
    function reset() {
      cur = null; seq++; times = []; form.reset(); setSound({ kind: "" }); say($("#ad-s-filemsg"), "");
      $("#ad-song h2").textContent = "Thêm bài hát"; $("#ad-ssend span").textContent = "Đăng bài hát"; $("#ad-scancel").hidden = true;
    }
    async function edit(r) { /* r: { song, doc | null, base | null } */
      var s = r.song, d = r.doc, t = V.texts(s); reset(); cur = r;
      $("#ad-song h2").textContent = "Sửa bài: " + s.title; $("#ad-ssend span").textContent = "Lưu thay đổi"; $("#ad-scancel").hidden = false;
      [["title", s.title], ["theme", s.theme], ["region", s.region], ["who", s.performer || ""], ["pa", t.pa], ["vn", t.vn], ["sd", t.sd], ["yt", s.youtube || ""],
        ["src", d ? s.sourceText : r.source], ["ctx", s.context || ""], ["note", s.note || ""]].forEach(function (x) { $("#ad-s-" + x[0]).value = x[1]; });
      $("#ad-s-recon").checked = t.recon; times = t.times; say(msg, ""); form.scrollIntoView({ block: "start" });
      if (d && d.soAm) {
        var my = ++seq; setSound({ kind: "cu", type: d.loaiAm, name: "Đang tải bản ghi…" });
        try { var b = await C.audio(d); if (my === seq) setSound({ kind: "cu", type: d.loaiAm, name: "Bản ghi đang dùng" }, URL.createObjectURL(b)); }
        catch (e) { if (my === seq) { $("#ad-s-recname").textContent = "Bản ghi đang dùng (chưa nghe thử được)"; } }
      } else if (r.base && r.base.media && (!d || d.loaiAm === "goc")) setSound({ kind: "goc", name: "Bản ghi có sẵn trên web" }, "../" + r.base.media.src);
      else lines();
    }
    $("#ad-scancel").addEventListener("click", function () { reset(); say(msg, ""); });
    form.addEventListener("submit", async function (e) {
      e.preventDefault(); var b = $("#ad-ssend"), link = val("yt"), yt = C.youtubeId(link), n = next(), has = !!sound.kind, err;
      var p = V.parse($("#ad-s-pa").value, $("#ad-s-vn").value, $("#ad-s-sd").value, has ? times : [], $("#ad-s-recon").checked);
      if (!val("title")) return say(msg, "Chưa nhập tên bài.", true);
      if (p.error) return say(msg, p.error, true);
      if (link && !yt) return say(msg, "Link YouTube chưa đúng. Mở video, bấm Chia sẻ rồi sao chép link.", true);
      if (!val("region")) return say(msg, "Chưa nhập địa phương.", true);
      if (!val("src")) return say(msg, "Chưa ghi nguồn lời: ai đọc, ai chép, hoặc lấy từ đâu.", true);
      err = has ? V.timesError(times, p.count, isFinite(au.duration) ? au.duration : 0) : ""; if (err) return say(msg, err, true);
      var s = { tieuDe: val("title"), chuDe: $("#ad-s-theme").value, diaPhuong: val("region"), nguoiHat: val("who"), hoanCanh: val("ctx"), ghiChu: val("note"), nguon: val("src"), youtube: yt,
        loi: V.pack(p.parts), phucDung: p.parts.some(function (x) { return x.lines.some(function (l) { return l.sdStatus; }); }) ? 1 : 0, loaiAm: sound.kind === "goc" ? "goc" : has ? sound.type : "" };
      if (cur && cur.base) { s.goc = 1; s.id = cur.base.id; }
      b.disabled = true; say(msg, sound.kind === "moi" ? "Đang tải bản ghi lên, chờ một lát…" : "Đang lưu…");
      try {
        await C.saveSong(cur ? cur.doc : null, s, sound.kind === "moi" ? sound.bytes : sound.kind === "cu" ? undefined : null);
        var was = !!cur; reset(); say(msg, was ? "Đã lưu thay đổi." : "Đã đăng. Bài đã hiện trong Kho làn điệu."); await load();
      } catch (x) { ctx.failed(x, msg); }
      b.disabled = false;
    });

    /* ---------- Danh sách: bài có sẵn (sửa được, không xóa được) rồi tới bài đã đăng ---------- */
    function srcText(s) { return [].concat(s.source || []).map(function (id) { var x = (SD.sources || {})[id]; return x ? x.publisher + (x.date ? " (" + x.date + ")" : "") + ", " + x.url : id; }).join("; "); }
    async function load() {
      try {
        var docs = await C.songs(), by = {}; docs.forEach(function (d) { by[d.id] = d; });
        rows = SD.songs.map(function (s) { var d = by[s.id] || null; return { base: s, doc: d, song: d ? V.fromDoc(d) : s, source: srcText(s).slice(0, 500) }; })
          .concat(docs.filter(function (d) { return !d.goc; }).map(function (d) { return { base: null, doc: d, song: V.fromDoc(d) }; }));
        armed = null; say(lm, "");
        ul.innerHTML = rows.map(function (r, i) {
          return '<li><a href="../' + U.esc(V.href(r.song)) + '">' + U.esc(r.song.title) + "</a><small>" + (r.base ? r.doc ? "Bài có sẵn, đã sửa " + when(r.doc.sua) : "Bài có sẵn" : "Đăng " + when(r.doc.tao)) + '</small><span class="ad-acts"><button type="button" class="btn btn-line ad-edit" data-n="' + i + '">Sửa</button>' +
            (r.doc ? '<button type="button" class="btn btn-line ad-del" data-t="' + (r.base ? "Về bản gốc" : "Xóa") + '" data-n="' + i + '">' + (r.base ? "Về bản gốc" : "Xóa") + "</button>" : "") + "</span></li>";
        }).join("");
      } catch (e) { say(lm, C.message(e), true); }
    }
    function when(t) { return U.esc(new Date(t).toLocaleString("vi-VN")); }
    function disarm() { if (armed) { armed.textContent = armed.getAttribute("data-t"); armed.classList.remove("arm"); armed = null; } }
    ul.addEventListener("click", async function (e) {
      var b = e.target.closest("button"); if (!b) return; var r = rows[Number(b.getAttribute("data-n"))];
      if (b.classList.contains("ad-edit")) return edit(r);
      if (armed !== b) { disarm(); armed = b; b.textContent = r.base ? "Bấm lần nữa để bỏ bản sửa" : "Bấm lần nữa để xóa hẳn"; b.classList.add("arm"); setTimeout(function () { if (armed === b) disarm(); }, 5000); return; }
      armed = null; b.disabled = true;
      try { await C.removeSong(r.doc); U.toast(r.base ? "Đã trả về bản gốc." : "Đã xóa bài hát."); if (cur && cur.doc && cur.doc.id === r.doc.id) reset(); await load(); }
      catch (x) { ctx.failed(x, lm); await load(); }
    });
    reset();
    return { load: load, clear: function () { rows = []; ul.innerHTML = ""; reset(); }, open: function (id) { var r = rows.filter(function (x) { return x.song.id === id; })[0]; if (r) edit(r); else say(lm, "Không tìm thấy bài này.", true); } };
  };
})();
