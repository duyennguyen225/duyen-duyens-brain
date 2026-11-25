// Kiểm tra dữ liệu: tổng barem = điểm bài, điểm trong hình tồn tại, gem hợp lệ. Chạy: node tools/check-data.js
const fs = require("fs"), path = require("path");
eval(fs.readFileSync(path.join(__dirname, "..", "data-cd3.js"), "utf8") + ";" + fs.readFileSync(path.join(__dirname, "..", "data-cd3-b34.js"), "utf8") + ";" + fs.readFileSync(path.join(__dirname, "..", "data-cd3-b5.js"), "utf8") + ";globalThis.CH=CHANGS;globalThis.G=GEMS;");
let bad = 0;
for (const c of CH) {
  let tot = 0;
  for (const it of c.items) {
    tot += it.max; if (!G[it.g]) { console.log("gem", it.id); bad++; }
    if (it.k === "es") { const s = it.steps.reduce((a, x) => a + x[0], 0); if (Math.abs(s - it.max) > 1e-9) { console.log("barem", it.id, s, it.max); bad++; } }
    if (it.k === "gd") { if (it.max !== it.steps.length) { console.log("gd max", it.id); bad++; } it.steps.forEach((x, i) => { if (!(typeof x.n === "number") || !x.say || !x.expr) { console.log("gd step", it.id, i); bad++; } }); if (!it.ans) { console.log("gd ans", it.id); bad++; } }
    if (it.k === "mc" && (it.c < 0 || it.c >= it.o.length)) { console.log("mc", it.id); bad++; }
    for (const f of [].concat(it.fig || [])) {
      if (f.X && /\$[^FLD]/.test(f.X)) { console.log("fig X token", it.id); bad++; }
      for (const ch of (f.L + " " + f.D + " " + f.S.join(" ")).replace(/ /g, "")) if (!(ch in f.P)) { console.log("fig pt", it.id, ch); bad++; }
      for (const r of f.R) for (const ch of r) if (!(ch in f.P)) { console.log("R", it.id, ch); bad++; }
    }
  }
  console.log(c.id, c.items.length, "câu", tot, "điểm", "| sections kết thúc ở", c.sections.at(-1)[2]);
  if (c.sections.at(-1)[2] !== c.items.length) { console.log("SECTION MISMATCH", c.id); bad++; }
}
console.log(bad ? "LỖI " + bad : "Dữ liệu OK"); process.exit(bad ? 1 : 0);
