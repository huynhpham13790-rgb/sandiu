// Kiểm thử các hàm thuần: REQ-03 (thời gian lời), REQ-04 (từ điển), REQ-05 (quiz), REQ-07 (trợ lý), REQ-08 (link Form), REQ-12
import { load, DATA_FILES, APP_FILES, test, eq, ok, done, seeded } from "./lib/load.mjs";
const SD = load(DATA_FILES.concat(APP_FILES));
const U = SD.util;
console.log("\nKiểm thử đơn vị");

/* Tiện ích */
test("fold bỏ dấu tiếng Việt, đ→d, chữ thường", () => {
  eq(U.fold("Soọng Cô"), "soong co"); eq(U.fold("Đồng Hỷ"), "dong hy"); eq(U.fold("  Khâu   NHỤC "), "khau nhuc");
});
test("esc chống chèn HTML", () => eq(U.esc('<a href="x">&'), "&lt;a href=&quot;x&quot;&gt;&amp;"));
const T = SD.playerTiming;
test("REQ-03 nhịp: thời gian tăng dần, liền mạch, câu dài lâu hơn câu ngắn", () => {
  const lines = [{ pa: "Háo hói en" }, { pa: "Nhòng kim dzíu thùi tiêm mạo rèn" }];
  const t = T.compute(lines, 5);
  eq(t.length, 2); eq(t[0].start, 0); eq(t[0].end, t[1].start); ok(t[1].end - t[1].start > t[0].end - t[0].start);
  ok(Math.abs((t[1].end - t[1].start) - 5) < 0.01, "câu 7 chữ = secondsPerLine");
});
test("REQ-03 có mốc t: dùng đúng mốc; câu cuối kết thúc ở thời lượng media", () => {
  const t = T.compute([{ pa: "a", t: 1 }, { pa: "b", t: 4.5 }], 5, 9);
  eq(t[0].start, 1); eq(t[0].end, 4.5); eq(t[1].end, 9);
});
test("REQ-03 có media nhưng thiếu t: chia theo thời lượng bản ghi", () => {
  const t = T.compute([{ pa: "a b c d e f g" }, { pa: "a b c d e f g" }], 5, 40);
  ok(Math.abs(t[1].end - 40) < 1e-9 && Math.abs(t[0].end - 20) < 1e-9);
});
test("REQ-03 bản ghi chỉ có phần đầu (ADR-012): câu thiếu t không bao giờ sáng; không có bản ghi thì chạy nhịp đủ câu", () => {
  const ls = [{ pa: "a", t: 0 }, { pa: "b", t: 4 }, { pa: "c" }, { pa: "d" }], t = T.compute(ls, 5, 9);
  eq(t.length, 4); eq(t[1].end, 9); eq(t[2].start, Infinity); eq(T.activeIndex(t, 9), 1);
  ok(T.compute(ls, 5).every((x) => isFinite(x.end)));
});
test("REQ-03 activeIndex chọn đúng câu theo thời điểm", () => {
  const t = [{ start: 0, end: 2 }, { start: 2, end: 5 }, { start: 5, end: 9 }];
  eq(T.activeIndex(t, 0), 0); eq(T.activeIndex(t, 2.5), 1); eq(T.activeIndex(t, 8.9), 2); eq(T.activeIndex(t, -1), -1);
});
test("REQ-03 mọi bài trong kho tính được thời lượng 10–90 giây ở chế độ nhịp", () => {
  for (const s of SD.songs) {
    const t = T.compute(U.songLines(s), SD.config.secondsPerLine);
    const d = t[t.length - 1].end; ok(d >= 10 && d <= 90, s.id + " = " + d.toFixed(1) + "s");
  }
});
test("fmt định dạng m:ss", () => { eq(T.fmt(0), "0:00"); eq(T.fmt(65.4), "1:05"); });

/* REQ-18 */
test("REQ-18 nhận mọi dạng link YouTube, từ chối link lạ", () => {
  const Y = SD.cloud.youtubeId, id = "U30dji4nHjM";
  for (const u of [id, "https://youtu.be/" + id + "?si=abc", "https://www.youtube.com/watch?v=" + id + "&t=5s", "https://m.youtube.com/watch?app=desktop&v=" + id, "youtube.com/shorts/" + id, "https://www.youtube.com/live/" + id, "https://www.youtube-nocookie.com/embed/" + id]) eq(Y(u), id, u);
  for (const u of ["", "https://example.com/watch?v=" + id, "javascript:alert(1)", "https://youtu.be/ngan", "https://youtu.be/" + id + "xx", "https://evil.com/?u=youtu.be/" + id]) eq(Y(u), "", u);
});
test("REQ-18 tên đăng nhập ngắn được ghép thành email nội bộ", () => {
  eq(SD.cloud.loginEmail(" Admin "), "admin@vanhoasoongco.github.io"); eq(SD.cloud.loginEmail("a@b.vn"), "a@b.vn"); eq(SD.cloud.loginEmail(""), "");
});
test("REQ-18 chỉ nhận ảnh dạng data URL sạch", () => {
  ok(SD.cloud.isImage("data:image/jpeg;base64,AAAA")); ok(!SD.cloud.isImage('data:image/jpeg;base64,A" onerror="x')); ok(!SD.cloud.isImage("data:image/svg+xml;base64,AAAA")); ok(!SD.cloud.isImage("https://a.b/c.jpg"));
});
test("REQ-18 mã hóa/giải mã tài liệu Firestore khớp nhau", () => {
  const d = SD.cloud.decode({ name: "projects/p/databases/(default)/documents/bai/abc", fields: SD.cloud.encode({ tieuDe: "A", soAnh: 2 }) });
  eq(d.id, "abc"); eq(d.tieuDe, "A"); eq(d.soAnh, 2);
});

/* REQ-04 */
test("REQ-04 tìm không dấu: 'soong co' ra 'soọng cô' đầu tiên", () => eq(SD.dict.search("soong co")[0].word, "soọng cô"));
test("REQ-04 tìm theo nghĩa: 'khach' ra 'hác'", () => ok(SD.dict.search("khach").some((e) => e.word === "hác")));
test("REQ-04 tìm theo nghĩa có dấu: 'cưới' ra 'pại' và 'khâu nhục'", () => {
  const w = SD.dict.search("cưới").map((e) => e.word); ok(w.includes("pại") && w.includes("khâu nhục"));
});
test("REQ-04 lọc nhóm 'dem-hat' trả đúng 7 chặng", () => eq(SD.dict.search("", "dem-hat").length, 7));
test("REQ-04 không khớp → rỗng", () => eq(SD.dict.search("xyzxyz").length, 0));
test("REQ-04 ví dụ tự tìm trong lời: 'Súi Nam' xuất hiện ở bài ca ngợi Việt Nam", () => {
  const e = SD.dictionary.find((x) => x.word === "Súi Nam");
  ok(SD.dict.examples(e).some((x) => x.song.id === "ca-ngoi-viet-nam"));
});
test("REQ-04 mọi mục 'suy-luan' đều có ít nhất 1 ví dụ trong lời hát (bằng chứng đối chiếu)", () => {
  for (const e of SD.dictionary.filter((x) => x.status === "suy-luan")) ok(SD.dict.examples(e).length > 0, e.word);
});

/* REQ-05 */
const G = SD.quizGen;
test("REQ-05 đoán nghĩa: 4 lựa chọn khác nhau, đáp án đúng là dịch nghĩa của câu", () => {
  const all = G.allLines();
  for (const q of G.guess(8, seeded(1))) {
    eq(q.options.length, 4); eq(new Set(q.options).size, 4);
    const line = all.find((x) => x.line.pa === q.lyric); ok(line); eq(q.options[q.answer], line.line.vn);
  }
});
test("REQ-05 văn hóa: trộn lựa chọn nhưng giữ đúng đáp án", () => {
  for (const q of G.culture(20, seeded(7))) {
    const orig = SD.quizCulture.find((c) => c.q === q.q); eq(q.options[q.answer], orig.options[orig.answer]);
  }
});
test("REQ-05 nối đối đáp: 3 cặp, thứ tự bên phải là hoán vị", () => {
  const m = G.match("doi-dap", seeded(3)); eq(m.pairs.length, 3); eq([...m.rightOrder].sort().join(), "0,1,2");
});
test("REQ-05 nối chặng hát & từ vựng: 4 cặp, chỉ dùng mục có nguồn công bố", () => {
  for (const k of ["chang-hat", "tu-vung"]) {
    const m = G.match(k, seeded(5)); eq(m.pairs.length, 4, k);
    for (const p of m.pairs) { const e = SD.dictionary.find((x) => x.word === p.l); ok(e && e.status === "nguon-cong-bo", p.l); }
  }
});
test("REQ-05 cấu hình 4 chế độ đúng số câu", () => {
  eq(G.build("doan-nghia", seeded()).length, 8); eq(G.build("noi-doi-dap", seeded()).length, 3);
  eq(G.build("van-hoa", seeded()).length, 10); eq(G.build("tong-hop", seeded()).length, 10);
});
test("REQ-05 điểm câu nối: đúng hết = 10, sai 1/3 lần ≈ 7, sai nhiều = 0", () => {
  eq(G.matchScore(3, 0), 10); eq(G.matchScore(3, 1), 7); eq(G.matchScore(3, 9), 0);
});

/* REQ-07 */
const A = SD.assistant;
const ask = (q) => A.answer(q);
const cases = [
  ["Soọng cô là gì?", "soong-co-la-gi"], ["soong co la gi", "soong-co-la-gi"],
  ["Hát soọng cô có dùng nhạc cụ không?", "nhac-cu"], ["di san nam nao", "di-san"],
  ["Phụ nữ Sán Dìu mặc gì?", "trang-phuc-nu"], ["trang phuc nam gioi", "trang-phuc-nam"],
  ["Trịnh Ngọc Thông là ai", "nghe-nhan-thong"], ["truyền thuyết quả bầu", "nguon-goc-truyen-thuyet"],
  ["các chặng hát đêm giao duyên", "chang-dem-hat"], ["khâu nhục là món gì", "am-thuc-le-tet"],
  ["xã nam hòa thuộc huyện nào", "dia-gioi"], ["vùng chè nam hòa", "che-nam-hoa"],
  ["hát đám cưới gồm những phần nào", "hat-dam-cuoi"], ["cô dâu đội gì", "trang-phuc-cuoi-trang-suc"],
  ["lớp truyền dạy năm 2023", "truyen-day-2023"], ["thể thơ của soọng cô", "the-tho"],
  ["quần áo cô dâu", "trang-phuc-cuoi-trang-suc"], ["bao nhiêu người sán dìu", "dan-so"], ["váy", "trang-phuc-nu"],
  ["soọng cô có từ bao giờ", "nguon-goc-truyen-thuyet"], ["clb còn hoạt động không", "cau-lac-bo"]
];
for (const [q, id] of cases) test(`REQ-07 “${q}” → ${id}`, () => { const r = ask(q); eq(r.type, "answer", "loại"); eq(r.entry.id, id); });
test("REQ-07 câu ngoài phạm vi → 'none', không bịa", () => {
  for (const q of ["giá vàng hôm nay", "thời tiết Hà Nội ngày mai", "công thức nấu phở bò", "toán lớp 5", "bóng đá"]) eq(ask(q).type, "none", q);
});
test("REQ-07 lời chào → smalltalk", () => eq(ask("xin chào").type, "smalltalk"));
test("REQ-07 câu rỗng → none", () => eq(ask("   ").type, "none"));

/* REQ-08 */
test("REQ-08 formLink: link viewform → embed", () => {
  const l = SD.formLink("https://docs.google.com/forms/d/e/1FAIpQLSabc_DEF-123/viewform?usp=sf_link");
  eq(l.embed, "https://docs.google.com/forms/d/e/1FAIpQLSabc_DEF-123/viewform?embedded=true");
});
test("REQ-08 formLink: forms.gle → chỉ mở link; rỗng/sai → null", () => {
  eq(SD.formLink("https://forms.gle/AbC123").embed, null);
  eq(SD.formLink(""), null); eq(SD.formLink("javascript:alert(1)"), null); eq(SD.formLink("https://evil.com/forms/d/x"), null);
});
/* REQ-19 — số tài khoản dưới đây là số bịa để thử */
const P = SD.pay;
test("REQ-19 CRC-16 đúng giá trị chuẩn", () => eq(P.crc("123456789"), "29B1"));
test("REQ-19 VietQR: đủ trường, đúng số tiền, nội dung, mã kiểm", () => {
  const q = P.vietqr({ bin: "970405", so: "0000000000000" }, 10000, "SC123456");
  ok(q.startsWith("00020101021238570010A00000072701270006970405011300000000000000208QRIBFTTA5303704540510000" + "5802VN62120808SC1234566304"), q);
  eq(P.crc(q.slice(0, -4)), q.slice(-4));
});
test("REQ-19 chưa đăng nhập: bài và từ điển đều khóa; gói nạp khớp luật Firestore", () => {
  ok(!P.owns("hat-ca-ngoi-viet-nam")); ok(!P.dictOpen()); eq(JSON.stringify(SD.config.pay.packs), "[[10,2],[20,5]]");
});
test("REQ-19 tên đăng nhập: chữ thường không dấu, 3–30 ký tự", () => {
  eq(SD.cloud.userName(" Lan2010 "), "lan2010"); for (const x of ["", "ab", "lan@x", "lân", "a b c", "x".repeat(31)]) eq(SD.cloud.userName(x), "", x);
});
/* REQ-20 */
const V = SD.songView;
test("REQ-20 đọc ô nhập: phần, câu, mốc, chữ gốc; ghi rồi đọc lại không đổi", () => {
  const p = V.parse("# Khách hát\nmột\n\n hai \n# Chủ đáp\nba", "a\nb\nc", "甲\n-\n丙", [0, 4], true);
  eq(p.count, 3); eq(p.parts.map((x) => x.label + x.lines.length).join(), "Khách hát2,Chủ đáp1"); eq(p.parts[0].lines[1].sd, ""); eq(p.parts[1].lines[0].t, undefined);
  const s = V.fromDoc({ id: "x", tieuDe: "T", chuDe: "lao-dong", diaPhuong: "xã NAM HÒA", loi: V.pack(p.parts), phucDung: 1, soAm: 0, loaiAm: "" }), t = V.texts(s);
  eq(JSON.stringify(s.parts), JSON.stringify(p.parts)); ok(s.isNamHoa); eq(t.pa, "# Khách hát\nmột\nhai\n# Chủ đáp\nba"); eq(t.sd, "甲\n-\n丙"); ok(t.recon);
});
test("REQ-20 số câu lệch, ô trống, dữ liệu hỏng đều báo hoặc bỏ qua, không gãy", () => {
  ok(/2 câu nhưng dịch nghĩa có 1/.test(V.parse("a\nb", "x").error)); ok(V.parse("# chỉ có tên", "").error); ok(/Chữ gốc có 1/.test(V.parse("a\nb", "x\ny", "甲").error)); eq(V.fromDoc({ loi: "{hỏng" }).parts.length, 0);
});
test("REQ-20 mốc câu: liền từ đầu, tăng dần, trong bản ghi", () => {
  eq(V.timesError([], 3, 10), ""); eq(V.timesError([0, 4], 3, 10), ""); eq(V.timesError([0, 4, 8], 3, 10), ""); for (const x of [[0, undefined, 8], [0, 5, 5], [0, 4, 11], [-1]]) ok(V.timesError(x, 3, 10), JSON.stringify(x));
});
test("REQ-20 cả 10 bài có sẵn mở ra ô nhập rồi lưu lại vẫn đúng từng câu", () => {
  for (const s of SD.songs) { const t = V.texts(s), p = V.parse(t.pa, t.vn, t.sd, t.times, t.recon); ok(!p.error, s.id + p.error); eq(JSON.stringify(U.songLines(p)), JSON.stringify(U.songLines(s)), s.id); }
});
test("REQ-20 chữ lạ trong bài không thành HTML", () => {
  const s = V.fromDoc({ id: "x", tieuDe: "<b>", chuDe: "la", diaPhuong: "<i>", nguoiHat: "<u>", nguon: "<s>", hoanCanh: "<p>", ghiChu: "<q>", loi: '[["<h1>",[["<a>","<em>","<img src=x>",null]]]]' });
  const h = V.lyrics(s, true) + V.meta(s) + V.badges(s) + V.context(s) + V.source(s, "") + V.card(s, "") + V.sub(s).replace(/<i>/, "");
  ok(!/<(h1|a>|em|img|u>|s>|q>|i>)/.test(h), h.match(/<(h1|a>|em|img|u>|s>|q>|i>).{0,20}/));
});
test("REQ-19 quản trị viên không bị khóa gì; đăng xuất thì khóa lại", () => {
  P.state.admin = true; ok(P.owns("hat-bat-ky") && P.dictOpen()); P.state.admin = false; ok(!P.owns("hat-bat-ky") && !P.dictOpen());
});
test("REQ-21 tham quan 360°: chiếu hướng nhìn ra khung, vòng qua ±180°, góc nhìn hợp khung dọc", () => {
  const M = SD.tourMath, cam = { yaw: 170, pitch: 0, fov: 90 };
  const c = M.project(170, 0, cam, 800, 400); eq(Math.round(c.x), 400); eq(Math.round(c.y), 200);
  eq(Math.round(M.project(-145, 0, cam, 800, 400).x), 800, "mép phải, qua 180°"); eq(M.project(-10, 0, cam, 800, 400), null, "sau lưng");
  ok(M.project(170, 10, cam, 800, 400).y < 200, "nhìn lên"); eq(Math.round(M.project(170, 20, { yaw: 170, pitch: 20, fov: 90 }, 800, 400).y), 200, "cúi ngẩng");
  eq(M.wrap(190), -170); eq(M.wrap(-181), 179); eq(M.fov(95, 1600, 900), 95); ok(M.fov(95, 390, 844) < 60, "điện thoại dọc"); eq(M.fov(5, 800, 400), 30);
});
test("REQ-21 lời thuyết minh: đúng câu theo giây", () => {
  const L = [[0, "a"], [4.3, "b"], [7.9, "c"]]; eq(SD.tourLine(L, 0), "a"); eq(SD.tourLine(L, 4.2), "a"); eq(SD.tourLine(L, 4.3), "b"); eq(SD.tourLine(L, 99), "c"); eq(SD.tourLine([[2, "x"]], 1), "");
});
test("REQ-22 lượt truy cập và tải về: tính từ 1000, mỗi ngày tăng ngẫu nhiên 3–5, ổn định theo ngày", () => {
  const U = SD.util, d = SD.config.demoStats;
  for (const cfg of [d.visits, d.downloads]) {
    const at = (day) => U.demoCount(cfg, Date.parse(cfg.from + "T03:00:00Z") + day * 864e5);
    eq(at(-3), 1000); eq(at(0), 1000);
    const seen = new Set();
    for (let day = 1; day <= 400; day++) {
      const g = at(day) - at(day - 1);
      ok(g >= 3 && g <= 5, "tăng " + g);
      seen.add(g);
    }
    eq(seen.size, 3, "đủ các mức 3, 4, 5");
  }
  const day30 = Date.parse(d.visits.from + "T03:00:00Z") + 30 * 864e5;
  ok(U.demoCount(d.visits, day30) !== U.demoCount(d.downloads, day30), "truy cập và tải về tăng độc lập");
});
done("unit");
