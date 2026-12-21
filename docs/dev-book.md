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
- **2026-12-21 · Phản hồi bản 1.0** ("nhìn xấu, chán, chưa chuẩn SEO, icon giống AI, chưa có ảnh/giọng/vị trí thật", màn hình rộng bỏ trống hai bên;
  thầy gửi 2 ảnh mẫu). → ADR-004 (dựng sẵn nhiều trang cho SEO), ADR-005 (media thật có giấy phép, bỏ emoji → Lucide), khung giãn 84vw trên màn hình ≥ 1700px.
  Ảnh mẫu của thầy có vẻ do AI tạo và có chữ Hán chưa kiểm chứng → **làm theo bố cục, không chép ảnh/chữ**.
- **Ảnh thật:** tìm trên Wikimedia Commons, Flickr, Unsplash, Pexels — không có ảnh tự do nào chụp Soọng Cô/người Sán Dìu Nam Hòa
  (một ảnh trong thể loại "San Diu people" thực ra là trẻ em Tày → không dùng). Dùng ảnh vùng chè/cảnh quan Thái Nguyên, ghi rõ nơi chụp.
- **Giọng thật:** không có bản ghi giấy phép tự do → nhúng video YouTube công khai (chế độ không cookie, chỉ nạp khi bấm). 16 video, kiểm tra oEmbed; sau đó xem khung hình 25/50/75% của từng video → bỏ 1 video chỉ là trình chiếu ảnh/chữ (còn 15), viết lại mô tả chỉ theo tiêu đề/mô tả kênh vì chưa nghe hết.
  Video tiêu đề có tên chủ nhà riêng → không đưa vào.
- **Tọa độ:** OSM không có điểm xóm nào trong xã Nam Hòa. Vị trí nhà văn hóa Na Quán/Chí Son tìm được qua tìm kiếm Google Maps không chính thức → giữ lại,
  chờ người dùng xác nhận thủ công trước khi đưa lên repo công khai.
- **Tràn ngang ở 1141–1300px và 1440px** (thanh menu trên quá dài) — e2e phát hiện. Đổi điểm chuyển sang menu điện thoại thành 1300px; ô tìm co giãn; nút trợ lý chỉ còn biểu tượng dưới 1580px.
- **Video ở trang chủ không bấm được** — `video.js` chỉ được nạp ở trang ghi âm/bài hát → nạp ở mọi trang (một lần).

## 2026-12-21 — Tìm chữ gốc, gắn Google Form
- **Chữ gốc (Hán Nôm Sán Dìu):** người dùng nhờ tìm. Đã kiểm tra S2, S5 (cả PDF 6 trang của bài nghiên cứu), S6, các bài báo VOV4, Báo Quảng Ninh,
  Nhân Dân, Wikimedia Commons, tìm bằng tiếng Việt – Trung – Anh: chỉ có phiên âm La-tinh + dịch nghĩa; sách chép tay chữ Hán có thật (nghệ nhân Diệp
  Minh Tài sao chép >300 cuốn, bà Miêu Thị Nguyệt chép ~7.000 bài) nhưng chưa số hóa công khai. **Không** tự chuyển phiên âm sang chữ Hán (ADR-003) —
  dù tiếng Sán Dìu gần tiếng Quảng Đông, một âm có nhiều chữ Hán, đoán sẽ sai. Thay vào đó: thêm lời giải thích dưới bảng lời và lựa chọn
  "Chữ gốc" trong Google Form.
- **Google Form:** tạo trong tài khoản Google của người dùng theo yêu cầu, 11 câu hỏi; không dùng câu hỏi "Tải tệp lên" vì nó bắt người gửi đăng nhập
  Google và đổ tệp vào Drive của chủ biểu mẫu — thay bằng ô dán link. Không thu thập email; số điện thoại/Zalo là tùy chọn, ghi rõ không đăng công khai.
