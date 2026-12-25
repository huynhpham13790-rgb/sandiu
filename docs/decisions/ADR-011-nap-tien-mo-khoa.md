# ADR-011 — Nghe thử, nạp tiền rồi mở khóa

- Ngày: 2026-12-25 · Trạng thái: **Chấp nhận** (thầy yêu cầu; chủ dự án xác nhận 25/12)

## Bối cảnh
Thầy muốn bản ghi âm, video của nhóm và từ điển chỉ xem ở mức thử; nghe cả bài hoặc tải về thì chuyển khoản: 10.000đ được 2 bài,
20.000đ được 5 bài; admin duyệt. Chủ dự án nói rõ đây là bản giới thiệu, video YouTube không khóa, tệp trên GitHub giữ nguyên.

## Phương án
1. Cổng thanh toán tự động — cần giấy tờ kinh doanh và máy chủ nhận thông báo. Loại.
2. Chuyển tệp vào kho riêng tư rồi chỉ phát cho người đã mở — khóa chặt hơn, nhưng tốn hạn mức Firebase miễn phí và bản cũ vẫn còn trong lịch sử git. Chủ dự án không cần. Loại.
3. **Khóa ở giao diện, lượt mở khóa do luật Firestore giữ, admin duyệt tay.** Chọn.

## Quyết định
- **Khóa mềm:** tệp mp3, mp4 vẫn công khai trên GitHub. Người biết kỹ thuật vẫn lấy được. Đây là lựa chọn của chủ dự án.
- **Lượt thì chắc:** `firebase/firestore.rules` chỉ cho lượt tăng khi admin duyệt đúng một yêu cầu đang chờ (cộng lượt và xóa yêu cầu trong cùng một lần ghi);
  khách chỉ trừ được đúng 1 lượt cho đúng 1 bài mới. Gói (10 → 2, 20 → 5) ghi trong cả luật và `data/config.js`.
- 1 lượt = 1 bài hát (cả lời và bản ghi nếu có) hoặc 1 video; mở rồi thì nghe, xem, tải không giới hạn. Nạp gói bất kỳ thì xem hết từ điển.
- Miễn phí: video YouTube (của người khác), **2 câu đầu** mỗi bài hát, trò chơi, bản đồ, bài viết. Các câu sau được làm mờ (chủ dự án chốt 25/12).
- **Mã QR nhận tiền** là ảnh `assets/img/nap-tien/qr.webp` do chủ dự án gửi và yêu cầu dùng trên web (25/12): ngoại lệ có chủ ý của quy tắc 4 trong `CLAUDE.md`,
  vì ảnh có tên và số tài khoản, ai cũng xem được. Gỡ: xóa ảnh, đặt `pay.qrImage: ""`; bản cũ vẫn còn trong lịch sử git.
- Muốn mã có sẵn số tiền và nội dung: admin nhập số tài khoản ở `quan-tri/`, lưu ở `cai_dat/ngan_hang`, chỉ người đã đăng nhập đọc được.
  Vì ai cũng đăng ký được nên vẫn phải coi là công khai; chỉ nhập khi chủ tài khoản đồng ý.
- Khi đó mã VietQR tạo ngay trên máy khách (`SD.pay.vietqr`), có sẵn số tiền và nội dung `SC` + 6 số để admin đối chiếu. Không gửi gì cho dịch vụ ngoài.
- Khách đăng ký bằng tên đăng nhập + mật khẩu, không thu email hay số điện thoại. Đổi lại: quên mật khẩu thì không lấy lại được.
- Phiên của khách chỉ nhớ trong thẻ, trừ khi tự chọn "Nhớ trên máy này".

## Hệ quả
- `pay.enabled: false` trong `data/config.js` → mọi thứ miễn phí trở lại; dữ liệu lượt vẫn còn.
- Đổi `id` của bài hoặc video đã bán thì người mua mất quyền mở bài đó.
- Khách quên mật khẩu: đăng ký tài khoản mới, tạo yêu cầu cùng gói, admin đối chiếu sổ rồi duyệt mà không cần chuyển tiền lại.
- Cần có sự đồng ý của người hát và người trong video cho việc thu tiền (học sinh: cả phụ huynh); thầy cần hỏi về quy định thu tiền, thuế.
