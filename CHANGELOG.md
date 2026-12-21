# Nhật ký thay đổi

## [1.0.0] — 2026-12-21
Phiên bản đầu tiên, đủ 9 chức năng trong `note sản phẩm.docx`.

### Thêm
- Trang chủ, kho làn điệu theo 4 chủ đề (10 bài có nguồn), trình phát lời 3 cột (chữ gốc – phiên âm – dịch nghĩa),
  chạy được với bản ghi thật (đồng bộ mốc `t`) hoặc chạy lời theo nhịp khi chưa có bản ghi (REQ-01..03).
- Từ điển mini 30 mục, tìm không dấu, tự lấy ví dụ trong lời hát, đọc bằng giọng máy (REQ-04).
- Trò chơi: đoán nghĩa câu hát, nối đối đáp/chặng hát/từ vựng, văn hóa Sán Dìu (20 câu), thử thách tổng hợp, thi đội 2–4 nhóm (REQ-05).
- Bản đồ "Hành trình Soọng Cô & Vùng chè Nam Hòa" (Leaflet + OSM), ghim minh họa có cảnh báo (REQ-06).
- Trợ lý hỏi đáp chạy ngay trên trình duyệt, 25 mục tri thức có nguồn, từ chối câu ngoài phạm vi (REQ-07, ADR-002).
- Góc đóng góp nhúng Google Form (REQ-08); mã QR tải PNG + 4 học liệu in (lời hát, từ điển, phiếu trắc nghiệm, poster QR) (REQ-09).
- Trang nguồn & trạng thái nội dung (REQ-11); công cụ giáo viên `tools/dong-bo-loi.html`.
- Tài liệu: yêu cầu, kế hoạch, kiến trúc, bản đồ module, hợp đồng dữ liệu, kiểm thử, RTM, 3 ADR, sổ tay, hướng dẫn nội dung.
- Kiểm thử: `npm test` (dữ liệu 13 + đơn vị 48 + tài liệu 18 ca) và `tests/e2e.html` (37 ca trên Chrome, khung 390px).

### Sửa (phát hiện khi kiểm thử)
- README không còn hứa chạy bằng cách mở trực tiếp `index.html` (chưa kiểm thử); bỏ ghi giấy phép MIT (chủ dự án chưa chọn).
- Trợ lý trả lời nhầm câu ngoài phạm vi; từ dừng trùng từ có nghĩa sau khi bỏ dấu.
- Lỗi Leaflet `_leaflet_pos` khi rời trang bản đồ lúc đang thu phóng.
- Tên tệp ghi âm có dấu tiếng Việt trong công cụ giáo viên chưa được bỏ dấu.
- Nhãn nút bật/tắt cột rút gọn cho vừa màn hình điện thoại.

### Kết quả kiểm thử
- `npm test`: tất cả đạt. `tests/e2e.html` trên Chrome: 37/37 đạt, không lỗi JavaScript.
- Kiểm thử tay: phát bản ghi thật (TC-M03) và công cụ đồng bộ (TC-M04) đạt.
- Đã bật GitHub Pages (nhánh `main`, thư mục gốc) → https://huynhpham13790-rgb.github.io/sandiu/ ; e2e trên bản thật 37/37 đạt (TC-M07).
- Chưa kiểm thử: quét QR bằng điện thoại thật (TC-M06), mở trực tiếp từ `file://`.
