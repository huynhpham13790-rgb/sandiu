# Hát Soọng Cô của người Sán Dìu ở Nam Hòa

Website số hóa và bảo tồn hát Soọng Cô (Sọng cô) — di sản văn hóa phi vật thể quốc gia (QĐ 3465/QĐ-BVHTTDL, 2015)
của người Sán Dìu ở xã Nam Hòa, tỉnh Thái Nguyên. Tối ưu cho điện thoại.

**Xem trực tuyến:** https://vanhoasoongco.github.io/

| Chức năng | |
|---|---|
| Kho làn điệu | Theo chủ đề và địa phương; mỗi bài một trang: học từng câu, lời 3 cột (chữ gốc – phiên âm – dịch nghĩa), lặp câu, phát chậm |
| Thư viện video | 7 video của nhóm dự án (trên cùng) + 15 video Soọng Cô trên YouTube theo vùng |
| Kho nghệ nhân | Nghệ nhân Nam Hòa theo tư liệu báo chí đã công bố |
| Từ điển mini Sán Dìu – Việt | Tìm không dấu, ví dụ trong lời hát |
| Học đối đáp & trò chơi | Đoán nghĩa, nối đối đáp, văn hóa; thi đội trong tiết Giáo dục địa phương |
| Bản đồ số | Hành trình Soọng Cô & vùng chè Nam Hòa; tham quan 360° đình làng Đồng Chốc |
| Hỏi đáp & trợ lý | Trả lời từ dữ liệu có nguồn, không bịa |
| Góc đóng góp, QR & học liệu in | Google Form; mã QR tới từng trang; tập lời hát, từ điển, phiếu trắc nghiệm, poster |

## Chạy tại máy
Cần Node.js ≥ 20 (không cần cài gói). Trang được **dựng sẵn** từ `data/` thành thư mục `_site/` (ADR-004):
```
npm start         # dựng _site/ rồi chạy http://localhost:8080/
npm test          # dựng + kiểm tra dữ liệu, hàm, SEO/liên kết, tài liệu
```
Kiểm thử đầu-cuối: mở `http://localhost:8080/tests/e2e.html`.
Mỗi lần đẩy lên nhánh `main`, GitHub Actions (`.github/workflows/pages.yml`) tự kiểm thử, dựng và đăng lên GitHub Pages.

## Cập nhật nội dung
Xem [`docs/content-guide.md`](docs/content-guide.md) (gắn Google Form, thêm bản ghi, thêm bài, tọa độ).
Những gì còn thiếu: [`docs/content-status.md`](docs/content-status.md).

## Tài liệu
[Yêu cầu](docs/requirements.md) · [Kế hoạch](docs/plan.md) · [Kiến trúc](docs/architecture.md) · [Bản đồ module](docs/module-map.md) ·
[Hợp đồng dữ liệu](docs/contracts/data.md) · [Kiểm thử](docs/testing.md) · [Truy vết](docs/rtm.md) · [Quyết định](docs/decisions/) · [Sổ tay](docs/dev-book.md)

## Nguồn & giấy phép
Nội dung lời hát, tri thức trích từ các nguồn đã công bố, ghi rõ ở trang **Nguồn** của web (`data/sources.js`).
Ảnh: Wikimedia Commons (CC0, CC BY-SA — tác giả ghi dưới từng ảnh và ở trang Nguồn). Video: nhúng từ YouTube, bản quyền thuộc kênh đăng.
Giấy phép mã nguồn: chủ dự án chưa chọn. Thư viện: Leaflet (BSD-2), qrcode-generator (MIT), Lucide (ISC). Bản đồ © OpenStreetMap contributors.
