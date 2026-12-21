// REQ-11, REQ-02, REQ-04, REQ-05, REQ-06, REQ-07 — Kiểm tra hợp đồng dữ liệu (docs/contracts/data.md)
import { load, test, eq, ok, done } from "./lib/load.mjs";
const SD = load();
const STATUS = Object.keys(SD.statusLabels);
const srcOk = (id) => !!SD.sources[id];
console.log("\nKiểm tra dữ liệu data/*.js");

test("config có siteUrl tuyệt đối kết thúc bằng /", () => ok(/^https:\/\/.+\/$/.test(SD.config.siteUrl)));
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
test("mỗi câu hát có phiên âm + dịch nghĩa; mốc t (nếu có) tăng dần", () => {
  for (const s of SD.songs) {
    ok(s.parts.length >= 1, "không có phần: " + s.id);
    const lines = s.parts.flatMap((p) => p.lines);
    ok(lines.length >= 2, "quá ít câu: " + s.id);
    for (const l of lines) ok(typeof l.pa === "string" && l.pa.trim() && l.vn.trim() && typeof l.sd === "string", "câu thiếu: " + s.id);
    const ts = lines.map((l) => l.t).filter((t) => t !== undefined);
    if (ts.length) { eq(ts.length, lines.length, "phải có t cho mọi câu hoặc không câu nào: " + s.id); for (let i = 1; i < ts.length; i++) ok(ts[i] > ts[i - 1], "t không tăng: " + s.id); }
  }
});
test("media (nếu có) trỏ vào thư mục media/ với loại audio|video", () => {
  for (const s of SD.songs) if (s.media) ok(["audio", "video"].includes(s.media.type) && /^media\//.test(s.media.src), s.id);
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
  }
  for (const id of SD.journey) ok(SD.places.some((p) => p.id === id), "hành trình: " + id);
});
test("kho tri thức: id duy nhất, có câu hỏi mẫu, từ khóa, trả lời; nguồn hợp lệ; link nội bộ", () => {
  const ids = SD.knowledge.map((k) => k.id);
  eq(new Set(ids).size, ids.length, "trùng id");
  for (const k of SD.knowledge) {
    ok(k.q.length && k.kw.length && k.a.length > 20, k.id);
    for (const s of k.src) ok(srcOk(s), k.id + " nguồn " + s);
    if (k.link) ok(/^#\//.test(k.link), k.id + " link");
  }
});
test("không có lời Sán Dìu nào bị đánh dấu 'minh-hoa' (ADR-003: không bịa lời)", () => {
  for (const s of SD.songs) ok(s.status !== "minh-hoa", s.id);
  for (const e of SD.dictionary) ok(e.status !== "minh-hoa", e.word);
});
done("validate-data");
