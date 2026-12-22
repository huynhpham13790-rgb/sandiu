# ADR-007 — Ảnh, video của nhóm dự án lưu thẳng trong web

- Ngày: 2026-12-22 · Trạng thái: **Chấp nhận** (theo yêu cầu của thầy hướng dẫn) · Bổ sung ADR-005

## Bối cảnh
ADR-005 chỉ cho nhúng video YouTube và dùng ảnh giấy phép tự do, vì khi đó chưa có tư liệu riêng. Ngày 22/12/2026 thầy gửi 7 video
và 4 ảnh nhóm tự quay/chụp với bà con, yêu cầu đưa video lên **trên cùng** Thư viện video và thay ảnh ở trang chủ, các tab.

## Phương án
1. Đăng lên YouTube rồi nhúng — cần tài khoản của nhóm, video hiện kèm gợi ý video khác.
2. **Lưu trong repo, phát bằng thẻ `<video>`** — chạy ngay, không quảng cáo; đổi lại repo nặng thêm ~52 MB.

## Quyết định
- Chọn phương án 2. Dữ liệu ở `SD.teamVideos`, tách khỏi `SD.videos` (YouTube). Mỗi tệp < 25 MB, H.264 720p, `+faststart`,
  đã xóa siêu dữ liệu; `preload="none"` nên chỉ tải khi người xem bấm.
- Ảnh/khung hình của nhóm trong `SD.photos` có `own: true`: ghi tác giả "Nhóm dự án", **không** gắn giấy phép tự do.
- Tên video theo đúng lời thầy ghi; video thầy chưa ghi chú chỉ tả điều nhìn thấy. Không nêu tên người trong ảnh, video.
- Video YouTube và ảnh của người khác vẫn theo ADR-005.

## Hệ quả
- Ảnh, video có mặt học sinh và bà con được công khai, nằm trong lịch sử git: nhóm phải có sự đồng ý của người trong hình (với học sinh: cả phụ huynh).
  Ai yêu cầu gỡ thì gỡ khỏi `data/media.js` và xóa tệp; muốn xóa hẳn khỏi lịch sử phải viết lại lịch sử git.
- Nếu sau này nhiều video (tổng > 500 MB) thì chuyển sang YouTube, vì GitHub Pages giới hạn khoảng 1 GB.
