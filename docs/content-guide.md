# Hướng dẫn cập nhật nội dung (dành cho giáo viên)

Không cần biết lập trình: chỉ sửa các file trong thư mục `data/` bằng trình soạn thảo bất kỳ
(trên GitHub: mở file → biểu tượng bút chì → sửa → **Commit changes**). GitHub tự kiểm thử, dựng lại và đăng web sau 2–3 phút
(xem tiến trình ở thẻ **Actions** của repo; nếu dấu ✗ đỏ nghĩa là dữ liệu có lỗi — mở lần chạy đó để xem dòng báo lỗi).

> Giữ nguyên dấu ngoặc kép `"…"`, dấu phẩy cuối mỗi dòng, và dấu `{ }` `[ ]`. Sau khi sửa trên máy, chạy `npm test` để kiểm tra lỗi.

## 1. Gắn Google Form đóng góp
Đang dùng biểu mẫu do nhóm tạo, "Đóng góp tư liệu hát Soọng Cô Nam Hòa" (11 câu hỏi, câu 8 là tải tệp lên). Câu trả lời xem ở tab **Câu trả lời** của biểu mẫu
trong Google Forms của người tạo (có thể bấm "Liên kết với Trang tính" để ra bảng tính). Muốn đổi sang biểu mẫu khác:
1. Vào forms.google.com → tạo biểu mẫu → bấm **Xuất bản** (chọn "Bất kỳ ai có đường liên kết").
2. Bấm biểu tượng liên kết → sao chép link. Form **không** có câu "Tải tệp lên": dùng link `https://docs.google.com/forms/d/e/…/viewform`, form hiện ngay trong trang.
   Form **có** câu "Tải tệp lên": dùng link rút gọn `https://forms.gle/…`, trang hiện nút mở form. Google bắt đăng nhập với loại này và chặn nhúng, nhúng vào thì khách thấy khung trống.
3. Mở `data/config.js`, dán vào `googleFormUrl: "…"`. Kiểm thử `npm test` sẽ báo lỗi nếu link sai dạng.
4. Không bật "Thu thập địa chỉ email" nếu không thật cần — người gửi là học sinh, bà con.

**Nhóm Zalo:** ở `zalo` trong `data/config.js`. Nếu tạo lại mã QR trong Zalo thì mã cũ hết dùng được, phải thay cả ảnh `assets/img/zalo/qr.webp` (cắt vuông, chừa viền trắng) lẫn `link` (địa chỉ đọc được từ mã). Để `link: ""` thì web ẩn phần này.

## 2. Thêm bản ghi âm cho một bài
1. Chép file (mp3/m4a/mp4, nên 30–60 giây) vào thư mục `media/`, tên không dấu, ví dụ `ca-ngoi-viet-nam.mp3`.
2. Mở `<web>/tools/dong-bo-loi.html` → chọn bài → chọn file → bấm ▶ → mỗi khi nghệ nhân bắt đầu một câu, bấm **Đánh dấu câu** (hoặc phím Space).
3. Bấm **Sao chép**, mở `data/songs.js`, thay phần `media: null,` và `parts: [...]` của bài đó bằng đoạn vừa chép.
4. Điền `credit` (ví dụ `"Ghi âm: nhóm …, 01/2027"`).
5. Bản ghi mới có phần đầu (ví dụ chỉ bên nữ hát)? Để các câu chưa có giọng **không có** `t`; trang bài tự ghi chú (ADR-012).

## 3. Thêm bài hát mới
Sao chép một khối `{ id: …, … }` trong `data/songs.js` rồi sửa:
- `id`: chữ thường không dấu, nối bằng `-` (không trùng).
- `theme`: `que-huong` | `lao-dong` | `giao-duyen` | `dam-cuoi`.
- `isNamHoa: true` nếu bài hoặc bản ghi giọng hát là của Nam Hòa. Phần chữ lấy từ nơi khác thì ghi rõ trong `note`.
- `source`: mã nguồn trong `data/sources.js` (thêm nguồn mới nếu cần, ví dụ `S11: { title, publisher, date, url }`;
  nếu do nghệ nhân cung cấp trực tiếp, ghi publisher là "Nghệ nhân … cung cấp cho nhóm, ngày …").
- `status`: `da-kiem-dinh` khi đã được nghệ nhân xác nhận.
- Mỗi câu: `sd` (chữ gốc, có thể để `""`), `pa` (phiên âm), `vn` (dịch nghĩa).

⚠️ **Không tự đặt lời tiếng Sán Dìu.** Chỉ nhập lời do nghệ nhân cung cấp hoặc đã công bố (ADR-003).

## 3b. Sửa chữ gốc (chữ Hán) — ADR-006
Chữ gốc hiện tại là **bản phục dựng** (`sdStatus: "suy-luan"`), chữ trong `[ ]` là chữ chưa chắc. Khi nghệ nhân đối chiếu sách chép tay:
1. Mở `data/songs.js`, tìm câu theo phiên âm (`pa`).
2. Sửa `sd` cho đúng sách — mỗi âm tiết đúng 1 chữ, bỏ hết `[ ]`.
3. Đổi `sdStatus: "suy-luan"` thành `sdStatus: "da-kiem-dinh"`. Ghi tên người đối chiếu vào `note` của bài nếu muốn ghi công.
4. Chạy `npm test` — báo lỗi nếu số chữ khác số âm tiết. Bài nào mọi câu đã kiểm định thì nhãn "phục dựng" tự mất.

## 4. Từ điển
Thêm một dòng trong `data/dictionary.js`, ví dụ:
`{ word: "…", mean: "…", group: "loi-hat", source: "S11", status: "da-kiem-dinh" },`
Ví dụ trong lời hát được web **tự tìm**. Khi nghệ nhân xác nhận các mục `suy-luan`, đổi thành `da-kiem-dinh`.

## 5. Tọa độ bản đồ
Google Maps → nhấn giữ đúng vị trí → bấm vào cặp số hiện ra để sao chép (ví dụ `21.6215, 105.9305`).
Trong `data/places.js`, sửa `lat`, `lng` và đổi `status: "minh-hoa"` thành `"da-kiem-dinh"`. Thêm nương chè với `type: "che"`.
Chỉ ghim nhà văn hóa, điểm sinh hoạt chung — không ghim nhà riêng nếu chưa được phép.

## 5b. Tham quan 360° (REQ-21)
Sửa chữ, tên cảnh, nút đi: ở `SD.tours` trong `data/places.js`. Nút lệch chỗ thì đổi `yaw` (ngang) và `pitch` (dọc), tính bằng độ từ giữa ảnh.
Lời thuyết minh chạy trong khung: `voice.lines`, mỗi dòng là `[giây bắt đầu, "lời"]`. Thu giọng khác thì thay tệp ở `voice.src` và sửa lại các mốc giây.
Đổi hoặc thêm ảnh: ảnh toàn cảnh 2:1 lưu WebP ba cỡ `<id>.webp` (4096×2048), `<id>-8k.webp` (8192×4096), `<id>-nho.webp` (400×225) trong `assets/img/360/`, xóa siêu dữ liệu.
Trước khi đưa lên, phóng to ảnh xem có đọc được họ tên, số điện thoại, biển số xe không; có thì làm mờ.
Đã biết đúng vị trí đình: sửa `lat`, `lng` của `dinh-dong-choc` như mục 5, xóa câu "Ghim đặt theo nhà văn hóa…" trong `desc`.

## 6. Câu hỏi trắc nghiệm, trợ lý
- `data/quiz.js`: mỗi câu có 4 lựa chọn, `answer` là số thứ tự đáp án đúng **tính từ 0** (A=0, B=1, C=2, D=3).
- `data/knowledge.js`: thêm mục `{ id, q: [câu hỏi mẫu], kw: [từ khóa], a: "trả lời", src: ["S…"], link: "ban-do/" }` cho câu hỏi hay gặp
  (mỗi mục cũng tự thành một câu ở trang **Hỏi đáp**). `link` là đường dẫn trang trong web, ví dụ `"bai-hat/mung-nha-moi/"`.

## 7. Địa chỉ web & QR
Nếu đổi tên miền, sửa `siteUrl` trong `data/config.js` — mã QR và poster tự cập nhật.

## 8. Video giọng hát thật (YouTube)
Trong `data/media.js`, thêm một mục vào `SD.videos`:
`{ id: "<11 ký tự sau watch?v=>", title, channel, published: "2025-11-07", region: "Nam Hòa, Thái Nguyên", content, start: 0, verified: false }`.
- Sau khi **nghe lại**, ghi `start`/`end` (giây) là đoạn hát rõ nhất 30–60 giây và đổi `verified: true`.
- Nếu lời hát trong video trùng một bài trong kho, ghi `song: "<id bài>"` → video hiện ngay trong trang bài đó.
- `featured: true` để đưa lên trang chủ. Không dùng video có tên/địa chỉ nhà riêng trong tiêu đề khi chưa được phép.

## 8b. Video của nhóm (đăng thẳng lên web) — ADR-007
1. Nén: `ffmpeg -i goc.mp4 -map_metadata -1 -c:v libx264 -crf 26 -maxrate 1400k -bufsize 2800k -c:a aac -b:a 112k -movflags +faststart media/video/ten-khong-dau.mp4`
2. Ảnh bìa: `ffmpeg -ss 10 -i goc.mp4 -frames:v 1 media/video/ten-khong-dau.webp` (đổi `10` thành giây có hình đẹp).
3. Thêm một mục vào `SD.teamVideos` trong `data/media.js` (chép mục có sẵn rồi sửa). `featured: true` → hiện ở trang chủ (tối đa 3).
Thứ tự trong danh sách là thứ tự trên trang. Chỉ đăng khi người trong hình đồng ý (học sinh: cả phụ huynh).

## 8c. Đổi tên web, chữ cạnh logo
`data/config.js`: `siteName` (thẻ trình duyệt, Google), `brandName` (chữ cạnh logo), `tagline` (dòng nhỏ dưới logo).

## 8d. Lượt truy cập, lượt tải về — ADR-015
Hai số ở trang chủ và chân trang bắt đầu từ `1.000` (từ ngày `2026-12-29`) và mỗi ngày tự tăng ngẫu nhiên `3–5` lượt theo giờ Việt Nam. Sửa mốc hoặc tắt hẳn trong `data/config.js` (đổi `demoStats.enabled` thành `false`).

## 9. Ảnh
Chỉ dùng ảnh **tự chụp (được người trong ảnh đồng ý)** hoặc ảnh có giấy phép tự do (CC0, CC BY, CC BY-SA). Không dùng ảnh do AI tạo.
1. Thu nhỏ ảnh còn rộng 1600px và một bản 800px, lưu WebP vào `assets/img/photos/` (tên không dấu).
2. Thêm vào `SD.photos` trong `data/media.js`: `src`, `srcSmall`, `w`, `h`, `alt` (mô tả ảnh), `caption` (nơi chụp), `author`, `license`, `licenseUrl`, `page`.
3. Đặt khóa `people` / `performance` / `costume` để ảnh tự hiện ở trang chủ, trang Thư viện video, Nghệ nhân.

Ảnh bìa trang Kho làn điệu (khóa `lyrics`) hiện rất rộng: cần ảnh rộng ≥ 2400px, không dùng khung hình video (sẽ mờ).

## 10. Xem thử trên máy trước khi đẩy lên
Cần Node.js ≥ 20: `npm start` (dựng + chạy) → mở `http://localhost:8080/`. `npm test` để kiểm tra toàn bộ.

## 11. Đăng, sửa, xóa bài; thêm bài hát — ADR-009, ADR-013
**Đăng bài:** mở `quan-tri/` (link "Quản trị nội dung" ở chân trang) → đăng nhập → nhập tiêu đề, nội dung → bấm **Đăng bài**.
- Video: đăng lên YouTube trước, bấm Chia sẻ, sao chép link rồi dán vào.
- Ảnh: tối đa 6 ảnh JPG hoặc PNG, web tự thu nhỏ.
- Chỉ đăng ảnh khi người trong ảnh đồng ý (học sinh: cả phụ huynh).

**Đăng video vào tab Thư viện video:** trong trang quản trị bấm **Thư viện video** → dán link YouTube, nhập tên và mô tả → **Đăng video**.
Video hiện ở mục "Video mới đăng" đầu trang. Video trên YouTube phải để Công khai hoặc Không công khai (không để Riêng tư) và cho phép nhúng.
22 video có sẵn từ trước nằm trong `data/media.js`, không xóa được ở trang quản trị. Xóa ở đây chỉ gỡ khỏi web, không xóa trên YouTube.

**Thêm bài vào Kho làn điệu:** trong trang quản trị bấm **Kho làn điệu**.
1. Nhập tên, chủ đề, địa phương. Dán phiên âm và dịch nghĩa, mỗi câu một dòng, số dòng hai ô phải bằng nhau. Bài có hai bên hát thì ghi tên bên ở dòng riêng trong ô phiên âm, bắt đầu bằng `#`, ví dụ `# Khách hát`.
2. Ghi nguồn lời (ai đọc, ai chép). Chữ gốc chưa có thì để trống, không tự đặt.
3. Chọn bản ghi âm nếu có (mp3 hoặc m4a, tối đa 6 MB), bấm phát, cứ bắt đầu hát câu nào thì bấm nút đỏ **Đánh dấu câu**. Có thể sửa số giây bằng tay.
4. Bấm **Đăng bài hát**. Bài hiện ngay, có nghe thử và khóa như các bài khác.

**Sửa bài:** bấm **Sửa** ở danh sách cuối mỗi mục, hoặc nút **Sửa bài này** ngay trên trang bài → sửa → **Lưu thay đổi**. Ngày đăng giữ nguyên.
Mười bài hát có sẵn cũng sửa được; bấm **Về bản gốc** hai lần để bỏ bản sửa.
Bài hát đăng ở đây chưa có trong trò chơi, bản in và máy tìm kiếm.

**Quay lại trang quản trị:** đang đăng nhập thì trang nào cũng có nút **Quản trị** ở đầu trang.

**Xóa bài:** ở danh sách bài đã đăng, bấm **Xóa** hai lần. Xóa là mất hẳn.
Dùng máy chung thì nhớ bấm **Đăng xuất**.

**Cài đặt Firebase (làm một lần):**
1. https://console.firebase.google.com → tạo dự án, tắt Google Analytics, giữ gói **Spark** (không gắn thẻ).
2. Authentication → Sign-in method → bật **Email/Password**. Users → **Add user**: nhập `admin@vanhoasoongco.github.io` (trên web chỉ cần gõ `admin`) và mật khẩu mạnh; sao chép **User UID**.
3. Firestore Database → tạo cơ sở dữ liệu ở chế độ production. Rules → dán `firebase/firestore.rules` → **Publish**.
4. Firestore → Data → tạo bộ sưu tập `quan_tri`, Document ID = User UID ở bước 2.
5. Project settings → thêm ứng dụng Web → chép `apiKey`, `projectId` vào `firebase` trong `data/config.js`.

**Đổi mật khẩu:** đăng nhập `quan-tri/`, kéo xuống mục "Đổi mật khẩu".

**Quên mật khẩu:** Firebase Console → Authentication → Users → xóa tài khoản cũ, tạo lại như bước 2, rồi thêm UID mới vào `quan_tri` (bước 4) và xóa UID cũ. Địa chỉ `admin@…` không nhận được thư đặt lại mật khẩu. Không ghi mật khẩu vào repo.

## 12. Nạp tiền và mở khóa — ADR-011
**Mã QR:** web đang dùng ảnh `assets/img/nap-tien/qr.webp`; khách tự nhập số tiền và nội dung `SC…`.

**Để mã có sẵn số tiền, nội dung (không bắt buộc):** `quan-tri/` → **Nạp tiền** → nhập số tài khoản, tên chủ tài khoản (hiện chỉ có Agribank) → **Lưu**. Web sẽ dùng mã mới thay cho ảnh.
Số tài khoản hiện cho mọi người đã đăng ký, nên chủ tài khoản phải đồng ý. Lưu xong, tự đăng ký một tài khoản khách và quét thử mã.

**Duyệt:** mở ứng dụng ngân hàng, tìm đúng nội dung `SC…` và đúng số tiền → bấm **Duyệt** hai lần. Lượt được cộng ngay. Không thấy tiền thì **Từ chối**.
Đừng tin ảnh chụp màn hình chuyển khoản, chỉ tin tiền đã về tài khoản.

**Khách quên mật khẩu:** bảo họ đăng ký tài khoản mới, tạo yêu cầu cùng gói; tra "Đã duyệt gần đây" thấy đúng thì duyệt.

**Đổi giây nghe thử, số từ, số câu xem thử, tắt thu tiền:** sửa `pay` trong `data/config.js` (`enabled: false` = miễn phí hết). Đổi giá gói phải sửa cả `firebase/firestore.rules`.

**Mỗi lần sửa luật:** Firebase Console → Firestore → Rules → dán `firebase/firestore.rules` → **Publish**, rồi mới đẩy web lên.
