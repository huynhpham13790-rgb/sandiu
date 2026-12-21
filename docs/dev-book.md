# Sổ tay phát triển — đã thử gì, vì sao chọn hướng hiện tại

- **2026-12-21 · Nghiên cứu nội dung.** Tìm được 1 bài Soọng cô Nam Hòa có phiên âm + dịch (QĐND 2025), 6 bài Lục Ngạn (bài nghiên cứu ĐHSP TN),
  3 trích đoạn đám cưới/giao duyên (Lý Hải Ninh). Không có bản ghi, chữ gốc, tọa độ xóm, dữ liệu chè. Xác minh QĐ 3465/QĐ-BVHTTDL từ văn bản gốc;
  xác minh xã Nam Hòa mới = Nam Hòa + Cây Thị (NQ 1683). Một trích đoạn "khai hoa tửu" bị loại vì 3 câu phiên âm ↔ 4 câu dịch, không gióng hàng được.
- **Rust/WASM?** Người dùng hỏi viết bằng Rust để tối ưu hiệu năng → phân tích: web tĩnh, tải lần đầu mới là nút thắt; WASM nặng hơn. Người dùng chọn giữ JS (ADR-001).
- **Trợ lý trả lời nhầm câu ngoài phạm vi** ("thời tiết Hà Nội ngày mai" → mục "mai một"). Thêm điều kiện độ phủ từ và chỉ tính
  điểm khóa từ từ khóa/câu hỏi mẫu. Phát hiện từ dừng sau khi bỏ dấu trùng từ có nghĩa (`dau`=dâu, `vay`=váy, `trong`=trống, `the`=thể) → rút gọn danh sách.
- **Leaflet `_leaflet_pos`** khi rời trang bản đồ lúc đang zoom: `map.stop()` không hủy bộ hẹn giờ kết thúc zoom → gỡ bản đồ trễ 400ms. Có ca hồi quy trong e2e.
- **Tự phát âm thanh** bị Chrome chặn khi không có thao tác người dùng (kể cả tắt tiếng trong iframe) → e2e kiểm tra đồng bộ bằng tua `currentTime`;
  phát thật kiểm thử tay bằng cú bấm thật (TC-M03, đạt).
- **Máy chủ thử** `python -m http.server` khiến Chrome dùng JS cũ trong cache → dùng máy chủ gửi `Cache-Control: no-store` khi kiểm thử (`npm run serve`).
