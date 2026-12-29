# Hợp đồng dữ liệu (`data/*.js`)

> Thay đổi cấu trúc ở đây là **thay đổi rủi ro cao**: phải cập nhật `tests/validate-data.mjs`, tài liệu này và ghi ADR.
> Kiểm tra bằng `npm test`.

Mỗi file gán vào đối tượng chung `window.SD`. Trường `status` ∈ `da-kiem-dinh | nguon-cong-bo | suy-luan | minh-hoa` (ADR-003);
trường `source` là mã trong `SD.sources`.

## `SD.config` (`data/config.js`)
| Trường | Kiểu | Ý nghĩa |
|---|---|---|
| `siteName`, `tagline` | chuỗi | Tên, khẩu hiệu |
| `siteUrl` | URL https kết thúc `/` | Địa chỉ công khai, dùng cho QR |
| `googleFormUrl` | chuỗi | Link Google Form `…/viewform` (nhúng vào trang) hoặc `forms.gle/…` (nút mở thẻ mới); `""` = chưa cấu hình |
| `zalo` | `{ name, link, qrImage }` | Nhóm Zalo (REQ-08). `link` dạng `https://zaloapp.com/qr/g/…` hoặc `https://zalo.me/g/…`, phải trùng với địa chỉ trong ảnh `qrImage`; `""` = ẩn |
| `firebase` | `{ apiKey, projectId }` | Nơi lưu bài viết (REQ-18, ADR-009); mã công khai, không phải mật khẩu; `""` = chưa kết nối |
| `pay` | `{ enabled, trialSeconds, freeWords, freeLines, qrImage, packs: [[nghìn đồng, số bài]] }` | Nghe thử và gói nạp (REQ-19, ADR-011); đổi `packs` phải sửa cả `firebase/firestore.rules` |
| `demoStats` | `{ enabled, visits: { start, from, min, max, seed }, downloads: { start, from, min, max, seed } }` | Dải lượt truy cập và lượt tải về tăng theo ngày (REQ-22, ADR-015) |
| `author` | chuỗi | Tên nhóm/trường (tùy chọn) |
| `secondsPerLine` | số | Giây cho câu 7 chữ ở chế độ chạy lời theo nhịp |

## `SD.sources` — `{ S1: { title, publisher, date, url } }`

## `SD.themes` — `[{ id, name, icon, desc, note? }]`
`icon` là tên biểu tượng Lucide trong `assets/vendor/lucide/icons/` (từ v2.0 không dùng emoji — REQ-15).
`note` bắt buộc khi chủ đề chưa có bài.

## `SD.songs`
```js
{ id: "kebab-case-duy-nhat", title, theme: "<id chủ đề>", region, isNamHoa: bool, performer, context,
  source: "S2", status: "nguon-cong-bo", note?: "...",
  media: null | { type: "audio" | "video", src: "media/<tệp>", credit: "..." },
  parts: [ { label: "Bên nam" | "", lines: [ { sd: "chữ gốc hoặc ''", sdStatus?: "suy-luan"|"nguon-cong-bo"|"da-kiem-dinh", pa: "phiên âm", vn: "dịch nghĩa", t?: giây } ] } ] }
  // sd (ADR-006): chữ Hán, đúng 1 chữ cho mỗi âm tiết của pa; "[字]" = chữ chưa chắc. Có sd thì bắt buộc sdStatus;
  // sdStatus "suy-luan" = phục dựng từ phiên âm + lời dịch, chưa kiểm chứng (hiển thị nhãn "phục dựng").
```
Quy tắc: `pa`, `vn` bắt buộc; `t` tăng dần, có cho **tất cả** câu hoặc không câu nào; riêng bản ghi chỉ có phần đầu bài thì các câu cuối bỏ `t`, chỗ dừng phải trùng cuối một phần (ADR-012).
`SD.dialoguePairs = [id…]` — bài có ≥ 2 phần (phần 0 = lời xướng, phần 1 = lời đáp).

## `SD.dictGroups` / `SD.dictionary`
`{ word, variants?: [], mean, group, note?, order?, source, status }` — `word` không trùng (không phân biệt hoa thường).

## `SD.quizCulture`
`{ q, options: [4 chuỗi khác nhau], answer: 0..3, explain, source }`

## `SD.placeTypes`, `SD.mapCenter`, `SD.places`, `SD.journey`, `SD.placeGaps`
`places`: `{ id, name, type, lat, lng, status, source, desc, songs: [id bài], photo?: "<khóa SD.photos>" }` — tọa độ trong vùng Thái Nguyên.
Chỉ ghim cấp xóm/địa điểm công cộng (không ghim nhà riêng). `status: "minh-hoa"` = vị trí ước lượng (ghim nét đứt).
`basemap`: `{ src, bounds: [[nam, tây], [bắc, đông]] }` — nền dự phòng, phải phủ mọi điểm (chạy `scripts/make-basemap.py` nếu đổi vùng).
`placeGaps`: `{ type, text, source? }` — lời mời đóng góp cho loại điểm chưa có tọa độ.

## `SD.knowledge`, `SD.smallTalk`
`knowledge`: `{ id, q: [câu hỏi mẫu], kw: [từ khóa/cụm từ], a: "trả lời", src: [mã nguồn], link?: "<đường dẫn tương đối>" }`
`link` (từ v2.0, ADR-004): `""` (trang chủ), `"<mục>/"`, `"lan-dieu/<chủ đề>/"` hoặc `"bai-hat/<id>/"` — có thể thêm `#neo`.

## `SD.artisans` (`data/artisans.js`, từ v2.0 — REQ-17)
`{ id, name, born?, place, role, facts: [chuỗi], quote?, photo?: { src: "assets/img/artisans/<id>.webp", credit, source?: "<mã nguồn>" }, songs: [id bài], source: [mã nguồn], status }`
Chỉ đưa thông tin nghệ nhân **đã được báo chí / cổng thông tin công bố**. Ảnh chân dung chỉ dùng khi đã xin được, luôn có `credit` (ADR-010).

## `SD.photos`, `SD.teamVideos`, `SD.videos` (`data/media.js`, từ v2.0 — REQ-16, ADR-005)
`photos`: `{ "<khóa>": { src, srcSmall?, w, h, alt, caption?, author, license, licenseUrl, page } }`
— file WebP trong `assets/img/photos/`; `license` ∈ CC0, Public domain, CC BY x.x, CC BY-SA x.x, Unsplash/Pexels License.
Khóa ảnh giấy phép tự do đang dùng: `landscape`, `museum`, `culture`, `artifact`; khi có ảnh được phép có thể thêm
`people`, `costume`, `performance`, `festival` (trang tự ưu tiên các khóa này).
Ảnh của nhóm (ADR-007): `{ src, srcSmall?, w, h, alt, caption, author, own: true, focus? }` — không có `license`; `focus` = % chiều cao giữ lại khi cắt ngang;
`src` có thể là ảnh bìa trong `media/video/`. Khóa của nhóm: `hero`, `costume`, `people`, `dinh`, `performance`, `lyrics`, `tea`, `students`, `dinh-wide`.
`teamVideos`: `{ id, title, src: "media/video/<id>.mp4", poster, w, h, seconds, content, author, date: "YYYY-MM-DD", place?, featured? }` — phát thẳng, < 25 MB/tệp.
`videos`: `{ id: "<ID YouTube 11 ký tự>", title, channel, published: "YYYY-MM-DD", duration?, region, performers?, content?,
start: giây, end?: giây, verified: bool, featured?: bool, song?: "<id bài>" }` — chỉ **nhúng**, không tải về.
`region` chứa "Nam Hòa"/"Đồng Hỷ"/"Thái Nguyên" quyết định nhóm hiển thị ở `ghi-am/`.

## `SD.tours` (`data/places.js`, từ v2.12 — REQ-21, ADR-014)
`{ "<khóa>": { title, author, source, poster, intro: [đoạn văn], video: { id, title, src, poster, w, h, seconds, date, author, content }, voice?: { src, seconds, lines: [[giây, lời]] }, scenes: [cảnh] } }`; địa điểm trong `SD.places` ghi `tour: "<khóa>"`, khóa trùng `id` địa điểm.
Cảnh: `{ id, name, home: [ngang, dọc], points: [{ yaw, pitch, to: "<id cảnh>", label }] }`, góc tính bằng độ từ giữa ảnh (phải, lên là dương). Cảnh đầu là nơi bắt đầu; mọi cảnh phải tới được.
Ảnh toàn cảnh 2:1, WebP, đã xóa siêu dữ liệu: `assets/img/360/<id>.webp` (4096px), `<id>-8k.webp` (8192px), `<id>-nho.webp` (400×225).

## Firestore (ngoài repo, từ v2.5 — REQ-18, ADR-009)
Luật kiểm tra nằm ở `firebase/firestore.rules`; đổi trường nào phải sửa luật và `assets/js/cloud.js` cùng lúc.
- `bai/{id}`: `tieuDe` (≤150), `noiDung` (≤20000, chữ thuần), `tacGia` (≤80), `youtube` (mã 11 ký tự hoặc `""`), `thumb` (ảnh bìa data URL), `soAnh` (0–6), `tao` (giờ máy chủ), `sua` (giờ sửa gần nhất, chỉ có khi đã sửa).
- `anh/{id}-{0..5}`: `du` (ảnh data URL, ≤900000 ký tự).
- `video/{mã YouTube}`: `tieuDe` (≤150), `moTa` (≤500), `youtube` (trùng mã tài liệu), `tao`, `sua`.
- `quan_tri/{uid}`: tài liệu rỗng; có mặt = được đăng, sửa, xóa bài. Chỉ sửa trong Firebase Console.

Từ v2.10 (REQ-20, ADR-013).
- `lan_dieu/{id}`: `tieuDe` (≤120), `chuDe` (id trong `SD.themes`), `diaPhuong` (≤120), `nguoiHat` (≤120), `hoanCanh` (≤3000), `ghiChu` (≤2000), `nguon` (≤500, bắt buộc), `youtube`,
  `loi` (chuỗi JSON `[[tên phần, [[chữ gốc, phiên âm, dịch nghĩa, giây bắt đầu | null], …]], …]`, ≤60000), `phucDung` (1 = chữ gốc phục dựng), `soAm` (số mẩu bản ghi, 0–9), `loaiAm` (`""`, `goc` = dùng bản ghi có sẵn, hoặc kiểu tệp), `goc` (1 = bản sửa của bài có sẵn cùng `id`), `tao`, `sua`.
- `am/{id}-{0..8}`: `du` (bytes, ≤750000), ghép theo thứ tự thành tệp âm thanh.
- Thêm chủ đề vào `SD.themes` thì phải thêm vào `chuDe` trong luật.

Từ v2.8 (REQ-19, ADR-011). Mã mục: `hat-<id bài>` hoặc `vid-<id video của nhóm>`; đã bán thì không đổi `id`.
- `vi/{uid}`: `ten` (≤60), `tk` (tên đăng nhập), `luot` (lượt còn), `daNap` (tổng nghìn đồng đã duyệt; > 0 thì mở từ điển), `cuoi` (mục mở gần nhất, để luật kiểm tra).
- `mua/{uid}_{mã mục}`: `uid`, `bai`, `tao`. Không sửa, không xóa.
- `nap/{uid}`: yêu cầu đang chờ: `ten`, `tk`, `goi` (10 hoặc 20), `ma` (`SC` + 6 số), `tao`. Mỗi khách một yêu cầu.
- `so_nap/{uid}-{ma}`: sổ đã duyệt, chỉ admin đọc: `uid`, `ten`, `tk`, `goi`, `ma`, `tao`.
- `cai_dat/ngan_hang`: `bin` (mã ngân hàng 6 số), `so`, `chu`. Chỉ admin sửa.
