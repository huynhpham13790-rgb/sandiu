// REQ-11, REQ-02, REQ-04, REQ-05, REQ-06, REQ-07 — Kiểm tra hợp đồng dữ liệu (docs/contracts/data.md)
import fs from "node:fs";
import { load, test, eq, ok, done, ROOT } from "./lib/load.mjs";
const SD = load();
const STATUS = Object.keys(SD.statusLabels);
const srcOk = (id) => !!SD.sources[id];
/* Đường dẫn nội bộ tương đối (ADR-004): "" | "<mục>/" | "bai-hat/<id>/" | "lan-dieu/<chủ đề>/" */
const SECTIONS = ["lan-dieu", "ghi-am", "nghe-nhan", "tu-dien", "hoc-doi-dap", "ban-do", "hoi-dap", "dong-gop", "hoc-lieu", "nguon"];
const PAGE_OK = (l) => {
  const m = String(l).replace(/#.*$/, "").split("/").filter(Boolean);
  if (!m.length) return true;
  if (!/\/(#.*)?$/.test(l)) return false;
  if (m[0] === "bai-hat") return m.length === 2 && SD.songs.some((s) => s.id === m[1]);
  if (m[0] === "lan-dieu" && m[1]) return m.length === 2 && SD.themes.some((t) => t.id === m[1]);
  return m.length === 1 && SECTIONS.includes(m[0]);
};
console.log("\nKiểm tra dữ liệu data/*.js");

test("config có siteUrl tuyệt đối kết thúc bằng /", () => ok(/^https:\/\/.+\/$/.test(SD.config.siteUrl)));
test("REQ-08 googleFormUrl: để trống, link …/viewform (nhúng) hoặc forms.gle (nút mở thẻ mới)", () => {
  const u = SD.config.googleFormUrl;
  ok(u === "" || /^https:\/\/(docs\.google\.com\/forms\/d\/e\/[A-Za-z0-9_-]+\/viewform|forms\.gle\/[A-Za-z0-9]+)$/.test(u), u);
});
test("REQ-08 nhóm Zalo: để trống, hoặc link của Zalo kèm ảnh mã QR có thật", () => {
  const z = SD.config.zalo;
  ok(z.link === "" || (/^https:\/\/(zaloapp\.com\/qr\/g\/[a-z0-9]+(\?src=qr)?|zalo\.me\/g\/[a-z0-9]+)$/.test(z.link) && z.name && fs.existsSync(`${ROOT}/${z.qrImage}`)), z.link);
});
test("REQ-22 lượt truy cập, lượt tải về: mốc khởi điểm và khoảng tăng mỗi ngày hợp lệ", () => {
  const d = SD.config.demoStats, valid = (c) => c && c.start >= 0 && /^\d{4}-\d\d-\d\d$/.test(c.from) && c.min >= 0 && c.max >= c.min;
  ok(typeof d.enabled === "boolean" && valid(d.visits) && valid(d.downloads));
});
test("mọi nguồn có title, publisher, url https", () => {
  for (const [id, s] of Object.entries(SD.sources)) ok(s.title && s.publisher && /^https:\/\//.test(s.url), "nguồn " + id);
});
test("chủ đề có id duy nhất, có 3 chủ đề bắt buộc của đề bài", () => {
  const ids = SD.themes.map((t) => t.id);
  eq(new Set(ids).size, ids.length, "trùng id");
  for (const need of ["que-huong", "lao-dong", "giao-duyen"]) ok(ids.includes(need), "thiếu chủ đề " + need);
});
test("bài hát: id duy nhất, chủ đề hợp lệ, có nguồn + trạng thái", () => {
  const ids = SD.songs.map((s) => s.id);
  eq(new Set(ids).size, ids.length, "trùng id bài");
  for (const s of SD.songs) {
    ok(/^[a-z0-9-]+$/.test(s.id), "id không hợp lệ: " + s.id);
    ok(SD.themes.some((t) => t.id === s.theme), "chủ đề sai: " + s.id);
    ok(srcOk(s.source), "nguồn sai: " + s.id);
    ok(STATUS.includes(s.status), "trạng thái sai: " + s.id);
    ok(s.title && s.region && s.performer && s.context, "thiếu thông tin: " + s.id);
  }
});
test("mỗi câu hát có phiên âm + dịch nghĩa; mốc t (nếu có) tăng dần, liền từ câu đầu", () => {
  for (const s of SD.songs) {
    ok(s.parts.length >= 1, "không có phần: " + s.id);
    const lines = s.parts.flatMap((p) => p.lines);
    ok(lines.length >= 2, "quá ít câu: " + s.id);
    for (const l of lines) ok(typeof l.pa === "string" && l.pa.trim() && l.vn.trim() && typeof l.sd === "string", "câu thiếu: " + s.id);
    const ts = lines.map((l) => l.t).filter((t) => t !== undefined);
    if (ts.length) {
      ok(lines.slice(0, ts.length).every((l) => l.t !== undefined), "t phải liền từ câu đầu, không bỏ cách: " + s.id);
      if (ts.length < lines.length) ok(s.media && s.parts.some((p, i) => s.parts.slice(0, i).flatMap((x) => x.lines).length === ts.length), "thiếu t chỉ được khi bản ghi dừng ở cuối một phần (ADR-012): " + s.id);
      for (let i = 1; i < ts.length; i++) ok(ts[i] > ts[i - 1], "t không tăng: " + s.id); }
  }
});
test("media (nếu có) trỏ vào thư mục media/ với loại audio|video", () => {
  for (const s of SD.songs) if (s.media) ok(["audio", "video"].includes(s.media.type) && /^media\//.test(s.media.src) && fs.existsSync(ROOT + "/" + s.media.src) && s.media.credit, s.id);
});
test("cặp đối đáp trỏ tới bài có ≥ 2 phần", () => {
  for (const id of SD.dialoguePairs) { const s = SD.songs.find((x) => x.id === id); ok(s && s.parts.length >= 2, id); }
});
test("chủ đề nào chưa có bài thì phải có ghi chú mời đóng góp", () => {
  for (const t of SD.themes) if (!SD.songs.some((s) => s.theme === t.id)) ok(t.note, t.id);
});
test("từ điển: từ duy nhất, nhóm hợp lệ, có nguồn + trạng thái", () => {
  const words = SD.dictionary.map((e) => e.word.toLowerCase());
  eq(new Set(words).size, words.length, "trùng từ");
  for (const e of SD.dictionary) {
    ok(SD.dictGroups.some((g) => g.id === e.group), "nhóm sai: " + e.word);
    ok(srcOk(e.source) && STATUS.includes(e.status) && e.mean, "thiếu: " + e.word);
  }
});
test("câu hỏi văn hóa: 4 lựa chọn, đáp án hợp lệ, không trùng lựa chọn, có nguồn", () => {
  for (const q of SD.quizCulture) {
    eq(q.options.length, 4, q.q);
    ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4, "đáp án: " + q.q);
    eq(new Set(q.options).size, 4, "trùng lựa chọn: " + q.q);
    ok(srcOk(q.source) && q.explain, "nguồn/giải thích: " + q.q);
  }
});
test("địa điểm: tọa độ trong vùng Thái Nguyên, loại hợp lệ, có nguồn", () => {
  for (const p of SD.places) {
    ok(p.lat > 21.4 && p.lat < 21.8 && p.lng > 105.7 && p.lng < 106.1, "tọa độ: " + p.id);
    ok(SD.placeTypes.some((t) => t.id === p.type), "loại: " + p.id);
    ok(srcOk(p.source) && STATUS.includes(p.status), "nguồn: " + p.id);
    for (const sid of p.songs || []) ok(SD.songs.some((s) => s.id === sid), "bài liên kết: " + sid);
    if (p.photo) ok(SD.photos[p.photo], "ảnh: " + p.id);
  }
  for (const id of SD.journey) ok(SD.places.some((p) => p.id === id), "hành trình: " + id);
});
test("REQ-21 tham quan 360°: đủ 3 cỡ ảnh, ảnh không kèm siêu dữ liệu máy chụp, điểm đi tới có thật, cảnh nào cũng tới được, có nguồn", () => {
  ok(SD.places.some((p) => p.tour), "chưa điểm nào có tham quan");
  for (const p of SD.places) if (p.tour) ok(SD.tours[p.tour], "thiếu tour: " + p.tour);
  for (const [k, t] of Object.entries(SD.tours)) {
    ok(SD.places.some((p) => p.tour === k), "tour không gắn địa điểm: " + k);
    ok(t.title && t.author && t.intro.length && srcOk(t.source) && fs.existsSync(`${ROOT}/${t.poster}`), "thông tin: " + k);
    const v = t.video; ok(fs.existsSync(`${ROOT}/${v.src}`) && fs.existsSync(`${ROOT}/${v.poster}`) && fs.statSync(`${ROOT}/${v.src}`).size < 25e6, "video: " + k);
    ok(v.id && v.title && v.content && v.w && v.h && v.seconds > 0 && /^\d{4}-\d{2}-\d{2}$/.test(v.date), "thông tin video: " + k);
    if (t.voice) { const L = t.voice.lines; ok(fs.existsSync(`${ROOT}/${t.voice.src}`) && L.length && L[0][0] === 0 && L.every((x, i) => x[1].trim() && x[0] < t.voice.seconds && (!i || x[0] > L[i - 1][0])), "thuyết minh: " + k); }
    const ids = t.scenes.map((s) => s.id), seen = new Set([ids[0]]);
    eq(new Set(ids).size, ids.length, "trùng cảnh: " + k);
    for (let i = 0; i < ids.length; i++) for (const s of t.scenes) if (seen.has(s.id)) s.points.forEach((q) => seen.add(q.to));
    eq(seen.size, ids.length, "có cảnh không đi tới được: " + k);
    for (const s of t.scenes) {
      for (const f of ["", "-8k", "-nho"]) { const b = fs.readFileSync(`${ROOT}/assets/img/360/${s.id}${f}.webp`); ok(!b.includes("EXIF") && !b.includes("XMP "), "còn siêu dữ liệu: " + s.id + f); }
      ok(s.name && s.points.length && Math.abs(s.home[0]) <= 180 && Math.abs(s.home[1]) <= 80, "cảnh: " + s.id);
      for (const q of s.points) ok(ids.includes(q.to) && q.to !== s.id && q.label.trim() && Math.abs(q.yaw) <= 180 && Math.abs(q.pitch) <= 90, "điểm ở " + s.id);
    }
  }
});
test("kho tri thức: id duy nhất, có câu hỏi mẫu, từ khóa, trả lời; nguồn hợp lệ; link nội bộ", () => {
  const ids = SD.knowledge.map((k) => k.id);
  eq(new Set(ids).size, ids.length, "trùng id");
  for (const k of SD.knowledge) {
    ok(k.q.length && k.kw.length && k.a.length > 20, k.id);
    for (const s of k.src) ok(srcOk(s), k.id + " nguồn " + s);
    if (k.link) ok(PAGE_OK(k.link), k.id + " link " + k.link);
  }
});
test("chữ gốc (ADR-006): có sdStatus hợp lệ; mỗi âm tiết phiên âm đúng 1 chữ Hán; '[ ]' chỉ bọc chữ Hán", () => {
  const syl = (pa) => pa.split(/[\s,.;:!?…–—"“”()]+/).filter(Boolean).length;
  for (const s of SD.songs) for (const l of s.parts.flatMap((p) => p.lines)) {
    if (!l.sd) { ok(!l.sdStatus, "sdStatus mà không có chữ gốc: " + l.pa); continue; }
    ok(["suy-luan", "da-kiem-dinh", "nguon-cong-bo"].includes(l.sdStatus), "chữ gốc thiếu/sai sdStatus: " + l.pa);
    ok(/^(?:[\u3400-\u9fff\uf900-\ufaff\u{20000}-\u{3134f}]|\[[\u3400-\u9fff\uf900-\ufaff\u{20000}-\u{3134f}]+\]|[，。、 ])+$/u.test(l.sd), "chữ gốc có ký tự lạ: " + l.sd);
    const n = Array.from(l.sd.replace(/[\[\]，。、 ]/g, "")).length;
    eq(n, syl(l.pa), "số chữ ≠ số âm tiết: " + l.pa + " | " + l.sd);
  }
});
test("không có lời Sán Dìu nào bị đánh dấu 'minh-hoa' (ADR-003: không bịa lời)", () => {
  for (const s of SD.songs) ok(s.status !== "minh-hoa", s.id);
  for (const e of SD.dictionary) ok(e.status !== "minh-hoa", e.word);
});
test("REQ-17 nghệ nhân: id duy nhất, có tên, vai trò, nguồn hợp lệ + trạng thái; bài liên kết tồn tại", () => {
  const ids = SD.artisans.map((a) => a.id);
  eq(new Set(ids).size, ids.length, "trùng id");
  for (const a of SD.artisans) {
    ok(a.name && a.role && a.facts && a.facts.length, a.id);
    ok(a.source.length && a.source.every(srcOk) && STATUS.includes(a.status), "nguồn: " + a.id);
    if (a.photo) ok(/^assets\/img\/artisans\/[a-z-]+\.webp$/.test(a.photo.src) && fs.existsSync(ROOT + "/" + a.photo.src) && a.photo.credit && (!a.photo.source || srcOk(a.photo.source)), "ảnh: " + a.id);
    for (const sid of a.songs || []) ok(SD.songs.some((s) => s.id === sid), "bài: " + sid);
  }
});
test("REQ-16 video (ADR-005): ID YouTube hợp lệ, không trùng, có tiêu đề, kênh, vùng, ngày đăng; bài liên kết tồn tại", () => {
  const ids = SD.videos.map((v) => v.id);
  eq(new Set(ids).size, ids.length, "trùng video");
  for (const v of SD.videos) {
    ok(/^[A-Za-z0-9_-]{11}$/.test(v.id), "id: " + v.id);
    ok(v.title && v.channel && v.region && /^\d{4}-\d{2}-\d{2}$/.test(v.published), "thông tin: " + v.id);
    ok(typeof v.verified === "boolean", "verified: " + v.id);
    if (v.song) ok(SD.songs.some((s) => s.id === v.song), "bài: " + v.song);
  }
});
test("REQ-16 ảnh (ADR-005, ADR-007): file có thật, có alt, tác giả; ảnh ngoài nhóm phải có giấy phép tự do + trang gốc", () => {
  for (const [k, p] of Object.entries(SD.photos)) {
    ok((p.own ? /^(assets\/img\/photos|media\/video)\/[a-z0-9-]+\.(webp|jpg)$/ : /^assets\/img\/photos\/[a-z0-9-]+\.(webp|jpg)$/).test(p.src) && fs.existsSync(ROOT + "/" + p.src), "file: " + k);
    if (p.srcSmall) ok(fs.existsSync(ROOT + "/" + p.srcSmall), "file nhỏ: " + k);
    ok(p.alt && p.author && p.w > 0 && p.h > 0, "thông tin: " + k);
    if (p.own) { ok(p.caption && !p.license, "ảnh của nhóm: có caption, không gắn giấy phép tự do: " + k); continue; }
    ok(/^(CC0|Public domain|CC BY(-SA)? [0-9.]+|Unsplash License|Pexels License)$/.test(p.license), "giấy phép: " + k + " " + p.license);
    ok(/^https:\/\//.test(p.licenseUrl) && /^https:\/\//.test(p.page), "link: " + k);
  }
});
test("REQ-16 video của nhóm (ADR-007): file mp4 + ảnh bìa có thật, < 25 MB, đủ thông tin, id không trùng", () => {
  const ids = SD.teamVideos.map((v) => v.id);
  ok(ids.length >= 7, "số video"); eq(new Set(ids).size, ids.length, "trùng id");
  for (const v of SD.teamVideos) {
    ok(/^[a-z0-9-]+$/.test(v.id) && v.src === `media/video/${v.id}.mp4`, "đường dẫn: " + v.id);
    for (const f of [v.src, v.poster]) ok(fs.existsSync(ROOT + "/" + f), "thiếu file: " + f);
    ok(fs.statSync(ROOT + "/" + v.src).size < 25e6, "quá nặng: " + v.id);
    ok(v.title && v.content && v.author && v.w && v.h && v.seconds > 0 && /^\d{4}-\d{2}-\d{2}$/.test(v.date), "thông tin: " + v.id);
  }
});
test("REQ-06 nền bản đồ dự phòng: có file và phủ hết mọi điểm trên bản đồ", () => {
  const b = SD.basemap; ok(fs.existsSync(ROOT + "/" + b.src), "thiếu ảnh nền");
  for (const p of SD.places) ok(p.lat > b.bounds[0][0] && p.lat < b.bounds[1][0] && p.lng > b.bounds[0][1] && p.lng < b.bounds[1][1], "ngoài nền: " + p.id);
});
done("validate-data");
