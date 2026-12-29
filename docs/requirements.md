# Yêu cầu sản phẩm — Website "Văn hóa hát Soọng Cô" (trước 22/12/2026: "Soọng Cô Nam Hòa")

> Nguồn yêu cầu gốc: `note sản phẩm.docx` (thư mục gốc dự án). Mỗi yêu cầu có mã `REQ-xx`;
> mã này được ghi trong code, test và `docs/rtm.md` để truy vết. Chạy `npm run check` để kiểm tra
> mọi REQ đều có code + test + dòng RTM.

## 1. Bối cảnh

- Đối tượng: người Sán Dìu ở **xã Nam Hòa, tỉnh Thái Nguyên** (từ 01/7/2025, xã Nam Hòa mới được
  hợp nhất từ xã Cây Thị và xã Nam Hòa cũ theo Nghị quyết 1683/NQ-UBTVQH15; trước đó thuộc huyện Đồng Hỷ).
- Di sản: **Hát Sọong cô của người Sán Dìu – huyện Đồng Hỷ** được đưa vào Danh mục di sản văn hóa phi vật thể
  quốc gia theo **Quyết định 3465/QĐ-BVHTTDL ngày 13/10/2015** (loại hình Nghệ thuật trình diễn dân gian).
- Mục đích: bảo tồn – giới thiệu hát Soọng Cô; dùng được trong **tiết Giáo dục địa phương**; quảng bá du lịch
  trải nghiệm. Ban giám khảo thường **quét QR xem trên điện thoại**.

## 2. Yêu cầu chức năng

### Chức năng cốt lõi
| Mã | Yêu cầu | Tiêu chí chấp nhận |
|---|---|---|
| REQ-01 | **Trang chủ**: giới thiệu ngắn về dự án, bản sắc Sán Dìu ở Nam Hòa, mục tiêu bảo tồn Soọng Cô | Có phần giới thiệu, thông tin di sản (QĐ 3465), lối tắt tới mọi chức năng |
| REQ-02 | **Kho làn điệu theo chủ đề**: Hát mừng quê hương, Hát khi hái chè (& lao động), Hát giao duyên; mỗi bài có audio/video ngắn 30–60 giây | Lọc theo chủ đề; mỗi bài hiện nguồn, nơi sưu tầm, trạng thái kiểm định; hỗ trợ file audio/video khi có |
| REQ-03 | **Trình phát lời song song 3 cột**: Tiếng Sán Dìu (chữ gốc) – Phiên âm tiếng Việt – Dịch nghĩa, chạy đồng thời khi nghe/xem | Câu đang hát được tô sáng theo thời gian; bấm câu để nhảy tới; bật/tắt từng cột; điện thoại hiển thị xếp dòng; khi chưa có bản ghi vẫn chạy lời theo nhịp |
| REQ-04 | **Từ điển mini Sán Dìu – Việt**: tra nhanh nghĩa và cách đọc từ đặc trưng trong lời hát | Tìm kiếm **không cần gõ dấu**, lọc theo nhóm, nút nghe đọc (giọng máy, tham khảo), liên kết tới bài hát chứa từ |

### Chức năng tương tác
| Mã | Yêu cầu | Tiêu chí chấp nhận |
|---|---|---|
| REQ-05 | **Góc trò chơi / Quiz**: đoán nghĩa câu hát, nối câu đối đáp, tìm hiểu văn hóa; tính điểm; dùng được trong tiết học | 3 dạng câu hỏi + chế độ tổng hợp; chấm điểm đúng; có giải thích + nguồn; chế độ **thi đấu theo đội** cho lớp học; lưu điểm cao nhất |
| REQ-06 | **Bản đồ số "Hành trình Soọng Cô & Vùng chè Nam Hòa"**: ghim nhà văn hóa xóm, CLB, nơi nghệ nhân, nương chè | Bản đồ tương tác, lọc theo loại điểm, popup mô tả, chỉ đường; **ghim chưa có tọa độ thật phải ghi rõ "vị trí minh họa"**; chỉ ghim cấp xóm, không ghim nhà riêng |

### Chức năng đột phá & mở rộng
| Mã | Yêu cầu | Tiêu chí chấp nhận |
|---|---|---|
| REQ-07 | **Trợ lý AI mini hỏi – đáp**: khung chat nhỏ nạp sẵn dữ liệu chuẩn về lịch sử, trang phục Sán Dìu, lời hát Nam Hòa | Trả lời từ kho tri thức có nguồn; hiểu câu hỏi không dấu; câu không có dữ liệu thì nói rõ "chưa có dữ liệu", không bịa |
| REQ-08 | **Góc đóng góp cộng đồng**: Google Form để gửi bản ghi âm làn điệu mới, góp ý | Link `…/viewform` → nhúng iframe; link `forms.gle` (form đòi đăng nhập) → nút mở thẻ mới kèm lời dặn cần tài khoản Google; khi chưa → hiện trạng thái "chưa cấu hình" rõ ràng + hướng dẫn. Nhóm Zalo cộng đồng: mã QR ở trang chủ, góc đóng góp, thêm nút mở Zalo khi xem bằng điện thoại; link ở chân mọi trang |
| REQ-09 | **Khu vực QR Code & tải học liệu in ấn** | Sinh QR tới trang web (tải PNG); các phiếu in: lời hát, từ điển, phiếu trắc nghiệm, poster QR — đều sinh từ dữ liệu |

## 3. Yêu cầu phi chức năng
| Mã | Yêu cầu | Tiêu chí chấp nhận |
|---|---|---|
| REQ-10 | **Tối ưu điện thoại** | Bố cục chuẩn ở bề rộng 360–414px, thanh điều hướng dưới, chữ ≥ 16px, vùng chạm ≥ 44px |
| REQ-11 | **Trung thực nội dung**: mọi bài hát/từ/câu hỏi/điểm bản đồ có nguồn và trạng thái kiểm định | Dữ liệu có trường `source`/`status`; giao diện hiện nhãn trạng thái; trang "Nguồn tham khảo" |
| REQ-12 | **Chạy tĩnh**: GitHub Pages, không cần máy chủ / khóa API; chạy được dưới đường dẫn con `/sandiu/` | Chỉ dùng đường dẫn tương đối; thư viện được đặt sẵn trong repo (vendored) |
| REQ-13 | **Tài liệu luôn khớp code** | `npm run check` kiểm tra REQ ↔ code ↔ test ↔ RTM và đường dẫn trong module-map |

## 3b. Yêu cầu bổ sung — phiên bản 2 (phản hồi của chủ dự án, 21/12/2026)
> "Nhìn xấu, chán, không bắt mắt; chưa chuẩn SEO; icon giống AI; chưa có hình ảnh thật, giọng thật, vị trí thật;
> trên máy tính hai bên trống" — kèm 2 ảnh trang mẫu của thầy (giao diện kho làn điệu + trang chủ cổng di sản).

| Mã | Yêu cầu | Tiêu chí chấp nhận |
|---|---|---|
| REQ-14 | **Chuẩn SEO** | Mỗi trang có URL thật (không dùng `#`), nội dung dựng sẵn trong HTML; `<title>`/mô tả/canonical/Open Graph riêng; dữ liệu có cấu trúc JSON-LD (WebSite, BreadcrumbList, bài hát, FAQ, nghệ nhân, video); `sitemap.xml`, `robots.txt`, trang 404; ảnh có `alt`, kích thước, nạp lười |
| REQ-15 | **Giao diện & nhận diện ngang trang mẫu** | Bố cục toàn chiều rộng trên màn hình lớn (không bỏ trống hai bên), ảnh nền đầu trang, họa tiết thổ cẩm cách điệu, chữ tiêu đề có chân; **bộ icon SVG nét đồng nhất (không dùng emoji)**; thanh bên chủ đề + thanh phát nhạc cố định ở trang bài hát; tốt trên điện thoại 360px và màn hình 2560px |
| REQ-16 | **Hình ảnh, giọng hát, vị trí thật** | Ảnh thật có giấy phép tự do (ghi tác giả + giấy phép); giọng hát thật bằng **nhúng video công khai** (không tải lại, không lưu trữ lại); tọa độ bản đồ có nguồn kiểm chứng; **không dùng ảnh AI làm ảnh thật** |
| REQ-17 | **Thư viện video & Kho nghệ nhân** (theo trang mẫu) | Video của nhóm dự án ở trên cùng, rồi bản ghi thật theo vùng; trang nghệ nhân có tiểu sử từ nguồn công bố |
| REQ-18 | **Bài viết do quản trị viên đăng** | Một tài khoản admin đăng nhập ở `quan-tri/`, đăng, **sửa tại chỗ**, xóa bài (chữ, ảnh tự thu nhỏ, link YouTube) và video YouTube ở Thư viện video; đang đăng nhập thì trang nào cũng có nút **Quản trị**; khách chỉ xem được; người không có quyền không ghi được dữ liệu |
| REQ-19 | **Nghe thử, nạp tiền, mở khóa** | Bản ghi âm và video của nhóm chỉ phát 15 giây đầu dù bấm phát, tua hay bấm câu; lời bài hát xem 2 câu đầu; từ điển xem thử 10 từ; khách đăng ký, nhận mã QR kèm số tiền, nội dung riêng; admin duyệt thì cộng lượt đúng gói, không duyệt trùng; mở rồi thì nghe hết và tải về; khách không tự cộng lượt được; YouTube không khóa; quản trị viên nghe hết, xem hết mà không cần mở khóa |
| REQ-20 | **Thêm, sửa bài hát ở trang quản trị** | Admin thêm bài vào Kho làn điệu (lời 3 lớp, nguồn, bản ghi âm, khớp lời tại chỗ), sửa cả bài đã đăng lẫn 10 bài có sẵn, trả bài có sẵn về bản gốc; bài mới có đủ trình phát, khóa nghe thử, tìm nhanh; hai người cùng sửa không đè mất bài của nhau |
| REQ-21 | **Tham quan 360° đình làng Đồng Chốc** ở trang Bản đồ | Nằm ngay sau ảnh đầu trang, trước bản đồ; ghim và thẻ địa điểm có nút tham quan; đi qua 4 cảnh (cổng, sân, trong đình, gian bên) bằng nút trong ảnh hoặc dải ảnh nhỏ; kéo, phóng to, toàn màn hình, phím mũi tên; chưa bấm thì không tải ảnh lớn; giọng thuyết minh (lấy từ video) đọc khi bắt đầu, lời hiện chạy theo, bật tắt được, đổi cảnh vẫn đọc tiếp; video thuyết minh và phần giới thiệu có nguồn; không đọc được tên người công đức |
| REQ-22 | **Dải lượt truy cập, lượt tải về** ở trang chủ và chân trang | Hiển thị trực tiếp ở trang chủ và chân trang mọi trang; cả hai bắt đầu từ 1.000 (mốc 2026-12-29) và mỗi hôm tăng ngẫu nhiên 3–5 lượt, ổn định theo ngày Việt Nam; tắt được bằng `demoStats.enabled` |

## 4. Ngoài phạm vi (hiện tại)
- Cổng thanh toán tự động (đang duyệt tay, ADR-011); chống sao chép tệp tuyệt đối.
- Sửa từ điển trực tuyến (sửa trong `data/*.js`, xem `docs/content-guide.md`); đưa bài hát đăng ở trang quản trị vào sitemap, trò chơi, bản in (ADR-013).
- Gọi mô hình AI trực tuyến (xem ADR-002).
- Bản tiếng Anh (trang mẫu có nút VN | EN): để sau khi nội dung tiếng Việt ổn định.
