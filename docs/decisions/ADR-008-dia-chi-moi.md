# ADR-008 — Địa chỉ mới vanhoasoongco.github.io

- Ngày: 2026-12-22 · Trạng thái: **Chấp nhận** (chủ dự án yêu cầu)

## Bối cảnh
Thầy cần địa chỉ dễ nhớ, miễn phí, không hết hạn. GitHub cấp `<tên>.github.io` cho tài khoản hoặc tổ chức mang tên đó.

## Phương án
1. Đổi tên tài khoản cá nhân — ảnh hưởng mọi repo khác và mọi liên kết của chủ tài khoản. Loại.
2. **Tổ chức `vanhoasoongco` + repo `vanhoasoongco.github.io`** — chạy ở gốc tên miền, tách khỏi tài khoản cá nhân.

## Quyết định
Phương án 2. Cùng một mã nguồn đẩy lên hai repo: repo mới đăng trang thật; repo `sandiu` chạy `scripts/redirects.mjs`
để mọi địa chỉ cũ `…/sandiu/…` tự chuyển sang trang tương ứng (GitHub không tự chuyển hướng cho Pages).

## Hệ quả
- Mỗi lần cập nhật phải đẩy lên cả hai repo (`git push` đã cấu hình hai địa chỉ đẩy trên máy chủ dự án).
- `robots.txt` nay nằm ở gốc tên miền nên máy tìm kiếm đọc được.
- Sau này mua tên miền riêng: sửa `siteUrl` và cài tên miền trong Pages của repo mới.
