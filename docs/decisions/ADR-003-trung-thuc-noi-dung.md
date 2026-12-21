# ADR-003: Trung thực nội dung — không tự sáng tác tiếng Sán Dìu, mọi dữ liệu có nguồn & trạng thái

- Ngày: 2026-12-21 · Trạng thái: Chấp nhận · Riêng cột chữ gốc: sửa đổi bởi ADR-006 (chữ Hán phục dựng, có gắn nhãn)

## Bối cảnh
Không có bản ghi âm, chữ gốc Hán Nôm, tọa độ xóm, dữ liệu chè. Tự "điền cho đủ" sẽ tạo thông tin sai về
một di sản quốc gia — gây hại cho mục tiêu bảo tồn và uy tín sản phẩm dự thi.

## Quyết định
- Chỉ dùng lời hát **đã công bố** (có phiên âm + dịch), ghi rõ nguồn, nơi sưu tầm (Nam Hòa hay vùng khác).
- Mỗi mục dữ liệu có `status`:
  - `nguon-cong-bo`: trích nguyên văn từ nguồn đã công bố;
  - `suy-luan`: suy ra từ đối chiếu (ví dụ nghĩa từ đơn suy từ lời dịch) — **cần nghệ nhân xác nhận**;
  - `minh-hoa`: giữ chỗ (ví dụ tọa độ minh họa) — **phải thay**;
  - `da-kiem-dinh`: đã được nghệ nhân/giáo viên xác nhận (do người dùng đặt).
- Cột "chữ gốc" để trống khi chưa có, giao diện ghi "chưa số hóa" thay vì bịa.
- Chủ đề "Hát khi hái chè" hiện các bài hát lao động có nguồn + lời mời đóng góp bài hát hái chè.

## Hệ quả
Sản phẩm trung thực, giám khảo thấy rõ quy trình khoa học; giáo viên biết chính xác cần bổ sung gì (`content-status.md`).
