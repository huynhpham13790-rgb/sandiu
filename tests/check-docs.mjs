// REQ-13 — Tài liệu luôn khớp code: mỗi REQ có code + kiểm thử + dòng RTM; đường dẫn trong tài liệu phải tồn tại.
import fs from "node:fs";
import path from "node:path";
import { ROOT, load, test, ok, done } from "./lib/load.mjs";
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const walk = (dir, exts) => fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true }).flatMap((d) => {
  const p = path.join(dir, d.name);
  if (d.isDirectory()) return d.name === "vendor" || d.name === "node_modules" ? [] : walk(p, exts);
  return exts.some((e) => d.name.endsWith(e)) ? [p] : [];
});
console.log("\nKiểm tra tài liệu ↔ code");

const reqs = [...new Set([...read("docs/requirements.md").matchAll(/\| (REQ-\d\d) \|/g)].map((m) => m[1]))];
const code = ["index.html", "print.html", ...walk("assets", [".js", ".css"]), ...walk("data", [".js"]), ...walk("tools", [".html"]), ...walk("scripts", [".mjs"]), "tests/check-docs.mjs"]
  .map((f) => [f, read(f)]);
const tests = [...walk("tests", [".mjs", ".html"]).map((f) => read(f)), read("docs/testing.md")].join("\n");
const rtm = read("docs/rtm.md");

test("requirements.md có ít nhất 13 REQ", () => ok(reqs.length >= 13, "chỉ có " + reqs.length));
for (const r of reqs) {
  test(`${r}: có dòng RTM, được nhắc trong code, có kiểm thử`, () => {
    ok(new RegExp("^\\| " + r + " \\|", "m").test(rtm), "thiếu dòng RTM");
    ok(code.some(([, s]) => s.includes(r)), "không file code nào ghi " + r);
    ok(tests.includes(r), "không có kiểm thử nào ghi " + r);
  });
}
test("mọi đường dẫn `...` trong module-map.md và rtm.md đều tồn tại", () => {
  const missing = [];
  for (const f of ["docs/module-map.md", "docs/rtm.md"]) {
    for (const m of read(f).matchAll(/`([a-zA-Z0-9_./-]+\.(?:js|mjs|html|css|md)|[a-zA-Z0-9_-]+\/(?:[a-zA-Z0-9_-]+\/)?)`/g)) {
      if (!fs.existsSync(path.join(ROOT, m[1]))) missing.push(f + ": " + m[1]);
    }
  }
  ok(!missing.length, missing.join(", "));
});
test("mọi ADR được nhắc trong RTM/kiến trúc đều có file", () => {
  const adrs = new Set([...(rtm + read("docs/plan.md")).matchAll(/ADR-\d{3}/g)].map((m) => m[0]));
  const files = fs.readdirSync(path.join(ROOT, "docs/decisions")).join(" ");
  for (const a of adrs) ok(files.includes(a), "thiếu file " + a);
});
test("plan.md: không còn lát cắt ⏳ khi phiên bản đã phát hành có trong CHANGELOG", () => {
  const released = /^## \[\d+\.\d+\.\d+\]/m.test(read("CHANGELOG.md"));
  if (released) ok(!/⏳/.test(read("docs/plan.md")), "plan.md còn mục ⏳ chưa cập nhật");
});
test("content-status.md khớp số liệu dữ liệu (số mục từ điển, số mục suy luận, số điểm minh họa)", () => {
  const SD = load(), cs = read("docs/content-status.md");
  const n = SD.dictionary.length, sl = SD.dictionary.filter((e) => e.status === "suy-luan").length;
  const mh = SD.places.filter((p) => p.status === "minh-hoa").length;
  ok(cs.includes(n + " mục"), "số mục từ điển (" + n + ") chưa cập nhật");
  ok(cs.includes(sl + " \"suy luận\""), "số mục suy luận (" + sl + ") chưa cập nhật");
  ok(cs.includes(mh + " điểm minh họa"), "số điểm minh họa (" + mh + ") chưa cập nhật");
});
done("check-docs");
