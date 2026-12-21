# ADR-001: Web tĩnh HTML/CSS/JS thuần, không bước build

- Ngày: 2026-12-21 · Trạng thái: Chấp nhận · Người duyệt: chủ dự án (chọn giữ JS thuần sau khi cân nhắc Rust)

## Bối cảnh
Người duy trì là giáo viên, cần sửa nội dung dễ; web phải lên GitHub Pages miễn phí, mở nhanh trên điện thoại
khi giám khảo quét QR; không có máy chủ.

## Phương án
1. React/Vite (SPA có build) — mạnh nhưng cần Node để build, khó cho người không chuyên.
2. Trình tạo site tĩnh (Jekyll/Hugo) — phải học template.
3. **HTML/CSS/JS thuần + router hash + dữ liệu dạng `data/*.js`** — mở thẳng là chạy.
4. Rust → WebAssembly (Leptos/Yew) — người dùng hỏi "để tối ưu hiệu năng" (21/12/2026). Bị loại vì:
   trang là web tĩnh chạy ở trình duyệt, khối lượng tính toán rất nhỏ (chạy lời, tra ~30 từ, chấm quiz);
   gói WASM + JS keo nặng hơn nhiều so với JS thuần ⇒ **mở lần đầu chậm hơn** trên 4G khi giám khảo quét QR;
   cần cài toolchain + build/CI mỗi lần sửa ⇒ giáo viên khó cập nhật nội dung.

## Quyết định
Chọn (3). Dữ liệu là file `.js` gán vào `window.SD` (không phải `.json` + `fetch`) để **mở trực tiếp
`index.html` bằng trình duyệt cũng chạy** (fetch bị chặn ở `file://`). Thư viện (Leaflet, QR) đặt sẵn trong
`assets/vendor/`. Mọi đường dẫn tương đối → chạy được dưới `https://<user>.github.io/sandiu/`.

## Hệ quả
+ Không cần build, sửa nội dung là thấy ngay. + Không phụ thuộc CDN.
− Không có kiểm tra kiểu; bù bằng `tests/validate-data.mjs` kiểm tra cấu trúc dữ liệu.
