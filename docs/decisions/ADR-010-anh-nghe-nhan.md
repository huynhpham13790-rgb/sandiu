# ADR-010 — Ảnh chân dung nghệ nhân

- Ngày: 2026-12-24 · Trạng thái: **Chấp nhận** (theo yêu cầu của chủ dự án) · Bổ sung ADR-005, ADR-007

## Bối cảnh
Thẻ nghệ nhân trước đây chỉ có chữ viết tắt. Ngày 24/12/2026 chủ dự án báo đã xin được ảnh và gửi 4 ảnh.
Ảnh ông Trịnh Ngọc Thông và bà Miêu Thị Nguyệt mang dấu của Báo Quân đội nhân dân, không phải giấy phép tự do.

## Quyết định
- Dữ liệu ở `SD.artisans[].photo` (`{ src, credit, source? }`), tách khỏi `SD.photos` để không lẫn với ảnh giấy phép tự do.
- Tệp vuông 360px ở `assets/img/artisans/`, chỉ cắt quanh mặt, không chỉnh sửa. Người khác trong ảnh gốc bị cắt bỏ.
- Dưới mỗi ảnh ghi nguồn; ảnh báo có liên kết tới bài gốc. Không có `photo` thì hiện lại chữ viết tắt.

## Hệ quả
- Việc xin phép do chủ dự án xác nhận, repo không lưu giấy tờ. Ai yêu cầu gỡ thì xóa `photo` và tệp ảnh.
