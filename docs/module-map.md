# Bản đồ module — chức năng nằm ở đâu

| Module | Đường dẫn | REQ | Ghi chú |
|---|---|---|---|
| Khung trang | `index.html` | REQ-10, REQ-12 | Thứ tự nạp script quan trọng (data → vendor → core → … → app) |
| Giao diện | `assets/css/style.css` | REQ-10 | Ưu tiên điện thoại; ≥ 720px lời 3 cột thật; ≥ 960px menu trên |
| Lõi | `assets/js/core.js` | REQ-12 | `SD.util` (bỏ dấu, nguồn, nhãn trạng thái, đọc giọng máy), `SD.router` |
| Khởi động | `assets/js/app.js` | REQ-10 | Điều hướng trên/dưới, bảng "Thêm", chân trang |
| Trang chủ | `assets/js/pages/home.js` | REQ-01 | |
| Kho làn điệu | `assets/js/pages/library.js` | REQ-02 | Lọc chủ đề, chi tiết bài |
| Trình phát 3 cột | `assets/js/player.js` | REQ-03 | `SD.LyricPlayer`, `SD.playerTiming` |
| Từ điển | `assets/js/pages/dictionary.js` | REQ-04 | `SD.dict` |
| Trò chơi | `assets/js/pages/quiz.js` | REQ-05 | `SD.quizGen` |
| Bản đồ | `assets/js/pages/map.js` | REQ-06 | Leaflet |
| Trợ lý AI mini | `assets/js/assistant.js` | REQ-07 | `SD.assistant` |
| Đóng góp | `assets/js/pages/contribute.js` | REQ-08 | `SD.formLink` |
| QR & học liệu | `assets/js/pages/resources.js`, `print.html` | REQ-09 | `SD.qr` |
| Nguồn & trạng thái | `assets/js/pages/sources.js` | REQ-11 | |
| Công cụ giáo viên | `tools/dong-bo-loi.html` | REQ-03 | Lấy mốc `t` cho lời hát |
| Dữ liệu | `data/config.js`, `data/sources.js`, `data/songs.js`, `data/dictionary.js`, `data/quiz.js`, `data/places.js`, `data/knowledge.js` | REQ-11 | Hợp đồng: `docs/contracts/data.md` |
| Thư viện | `assets/vendor/leaflet/`, `assets/vendor/qrcode/` | REQ-06, REQ-09 | Leaflet 1.9.4 (BSD-2), qrcode-generator 2.0.4 (MIT) |
| Kiểm thử | `tests/validate-data.mjs`, `tests/unit.mjs`, `tests/check-docs.mjs`, `tests/e2e.html` | REQ-13 | Xem `docs/testing.md` |
| Media | `media/` | REQ-02 | Đặt file ghi âm/video ở đây |
