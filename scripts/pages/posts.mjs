// REQ-18 — Khung trang Bài viết (bai-viet/) và trang quản trị (quan-tri/); nội dung bài nạp từ Firebase khi mở trang (ADR-009).
import { icon, breadcrumbs, photo, credit } from "../lib/site.mjs";

export default function posts(SD) {
  const R = "../";
  const crumbs = [{ label: "Trang chủ", path: "" }, { label: "Bài viết", path: "bai-viet/" }];
  const base = ["data/config.js", "assets/js/cloud.js"];
  return [{
    path: "bai-viet/", title: "Bài viết về văn hóa Soọng Cô", crumbs,
    description: "Bài viết, hình ảnh và video của thầy cô, học sinh về hát Soọng Cô và văn hóa người Sán Dìu ở Nam Hòa, Thái Nguyên.",
    scripts: [...base, "assets/js/pages/posts.js"],
    body: `<section class="page-hero has-img"><div class="bg">${photo(SD, "people", { rel: R })}</div><div class="wrap">${breadcrumbs(crumbs, R)}<span class="eyebrow" style="color:#f0b39f">Thầy cô &amp; học sinh</span><h1>Bài viết về văn hóa Soọng Cô</h1>
  <p id="post-intro">Bài viết, hình ảnh và video của thầy cô, học sinh trong quá trình tìm hiểu hát Soọng Cô ở Nam Hòa.</p></div>${credit(SD.photos.people)}</section>
<section class="band tight"><div class="wrap" id="posts" aria-live="polite"><p class="empty">Đang tải bài viết…</p></div></section>
<noscript><p class="empty">Trang này cần bật JavaScript để xem bài.</p></noscript>`
  }, {
    path: "quan-tri/", title: "Quản trị nội dung", noindex: true, description: "Trang đăng nhập dành cho quản trị viên để đăng và xóa bài viết, video.",
    crumbs: [crumbs[0], { label: "Quản trị", path: "quan-tri/" }], scripts: [...base, "assets/js/pages/admin.js"],
    body: `<section class="band tight"><div class="wrap ad-wrap"><h1>Quản trị nội dung</h1>
  <div id="ad-off" class="notice warn" hidden>${icon("triangle-alert")}<div><p>Chưa kết nối Firebase. Xem hướng dẫn trong docs/content-guide.md, mục 11.</p></div></div>
  <form id="ad-login" class="card ad-form ad-narrow" hidden>
    <label for="ad-email">Tên đăng nhập</label><input id="ad-email" autocomplete="username" autocapitalize="none" spellcheck="false" required>
    <label for="ad-pass">Mật khẩu</label><input id="ad-pass" type="password" autocomplete="current-password" required>
    <button type="submit" class="btn btn-red">Đăng nhập</button><p id="ad-login-msg" class="ad-msg" role="status"></p>
  </form>
  <div id="ad-panel" hidden>
    <p class="ad-bar"><span>Đang đăng nhập: <b id="ad-who"></b></span><button type="button" class="btn btn-line" id="ad-logout">Đăng xuất</button></p>
    <div class="ad-tabs" role="group" aria-label="Chọn mục quản trị">
      <button type="button" class="btn btn-navy" data-ad="bai" aria-pressed="true">${icon("file-text")} Bài viết</button>
      <button type="button" class="btn btn-line" data-ad="video" aria-pressed="false">${icon("video")} Thư viện video</button></div>
    <div id="ad-sec-bai">
    <form id="ad-post" class="card ad-form"><h2>Đăng bài mới</h2>
      <label for="ad-title">Tiêu đề</label><input id="ad-title" maxlength="150" required>
      <label for="ad-text">Nội dung</label><textarea id="ad-text" rows="9" maxlength="20000"></textarea>
      <label for="ad-yt">Link video YouTube <small>(không bắt buộc)</small></label><input id="ad-yt" inputmode="url" placeholder="https://youtu.be/…">
      <label for="ad-files">Ảnh <small>(không bắt buộc, tối đa 6 ảnh, tự thu nhỏ)</small></label><input id="ad-files" type="file" accept="image/*" multiple>
      <div id="ad-pics" class="ad-pics"></div>
      <label for="ad-author">Người viết <small>(không bắt buộc, hiện công khai)</small></label><input id="ad-author" maxlength="80" placeholder="Ví dụ: Nhóm học sinh lớp 8A">
      <button type="submit" class="btn btn-red" id="ad-send">${icon("send")} Đăng bài</button><p id="ad-post-msg" class="ad-msg" role="status"></p>
    </form>
    <div class="card" style="margin-top:22px"><h2>Bài đã đăng</h2><p id="ad-list-msg" class="ad-msg" role="status"></p><ul id="ad-list" class="ad-list"></ul>
      <button type="button" class="btn btn-line" id="ad-more" hidden>Xem thêm</button></div>
    </div>
    <div id="ad-sec-video" hidden>
    <form id="ad-vpost" class="card ad-form"><h2>Thêm video vào Thư viện</h2>
      <label for="ad-vyt">Link video YouTube</label><input id="ad-vyt" inputmode="url" placeholder="https://youtu.be/…" required>
      <label for="ad-vtitle">Tên video</label><input id="ad-vtitle" maxlength="150" required>
      <label for="ad-vtext">Mô tả ngắn <small>(không bắt buộc: ai hát, ở đâu, bài gì)</small></label><textarea id="ad-vtext" rows="3" maxlength="500"></textarea>
      <button type="submit" class="btn btn-red" id="ad-vsend">${icon("send")} Đăng video</button><p id="ad-vpost-msg" class="ad-msg" role="status"></p>
    </form>
    <div class="card" style="margin-top:22px"><h2>Video đã đăng</h2><p id="ad-vlist-msg" class="ad-msg" role="status"></p><ul id="ad-vlist" class="ad-list"></ul>
      <button type="button" class="btn btn-line" id="ad-vmore" hidden>Xem thêm</button></div>
    </div>
    <form id="ad-pw" class="card ad-form ad-narrow" style="margin-top:22px"><h2>Đổi mật khẩu</h2>
      <label for="ad-pw-old">Mật khẩu hiện tại</label><input id="ad-pw-old" type="password" autocomplete="current-password" required>
      <label for="ad-pw-new">Mật khẩu mới <small>(ít nhất 8 ký tự)</small></label><input id="ad-pw-new" type="password" autocomplete="new-password" minlength="8" required>
      <label for="ad-pw-again">Nhập lại mật khẩu mới</label><input id="ad-pw-again" type="password" autocomplete="new-password" required>
      <button type="submit" class="btn btn-line">Đổi mật khẩu</button><p id="ad-pw-msg" class="ad-msg" role="status"></p>
    </form>
  </div></div></section>`
  }];
}
