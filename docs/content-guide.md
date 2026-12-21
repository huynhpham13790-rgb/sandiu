# Hướng dẫn cập nhật nội dung (dành cho giáo viên)

Không cần biết lập trình: chỉ sửa các file trong thư mục `data/` bằng trình soạn thảo bất kỳ
(trên GitHub: mở file → biểu tượng ✏️ → sửa → **Commit changes**). Web cập nhật sau 1–2 phút.

> Giữ nguyên dấu ngoặc kép `"…"`, dấu phẩy cuối mỗi dòng, và dấu `{ }` `[ ]`. Sau khi sửa trên máy, chạy `npm test` để kiểm tra lỗi.

## 1. Gắn Google Form đóng góp
1. Vào forms.google.com → tạo biểu mẫu (gợi ý câu hỏi có sẵn ở trang **Góc đóng góp** của web).
2. Bấm **Gửi** → biểu tượng 🔗 → sao chép link dạng `https://docs.google.com/forms/d/e/…/viewform`.
3. Mở `data/config.js`, dán vào `googleFormUrl: "…"`.

## 2. Thêm bản ghi âm cho một bài
1. Chép file (mp3/m4a/mp4, nên 30–60 giây) vào thư mục `media/`, tên không dấu, ví dụ `ca-ngoi-viet-nam.mp3`.
2. Mở `<web>/tools/dong-bo-loi.html` → chọn bài → chọn file → bấm ▶ → mỗi khi nghệ nhân bắt đầu một câu, bấm **Đánh dấu câu** (hoặc phím Space).
3. Bấm **Sao chép**, mở `data/songs.js`, thay phần `media: null,` và `parts: [...]` của bài đó bằng đoạn vừa chép.
4. Điền `credit` (ví dụ `"Ghi âm: nhóm …, 01/2027"`).

## 3. Thêm bài hát mới
Sao chép một khối `{ id: …, … }` trong `data/songs.js` rồi sửa:
- `id`: chữ thường không dấu, nối bằng `-` (không trùng).
- `theme`: `que-huong` | `lao-dong` | `giao-duyen` | `dam-cuoi`.
- `isNamHoa: true` nếu sưu tầm tại Nam Hòa.
- `source`: mã nguồn trong `data/sources.js` (thêm nguồn mới nếu cần, ví dụ `S11: { title, publisher, date, url }`;
  nếu do nghệ nhân cung cấp trực tiếp, ghi publisher là "Nghệ nhân … cung cấp cho nhóm, ngày …").
- `status`: `da-kiem-dinh` khi đã được nghệ nhân xác nhận.
- Mỗi câu: `sd` (chữ gốc, có thể để `""`), `pa` (phiên âm), `vn` (dịch nghĩa).

⚠️ **Không tự đặt lời tiếng Sán Dìu.** Chỉ nhập lời do nghệ nhân cung cấp hoặc đã công bố (ADR-003).

## 4. Từ điển
Thêm một dòng trong `data/dictionary.js`, ví dụ:
`{ word: "…", mean: "…", group: "loi-hat", source: "S11", status: "da-kiem-dinh" },`
Ví dụ trong lời hát được web **tự tìm**. Khi nghệ nhân xác nhận các mục `suy-luan`, đổi thành `da-kiem-dinh`.

## 5. Tọa độ bản đồ
Google Maps → nhấn giữ đúng vị trí → bấm vào cặp số hiện ra để sao chép (ví dụ `21.6215, 105.9305`).
Trong `data/places.js`, sửa `lat`, `lng` và đổi `status: "minh-hoa"` thành `"da-kiem-dinh"`. Thêm nương chè với `type: "che"`.
Chỉ ghim nhà văn hóa, điểm sinh hoạt chung — không ghim nhà riêng nếu chưa được phép.

## 6. Câu hỏi trắc nghiệm, trợ lý
- `data/quiz.js`: mỗi câu có 4 lựa chọn, `answer` là số thứ tự đáp án đúng **tính từ 0** (A=0, B=1, C=2, D=3).
- `data/knowledge.js`: thêm mục `{ id, q: [câu hỏi mẫu], kw: [từ khóa], a: "trả lời", src: ["S…"] }` cho câu hỏi hay gặp.

## 7. Địa chỉ web & QR
Nếu đổi tên miền, sửa `siteUrl` trong `data/config.js` — mã QR và poster tự cập nhật.
