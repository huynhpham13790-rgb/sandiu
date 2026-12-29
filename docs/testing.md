# Kiểm thử

## Lệnh
| Lệnh | Nội dung |
|---|---|
| `npm test` | Dựng `_site/` rồi chạy 4 bộ Node bên dưới (không cần cài gói) — GitHub Actions chạy lệnh này trước mỗi lần đăng |
| `node tests/validate-data.mjs` | Hợp đồng dữ liệu (`docs/contracts/data.md`), gồm nghệ nhân (REQ-17), video và ảnh (REQ-16), link Google Form (REQ-08), chữ gốc phục dựng (ADR-006), video – ảnh của nhóm (ADR-007), nhóm Zalo (REQ-08), nền bản đồ dự phòng (REQ-06), tham quan 360° (REQ-21), lượt truy cập và tải về (REQ-22) — 23 ca |
| `node tests/unit.mjs` | Hàm thuần: bỏ dấu, thời gian lời, từ điển, sinh câu hỏi, chấm điểm, trợ lý, link Form, đọc và gói lời bài hát (REQ-20), phép chiếu ảnh 360° (REQ-21), lượt truy cập và tải về (REQ-22) — 65 ca |
| `node tests/check-site.mjs` | **Trang đã dựng (REQ-14 SEO):** title/description đúng độ dài và không trùng, canonical, Open Graph, đúng 1 `<h1>`, JSON-LD hợp lệ, sitemap đầy đủ, mọi liên kết nội bộ tương đối và tồn tại, không emoji, `<img>` đủ alt/kích thước, không nạp sẵn iframe YouTube — 11 ca |
| `node tests/check-docs.mjs` | Tài liệu khớp code: mỗi REQ có code + test + dòng RTM; đường dẫn trong module-map/RTM tồn tại |
| Mở `<web>/tests/e2e.html` | **Đầu-cuối trên trình duyệt**: mở lần lượt từng trang trong khung 390px rồi 1440px, 2560px — 68 ca; kết quả ở `window.E2E_RESULT` |

Chạy e2e tại máy: `npm start` rồi mở `http://localhost:8080/tests/e2e.html`.

### Thử luật Firebase (REQ-18, REQ-19, REQ-20) — chạy tay khi sửa `firebase/` hoặc `assets/js/cloud.js`
Cần Java. Chạy trong `firebase/`: `npx firebase-tools emulators:start --project demo-soongco --only auth,firestore`,
rồi ở cửa sổ khác: `node tests/firebase-rules.mjs`. Dự án `demo-…` chỉ nằm trên máy, không chạm dữ liệu thật.
Lần chạy gần nhất (2026-12-25): 71 ca đạt.

Sau khi mở `tests/e2e.html`, **bấm chuột một lần vào trang**: Chrome không cho phát bản ghi khi chưa có người bấm.

## Ca kiểm thử đầu-cuối (`tests/e2e.html`)
REQ-01 trang chủ (1 H1, ảnh, số liệu, thẻ chức năng) · REQ-10 không tràn ngang ở 390px, thanh dưới, menu kéo, tìm nhanh không dấu ·
REQ-15 biểu tượng SVG, không emoji; 1440px menu trên; **2560px nội dung trải ≥ 75% chiều rộng** · REQ-16 bấm video (thư viện video) → nạp
`youtube-nocookie` đúng ID, chưa bấm thì không nạp · REQ-07 trợ lý tải kho tri thức khi mở, trả lời kèm liên kết; trang Hỏi đáp ·
REQ-12 liên kết QR cũ `#/lan-dieu/<id>`, `#/tu-dien` chuyển sang URL mới · REQ-02 danh sách bài, lọc, trang chủ đề có thanh bên ·
REQ-03 bảng 3 cột, thanh phát cố định, phát → tô sáng câu chạy tiếp, bấm câu, lặp câu, phát chậm, ẩn cột (giữ ≥ 1), tab ·
REQ-17 kho nghệ nhân có nguồn · REQ-04 tìm không dấu, lọc nhóm 7 mục, trạng thái trống · REQ-05 4 chế độ, chọn đáp án tô đúng, thi đội ·
REQ-06 ghim đủ, bấm danh sách mở chú thích, cảnh báo vị trí ước lượng · REQ-08 biểu mẫu/hướng dẫn · REQ-09 QR, đổi đích, 4 học liệu in ·
REQ-11 bảng tình trạng + nguồn ·
REQ-19 nghe thử dừng ở 15 giây (phát, tua, bấm câu), video của nhóm khóa còn YouTube không, lời 2 câu đầu, từ điển 10 từ, đăng ký, mã chuyển khoản, admin duyệt hai lần bấm ·
REQ-21 chưa bấm không tải ảnh toàn cảnh, đi hết 4 cảnh, giọng thuyết minh và lời, xoay, phóng to, phím mũi tên, video đình không khóa · không có lỗi JavaScript.

**Đã bỏ so với bản 1.0:** ca "đồng bộ theo mốc t của file âm thanh thật (WAV tạo tại chỗ)" — trang bài hát v2 đọc bản ghi từ dữ liệu dựng sẵn
nên không còn chèn được file thử. Logic thời gian vẫn được kiểm thử đơn vị (`SD.playerTiming`); phát bản ghi thật kiểm tra tay (TC-M03) khi có bài có `media`.

## Ca kiểm thử thủ công (Chrome thật)
| Mã | REQ | Bước | Kết quả mong đợi |
|---|---|---|---|
| TC-M01 | REQ-01, REQ-10 | Mở trang chủ ở khung 390px, cuộn hết trang | Bố cục 1 cột, chữ đọc rõ, thanh dưới cố định |
| TC-M02 | REQ-03 | Mở một bài, bấm Phát | Câu được tô vàng lần lượt, tự cuộn |
| TC-M03 | REQ-03 | Bài có bản ghi trong `media/`: bấm Phát bằng chuột/ngón tay thật | Lời chuyển đúng mốc t; hết bài nút trở về Phát |
| TC-M04 | REQ-03 | Công cụ `tools/dong-bo-loi.html`: chọn bài, nạp tệp, đánh dấu từng câu | Nút báo "Đã đánh dấu đủ"; đoạn mã sinh ra là JS hợp lệ, đủ mốc t |
| TC-M05 | REQ-06 | Bản đồ: chạm từng điểm, thử thu phóng | Nền OSM hiện, chú thích đúng nội dung |
| TC-M06 | REQ-09 | Quét QR (poster in) bằng điện thoại | Mở đúng trang web công khai |
| TC-M07 | REQ-12 | Mở bản trên GitHub Pages, chạy `tests/e2e.html` | Tất cả đạt |
| TC-M08 | REQ-14 | Dán một URL trang bài hát vào Facebook/Zalo; kiểm tra bằng Rich Results Test của Google | Hiện ảnh chia sẻ + tiêu đề; dữ liệu có cấu trúc hợp lệ |
| TC-M09 | REQ-15 | Xem trang chủ, bài hát, thư viện video ở 390px, 1440px, 2560px | Không bỏ trống hai bên, không tràn ngang, chữ đọc rõ |
| TC-M10 | REQ-16 | Bấm phát 3 video của nhóm và 3 video YouTube ở Thư viện video | Video phát được; chú thích ảnh ghi đúng tác giả, giấy phép |
| TC-M11 | REQ-19 | Đăng ký, tạo mã, quét bằng ứng dụng ngân hàng thật (không cần chuyển) | Hiện đúng người nhận, số tiền, nội dung |
| TC-M12 | REQ-20 | Trên Firebase thật: thêm một bài hát có bản ghi, sửa tên, xóa | Bài hiện, nghe được, tên đổi, xóa xong thì mất cả bản ghi |
| TC-M13 | REQ-21 | Trang Bản đồ: bấm nút tham quan, kéo ảnh, đi hết 4 cảnh, toàn màn hình; làm trên máy tính và điện thoại thật | Ảnh nét, nút đi đúng chỗ; trên điện thoại vuốt dọc vẫn cuộn trang |
| TC-M14 | REQ-22 | Mở trang chủ và một trang con bất kỳ | Dải lượt truy cập và lượt tải về hiện ngay ở trang chủ và chân trang, số bắt đầu từ 1.000, không tràn ngang |

## Kết quả lần chạy gần nhất (2026-12-29, v2.14.0, Chrome trên Linux; các dòng TC-M là từ bản trước)
| Bộ | Kết quả |
|---|---|
| `npm test` | dựng 32 trang; 23 + 65 + 11 + 27 ca — đạt hết |
| Chặn máy chủ nền bản đồ (OSM, CARTO) | 0 ô nền tải được, bản đồ vẫn hiện nhờ nền dự phòng |
| `tests/e2e.html` tại máy | 68/68 đạt (thẻ phải luôn hiển thị; thẻ ra nền thì ca REQ-03 trình phát có thể lỗi vì Chrome dừng khung hình); bản đăng thật v2.5.0: 43/43 |
| Đăng bài thật có ảnh + video, xem như khách, xóa (Firebase thật) | Đạt; bài và ảnh đều mất sau khi xóa |
| Đo tràn ngang trang chủ ở 1280 → 2560px (11 độ rộng) | Không tràn |
| TC-M01, TC-M02, TC-M09 (xem bằng mắt 390px, ~1500px, 2493px) | Đạt |
| TC-M04 (giao diện công cụ sau khi đổi CSS) | Giao diện hiển thị đúng; chưa thao tác lại với file ghi âm thật |
| TC-M07 (trên GitHub Pages, sau khi Actions đăng) | 38/38 đạt; liên kết cũ `#/lan-dieu/ca-ngoi-viet-nam` mở mới → chuyển đúng trang bài; trang 404 hiện đúng |
| TC-M10 (phát video thật trên bản đăng) | Đạt với 1 video (bấm bằng chuột thật, video phát); các video khác mới kiểm tra nhúng được qua oEmbed |
| TC-M03 (24/12, bấm chuột thật, bài "Hát mừng nhà mới") | Đạt: chuyển câu ở 7,71s, 34,7s, 39,98s đúng mốc; chưa có người nghe đối chiếu mốc với giọng hát |
| TC-M06 (quét QR bằng điện thoại thật), TC-M08 (xem trước khi chia sẻ Facebook/Zalo, Rich Results Test) | **Chưa làm** |
| REQ-19 trọn luồng trên Chrome với bộ giả lập Firebase (đăng ký → tạo mã → duyệt → mở khóa → nghe quá 15 giây), 25/12 | Đạt; mã QR giải ra đúng ngân hàng, số tiền, nội dung |
| TC-M11 (quét bằng ứng dụng ngân hàng thật), chạy trên Firebase thật | **Chưa làm** |
| REQ-18, REQ-20 trên Chrome với bộ giả lập Firebase (sửa bài viết, video; thêm bài hát kèm bản ghi, đánh dấu câu; sửa bài có sẵn; nghe lại; đăng xuất thì khóa lại), 27/12 | Đạt |
| Độ rộng 320 → 1920px khi có nút Quản trị | Không tràn; nút menu đủ 44px |
| TC-M12 trên Firebase thật, 27/12 (chủ dự án tự đăng nhập) | Đạt: thêm bài kèm bản ghi 337 KB, tải lại đủ số byte, câu 3 sáng đúng mốc, sửa tên giữ bản ghi, xóa thì mất cả bản ghi. Người chưa đăng nhập ghi `am` bị chặn (403). Sửa bài viết, video, bài có sẵn mới thử trên bộ giả lập |
| Mã QR nhóm Zalo (REQ-08) | Ảnh trên web giải ra đúng link của mã gốc; **chưa** quét bằng điện thoại thật |
| TC-M13 trên máy tính, 28/12 | Đạt: đi 4 cảnh, kéo, toàn màn hình, không có vệt ở chỗ nối ảnh, video phát có tiếng; giả lập máy không có WebGL2 thì hiện ảnh trải phẳng. Bản đăng thật: e2e 65/65, cảnh đầu mở sau 0,8 giây. Khung 390px không tràn; **chưa** thử trên điện thoại thật |
