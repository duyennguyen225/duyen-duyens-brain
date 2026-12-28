// Dựng nội dung PDF (pdfmake) cho 3 đề và đáp án, từ cùng dữ liệu CHANGS với game.
// Trong game: bấm nút là tạo file ngay trên máy. Trong tools/pdf.js: tạo sẵn file để gửi, lưu Drive.
(function (root) {
  const L = "ABCDEFGH", num = n => String(n).replace(".", ","), title = ch => ch.name.split(": ")[1].toUpperCase();
  const fill = t => t.replace(/\{\}/g, () => "……………………");
  const numbered = t => { let i = 0; return t.replace(/\{\}/g, () => `(${++i}) …………………`); };
  const page = { pageSize: "A4", pageMargins: [48, 40, 42, 44], defaultStyle: { font: "Roboto", fontSize: 12, lineHeight: 1.22 },
    styles: { h1: { fontSize: 15, bold: true, alignment: "center" }, sub: { alignment: "center", margin: [0, 2, 0, 8] }, q: { bold: true, margin: [0, 9, 0, 3] }, part: { bold: true, fontSize: 12.5, margin: [0, 10, 0, 0] } },
    footer: (a, b) => ({ text: `Trang ${a}/${b}`, alignment: "center", fontSize: 9, margin: [0, 14, 0, 0] }) };
  const PART = { "Câu 1": "Phần 1. Khoanh vào chữ đặt trước câu trả lời đúng (2 điểm)", "Câu 5": "Phần 2. Đúng – Sai, nối cột (3 điểm)", "Câu 8": "Phần 3. Điền từ (2 điểm)", "Câu 10": "Phần 4. Tự luận (3 điểm)" };
  const box = () => ({ canvas: [{ type: "rect", x: 0, y: 0, w: 15, h: 15, lineWidth: 1 }], width: 24 });  // tạo mới mỗi lần: pdfmake sửa đối tượng, dùng chung là mất ô và sinh trang trắng
  const lines = n => Array.from({ length: n }, () => ({ canvas: [{ type: "line", x1: 0, y1: 0, x2: 505, y2: 0, lineWidth: .6, dash: { length: 1.5, space: 2.5 } }], margin: [0, 19, 0, 0] }));
  function groups(ch) { return ch.sections.map(([ten, a, b], i) => Object.assign({ ten, its: ch.items.slice(a, b) }, ch.pr[i])); }
  function examDoc(ch) {
    const c = [{ text: "ĐỀ THI THỬ CUỐI HỌC KÌ 1 – " + title(ch), style: "h1" }, { text: "Môn: Khoa học – Lớp 5   ·   Thời gian làm bài: " + ch.mins + " phút", style: "sub" },
      { text: "Họ và tên: ……………………………………………………………   Lớp: ……………   Điểm: ……………" }];
    groups(ch).forEach(g => {
      if (PART[g.ten]) c.push({ text: PART[g.ten], style: "part", headlineLevel: 1 });
      const pt = num(g.its.reduce((s, x) => s + x.max, 0)), out = [], it = g.its[0];
      out.push({ text: [`${g.ten}. `, { text: g.kind === "mc" || g.kind === "tl" ? it.q : g.cau, bold: g.kind === "tl" }, { text: ` (${pt} điểm)`, bold: false, italics: true }], style: "q" });
      if (g.kind === "mc") {
        const o = it.o.map((x, j) => ({ text: `${L[j]}. ${x}`, margin: [14, 1, 0, 1] })), one = it.svg || Math.max(...it.o.map(x => x.length)) > 38;
        const body = one ? { stack: o } : { columns: [{ stack: [o[0], o[2]] }, { stack: [o[1], o[3]] }] };
        out.push(it.svg ? { columns: [{ width: "*", stack: [body] }, { width: 150, svg: it.svg, fit: [140, 100] }] } : body);
      } else if (g.kind === "ds") g.its.forEach(x => out.push({ columns: [box(), { text: x.raw, width: "*" }], margin: [14, 2, 0, 3] }));
      else if (g.kind === "noi") out.push({ table: { widths: [200, 90, 150], body: [[{ text: "A", bold: true, alignment: "center" }, { text: "", border: [false, false, false, false] }, { text: "B", bold: true, alignment: "center" }]].concat(g.its.map((x, j) => [x.lab, { text: "", border: [false, false, false, false] }, it.o[j]])) }, layout: { paddingTop: () => 4, paddingBottom: () => 4 }, margin: [14, 2, 0, 0] });
      else if (g.kind === "dien") out.push({ table: { widths: ["*"], body: [[{ text: g.dien[1].join("   ;   "), italics: true, alignment: "center" }]] }, margin: [14, 1, 0, 5] }, { text: numbered(g.dien[0]), lineHeight: 1.55 });
      else out.push(...lines(5));
      c.push({ stack: out, unbreakable: true });
    });
    return Object.assign({ info: { title: "Khoa học 5 - " + title(ch) }, content: c }, page);
  }
  function keyDoc(chs) {
    const c = [];
    chs.forEach((ch, k) => {
      const body = [["Câu", "Đáp án", "Điểm", "SGK"].map(t => ({ text: t, bold: true, fillColor: "#e8e8e8" }))];
      groups(ch).forEach(g => g.its.forEach((it, j) => {
        const n = g.ten.slice(4) + (g.its.length > 1 ? "abcdef"[j] : ""); let a;
        if (g.kind === "tl") a = { stack: [{ ul: it.pts }].concat(it.why ? [{ text: it.why, italics: true, fontSize: 10, margin: [0, 2, 0, 0] }] : []) };
        else if (g.kind === "ds") a = { text: [{ text: it.c ? "S" : "Đ", bold: true }, " – " + it.raw, it.c && it.why ? { text: " (" + it.why + ")", italics: true } : ""] };
        else if (g.kind === "noi") a = { text: [it.lab + ": ", { text: it.o[it.c], bold: true }] };
        else if (g.kind === "dien") a = { text: [`(${j + 1}) `, { text: it.o[it.c], bold: true }] };
        else a = { text: [{ text: L[it.c] + ". ", bold: true }, it.o[it.c]] };
        body.push([n, a, num(it.max), "tr. " + it.kt[1] + "\n(bài " + it.kt[0][0] + ")"]);
      }));
      c.push({ text: "ĐÁP ÁN – " + title(ch), style: "h1", pageBreak: k ? "before" : undefined },
        { text: "Khoa học 5 · trang theo SGK Khoa học 5, NXB Giáo dục Việt Nam, bản 2026–2027. Tự luận: chia đều điểm cho các ý, đúng ý là được, không cần đúng từng chữ.", style: "sub", fontSize: 10 },
        { table: { headerRows: 1, dontBreakRows: true, widths: [30, "*", 34, 66], body }, fontSize: 10.5, layout: { paddingTop: () => 2.5, paddingBottom: () => 2.5, hLineWidth: () => .6, vLineWidth: () => .6 } });
    });
    return Object.assign({ info: { title: "Khoa học 5 - Đáp án 3 đề" }, content: c }, page);
  }
  const EX = () => CHANGS.filter(x => x.exam);
  root.PrintPdf = { list: () => EX().map((ch, i) => ({ id: i + 1, ten: "Đề " + (i + 1), file: `De-thi-thu-${i + 1}_Khoa-hoc-5_CK1.pdf`, doc: () => examDoc(ch) })).concat([{ id: 0, ten: "Đáp án 3 đề", file: "Dap-an-3-de_Khoa-hoc-5_CK1.pdf", doc: () => keyDoc(EX()) }]) };
})(window);
