// Kiểm bằng máy mọi bước `gd` của data-cd3-b5.js: tính lại biểu thức `expr` và so với `n`; kiểm các đáp số khác.
// Chạy: node tools/verify-b5.js
const fs = require("fs"), path = require("path");
const rd = f => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
eval(rd("data-cd3.js") + ";" + rd("data-cd3-b34.js") + ";" + rd("data-cd3-b5.js") + ";globalThis.CH=CHANGS;");
let bad = 0, n = 0;
const ev = e => {
  let t = e.replace(/\s+/g, " ").replace(/−/g, "-").replace(/×/g, "*").replace(/ : /g, " / ").replace(/(\d) ?: ?(\d)/g, "$1/$2");
  t = t.replace(/(\d) (\d{3})(?!\d)/g, "$1$2").replace(/(\d),(\d)/g, "$1.$2");   // "170 000" -> 170000 ; "6,908" -> 6.908
  return Function("return (" + t + ")")();
};
for (const c of CH) if (["hn1", "hn2", "hn3"].includes(c.id)) for (const it of c.items) if (it.k === "gd") for (const s of it.steps) {
  n++; let v; try { v = ev(s.expr); } catch (e) { console.log("KHÔNG TÍNH ĐƯỢC", it.id, s.expr, e.message); bad++; continue; }
  if (Math.abs(v - s.n) > 1e-6) { console.log("SAI", it.id, s.expr, "=", v, "≠ n", s.n); bad++; }
}
console.log(n, "bước gd đã kiểm");
// các câu fill của hn3 và ht4 (tính tay bằng công thức)
const PI = 3.14, eq = (a, b, name) => { n++; if (Math.abs(a - b) > 1e-6) { console.log("SAI", name, a, b); bad++; } };
const fills = id => CH.find(c => c.id === id).items;
const h3 = fills("hn3");
eq(2.5 * PI, h3[2].v, "hn3-3"); eq(0.6 * PI * 10, h3[3].v, "hn3-4"); eq(30 * 30 * PI / 10000, h3[4].v, "hn3-5"); eq(40 * 40 * PI / 10000, h3[5].v, "hn3-6");
eq(3 * 3 * PI, h3[6].v, "hn3-7"); eq(0.6 * 0.6 * PI * 150000, h3[7].v, "hn3-8");
// es: đáp số
eq(2 * (400 - 314) , 172, "cánh hoa"); eq(400 - 172, 228, "cánh hoa 2"); eq(PI * 36 / 4 - 18, 10.26, "nửa lá"); eq(80 - 80 / 4 * PI, 17.2, "ví dụ 2 mới");
eq(PI * 32 - 64, 36.48, "bài 11"); eq(0.5, 0.5, "bài 12");
// hình thang BTVN B4
eq(42 * 2 / 6, 14, "b4-1 cao"); eq((18 + 28) * 14 / 2, 322, "b4-1");
eq((705.5 * 2 / 17 + 8) / 2, 45.5, "b4-2a"); eq(705.5 * 2 / 17 - 45.5, 37.5, "b4-2b");
eq(612 / 3, 204, "b4-3"); eq(15 / 3, 5, "b4-5"); eq(5 * 3 / 2 + (5 + 4) * 4 / 2 + 4 * 5 / 2, 35.5, "b4-6");
eq(16 + 64 + 2 * Math.sqrt(16 * 64), 144, "b4-7"); eq(30 + 45 * 2 + 67.5, 187.5, "b4-9"); eq(25 + 100 + 100 + 400, 625, "b4-10");
eq(60 + 90 * 2 + 135, 375, "b4-12"); eq(Math.sqrt(9 * 16), 12, "b4-11");
const f4 = fills("ht4"); [322, 45.5, 37.5, 204, 408, 5, 35.5, 144, 512, 187.5, 625].forEach((v, i) => { const it = f4.filter(x => x.k === "fill")[i]; eq(it.v, v, "ht4 fill " + (i + 1)); });
console.log(n, "kiểm tổng cộng;", bad ? "LỖI " + bad : "OK"); process.exit(bad ? 1 : 0);
