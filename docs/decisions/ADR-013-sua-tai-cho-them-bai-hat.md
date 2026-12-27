# ADR-013 — Sửa bài tại chỗ, thêm bài hát ở trang quản trị

- Ngày: 2026-12-27 · Trạng thái: **Chấp nhận** (chủ dự án yêu cầu: thêm bài ở Kho làn điệu, sửa bài đã đăng mà không phải xóa đăng lại, admin xem được hết)

## Bối cảnh
Thêm hay sửa bài hát trước đây phải sửa `data/songs.js` rồi đẩy mã lên GitHub, thầy không tự làm được. Bài viết và video thì chỉ đăng, xóa (ADR-009).

## Phương án
1. Trang quản trị ghi thẳng vào GitHub — admin phải giữ khóa có quyền sửa cả web. Loại.
2. Chuyển cả 10 bài sang Firestore — mất bản dựng sẵn cho máy tìm kiếm; Firebase lỗi là mất Kho làn điệu. Loại.
3. **Giữ 10 bài trong repo, bài mới và bản sửa nằm ở Firestore, trình duyệt ghép vào trang dựng sẵn.**

## Quyết định
- Bài mới: `lan_dieu/{id}` với `goc: 0`, xem ở `bai-hat/?id=<id>`. Bản sửa của bài có sẵn: cùng `id`, `goc: 1`, đè lên trang dựng sẵn; xóa bản sửa là về bản gốc.
- Một bộ vẽ HTML dùng chung cho lúc dựng và trình duyệt (`assets/js/song-view.js`), để hai nơi không lệch nhau. Mọi chữ do admin nhập đều được thoát HTML.
- Bản ghi âm tối đa 6 MB, cắt mẩu 700.000 byte vào `am/{id}-{n}`. Không dùng Cloud Storage vì bắt buộc gói trả phí.
- Khớp lời ngay trong trang: phát bản ghi, bấm nút khi bắt đầu mỗi câu. Quy tắc mốc giống ADR-012.
- Sửa dùng `updateMask` và điều kiện `updateTime`: hai người cùng sửa thì người lưu sau được báo, không đè mất bài của nhau. Ngày đăng giữ nguyên, thêm `sua`.
- Nguồn lời là ô bắt buộc (ADR-003); chữ gốc phục dựng có ô đánh dấu riêng (ADR-006). Bài hiện nhãn "Quản trị viên đăng" hoặc "Quản trị viên đã chỉnh sửa".
- Admin không bị chặn nghe thử, xem hết lời và từ điển (bổ sung ADR-011). Đây là khóa phía giao diện, giống các khóa khác của ADR-011.

## Hệ quả
- Bài mới không có trong sitemap, trò chơi, ví dụ của từ điển và bản in. Muốn có thì chép vào `data/songs.js`.
- Máy tìm kiếm và người tắt JavaScript vẫn thấy bản gốc của bài đã sửa. Trang bài đã sửa ẩn nút in vì bản in lấy từ bản gốc.
- Firebase ngừng hoặc hết hạn mức: 10 bài gốc vẫn chạy, bài mới tạm không hiện.
- Mỗi lần mở bài có bản ghi đăng lên tốn tối đa 9 lượt đọc Firestore (hạn mức 50.000 lượt/ngày).
- Bài và bản ghi không nằm trong git: xóa là mất hẳn. Phải đăng luật mới ở Firebase Console thì thêm, sửa mới chạy.
