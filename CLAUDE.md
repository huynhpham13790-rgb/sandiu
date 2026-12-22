# Hướng dẫn cho tác tử AI / người phát triển

Bản đồ tài liệu: `docs/requirements.md` (REQ) → `docs/module-map.md` (ở đâu) → `docs/architecture.md` (thế nào)
→ `docs/decisions/` (vì sao) → `docs/testing.md` (đúng là gì) → `docs/rtm.md` (truy vết) → `docs/content-status.md`.

## Quy tắc bắt buộc
1. Mỗi thay đổi đáng kể: cập nhật code **và** tài liệu liên quan trong cùng commit; ghi `CHANGELOG.md`.
2. Chạy `npm test` (kiểm tra dữ liệu + tài liệu) trước khi commit; phải xanh.
3. **Không tự sáng tác lời/từ tiếng Sán Dìu** (ADR-003). Dữ liệu mới phải có `source` và `status`.
   Ngoại lệ duy nhất: chữ Hán ở cột chữ gốc được phục dựng **có gắn nhãn** `sdStatus: "suy-luan"` theo quy trình ADR-006.
4. Không đưa khóa API / thông tin cá nhân vào repo (repo công khai).
5. Chỉ dùng đường dẫn tương đối (site chạy ở gốc `vanhoasoongco.github.io`; địa chỉ cũ `/sandiu/` chuyển hướng, ADR-008).
6. Thay đổi cấu trúc dữ liệu (`docs/contracts/data.md`) là thay đổi rủi ro cao: cập nhật validator + tài liệu + ADR.
