# Kiểm thử

## Lệnh
| Lệnh | Nội dung |
|---|---|
| `npm test` | Chạy cả 3 bộ Node bên dưới (không cần cài gói) |
| `node tests/validate-data.mjs` | Hợp đồng dữ liệu (`docs/contracts/data.md`) — 13 ca |
| `node tests/unit.mjs` | Hàm thuần: bỏ dấu, router, thời gian lời, từ điển, sinh câu hỏi, chấm điểm, trợ lý, link Form — 48 ca |
| `node tests/check-docs.mjs` | Tài liệu khớp code: mỗi REQ có code + test + dòng RTM; đường dẫn trong module-map/RTM tồn tại |
| Mở `<web>/tests/e2e.html` | **Đầu-cuối trên trình duyệt** trong khung 390px (điện thoại): 37 ca thao tác như người dùng; kết quả ở `window.E2E_RESULT` |

Chạy e2e tại máy: `npm run serve` rồi mở `http://localhost:8080/tests/e2e.html`.

## Ca kiểm thử đầu-cuối (`tests/e2e.html`)
REQ-12 nạp đủ trang/thư viện dưới thư mục con · REQ-01 trang chủ · REQ-10 điều hướng dưới, không tràn ngang, vùng chạm ≥ 44px, bảng "Thêm" ·
REQ-02 lọc chủ đề, lời mời đóng góp chủ đề chè · REQ-03 3 cột, tô sáng theo thời gian, bấm câu, trước/sau, bật tắt cột (giữ ≥ 1),
dừng khi rời trang, **đồng bộ theo mốc t của file âm thanh thật (WAV tạo tại chỗ)**, thiếu file → tự chuyển chạy nhịp ·
REQ-04 tìm không dấu, tô sáng, ví dụ, lọc nhóm, trạng thái trống · REQ-05 chấm điểm 90/100, nối 28/30, đoán nghĩa, thi đội luân phiên, kỷ lục ·
REQ-06 ghim, ghim minh họa, đường hành trình, lọc, popup + chỉ đường, **rời bản đồ khi đang zoom không lỗi** ·
REQ-07 trả lời có nguồn, câu ngoài phạm vi không bịa, chip gợi ý, `#/tro-ly` · REQ-08 chưa cấu hình / nhúng iframe ·
REQ-09 **QR đối chiếu từng ô với bộ mã hóa chuẩn** = đúng `siteUrl`, đổi đích, 5 học liệu in · REQ-11 trang nguồn, nguồn trong bài ·
trang 404 · không có lỗi JavaScript.

## Ca kiểm thử thủ công (Chrome thật)
| Mã | REQ | Bước | Kết quả mong đợi |
|---|---|---|---|
| TC-M01 | REQ-01, REQ-10 | Mở trang chủ ở khung 390px, cuộn hết trang | Bố cục 1 cột, chữ đọc rõ, thanh dưới cố định |
| TC-M02 | REQ-03 | Mở một bài, bấm ▶ | Câu được tô đỏ lần lượt, tự cuộn trong khung lời |
| TC-M03 | REQ-03 | Bài có bản ghi: **bấm ▶ bằng chuột/ngón tay thật** (Chrome chặn tự phát nên không tự động hóa được) | Nhãn "🎧 Bản ghi", lời chuyển đúng mốc t; hết bài nút trở về ▶ |
| TC-M04 | REQ-03 | Công cụ `tools/dong-bo-loi.html`: chọn bài, nạp tệp, đánh dấu từng câu | Nút báo "Đã đánh dấu đủ"; đoạn mã sinh ra là JS hợp lệ, đủ mốc t |
| TC-M05 | REQ-06 | Bản đồ: chạm từng điểm, thử thu phóng | Nền OSM hiện, popup đúng nội dung |
| TC-M06 | REQ-09 | Quét QR (poster in) bằng điện thoại | Mở đúng trang web công khai |
| TC-M07 | REQ-12 | Mở bản trên GitHub Pages, chạy `tests/e2e.html` | Tất cả đạt |

## Kết quả lần chạy gần nhất (2026-12-21, Chrome trên Linux)
| Bộ | Kết quả |
|---|---|
| `npm test` | 13 + 48 + 18 ca — đạt hết |
| `tests/e2e.html` tại máy (`/sandiu/` qua máy chủ thử, và `npm run serve`) | 37/37 đạt |
| `tests/e2e.html` trên GitHub Pages (TC-M07) | 37/37 đạt, không lỗi console |
| TC-M01, TC-M02, TC-M05 (xem giao diện 390px và màn hình máy tính) | Đạt |
| TC-M03 (phát bản ghi thật bằng cú bấm thật), TC-M04 (công cụ đồng bộ) | Đạt |
| TC-M06 (quét QR bằng điện thoại thật) | **Chưa làm** — mới đối chiếu từng ô QR với bộ mã hóa chuẩn trong e2e |
| Mở trực tiếp `index.html` từ ổ đĩa (`file://`) | **Chưa kiểm thử** |
