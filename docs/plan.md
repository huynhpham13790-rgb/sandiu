# Phân tích & Kế hoạch xây dựng

## 1. Phân tích tài liệu yêu cầu (`note sản phẩm.docx`)

File Word liệt kê 9 chức năng thuộc 3 nhóm + 1 ghi chú kỹ thuật (tối ưu điện thoại). Đây là sản phẩm
dự thi/giáo dục địa phương: người xem chính là **ban giám khảo (quét QR trên điện thoại)**, **giáo viên –
học sinh (dùng trong tiết học)**, **người dân & du khách**. Vì vậy ưu tiên: mở nhanh trên di động, không
cần đăng nhập, không cần mạng mạnh, nội dung đáng tin cậy và có nguồn.

## 2. Kết quả nghiên cứu nội dung (12/2026)

| Chủ đề | Phát hiện | Nguồn |
|---|---|---|
| Di sản | "Hát Sọong cô của người Sán Dìu", huyện Đồng Hỷ — QĐ 3465/QĐ-BVHTTDL 13/10/2015 | hethongphapluat.com (văn bản QĐ) |
| Địa danh | Xã Nam Hòa mới = Cây Thị + Nam Hòa (NQ 1683/NQ-UBTVQH15, hiệu lực 01/7/2025), không còn cấp huyện | tapchicongthuong.vn, guland.vn |
| Ý nghĩa | "Soọng" = hát, "Cô" = ca; thể thất ngôn tứ tuyệt, ghi bằng chữ Hán/Nôm Sán Dìu; hát đối đáp không nhạc đệm | Cổng TTĐT xã Nam Hòa; QĐND 25/5/2025 |
| Nghệ nhân Nam Hòa | Trịnh Ngọc Thông (1943, CLB xóm Na Quán), Miêu Thị Nguyệt (1942), Vi Thị Tranh (xóm Chí Son), Hoàng Văn Phúc (CN CLB xã, 2023) | QĐND; Cổng TTĐT xã Nam Hòa |
| Truyền dạy | Lớp 22–29/8/2023 tại xóm Bờ Suối, 35 học viên | Báo Thái Nguyên |
| Lời hát có phiên âm + dịch | 1 bài Nam Hòa (nghệ nhân Trịnh Ngọc Thông); 6 bài Lục Ngạn – Bắc Giang (bài nghiên cứu ĐHSP Thái Nguyên); 4 trích đoạn (Lý Hải Ninh) | xem `data/sources.js` |
| Vùng chè Nam Hòa | **Chưa tìm thấy nguồn công khai** về nương chè cụ thể ở Nam Hòa | — |
| Tọa độ xóm | OpenStreetMap chỉ có trung tâm xã (21.6117, 105.9173); **không có tọa độ các xóm** | Nominatim/Overpass |

**Kết luận quan trọng:** không có bản ghi âm, không có lời bằng chữ gốc (Hán Nôm), không có tọa độ xóm,
không có dữ liệu chè. ⇒ Web phải **chạy tốt với dữ liệu thiếu**, ghi rõ trạng thái, và giúp giáo viên
**bổ sung dễ dàng** (công cụ đồng bộ lời, hướng dẫn nội dung). **Không tự sáng tác lời tiếng Sán Dìu.**

## 3. Kiến trúc chọn (chi tiết ở `architecture.md`, lý do ở `decisions/`)

- Web tĩnh HTML/CSS/JS thuần, không bước build → GitHub Pages (ADR-001).
- Dữ liệu tách riêng trong `data/*.js` có `source` + `status` (ADR-003).
- Trợ lý AI chạy tại trình duyệt, truy hồi trên kho tri thức có nguồn (ADR-002).
- Leaflet + QR vendored, đường dẫn tương đối (chạy dưới `/sandiu/`).

## 4. Kế hoạch theo lát cắt (mỗi lát có tiêu chí chấp nhận trong `requirements.md`)

| # | Lát cắt | REQ | Trạng thái |
|---|---|---|---|
| 0 | Kế hoạch, yêu cầu, ADR, khung tài liệu | REQ-13 | ✅ |
| 1 | Khung ứng dụng: router hash, điều hướng di động, giao diện | REQ-10, REQ-12 | ✅ |
| 2 | Dữ liệu có nguồn: bài hát, từ điển, quiz, địa điểm, tri thức | REQ-11 | ✅ |
| 3 | Trang chủ + Kho làn điệu + Trình phát 3 cột | REQ-01..03 | ✅ |
| 4 | Từ điển mini | REQ-04 | ✅ |
| 5 | Trò chơi / Quiz (3 dạng + thi đội) | REQ-05 | ✅ |
| 6 | Bản đồ số | REQ-06 | ✅ |
| 7 | Trợ lý AI mini | REQ-07 | ✅ |
| 8 | Đóng góp (Google Form) + QR & học liệu in | REQ-08, REQ-09 | ✅ |
| 9 | Công cụ giáo viên: đồng bộ lời với bản ghi | REQ-03 | ✅ |
| 10 | Kiểm thử tự động + kiểm thử thủ công trên Chrome (cả đường dẫn `/sandiu/`) | tất cả | ✅ |
| 11 | Đẩy lên GitHub + GitHub Pages | REQ-12 | ✅ |

## 4b. Phiên bản 2 — làm lại giao diện, SEO, media thật (21/12/2026)

**Phản hồi:** giao diện xấu/chán, chưa chuẩn SEO, icon emoji "giống AI", chưa có ảnh/giọng/vị trí thật,
màn hình lớn bị trống hai bên; trang mẫu của thầy làm chuẩn tối thiểu.

**Phân tích trang mẫu:** (1) trang chủ kiểu cổng di sản — ảnh nền toàn chiều rộng, tiêu đề chữ có chân, dải họa tiết thổ cẩm,
thẻ nội dung có ảnh; (2) trang học bài — thanh bên chàm (Chủ đề / Địa phương / Tư liệu), breadcrumb, tiêu đề lớn + dòng thông tin
(điệu, thể thơ, địa phương, nghệ nhân), các tab, bảng 3 cột có câu đang học tô vàng, nút "Nghe lại câu / Lặp lại câu / Phát âm chậm",
thanh phát nhạc cố định đáy trang. **Lưu ý:** ảnh người trong mẫu nhiều khả năng do AI tạo và các dòng chữ Hán trong mẫu chưa rõ nguồn
→ chỉ học bố cục, không chép nội dung (ADR-003, ADR-005).

| # | Lát cắt | REQ | Trạng thái |
|---|---|---|---|
| 2.0 | Nghiên cứu ảnh có giấy phép, video thật, tọa độ thật; ADR-004, ADR-005; REQ-14..17 | REQ-14..17 | ✅ |
| 2.1 | Bộ dựng trang tĩnh `scripts/build.mjs`, khung trang, hệ thiết kế (màu, chữ, họa tiết, logo, icon Lucide) | REQ-14, REQ-15 | ✅ |
| 2.2 | Trang chủ kiểu cổng di sản | REQ-01, REQ-15 | ✅ |
| 2.3 | Kho làn điệu + trang chủ đề + trang bài hát (tab, bảng 3 cột, thanh phát cố định, đồng bộ video) | REQ-02, REQ-03 | ✅ |
| 2.4 | Thư viện ghi âm + Kho nghệ nhân | REQ-16, REQ-17 | ✅ |
| 2.5 | Từ điển, Học đối đáp, Bản đồ, Hỏi đáp, Đóng góp, Học liệu, Nguồn — giao diện mới | REQ-04..09, REQ-11 | ✅ |
| 2.6 | Đưa media thật vào (ảnh WebP + ghi công, video nhúng, tọa độ) | REQ-16 | ✅ |
| 2.7 | SEO: JSON-LD, sitemap, robots, 404, meta từng trang | REQ-14 | ✅ |
| 2.8 | Kiểm thử: Node + e2e trên `_site` + xem bằng mắt ở 390px / 1440px / 2560px trên Chrome | tất cả | ✅ |
| 2.9 | GitHub Actions triển khai, cập nhật tài liệu, đẩy lên | REQ-12, REQ-13 | ✅ |

## 5. Việc cần người dùng (giáo viên) bổ sung
Xem `content-status.md` — danh sách nội dung còn thiếu và cách bổ sung.
