# ADR-004 — Nhiều trang dựng sẵn (prerender) để chuẩn SEO

- Ngày: 2026-12-21 · Trạng thái: **Chấp nhận** · Thay thế một phần ADR-001 (mục "không có bước build")
- Người yêu cầu: chủ dự án ("chưa chuẩn SEO")

## Bối cảnh
Bản 1.0 là ứng dụng một trang dùng `#/…`. Máy tìm kiếm coi mọi `#/…` là **một trang duy nhất**; nội dung (lời hát,
từ điển, hỏi đáp) do JS vẽ nên không có trong HTML gốc, không có tiêu đề/mô tả riêng từng trang, không có sitemap.

## Phương án
1. Giữ SPA `#`, thêm thẻ meta — **không giải quyết** (vẫn 1 URL).
2. SPA với History API + 404.html chuyển hướng trên GitHub Pages — URL đẹp nhưng HTML gốc vẫn rỗng, mã trả về 404.
3. Framework SSG (Astro/Eleventy/Next) — mạnh nhưng thêm hàng trăm gói phụ thuộc, giáo viên khó bảo trì.
4. **Tự dựng sẵn bằng một script Node không phụ thuộc** (`scripts/build.mjs`): đọc `data/*.js`, xuất mỗi trang một file
   `…/index.html` đầy đủ nội dung + meta + JSON-LD, rồi JS chỉ **tăng cường** (trình phát, quiz, bản đồ, tìm kiếm, trợ lý).

## Quyết định
Chọn **4**. Mã nguồn giữ nguyên tinh thần ADR-001 (HTML/CSS/JS thuần, không framework, không gói npm), chỉ thêm bước
`npm run build` → thư mục `_site/`. **GitHub Actions** dựng và triển khai `_site/` lên Pages mỗi lần đẩy lên `main`.

## Hệ quả
- URL mới: `/sandiu/`, `/sandiu/lan-dieu/`, `/sandiu/lan-dieu/<chủ đề>/`, `/sandiu/bai-hat/<id>/`, `/sandiu/ghi-am/`,
  `/sandiu/nghe-nhan/`, `/sandiu/tu-dien/`, `/sandiu/hoc-doi-dap/`, `/sandiu/ban-do/`, `/sandiu/hoi-dap/`, `/sandiu/dong-gop/`,
  `/sandiu/hoc-lieu/`, `/sandiu/nguon/`. Liên kết cũ dạng `#/…` (QR đã in) được trang chủ tự chuyển sang URL mới.
- Mọi đường dẫn nội bộ vẫn tương đối (tính theo độ sâu trang) ⇒ chạy được dưới `/sandiu/` và ở máy.
- Sửa dữ liệu xong phải `npm run build` để xem tại máy; trên GitHub thì Actions tự dựng.
- Kiểm thử e2e chạy trên `_site/`.
