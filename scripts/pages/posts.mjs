// REQ-18, REQ-20 — Khung trang Bài viết (bai-viet/) và trang quản trị (quan-tri/); nội dung bài nạp từ Firebase khi mở trang (ADR-009).
import { icon, breadcrumbs, photo, credit } from "../lib/site.mjs";
import { PAY_JS } from "./parts.mjs";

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
    path: "quan-tri/", title: "Quản trị nội dung", noindex: true, description: "Trang đăng nhập dành cho quản trị viên để đăng, sửa và xóa bài hát, bài viết, video.",
    crumbs: [crumbs[0], { label: "Quản trị", path: "quan-tri/" }], scripts: [...PAY_JS, "data/sources.js", "data/songs.js", "assets/js/song-view.js", "assets/js/pages/admin-songs.js", "assets/js/pages/admin.js"],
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
      <button type="button" class="btn btn-line" data-ad="hat" aria-pressed="false">${icon("list-music")} Kho làn điệu</button>
      <button type="button" class="btn btn-line" data-ad="video" aria-pressed="false">${icon("video")} Thư viện video</button>
      <button type="button" class="btn btn-line" data-ad="nap" aria-pressed="false">${icon("user-round")} Nạp tiền <span id="ad-napn"></span></button></div>
    <div id="ad-sec-bai">
    <form id="ad-post" class="card ad-form"><h2>Đăng bài mới</h2><p><a href="#ad-list">Sửa bài đã đăng</a></p>
      <label for="ad-title">Tiêu đề</label><input id="ad-title" maxlength="150" required>
      <label for="ad-text">Nội dung</label><textarea id="ad-text" rows="9" maxlength="20000"></textarea>
      <label for="ad-yt">Link video YouTube <small>(không bắt buộc)</small></label><input id="ad-yt" inputmode="url" placeholder="https://youtu.be/…">
      <label for="ad-files">Ảnh <small>(không bắt buộc, tối đa 6 ảnh, tự thu nhỏ)</small></label><input id="ad-files" type="file" accept="image/*" multiple>
      <div id="ad-pics" class="ad-pics"></div>
      <label for="ad-author">Người viết <small>(không bắt buộc, hiện công khai)</small></label><input id="ad-author" maxlength="80" placeholder="Ví dụ: Nhóm học sinh lớp 8A">
      <button type="submit" class="btn btn-red" id="ad-send">${icon("send")} <span>Đăng bài</span></button><button type="button" class="btn btn-line" data-cancel hidden>Hủy sửa</button><p id="ad-post-msg" class="ad-msg" role="status"></p>
    </form>
    <div class="card" style="margin-top:22px"><h2>Bài đã đăng</h2><p id="ad-list-msg" class="ad-msg" role="status"></p><ul id="ad-list" class="ad-list"></ul>
      <button type="button" class="btn btn-line" id="ad-more" hidden>Xem thêm</button></div>
    </div>
    <div id="ad-sec-hat" hidden>
    <form id="ad-song" class="card ad-form" novalidate><h2>Thêm bài hát</h2><p><a href="#ad-slist">Sửa bài đã có</a></p>
      <label for="ad-s-title">Tên bài</label><input id="ad-s-title" maxlength="120" required>
      <label for="ad-s-theme">Chủ đề</label><select id="ad-s-theme"></select>
      <label for="ad-s-region">Địa phương</label><input id="ad-s-region" maxlength="120" value="Xã Nam Hòa, Thái Nguyên" required>
      <label for="ad-s-who">Người hát <small>(không bắt buộc, hiện công khai)</small></label><input id="ad-s-who" maxlength="120">
      <label for="ad-s-pa">Phiên âm Sán Dìu <small>(mỗi câu một dòng; bài có hai bên hát thì ghi tên bên ở dòng riêng, ví dụ: # Khách hát)</small></label><textarea id="ad-s-pa" rows="8" required></textarea>
      <label for="ad-s-vn">Dịch nghĩa <small>(mỗi câu một dòng, đúng thứ tự câu ở trên)</small></label><textarea id="ad-s-vn" rows="8" required></textarea>
      <label for="ad-s-sd">Chữ gốc <small>(không bắt buộc; mỗi câu một dòng, câu chưa có thì ghi dấu -)</small></label><textarea id="ad-s-sd" rows="4"></textarea>
      <label class="ck"><input id="ad-s-recon" type="checkbox"> Chữ gốc là bản phục dựng, chưa ai kiểm chứng</label>
      <label for="ad-s-file">Bản ghi âm <small>(không bắt buộc; tệp mp3 hoặc m4a, tối đa 6 MB)</small></label><input id="ad-s-file" type="file" accept="audio/*,.mp3,.m4a,.aac,.wav,.ogg">
      <p id="ad-s-filemsg" class="ad-msg" role="status"></p>
      <div id="ad-s-rec" class="ad-rec" hidden><p><b id="ad-s-recname"></b> <button type="button" class="linklike" id="ad-s-recdel">Bỏ bản ghi</button></p><audio id="ad-au" controls preload="metadata"></audio>
        <div id="ad-sync" hidden><p>Khớp lời: bấm phát, cứ bắt đầu hát câu nào thì bấm nút đỏ.</p>
          <div class="pay-act"><button type="button" class="btn btn-red" id="ad-mark">Đánh dấu câu 1</button><button type="button" class="btn btn-line" id="ad-mark-undo">Lùi một câu</button><button type="button" class="btn btn-line" id="ad-mark-re">Làm lại</button></div>
          <p id="ad-sync-msg" class="ad-msg" role="status"></p><ol id="ad-lines" class="ad-lines"></ol></div></div>
      <label for="ad-s-yt">Link video YouTube <small>(không bắt buộc)</small></label><input id="ad-s-yt" inputmode="url" placeholder="https://youtu.be/…">
      <label for="ad-s-src">Nguồn lời <small>(ai đọc, ai chép, hoặc lấy từ sách báo nào)</small></label><textarea id="ad-s-src" rows="2" maxlength="500" required></textarea>
      <label for="ad-s-ctx">Hoàn cảnh bài hát <small>(không bắt buộc)</small></label><textarea id="ad-s-ctx" rows="3" maxlength="3000"></textarea>
      <label for="ad-s-note">Ghi chú <small>(không bắt buộc)</small></label><textarea id="ad-s-note" rows="2" maxlength="2000"></textarea>
      <button type="submit" class="btn btn-red" id="ad-ssend">${icon("send")} <span>Đăng bài hát</span></button><button type="button" class="btn btn-line" id="ad-scancel" hidden>Hủy sửa</button><p id="ad-song-msg" class="ad-msg" role="status"></p>
    </form>
    <div class="card" style="margin-top:22px"><h2>Bài trong Kho làn điệu</h2><p id="ad-slist-msg" class="ad-msg" role="status"></p><ul id="ad-slist" class="ad-list"></ul></div>
    </div>
    <div id="ad-sec-video" hidden>
    <form id="ad-vpost" class="card ad-form"><h2>Thêm video vào Thư viện</h2><p><a href="#ad-vlist">Sửa video đã đăng</a></p>
      <label for="ad-vyt">Link video YouTube</label><input id="ad-vyt" inputmode="url" placeholder="https://youtu.be/…" required>
      <label for="ad-vtitle">Tên video</label><input id="ad-vtitle" maxlength="150" required>
      <label for="ad-vtext">Mô tả ngắn <small>(không bắt buộc: ai hát, ở đâu, bài gì)</small></label><textarea id="ad-vtext" rows="3" maxlength="500"></textarea>
      <button type="submit" class="btn btn-red" id="ad-vsend">${icon("send")} <span>Đăng video</span></button><button type="button" class="btn btn-line" data-cancel hidden>Hủy sửa</button><p id="ad-vpost-msg" class="ad-msg" role="status"></p>
    </form>
    <div class="card" style="margin-top:22px"><h2>Video đã đăng</h2><p id="ad-vlist-msg" class="ad-msg" role="status"></p><ul id="ad-vlist" class="ad-list"></ul>
      <button type="button" class="btn btn-line" id="ad-vmore" hidden>Xem thêm</button></div>
    </div>
    <div id="ad-sec-nap" hidden>
    <div class="card"><h2>Chờ duyệt</h2><p>Mở ứng dụng ngân hàng, tìm đúng <b>nội dung</b> và <b>số tiền</b> rồi mới bấm Duyệt.</p>
      <p id="ad-nap-msg" class="ad-msg" role="status"></p><ul id="ad-nap" class="ad-list nap"></ul>
      <button type="button" class="btn btn-line" id="ad-nap-re">Tải lại</button></div>
    <div class="card" style="margin-top:22px"><h2>Đã duyệt gần đây</h2><ul id="ad-so" class="ad-list"></ul></div>
    <form id="ad-bank" class="card ad-form ad-narrow" style="margin-top:22px"><h2>Tài khoản nhận tiền</h2>
      <p class="small muted">Ai đăng ký tài khoản trên web cũng thấy được thông tin này. Chỉ nhập khi chủ tài khoản đồng ý.</p>
      <label for="ad-bin">Ngân hàng</label><select id="ad-bin"></select>
      <label for="ad-so-tk">Số tài khoản</label><input id="ad-so-tk" maxlength="19" autocomplete="off" required>
      <label for="ad-chu">Tên chủ tài khoản</label><input id="ad-chu" maxlength="60" autocomplete="off" required>
      <button type="submit" class="btn btn-red">Lưu tài khoản nhận tiền</button><p id="ad-bank-msg" class="ad-msg" role="status"></p></form>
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
