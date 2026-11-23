// DỮ LIỆU GAME "Thị Trấn Hàng Xóm — English Tuần 11" (Bool, lớp 2CI3, Cambridge Global English Stage 2). Tách khỏi khung trang (index.html).
// NGUỒN (ghi trên từng câu bằng `ref`):
//   Phiếu Week 11 (14/11/2026): "REVISION FOR FIRST TERM TEST (1) – VOCABULARY" — 4 ảnh IMG_1669–1672, cô ghi "−3", "Well done!". Cô chấm ✗: II.T/F câu 2 (Huge) và III câu 1 (teeth → hand).
//   Phiếu Week 11 (20/11/2026): "REVISION UNIT 1 & 2" — 4 ảnh IMG_1673–1676, cô "Good job!", ô điểm /25 để trống. Cô sửa đỏ: thirteen, teaches (bỏ 'to'), sings, people.
//   Thông báo ôn thi HK1 (13/11) mục Unit 1-3: danh sách từ vựng + cấu trúc.
//   Snapshot: raw/bool/2026-11-23-english-w10-w11-drive-snapshot.md
// Chặng 1-2 = phiếu 20/11 · 3-6 = phiếu 14/11 · 7 = chính tả từ vựng HK1 · 8 = Tổng hợp. Mỗi chặng 15-20 câu. Thuộc tính kiểm máy: numw · s3 · voc.

const GEMS = {
  canthan:   { name: "Hồng Ngọc Cẩn Thận",   color: "#ff3fa4", why: "gõ đúng từng chữ cái" },
  kiennhan:  { name: "Tím Lilac Kiên Nhẫn",   color: "#b98cff", why: "nhớ đúng dạng từ, ngữ pháp" },
  tinhmat:   { name: "Vàng Tinh Mắt",         color: "#ffd166", why: "đọc kỹ, nhìn kỹ chi tiết" },
  tinhtao:   { name: "Lam Ngọc Tỉnh Táo",     color: "#6ec6ff", why: "đọc kỹ đề, chọn đúng" },
  thongminh: { name: "Ngọc Bích Thông Minh",  color: "#5eead4", why: "suy luận, nâng cao" }
};

// ---------- hàm dựng câu ----------
const mc   = (q, o, c, why, ref, x) => Object.assign({ k: "mc", g: "tinhtao", max: 1, q, o, c, why, ref }, x || {});
const fill = (q, accept, why, ref, x) => Object.assign({ k: "fill", g: "kiennhan", max: 1, q, accept: [].concat(accept), why, ref }, x || {});
const sp   = (q, w, why, ref, x) => fill(q, w, why, ref, Object.assign({ g: "canthan", sp: true }, x || {}));
// N(s): câu có n't → thêm dạng không dấu nháy và dạng đầy đủ (cmp của khung chỉ bỏ dấu câu/HOA/khoảng trắng)
const N = s => { const a = [s]; if (/n't/.test(s)) { a.push(s.replace(/n't/g, "nt")); a.push(s.replace(/\bwon't\b/g, "will not").replace(/(did|was|were|does|do)n't/g, "$1 not")); } return [...new Set(a)]; };
const whyEd = (v, a) => a === v + "d" ? `${v} đã có e → chỉ thêm -d: ${a}.` : a === v.slice(0, -1) + "ied" ? `${v}: phụ âm + y → đổi y thành i rồi thêm -ed: ${a}.` : a.length === v.length + 3 ? `${v}: 1 nguyên âm + 1 phụ âm → gấp đôi phụ âm cuối rồi thêm -ed: ${a}.` : `${v} + ed = ${a} (KHÔNG gấp đôi, KHÔNG bỏ gì — chỉ thêm -ed).`;
const whyS3 = (v, a) => a === v.slice(0, -1) + "ies" ? `${v}: phụ âm + y → đổi y thành i + es: ${a}.` : a === v + "es" ? `${v} tận cùng s/x/z/ch/sh → thêm -es: ${a}.` : `${v} + s = ${a}.`;
const spEd = (pairs, ref, x) => pairs.map(p => sp(`Viết dạng quá khứ (past simple) của: ${p[0]}`, p[1], p[2] || whyEd(p[0], p[1]), ref, Object.assign({ ed: p[0] }, x || {})));
const spS3 = (pairs, ref) => pairs.map(p => sp(`Viết dạng he/she (hiện tại đơn) của: ${p[0]}`, p[1], whyS3(p[0], p[1]), ref, { s3: p[0] }));
const V = s => { const t = s.replace(/\bI am\b/g, "I'm").replace(/\b(He|She|It|That|There) is\b/g, "$1's").replace(/\b(they|we|you|They|We|You) are\b/g, m => m.replace(" are", "'re")).replace(/\bdid not\b/g, "didn't").replace(/\bwas not\b/g, "wasn't").replace(/\bwere not\b/g, "weren't");
  const out = [s]; if (t !== s) out.push(t); [s, t].forEach(z => { if (/n't/.test(z)) out.push(z.replace(/n't/g, "nt")); }); return [...new Set(out)]; };
function chang(o) {
  const items = [], sections = [];
  o.secs.forEach(([name, list, real]) => { const a = items.length; list.forEach(it => { it.real = !!real; items.push(it); }); sections.push([name, a, items.length]); });
  items.forEach((it, i) => { it.n = i + 1; it.id = o.id + "-" + (i + 1); });
  return Object.assign({}, o, { items, sections });
}


const WA = "Phiếu Week 11 (14/11) · Revision for First Term Test (1) – Vocabulary", WB = "Phiếu Week 11 (20/11) · Revision Unit 1 & 2";
const TR = s => { const a = [s]; const t = s.replace(/\bthere's\b/gi, m => m[0] + "here is").replace(/\bthere're\b/gi, m => m[0] + "here are"); if (t !== s) a.push(t); return [...new Set(a)]; };
const RO = (q, a, why, ref, x) => fill("Sắp xếp thành câu: " + q, a, why, ref || "Đề mới", Object.assign({ g: "tinhmat" }, x || {}));
const NUMW = "Số 13–19 kết thúc bằng -teen: thirteen (three → thir-), fourteen, fifteen (five → fif-), sixteen, seventeen, eighteen (eight → eigh-), nineteen. ";
const VW = (vi, w, ref, extra) => sp("Từ tiếng Anh nghĩa là: " + vi, Array.isArray(w) ? w : [w], `${Array.isArray(w) ? w[0] : w} = ${vi}.`, ref, Object.assign({}, extra || {}));
const SUB = "Chủ ngữ số ít (he / she / the teacher…) → động từ thêm -s: teaches, sings, helps. ";

// =====================================================================
// CHẶNG 1 — SỐ & ĐẾM (phiếu 20/11 · I + II)
// =====================================================================
const N1 = (n, q, w, why) => sp(q, [w], why || (NUMW + `${w}.`), WB + " · I", { numw: n, g: "canthan" });
const A1 = [
  N1(11, "Viết bằng chữ: 11", "eleven", "11 = eleven. Cô chấm ✓."), N1(13, "Viết bằng chữ: 2 + 11 = ?", "thirteen", NUMW + "Cô đã sửa chữ này: Bool viết 'third teen' (tách làm 2 chữ) → đúng là thirteen, viết LIỀN."),
  N1(10, "Viết bằng chữ: 10", "ten", "10 = ten. Cô chấm ✓."), N1(9, "Viết bằng chữ: 7 + 2 = ?", "nine", "7 + 2 = 9 = nine. Cô chấm ✓."),
  N1(8, "Viết bằng chữ: 8", "eight", "8 = eight (e-i-g-h-t). Cô chấm ✓."), N1(5, "Viết bằng chữ: 4 + 1 = ?", "five", "4 + 1 = 5 = five. Cô chấm ✓.")
];
const HM = (n, noun, pl, thing, ans, verbForm, why) => [
  fill(`${thing}   How many ___ are there?   (gõ 1 từ số nhiều)`, [pl], `Câu hỏi How many + danh từ SỐ NHIỀU: ${pl}. Cô chấm ✓.`, WB + " · II." + n, { g: "canthan", sp: true }),
  fill(`${thing}   There ___ .   (gõ: ${verbForm} + số + đồ vật)`, [ans, "there " + ans], why, WB + " · II." + n, { g: "kiennhan" })
];
const A1b = [
  ...HM(1, "pencil", "pencils", "Hình: 1 cái bút chì ✏️", "is one pencil", "is", "Có MỘT cái → There is one pencil (số ít, không s). Cô chấm ✓."),
  ...HM(2, "book", "books", "Hình: 3 quyển sách 📚", "are three books", "are", "Có NHIỀU → There are three books (số nhiều, có s). Cô chấm ✓."),
  ...HM(3, "eraser", "erasers", "Hình: 1 cục tẩy", "is one eraser", "is", "Có MỘT cục → There is one eraser. Cô chấm ✓."),
  ...HM(4, "pen", "pens", "Hình: 5 cái bút mực", "are five pens", "are", "Có NĂM → There are five pens. Cô chấm ✓."),
  ...HM(5, "pencil case", "pencil cases", "Hình: 2 cái hộp bút", "are two pencil cases", "are", "Có HAI → There are two pencil cases. Cô chấm ✓.")
];
const B1 = [
  N1(13, "Viết bằng chữ: 6 + 7 = ?", "thirteen", NUMW + "6 + 7 = 13 = thirteen."),
  N1(15, "Viết bằng chữ: 10 + 5 = ?", "fifteen", NUMW + "15 = fifteen (KHÔNG viết fiveteen)."),
  N1(14, "Viết bằng chữ: 7 + 7 = ?", "fourteen", NUMW + "14 = fourteen (có u: f-o-u-r-teen)."),
  N1(18, "Viết bằng chữ: 10 + 8 = ?", "eighteen", NUMW + "18 = eighteen (e-i-g-h-t-e-e-n).")
];
const CH1 = chang({ id: "c1", name: "Số Và Đếm", short: "Số & đếm", date: "Tuần 11 · phiếu 20/11 phần I + II", color: "#ffd166", icon: "gem",
  blurb: "Gõ lại phần I (viết số bằng chữ: eleven, thirteen…) và phần II (How many … are there? There is one / There are five …) của phiếu Revision Unit 1 & 2. Cô sửa thirteen (Bool viết 'third teen').",
  secs: [["Giống phiếu 20/11 · I (số bằng chữ)", A1, true], ["Giống phiếu 20/11 · II (How many)", A1b, true], ["Đề mới: số 13–18", B1, false]] });

// =====================================================================
// CHẶNG 2 — NGHỀ NGHIỆP (phiếu 20/11 · III + Look and answer)
// =====================================================================
const JB = (vi, w, extra) => sp("Hình / nghĩa: " + vi + "   Viết tên nghề bằng tiếng Anh", [w], `${w}: viết đủ chữ, nhớ chữ r ở cuối và chữ c: ${w}.` + (extra || ""), WB + " · III", { g: "canthan" });
const A2 = [
  JB("bác sĩ", "doctor", " Trên phiếu Bool viết 'Doctar' (a thay vì o) — cô chưa gạch nhưng sai chính tả."),
  JB("học sinh", "student"), JB("ca sĩ", "singer"), JB("phi công", "pilot"), JB("nông dân", "farmer"),
  JB("cảnh sát", "police officer", " Trên phiếu Bool viết 'Pollice officer' (thừa chữ l) — chữ đúng police (p-o-l-i-c-e).")
];
const LA = (n, q, a, why, x) => fill(q, a, why, WB + " · Look & answer." + n, Object.assign({ g: "kiennhan" }, x || {}));
const A2b = [
  LA(1, "What does a teacher do?   (Hình: cô giáo + bảng 'We have Class!')   Gõ cả câu: The teacher …", ["The teacher teaches students", "A teacher teaches students", "Teachers teach students"], SUB + "'teaches students' — KHÔNG có 'to' (teach là động từ có tân ngữ trực tiếp). Cô đã gạch 'to' của Bool ở phiếu."),
  LA(2, "What is his job?   (Hình: nha sĩ khám răng cho bệnh nhân)   Gõ cả câu: He is …", V("He is a dentist"), "He is a + nghề: He is a dentist. Cô chấm ✓."),
  LA(3, "What does a singer do?   (Hình: ca sĩ cầm micro)   Gõ cả câu: The singer …", ["The singer sings songs", "A singer sings songs", "Singers sing songs"], SUB + "The singer sings songs. Cô đã thêm chữ s vào 'sing' của Bool (the singer = 1 người → sings)."),
  LA(4, "What is his job?   (Hình: cảnh sát với kính lúp trong hiện trường)   Gõ cả câu: He is …", V("He is a police officer"), "He is a police officer. Cô chấm ✓."),
  LA(5, "What does a doctor do?   (Hình: bác sĩ băng bó cho bệnh nhân)   Gõ cả câu: The doctor …", ["The doctor helps sick people", "A doctor helps sick people", "Doctors help sick people"], SUB + "The doctor helps sick people (thứ tự: helps + sick + people). Cô đã sửa của Bool: 'Docto' thiếu r, 'pepeo' → people, và thêm s vào help.", { g: "tinhmat" })
];
const S3Q = (sub, v, rest, a, why) => fill(`${sub} ___ (${v}) ${rest}`, [a], SUB + why, "Đề mới · What does a … do?", { s3: v, g: "kiennhan" });
const B2 = [
  S3Q("A pilot", "fly", "a plane.", "flies", "fly: phụ âm + y → đổi y thành i + es: flies."),
  S3Q("A bus driver", "drive", "a bus.", "drives", "drive + s = drives."),
  S3Q("A baker", "bake", "bread.", "bakes", "bake + s = bakes."),
  S3Q("A painter", "paint", "pictures.", "paints", "paint + s = paints."),
  S3Q("A window cleaner", "wash", "windows.", "washes", "wash tận cùng sh → thêm -es: washes."),
  S3Q("A farmer", "grow", "vegetables.", "grows", "grow + s = grows."),
  fill("A nurse helps sick ___ .   (1 từ: người, số nhiều)", ["people"], "people (p-e-o-p-l-e) — Bool từng viết 'pepeo'; cô đã sửa thành people.", "Đề mới · What does a … do?", { g: "canthan", sp: true }),
  mc("What does a teacher do?", ["She teaches students.", "She teaches to students.", "She teach students."], 0, SUB + "'She teaches students' — KHÔNG có 'to' và phải có -es ở teaches.", "Đề mới · What does a … do?", { g: "thongminh" })
];
const CH2 = chang({ id: "c2", name: "Phố Nghề Nghiệp", short: "Nghề nghiệp", date: "Tuần 11 · phiếu 20/11 phần III + Look & answer", color: "#ff3fa4", icon: "star",
  blurb: "Viết tên nghề cho đúng chính tả (doctor, police officer…) và trả lời What does a … do? He/She + động từ-s. Cô đã sửa: teaches (không có 'to'), sings, helps sick people, Docto → doctor.",
  secs: [["Giống phiếu 20/11 · III (tên nghề)", A2, true], ["Giống phiếu 20/11 · Look & answer", A2b, true], ["Đề mới: động từ -s theo nghề", B2, false]] });

// =====================================================================
// CHẶNG 3 — ĐỒ LỚP HỌC & QUÁI VẬT (phiếu 14/11 · I + II)
// =====================================================================
const CL = (vi, w) => VW(vi, w, WA + " · I", { g: "canthan" });
const A3 = [CL("cái cặp / túi", "bag"), CL("cái ghế", "chair"), CL("thùng rác", "bin"), CL("cửa ra vào", "door"), CL("bức tranh", "picture"),
  CL("cửa sổ", "window"), CL("quyển sách", "book"), CL("bàn học", "desk"), CL("tủ (đựng đồ)", "cupboard"), CL("cái bảng", "board")];
const MON = "Tob: It has two eyes and two big arms.\nHuge: My monster has six eyes and one mouth. It doesn't have legs. (Màu: Huge màu cam trên hình gốc có màu.)\nGob: It looks funny with one big eye and a red mouth. It has six arms.\nZoe: It has a big mouth and three eyes. Its two legs are very big and strong.";
const TF = (n, s, c, why, x) => mc(s, ["True", "False"], c, why, WA + " · II.T/F " + n, Object.assign({ g: "tinhmat", ctx: MON }, x || {}));
const A3b = [
  TF(1, "Gob has got two big eyes.", 1, "Gob có MỘT mắt to (one big eye) → False. Cô chấm ✓. Đọc kỹ số lượng."),
  TF(2, "Huge is orange with no legs.", 0, "Huge không có chân (doesn't have legs) và màu cam trên hình gốc → True. Cô chấm ✗ ở chữ F của Bool → đáp án True. (Bản chụp đen trắng nên vault không tự kiểm được màu cam — theo cô chấm.) Đọc kỹ."),
  TF(3, "Tob has got two big and strong legs.", 1, "Tob có 2 mắt và 2 cánh tay to; 'two legs very big and strong' là của Zoe → False. Cô chấm ✓. Đọc kỹ tên quái vật."),
  TF(4, "Zoe has got three eyes.", 0, "Zoe: a big mouth and three eyes → True. Cô chấm ✓."),
  TF(5, "Gob has got six arms and one eye.", 0, "Gob: one big eye … It has six arms → True. Cô chấm ✓."),
  TF(6, "Zoe has got a small mouth.", 1, "Zoe có a BIG mouth → False. Cô chấm ✓. Đọc kỹ big / small.")
];
const MQ = (q, o, c, why) => mc(q, o, c, why, "Đề mới · tìm quái vật", { g: "tinhmat" });
const B3 = [
  MQ("Which monster? 'It has one big eye, a red mouth and six arms.'", ["Tob", "Huge", "Gob", "Zoe"], 2, "One big eye + red mouth + six arms = Gob."),
  MQ("Which monster? 'It has three eyes, a big mouth and two strong legs.'", ["Zoe", "Tob", "Huge", "Gob"], 0, "Three eyes + big mouth + strong legs = Zoe."),
  MQ("Which monster? 'It has two eyes and two big arms.'", ["Huge", "Gob", "Zoe", "Tob"], 3, "Two eyes + two big arms = Tob.")
];
const CH3 = chang({ id: "c3", name: "Lớp Học Quái Vật", short: "Lớp học", date: "Tuần 11 · phiếu 14/11 phần I + II (cô: −3, Well done!)", color: "#6ec6ff", icon: "crown",
  blurb: "10 đồ vật trong lớp ở phần I (bag, chair, bin, door, picture, window, book, desk, cupboard, board), rồi đọc mô tả 4 quái vật và chọn True/False. Cô chấm ✗ câu 'Huge is orange with no legs'.",
  secs: [["Giống phiếu 14/11 · I (đồ vật)", A3, true], ["Giống phiếu 14/11 · II True/False", A3b, true], ["Đề mới: tìm quái vật", B3, false]] });

// =====================================================================
// CHẶNG 4 — TÌM TỪ LẠC (phiếu 14/11 · III Circle the odd one out)
// =====================================================================
const ODD = "Tìm từ lạc: xem các từ còn lại giống nhau ở điểm nào (cùng nhóm, cùng số ít/số nhiều, cùng loại từ). ";
const OD = (n, o, c, why) => mc("Circle the odd one out:  " + o.join("  ·  "), o, c, ODD + why, WA + " · III." + n, { g: "thongminh" });
const A4 = [
  OD(1, ["fingers", "legs", "teeth", "hand"], 3, "fingers, legs, teeth đều là SỐ NHIỀU; hand là số ít → hand. Cô chấm ✗ chữ 'teeth' của Bool, khoanh đỏ 'hand' (teeth là số nhiều bất quy tắc của tooth)."),
  OD(2, ["pencil", "pen", "eraser", "hop"], 3, "pencil, pen, eraser là đồ dùng học tập; hop là động từ → hop. Cô chấm ✓."),
  OD(3, ["sing", "dance", "song", "draw"], 2, "sing, dance, draw là động từ (hoạt động); song là danh từ (bài hát) → song. Cô chấm ✓."),
  OD(4, ["apple", "banana", "mango", "cat"], 3, "apple, banana, mango là trái cây; cat là con mèo → cat. Cô chấm ✓."),
  OD(5, ["Tuesday", "November", "Thursday", "Monday"], 1, "Tuesday, Thursday, Monday là thứ trong tuần; November là tháng → November. Cô chấm ✓."),
  OD(6, ["twelve", "first", "second", "fourth"], 0, "first, second, fourth là số THỨ TỰ (ordinal); twelve là số đếm → twelve. Cô chấm ✓."),
  OD(7, ["foot", "knee", "mouth", "listen"], 3, "foot, knee, mouth là bộ phận cơ thể; listen là động từ → listen. Cô chấm ✓.")
];
const OQ = (o, c, why) => mc("Circle the odd one out:  " + o.join("  ·  "), o, c, ODD + why, "Đề mới · tìm từ lạc", { g: "thongminh" });
const B4 = [
  OQ(["arm", "feet", "teeth", "legs"], 0, "feet, teeth, legs đều SỐ NHIỀU; arm là số ít → arm. (Giống lỗi 'teeth' của Bool: số nhiều vs số ít.)"),
  OQ(["Monday", "April", "Friday", "Sunday"], 1, "Monday, Friday, Sunday là thứ; April là tháng → April."),
  OQ(["first", "third", "seven", "tenth"], 2, "first, third, tenth là số thứ tự; seven là số đếm → seven."),
  OQ(["jump", "singer", "dancer", "doctor"], 0, "singer, dancer, doctor là nghề nghiệp; jump là động từ → jump."),
  OQ(["chair", "run", "table", "bin"], 1, "chair, table, bin là đồ vật trong lớp; run là động từ → run."),
  OQ(["dog", "cat", "cow", "pencil"], 3, "dog, cat, cow là con vật; pencil là đồ dùng → pencil."),
  OQ(["window", "wave", "nod", "hop"], 0, "wave, nod, hop là động từ hành động; window là danh từ → window."),
  OQ(["pilot", "desk", "farmer", "taxi driver"], 1, "pilot, farmer, taxi driver là nghề; desk là đồ vật → desk."),
  OQ(["June", "May", "Tuesday", "March"], 2, "June, May, March là tháng; Tuesday là thứ → Tuesday."),
  OQ(["bag", "hand", "head", "nose"], 0, "hand, head, nose là bộ phận cơ thể; bag là đồ vật → bag."),
  OQ(["five", "eight", "twelfth", "ten"], 2, "five, eight, ten là số đếm; twelfth là số thứ tự → twelfth.")
];
const CH4 = chang({ id: "c4", name: "Thám Tử Từ Lạc", short: "Từ lạc", date: "Tuần 11 · phiếu 14/11 phần III (cô chấm ✗ câu 1: hand)", color: "#5eead4", icon: "star",
  blurb: "Tìm từ khác nhóm: nhóm số nhiều (fingers, legs, teeth ↔ hand), động từ ↔ danh từ, thứ ↔ tháng, số đếm ↔ số thứ tự. Câu 1 của phiếu Bool khoanh teeth, cô sửa thành hand.",
  secs: [["Giống phiếu 14/11 · III", A4, true], ["Đề mới: tìm từ lạc", B4, false]] });

// =====================================================================
// CHẶNG 5 — Ở ĐÂU? & AI LÀ AI (phiếu 14/11 · IV + V)
// =====================================================================
const PRE = (n, q, a, why) => fill(q, a, why, WA + " · IV." + n, { g: "kiennhan", sp: false });
const A5 = [
  PRE(1, "Where's the cat?   (Hình: mèo nằm trên tấm thảm)   The cat is ___ the mat.", ["on"], "Nằm TRÊN bề mặt → on. Cô chấm ✓."),
  PRE(2, "Where are the books?   (Hình: sách nằm dưới cái bàn)   The books are ___ the desk.", ["below", "under"], "Ở DƯỚI → under (Bool viết below — cũng đúng, cô chấm ✓)."),
  PRE(3, "Where are the cows?   (Hình: bò đứng phía sau cái cây)   The cows are ___ the tree.", ["behind"], "Ở PHÍA SAU → behind. Cô chấm ✓."),
  PRE(4, "Where is the blue sofa?   (Hình: sofa ở giữa hai cái đèn)   The blue sofa is ___ two lamps.", ["between"], "Ở GIỮA hai vật → between. Cô chấm ✓."),
  PRE(5, "Where is the radio?   (Hình: radio đặt trên tủ sách)   The radio is ___ the bookcase.", ["on"], "Đặt TRÊN → on. Cô chấm ✓."),
  PRE(6, "Where are the balls?   (Hình: bóng nằm trên ghế)   The balls are ___ the chair.", ["on"], "Nằm TRÊN → on. Cô chấm ✓.")
];
const BANK = "Khung từ: police officer · nurse · firefighter · vet · teacher · doctor";
const WHO = (n, q, a, why) => fill(q, [a], why, WA + " · V." + n, { g: "tinhtao", ctxPre: n === 1 ? BANK : undefined, sp: true });
const A5b = [
  WHO(1, "I keep neighborhoods safe and catch the bad people.   Who am I?", "police officer", "Giữ an toàn khu phố, bắt người xấu = police officer. Cô chấm ✓."),
  WHO(2, "I ride in a big red truck. I put out fires and rescue people.   Who am I?", "firefighter", "Xe cứu hỏa, dập lửa = firefighter. Cô chấm ✓."),
  WHO(3, "I find out why people are sick and help them get well. I give you checkups.   Who am I?", "doctor", "Tìm nguyên nhân bệnh, khám sức khỏe = doctor (nhớ chữ r cuối). Cô chấm ✓."),
  WHO(4, "I work with doctors to help sick people. I give them medicine.   Who am I?", "nurse", "Làm việc cùng bác sĩ, đưa thuốc = nurse. Cô chấm ✓."),
  WHO(5, "I take care of animals. I give them medicine so they feel better.   Who am I?", "vet", "Chăm sóc vật nuôi = vet (bác sĩ thú y). Cô chấm ✓."),
  WHO(6, "I help students learn new things at school. I plan fun lessons.   Who am I?", "teacher", "Dạy học sinh = teacher. Cô chấm ✓.")
];
const B5 = [
  fill("Where is the bag?   (Hình: cái cặp nằm bên trong tủ)   The bag is ___ the cupboard.", ["in"], "BÊN TRONG → in.", "Đề mới", { g: "kiennhan" }),
  fill("Where is the lamp?   (Hình: đèn đặt sát bên sofa)   The lamp is ___ to the sofa.   (next to = bên cạnh)", ["next"], "Cạnh bên = next to. Điền next.", "Đề mới", { g: "kiennhan", sp: true }),
  mc("Hình: con chó đứng PHÍA TRƯỚC cái ghế.   The dog is ___ the chair.", ["in front of", "behind", "on", "between"], 0, "PHÍA TRƯỚC = in front of.", "Đề mới", { g: "tinhtao" }),
  mc("Hình: con mèo nằm DƯỚI cái bàn.   The cat is ___ the table.", ["on", "under", "in", "next to"], 1, "Ở DƯỚI = under.", "Đề mới", { g: "tinhtao" }),
  mc("Hình: cái bàn ở GIỮA hai cái ghế.   The desk is ___ two chairs.", ["between", "behind", "on"], 0, "GIỮA hai vật = between.", "Đề mới", { g: "tinhtao" }),
  mc("Hình: ngôi nhà ở ĐỐI DIỆN trường học.   The house is ___ the school.", ["opposite", "in", "under"], 0, "ĐỐI DIỆN = opposite.", "Đề mới", { g: "tinhtao" }),
  fill("I bake bread and cakes.   I am a ___ .", ["baker"], "bake bread → baker (thợ làm bánh).", "Đề mới", { g: "tinhtao", sp: true }),
  fill("I fly a plane.   I am a ___ .", ["pilot"], "fly a plane → pilot (phi công).", "Đề mới", { g: "tinhtao", sp: true })
];
const CH5 = chang({ id: "c5", name: "Thị Trấn Ở Đâu", short: "Ở đâu · Ai là ai", date: "Tuần 11 · phiếu 14/11 phần IV + V (cô ✓ hết)", color: "#b98cff", icon: "crown",
  blurb: "Phần IV: where + on/under/behind/between. Phần V: 'Who am I?' đoán nghề từ lời mô tả (police officer, firefighter, doctor, nurse, vet, teacher). Rồi thêm in, next to, in front of, opposite.",
  secs: [["Giống phiếu 14/11 · IV (giới từ)", A5, true], ["Giống phiếu 14/11 · V (Who am I?)", A5b, true], ["Đề mới: giới từ & nghề", B5, false]] });

// =====================================================================
// CHẶNG 6 — VIẾT CÂU (phiếu 14/11 · VI)
// =====================================================================
const TH = "There's + 1 vật (a ruler) · There're / There are + nhiều vật (school bags, some pencils). ";
const WS = (n, q, a, why) => RO(q, a, why, WA + " · VI." + n);
const A6 = [
  WS(1, "[a] [desk] [ruler] [There's] [the] [.] [on]", [...TR("There's a ruler on the desk."), ...TR("There's a ruler on a desk.")], TH + "There's + a ruler + on + the desk. Cô chấm ✓ (Bool viết 'on a desk')."),
  WS(2, "[There's] [a] [under] [bag] [the] [chair.]", TR("There's a bag under the chair."), TH + "There's a bag under the chair. Cô chấm ✓."),
  WS(3, "[next] [to] [school] [bags] [the] [bookcase.] [There're]", TR("There're school bags next to the bookcase."), TH + "bags (nhiều) → There're school bags next to the bookcase. Cô chấm ✓."),
  WS(4, "[some] [in] [pencil] [the] [There're] [pencils] [case.]", TR("There're some pencils in the pencil case."), TH + "There're some pencils in the pencil case (pencils số nhiều → There're). Phiếu có chữ đỏ ở câu này (cô sửa/ghi lại — vault không chắc ai viết)."),
  WS(5, "[learn] [things] [.] [new] [children] [Teachers] [help]", ["Teachers help children learn new things."], SUB + "Teachers (SỐ NHIỀU, có s) → help (không s). Trên phiếu Bool viết 'Teacher help' (thiếu s ở Teachers) nhưng cô vẫn ✓ — nên cẩn thận chữ s."),
  WS(6, "[the] [in] [work] [Doctors] [hospital] [nurses] [.] [and]", ["Doctors and nurses work in the hospital."], "Doctors and nurses (số nhiều) work in the hospital. Trên phiếu Bool viết 'Dotors' (thiếu chữ c) — đúng là doctors (d-o-c-t-o-r-s). Cô vẫn ✓.")
];
const B6 = [
  RO("There's / a / cat / the / under / table /./", TR("There's a cat under the table."), TH + "There's a cat under the table."),
  RO("There're / two / on / bags / the / chair /./", TR("There're two bags on the chair."), TH + "bags (số nhiều) → There're two bags on the chair."),
  RO("There're / some / books / in / the / bag /./", TR("There're some books in the bag."), TH + "books (số nhiều) → There're some books in the bag."),
  RO("Bakers / bake / bread /./", ["Bakers bake bread."], "Bakers (số nhiều) → bake (không s). Bakers bake bread."),
  RO("Singers / sing / songs /./", ["Singers sing songs."], "Singers (số nhiều) → sing (không s)."),
  RO("Nurses / help / doctors /./", ["Nurses help doctors."], "Nurses (số nhiều) → help (không s)."),
  RO("Pilots / fly / planes /./", ["Pilots fly planes."], "Pilots (số nhiều) → fly (không s)."),
  mc("___ a pen on the desk.", ["There's", "There're"], 0, TH + "a pen (1 vật) → There's.", "Đề mới", { g: "tinhtao" }),
  mc("___ three pens on the desk.", ["There's", "There're"], 1, TH + "three pens (nhiều) → There're.", "Đề mới", { g: "tinhtao" }),
  mc("___ some books in the bag.", ["There's", "There're"], 1, TH + "some books (nhiều) → There're.", "Đề mới", { g: "tinhtao" })
];
const CH6 = chang({ id: "c6", name: "Xưởng Viết Câu", short: "Viết câu", date: "Tuần 11 · phiếu 14/11 phần VI (cô ✓)", color: "#ffd166", icon: "gem",
  blurb: "Sắp xếp từ thành câu: There's + 1 vật, There're + nhiều vật; Teachers help…, Doctors and nurses work… Cẩn thận chữ s ở Teachers và chữ c ở Doctors.",
  secs: [["Giống phiếu 14/11 · VI", A6, true], ["Đề mới: sắp xếp & There's/There're", B6, false]] });

// =====================================================================
// CHẶNG 7 — CHÍNH TẢ TỪ VỰNG HK1 (Unit 1–3 trong thông báo ôn thi)
// =====================================================================
const HK = "Thông báo HK1 (13/11) · Unit 1-3";
const HV = (vi, w) => sp("Từ tiếng Anh nghĩa là: " + vi, [w], `${w} = ${vi}. Gõ đủ chữ: ${w.split("").join("-")}.`, HK, { voc: w, g: "canthan" });
const A7 = [
  HV("lịch (treo tường)", "calendar"), HV("vở ghi chép", "notebook"), HV("ba lô", "backpack"), HV("cái ô, cái dù", "umbrella"), HV("hộp cơm", "lunchbox"), HV("kính râm", "sunglasses"),
  HV("giáo viên", "teacher"), HV("phóng viên", "reporter"), HV("ca sĩ", "singer"), HV("vũ công", "dancer"), HV("nhà văn", "writer"), HV("họa sĩ", "painter"), HV("thợ làm bánh", "baker"), HV("thủy thủ", "sailor"), HV("diễn viên", "actor"),
  HV("cái bụng (tummy)", "tummy"), HV("các ngón tay (nhiều)", "fingers"), HV("các ngón chân (nhiều)", "toes"), HV("lông vũ (nhiều)", "feathers"), HV("ngọ nguậy, lúc lắc", "wiggle")
];
const CH7 = chang({ id: "c7", name: "Kho Từ Vựng HK1", short: "Từ vựng HK1", date: "Tuần 11 · 20 từ Unit 1–3 chép từ thông báo ôn thi HK1", color: "#ff3fa4", icon: "star",
  blurb: "20 từ chọn từ Unit 1 (đồ dùng), Unit 2 (nghề nghiệp), Unit 3 (cơ thể, lông chim) trong thông báo ôn thi HK1. Gõ đúng từng chữ cái. (Chưa phải toàn bộ danh sách từ vựng HK1.)",
  secs: [["Chính tả từ vựng Unit 1 – 3", A7, false]] });

// =====================================================================
// CHẶNG 8 — TỔNG HỢP (toàn đề mới)
// =====================================================================
const G11 = "Tổng hợp · ";
const A8 = [
  N1(14, "Viết bằng chữ: 5 + 9 = ?", "fourteen", NUMW + "5 + 9 = 14 = fourteen."),
  mc("What does a teacher do?", ["She teaches students.", "She teach students.", "She teaches to students."], 0, SUB + "teaches students (có -es, KHÔNG có 'to').", G11 + "nghề", { g: "thongminh" }),
  mc("The singer ___ songs.", ["sing", "sings", "singing"], 1, SUB + "The singer (1 người) → sings.", G11 + "nghề", { g: "thongminh" }),
  fill("The doctor helps sick ___ .   (1 từ)", ["people"], "people (p-e-o-p-l-e). Cô đã sửa chữ này của Bool: 'pepeo' → people.", G11 + "chính tả", { g: "canthan", sp: true }),
  sp("Từ tiếng Anh nghĩa là 'bác sĩ':", ["doctor"], "doctor — nhớ chữ o ở giữa và chữ r cuối (Bool từng viết Doctar / Docto / Dotors).", G11 + "chính tả", { g: "canthan" }),
  sp("Từ tiếng Anh nghĩa là 'cảnh sát' (2 từ):", ["police officer"], "police officer (viết 2 từ). Bool từng viết 'Pollice' thừa chữ l.", G11 + "chính tả", { g: "canthan" }),
  OQ(["Wednesday", "October", "Friday", "Sunday"], 1, "Wednesday, Friday, Sunday là thứ; October là tháng → October."),
  OQ(["arm", "legs", "feet", "fingers"], 0, "legs, feet, fingers là số nhiều; arm là số ít → arm."),
  mc("___ some pencils in the pencil case.", ["There's", "There're"], 1, TH + "some pencils (nhiều) → There're.", G11 + "There's / There're", { g: "tinhtao" }),
  fill("There ___ a ruler on the desk.   (is hay are)", ["is"], TH + "a ruler (1 vật) → There is.", G11 + "There is / are", { g: "kiennhan" }),
  fill("Where are the books?   (sách ở dưới bàn)   The books are ___ the desk.", ["under", "below"], "Ở DƯỚI → under (below cũng đúng).", G11 + "giới từ", { g: "kiennhan" }),
  fill("Where is the cat?   (mèo ở giữa sofa và ghế)   The cat is ___ the sofa and the chair.", ["between"], "GIỮA hai vật → between.", G11 + "giới từ", { g: "kiennhan" }),
  fill("Hình: 2 cái hộp bút.   How many ___ are there?", ["pencil cases"], "How many + danh từ số nhiều: pencil cases.", G11 + "How many", { g: "kiennhan" }),
  fill("Hình: 5 cái bút mực.   There ___ five pens.", ["are"], "five pens (nhiều) → There are.", G11 + "There is / are", { g: "kiennhan" }),
  RO("Doctors / and / nurses / work / in / the hospital /./", ["Doctors and nurses work in the hospital."], "Doctors and nurses (số nhiều) work in the hospital.", G11 + "sắp xếp"),
  fill("I take care of animals.   I am a ___ .", ["vet"], "chăm sóc vật nuôi → vet.", G11 + "Who am I?", { g: "tinhtao", sp: true }),
  mc("Zoe has got three eyes. (Zoe: a big mouth and three eyes.)", ["True", "False"], 0, "Zoe: three eyes → True. Đọc kỹ số lượng.", G11 + "đọc hiểu", { g: "tinhmat" }),
  fill("Teachers ___ children learn new things.   (help / helps)", ["help"], "Teachers (số nhiều) → help, không s.", G11 + "chủ ngữ số nhiều", { g: "kiennhan" })
];
const CH8 = chang({ id: "c8", name: "Ngai Vàng Hàng Xóm", short: "Tổng hợp", date: "Tuần 11 · toàn đề mới", color: "#b98cff", icon: "crown",
  blurb: "Trộn mọi mảng ôn thi: số -teen, nghề + động từ -s, từ lạc, There's/There're, giới từ, How many, Who am I?, chính tả doctor/people. Toàn đề mới.",
  secs: [["Số, nghề, chính tả", A8.slice(0, 6), false], ["Từ lạc, There's/There're, giới từ", A8.slice(6, 14), false], ["Sắp xếp, Who am I?, đọc hiểu", A8.slice(14), false]] });

const CHANGS = [CH1, CH2, CH3, CH4, CH5, CH6, CH7, CH8];
