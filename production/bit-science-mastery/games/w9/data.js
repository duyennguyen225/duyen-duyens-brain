// DỮ LIỆU GAME "Mỏ Đá Thiên Thạch" — Science 5CI8 · Week 9 · Revision Unit 3: Rocks, the rock cycle and soil (Bit).
// NGUỒN: raw/bit/2026-11-25-science-w9-w11-booklet-reviewer-drive-snapshot.md (chép từ 6 ảnh phiếu Week 9, cô chấm; ngày làm 7/11/2026) + kiến thức chuẩn Cambridge Primary Science (đá & đất).
// src: ph = giống hệt phiếu (đáp án theo cô chấm) · sug = đề của phiếu nhưng cô chưa có đáp án (vault suy) · own = câu mới vault soạn.
// pid = mã câu trên phiếu (tools/check-data.js đối chiếu khoá).
const PH = loc => "Giống hệt phiếu Week 9 · " + loc;

// ---------- hình ----------
const SV = (inner, w, h) => '<svg viewBox="0 0 ' + (w || 460) + ' ' + (h || 300) + '" xmlns="http://www.w3.org/2000/svg" font-family="Arial,sans-serif" role="img">' + inner + "</svg>";
// 4 lớp Trái Đất, nhãn A–D (A vỏ, B manti, C nhân ngoài, D nhân trong); hl = chữ đang hỏi
function earthSvg(hl) {
  const L = [["A", 92, "#8d6e63", 22], ["B", 80, "#e07b39", 40], ["C", 52, "#f2c230", 62], ["D", 26, "#fff3b0", 82]];
  let s = '<circle cx="110" cy="110" r="92" fill="#8d6e63" stroke="#333"/><circle cx="110" cy="110" r="80" fill="#e07b39" stroke="#333"/><circle cx="110" cy="110" r="52" fill="#f2c230" stroke="#333"/><circle cx="110" cy="110" r="26" fill="#fff3b0" stroke="#333"/>';
  const ty = { A: 40, B: 85, C: 130, D: 175 }, px = { A: [110, 24], B: [110, 50], C: [110, 82], D: [110, 110] };
  L.forEach(l => { const c = l[0], on = c === hl; s += '<line x1="' + px[c][0] + '" y1="' + px[c][1] + '" x2="250" y2="' + ty[c] + '" stroke="#333" stroke-width="1.5"/><circle cx="265" cy="' + ty[c] + '" r="13" fill="' + (on ? "#ff9147" : "#fff") + '" stroke="#333" stroke-width="2"/><text x="265" y="' + (ty[c] + 5) + '" text-anchor="middle" font-size="15" font-weight="700" fill="#111">' + c + "</text>"; });
  return SV(s, 300, 220);
}
// vòng tuần hoàn đá: 5 nút + 9 mũi tên a–i. hlA = chữ mũi tên đang hỏi (cam); hlN = id nút đang hỏi (ẩn tên, hiện "?")
const CY_NODES = { mg: ["Magma", 15, 92, 110, 36], ig: ["Igneous rock", 175, 22, 110, 36], sd: ["Sediments", 350, 92, 100, 36], sr: ["Sedimentary rock", 290, 232, 140, 36], mt: ["Metamorphic rock", 25, 222, 140, 36] };
const CY_ARR = { a: [115, 95, 172, 55], b: [172, 66, 112, 114], c: [290, 52, 360, 94], d: [395, 130, 372, 230], e: [290, 252, 165, 246], f: [200, 60, 110, 222], g: [85, 220, 72, 130], h: [165, 226, 350, 126], i: [410, 230, 425, 130] };
function cycleSvg(hlA, hlN) {
  let s = '<defs><marker id="ah" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="#444"/></marker></defs>';
  Object.keys(CY_ARR).forEach(k => { const a = CY_ARR[k], on = k === hlA; s += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + a[2] + '" y2="' + a[3] + '" stroke="' + (on ? "#ff7a00" : "#444") + '" stroke-width="' + (on ? 4 : 2) + '" marker-end="url(#ah)"/>'; if (on) s += '<circle cx="' + (a[0] + a[2]) / 2 + '" cy="' + (a[1] + a[3]) / 2 + '" r="12" fill="#ff7a00"/><text x="' + (a[0] + a[2]) / 2 + '" y="' + ((a[1] + a[3]) / 2 + 5) + '" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">' + k.toUpperCase() + "</text>"; });
  Object.keys(CY_NODES).forEach(k => { const n = CY_NODES[k], on = k === hlN; s += '<rect x="' + n[1] + '" y="' + n[2] + '" width="' + n[3] + '" height="' + n[4] + '" rx="12" fill="' + (on ? "#ffe0b3" : "#eef3ff") + '" stroke="' + (on ? "#ff7a00" : "#556") + '" stroke-width="' + (on ? 3 : 1.5) + '"/><text x="' + (n[1] + n[3] / 2) + '" y="' + (n[2] + 23) + '" text-anchor="middle" font-size="14" font-weight="700" fill="#111">' + (on ? "?" : n[0]) + "</text>"; });
  return SV(s, 460, 290);
}
// 5 lớp đất A–E (A humus, B topsoil, C subsoil, D parent material, E bedrock)
function soilSvg(hl) {
  const B = [["A", "#3e2a1b", 8, 22], ["B", "#6b4a2e", 30, 42], ["C", "#a1795a", 72, 46], ["D", "#7d7d7d", 118, 46], ["E", "#b0b0b0", 164, 40]];
  let s = ""; B.forEach(b => { const on = b[0] === hl; s += '<rect x="10" y="' + b[2] + '" width="190" height="' + b[3] + '" fill="' + b[1] + '" stroke="#222"/><line x1="200" y1="' + (b[2] + b[3] / 2) + '" x2="226" y2="' + (b[2] + b[3] / 2) + '" stroke="#333"/><circle cx="240" cy="' + (b[2] + b[3] / 2) + '" r="13" fill="' + (on ? "#ff9147" : "#fff") + '" stroke="#333" stroke-width="2"/><text x="240" y="' + (b[2] + b[3] / 2 + 5) + '" text-anchor="middle" font-size="15" font-weight="700" fill="#111">' + b[0] + "</text>"; });
  return SV(s, 270, 210);
}
const CYA = { a: "cooling", b: "melting", c: "weathering and erosion", d: "sedimentation", e: "metamorphism", f: "metamorphism", g: "melting", h: "weathering and erosion", i: "weathering and erosion" };
const PROC = k => ({ cooling: ["cooling"], melting: ["melting"], sedimentation: ["sedimentation"], metamorphism: ["metamorphism"], "weathering and erosion": acc("weathering and erosion", "weathering & erosion", "erosion and weathering", "weathering, erosion") }[k]);

// =====================================================================
// CHẶNG 1 — Trái Đất + đá lửa (Q1–Q2, 18 câu)
// =====================================================================
const EL = ["crust", "mantle", "outer core", "inner core"];
const C1 = [
  ...["A", "B", "C", "D"].map((L, i) => fw("Q1a — Name layer " + L + " of the Earth.", acc(EL[i], "the " + EL[i], i === 0 ? "earth's crust" : EL[i]), ["Lớp A ngoài cùng = CRUST (vỏ Trái Đất).", "Lớp B = MANTLE (manti), lớp dày nhất, đá nóng.", "Lớp C = OUTER CORE (nhân ngoài, kim loại lỏng).", "Lớp D = INNER CORE (nhân trong, sắt + nickel, rắn)."][i] + " Bit làm đúng cả 4 ✓.", PH("Q1a"), { pid: "R-Q1a-" + L, svg: earthSvg(L), g: i < 2 ? "tinhtao" : "canthan" })),
  mc("Q1b — Which layer of the Earth is made of molten rock?", ["Layer A", "Layer B", "Layer C", "Layer D"], 1, "Đá nóng chảy (molten rock) nằm ở MANTLE = lớp B. Bit chọn đúng ✓.", PH("Q1b"), { pid: "R-Q1b-1", svg: earthSvg(""), fo: true }),
  mc("Q1b — What material is layer D (the inner core) made from?", ["Rock and soil", "Iron and nickel", "Sand and clay"], 1, "Nhân trong (D) làm bằng sắt và nickel (iron and nickel). Bit ✓.", PH("Q1b"), { pid: "R-Q1b-2", svg: earthSvg("D"), fo: true }),
  fw("Q2.1 — What do igneous rocks form from?", acc("lava", "magma", "lava or magma", "magma or lava", "lava and magma", "magma and lava"), "Đá lửa (igneous) hình thành từ magma/lava nguội đi và đông cứng. Bit viết 'lava' ✓.", PH("Q2.1"), { pid: "R-Q2-1" }),
  fw("Q2.2 — What does the word “igneous” mean?", "fire", "'Igneous' có gốc La-tinh nghĩa là LỬA (fire). Bit ✓.", PH("Q2.2"), { pid: "R-Q2-2", g: "tinhtao" }),
  fw("Q2.3 — What type of igneous rock forms INSIDE the Earth’s crust?", acc("intrusive", "intrusive rock"), "Nguội chậm BÊN TRONG vỏ Trái Đất = INTRUSIVE (tinh thể to, vd granite). Bit viết 'intrusive igneous rock' và bị cô trừ 0,5 — chỉ cần gõ đúng từ hỏi: intrusive. (Ngược lại: extrusive = phun trào ra mặt đất, nguội nhanh.)", PH("Q2.3 · cô trừ 0,5"), { pid: "R-Q2-3", hard: true }),
  fw("Q2.4 — What is the most important characteristic of igneous rock?", acc("crystals", "crystal"), "Đặc điểm quan trọng nhất của đá lửa: có các TINH THỂ (crystals) đan vào nhau. Bit ✓.", PH("Q2.4"), { pid: "R-Q2-4" }),
  fw("Q2.5 — What is the preserved remain of animals or plants in sedimentary rock?", acc("fossils", "fossil"), "Xác động/thực vật được giữ lại trong đá trầm tích = FOSSIL (hoá thạch). Bit ✓.", PH("Q2.5"), { pid: "R-Q2-5" }),
  fw("Q2.6 — What is breaking up rocks with heat, ice and rain called?", "weathering", "Phá vỡ đá bởi nóng, băng, mưa = WEATHERING (phong hoá). Bit ✓.", PH("Q2.6"), { pid: "R-Q2-6" }),
  fw("Q2.7 — What word describes how a river DROPS sediments in a lake or sea?", "deposition", "Sông THẢ (đổ) trầm tích xuống hồ/biển = DEPOSITION. Bit viết 'Erosion' ✗ (−1) — erosion là bào mòn/lấy đi, không phải thả xuống.", PH("Q2.7 · cô trừ 1"), { pid: "R-Q2-7", hard: true }),
  fw("Q2.8 — What word describes how a river CARRIES sediments?", acc("transportation", "transport"), "Sông MANG trầm tích đi = TRANSPORTATION. Bit viết 'Deposition' ✗ (−1) — đổi chỗ với câu 7. Mẹo: carry = transport; drop = deposit.", PH("Q2.8 · cô trừ 1"), { pid: "R-Q2-8", hard: true }),
  fw("Q2.9 — What is the process called when sediments build up in layers on the sea bed?", "sedimentation", "Trầm tích tích tụ thành lớp dưới đáy biển = SEDIMENTATION. Bit ✓.", PH("Q2.9"), { pid: "R-Q2-9" }),
  fw("Q2.10 — What type of fossil is an IMPRINT (dấu in) of the animal or plant?", "mould", "Dấu in của sinh vật = MOULD (khuôn). Bit ✓.", PH("Q2.10"), { pid: "R-Q2-10" }),
  fw("Q2.11 — If a mould fills with minerals, what type of fossil do we get?", "cast", "Khuôn được khoáng chất lấp đầy = CAST (bản đúc). Bit ✓.", PH("Q2.11"), { pid: "R-Q2-11" }),
  fw("Q2.12 — The scientists who study rocks.", "geologists", "Nhà địa chất = GEOLOGISTS. Bit ✓. Chính tả: g-e-o-l-o-g-i-s-t-s.", PH("Q2.12"), { pid: "R-Q2-12" })
];

// =====================================================================
// CHẶNG 2 — Đá biến chất + vòng tuần hoàn đá (Q3–Q5, 20 câu)
// =====================================================================
const PAR = [["limestone", "Marble"], ["sandstone", "Quartzite"], ["shale", "Slate"], ["granite", "Gneiss"]];
const NODEQ = { mg: "magma", ig: "igneous rock", sd: "sediments", sr: "sedimentary rock", mt: "metamorphic rock" };
const C2 = [
  ...PAR.map((p, i) => fw("Q3." + "abcd"[i] + " — Parent rock that changes into the metamorphic rock " + p[1].toUpperCase() + ":", p[0], p[0] + " → " + p[1].toLowerCase() + " (nhiệt + áp suất làm đá biến chất). Bit ✓.", PH("Q3"), { pid: "R-Q3-" + "abcd"[i] })),
  fw("Q4a — Which of the parent rocks (limestone, sandstone, shale, granite) are SEDIMENTARY? (gõ 3 tên)", lst("limestone", "sandstone", "shale"), "Limestone, sandstone, shale đều là đá trầm tích. Granite là đá lửa. Bit ✓.", PH("Q4a"), { pid: "R-Q4-a", g: "kiennhan" }),
  fw("Q4b — Which parent rock is IGNEOUS?", "granite", "Granite = đá lửa (nguội chậm từ magma). Bit ✓.", PH("Q4b"), { pid: "R-Q4-b" }),
  ...["a", "b", "c", "d", "e", "f", "g", "h", "i"].map(k => fw("Q5 · Rock cycle — What PROCESS happens at arrow " + k.toUpperCase() + "? (mũi tên cam)", PROC(CYA[k]), { a: "Magma nguội đi → igneous rock: COOLING.", b: "Igneous rock nóng chảy → magma: MELTING.", c: "Đá lửa bị phá vỡ + mang đi → sediments: WEATHERING AND EROSION.", d: "Trầm tích bị nén chặt thành đá: SEDIMENTATION.", e: "Đá trầm tích + nhiệt/áp suất → metamorphic: METAMORPHISM.", f: "Đá lửa + nhiệt/áp suất → metamorphic: METAMORPHISM (đá nào cũng biến chất được).", g: "Đá biến chất nóng chảy → magma: MELTING.", h: "Đá biến chất bị phong hoá/xói mòn → sediments: WEATHERING AND EROSION.", i: "Đá trầm tích cũng bị phong hoá/xói mòn → sediments: WEATHERING AND EROSION." }[k] + " Bit điền đúng cả sơ đồ ✓.", PH("Q5 [14 điểm]"), { pid: "R-Q5-" + k, svg: cycleSvg(k, ""), g: "tinhtao", hard: k === "f" || k === "g" })),
  ...Object.keys(NODEQ).map(n => fw("Q5 · Rock cycle — Name the object in the orange box.", n === "ig" ? acc("igneous rock", "igneous") : n === "sd" ? acc("sediments", "sediment") : n === "mt" ? acc("metamorphic rock", "metamorphic") : n === "sr" ? acc("sedimentary rock", "sedimentary") : "magma", { mg: "MAGMA: đá nóng chảy dưới lòng đất.", ig: "IGNEOUS ROCK (đá lửa).", sd: "SEDIMENTS: mảnh đá vụn do phong hoá, xói mòn mang đi.", sr: "SEDIMENTARY ROCK (đá trầm tích).", mt: "METAMORPHIC ROCK (đá biến chất)." }[n] + " Bit ✓.", PH("Q5 [14 điểm]"), { pid: "R-Q5-n-" + n, svg: cycleSvg("", n), g: "canthan" }))
];

// =====================================================================
// CHẶNG 3 — Đất (Q6–Q8, 15 câu)
// =====================================================================
const SL = ["humus", "topsoil", "subsoil", "parent material", "bedrock"];
const SLA = [["humus"], ["topsoil", "top soil"], ["subsoil", "sub soil"], ["parent material", "parent materials", "parent rock"], ["bedrock", "bed rock"]];
const C3 = [
  fw("Q6a — List THREE main types of soil. (gõ 3 loại)", [].concat(lst("sandy soil", "clay soil", "loam"), lst("sandy", "clay", "loam"), lst("sandy soil", "clay soil", "loam soil")), "3 loại đất chính: sandy soil (đất cát), clay soil (đất sét), loam (đất thịt). Bit ✓.", PH("Q6a"), { pid: "R-Q6-a", g: "kiennhan" }),
  fw("Q6b — A type of soil that feels ROUGH and has LARGE particles.", acc("sandy soil", "sandy", "sand"), "Thô ráp, hạt lớn = SANDY soil (đất cát), nước thoát nhanh. Bit ✓.", PH("Q6b"), { pid: "R-Q6-b1" }),
  fw("Q6b — A type of soil that has ORGANIC MATTER and is good for growing plants.", acc("loam", "loam soil"), "Có chất hữu cơ, tốt cho cây = LOAM (đất thịt): giữ nước vừa phải mà vẫn thoát nước. Bit ✓.", PH("Q6b"), { pid: "R-Q6-b2" }),
  ...SL.map((n, i) => fw("Q6c — Name layer " + "ABCDE"[i] + " of the soil.", SLA[i], ["A: HUMUS — lớp trên cùng, lá cây mục (chất hữu cơ).", "B: TOPSOIL — lớp đất mặt, nhiều dinh dưỡng + rễ cây.", "C: SUBSOIL — lớp đất dưới, ít chất hữu cơ, nhiều khoáng.", "D: PARENT MATERIAL — đá vụn từ đá gốc, nguồn tạo ra đất.", "E: BEDROCK — đá gốc rắn ở đáy."][i] + " Bit đúng cả 5 ✓. Thứ tự từ trên xuống: humus → topsoil → subsoil → parent material → bedrock.", PH("Q6c"), { pid: "R-Q6-c" + (i + 1), svg: soilSvg("ABCDE"[i]), g: i > 2 ? "canthan" : "tinhtao" })),
  mcf("Q7 — Compost is made from dead organic matter.", TF, 0, "ĐÚNG: compost (phân ủ) làm từ chất hữu cơ chết (lá, vỏ rau quả). Bit tick đúng ✓.", PH("Q7"), { pid: "R-Q7-1" }),
  mcf("Q7 — All soil has the same colour, texture and amount of air.", TF, 1, "SAI: mỗi loại đất khác nhau về màu, kết cấu (texture) và lượng không khí. Bit không tick (đúng) ✓.", PH("Q7"), { pid: "R-Q7-2" }),
  mcf("Q7 — Pesticides are always safe for the environment.", TF, 1, "SAI: thuốc trừ sâu có thể hại sinh vật có ích và gây ô nhiễm đất, nước. Bit ✓.", PH("Q7"), { pid: "R-Q7-3" }),
  mcf("Q7 — Soil texture describes the size of the rock particles.", TF, 0, "ĐÚNG: texture = độ lớn của hạt đá trong đất (cát thô, sét mịn). Bit ✓.", PH("Q7"), { pid: "R-Q7-4" }),
  fw("Q8 · Action: PLANTING THE SAME PLANT on the same soil over and over. What is the SOLUTION?", acc("crop rotation", "rotate crops", "rotating crops"), "Giải pháp: CROP ROTATION (luân canh) — đổi loại cây mỗi vụ để đất không bị cạn một loại dinh dưỡng. Bit điền đúng ✓.", PH("Q8"), { pid: "R-Q8-r1s", g: "tinhtao" }),
  fw("Q8 · Action: PLANTING THE SAME PLANT over and over. What CHANGE happens in the soil? (gợi ý: dinh dưỡng thì sao?)", acc("nutrients are used up", "the soil loses nutrients", "loses nutrients", "nutrients used up", "soil runs out of nutrients", "soil loses minerals", "less nutrients", "nutrients decrease", "nutrients are lost", "the nutrients run out"), "Trồng cùng một cây mãi → cây lấy hết một loại dinh dưỡng (nutrients) → đất NGHÈO dinh dưỡng. Bit để trống ô này (cô trừ điểm) — nhớ: cùng cây = cạn dinh dưỡng → luân canh. (Đáp án vault suy theo kiến thức chuẩn, cô chưa viết mẫu.)", PH("Q8 · Bit bỏ trống"), { pid: "R-Q8-r1c", src: "sug", g: "sangtao", hard: true }),
  fw("Q8 · Action: USING PESTICIDES. What CHANGE happens in the soil? (gõ 1 hậu quả)", acc("kills useful organisms", "kills helpful organisms", "kills useful insects", "kills beneficial organisms", "kills living things in the soil", "pollutes the soil", "harms useful organisms", "kills earthworms", "kills useful insects and worms", "pollutes soil and water", "kills good insects", "kills helpful insects"), "Thuốc trừ sâu diệt luôn sinh vật có ích (giun, côn trùng) và gây ô nhiễm đất/nước → giải pháp: biological pest control (dùng thiên địch). Bit để trống (cô trừ điểm). (Đáp án vault suy, cô chưa viết mẫu.)", PH("Q8 · Bit bỏ trống"), { pid: "R-Q8-r3c", src: "sug", g: "sangtao", hard: true }),
  fw("Q8 · Action: NOT digging and turning the soil → air and organic matter are not mixed in. What is the SOLUTION? (gõ 1 cách)", acc("dig and turn the soil", "dig the soil", "plough the soil", "plough or dig the soil", "turn the soil", "dig or plough the soil regularly", "plough or dig the soil regularly", "dig and turn the soil regularly", "dig the soil regularly", "plough the soil regularly", "turn the soil regularly", "dig or plough the soil"), "Giải pháp: ĐÀO/CÀY XỚI đất (dig/plough/turn) để trộn không khí và chất hữu cơ vào đất. Bit viết 'plough or dig the soil regularly' nhưng cô GẠCH ✗ (chưa rõ lý do — có thể cô muốn ý 'trộn không khí/chất hữu cơ'). Vault tạm nhận cả cách Bit viết; chờ Duyên hỏi cô.", PH("Q8 · cô gạch ✗"), { pid: "R-Q8-r4s", src: "sug", g: "sangtao", hard: true })
];

// =====================================================================
// CHẶNG 4 — Level Up: hiểu sâu + dễ nhầm (câu mới, kiến thức chuẩn)
// =====================================================================
const OWNX = { src: "own" }; const R = "Câu mới — ôn kiến thức Unit 3";
const C4 = [
  mc("Lava cools QUICKLY on the Earth’s surface. What do its crystals look like?", ["Very large", "Very small", "There are no crystals at all"], 1, "Nguội NHANH → tinh thể kịp mọc rất NHỎ (extrusive, vd basalt). Nguội chậm trong vỏ → tinh thể to (intrusive, vd granite).", R, OWNX),
  fw("Granite cools SLOWLY inside the Earth’s crust. Its crystals are ___ (large / small).", acc("large", "big", "large crystals", "big crystals"), "Nguội chậm → có thời gian → tinh thể TO. Granite thấy rõ các hạt to nhiều màu.", R, OWNX),
  mc("Which of these is a SEDIMENTARY rock?", ["Granite", "Marble", "Sandstone", "Slate"], 2, "Sandstone (sa thạch) = trầm tích. Granite = lửa; marble & slate = biến chất.", R, OWNX),
  mc("Which type of rock usually contains FOSSILS?", ["Igneous rock", "Sedimentary rock", "Metamorphic rock"], 1, "Đá trầm tích mới giữ được xác sinh vật khi bị chôn dưới các lớp bùn cát. Đá lửa (nóng chảy) và biến chất (nóng + ép) thường phá huỷ hoá thạch.", R, OWNX),
  mc("Heat and pressure change a rock WITHOUT melting it. This is called …", ["Weathering", "Metamorphism", "Sedimentation", "Cooling"], 1, "Nhiệt + áp suất làm đá biến đổi (không nóng chảy) = METAMORPHISM → đá biến chất.", R, OWNX),
  fw("Rock made when sediments are squashed together in layers is called ___ rock.", "sedimentary", "Trầm tích bị nén chặt + kết dính → SEDIMENTARY rock.", R, OWNX),
  mc("Which is NOT a step in making sedimentary rock?", ["Weathering", "Transportation", "Deposition", "Melting"], 3, "Melting (nóng chảy thành magma) thuộc nhánh đá lửa. Trầm tích: weathering → transportation → deposition → sedimentation.", R, OWNX),
  mcf("Put the steps in the right order:", ["weathering → transportation → deposition → sedimentation", "deposition → weathering → sedimentation → transportation", "sedimentation → transportation → weathering → deposition", "transportation → sedimentation → deposition → weathering"], 0, "Đá bị phá vỡ (weathering) → sông mang đi (transportation) → thả xuống (deposition) → chồng lớp, nén thành đá (sedimentation).", R, Object.assign({ hard: true }, OWNX)),
  mc("A CAST fossil forms when …", ["an animal leaves an imprint in mud", "a mould fills up with minerals", "an animal is frozen in ice"], 1, "MOULD = dấu in (lỗ rỗng). CAST = mould được khoáng chất lấp đầy rồi cứng lại (bản đúc).", R, OWNX),
  mc("Which soil is best for growing most plants?", ["Sandy soil", "Clay soil", "Loam"], 2, "LOAM có chất hữu cơ, giữ đủ nước nhưng vẫn thoát nước. Cát thoát quá nhanh; sét giữ nước quá lâu.", R, OWNX),
  fw("Dead leaves and plants rotting on top of the soil make a dark layer called ___.", "humus", "HUMUS = chất hữu cơ đã phân huỷ, làm đất màu mỡ.", R, OWNX),
  mc("Why do farmers use CROP ROTATION?", ["To use up all the nutrients in the soil", "So the soil does not lose the same nutrients every year", "To dry out the soil"], 1, "Mỗi loại cây cần dinh dưỡng khác nhau; đổi cây mỗi vụ giúp đất không bị cạn một loại.", R, OWNX),
  mc("‘Biological pest control’ means …", ["spraying more pesticides", "using natural predators to eat the pests", "burning the crops"], 1, "Dùng thiên địch (vd bọ rùa ăn rệp) thay thuốc hoá học → không hại đất.", R, OWNX),
  mc("Which soil has the LARGEST particles?", ["Clay soil", "Loam", "Sandy soil"], 2, "Cát có hạt to nhất; sét có hạt nhỏ nhất.", R, OWNX),
  mc("Tam tests how fast water drains through sandy soil and clay soil. What must she keep THE SAME to make it a fair test?", ["The type of soil", "The amount of soil and the amount of water", "The size of the particles"], 1, "Fair test: chỉ đổi MỘT biến (loại đất); giữ nguyên lượng đất và lượng nước (đo thời gian chảy hết).", R, OWNX),
  fw("The hard solid rock at the very bottom, under all the soil layers, is the ___.", acc("bedrock", "bed rock"), "BEDROCK = đá gốc rắn nằm dưới cùng.", R, OWNX),
  mc("Which statement about soil layers is correct?", ["Topsoil is above the subsoil", "Bedrock is above the topsoil", "Subsoil is above the humus"], 0, "Thứ tự trên → dưới: humus, topsoil, subsoil, parent material, bedrock.", R, OWNX)
];

const CHANGS = [
  { id: "w9a", name: "Chặng 1 · Trái Đất và đá lửa", short: "Đá lửa", date: "Phiếu Week 9 · Q1–Q2 · giống hệt (18 câu)", color: "#ff9147", icon: "planet", blurb: "4 lớp Trái Đất, đá lửa, trầm tích, hoá thạch. Hai từ hay nhầm: deposition ↔ transportation.",
    recap: ["Trái Đất có 4 lớp: CRUST (vỏ) → MANTLE (manti, đá nóng chảy) → OUTER CORE (nhân ngoài) → INNER CORE (nhân trong: sắt + nickel).", "IGNEOUS = từ ‘lửa’: đá tạo từ magma/lava nguội đi, đặc điểm là có TINH THỂ. Nguội chậm TRONG vỏ = intrusive; nguội nhanh trên mặt = extrusive.", "Sông MANG trầm tích = TRANSPORTATION; sông THẢ trầm tích = DEPOSITION (Bit đã đổi chỗ hai từ này!). Đáy biển chồng lớp = SEDIMENTATION.", "Hoá thạch: MOULD = dấu in; CAST = mould được khoáng chất lấp đầy. Người nghiên cứu đá = GEOLOGISTS."], parts: [part("Q1 Earth · Q2 từ khoá", C1)] },
  { id: "w9b", name: "Chặng 2 · Đá biến chất và vòng tuần hoàn đá", short: "Vòng đá", date: "Phiếu Week 9 · Q3–Q5 · giống hệt (20 câu)", color: "#a58bff", icon: "star", blurb: "Đá gốc → đá biến chất, rồi điền cả sơ đồ vòng tuần hoàn đá (9 mũi tên + 5 ô).",
    recap: ["ĐÁ BIẾN CHẤT = nhiệt + áp suất: limestone → marble · sandstone → quartzite · shale → slate · granite → gneiss. (Limestone, sandstone, shale = trầm tích; granite = lửa.)", "5 quá trình trong vòng đá: COOLING (magma→đá lửa) · MELTING (đá→magma) · WEATHERING AND EROSION (đá→sediments) · SEDIMENTATION (sediments→đá trầm tích) · METAMORPHISM (đá→đá biến chất).", "Đá lửa, trầm tích và biến chất đều có thể biến thành nhau — vòng đá không có điểm dừng.", "Mẹo sơ đồ: mũi tên đi RA từ ô magma = cooling; đi VÀO ô magma = melting; vào ô sediments = weathering and erosion."], parts: [part("Q3 · Q4 đá gốc", C2.slice(0, 6)), part("Q5 sơ đồ vòng tuần hoàn đá", C2.slice(6))] },
  { id: "w9c", name: "Chặng 3 · Đất và cách giữ đất khoẻ", short: "Đất", date: "Phiếu Week 9 · Q6–Q8 · giống hệt (15 câu; 3 ô Q8 Bit bỏ trống)", color: "#41d99b", icon: "bolt", blurb: "3 loại đất, 5 lớp đất, compost, thuốc trừ sâu, luân canh. Q8 là chỗ mất nhiều điểm nhất (−4).",
    recap: ["3 loại đất: SANDY (hạt to, thô, thoát nước nhanh) · CLAY (hạt rất nhỏ, dính, giữ nước) · LOAM (có chất hữu cơ, tốt nhất cho cây).", "5 lớp đất từ trên xuống: HUMUS → TOPSOIL → SUBSOIL → PARENT MATERIAL → BEDROCK.", "Việc làm hại đất → cách khắc phục: trồng cùng cây mãi (cạn dinh dưỡng) → CROP ROTATION · dùng thuốc trừ sâu (giết sinh vật có ích) → BIOLOGICAL PEST CONTROL · không xới đất (thiếu không khí/chất hữu cơ) → ĐÀO/CÀY đất đều.", "Soil TEXTURE = độ lớn của hạt đá. Compost = từ chất hữu cơ chết."], parts: [part("Q6 loại đất, lớp đất", C3.slice(0, 8)), part("Q7 · Q8", C3.slice(8))] },
  { id: "w9d", name: "Chặng 4 · Level Up — hiểu sâu", short: "Level Up", date: "Nâng cấp · 18 câu mới (kiến thức chuẩn) nhắm đúng chỗ hay nhầm", color: "#3fa7f5", icon: "telescope", blurb: "Tinh thể to/nhỏ, thứ tự hình thành đá trầm tích, fair test đất, vì sao luân canh… giải thích ‘vì sao’, không chỉ gọi tên.",
    recap: ["Nguội NHANH → tinh thể NHỎ (basalt) · nguội CHẬM → tinh thể TO (granite).", "Thứ tự đá trầm tích: weathering → transportation → deposition → sedimentation.", "Fair test: đổi MỘT biến, giữ các biến khác (lượng đất, lượng nước) như nhau."], parts: [part("Câu mới", C4)] }
];
finalize(CHANGS, { n: 20, name: "Boss — Mỏ Đá Thiên Thạch", mins: 0 });
