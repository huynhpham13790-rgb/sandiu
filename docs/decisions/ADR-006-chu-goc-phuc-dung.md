# ADR-006: Hiển thị chữ gốc (chữ Hán) phục dựng, có gắn nhãn

- Ngày: 2026-12-21 · Trạng thái: Chấp nhận · Người quyết định: chủ dự án (yêu cầu trực tiếp)
- Sửa đổi một phần ADR-003 (chỉ riêng cột chữ gốc).

## Bối cảnh
Cột "Chữ gốc Sán Dìu" trống ở cả 52 câu. Đã tìm (21/12/2026) trong mọi nguồn lời hát (S2, S5 kèm PDF, S6), báo chí và Wikimedia Commons:
không nguồn công bố nào in chữ Hán của các câu này; sách chép tay có thật nhưng chưa số hóa công khai. Chủ dự án yêu cầu: không có bản
chép tay thì "dịch ngược" từ phiên âm, chấp nhận có chữ sai vì trang có Góc đóng góp để cộng đồng sửa.

## Các phương án
1. Để trống đến khi có sách chép tay (ADR-003 cũ) — trung thực nhưng cột trống mãi.
2. Phục dựng, hiển thị như chữ thật — **loại**: người xem sẽ tưởng là chữ trong sách của nghệ nhân.
3. **Phục dựng, gắn nhãn rõ "phục dựng – chưa kiểm chứng", đánh dấu chữ chưa chắc** — chọn.

## Quyết định
- Mỗi câu có chữ gốc phải có `sdStatus`: `suy-luan` (phục dựng), `nguon-cong-bo` (chép từ nguồn đã công bố), `da-kiem-dinh` (nghệ nhân đã đối chiếu).
- Cách phục dựng: hai lượt làm **độc lập**, mỗi lượt chỉ có phiên âm (`pa`) + dịch nghĩa (`vn`), chọn 1 chữ phồn thể/âm tiết theo cách đọc
  tiếng Quảng Đông (Việt ngữ) – Khách Gia – Hán Việt và nghĩa câu dịch. Chữ hai lượt trùng nhau giữ nguyên; chữ khác nhau lấy phương án
  có độ tin cậy cao hơn và bọc trong `[ ]` → hiển thị mờ, gạch chấm ("chữ chưa chắc").
- Giao diện: tiêu đề cột có nhãn "phục dựng – chưa kiểm chứng"; dưới bảng có lời giải thích; bản in có dấu * và chú thích.
  Nhãn "Có nguồn công bố" của bài chỉ áp dụng cho phiên âm + dịch nghĩa. Chữ gốc **không** đưa vào dữ liệu có cấu trúc (JSON-LD) cho máy tìm kiếm.
- Lời hát (phiên âm, dịch nghĩa) vẫn theo ADR-003: không sáng tác, phải có nguồn.

## Hệ quả
- Cột chữ gốc có nội dung để học sinh thấy hình thức chữ viết Soọng Cô, nhưng **có thể sai** — đặc biệt các từ địa phương không có chữ Hán chuẩn.
- Khi nghệ nhân đối chiếu sách chép tay: sửa `sd`, bỏ `[ ]`, đặt `sdStatus: "da-kiem-dinh"` (hướng dẫn ở docs/content-guide.md).
- Kiểm thử `tests/validate-data.mjs` bắt buộc: có `sdStatus` hợp lệ, số chữ Hán = số âm tiết phiên âm.
