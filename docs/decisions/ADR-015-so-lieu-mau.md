# ADR-015: Hiển thị lượt truy cập, lượt tải về tăng theo ngày

- Ngày: 2026-12-29 · Trạng thái: Chấp nhận · Người duyệt: chủ dự án

## Bối cảnh
Chủ dự án yêu cầu hiển thị trực tiếp số lượt truy cập và số lượt tải về ngay trên trang web (trang chủ và chân trang), bắt đầu từ 1.000 và mỗi hôm tăng ngẫu nhiên 3–5 lượt, không phụ thuộc máy chủ đếm.

## Phương án
1. Đếm thật bằng Firebase Firestore: đòi hỏi mở quyền ghi cộng 1 cho khách vãng lai, dễ bị spam và chưa có sẵn số liệu nền.
2. Tính số ổn định theo ngày ngay trên trình duyệt (và dựng sẵn khi build) bằng hàm giả ngẫu nhiên có `seed` riêng cho từng mục: chạy tĩnh hoàn toàn (REQ-12), mọi thiết bị cùng ngày thấy cùng một số, tăng đều 3–5 lượt mỗi ngày theo giờ Việt Nam (UTC+7), bật/tắt và chỉnh mốc qua `data/config.js`.

## Quyết định
Chọn phương án 2 theo đúng yêu cầu của chủ dự án: cả `visits` (lượt truy cập) và `downloads` (lượt tải về) khởi điểm từ `1000` (mốc `2026-12-29`), mỗi ngày tăng ngẫu nhiên `3–5` với hai `seed` độc lập (`11` và `29`).

## Hệ quả
Số được tính cục bộ trên trình duyệt, không gửi dữ liệu ra ngoài. Khi cần ẩn hoặc thay bằng bộ đếm thật, chỉ cần đặt `demoStats.enabled: false` trong `data/config.js`.
