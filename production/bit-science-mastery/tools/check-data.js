// Kiểm dữ liệu game Science "ôn chắc": cấu trúc + ĐỐI CHIẾU khoá chép riêng từ ảnh phiếu (KEYS bên dưới) + phân bố vị trí đáp án.
// Chạy: node tools/check-data.js w9|booklet|reviewer      (mặc định chạy cả 3)
// Khoá = chuỗi con (viết thường) phải xuất hiện trong: một mục accept (câu gõ) hoặc phương án đúng (câu chọn).
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, "..");
const nrm = s => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ").replace(/\s*[.!?]+$/, "").trim();
// "pid=khoá;pid=khoá" — khoá chép từ phiếu cô chấm (ảnh), KHÔNG chép từ data.js
const K = {
  w9: "R-Q1a-A=crust;R-Q1a-B=mantle;R-Q1a-C=outer core;R-Q1a-D=inner core;R-Q1b-1=layer b;R-Q1b-2=iron and nickel;R-Q2-1=lava;R-Q2-2=fire;R-Q2-3=intrusive;R-Q2-4=crystals;R-Q2-5=fossils;R-Q2-6=weathering;R-Q2-7=deposition;R-Q2-8=transportation;R-Q2-9=sedimentation;R-Q2-10=mould;R-Q2-11=cast;R-Q2-12=geologists;" +
    "R-Q3-a=limestone;R-Q3-b=sandstone;R-Q3-c=shale;R-Q3-d=granite;R-Q4-a=limestone, sandstone and shale;R-Q4-b=granite;" +
    "R-Q5-a=cooling;R-Q5-b=melting;R-Q5-c=weathering and erosion;R-Q5-d=sedimentation;R-Q5-e=metamorphism;R-Q5-f=metamorphism;R-Q5-g=melting;R-Q5-h=weathering and erosion;R-Q5-i=weathering and erosion;" +
    "R-Q5-n-mg=magma;R-Q5-n-ig=igneous rock;R-Q5-n-sd=sediments;R-Q5-n-sr=sedimentary rock;R-Q5-n-mt=metamorphic rock;" +
    "R-Q6-a=sandy soil, clay soil and loam;R-Q6-b1=sandy soil;R-Q6-b2=loam;R-Q6-c1=humus;R-Q6-c2=topsoil;R-Q6-c3=subsoil;R-Q6-c4=parent material;R-Q6-c5=bedrock;R-Q7-1=true;R-Q7-2=false;R-Q7-3=false;R-Q7-4=true;R-Q8-r1s=crop rotation",
  booklet: "B-Q1=heart, blood and blood vessels;B-Q2=oxygen and waste substances;B-Q3=circulation;B-Q4=vein, capillary and artery;B-Q5=age;B-Q6=more oxygen and food;B-Q8=larger the mass;B-Q9=jogging;" +
    "B-Q10-A=trachea;B-Q10-B=lungs;B-Q10-C=nose;B-Q10-E=bronchi;B-Q10-F=diaphragm;B-Q11-1=inhalation;B-Q11-2=exhalation;B-Q11-3=inhalation;B-Q11-4=exhalation;B-Q11-5=inhalation;B-Q11-6=exhalation;B-Q12=rib;B-Q13a=sitting has a higher;B-Q13b=repeat;B-Q14=carbon dioxide and oxygen;" +
    "B-Q15a=fertilisation;B-Q15b=menstruation;B-Q15c1=sperm;B-Q15c2=ovum;B-Q15d=puberty;B-Q16-f1=uterus;B-Q16-f2=oviduct;B-Q16-f3=ovary;B-Q16-f4=vagina;B-Q16-m1=testis;B-Q16-m2=sperm duct;B-Q16-m3=penis;" +
    "B-Q17=fungi, virus, bacteria and other parasites;B-Q18=spreads between people;B-Q19-A=chicken pox;B-Q19-B=dysentery;B-Q19-C=flu;B-Q19-D=malaria;B-Q19-E=cholera;B-Q19-F=pneumonia;B-Q20-1=tears;B-Q20-2=mucus;B-Q20-3=skin;B-Q20-4=stomach;" +
    "B-Q21-1=solid;B-Q21-2=liquid;B-Q21-3=gas;B-Q22-a=solid;B-Q22-b=liquid;B-Q22-c=gas;B-Q22-flow=flow;B-Q22-en=energy;B-Q22-vol=volume;B-Q23-1=solid → liquid;B-Q23-2=liquid → solid;B-Q23-3=liquid → gas;B-Q23-4=gas → liquid;" +
    "B-Q24-1=boiling;B-Q24-2=boiling;B-Q24-3=boiling;B-Q24-4=evaporation;B-Q25=liquid changes to a gas;B-Q26=solid changes to a liquid;B-Q27=b only;B-Q28=a, d and e only;" +
    "B-Q29-1=flow easily;B-Q29-2=do not flow;B-Q30-1=conductor;B-Q30-2=conductor;B-Q30-3=insulator;B-Q30-4=insulator;B-Q30-5=insulator;B-Q30-6=conductor;B-Q31=aluminium foil;B-Q32a=b, e;B-Q32b1=light;B-Q32b2=conductor;B-Q33a=conduction;B-Q33b=metal;" +
    "B-Q34-1=reversible;B-Q34-2=irreversible;B-Q34-4=irreversible;B-Q34-5=reversible;B-Q34-6=irreversible;B-Q34-7=reversible;B-Q34-8=irreversible;B-Q34-9=reversible;B-Q34-10=reversible;B-Q35=a, b and d;B-Q36=solubility;B-Q37=smaller;B-Q38=rate;" +
    "B-Q39-1=react with each other;B-Q39-2=new substances;B-Q39-3=arrow;B-Q40-1=cacl₂ + nahco₃;B-Q40-2=caco₃ + nacl + h₂o + co₂;B-Q41a=chemical reaction;B-Q41b=bubbles;B-Q42=change smell",
  reviewer: "V-Q1-A=ovary;V-Q1-B=uterus lining;V-Q1-C=vagina;V-Q1-D=penis;V-Q1-E=testis;V-Q1b=a and e;V-Q2=fertilisation;V-Qair=carbon dioxide goes from the blood;V-Q3a1=chest cavity;V-Q3a2=lung;V-Q3b=more oxygen and less carbon dioxide;V-Q3c=surface area;" +
    "V-Q5a=beats per minute;V-Q5b=increases up to 100;V-Q5c=more food and oxygen;V-Q10a=brain;V-Q10b=lungs and kidneys;V-Q10c=pump blood;V-Q11a=15 breaths per minute;V-Q11b=it fell;V-Qali=(3);V-Q13=c;V-Q14a=controls everything;V-Q15=(4);V-Q18a=lungs;V-Q18b=trachea;V-Q18c=help us breathe"
};
const GAMES = process.argv[2] ? [process.argv[2]] : ["w9", "booklet", "reviewer"];
let bad = 0; const fail = (...a) => { console.log("  LỖI", ...a); bad++; };
for (const gid of GAMES) {
  const f = path.join(root, "games", gid, "data.js"); if (!fs.existsSync(f)) { console.log("bỏ qua", gid); continue; }
  console.log("=== " + gid);
  eval(fs.readFileSync(path.join(root, "common-data.js"), "utf8") + fs.readFileSync(f, "utf8") + ";globalThis.CH=CHANGS;globalThis.G=GEMS;");
  const keyMap = {}; K[gid].split(";").forEach(p => { const i = p.indexOf("="); keyMap[p.slice(0, i)] = p.slice(i + 1).toLowerCase(); });
  const pidSeen = new Set(); let nItems = 0, nsvg = 0, nOwn = 0, nSug = 0, nPh = 0; const pos = [0, 0, 0, 0, 0, 0];
  CH.forEach(ch => {
    if (ch.id !== "boss" && ch.items.length > 20) fail("chặng", ch.id, "dài", ch.items.length, "> 20");
    if (!ch.recap || !ch.recap.length) fail("chặng", ch.id, "thiếu thẻ ôn nhanh (recap)");
    const ids = new Set();
    ch.items.forEach(it => {
      nItems++; if (ids.has(it.id)) fail("trùng id", it.id); ids.add(it.id);
      if (!it.why || it.why.length < 15) fail(it.id, "why quá ngắn/thiếu");
      if (!G[it.g]) fail(it.id, "g không có trong GEMS");
      if (it.svg) nsvg++;
      const src = it.src || "ph"; if (src === "own") nOwn++; else if (src === "sug") nSug++; else nPh++;
      if (ch.id !== "boss" && src !== "own" && !it.pid) fail(it.id, "câu phiếu/sug thiếu pid");
      if (it.k === "mc") {
        if (!(it.c >= 0 && it.c < it.o.length)) fail(it.id, "c ngoài khoảng"); if (new Set(it.o.map(nrm)).size !== it.o.length) fail(it.id, "phương án trùng nhau");
        if (!it.fo && !it.boss) pos[it.c]++;
      } else { if (!it.accept.length) fail(it.id, "accept rỗng"); if (it.accept.some(a => a !== String(a).trim())) fail(it.id, "accept có khoảng trắng đầu/cuối"); }
      if (ch.id === "boss") return;
      if (it.pid) {
        if (pidSeen.has(it.pid)) fail("trùng pid", it.pid); pidSeen.add(it.pid);
        const key = keyMap[it.pid];
        if (key === undefined) { if (src !== "sug") fail(it.id, it.pid, "không có trong khoá"); return; }
        if (it.k === "mc") { const right = nrm(it.o[it.c]); if (!right.includes(key)) fail(it.id, it.pid, "đáp án đúng '" + right + "' ≠ khoá '" + key + "'"); }
        else { const ok = it.accept.some(a => nrm(a).includes(key)) ; if (!ok) fail(it.id, it.pid, "accept không chứa khoá '" + key + "'"); }
      }
    });
  });
  Object.keys(keyMap).forEach(p => { if (!pidSeen.has(p)) fail("khoá", p, "không có câu tương ứng"); });
  // boss: mọi câu là bản sao của câu có thật
  const boss = CH.find(c => c.id === "boss"); if (boss) boss.items.forEach(it => { if (!it.boss) fail(it.id, "boss thiếu cờ"); });
  const tot = pos.reduce((a, b) => a + b, 0), mx = Math.max.apply(null, pos);
  console.log("  câu:", nItems, "(chặng thường " + (nItems - (boss ? boss.items.length : 0)) + " + Boss " + (boss ? boss.items.length : 0) + ") · ph/sug/own:", nPh, nSug, nOwn, "· có hình:", nsvg);
  console.log("  phân bố vị trí đáp án mc (A,B,C,D…):", pos.slice(0, 4).join("/"), "· lớn nhất", tot ? Math.round(mx / tot * 100) + "%" : "-");
  if (tot >= 10 && mx / tot > 0.4) fail("đáp án mc dồn một vị trí >40%");
  console.log("  khoá đối chiếu:", Object.keys(keyMap).length, "pid");
}
console.log(bad ? "\nCÓ " + bad + " LỖI" : "\nKHỚP 100% — không lỗi");
process.exit(bad ? 1 : 0);
