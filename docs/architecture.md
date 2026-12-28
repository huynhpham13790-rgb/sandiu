# Kiến trúc (phiên bản 2)

Web tĩnh **nhiều trang, dựng sẵn HTML** (ADR-004), viết bằng HTML/CSS/JS thuần, không thư viện build (ADR-001).
Một script Node (`scripts/build.mjs`) đọc dữ liệu `data/*.js` và sinh ra thư mục `_site/`; GitHub Actions
(`.github/workflows/pages.yml`) chạy kiểm thử, dựng và đăng `_site/` lên GitHub Pages ở gốc `vanhoasoongco.github.io` (ADR-008; repo cũ `sandiu` chỉ chuyển hướng)
→ mọi đường dẫn đều **tương đối** (mỗi trang có `<body data-root="../">` để JS biết gốc).

```
data/*.js ──(vm, lúc dựng)──▶ scripts/build.mjs ──▶ _site/
                                 ├─ scripts/lib/site.mjs     khung trang + SEO (title, description, canonical, OG, JSON-LD)
                                 └─ scripts/pages/*.mjs      nội dung từng trang (HTML đầy đủ, đọc được khi chưa chạy JS)
_site/<trang>/index.html ──nạp──▶ assets/css/site.css
                                 ▶ assets/js/core.js, icons.js, app.js, assistant.js, video.js  (mọi trang)
                                 ▶ script riêng của trang (player.js, pages/*.js, data cần thiết)
```

## URL
| Đường dẫn | Trang | Dựng bởi | JS phía trình duyệt |
|---|---|---|---|
| `/` | Trang chủ | `pages/home.mjs` | — |
| `lan-dieu/`, `lan-dieu/<chủ đề>/`, `lan-dieu/<vùng>/` | Kho làn điệu | `pages/library.mjs` | `app.js` (lọc) |
| `bai-hat/<id>/` | Bài hát: học từng câu, bản ghi, chú giải, nguồn | `pages/library.mjs` | `song-view.js`, `player.js`, `pages/library-songs.js` |
| `bai-hat/?id=<id>` | Bài hát đăng ở trang quản trị (noindex) | `pages/library.mjs` | như trên |
| `ghi-am/` | Thư viện video (video của nhóm + YouTube nhúng) | `pages/recordings.mjs` | `video.js`, `cloud.js`, `pages/library-videos.js` |
| `nghe-nhan/` | Kho nghệ nhân | `pages/artisans.mjs` | — |
| `tu-dien/` | Từ điển | `pages/dictionary.mjs` | `pages/dictionary.js` |
| `hoc-doi-dap/` | Học đối đáp & trò chơi | `pages/quiz.mjs` | `pages/quiz.js` |
| `ban-do/` | Bản đồ | `pages/map.mjs` | `pages/map.js` + Leaflet |
| `bai-viet/`, `quan-tri/` | Bài viết; quản trị (noindex) | `pages/posts.mjs` | `cloud.js`, `pages/posts.js`, `pages/admin.js`, `pages/admin-songs.js` |
| `tai-khoan/` | Tài khoản khách, nạp tiền (noindex) | `pages/account.mjs` | `cloud.js`, `pay.js`, `pages/account.js` |
| `hoi-dap/` | Hỏi đáp | `pages/faq.mjs` | — |
| `dong-gop/`, `hoc-lieu/`, `nguon/`, `tim-kiem/`, `404.html` | Trang khác | `pages/misc.mjs` | `pages/resources.js` (QR) |

**Trang vùng không còn bài** (`REGIONS` trong `parts.mjs`): `build.mjs` để lại trang chuyển hướng về `lan-dieu/`.

**Liên kết cũ** (mã QR in từ bản 1.0, dạng `#/lan-dieu/<id>`): `app.js` đọc hash và chuyển sang URL mới.

## Các thành phần chính
- **Trình phát lời (REQ-03)** — `player.js` gắn vào bảng lời `#lyrics` và thanh phát `#pbar` đã dựng sẵn; dữ liệu bài nằm trong
  `<script type="application/json" id="song-data">`. Chế độ `media` đồng bộ theo `currentTime` của file trong `media/`;
  chế độ `nhip` dùng đồng hồ nội bộ. Có học từng câu (bấm câu), lặp câu, phát chậm 0,75×, bật/tắt cột (lưu `localStorage`).
  Bản ghi chỉ có phần đầu bài thì các câu sau không sáng (ADR-012). Hàm thuần `SD.playerTiming` được kiểm thử đơn vị.
- **Video thật (REQ-16)** — `video.js`: khung xem trước dùng ảnh thu nhỏ của YouTube; chỉ khi bấm mới nạp
  `youtube-nocookie.com/embed/<id>` (ADR-005). Không tải video về kho.
- **Nghe thử, mở khóa (REQ-19)** — `pay.js` gắn vào chính thẻ `<audio>`/`<video>` (sự kiện `timeupdate`, `seeking`) nên mọi cách tua đều bị chặn; quyền đọc từ Firestore. Khóa mềm, xem ADR-011.
- **Bài hát đăng, sửa trực tuyến (REQ-20)** — `library-songs.js` đọc `lan_dieu` ở Firestore, vẽ bằng `song-view.js` (cùng mã với lúc dựng), rồi gọi lại `SD.startPlayer`. Không đọc được Firestore thì trang giữ bản dựng sẵn (ADR-013).
- **Nút Quản trị (REQ-18)** — `SD.adminNav()` trong `app.js` bật các phần tử `data-adm` khi phiên là admin; chỉ là giao diện, quyền thật nằm ở luật Firestore.
- **Tìm kiếm** — chỉ mục `assets/js/search-index.js` sinh lúc dựng (bài, từ, nghệ nhân, video, hỏi đáp), tải khi người dùng bấm vào ô tìm.
- **Trợ lý (REQ-07)** — `SD.assistant.answer(q)`; kho tri thức `data/knowledge.js` chỉ tải khi mở trợ lý lần đầu.
  Cùng dữ liệu được dựng thành trang `hoi-dap/` (FAQPage) cho máy tìm kiếm.
- **Từ điển, Quiz, Bản đồ, QR** — như bản 1 (`SD.dict`, `SD.quizGen`, Leaflet, `SD.qr`), nay gắn lên HTML dựng sẵn.
- **Biểu tượng** — Lucide (ISC) nhúng SVG lúc dựng (`icon()`); JS dùng `SD.icons` (sinh vào `assets/js/icons.js`).

## SEO (REQ-14)
Mỗi trang: `<title>` riêng (≤ 70 ký tự), mô tả ≤ 160 ký tự, `canonical` tuyệt đối, Open Graph/Twitter (ảnh `assets/img/og.jpg`
1200×630), JSON-LD phù hợp (WebSite, MusicComposition, VideoObject, Person, DefinedTermSet, FAQPage, BreadcrumbList), đúng một `<h1>`.
`sitemap.xml` + `robots.txt` sinh tự động; `tim-kiem/`, `404.html`, `tests/`, `tools/` để `noindex`.
`robots.txt` nằm ở gốc tên miền nên máy tìm kiếm đọc được; nên khai báo thêm `sitemap.xml` trong Google Search Console.

## Lưu trữ phía trình duyệt
`localStorage` khóa `sd:*`: `layers` (cột lời đang bật), `best` (kỷ lục quiz), `teams` (tên đội). Không thu thập dữ liệu cá nhân.
`sessionStorage` khóa `sd:phien`: phiên đăng nhập, mất khi đóng thẻ (ADR-009); khách chọn "Nhớ trên máy này" thì lưu ở `localStorage` (ADR-011). `sd:ve`: trang quay lại sau khi đăng nhập.
Firestore giữ tên hiển thị, tên đăng nhập, lịch sử nạp của khách.

## Tham quan 360°
`tour360.js` vẽ ảnh toàn cảnh 2:1 bằng một shader WebGL2, chỉ vẽ lại khi góc nhìn đổi. Tải ảnh 4096px trước, màn hình lớn mới tải thêm 8192px (ADR-014).

## Phụ thuộc bên ngoài lúc chạy
Font Playfair Display + Be Vietnam Pro (Google Fonts, có font dự phòng), ô bản đồ OpenStreetMap, ảnh thu nhỏ và trình phát YouTube
(chỉ khi bấm). Mục Bài viết đọc từ Firestore (ADR-009). Mất mạng thì nội dung chữ vẫn đọc được.
