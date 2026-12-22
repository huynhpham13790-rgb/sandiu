/* REQ-16 — Video nhúng (ADR-005): chỉ nạp trình phát YouTube (chế độ không cookie) khi người xem bấm,
 * để trang nhẹ và không gửi dữ liệu cho bên thứ ba trước khi người xem đồng ý xem. */
(function () {
  "use strict";
  document.addEventListener("click", function (e) {
    var btn = e.target.closest(".yt > button"); if (!btn) return;
    var box = btn.parentNode, id = box.getAttribute("data-yt"), start = parseInt(box.getAttribute("data-start") || "0", 10);
    if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return;
    var f = document.createElement("iframe");
    f.src = "https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0&modestbranding=1" + (start ? "&start=" + start : "");
    f.title = btn.getAttribute("aria-label") || "Video";
    f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    f.allowFullscreen = true;
    f.referrerPolicy = "strict-origin-when-cross-origin";
    box.innerHTML = ""; box.appendChild(f);
    /* tạm dừng trình phát lời nếu đang chạy */
    if (window.SD && SD.currentPlayer && SD.currentPlayer.isPlaying()) SD.currentPlayer.pause();
  });
  /* Video của nhóm (thẻ <video>): phát một video thì dừng các video khác và trình phát lời */
  document.addEventListener("play", function (e) {
    if (!e.target.matches || !e.target.matches("video.tv")) return;
    [].forEach.call(document.querySelectorAll("video.tv"), function (v) { if (v !== e.target) v.pause(); });
    if (window.SD && SD.currentPlayer && SD.currentPlayer.isPlaying()) SD.currentPlayer.pause();
  }, true);
})();
