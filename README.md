# Hát Soọng Cô của người Sán Dìu ở Nam Hòa

Website số hóa và bảo tồn hát Soọng Cô (Sọng cô) — di sản văn hóa phi vật thể quốc gia (QĐ 3465/QĐ-BVHTTDL, 2015)
của người Sán Dìu ở xã Nam Hòa, tỉnh Thái Nguyên. Tối ưu cho điện thoại.

**Xem trực tuyến:** https://huynhpham13790-rgb.github.io/sandiu/

| Chức năng | |
|---|---|
| 🎶 Kho làn điệu theo chủ đề | Lời song song 3 cột: Tiếng Sán Dìu – Phiên âm – Dịch nghĩa, tô sáng theo bản ghi |
| 📖 Từ điển mini Sán Dìu – Việt | Tìm không dấu, ví dụ trong lời hát |
| 🎯 Trò chơi | Đoán nghĩa, nối đối đáp, văn hóa; thi đội trong tiết Giáo dục địa phương |
| 🗺️ Bản đồ số | Hành trình Soọng Cô & vùng chè Nam Hòa |
| 💬 Trợ lý hỏi đáp | Trả lời từ dữ liệu có nguồn, không bịa |
| ✍️ Góc đóng góp | Nhúng Google Form |
| 📱 QR & học liệu in | Mã QR tải về, tập lời hát, từ điển, phiếu trắc nghiệm, poster |

## Chạy tại máy
Không cần cài đặt: mở `index.html` bằng trình duyệt. Hoặc (cần Node.js ≥ 18):
```
npm run serve     # http://localhost:8080
npm test          # kiểm tra dữ liệu, hàm, tài liệu
```
Kiểm thử đầu-cuối: mở `http://localhost:8080/tests/e2e.html`.

## Cập nhật nội dung
Xem [`docs/content-guide.md`](docs/content-guide.md) (gắn Google Form, thêm bản ghi, thêm bài, tọa độ).
Những gì còn thiếu: [`docs/content-status.md`](docs/content-status.md).

## Tài liệu
[Yêu cầu](docs/requirements.md) · [Kế hoạch](docs/plan.md) · [Kiến trúc](docs/architecture.md) · [Bản đồ module](docs/module-map.md) ·
[Hợp đồng dữ liệu](docs/contracts/data.md) · [Kiểm thử](docs/testing.md) · [Truy vết](docs/rtm.md) · [Quyết định](docs/decisions/) · [Sổ tay](docs/dev-book.md)

## Nguồn & giấy phép
Nội dung lời hát, tri thức trích từ các nguồn đã công bố, ghi rõ ở trang **Nguồn** của web (`data/sources.js`).
Mã nguồn: MIT. Thư viện: Leaflet (BSD-2), qrcode-generator (MIT). Bản đồ © OpenStreetMap contributors.
