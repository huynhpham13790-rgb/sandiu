# ADR-012 — Bản ghi chỉ có phần đầu bài

- Ngày: 2026-12-26 · Trạng thái: **Chấp nhận** · Sửa quy tắc mốc `t` trong `docs/contracts/data.md`

## Bối cảnh
Chủ dự án gửi bản ghi cho bài 3–10. Bản ghi "Hát chào đón hai họ" chỉ có 4 câu Họ nhà gái, chưa có 4 câu Họ nhà trai đáp.
Quy tắc cũ bắt `t` có cho tất cả câu hoặc không câu nào; bỏ hết `t` thì trình phát chia đều 28 giây cho 8 câu, lời sáng sai.

## Phương án
1. Tách thành hai bài: đổi `id`, mất cặp đối đáp trong trò chơi. Loại.
2. Bịa mốc cho 4 câu sau: sai sự thật. Loại.
3. **Chọn:** cho phép các câu cuối không có `t`, chỉ khi bài có `media` và chỗ dừng trùng cuối một phần (`parts`).

## Hệ quả
- `SD.playerTiming.compute` trả `start = end = Infinity` cho câu chưa có giọng; bấm vào thì báo "chưa có trong bản ghi".
- Trang bài tự hiện ghi chú phần nào chưa có giọng hát. Có bản ghi đủ thì thêm `t`, ghi chú tự mất.
- Bản ghi lỗi tải: chạy theo nhịp đủ mọi câu như trước.
