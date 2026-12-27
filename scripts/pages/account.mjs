// REQ-19, ADR-011 — Trang tài khoản khách: đăng ký, đăng nhập, nạp tiền, các bài đã mở.
import { icon, breadcrumbs } from "../lib/site.mjs";
import { PAY_JS, lockItems } from "./parts.mjs";

export default function account(SD) {
  const crumbs = [{ label: "Trang chủ", path: "" }, { label: "Tài khoản", path: "tai-khoan/" }], pay = SD.config.pay;
  const pw = (id, label, ac) => `<label for="${id}">${label}</label><input id="${id}" type="password" autocomplete="${ac}" required>`;
  const keep = (id) => `<label class="ck"><input id="${id}" type="checkbox"> Nhớ trên máy này <small>(đừng chọn khi dùng máy chung ở trường)</small></label>`;
  return [{
    path: "tai-khoan/", title: "Tài khoản và nạp tiền", noindex: true, crumbs,
    description: "Đăng ký, đăng nhập và nạp tiền để nghe cả bài, tải bản ghi Soọng Cô và xem hết từ điển Sán Dìu – Việt.",
    scripts: [...PAY_JS, "assets/vendor/qrcode/qrcode.js", "assets/js/pages/resources.js", "assets/js/pages/account.js"],
    inline: `<script type="application/json" id="ac-items">${JSON.stringify(lockItems(SD)).replace(/</g, "\\u003c")}</script>`,
    body: `<section class="band tight"><div class="wrap ad-wrap">${breadcrumbs(crumbs, "../")}<h1>Tài khoản và nạp tiền</h1>
  <p>Ai cũng nghe thử được ${pay.trialSeconds} giây và xem ${pay.freeLines} câu đầu mỗi bài. Nạp tiền để nghe, xem cả bài, tải bản ghi về máy và xem hết từ điển.</p>
  <p id="ac-msg" class="ad-msg" role="status"></p>
  <div id="ac-off" class="notice warn" hidden>${icon("triangle-alert")}<div><p>Phần tài khoản đang được chuẩn bị.</p></div></div>
  <div id="ac-admin" class="card" hidden><p>Bạn đang đăng nhập bằng tài khoản quản trị nên xem được tất cả, không cần nạp tiền.</p><p><a class="btn btn-navy" href="../quan-tri/" rel="nofollow">Vào trang quản trị</a></p></div>
  <div id="ac-guest" hidden>
    <div class="ad-tabs ad-narrow" role="group" aria-label="Chọn">
      <button type="button" class="btn btn-navy" data-ac="reg" aria-pressed="true">Đăng ký</button>
      <button type="button" class="btn btn-line" data-ac="login" aria-pressed="false">Đăng nhập</button></div>
    <form id="ac-reg" class="card ad-form ad-narrow"><h2>Đăng ký</h2>
      <label for="ac-r-ten">Tên của bạn</label><input id="ac-r-ten" maxlength="60" autocomplete="nickname" required>
      <label for="ac-r-tk">Tên đăng nhập <small>(chữ thường không dấu, số)</small></label><input id="ac-r-tk" maxlength="30" autocomplete="username" autocapitalize="none" spellcheck="false" required>
      ${pw("ac-r-mk", "Mật khẩu <small>(ít nhất 6 ký tự, đừng dùng lại mật khẩu khác)</small>", "new-password")}
      ${pw("ac-r-mk2", "Nhập lại mật khẩu", "new-password")}${keep("ac-r-nho")}
      <button type="submit" class="btn btn-red">Đăng ký</button><p class="ad-msg" role="status"></p>
      <p class="small muted">Không cần email hay số điện thoại, nên quên mật khẩu thì không lấy lại được: hãy ghi lại.</p></form>
    <form id="ac-login" class="card ad-form ad-narrow" hidden><h2>Đăng nhập</h2>
      <label for="ac-l-tk">Tên đăng nhập</label><input id="ac-l-tk" autocomplete="username" autocapitalize="none" spellcheck="false" required>
      ${pw("ac-l-mk", "Mật khẩu", "current-password")}${keep("ac-l-nho")}
      <button type="submit" class="btn btn-red">Đăng nhập</button><p class="ad-msg" role="status"></p></form>
  </div>
  <div id="ac-panel" hidden>
    <p class="ad-bar"><span>Xin chào <b id="ac-name"></b> (<span id="ac-tk"></span>)</span><button type="button" class="btn btn-line" id="ac-logout">Đăng xuất</button></p>
    <a class="btn btn-navy" id="ac-back" hidden>${icon("arrow-left")} Quay lại trang đang xem</a>
    <div class="ac-stats"><div class="card"><b id="ac-luot">–</b><span>lượt mở khóa còn lại</span></div><div class="card"><b id="ac-dict" class="t"></b><span>từ điển</span></div></div>
    <div class="card"><h2>Nạp tiền</h2>
      <p id="ac-nobank" hidden>Quản trị viên chưa mở nhận tiền. Bạn quay lại sau nhé.</p>
      <div id="ac-packs" hidden><p>Chọn gói:</p>
        ${pay.packs.map((p, i) => `<label class="ac-pack"><input type="radio" name="goi" value="${i}"${i ? "" : " checked"}><b>${p[0]}.000đ</b><span>mở được ${p[1]} bài, xem hết từ điển</span></label>`).join("")}
        <button type="button" class="btn btn-red" id="ac-ask">Tạo mã chuyển khoản</button></div>
      <div id="ac-wait" class="ac-wait" hidden><div id="ac-qr"></div><div>
        <p><span class="badge warn">${icon("clock")} Chờ chuyển khoản và duyệt</span></p>
        <p>Mở ứng dụng ngân hàng, quét mã. Trước khi chuyển, kiểm tra đúng tên người nhận, số tiền và nội dung.</p>
        <p id="ac-tay" class="notice"><span>Mã này <b>chưa có sẵn số tiền và nội dung</b>. Bạn tự nhập đúng hai dòng dưới đây, thiếu nội dung thì không duyệt được.</span></p>
        <dl class="kv"><div class="ac-tk"><dt>Ngân hàng</dt><dd id="ac-bank"></dd></div><div class="ac-tk"><dt>Số tài khoản</dt><dd id="ac-so"></dd></div><div class="ac-tk"><dt>Người nhận</dt><dd id="ac-chu"></dd></div><div><dt>Số tiền</dt><dd id="ac-tien"></dd></div><div><dt>Nội dung (bắt buộc)</dt><dd><span id="ac-ma"></span> <button type="button" class="linklike" id="ac-copy">Sao chép</button></dd></div></dl>
        <p class="small muted">Chuyển xong thì chờ quản trị viên kiểm tra và duyệt. Bạn có thể đóng trang rồi quay lại sau.</p>
        <div class="pay-act"><button type="button" class="btn btn-navy" id="ac-check">Kiểm tra đã duyệt chưa</button><button type="button" class="btn btn-line" id="ac-cancel">Hủy yêu cầu</button></div></div></div>
      <p id="ac-pay-msg" class="ad-msg" role="status"></p></div>
    <div class="card" style="margin-top:22px"><h2>Bài đã mở khóa</h2><ul id="ac-owned" class="ad-list"></ul></div>
    <form id="ac-pw" class="card ad-form ad-narrow" style="margin-top:22px"><h2>Đổi mật khẩu</h2>
      ${pw("ac-pw-old", "Mật khẩu hiện tại", "current-password")}${pw("ac-pw-new", "Mật khẩu mới <small>(ít nhất 6 ký tự)</small>", "new-password")}
      <button type="submit" class="btn btn-line">Đổi mật khẩu</button><p class="ad-msg" role="status"></p></form>
  </div></div></section>`
  }];
}
