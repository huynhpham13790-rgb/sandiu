# Sổ tay phát triển — đã thử gì, vì sao chọn hướng hiện tại

- **2026-12-21 · Nghiên cứu nội dung.** Tìm được 1 bài Soọng cô Nam Hòa có phiên âm + dịch (QĐND 2025), 6 bài Lục Ngạn (bài nghiên cứu ĐHSP TN),
  3 trích đoạn đám cưới/giao duyên (Lý Hải Ninh). Không có bản ghi, chữ gốc, tọa độ xóm, dữ liệu chè. Xác minh QĐ 3465/QĐ-BVHTTDL từ văn bản gốc;
  xác minh xã Nam Hòa mới = Nam Hòa + Cây Thị (NQ 1683). Một trích đoạn "khai hoa tửu" bị loại vì 3 câu phiên âm ↔ 4 câu dịch, không gióng hàng được.
- **Rust/WASM?** Người dùng hỏi viết bằng Rust để tối ưu hiệu năng → phân tích: web tĩnh, tải lần đầu mới là nút thắt; WASM nặng hơn. Người dùng chọn giữ JS (ADR-001).
- **Trợ lý trả lời nhầm câu ngoài phạm vi** ("thời tiết Hà Nội ngày mai" → mục "mai một"). Thêm điều kiện độ phủ từ và chỉ tính
  điểm khóa từ từ khóa/câu hỏi mẫu. Phát hiện từ dừng sau khi bỏ dấu trùng từ có nghĩa (`dau`=dâu, `vay`=váy, `trong`=trống, `the`=thể) → rút gọn danh sách.
- **Leaflet `_leaflet_pos`** khi rời trang bản đồ lúc đang zoom: `map.stop()` không hủy bộ hẹn giờ kết thúc zoom → gỡ bản đồ trễ 400ms. Có ca hồi quy trong e2e.
- **Tự phát âm thanh** bị Chrome chặn khi không có thao tác người dùng (kể cả tắt tiếng trong iframe) → e2e kiểm tra đồng bộ bằng tua `currentTime`;
  phát thật kiểm thử tay bằng cú bấm thật (TC-M03, đạt).
- **Máy chủ thử** `python -m http.server` khiến Chrome dùng JS cũ trong cache → dùng máy chủ gửi `Cache-Control: no-store` khi kiểm thử (`npm run serve`).
- **2026-12-21 · Phản hồi bản 1.0** ("nhìn xấu, chán, chưa chuẩn SEO, icon giống AI, chưa có ảnh/giọng/vị trí thật", màn hình rộng bỏ trống hai bên;
  thầy gửi 2 ảnh mẫu). → ADR-004 (dựng sẵn nhiều trang cho SEO), ADR-005 (media thật có giấy phép, bỏ emoji → Lucide), khung giãn 84vw trên màn hình ≥ 1700px.
  Ảnh mẫu của thầy có vẻ do AI tạo và có chữ Hán chưa kiểm chứng → **làm theo bố cục, không chép ảnh/chữ**.
- **Ảnh thật:** tìm trên Wikimedia Commons, Flickr, Unsplash, Pexels — không có ảnh tự do nào chụp Soọng Cô/người Sán Dìu Nam Hòa
  (một ảnh trong thể loại "San Diu people" thực ra là trẻ em Tày → không dùng). Dùng ảnh vùng chè/cảnh quan Thái Nguyên, ghi rõ nơi chụp.
- **Giọng thật:** không có bản ghi giấy phép tự do → nhúng video YouTube công khai (chế độ không cookie, chỉ nạp khi bấm). 16 video, kiểm tra oEmbed; sau đó xem khung hình 25/50/75% của từng video → bỏ 1 video chỉ là trình chiếu ảnh/chữ (còn 15), viết lại mô tả chỉ theo tiêu đề/mô tả kênh vì chưa nghe hết.
  Video tiêu đề có tên chủ nhà riêng → không đưa vào.
- **Tọa độ:** OSM không có điểm xóm nào trong xã Nam Hòa. Vị trí nhà văn hóa Na Quán/Chí Son tìm được qua tìm kiếm Google Maps không chính thức → giữ lại,
  chờ người dùng xác nhận thủ công trước khi đưa lên repo công khai.
- **Tràn ngang ở 1141–1300px và 1440px** (thanh menu trên quá dài) — e2e phát hiện. Đổi điểm chuyển sang menu điện thoại thành 1300px; ô tìm co giãn; nút trợ lý chỉ còn biểu tượng dưới 1580px.
- **Video ở trang chủ không bấm được** — `video.js` chỉ được nạp ở trang ghi âm/bài hát → nạp ở mọi trang (một lần).

## 2026-12-21 — Tìm chữ gốc, gắn Google Form
- **Chữ gốc (Hán Nôm Sán Dìu):** người dùng nhờ tìm. Đã kiểm tra S2, S5 (cả PDF 6 trang của bài nghiên cứu), S6, các bài báo VOV4, Báo Quảng Ninh,
  Nhân Dân, Wikimedia Commons, tìm bằng tiếng Việt – Trung – Anh: chỉ có phiên âm La-tinh + dịch nghĩa; sách chép tay chữ Hán có thật (nghệ nhân Diệp
  Minh Tài sao chép >300 cuốn, bà Miêu Thị Nguyệt chép ~7.000 bài) nhưng chưa số hóa công khai. **Không** tự chuyển phiên âm sang chữ Hán (ADR-003) —
  dù tiếng Sán Dìu gần tiếng Quảng Đông, một âm có nhiều chữ Hán, đoán sẽ sai. Thay vào đó: thêm lời giải thích dưới bảng lời và lựa chọn
  "Chữ gốc" trong Google Form.
- **Google Form:** tạo trong tài khoản Google của người dùng theo yêu cầu, 11 câu hỏi; không dùng câu hỏi "Tải tệp lên" vì nó bắt người gửi đăng nhập
  Google và đổ tệp vào Drive của chủ biểu mẫu — thay bằng ô dán link. Không thu thập email; số điện thoại/Zalo là tùy chọn, ghi rõ không đăng công khai.

## 2026-12-21 — Chữ gốc phục dựng, giọng máy, đoạn hát thật
- **Giọng máy đọc phiên âm bằng tiếng Anh** (báo lỗi từ người dùng): máy không có giọng tiếng Việt (Chrome Linux có 19 giọng, không có `vi`)
  → trình duyệt dùng giọng mặc định. Sửa: chờ danh sách giọng nạp xong; không có giọng `vi` thì **ẩn nút loa** và không bao giờ đọc bằng giọng khác.
- **Tìm đoạn người thật hát đúng câu:** đọc phụ đề tự động YouTube (bảng "Hiện bản chép lời") của các video có phụ đề — U30dji4nHjM, SzFw93dnMBU;
  phần lớn video không có phụ đề. Không thấy đoạn nào hát đúng lời bài trong kho. Tìm được: nghệ nhân Trịnh Ngọc Thông hát ca ngợi Tam Đảo (~2:06)
  → video mở từ 2:06 và được ưu tiên ở trang bài của ông. Không tải/cắt âm thanh YouTube (vẫn ADR-005); muốn khớp từng câu cần người nghe được tiếng Sán Dìu đánh dấu mốc.
- **Chữ gốc phục dựng (ADR-006, theo yêu cầu chủ dự án):** hai tác tử làm độc lập, mỗi bên chỉ có pa + vn; trùng 280/328 chữ.
  Lưu ý: hai lượt cùng một loại mô hình nên "trùng" chỉ là cùng suy luận, **không** phải bằng chứng đúng. Chữ khác nhau hoặc cả hai đều tự đánh giá thấp → `[ ]`.
  Quy luật âm dùng: thanh 3 tiếng Quảng ↔ dấu nặng (唱 sọng, 到 tạo); c- bật hơi ↔ s- (前 sèn, 茶 sà); -eu Khách Gia ↔ -oi (頭 thòi); f- ↔ h- (富 hu); 我 = ngơi.
  Phiên âm nguồn còn lỗi: "hpp" (mung-nha-moi), câu 3 âm tiết "Nhóng hổng ngơi", "Hoi híu leo" (có thể là tiếng đệm, không có chữ).

## 2026-12-22 — Góp ý của thầy (v2.3.0)
- **Bản đồ xám trên máy thầy:** không tái hiện được (máy phát triển tải đủ 24/24 ô nền OSM) → **chưa biết nguyên nhân**, nhiều khả năng mạng chặn hoặc lỗi máy chủ nền.
  Xử lý theo hướng không phụ thuộc: nền vẽ sẵn từ dữ liệu OSM lưu trong web nằm dưới; bên trên thử OSM rồi CARTO. Đã thử bằng cách đổi tên miền nền thành `chan.invalid`.
- **Ảnh có người bị chữ đè / cắt mặt** ở dải đầu trang quá rộng → từ 1000px ảnh chỉ chiếm nửa phải, mờ dần sang trái; mỗi ảnh có `focus`.
- Đường dẫn `ghi-am/` giữ nguyên dù tab đổi tên "Thư viện video", để mã QR và liên kết cũ không hỏng.

## 2026-12-23 — Đổi sang Google Form của nhóm (v2.6.1)
- Form mới có câu "Tải tệp lên" → khách bị chuyển tới trang đăng nhập Google, trang này trả `X-Frame-Options: DENY` nên iframe trống.
  Máy đã đăng nhập Google thì mở được, dễ tưởng là ổn. Chọn: dùng link `forms.gle` và nút mở thẻ mới. Bỏ câu tải tệp thì nhúng lại được.

## 2026-12-23 — Ảnh bìa trang chủ đã chỉnh sửa (v2.6.2)
- Ảnh mới là bản chỉnh sửa của `nuong-che-2` (một người trong ảnh khác bản gốc, có dấu mờ của công cụ tạo ảnh). Đã báo chủ dự án, chủ dự án quyết định dùng.
  Vì web giới thiệu ảnh là tư liệu thật nên chú thích ghi rõ "ảnh đã chỉnh sửa". Muốn quay lại: đổi `hero.src` về `nuong-che-2.webp` (1600×1200).

## 2026-12-24 — Bản ghi khớp lời, ảnh nghệ nhân (v2.7.0)
- **Lấy mốc câu không cần nghe:** Whisper large-v3-turbo với `language=yue` (Quảng Đông) nhận ra âm Sán Dìu khá sát phiên âm; đặt `vi` thì chỉ ra câu rác.
  Mốc cuối cùng = từ nhận được + chỗ bắt đầu tiếng trên dạng sóng, sai số ước chừng nửa giây. Muốn chính xác hơn dùng `tools/dong-bo-loi.html`.
- Câu 2 "Hát mừng nhà mới" bắt đầu **giữa hơi** (người hát nối cuối câu 1 vào đầu câu 2), nên không thể chỉ dựa vào khoảng lặng.
- Hai tệp khách/chủ ghép thành một `media/mung-nha-moi.mp3` vì mỗi bài chỉ có một `media`. MP3 mono 96 kbps, tăng 4 dB, đã xóa siêu dữ liệu.

## 2026-12-25 — Nghe thử, nạp tiền (v2.8.0)
- Chặn nghe thử đặt ở thẻ media, không đặt ở từng nút: trình phát có nhiều đường tua (câu, thanh kéo, phím, lặp câu) và `<video>` có nút riêng của trình duyệt.
- Firestore không có hàm phía máy chủ ở gói Spark nên mọi ràng buộc tiền nằm trong luật: `getAfter`, `existsAfter` buộc "trừ lượt" và "ghi bài đã mở" phải đi cùng nhau.
- Duyệt kèm điều kiện `updateTime`: khách hủy rồi tạo yêu cầu gói khác khi admin đang mở trang thì lần bấm duyệt cũ bị từ chối.
- Mã VietQR tự sinh trùng từng ký tự với mã do ngân hàng cấp (so trên máy, không lưu vào repo).

## 2026-12-26 — Bản ghi 8 bài còn lại (v2.9.0)
- Đối chiếu từng tệp với lời bằng Whisper large-v3-turbo trên máy, `language=vi` cũng ra âm khá sát vì tệp sạch: cả 8 tệp đúng bài theo số thứ tự trong Kho làn điệu.
- Mốc câu = chỗ bắt đầu tiếng sau khoảng lặng. Trước câu hay có tiếng lấy hơi nhỏ (khoảng -40 dB) nên phải xem mức âm, không lấy ngay `silence_end`.
- `loudnorm` một lượt làm đỉnh chạm 0 dB; dùng tăng âm đều tới trung bình -17 dB rồi chặn đỉnh. MP3 mono 96 kbps, đã xóa siêu dữ liệu. Tệp gốc ở thư mục gốc được `.gitignore` bỏ qua.
- Không còn bài nào thiếu bản ghi, nên ca kiểm thử chạy nhịp dùng sự kiện `error` của thẻ audio để chuyển sang chạy nhịp.

## 2026-12-27 — Sửa tại chỗ, thêm bài hát (v2.10.0)
- Tách phần vẽ bài hát ra `song-view.js` chạy được cả ở Node lẫn trình duyệt, rồi so toàn bộ `_site/` trước và sau: chữ trên trang không đổi, chỉ thêm `id` và nút quản trị.
- `player.js` trước chạy một lần khi mở trang; nay là `SD.startPlayer(D)` có `destroy()`, vì trang bài phải dựng lại trình phát khi có bản sửa. Không hủy cái cũ thì phím cách bị hai trình phát cùng nhận.
- Bản ghi lưu kiểu `bytes` thay vì data URL: nhỏ hơn khoảng một phần tư. Firestore giới hạn 1 MiB mỗi tài liệu nên cắt mẩu.
- Nút Quản trị làm chật đầu trang: ở 390px nút menu bị bóp còn 12px, ở 1301–1900px trang tràn ngang. Đã thu gọn và thêm ca e2e đo 9 độ rộng.
- Biểu mẫu bài hát để `novalidate`: trình duyệt chặn gửi bằng bong bóng riêng thì câu báo lỗi của web không hiện.

## 2026-12-27 — Nhóm Zalo (v2.11.0)
- Link trong mã QR (`zaloapp.com/qr/g/…`) trên điện thoại gọi mở ứng dụng Zalo, trên máy tính lại ra trang chủ Zalo; dạng `zalo.me/g/…` với cùng mã thì đòi đăng nhập. Vì vậy máy tính chỉ hiện mã để quét, nút chỉ hiện khi thiết bị cảm ứng (`pointer`), không xét theo độ rộng.
- Chỉ cắt phần mã QR, bỏ ảnh đại diện nhóm vì có mặt học sinh. Ảnh gốc nhiễu JPEG nên kéo tương phản về 16 mức xám: 210 KB còn 35 KB, vẫn giải ra đúng link.
- e2e: phải bấm chuột vào trang **ngay sau khi mở**, chậm vài giây thì Chrome chặn phát tiếng và các ca trình phát lỗi giả.

## 2026-12-28 — Tham quan 360° (v2.12.0)
- Tệp gốc là HTML tự đóng gói: ảnh và `project.json` nằm trong một ZIP mã hóa base64 ở thẻ `#tour-data`. Tách bằng Python, không chạy mã trong tệp.
- Lấy mẫu ảnh ở chỗ nối ±180° bị một vệt dọc vì đạo hàm của tọa độ nhảy vọt: trừ phần nguyên rồi dùng `textureGrad`.
- Điện thoại cầm dọc: giữ góc ngang 95° thì góc dọc quá rộng, hình méo; giới hạn góc dọc 100°.
- `touch-action: pan-y` để vuốt dọc vẫn cuộn trang; vào toàn màn hình mới nhận cả hai chiều. iPhone không cho phần tử thường vào toàn màn hình nên phủ bằng CSS.
- Tọa độ GPS trong ảnh trống (NaN) nên không lấy được vị trí đình từ ảnh.
