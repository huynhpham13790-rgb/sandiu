# Kiến trúc

Web tĩnh một trang (SPA) dùng **HTML/CSS/JS thuần**, không có bước build (ADR-001). Chạy trên GitHub Pages
dưới đường dẫn con `/sandiu/` → mọi đường dẫn đều tương đối.

```
index.html ──nạp theo thứ tự──▶ data/*.js  (nội dung: window.SD.*)
                              ▶ assets/vendor/  (Leaflet, qrcode-generator)
                              ▶ assets/js/core.js       (SD.util + SD.router)
                              ▶ assets/js/player.js     (SD.LyricPlayer + SD.playerTiming)
                              ▶ assets/js/assistant.js  (SD.assistant)
                              ▶ assets/js/pages/*.js    (SD.pages.<tên>)
                              ▶ assets/js/app.js        (dựng điều hướng, khởi động router)
print.html        → học liệu in (dùng lại data/*.js + core.js + SD.qr)
tools/dong-bo-loi.html → công cụ giáo viên lấy mốc thời gian lời hát
```

## Luồng chạy
1. Các file `data/*.js` gán dữ liệu vào `window.SD` (không dùng `fetch`, để có thể mở trực tiếp `index.html` từ ổ đĩa — điều này chưa được kiểm thử).
2. `app.js` dựng thanh điều hướng (trên: màn hình ≥ 960px; dưới: điện thoại), khởi tạo trợ lý, gọi `SD.router.render()`.
3. **Router hash** (`core.js`): `#/<khóa>/<tham số>?<query>` → `SD.pages[<tên>].render(main, params, query)`;
   trước khi đổi trang gọi `leave()` của trang cũ (dừng trình phát, gỡ bản đồ).

| Đường dẫn | Trang | Tệp |
|---|---|---|
| `#/` | Trang chủ | `pages/home.js` |
| `#/lan-dieu`, `#/lan-dieu?chu-de=…`, `#/lan-dieu/<id>` | Kho làn điệu / chi tiết + trình phát | `pages/library.js` + `player.js` |
| `#/tu-dien?q=…` | Từ điển | `pages/dictionary.js` |
| `#/tro-choi` | Trò chơi | `pages/quiz.js` |
| `#/ban-do` | Bản đồ | `pages/map.js` |
| `#/tro-ly` | Trang chủ + mở trợ lý | `assistant.js` |
| `#/dong-gop` | Đóng góp | `pages/contribute.js` |
| `#/hoc-lieu` | QR & học liệu | `pages/resources.js` |
| `#/nguon` | Nguồn & trạng thái | `pages/sources.js` |

## Các thành phần chính
- **Trình phát lời (REQ-03)** — `SD.LyricPlayer(root, song)`. Chế độ `media` đồng bộ theo `currentTime` của
  `<audio>/<video>` với mốc `t` từng câu (thiếu mốc → chia theo thời lượng); chế độ `nhip` dùng đồng hồ nội bộ
  (`performance.now`) với `SD.config.secondsPerLine` × (số chữ/7). Lỗi tải media → tự chuyển `nhip`.
  Hàm thuần `SD.playerTiming.compute/activeIndex` được kiểm thử đơn vị.
- **Trợ lý (REQ-07)** — `SD.assistant.answer(q)`: bỏ dấu → tách từ (bỏ từ dừng) → điểm = khớp cụm từ khóa +
  khớp từ (trọng số IDF; từ khóa > câu hỏi mẫu > câu trả lời). Chỉ trả lời khi điểm khóa ≥ 3,5 **và** độ phủ
  từ của câu hỏi ≥ 60% (hoặc ≥ 40% nếu khớp cụm nhiều chữ); không thì trả "chưa có dữ liệu" (ADR-002).
- **Từ điển (REQ-04)** — `SD.dict.search(q, nhóm)` xếp hạng: trùng từ > bắt đầu bằng > chứa > nghĩa; `SD.dict.examples`
  tự tìm câu hát chứa từ (so khớp theo ranh giới từ, không dấu).
- **Quiz (REQ-05)** — `SD.quizGen` sinh câu hỏi từ dữ liệu (đoán nghĩa từ `songs`, nối từ `dialoguePairs`/`dictionary`,
  văn hóa từ `quizCulture`); thi đội luân phiên `i % số đội`.
- **Bản đồ (REQ-06)** — Leaflet + nền OpenStreetMap; ghim `minh-hoa` vẽ nét đứt. Khi rời trang, gỡ bản đồ **trễ 400ms**
  để tránh lỗi `_leaflet_pos` của Leaflet (phát hiện bởi e2e).
- **QR (REQ-09)** — `SD.qr.canvas(text)` vẽ QR (mức sửa lỗi M) lên canvas → tải PNG.

## Lưu trữ phía trình duyệt
`localStorage` khóa `sd:*`: `layers` (cột lời đang bật), `best` (kỷ lục quiz), `teams` (tên đội). Không thu thập dữ liệu cá nhân.

## Phụ thuộc bên ngoài lúc chạy
Font Be Vietnam Pro (Google Fonts, có font dự phòng) và ô bản đồ OpenStreetMap — mất mạng thì phần còn lại vẫn chạy.
