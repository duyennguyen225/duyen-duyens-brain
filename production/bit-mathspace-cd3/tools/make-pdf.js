// Sinh PDF A4 từ chính dữ liệu game (chế độ ?print=<chặng>[&ans=1]) bằng Chrome headless → pdf/<id>-de.pdf và pdf/<id>-da.pdf
// Chạy: node tools/make-pdf.js [id1 id2 ...]   (không đối số = mọi chặng)
const { spawnSync } = require("child_process"); const fs = require("fs"), path = require("path"), os = require("os");
const here = path.resolve(__dirname, ".."), out = path.join(here, "pdf"); fs.mkdirSync(out, { recursive: true });
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "cd3pdf-"));
["index.html", "data-cd3.js", "data-cd3-b34.js", "data-cd3-b5.js"].forEach(f => fs.copyFileSync(path.join(here, f), path.join(tmp, f)));
fs.copyFileSync(path.join(here, "..", "bit-game-kit.js"), path.join(tmp, "bit-game-kit.js"));
const rd = f => fs.readFileSync(path.join(here, f), "utf8");
eval(rd("data-cd3.js") + ";" + rd("data-cd3-b34.js") + ";" + rd("data-cd3-b5.js") + ";globalThis.CH=CHANGS;");
const ids = process.argv.slice(2).length ? process.argv.slice(2) : CH.map(c => c.id);
const chrome = ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"].find(fs.existsSync);
for (const id of ids) for (const [k, q] of [["de", ""], ["da", "&ans=1"]]) {
  const f = path.join(out, id + "-" + k + ".pdf");
  const r = spawnSync(chrome, ["--headless=new", "--disable-gpu", "--no-pdf-header-footer", "--allow-file-access-from-files", "--virtual-time-budget=6000", "--user-data-dir=" + path.join(tmp, "p" + id + k), "--print-to-pdf=" + f,
    "file:///" + path.join(tmp, "index.html").split(path.sep).join("/") + "?print=" + id + q], { encoding: "utf8", timeout: 90000 });
  console.log(id, k, fs.existsSync(f) ? Math.round(fs.statSync(f).size / 1024) + " KB" : "KHÔNG RA FILE " + (r.stderr || "").slice(-200));
}
