# ADR-014 — Tham quan 360° đình làng trong trang Bản đồ

- Ngày: 2026-12-28 · Trạng thái: **Chấp nhận** (thầy hướng dẫn chọn đặt ở tab Bản đồ) · Bổ sung ADR-007

## Bối cảnh
Chủ dự án gửi một tệp HTML 48 MB (4 ảnh toàn cảnh 8704×4352 đóng gói cùng công cụ soạn tour) và một video thuyết minh 50 giây về đình làng Đồng Chốc.

## Phương án
1. Nhúng nguyên tệp HTML bằng iframe: khách phải tải 48 MB, thấy cả nút soạn thảo, ảnh còn siêu dữ liệu máy chụp. Loại.
2. Thư viện ngoài (Pannellum, Photo Sphere Viewer): thêm phụ thuộc cho một việc nhỏ. Loại.
3. **Chọn:** tách ảnh và vị trí nút từ tệp gốc, tự vẽ bằng WebGL2 trong `assets/js/pages/tour360.js` (không thư viện).

## Quyết định
- Dữ liệu ở `SD.tours` trong `data/places.js`; địa điểm trên bản đồ trỏ tới bằng trường `tour`.
- Mỗi cảnh có 3 cỡ: 4096px (0,7–1,5 MB, tải khi bấm), 8192px (1,5–4,4 MB, chỉ màn hình từ 1000px, đủ bộ nhớ, không tiết kiệm dữ liệu) và ảnh nhỏ. Chưa bấm "Bắt đầu tham quan" thì không tải.
- Phần tham quan đứng ngay sau ảnh đầu trang, trước bản đồ (chủ dự án yêu cầu 28/12: để dưới cùng thì ít người lướt tới). Nút "Xem bản đồ" ở đầu trang cho người chỉ cần bản đồ.
- Nhãn "đền" trong tệp gốc đổi thành "đình" cho đúng tên nơi này; nút để trống tên đặt là "Sang gian bên".
- Bảng ghi họ tên, số tiền công đức trong đình được **làm mờ**, vì ảnh gốc phóng to đọc được từng người. Trang có ghi chú điều này.
- Video và tour xem miễn phí, không áp dụng nghe thử (ADR-011): đây là phần giới thiệu quê hương, không phải bài hát.
- Ghim đình đặt theo nhà văn hóa xóm Đồng Chốc trên Google Maps, `status: "minh-hoa"`: chưa tìm được vị trí đình có nguồn.

- Thầy muốn nghe thuyết minh ngay trong khung tham quan (28/12): tách tiếng của video thành MP3, phát khi bấm "Bắt đầu tham quan". Không gắn giọng với từng cảnh, vì lời đọc liền một mạch 50 giây, người xem đi nhanh chậm khác nhau.

## Hệ quả
- Repo nặng thêm khoảng 24 MB. Thêm nơi khác: xem `docs/content-guide.md` mục 5b.
- Máy không có WebGL2 xem ảnh trải phẳng, kéo ngang; đổi cảnh bằng dải ảnh nhỏ.
