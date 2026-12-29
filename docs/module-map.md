# Bản đồ module — chức năng nằm ở đâu

Từ v2.0 (ADR-004): mỗi trang là một URL thật, **dựng sẵn HTML** bằng `scripts/build.mjs` → thư mục `_site/` (không đưa vào git;
GitHub Actions dựng và đăng). JavaScript phía trình duyệt chỉ **gắn tương tác** lên HTML đã có.

## Bộ dựng trang (chạy bằng Node, không thư viện ngoài)

| Module | Đường dẫn | REQ | Ghi chú |
|---|---|---|---|
| Lệnh dựng | `scripts/build.mjs` | REQ-12, REQ-14 | Chép tài nguyên, dựng 32 trang, sinh `sitemap.xml`, `robots.txt`, chỉ mục tìm kiếm `_site/assets/js/search-index.js` |
| Thư viện dựng | `scripts/lib/site.mjs` | REQ-10, REQ-14, REQ-15 | `layout()` (head SEO, header, menu, chân trang, trợ lý), `icon()` (Lucide), `photo()` (ảnh + ghi công), `breadcrumbs()`, `badge()` |
| Phần dùng chung | `scripts/pages/parts.mjs` | REQ-02, REQ-03, REQ-16 | `lyricTable()`, `ytFacade()`, `videoCard()`, `songSidebar()`, `songCard()`, `REGIONS` |
| Trang chủ | `scripts/pages/home.mjs` | REQ-01, REQ-15 | Ảnh lớn đầu trang, số liệu, thẻ chức năng, học thử, video nổi bật, nghệ nhân |
| Kho làn điệu + trang bài | `scripts/pages/library.mjs` | REQ-02, REQ-03 | URL lan-dieu/, URL lan-dieu/<chủ đề hoặc vùng>/, URL bai-hat/<id>/ (thanh bên, tab, bảng 3 cột, thanh phát), URL bai-hat/?id=… (khung cho bài đăng ở trang quản trị) |
| Thư viện video | `scripts/pages/recordings.mjs` | REQ-16, REQ-17 | URL ghi-am/ — video của nhóm (`SD.teamVideos`) trên cùng, rồi YouTube nhúng theo vùng |
| Nghệ nhân | `scripts/pages/artisans.mjs` | REQ-17 | URL nghe-nhan/ |
| Bài viết, quản trị | `scripts/pages/posts.mjs` | REQ-18 | URL bai-viet/ và quan-tri/ (không cho lập chỉ mục) |
| Tài khoản khách | `scripts/pages/account.mjs` | REQ-19 | URL tai-khoan/ (không cho lập chỉ mục) |
| Từ điển | `scripts/pages/dictionary.mjs` | REQ-04 | URL tu-dien/ — mọi mục từ dựng sẵn (có `id` để liên kết) |
| Học đối đáp | `scripts/pages/quiz.mjs` | REQ-05 | URL hoc-doi-dap/ |
| Bản đồ | `scripts/pages/map.mjs` | REQ-06, REQ-21 | URL ban-do/ — phần tham quan 360° đình làng, rồi bản đồ |
| Hỏi đáp | `scripts/pages/faq.mjs` | REQ-07, REQ-14 | URL hoi-dap/ — FAQPage cho máy tìm kiếm |
| Trang khác | `scripts/pages/misc.mjs` | REQ-08, REQ-09, REQ-11 | URL dong-gop/, URL hoc-lieu/, URL nguon/, URL tim-kiem/, URL 404.html |
| Máy chủ thử | `scripts/serve.mjs` | REQ-12 | Phục vụ `_site/` theo đường dẫn của `siteUrl` |
| Chuyển hướng địa chỉ cũ | `scripts/redirects.mjs` | REQ-12 | Chỉ chạy ở repo cũ `sandiu` (ADR-008) |
| Đăng web | `.github/workflows/pages.yml` | REQ-12 | Kiểm thử → dựng → đăng GitHub Pages |

## Phía trình duyệt

| Module | Đường dẫn | REQ | Ghi chú |
|---|---|---|---|
| Giao diện | `assets/css/site.css` | REQ-10, REQ-15 | Hệ thiết kế (màu chàm – đỏ – vàng, thổ cẩm SVG); 360px → 2560px |
| Biểu tượng | `assets/vendor/lucide/`, `_site/assets/js/icons.js` (sinh lúc dựng) | REQ-15 | Lucide (ISC) — thay emoji |
| Lõi | `assets/js/core.js` | REQ-12 | `SD.util` (bỏ dấu, nguồn, nhãn trạng thái, đọc giọng máy, lưu cài đặt) |
| Khung trang | `assets/js/app.js` | REQ-10, REQ-15 | Menu kéo, menu "Thêm", tìm nhanh, tab, chuyển hướng liên kết cũ `#/…` |
| Trình phát 3 cột | `assets/js/player.js` | REQ-03 | `SD.playerTiming` (hàm thuần), `SD.currentPlayer` |
| Video nhúng | `assets/js/video.js` | REQ-16 | Bấm mới nạp YouTube (chế độ không cookie) |
| Từ điển | `assets/js/pages/dictionary.js` | REQ-04 | `SD.dict` |
| Trò chơi | `assets/js/pages/quiz.js` | REQ-05 | `SD.quizGen`, `SD.quizUI` |
| Bản đồ | `assets/js/pages/map.js` | REQ-06 | Leaflet |
| Tham quan 360° | `assets/js/pages/tour360.js` | REQ-21 | `SD.tourMath` (hàm thuần), `SD.currentTour`; WebGL2, chỉ tải ảnh khi bấm |
| Dải lượt truy cập, tải về | `assets/js/core.js`, `assets/js/app.js`, `scripts/lib/site.mjs` | REQ-22 | `U.demoCount`, `counters()`; bật/tắt và mốc khởi điểm ở `data/config.js` (ADR-015) |
| Trợ lý AI mini | `assets/js/assistant.js` | REQ-07 | `SD.assistant` — tải kho tri thức khi mở lần đầu |
| Đóng góp | `assets/js/pages/contribute.js` | REQ-08 | `SD.formLink` |
| QR & học liệu | `assets/js/pages/resources.js`, `print.html` | REQ-09 | `SD.qr` |
| Vẽ bài hát | `assets/js/song-view.js` | REQ-02, REQ-20 | `SD.songView`: HTML bảng lời, thẻ bài, nhãn; dùng chung lúc dựng và trong trình duyệt; đọc và gói lời |
| Bài hát admin đăng | `assets/js/pages/library-songs.js` | REQ-20 | Ghép bài mới, bản sửa vào trang dựng sẵn |
| Quản trị bài hát | `assets/js/pages/admin-songs.js` | REQ-20 | `SD.adminSongs`: thêm, sửa, khớp lời, về bản gốc |
| Bài viết | `assets/js/cloud.js`, `assets/js/pages/posts.js`, `assets/js/pages/admin.js` | REQ-18 | `SD.cloud` (Firebase REST), `SD.posts`, `SD.admin` |
| Nghe thử, mở khóa | `assets/js/pay.js` | REQ-19 | `SD.pay`: chặn ở mốc nghe thử (`guard`), hộp mở khóa (`prompt`), mã VietQR |
| Tài khoản, nạp tiền | `assets/js/pages/account.js` | REQ-19 | Đăng ký, mã chuyển khoản, bài đã mở; phần duyệt ở `assets/js/pages/admin.js` |
| Video admin đăng | `assets/js/pages/library-videos.js` | REQ-18 | Mục "Video mới đăng" ở đầu trang ghi-am/ |
| Công cụ giáo viên | `tools/dong-bo-loi.html` | REQ-03 | Lấy mốc `t` cho lời hát |

## Dữ liệu, thư viện, kiểm thử

| Module | Đường dẫn | REQ | Ghi chú |
|---|---|---|---|
| Dữ liệu | `data/config.js`, `data/sources.js`, `data/songs.js`, `data/dictionary.js`, `data/quiz.js`, `data/places.js`, `data/knowledge.js`, `data/artisans.js`, `data/media.js` | REQ-11, REQ-16, REQ-17 | Hợp đồng: `docs/contracts/data.md` |
| Mã QR nhận tiền | `assets/img/nap-tien/` | REQ-19 | Ảnh chủ dự án gửi (ADR-011) |
| Ảnh nghệ nhân | `assets/img/artisans/` | REQ-17 | WebP vuông 360px, ghi nguồn trong `data/artisans.js` (ADR-010) |
| Ảnh thật | `assets/img/photos/` | REQ-16 | WebP, ghi công trong `data/media.js` (ADR-005) |
| Ảnh toàn cảnh 360° | `assets/img/360/` | REQ-21 | 3 cỡ mỗi cảnh (ADR-014); dữ liệu cảnh ở `data/places.js` |
| Thư viện | `assets/vendor/leaflet/`, `assets/vendor/qrcode/`, `assets/vendor/lucide/` | REQ-06, REQ-09, REQ-15 | Leaflet 1.9.4 (BSD-2), qrcode-generator 2.0.4 (MIT), Lucide (ISC) |
| Kiểm thử | `tests/validate-data.mjs`, `tests/unit.mjs`, `tests/check-site.mjs`, `tests/check-docs.mjs`, `tests/e2e.html` | REQ-13, REQ-14 | Xem `docs/testing.md` |
| Nền bản đồ dự phòng | `scripts/make-basemap.py`, `assets/img/map/` | REQ-06 | Ảnh vẽ từ dữ liệu OSM, nằm dưới nền trực tuyến |
| Video của nhóm | `media/video/` | REQ-16 | ADR-007: mp4 720p + ảnh bìa webp |
| Giọng thuyết minh đình | `media/thuyet-minh-dinh-dong-choc.mp3` | REQ-21 | Tách từ tiếng của video giới thiệu |
| Media tự ghi | `media/` | REQ-02 | Đặt file ghi âm/video có phép của nghệ nhân ở đây |
| Luật Firebase | `firebase/firestore.rules`, `firebase/firebase.json`, `tests/firebase-rules.mjs` | REQ-18, REQ-19, REQ-20 | Quyền đăng/sửa/xóa bài (ADR-009, ADR-013), lượt mở khóa (ADR-011); firebase.json chỉ dùng cho bộ giả lập |
