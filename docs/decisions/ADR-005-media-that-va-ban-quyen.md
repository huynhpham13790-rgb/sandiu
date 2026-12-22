# ADR-005 — Hình ảnh, giọng hát, vị trí thật & bản quyền

- Ngày: 2026-12-21 · Trạng thái: **Chấp nhận** · Bổ sung ADR-003 · Tư liệu của chính nhóm: xem ADR-007

## Bối cảnh
Chủ dự án yêu cầu "hình ảnh thật, giọng thật, vị trí thật" và đưa trang mẫu có ảnh người hát. Ảnh trong trang mẫu
nhiều khả năng do AI tạo; ảnh báo chí về Soọng cô Nam Hòa có bản quyền của tòa soạn. Repo và trang web là công khai.

## Quyết định
1. **Ảnh**: chỉ dùng ảnh có giấy phép tự do (CC0/PD/CC BY/CC BY-SA, giấy phép Unsplash/Pexels) — tải về, nén WebP,
   lưu trong `assets/img/photos/` kèm **tác giả + giấy phép + link gốc** trong `data/media.js`, hiển thị chú thích ảnh.
   Ảnh báo chí: **không** đăng lại; ghi vào danh sách "xin phép" trong `docs/content-status.md`.
2. **Không dùng ảnh do AI tạo** để minh họa người, sự kiện, nghệ nhân như thể ảnh thật. Họa tiết trang trí (thổ cẩm cách điệu,
   logo) là đồ họa vẽ tay bằng SVG, được ghi rõ là "cách điệu".
3. **Giọng hát thật**: **nhúng** video YouTube công khai bằng `youtube-nocookie.com`, chỉ nạp khi người xem bấm (nhanh + riêng tư).
   Không tải video/âm thanh về, không cắt ghép lại. Ghi rõ kênh, nơi quay; video vùng khác (Lục Ngạn, Vĩnh Phúc…) ghi rõ vùng.
   Chỉ đồng bộ lời 3 cột với video khi lời trong video **trùng** lời trong dữ liệu (mốc thời gian lấy bằng công cụ giáo viên).
4. **Vị trí**: chỉ ghim tọa độ có nguồn kiểm chứng (OSM/Wikidata/văn bản); điểm còn ước lượng ghi `minh-hoa` và vẽ nét đứt.
5. **Icon**: bộ Lucide (giấy phép ISC) đặt sẵn trong repo — thay toàn bộ emoji.
