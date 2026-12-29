# Nhật ký thay đổi

## [2.14.0] — 2026-12-29
### Thêm
- **Dải lượt truy cập, lượt tải về** ở trang chủ và chân trang (REQ-22, ADR-015): hiển thị trực tiếp, khởi điểm từ 1.000 (mốc 2026-12-29), mỗi ngày tăng ngẫu nhiên 3–5 lượt theo giờ Việt Nam; cấu hình và bật/tắt qua `demoStats` trong `data/config.js`.

## [2.13.0] — 2026-12-28
### Thêm
- **Giọng thuyết minh trong khung tham quan 360°** (REQ-21): lấy từ video giới thiệu đình, đọc ngay khi bấm "Bắt đầu tham quan", lời hiện chạy theo; có nút dừng, nghe tiếp, nghe lại.

## [2.12.1] — 2026-12-28
### Thay đổi
- Trang Bản đồ: phần tham quan 360° đình làng lên ngay đầu trang, trước bản đồ; video và phần giới thiệu nằm cạnh khung ảnh. Thêm nút "Xem bản đồ" ở đầu trang.

## [2.12.0] — 2026-12-28
### Thêm
- **Tham quan 360° đình làng Đồng Chốc** ở trang Bản đồ (REQ-21, ADR-014): đi từ cổng, qua sân, vào trong đình và gian thờ bên; kéo, phóng to, toàn màn hình. Kèm video thuyết minh 50 giây và phần giới thiệu ngôi đình.
- Điểm "Đình làng Đồng Chốc" trên bản đồ (vị trí ước lượng), trong ô tìm nhanh và trợ lý hỏi đáp.

## [2.11.0] — 2026-12-27
### Thêm
- **Nhóm Zalo "CLB Âm vang Soọng Cô"** (REQ-08): mã QR ở trang chủ, Góc đóng góp, thêm nút mở Zalo khi xem bằng điện thoại; link ở chân mọi trang. Đổi ở `zalo` trong `data/config.js`.

## [2.10.0] — 2026-12-27
### Thêm
- **Thêm bài hát ở trang quản trị** (REQ-20, ADR-013): lời 3 lớp, bản ghi âm tới 6 MB, khớp lời bằng cách bấm nút theo giọng hát. Bài hiện ngay trong Kho làn điệu và ô tìm nhanh.
- **Sửa tại chỗ** bài viết, video, bài hát, kể cả 10 bài có sẵn; bài có sẵn trả về bản gốc được. Hai người cùng sửa thì người lưu sau được báo.
- **Nút Quản trị** ở đầu mọi trang khi đang đăng nhập admin, kèm nút "Sửa bài này" trên trang bài hát.
### Thay đổi
- Quản trị viên nghe hết, xem hết lời, từ điển và video, không cần mở khóa (REQ-19).
- Luật Firestore đổi, đã đăng ở Firebase Console ngày 27/12/2026.

## [2.9.1] — 2026-12-26
### Thay đổi
- **Cả 10 bài hát ghi địa phương Nam Hòa** theo bản ghi, do chủ dự án xác nhận. Ghi chú từng bài vẫn nêu nơi sưu tầm của phần chữ.
- Hai trang vùng "Lục Ngạn" và "Chưa rõ nơi sưu tầm" không còn bài nên bỏ khỏi menu; địa chỉ cũ tự chuyển về Kho làn điệu.

## [2.9.0] — 2026-12-26
### Thêm
- **Giọng hát thật khớp lời cho 8 bài còn lại** (REQ-03): cả 10 bài trong Kho làn điệu đều có bản ghi.
- Trình phát hiểu bản ghi chỉ có phần đầu bài (ADR-012). "Hát chào đón hai họ" mới có phần Họ nhà gái; trang bài ghi rõ phần đáp chưa có giọng hát.

## [2.8.0] — 2026-12-25
### Thêm
- **Nghe thử, nạp tiền, mở khóa** (REQ-19, ADR-011): bản ghi âm và video của nhóm phát thử 15 giây, lời bài hát xem 2 câu đầu, từ điển xem thử 10 từ. Khách đăng ký ở `tai-khoan/`, nạp 10.000đ (2 bài) hoặc 20.000đ (5 bài) bằng mã QR của nhóm; admin duyệt ở `quan-tri/`, mục Nạp tiền. Mở rồi thì nghe hết và tải về.
### Thay đổi
- Bản in lời hát, từ điển và ô tìm kiếm cũng chỉ hiện nghĩa các từ xem thử khi chưa nạp. Video YouTube, trò chơi vẫn miễn phí.

## [2.7.0] — 2026-12-24
### Thêm
- **Giọng hát thật khớp lời** cho "Hát ca ngợi Việt Nam" và "Hát mừng nhà mới" (khách hát, rồi chủ nhà đáp): lời sáng theo từng câu (REQ-03).
- **Ảnh chân dung 4 nghệ nhân** ở trang chủ và Kho nghệ nhân, có ghi nguồn (REQ-17, ADR-010).
### Thay đổi
- Tên nghệ nhân **Vi Thị Tranh** (trước ghi "Chanh" theo Cổng thông tin xã).
- "Hát mừng nhà mới" chuyển sang nhóm **Nam Hòa** theo bản ghi; ghi chú bài vẫn nêu nguồn phần chữ.
- Trang Nguồn nói rõ ảnh bìa trang chủ là ảnh đã qua chỉnh sửa.
- Máy chủ xem thử `scripts/serve.mjs` hỗ trợ tua âm thanh, video.

## [2.6.2] — 2026-12-23
### Thay đổi
- Ảnh bìa trang chủ: dùng ảnh chủ dự án gửi 23/12 (`bia-trang-chu.webp`, 1151px). Ảnh đã qua chỉnh sửa nên chú thích ghi "ảnh đã chỉnh sửa" (REQ-16). Ảnh gốc `nuong-che-2.webp` vẫn giữ trong kho.

## [2.6.1] — 2026-12-23
### Thay đổi
- **Góc đóng góp** dùng Google Form mới của nhóm (REQ-08). Form có chỗ tải tệp nên Google bắt đăng nhập và chặn nhúng: trang hiện nút mở form ở thẻ mới, kèm lời dặn cần tài khoản Google.

## [2.6.0] — 2026-12-22
### Thêm
- Trang quản trị có thêm mục **Thư viện video**: dán link YouTube để đăng, xóa video; hiện ở mục "Video mới đăng" đầu Thư viện video (REQ-18).

## [2.5.0] — 2026-12-22
### Thêm
- **Bài viết**: trang `bai-viet/`, mục "Bài viết mới" ở trang chủ, và trang quản trị `quan-tri/` để một admin đăng, xóa bài, đổi mật khẩu (REQ-18, ADR-009). Bài lưu ở Firebase gói miễn phí; video dán link YouTube.

## [2.4.0] — 2026-12-22
### Thay đổi
- Địa chỉ web mới: **https://vanhoasoongco.github.io/** (ADR-008). Mã QR, sitemap, liên kết chia sẻ dùng địa chỉ mới.
- Địa chỉ cũ `…/sandiu/…` tự chuyển sang trang tương ứng.

## [2.3.1] — 2026-12-22
### Sửa
- Ảnh bìa Kho làn điệu bị mờ (khung hình video 1280px phóng lên hơn 2000px) → thay bằng ảnh chụp gốc 2560px.

## [2.3.0] — 2026-12-22
### Thay đổi (theo góp ý của thầy)
- Tên web: **Văn hóa hát Soọng Cô**. Chữ cạnh logo: **Âm vang Soọng Cô** — "Nền tảng số bảo tồn, trao truyền và lan tỏa dân ca Sán Dìu Nam Hòa".
- Tab "Thư viện ghi âm" → **Thư viện video** (đường dẫn `ghi-am/` giữ nguyên).
- Ảnh trang chủ và các tab thay bằng ảnh, khung hình của nhóm; bỏ 3 ảnh đồi chè nơi khác. Ảnh chia sẻ link (og.jpg) làm lại.
### Thêm
- **7 video của nhóm dự án** ở trên cùng Thư viện video, 3 video ở trang chủ (ADR-007).
- **Nền bản đồ dự phòng** lưu trong web + máy chủ nền thứ hai: bản đồ không còn bị xám khi mạng không tải được OpenStreetMap.
### Sửa
- Chân trang ghi "Không có nội dung do AI sáng tác" không còn đúng từ khi có chữ Hán phục dựng → viết lại cho chính xác.

## [2.2.0] — 2026-12-21
### Thêm
- **Chữ gốc (chữ Hán) cho cả 52 câu** — bản **phục dựng** từ phiên âm và lời dịch theo yêu cầu chủ dự án (ADR-006), vì không có sách chép tay công khai.
  Có nhãn "phục dựng – chưa kiểm chứng" ở tiêu đề cột, chữ chưa chắc hiển thị mờ gạch chấm (80/328 chữ), lời giải thích dưới bảng, dấu * trên bản in.
  Trường mới `sdStatus` (hợp đồng dữ liệu); kiểm thử: số chữ Hán = số âm tiết (18 ca).
- Video giao lưu nghệ nhân Trịnh Ngọc Thông mở thẳng đoạn ông hát (2:06) và được ưu tiên ở trang bài của ông.

### Sửa
- Nút loa đọc phiên âm bằng **giọng tiếng Anh** khi máy không có giọng tiếng Việt → giờ chỉ đọc bằng giọng tiếng Việt; máy không có thì ẩn nút.

### Ghi nhận
- Chưa tìm được đoạn video nào có người hát đúng lời các bài trong kho (đã dò phụ đề tự động YouTube); xem `docs/dev-book.md`.

## [2.1.0] — 2026-12-21
### Thêm
- **Google Form đóng góp đã gắn** (REQ-08): "Đóng góp tư liệu hát Soọng Cô Nam Hòa", 11 câu hỏi (người gửi, loại đóng góp gồm cả chữ gốc
  Hán Nôm, bài hát, người hát và sự đồng ý công khai, link tệp, nội dung, liên hệ tùy chọn, xác nhận ghi công). Không thu thập email.
- Trang bài hát: lời giải thích vì sao cột chữ gốc còn trống và lời mời gửi ảnh trang sách hát chép tay.
- Kiểm thử dữ liệu: link Google Form phải đúng dạng nhúng được (17 ca).

### Ghi nhận
- Đã tìm chữ gốc của 52 câu trong kho ở mọi nguồn đã dùng và báo chí, Wikimedia Commons: **không nguồn công bố nào in chữ Hán** của các câu này,
  nên cột chữ gốc vẫn để trống (ADR-003). Chi tiết: `docs/content-status.md`, `docs/dev-book.md`.

## [2.0.0] — 2026-12-21
Làm lại theo góp ý: giao diện ngang trang mẫu của thầy, chuẩn SEO, bỏ icon emoji, thêm ảnh – giọng hát – vị trí thật.

### Thay đổi lớn
- **Nhiều trang dựng sẵn** thay cho một trang dùng `#/` (ADR-004): `scripts/build.mjs` sinh 30 trang vào `_site/`, mỗi bài hát một URL
  `bai-hat/<id>/`. GitHub Actions kiểm thử → dựng → đăng (`.github/workflows/pages.yml`). Liên kết/QR cũ dạng `#/…` tự chuyển sang URL mới.
- **Giao diện mới** (REQ-15): màu chàm – đỏ – vàng, họa tiết thổ cẩm vẽ SVG, chữ Playfair Display + Be Vietnam Pro, biểu tượng Lucide;
  trang chủ kiểu cổng di sản (ảnh lớn, số liệu, thẻ có ảnh); kho làn điệu có thanh bên Chủ đề / Địa phương / Tư liệu; trang bài có tab
  Học từng câu / Nghe bản ghi thật / Bản dịch & chú giải / Nguồn tư liệu, bảng 3 cột tô vàng câu đang học, nút nghe lại – lặp câu – phát chậm,
  thanh phát cố định. Màn hình rộng ≥ 1700px: khung giãn 84% chiều rộng (không còn bỏ trống hai bên).
- **SEO** (REQ-14): title/mô tả riêng từng trang, canonical, Open Graph + ảnh chia sẻ 1200×630, JSON-LD, sitemap, robots, trang 404, Hỏi đáp (FAQPage).

### Thêm
- **Thư viện ghi âm** (REQ-16, REQ-17): 15 video YouTube công khai (7 Nam Hòa, 3 Đồng Hỷ, 1 Thái Nguyên, 4 vùng khác), nhúng chế độ không cookie,
  chỉ nạp khi bấm. **Kho nghệ nhân** (4 người, theo báo chí/cổng thông tin xã).
- **7 ảnh thật** giấy phép tự do từ Wikimedia Commons (CC0 / CC BY-SA), WebP, ghi tác giả – giấy phép – nơi chụp dưới mỗi ảnh và ở trang Nguồn.
- Bản đồ: điểm CLB Soọng cô Tam Thái (CLB đầu tiên của tỉnh, 2011) theo Báo Thái Nguyên; số liệu 183 ha chè Nam Hòa (nguồn S11, S12).
- Tìm kiếm toàn trang (không dấu); trang Từ điển, Hỏi đáp dựng sẵn từng mục (có liên kết riêng).
- Kiểm thử `tests/check-site.mjs` (SEO, liên kết, emoji, ảnh); e2e viết lại cho nhiều trang, thêm ca 1440px/2560px.

### Sửa (phát hiện khi kiểm thử)
- Tràn ngang thanh menu ở 1141–1300px và 1440px → điểm chuyển menu điện thoại 1300px, ô tìm co giãn.
- Video ở trang chủ không bấm được (thiếu `video.js`).
- Chú thích ảnh đè lên chữ ở đầu trang trên điện thoại.
- Mô tả/tiêu đề trang bài quá dài cho kết quả tìm kiếm → tự cắt ≤ 160 / ≤ 70 ký tự.
- Nguồn của nghệ nhân Vi Thị Chanh ghi nhầm (S2 → S1).
- Video: bỏ 1 video chỉ là trình chiếu ảnh; mô tả không còn khẳng định điều chưa nghe; trang Thư viện ghi âm nói rõ chưa nghe hết.
- Trang chủ: thẻ Kho làn điệu hiện câu hát thật, thẻ Thư viện ghi âm hiện ảnh xem trước video; tiêu đề lớn không còn rớt một chữ xuống dòng.
- Liên kết cũ `#/…` chuyển trang cả khi đổi hash trong cùng trang; nút công cụ đồng bộ bỏ ký hiệu; kiểm thử liên kết thêm `action` của biểu mẫu.

### Gỡ bỏ
- `index.html` một trang, `assets/css/style.css`, `assets/js/pages/{home,library,sources}.js`, bộ định tuyến `#/`, ảnh `og.png`.

### Kết quả kiểm thử
- `npm test`: 16 + 47 + 10 + 22 ca đạt. `tests/e2e.html`: 38/38 đạt tại máy và trên GitHub Pages.
- GitHub Pages chuyển từ "nhánh main / thư mục gốc" sang **GitHub Actions** (bắt buộc vì trang giờ được dựng).

### Còn thiếu (xem `docs/content-status.md`)
- Chưa có ảnh tự do nào chụp người Sán Dìu hát Soọng Cô ở Nam Hòa; ảnh đồi chè là vùng chè Thái Nguyên khác (đã ghi rõ).
- Video chưa được nghe lại để chọn đoạn 30–60 giây và khớp với lời trong kho; 3 điểm xóm vẫn là vị trí ước lượng.

## [1.0.0] — 2026-12-21
Phiên bản đầu tiên, đủ 9 chức năng trong `note sản phẩm.docx`.

### Thêm
- Trang chủ, kho làn điệu theo 4 chủ đề (10 bài có nguồn), trình phát lời 3 cột (chữ gốc – phiên âm – dịch nghĩa),
  chạy được với bản ghi thật (đồng bộ mốc `t`) hoặc chạy lời theo nhịp khi chưa có bản ghi (REQ-01..03).
- Từ điển mini 30 mục, tìm không dấu, tự lấy ví dụ trong lời hát, đọc bằng giọng máy (REQ-04).
- Trò chơi: đoán nghĩa câu hát, nối đối đáp/chặng hát/từ vựng, văn hóa Sán Dìu (20 câu), thử thách tổng hợp, thi đội 2–4 nhóm (REQ-05).
- Bản đồ "Hành trình Soọng Cô & Vùng chè Nam Hòa" (Leaflet + OSM), ghim minh họa có cảnh báo (REQ-06).
- Trợ lý hỏi đáp chạy ngay trên trình duyệt, 25 mục tri thức có nguồn, từ chối câu ngoài phạm vi (REQ-07, ADR-002).
- Góc đóng góp nhúng Google Form (REQ-08); mã QR tải PNG + 4 học liệu in (lời hát, từ điển, phiếu trắc nghiệm, poster QR) (REQ-09).
- Trang nguồn & trạng thái nội dung (REQ-11); công cụ giáo viên `tools/dong-bo-loi.html`.
- Tài liệu: yêu cầu, kế hoạch, kiến trúc, bản đồ module, hợp đồng dữ liệu, kiểm thử, RTM, 3 ADR, sổ tay, hướng dẫn nội dung.
- Kiểm thử: `npm test` (dữ liệu 13 + đơn vị 48 + tài liệu 18 ca) và `tests/e2e.html` (37 ca trên Chrome, khung 390px).

### Sửa (phát hiện khi kiểm thử)
- README không còn hứa chạy bằng cách mở trực tiếp `index.html` (chưa kiểm thử); bỏ ghi giấy phép MIT (chủ dự án chưa chọn).
- Trợ lý trả lời nhầm câu ngoài phạm vi; từ dừng trùng từ có nghĩa sau khi bỏ dấu.
- Lỗi Leaflet `_leaflet_pos` khi rời trang bản đồ lúc đang thu phóng.
- Tên tệp ghi âm có dấu tiếng Việt trong công cụ giáo viên chưa được bỏ dấu.
- Nhãn nút bật/tắt cột rút gọn cho vừa màn hình điện thoại.

### Kết quả kiểm thử
- `npm test`: tất cả đạt. `tests/e2e.html` trên Chrome: 37/37 đạt, không lỗi JavaScript.
- Kiểm thử tay: phát bản ghi thật (TC-M03) và công cụ đồng bộ (TC-M04) đạt.
- Đã bật GitHub Pages (nhánh `main`, thư mục gốc) → https://huynhpham13790-rgb.github.io/sandiu/ ; e2e trên bản thật 37/37 đạt (TC-M07).
- Chưa kiểm thử: quét QR bằng điện thoại thật (TC-M06), mở trực tiếp từ `file://`.
