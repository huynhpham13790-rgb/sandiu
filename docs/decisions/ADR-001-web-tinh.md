# ADR-001: Web tĩnh HTML/CSS/JS thuần, không bước build

- Ngày: 2026-12-21 · Trạng thái: Chấp nhận

## Bối cảnh
Người duy trì là giáo viên, cần sửa nội dung dễ; web phải lên GitHub Pages miễn phí, mở nhanh trên điện thoại
khi giám khảo quét QR; không có máy chủ.

## Phương án
1. React/Vite (SPA có build) — mạnh nhưng cần Node để build, khó cho người không chuyên.
2. Trình tạo site tĩnh (Jekyll/Hugo) — phải học template.
3. **HTML/CSS/JS thuần + router hash + dữ liệu dạng `data/*.js`** — mở thẳng là chạy.

## Quyết định
Chọn (3). Dữ liệu là file `.js` gán vào `window.SD` (không phải `.json` + `fetch`) để **mở trực tiếp
`index.html` bằng trình duyệt cũng chạy** (fetch bị chặn ở `file://`). Thư viện (Leaflet, QR) đặt sẵn trong
`assets/vendor/`. Mọi đường dẫn tương đối → chạy được dưới `https://<user>.github.io/sandiu/`.

## Hệ quả
+ Không cần build, sửa nội dung là thấy ngay. + Không phụ thuộc CDN.
− Không có kiểm tra kiểu; bù bằng `tests/validate-data.mjs` kiểm tra cấu trúc dữ liệu.
