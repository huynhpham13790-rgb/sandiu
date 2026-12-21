# Tình trạng nội dung — việc cần giáo viên / nhóm bổ sung

> Trang web **chạy đầy đủ chức năng**, nhưng **nội dung chưa hoàn thiện**. Bảng dưới liệt kê chính xác phần nào
> là thật (có nguồn), phần nào đang giữ chỗ. Trang `nguon/` trên web hiển thị số liệu này tự động.

| Hạng mục | Hiện có | Còn thiếu / cần làm | Ưu tiên |
|---|---|---|---|
| Giọng hát thật | **15 video YouTube nhúng** (7 Nam Hòa, 3 Đồng Hỷ, 1 Thái Nguyên khác, 4 vùng khác) — mọi ID đã kiểm tra nhúng được; đã xem khung hình 25/50/75% để chắc có người biểu diễn, chưa nghe hết (đã bỏ 1 video chỉ là trình chiếu ảnh) | Chưa ai nghe lại để chọn đoạn 30–60 giây (`start`/`end`, `verified`) và đối chiếu lời với bài trong kho (`song`) | ⭐⭐⭐ |
| Bản ghi khớp lời (30–60 giây) | **0 bài** — trình phát đang "chạy lời theo nhịp" | Thu âm nghệ nhân Nam Hòa (có sự đồng ý), đặt vào `media/`, lấy mốc bằng `tools/dong-bo-loi.html` | ⭐⭐⭐ |
| Ảnh thật | **7 ảnh** giấy phép tự do (Wikimedia Commons): đồi chè Vô Tranh, Văn Hán; Núi Voi (Đồng Hỷ); Bảo tàng VHCDT; ẩm thực và hiện vật Sán Dìu | **Không có ảnh tự do nào chụp người Sán Dìu hát Soọng Cô ở Nam Hòa.** Ảnh đồi chè không phải Nam Hòa (chú thích ghi rõ). Cần ảnh tự chụp hoặc xin phép (Báo Thái Nguyên, Báo Văn hóa, Bảo tàng VHCDT) | ⭐⭐⭐ |
| Lời hát Nam Hòa | **1 bài** (Hát ca ngợi Việt Nam — Báo QĐND 2025) | 9 bài còn lại là tư liệu **Lục Ngạn – Bắc Giang** (đã công bố). Nên thay/bổ sung bằng bài của nghệ nhân Nam Hòa | ⭐⭐⭐ |
| Cột "Tiếng Sán Dìu (chữ gốc)" | **52/52 câu có chữ Hán phục dựng** (ADR-006, `sdStatus: "suy-luan"`, nhãn "phục dựng – chưa kiểm chứng"): 248 chữ hai lượt phục dựng trùng nhau, 80 chữ đánh dấu chưa chắc. Không có bản chép tay nào công khai để đối chiếu (đã tìm 21/12/2026) | Nhờ nghệ nhân có sách chép tay (ông Diệp Minh Tài, bà Miêu Thị Nguyệt…) đối chiếu, sửa theo docs/content-guide.md mục 3b. Ưu tiên các câu đám cưới (chao-don-hai-ho, dang-ruou-gia-tien) và "Súi Nam nam ngữ hồ sọng hang" — gần như đoán hoàn toàn | ⭐⭐ |
| Bài "Hát khi hái chè" | Chưa có bài hái chè; chủ đề đang dùng bài hát lao động | Sưu tầm bài hái chè ở Nam Hòa | ⭐⭐ |
| Từ điển | 30 mục: 20 có nguồn, **10 "suy luận"** (nghĩa suy từ đối chiếu lời ↔ dịch) | Nghệ nhân xác nhận 10 mục suy luận → đổi `status` thành `da-kiem-dinh` | ⭐⭐ |
| Tọa độ bản đồ | 3 điểm có nguồn (trung tâm xã theo OSM, Bảo tàng, CLB Tam Thái — Đồng Hỷ); **3 điểm minh họa** (xóm Na Quán, Bờ Suối, Chí Son) | Đã tìm thấy vị trí nhà văn hóa xóm Na Quán và Chí Son trên Google Maps nhưng **chưa dùng** (cần người dùng tự mở Google Maps xác nhận). Bờ Suối: chưa tìm thấy. Vùng chè: có số liệu 183 ha (Báo TN 2023), chưa có tọa độ đồi chè | ⭐⭐ |
| Google Form đóng góp | **Đã gắn** (11 câu hỏi, không thu thập email, ai có link đều gửi được) — câu trả lời xem ở Google Forms của chủ biểu mẫu | Định kỳ xem câu trả lời, đối chiếu với nghệ nhân rồi cập nhật dữ liệu | ✅ |
| Tên nhóm/trường | Trống | Điền `author` trong `data/config.js` (nếu muốn hiện) | ⭐ |
| Ảnh nghệ nhân/trang phục | Chưa có (trang Nghệ nhân dùng chữ viết tắt thay ảnh) | Chỉ dùng ảnh tự chụp hoặc được phép; xin phép người trong ảnh | ⭐⭐ |

## Mâu thuẫn nguồn cần xác minh
- **Tình trạng CLB Soọng Cô xã Nam Hòa**: Cổng TTĐT xã (2023) nói đang duy trì; Báo QĐND (2025) nói CLB xã đã giải thể,
  còn nhóm ở từng xóm. Web đang trình bày cả hai và ghi "cần xác minh".
- Một số lời dịch trong nguồn có câu khó hiểu (bài "Đến xuân hoa nở sớm") và lỗi in ("hpp") — đã ghi chú trong bài.
