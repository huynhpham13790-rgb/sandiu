// Nạp các file JS của web vào một "cửa sổ giả" (vm) để kiểm thử trong Node — không cần trình duyệt.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
export const DATA_FILES = ["config", "sources", "songs", "dictionary", "quiz", "places", "knowledge", "artisans", "media"].map((f) => `data/${f}.js`);
export const APP_FILES = ["assets/js/core.js", "assets/js/song-view.js", "assets/js/cloud.js", "assets/js/pay.js", "assets/js/player.js", "assets/js/assistant.js",
  "assets/js/pages/dictionary.js", "assets/js/pages/quiz.js", "assets/js/pages/contribute.js", "assets/js/pages/tour360.js"];

export function load(files = DATA_FILES) {
  const ctx = { console, Math, JSON, Date, setTimeout, clearTimeout };
  ctx.window = ctx;
  vm.createContext(ctx);
  for (const f of files) vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), ctx, { filename: f });
  return ctx.SD;
}

/* Bộ chạy test tối giản */
let pass = 0, fail = 0;
export function test(name, fn) {
  try { fn(); pass++; console.log("  ✔ " + name); }
  catch (e) { fail++; console.log("  ✘ " + name + "\n      → " + e.message); }
}
export function eq(a, b, msg) { if (a !== b) throw new Error((msg || "khác nhau") + `: ${JSON.stringify(a)} !== ${JSON.stringify(b)}`); }
export function ok(v, msg) { if (!v) throw new Error(msg || "điều kiện sai"); }
export function done(title) {
  console.log(`\n${title}: ${pass} đạt, ${fail} lỗi\n`);
  if (fail) process.exitCode = 1;
}
/* Số ngẫu nhiên có hạt giống — để kiểm thử lặp lại được */
export function seeded(seed = 42) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32); }
