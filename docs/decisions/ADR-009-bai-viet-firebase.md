# ADR-009 — Bài viết do quản trị viên đăng, lưu ở Firebase

- Ngày: 2026-12-22 · Trạng thái: **Chấp nhận** (chủ dự án yêu cầu: một tài khoản admin, đăng bài và xóa bài; video dán link YouTube)

## Bối cảnh
Thầy muốn đăng bài ngay trên web. GitHub Pages chỉ phát tệp tĩnh, không có đăng nhập và không nhận dữ liệu.

## Phương án
1. Google Form có sẵn — bài không tự lên web. Loại.
2. Trang quản trị ghi thẳng vào GitHub — admin cần tài khoản GitHub và khóa truy cập có quyền sửa cả web. Loại.
3. Tự thuê máy chủ — tốn tiền và công trông coi. Loại.
4. **Firebase gói Spark** (Authentication + Firestore) — miễn phí, không cần thẻ.

## Quyết định
- Gọi thẳng REST của Firebase (`assets/js/cloud.js`), không thêm thư viện.
- Quyền nằm ở `firebase/firestore.rules`: ai cũng đọc được bài; chỉ UID có trong bộ sưu tập `quan_tri` được đăng và xóa.
  Danh sách này chỉ sửa được trong Firebase Console. Không ghi email hay mật khẩu admin vào repo.
- Đăng nhập bằng tên ngắn `admin`: web tự ghép thành email nội bộ, không cần email thật. Đổi lại, không đặt lại mật khẩu qua thư được.
- Từ v2.6: admin cũng thêm, xóa video YouTube ở Thư viện video (bộ sưu tập `video`, mã tài liệu = mã YouTube để không trùng).
- Không dùng Cloud Storage (bắt buộc gói trả phí). Ảnh thu nhỏ trên máy người đăng, lưu ở bộ sưu tập `anh`, tối đa 6 ảnh/bài.
- `apiKey` trong `data/config.js` là mã nhận dạng công khai của Firebase web, không phải khóa bí mật.
- Phiên đăng nhập chỉ nhớ trong thẻ đang mở, vì máy ở trường thường dùng chung.
- ~~Không có chức năng sửa bài: muốn sửa thì xóa rồi đăng lại.~~ Từ v2.10 sửa được tại chỗ (ADR-013).

## Hệ quả
- Hết hạn mức miễn phí thì chỉ mục Bài viết ngừng tải; phần còn lại của web không bị ảnh hưởng.
- Bài nạp bằng JavaScript nên máy tìm kiếm khó lập chỉ mục từng bài; sitemap chỉ có trang danh sách.
- Người đăng chịu trách nhiệm nội dung: cần sự đồng ý của người trong ảnh (học sinh: cả phụ huynh).
- Bài không nằm trong git: xóa là mất hẳn.
