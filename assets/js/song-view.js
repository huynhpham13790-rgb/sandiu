/* REQ-03, REQ-20, ADR-013 — Các mảnh HTML của một bài hát, dùng chung cho bộ dựng trang (Node) và trình duyệt,
 * nên bài có sẵn và bài quản trị viên đăng luôn hiển thị giống nhau. Toàn hàm thuần: nhận bài hát, trả chuỗi HTML. */
(function () {
  "use strict";
  var SD = window.SD, U = SD.util, E = U.esc, V = SD.songView = {};
  function I(n) { return (SD.icons || {})[n] || ""; }
  function pay() { return (SD.config || {}).pay || {}; }
  V.free = function () { return pay().enabled ? pay().freeLines : Infinity; };
  V.theme = function (id) { return (SD.themes || []).filter(function (t) { return t.id === id; })[0] || { id: "", name: "Soọng Cô", icon: "music" }; };
  V.href = function (s) { return s.cloud && !s.builtin ? "bai-hat/?id=" + encodeURIComponent(s.id) : "bai-hat/" + s.id + "/"; };

  /* ---------- Bảng lời 3 cột (REQ-03) ---------- */
  /* Chữ gốc: "[字]" = chữ chưa chắc (hai lượt phục dựng không trùng nhau) — xem docs/contracts/data.md, ADR-006 */
  V.sdHtml = function (sd) { return E(sd).replace(/\[([^\]]+)\]/g, '<span class="unsure" title="Chữ chưa chắc">$1</span>'); };
  var RECON = "Chữ Hán phục dựng từ phiên âm và lời dịch (không có bản chép tay gốc) — chưa được nghệ nhân kiểm chứng. Chữ mờ gạch chấm là chữ chưa chắc.";
  V.lyrics = function (song, interactive) {
    var lines = U.songLines(song), free = V.free(); /* REQ-19: các câu sau bị làm mờ; bảng không tương tác (trang chủ) chỉ in phần miễn phí */
    if (!interactive) lines = lines.slice(0, free);
    var recon = lines.some(function (l) { return l.sd && l.sdStatus === "suy-luan"; });
    var rows = lines.map(function (l, i) {
      var r = l.sdStatus === "suy-luan";
      return (l.first && l.partLabel ? '<tr class="part"><td colspan="3">' + E(l.partLabel) + "</td></tr>" : "") +
        '<tr class="lrow' + (i >= free ? " locked" : "") + '" data-i="' + i + '"' + (interactive ? ' tabindex="0"' : "") + ">" +
        '<td class="sd' + (l.sd ? " has" : "") + (r ? " recon" : "") + '"' + (r ? ' title="' + RECON + '"' : "") + ' lang="' + (l.sd ? "zh-Hant" : "vi") + '">' + (l.sd ? V.sdHtml(l.sd) : "Chữ gốc chờ nghệ nhân số hóa") + "</td>" +
        '<td class="pa">' + E(l.pa) + (interactive ? '<button type="button" class="say" data-say="' + i + '" aria-label="Đọc câu này bằng giọng máy" title="Giọng máy đọc theo chữ quốc ngữ — chỉ tham khảo">' + I("volume-2") + "</button>" : "") + "</td>" +
        '<td class="vn">' + E(l.vn) + "</td></tr>";
    });
    return '<div class="ltable-wrap"><table class="ltable" id="' + (interactive ? "lyrics" : "") + '">' +
      '<thead><tr><th scope="col">Chữ gốc Sán Dìu' + (recon ? ' <span class="badge warn sd-badge" title="' + RECON + '">phục dựng – chưa kiểm chứng</span>' : "") + '</th><th scope="col">Phiên âm Sán Dìu</th><th scope="col">Dịch nghĩa tiếng Việt</th></tr></thead>' +
      "<tbody>" + rows.join("") + "</tbody></table></div>";
  };
  V.sdNote = function (song, R) {
    var L = U.songLines(song);
    if (L.some(function (l) { return l.sd && l.sdStatus === "suy-luan"; })) return '<p class="small muted sd-note">' + I("scroll-text") + ' <b>Về cột chữ gốc:</b> lời Soọng Cô vốn được chép tay bằng chữ Hán đọc theo âm Sán Dìu, nhưng các tài liệu đã công bố mà nhóm tìm được chỉ in phiên âm và dịch nghĩa. Chữ Hán ở cột này là <b>bản phục dựng</b> từ phiên âm và lời dịch (đối chiếu cách đọc tiếng Quảng Đông – Hán Việt), <b>chưa được nghệ nhân kiểm chứng</b>; chữ mờ gạch chấm là chữ chưa chắc. Ai có sách hát chép tay hoặc thấy chữ sai, mời <a href="' + R + 'dong-gop/">góp ý ở Góc đóng góp</a>.</p>';
    if (L.some(function (l) { return l.sd; })) return "";
    return '<p class="small muted sd-note">' + I("scroll-text") + ' <b>Vì sao cột chữ gốc còn trống?</b> Lời Soọng Cô được chép tay bằng chữ Hán đọc theo âm Sán Dìu, trong sách riêng của các nghệ nhân. Ai có sách hát chép tay, mời <a href="' + R + 'dong-gop/">gửi ảnh trang sách ở Góc đóng góp</a>.</p>';
  };

  /* ---------- Đầu trang bài ---------- */
  V.sevens = function (s) { return U.songLines(s).every(function (l) { return l.pa.split(/\s+/).filter(Boolean).length === 7; }); };
  V.heading = function (s) { return "Bản dịch &amp; học lời ca" + (V.sevens(s) ? " (7 chữ)" : ""); };
  V.meta = function (s) {
    return "<li>Điệu: <b>" + E(V.theme(s.theme).name) + "</b></li>" + (V.sevens(s) ? "<li>Thể thơ: <b>Thất ngôn (7 chữ)</b></li>" : "") +
      "<li>Địa phương: <b>" + E(s.region) + "</b></li>" +
      (s.performer ? "<li>" + (s.cloud || /^Nghệ nhân /.test(s.performer) ? "Người hát" : "Tư liệu") + ": <b>" + E(s.performer) + "</b></li>" : "");
  };
  V.badges = function (s, hasRec) {
    return (s.cloud ? '<span class="badge info">' + (s.builtin ? "Quản trị viên đã chỉnh sửa" : "Quản trị viên đăng") + "</span>" : U.statusBadge(s.status)) +
      (s.isNamHoa ? '<span class="badge red">' + I("map-pin") + (s.cloud && !hasRec ? " Nam Hòa" : " Giọng hát Nam Hòa") + "</span>" : '<span class="badge info">' + E(s.cloud ? s.region : "Tư liệu vùng " + s.regionName) + "</span>") +
      (hasRec ? '<span class="badge ok">' + I(s.media ? "headphones" : "video") + " Có bản ghi thật</span>" : "");
  };
  /* Ghi chú trên bảng lời: chưa có bản ghi khớp lời / bản ghi mới có phần đầu (ADR-012) */
  V.notes = function (s, R, o) {
    var L = U.songLines(s), no = L.some(function (l) { return l.t !== undefined; }) ? L.filter(function (l) { return l.t === undefined; }) : [];
    if (!s.media) return o.sync ? "" : '<div class="notice info mode-note">' + I("info") + "<div><p>Bài này <b>chưa có bản ghi khớp lời</b>. Trình phát đang <b>chạy lời theo nhịp</b> (" + SD.config.secondsPerLine + ' giây/câu 7 chữ) để bạn đọc theo<span class="say-hint">; nút ' + I("volume-2") + ' đọc thử bằng giọng máy — chỉ để tham khảo cách đọc chữ quốc ngữ.</span><span class="say-none">.</span>' + (o.hear ? ' Nghe giọng hát thật ở tab <a href="#ghi-am">Nghe bản ghi thật</a>.' : "") + "</p></div></div>";
    return no.length ? '<div class="notice info mode-note">' + I("info") + "<div><p>Bản ghi mới có " + (L.length - no.length) + " câu đầu. " + no.length + " câu" + (no[0].partLabel ? " phần <b>" + E(no[0].partLabel) + "</b>" : " sau") + ' <b>chưa có giọng hát</b>, ai có bản ghi mời <a href="' + R + 'dong-gop/">gửi cho dự án</a>.</p></div></div>' : "";
  };
  V.lock = function (id, name, src, file) {
    return pay().enabled ? '<div class="lock" data-lock="' + E(id) + '" data-name="' + E(name) + '" data-src="' + E(src || "") + '"' + (file ? ' data-file="' + E(file) + '"' : "") + "></div>" : "";
  };

  /* ---------- Các tab ---------- */
  V.yt = function (id, title, start, cap) { /* chỉ nạp khi bấm (youtube-nocookie), ADR-005 */
    return '<div class="yt" data-yt="' + E(id) + '" data-start="' + (start || 0) + '"><button type="button" style="background-image:url(\'https://i.ytimg.com/vi/' + E(id) + '/hqdefault.jpg\')" aria-label="Phát video: ' + E(title) + '"><span class="play">' + I("play") + "</span>" + (cap ? '<span class="cap">' + E(title) + "</span>" : "") + "</button></div>";
  };
  V.recMedia = function (credit) { return '<div class="card"><h2 style="font-size:24px">' + I("headphones") + " Bản ghi của bài này</h2><p>Nguồn bản ghi: " + E(credit) + '. Bấm Phát ở thanh dưới màn hình, lời sáng lên theo từng câu hát.</p><p><a class="btn btn-red" href="#hoc">Xem lời khi nghe ' + I("arrow-right") + "</a></p></div>"; };
  V.recNone = function (title, R) { return '<div class="notice warn">' + I("triangle-alert") + "<div><p><b>Chưa có bản ghi của chính bài này.</b> Nếu bạn có bản ghi âm/video nghệ nhân hát bài “" + E(title) + '”, hãy <a href="' + R + 'dong-gop/">gửi cho dự án</a>.</p></div></div>'; };
  V.context = function (s) {
    return '<h2 style="font-size:24px">Hoàn cảnh bài hát</h2><p>' + (s.context ? E(s.context).replace(/\n/g, "<br>") : "Chưa có thông tin.") + "</p>" +
      (s.note ? '<div class="notice">' + I("pencil") + "<div><p><b>Ghi chú biên soạn:</b> " + E(s.note).replace(/\n/g, "<br>") + "</p></div></div>" : "");
  };
  V.source = function (s, rec) {
    function row(k, v) { return v ? "<div><dt>" + k + "</dt><dd>" + v + "</dd></div>" : ""; }
    return row("Nơi sưu tầm", E(s.region)) + row("Người hát / tư liệu", E(s.performer)) + (s.cloud ? row("Nguồn lời", E(s.sourceText).replace(/\n/g, "<br>")) : row("Trạng thái", U.statusBadge(s.status))) + row("Bản ghi", E(rec));
  };
  V.segs = function (s) { return U.songLines(s).map(function () { return "<i><b></b></i>"; }).join(""); };
  V.sub = function (s) { return V.theme(s.theme).name + " • " + (s.cloud ? s.region : s.regionName + (s.regionSub ? ", " + s.regionSub : "")); };

  /* ---------- Thẻ bài trong Kho làn điệu ---------- */
  V.card = function (s, R, o) { /* o: { photo: "<img…>", rec: bool } */
    var L = U.songLines(s), first = L[0] ? L[0].pa : ""; o = o || {};
    return '<a class="scard" href="' + R + V.href(s) + '" data-id="' + E(s.id) + '" data-title="' + E(U.fold(s.title + " " + first)) + '"><div class="thumb' + (o.photo ? " has-img" : "") + '">' + (o.photo || "") + I(V.theme(s.theme).icon) + "</div>" +
      '<div class="body"><h3>' + E(s.title) + '</h3><p class="first">“' + E(first) + '…”</p><div class="row">' +
      (s.isNamHoa ? '<span class="badge red">' + I("map-pin") + " Nam Hòa</span>" : '<span class="badge info">' + E(s.cloud ? s.region : s.regionName) + "</span>") +
      (o.rec ? '<span class="badge ok">' + I(s.media ? "headphones" : "video") + " Có bản ghi</span>" : "") + '<span class="badge info">' + L.length + " câu</span></div></div></a>";
  };

  /* ---------- Bài lưu ở Firestore (bộ sưu tập lan_dieu, docs/contracts/data.md) ---------- */
  /* Ô nhập của quản trị viên → phần, câu. Mỗi dòng một câu; dòng "# tên phần" ở ô phiên âm mở một phần mới; "-" ở chữ gốc = để trống */
  V.parse = function (pa, vn, sd, times, recon) {
    function rows(s) { return String(s || "").split(/\r?\n/).map(function (x) { return x.trim(); }).filter(Boolean); }
    function plain(s) { return rows(s).filter(function (x) { return x[0] !== "#"; }); }
    var P = plain(pa), N = plain(vn), S = plain(sd), parts = [], i = 0;
    if (!P.length) return { error: "Chưa nhập phiên âm." };
    if (P.length > 80) return { error: "Mỗi bài tối đa 80 câu." };
    if (N.length !== P.length) return { error: "Phiên âm có " + P.length + " câu nhưng dịch nghĩa có " + N.length + " câu. Mỗi câu một dòng, hai ô phải bằng nhau." };
    if (S.length && S.length !== P.length) return { error: "Chữ gốc có " + S.length + " câu, phải đủ " + P.length + " câu hoặc để trống cả ô. Câu nào chưa có thì ghi dấu -" };
    rows(pa).forEach(function (r) {
      if (r[0] === "#") { parts.push({ label: r.replace(/^#+\s*/, "").slice(0, 80), lines: [] }); return; }
      if (!parts.length) parts.push({ label: "", lines: [] });
      var c = S[i] && S[i] !== "-" ? S[i] : "", l = { sd: c, sdStatus: c && recon ? "suy-luan" : "", pa: r, vn: N[i] }, t = (times || [])[i];
      if (typeof t === "number") l.t = t;
      parts[parts.length - 1].lines.push(l); i++;
    });
    return { parts: parts.filter(function (p) { return p.lines.length; }), count: P.length };
  };
  /* Mốc câu: không có mốc nào, hoặc liền từ câu đầu và tăng dần */
  V.timesError = function (times, n, dur) {
    var k = 0, i; while (k < n && typeof times[k] === "number") k++;
    for (i = k; i < n; i++) if (typeof times[i] === "number") return "Câu " + (k + 1) + " chưa có mốc mà câu " + (i + 1) + " đã có. Hãy đánh dấu lần lượt.";
    for (i = 0; i < k; i++) if (!(times[i] >= 0) || i && times[i] <= times[i - 1] || dur && times[i] >= dur) return "Mốc câu " + (i + 1) + " chưa đúng: phải sau câu trước và nằm trong bản ghi.";
    return "";
  };
  /* Bài hát → chữ cho các ô nhập */
  V.texts = function (s) {
    var L = U.songLines(s), hasSd = L.some(function (l) { return l.sd; });
    return {
      pa: s.parts.map(function (p) { return (p.label ? "# " + p.label + "\n" : "") + p.lines.map(function (l) { return l.pa; }).join("\n"); }).join("\n"),
      vn: L.map(function (l) { return l.vn; }).join("\n"), sd: hasSd ? L.map(function (l) { return l.sd || "-"; }).join("\n") : "",
      times: L.map(function (l) { return l.t; }), recon: L.some(function (l) { return l.sdStatus === "suy-luan"; })
    };
  };
  V.pack = function (parts) { /* gọn để không tốn dung lượng: [nhãn, [[chữ gốc, phiên âm, dịch nghĩa, mốc giây | null], …]] */
    return JSON.stringify(parts.map(function (p) { return [p.label, p.lines.map(function (l) { return [l.sd, l.pa, l.vn, typeof l.t === "number" ? l.t : null]; })]; }));
  };
  V.fromDoc = function (d) {
    var parts = [];
    try {
      parts = JSON.parse(d.loi).map(function (p) {
        return { label: String(p[0] || ""), lines: p[1].map(function (c) {
          var l = { sd: String(c[0] || ""), sdStatus: c[0] && d.phucDung ? "suy-luan" : "", pa: String(c[1] || ""), vn: String(c[2] || "") };
          if (typeof c[3] === "number") l.t = c[3]; return l;
        }) };
      });
    } catch (e) { parts = []; }
    return { id: d.id, cloud: true, builtin: !!d.goc, title: d.tieuDe, theme: d.chuDe, region: d.diaPhuong, isNamHoa: U.fold(d.diaPhuong).indexOf("nam hoa") >= 0,
      performer: d.nguoiHat, context: d.hoanCanh, note: d.ghiChu, sourceText: d.nguon, youtube: d.youtube, media: d.soAm || d.loaiAm === "goc" ? { type: "audio" } : null, parts: parts };
  };
})();
