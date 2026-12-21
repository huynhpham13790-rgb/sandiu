/* REQ-02 — Kho làn điệu phân theo chủ đề; REQ-03 — trang chi tiết dùng SD.LyricPlayer. */
(function () {
  "use strict";
  var SD = window.SD, U = SD.util;
  var player = null;

  function renderList(el, query) {
    var themeId = query["chu-de"] || "tat-ca";
    var themes = SD.themes || [];
    var songs = (SD.songs || []).filter(function (s) { return themeId === "tat-ca" || s.theme === themeId; });
    var theme = U.themeById(themeId);
    el.innerHTML =
      '<div class="page-head"><div class="eyebrow">Kho làn điệu</div><h1>Làn điệu Soọng Cô theo chủ đề</h1>' +
      "<p>Chọn một bài để nghe và xem lời song song 3 cột: Tiếng Sán Dìu – Phiên âm – Dịch nghĩa.</p></div>" +
      '<div class="chips" role="group" aria-label="Lọc theo chủ đề">' +
        chip("tat-ca", "Tất cả", themeId) +
        themes.map(function (t) { return chip(t.id, t.icon + " " + t.name, themeId); }).join("") +
      "</div>" +
      (theme ? '<div class="theme-intro"><p class="muted">' + U.esc(theme.desc) + "</p>" + (theme.note ? '<div class="notice warn">🌱 ' + U.esc(theme.note) + ' <a href="#/dong-gop">Gửi đóng góp</a></div>' : "") + "</div>" : "") +
      '<div class="song-list">' +
        (songs.length ? songs.map(card).join("") : '<div class="empty"><div class="big">🎙️</div>Chưa có bài trong chủ đề này.</div>') +
      "</div>" +
      '<p class="small muted section">Các bài ghi “Nam Hòa” được sưu tầm tại địa phương; các bài khác là tư liệu Soọng Cô đã công bố ở vùng Sán Dìu khác, dùng để học tập trong khi chờ nghệ nhân Nam Hòa bổ sung.</p>';
    U.$$("[data-theme]", el).forEach(function (b) {
      b.addEventListener("click", function () {
        var id = b.getAttribute("data-theme");
        SD.router.go(id === "tat-ca" ? "#/lan-dieu" : "#/lan-dieu?chu-de=" + id);
      });
    });
  }
  function chip(id, label, cur) {
    return '<button type="button" class="chip" data-theme="' + id + '" aria-pressed="' + (id === cur) + '">' + U.esc(label) + "</button>";
  }
  function card(s) {
    var t = U.themeById(s.theme) || {};
    var lines = U.songLines(s);
    return '<a class="song-card" href="#/lan-dieu/' + encodeURIComponent(s.id) + '">' +
      '<span class="thumb" aria-hidden="true">' + (t.icon || "🎵") + "</span>" +
      '<span class="meta"><strong>' + U.esc(s.title) + "</strong>" +
      '<span class="sub">' + U.esc(lines[0] ? "“" + lines[0].pa + "…”" : "") + "</span>" +
      '<span class="row" style="margin-top:4px">' + (s.isNamHoa ? '<span class="badge red">📍 Nam Hòa</span>' : '<span class="badge info">' + U.esc(s.region) + "</span>") +
      (s.media ? '<span class="badge ok">🎧 Có bản ghi</span>' : "") + "</span></span>" +
      '<span class="go" aria-hidden="true">›</span></a>';
  }

  function renderDetail(el, id) {
    var s = U.songById(id);
    if (!s) {
      el.innerHTML = '<div class="empty"><div class="big">🎵</div><h1>Không tìm thấy bài hát</h1><a class="btn primary" href="#/lan-dieu">Về kho làn điệu</a></div>';
      return;
    }
    var t = U.themeById(s.theme) || {};
    var list = SD.songs, idx = list.indexOf(s);
    var prev = list[idx - 1], next = list[idx + 1];
    el.innerHTML =
      '<p><a href="#/lan-dieu' + (s.theme ? "?chu-de=" + s.theme : "") + '">‹ ' + U.esc(t.name || "Kho làn điệu") + "</a></p>" +
      '<div class="page-head"><div class="eyebrow">' + U.esc((t.icon || "") + " " + (t.name || "")) + "</div><h1>" + U.esc(s.title) + "</h1>" +
      '<div class="row">' + (s.isNamHoa ? '<span class="badge red">📍 Nam Hòa</span>' : "") + U.statusBadge(s.status) + "</div></div>" +
      (!s.media ? '<div class="notice info" style="margin-bottom:12px">🎙️ Bài này chưa có bản ghi âm/video của nghệ nhân. Trình phát đang <b>chạy lời theo nhịp</b> để bạn đọc theo. Có bản ghi? <a href="#/dong-gop">Gửi cho nhóm</a>.</div>' : "") +
      '<div id="player-root"></div>' +
      '<div class="section card song-info"><h2>Về bài hát</h2><p>' + U.esc(s.context) + "</p><dl>" +
        "<dt>Nơi sưu tầm</dt><dd>" + U.esc(s.region) + "</dd>" +
        "<dt>Người hát / tư liệu</dt><dd>" + U.esc(s.performer) + "</dd>" +
        "<dt>Trạng thái</dt><dd>" + U.statusBadge(s.status) + "</dd>" +
      "</dl>" + (s.note ? '<p class="small muted" style="margin-top:8px">📝 ' + U.esc(s.note) + "</p>" : "") + U.sourceLine(s.source) + "</div>" +
      '<div class="section row" style="justify-content:space-between">' +
        (prev ? '<a class="btn small" href="#/lan-dieu/' + prev.id + '">‹ Bài trước</a>' : "<span></span>") +
        '<a class="btn small" href="print.html?doc=loi-hat&bai=' + encodeURIComponent(s.id) + '" target="_blank" rel="noopener">🖨️ In lời bài này</a>' +
        (next ? '<a class="btn small" href="#/lan-dieu/' + next.id + '">Bài sau ›</a>' : "<span></span>") +
      "</div>";
    player = new SD.LyricPlayer(U.$("#player-root", el), s);
    SD.currentPlayer = player;
  }

  SD.pages.library = {
    title: "Kho làn điệu",
    render: function (el, params, query) {
      if (params[0]) { renderDetail(el, params[0]); var s = U.songById(params[0]); if (s) this.title = s.title; }
      else { this.title = "Kho làn điệu"; renderList(el, query || {}); }
    },
    leave: function () { if (player) { player.destroy(); player = null; SD.currentPlayer = null; } }
  };
})();
