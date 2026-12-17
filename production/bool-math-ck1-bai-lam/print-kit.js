// print-kit.js — dựng HTML bản in (A4) của đề từ EXAMS (data-math-ck1-bl.js). Dùng trong tools/make-pdf.js (Chrome headless → PDF thật, nút «Tải PDF» trong game tải đúng các file này).
// docHtml(tiêu đề, [đề…]) gộp nhiều đề vào một file, mỗi đề một trang mới; keyHtml(đề…) là bản đáp án cho mẹ.
let EXNOPTS = false;
const PK = (() => {
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), T = s => esc(s).replace(/\n/g, "<br>"), fp = p => String(p).replace(".", ",");
  const dots = w => `<span class="dots" style="min-width:${w || 90}px"></span>`;
  const CSS = `@page{size:A4;margin:14mm}*{box-sizing:border-box}body{font-family:'Segoe UI',Arial,sans-serif;font-size:13.5px;line-height:1.55;color:#111;margin:0 auto;max-width:800px;padding:8px}
h1{font-size:18px;text-align:center;margin:4px 0}h2{font-size:15px;text-align:center;margin:2px 0 8px;font-weight:600}.top{display:flex;justify-content:space-between;font-size:12px;color:#555;border-bottom:1px solid #999;padding-bottom:3px;margin-bottom:8px}
.name{margin:6px 0 10px}.it{font-style:italic;font-weight:600;margin:6px 0}.q{margin:9px 0;page-break-inside:avoid}.q b.h{font-weight:700}
.opts{display:grid;grid-template-columns:1fr 1fr;gap:2px 16px;margin:3px 0 0 14px}.dots{display:inline-block;border-bottom:1.5px dotted #333;height:1em;vertical-align:baseline}
.line{border-bottom:1.5px dotted #333;height:26px;margin:2px 0}.calc{display:grid;grid-template-columns:repeat(3,1fr);gap:0 24px;margin-top:4px}.calc .e{font-weight:700;text-align:center;margin-bottom:2px}
.fig{text-align:center;margin:6px 0}.fig svg{max-width:340px;height:auto;max-height:230px}.part{margin:3px 0 3px 14px}.box{display:inline-block;width:22px;height:22px;border:1.5px solid #333;border-radius:3px;vertical-align:middle;margin-left:8px}
.ans td{border-bottom:1px solid #ccc;padding:3px 6px;vertical-align:top}.ans{border-collapse:collapse;width:100%;font-size:12.5px}.sheet{page-break-after:always}.sheet:last-of-type{page-break-after:auto}.note{font-size:11px;color:#777;margin-top:10px}.hint{background:#fff8d6;border:1px solid #e0c34a;padding:6px 10px;border-radius:8px;font-size:12px;margin-bottom:8px}@media print{.hint{display:none}}`;
  const head = sub => `<!doctype html><html lang="vi"><head><meta charset="utf-8"><title>${esc(sub)}</title><style>${CSS}</style></head><body><div class="hint">Mở file này bằng trình duyệt rồi bấm <b>Ctrl + P</b> (hoặc nút In) để in ra giấy A4. Dòng này sẽ không in.</div><div class="top"><span>Bài làm cuối học kì I · Môn Toán · Lớp 2</span><span>${esc(sub)}</span></div>`;
  function qHtml(q) {
    const h = `<b class="h">${EXNOPTS ? "Bài " + q.no + "." : "Câu " + q.no + " (" + fp(q.pts) + "đ)."}</b> `, svg = q.svg ? `<div class="fig">${q.svg}</div>` : "";
    if (q.k === "mc") return `<div class="q">${h}${T(q.stem)}${svg}<div class="opts">${q.o.map((o, i) => `<div>${"ABCD"[i]}. ${esc(o)}</div>`).join("")}</div></div>`;
    if (q.k === "calc") return `<div class="q">${h}${T(q.stem)}<div class="calc">${q.parts.map(p => `<div><div class="e">${esc(p.e.replace("-", "−"))}</div><div class="line"></div><div class="line"></div><div class="line"></div></div>`).join("")}</div></div>`;
    if (q.k === "work") return `<div class="q">${h}${T(q.stem)}<div style="text-align:center;font-weight:700;margin-top:4px">Bài giải</div><div class="line"></div><div class="line"></div><div class="line"></div></div>`;
    if (q.k === "ds") return `<div class="q">${h}${T(q.stem)}${svg}${q.parts.map(p => `<div class="part">- ${esc(p.lab)} <span class="box"></span></div>`).join("")}</div>`;
    return `<div class="q">${h}${T(q.stem)}${svg}${q.parts.map(p => `<div class="part">${p.lab.includes("___") ? esc(p.lab).replace("___", dots(70)) : esc(p.lab) + " " + dots(120)}</div>`).join("")}</div>`;
  }
  const sheet = ex => { EXNOPTS = !!ex.noPts; const lu = ex.noPts, lab = lu ? ex.title : ex.title.replace(/\(.*\)/, "").trim() + " — bản dựng lại từ bài Bool đã làm";
    const body = `<div class="sheet"><div class="name">Họ và tên: ${dots(300)} Lớp: 2${dots(40)}</div><h1>${lu ? "PHIẾU ÔN LEVEL UP — MÔN TOÁN" : "ĐỀ ÔN TẬP CUỐI HỌC KÌ I — MÔN TOÁN"}</h1><h2>${esc(lab)}</h2><div class="it">${lu ? "Làm cẩn thận từng câu; nhớ ghi đơn vị, buổi (sáng/chiều) và phép tính khi bài yêu cầu." : "Khoanh vào chữ cái đứng trước câu trả lời đúng hoặc làm theo yêu cầu."}</div>${ex.qs.map(qHtml).join("")}<div class="note">${lu ? "" : "Điểm: ........ /" + ex.sumPts + " · "}Thời gian gợi ý: ${lu ? "25" : "40"} phút. ${ex.printNote ? esc(ex.printNote) : ""}</div></div>`;
    EXNOPTS = false; return body; };
  function docHtml(sub, exams) { return head(sub) + exams.map(sheet).join("") + "</body></html>"; }
  function keyHtml(exams) {
    const body = exams.map(ex => `<h2 style="text-align:left;margin-top:14px">${esc(ex.title)}</h2><div class="note">${esc(ex.note)}</div><table class="ans">${ex.qs.map(q => {
      let a;
      if (q.k === "mc") a = "ABCD"[q.c] + ". " + q.o[q.c];
      else if (q.k === "calc") a = q.parts.map(p => p.e.replace("-", "−") + " = " + p.a).join(" ; ");
      else if (q.k === "work") a = q.a;
      else if (q.k === "ds") a = q.parts.map(p => p.ok ? "Đ" : "S").join(" ; ");
      else a = q.parts.map(p => (p.lab.replace(/___.*$/, "").replace(/^[a-d]\) /, "").slice(0, 26) || "") + " → " + p.a).join(" ; ");
      const why = q.k === "mc" || q.k === "work" ? q.why : (q.parts || []).map(p => p.why).filter(Boolean).slice(0, 4).join(" ");
      return `<tr><td style="width:46px"><b>${ex.noPts ? "Bài" : "Câu"} ${q.no}</b>${ex.noPts ? "" : "<br>" + fp(q.pts) + "đ"}</td><td style="width:190px"><b>${esc(a)}</b></td><td>${esc(why || "")}</td></tr>`;
    }).join("")}</table>`).join("");
    return head("Đáp án — dành cho mẹ") + `<h1>ĐÁP ÁN VÀ LỜI GIẢI — BÀI LÀM CUỐI KÌ I CỦA BOOL</h1><div class="note">Đáp án do vault tự tính và máy kiểm lại (không phải đáp án chính thức của trường). Hình vẽ lại: số liệu theo đáp án cô chấm.</div>${body}</body></html>`;
  }
  return { docHtml, keyHtml };
})();
