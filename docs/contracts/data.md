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
| `googleFormUrl` | chuỗi | Link Google Form (`…/viewform`) hoặc `forms.gle/…`; `""` = chưa cấu hình |
| `author` | chuỗi | Tên nhóm/trường (tùy chọn) |
| `secondsPerLine` | số | Giây cho câu 7 chữ ở chế độ chạy lời theo nhịp |

## `SD.sources` — `{ S1: { title, publisher, date, url } }`

## `SD.themes` — `[{ id, name, icon, desc, note? }]`
`note` bắt buộc khi chủ đề chưa có bài.

## `SD.songs`
```js
{ id: "kebab-case-duy-nhat", title, theme: "<id chủ đề>", region, isNamHoa: bool, performer, context,
  source: "S2", status: "nguon-cong-bo", note?: "...",
  media: null | { type: "audio" | "video", src: "media/<tệp>", credit?: "..." },
  parts: [ { label: "Bên nam" | "", lines: [ { sd: "chữ gốc hoặc ''", pa: "phiên âm", vn: "dịch nghĩa", t?: giây } ] } ] }
```
Quy tắc: `pa`, `vn` bắt buộc; `t` có cho **tất cả** câu hoặc không câu nào, tăng dần.
`SD.dialoguePairs = [id…]` — bài có ≥ 2 phần (phần 0 = lời xướng, phần 1 = lời đáp).

## `SD.dictGroups` / `SD.dictionary`
`{ word, variants?: [], mean, group, note?, order?, source, status }` — `word` không trùng (không phân biệt hoa thường).

## `SD.quizCulture`
`{ q, options: [4 chuỗi khác nhau], answer: 0..3, explain, source }`

## `SD.placeTypes`, `SD.mapCenter`, `SD.places`, `SD.journey`, `SD.placeGaps`
`places`: `{ id, name, type, lat, lng, status, source, desc, songs: [id bài] }` — tọa độ trong vùng Thái Nguyên.
Chỉ ghim cấp xóm/địa điểm công cộng (không ghim nhà riêng).

## `SD.knowledge`, `SD.smallTalk`
`knowledge`: `{ id, q: [câu hỏi mẫu], kw: [từ khóa/cụm từ], a: "trả lời", src: [mã nguồn], link?: "#/…" }`
