# ADR-002: Trợ lý AI mini chạy tại trình duyệt (truy hồi tri thức), không gọi API trực tuyến

- Ngày: 2026-12-21 · Trạng thái: Chấp nhận

## Bối cảnh
Yêu cầu: "khung chat nhỏ nạp sẵn dữ liệu chuẩn". Repo công khai + web tĩnh ⇒ không thể giấu khóa API.
Mô hình ngôn ngữ trực tuyến có thể "bịa" thông tin văn hóa — rủi ro với nội dung giáo dục.

## Phương án
1. Gọi API LLM trực tiếp từ trình duyệt — lộ khóa, tốn phí, có thể bịa.
2. Máy chủ trung gian (Cloudflare Worker…) — cần tài khoản/hạ tầng, ngoài phạm vi.
3. **Truy hồi tại chỗ**: kho tri thức `data/knowledge.js` (mỗi mục có nguồn) + so khớp từ khóa không dấu,
   chấm điểm TF‑IDF đơn giản + gợi ý câu hỏi; không khớp → trả lời "chưa có dữ liệu".

## Quyết định
Chọn (3). Câu trả lời luôn kèm nguồn. Có thể nâng cấp lên (2) sau mà giữ nguyên giao diện chat
(hàm `SD.assistant.answer()` là điểm thay thế duy nhất).

## Hệ quả
+ Miễn phí, chạy offline, không bịa. − Chỉ trả lời được trong phạm vi kho tri thức; cần bổ sung mục mới khi có câu hỏi hay gặp.
