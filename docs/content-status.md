# Tình trạng nội dung — việc cần giáo viên / nhóm bổ sung

> Trang web **chạy đầy đủ chức năng**, nhưng **nội dung chưa hoàn thiện**. Bảng dưới liệt kê chính xác phần nào
> là thật (có nguồn), phần nào đang giữ chỗ. Trang `nguon/` trên web hiển thị số liệu này tự động.

| Hạng mục | Hiện có | Còn thiếu / cần làm | Ưu tiên |
|---|---|---|---|
| Giọng hát thật | **7 video của nhóm dự án** (ADR-007) và **15 video YouTube nhúng** (7 Nam Hòa, 3 Đồng Hỷ, 1 Thái Nguyên khác, 4 vùng khác) | Video nhóm: thầy đặt tên cho "Hái chè trên nương" và "Gặp gỡ trên nương chè" (chưa có ghi chú); chép lời bài "Hát về cây chè". Video YouTube: chưa ai nghe lại để chọn đoạn 30–60 giây và đối chiếu lời | ⭐⭐⭐ |
| Bản ghi khớp lời | **10/10 bài**. Riêng "Hát chào đón hai họ" mới có 4 câu Họ nhà gái (ADR-012). Mốc câu lấy bằng máy nhận giọng nói và khoảng nghỉ, **chưa có người nghe kiểm tra** | Bản ghi 4 câu Họ nhà trai đáp; nghe lại mốc câu bằng `tools/dong-bo-loi.html` | ⭐⭐⭐ |
| Ảnh thật | **4 ảnh + 4 khung hình của nhóm dự án** (nghệ nhân, học sinh, nương chè, đình Đồng Chốc) và 4 ảnh giấy phép tự do | Xác nhận đã có sự đồng ý của người trong ảnh, video (học sinh: cả phụ huynh) | ⭐⭐⭐ |
| Lời hát Nam Hòa | **10/10 bài** có bản ghi giọng hát Nam Hòa (chủ dự án xác nhận 26/12/2026). Phần chữ: 1 bài từ Báo QĐND 2025, 9 bài từ tư liệu đã công bố ở nơi khác (đa số Lục Ngạn – Bắc Giang), có ghi ở từng bài | Tên người hát 9 bản ghi; nhờ người hát đối chiếu phần chữ với bản Nam Hòa | ⭐⭐⭐ |
| Cột "Tiếng Sán Dìu (chữ gốc)" | **52/52 câu có chữ Hán phục dựng** (ADR-006, `sdStatus: "suy-luan"`, nhãn "phục dựng – chưa kiểm chứng"): 248 chữ hai lượt phục dựng trùng nhau, 80 chữ đánh dấu chưa chắc. Không có bản chép tay nào công khai để đối chiếu (đã tìm 21/12/2026) | Nhờ nghệ nhân có sách chép tay (ông Diệp Minh Tài, bà Miêu Thị Nguyệt…) đối chiếu, sửa theo docs/content-guide.md mục 3b. Ưu tiên các câu đám cưới (chao-don-hai-ho, dang-ruou-gia-tien) và "Súi Nam nam ngữ hồ sọng hang" — gần như đoán hoàn toàn | ⭐⭐ |
| Bài "Hát khi hái chè" | Có video "Hát về cây chè" nhưng **chưa có lời** trong Kho làn điệu | Nhờ các ông, các bà chép lời – dịch nghĩa bài trong video | ⭐⭐ |
| Từ điển | 30 mục: 20 có nguồn, **10 "suy luận"** (nghĩa suy từ đối chiếu lời ↔ dịch) | Nghệ nhân xác nhận 10 mục suy luận → đổi `status` thành `da-kiem-dinh` | ⭐⭐ |
| Tọa độ bản đồ | 3 điểm có nguồn (trung tâm xã theo OSM, Bảo tàng, CLB Tam Thái — Đồng Hỷ); **4 điểm minh họa** (xóm Na Quán, Bờ Suối, Chí Son, đình làng Đồng Chốc) | Đã tìm thấy vị trí nhà văn hóa xóm Na Quán và Chí Son trên Google Maps nhưng **chưa dùng** (cần người dùng tự mở Google Maps xác nhận). Bờ Suối: chưa tìm thấy. Vùng chè: có số liệu 183 ha (Báo TN 2023), chưa có tọa độ đồi chè | ⭐⭐ |
| Đình làng Đồng Chốc (tham quan 360°, video) | 4 ảnh toàn cảnh, 1 video thuyết minh, phần giới thiệu chép theo lời thuyết minh (REQ-21). Niên đại, tên cũ, người được thờ, kiến trúc khớp bài "Lễ cắt băng khánh thành đình làng Đồng Chốc" của Cổng TTĐT Đồng Hỷ (trang gốc đã gỡ, chỉ còn trích đoạn trong máy tìm kiếm, 28/12/2026) | Tọa độ đúng của đình; năm huấn luyện cán bộ mới có theo lời đọc trong video ("những năm 1950"), chưa có nguồn khác; người nghe lại mốc lời thuyết minh (lấy bằng máy nhận giọng nói); cách viết tên cũ "Khuân Phú"; tên gọi gian thờ bên; nguồn ảnh tư liệu và bản đồ trong video | ⭐⭐ |
| Google Form đóng góp | **Đã gắn** form mới của nhóm (11 câu hỏi; câu 8 tải tệp lên nên người gửi phải đăng nhập Google) — câu trả lời xem ở Google Forms của chủ biểu mẫu | Định kỳ xem câu trả lời, đối chiếu với nghệ nhân rồi cập nhật dữ liệu | ✅ |
| Nhóm Zalo "CLB Âm vang Soọng Cô" | **Đã gắn** mã QR và nút vào nhóm (27/12/2026) | Bật duyệt thành viên trong Zalo vì link công khai; thử quét bằng điện thoại thật | ⭐ |
| Tên nhóm/trường | Trống | Điền `author` trong `data/config.js` (nếu muốn hiện) | ⭐ |
| Ảnh nghệ nhân/trang phục | Đủ ảnh chân dung 4 nghệ nhân (ADR-010); 2 ảnh từ Báo QĐND | Giữ lại tin nhắn/giấy đồng ý cho dùng ảnh | ✅ |

## Mâu thuẫn nguồn cần xác minh
- **Tên nghệ nhân Vi Thị Tranh**: Cổng TTĐT xã (2023) viết "Chanh"; web dùng "Tranh" theo chủ dự án (24/12/2026).
- **Tình trạng CLB Soọng Cô xã Nam Hòa**: Cổng TTĐT xã (2023) nói đang duy trì; Báo QĐND (2025) nói CLB xã đã giải thể,
  còn nhóm ở từng xóm. Web đang trình bày cả hai và ghi "cần xác minh".
- Một số lời dịch trong nguồn có câu khó hiểu (bài "Đến xuân hoa nở sớm") và lỗi in ("hpp") — đã ghi chú trong bài.
