// DỮ LIỆU GAME "Cỗ Máy Thời Gian — English Tuần 8-9" (Bool, lớp 2CI3, Cambridge Global English Stage 2). Tách khỏi khung trang (index.html).
// NGUỒN (ghi trên từng câu bằng `ref`):
//   Phiếu Week 8 (4/11/2026): "REVISION: PAST SIMPLE – REGULAR VERBS (NEGATIVE AND QUESTION FORM)" — 3 ảnh, cô chấm bút đỏ ("Well done!").
//   Phiếu Week 9 (6/11/2026): "REVISION: PAST SIMPLE (REGULAR VERBS)" — 2 ảnh + 2 ảnh đã CHỮA (IMG_1661/1662, cập nhật 23/11): cô chấm "Very good! ★". Bool sai thật 2 chỗ: III.4 (brush thay vì brushed) và IV.3 (khoanh cả True lẫn False; cô khoanh đỏ True).
//   Snapshot: raw/bool/2026-11-08-english-w8-w9-phieu-past-simple-drive-snapshot.md
// Chặng 1-4 = Tuần 8 · Chặng 5-6 = Tuần 9 · Chặng 7-8 = Ôn chia thì (Duyên yêu cầu 8/11) · Chặng 9 = Tổng hợp.
// Mỗi chặng ≤20 câu (quy tắc Bool); mục "Giống phiếu" (real) + mục "Đề mới" (đáp án vault tự soạn, kiểm bằng tools/check-data.js).
// Thuộc tính kiểm máy: ing · ed · s3 (động từ gốc → dạng accept[0] đúng luật) · wasw ([số nhiều?, "was"|"were"]).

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

const W8 = "Phiếu Week 8 (4/11)", W9 = "Phiếu Week 9 (6/11)";
const OLIVER = "Last Sunday, Oliver and his cousin Grace visited a community garden near their grandmother's house. The morning was cloudy, but it was dry. First, a gardener showed them how to plant strawberries. Grace dug small holes while Oliver carried a watering can. At eleven o'clock, it began to drizzle, so everyone moved into a wooden shed. There were pictures of insects on the walls, and a volunteer told them why bees are important. When the rain stopped, the children went outside again. They picked three tomatoes for their grandmother but left the strawberries because they were not ready. Before going home, Oliver wrote his name in the visitor book. He was muddy and tired, but he wanted to return next month.";
const BOX9 = "Khung từ trong phiếu: listen · play · watch · climb · look · brush · explore · walk · mend · cook";

// =====================================================================
// CHẶNG 1 — TUẦN 8 · A : thêm -ed và -d (Bảng I phiếu Week 8)
// =====================================================================
const A1 = spEd([["repeat", "repeated"], ["wait", "waited"], ["finish", "finished"], ["pretend", "pretended"],
                 ["believe", "believed"], ["close", "closed"], ["dance", "danced"], ["live", "lived"], ["move", "moved"], ["hate", "hated"]], W8 + " · I (cột -ed / -d)");
A1[2].why += " Cô đã sửa chữ này ở phiếu (finish, tận cùng -sh, chỉ thêm -ed).";
A1[3].why += " Cô đã sửa chữ này ở phiếu: pretend phải có -ed ở cuối.";
const B1 = [
  ...spEd([["help", "helped"], ["visit", "visited"], ["jump", "jumped"], ["ask", "asked"]], "Đề mới · thêm -ed (không gấp đôi)"),
  ...spEd([["like", "liked"], ["use", "used"], ["wave", "waved"], ["smile", "smiled"]], "Đề mới · có e → thêm -d")
];
const CH1 = chang({ id: "c1", name: "Cổng -ed và -d", short: "Tuần 8 · A", date: "Tuần 8 · phiếu Week 8 bảng I (4/11)", color: "#ff3fa4", icon: "gem",
  blurb: "Gõ lại đúng bảng động từ trong phiếu Week 8: nhóm thêm -ed (repeat, wait, finish, pretend) và nhóm có e thêm -d (believe, close, dance, live, move, hate). Rồi 8 động từ mới cùng luật.",
  secs: [["Giống phiếu Week 8 · bảng I (-ed / -d)", A1, true], ["Đề mới: -ed và -d", B1, false]] });

// =====================================================================
// CHẶNG 2 — TUẦN 8 · B : đổi y → ied, gấp đôi phụ âm
// =====================================================================
const A2 = spEd([["try", "tried"], ["dry", "dried"], ["carry", "carried"], ["study", "studied"], ["cry", "cried"], ["hurry", "hurried"],
                 ["stop", "stopped"], ["jog", "jogged"], ["rip", "ripped"], ["plan", "planned"], ["chat", "chatted"], ["slip", "slipped"]], W8 + " · I (cột -ied / gấp đôi)");
A2[10].why += " Cô đã sửa chữ này ở phiếu (chat: gấp đôi t rồi mới thêm ed, viết liền chatted).";
A2[11].why += " Cô đã sửa chữ này ở phiếu (slip → slipped, đặt đúng nhóm gấp đôi).";
const B2 = [
  ...spEd([["fry", "fried"], ["copy", "copied"], ["worry", "worried"]], "Đề mới · phụ âm + y → ied"),
  ...spEd([["play", "played"], ["stay", "stayed"]], "Đề mới · bẫy: nguyên âm + y → giữ y, chỉ thêm ed"),
  ...spEd([["hop", "hopped"], ["clap", "clapped"], ["drop", "dropped"]], "Đề mới · gấp đôi phụ âm")
];
const CH2 = chang({ id: "c2", name: "Cổng -ied và Gấp Đôi", short: "Tuần 8 · B", date: "Tuần 8 · phiếu Week 8 bảng I (4/11)", color: "#6ec6ff", icon: "star",
  blurb: "Hai nhóm khó hơn của bảng I: phụ âm + y đổi thành -ied (try, dry, carry, study, cry, hurry) và nhóm gấp đôi phụ âm (stop, jog, rip, plan, chat, slip). Có thêm bẫy play/stay.",
  secs: [["Giống phiếu Week 8 · bảng I (-ied / gấp đôi)", A2, true], ["Đề mới: ied, bẫy y, gấp đôi", B2, false]] });

// =====================================================================
// CHẶNG 3 — TUẦN 8 · C : chọn đáp án đúng (Phần II + Phần IV)
// =====================================================================
const P2 = (n, q, o, c, why) => mc(q, o, c, why, W8 + " · II." + n);
const A3 = [
  P2(1, "She ___ to the park yesterday afternoon.", ["walks", "walked", "didn't walked"], 1, "yesterday → quá khứ: walked. (didn't + động từ nguyên mẫu, không thêm -ed.)"),
  P2(2, "They ___ TV last night because they were tired.", ["didn't watch", "watch", "doesn't watch"], 0, "last night → quá khứ; vì mệt nên KHÔNG xem: didn't watch."),
  P2(3, "We ___ our house after dinner yesterday.", ["clean", "do", "didn't clean"], 2, "yesterday → quá khứ phủ định: didn't clean (cô chấm đáp án này)."),
  P2(4, "He ___ to the teacher carefully this morning.", ["listen", "listened", "didn't listened"], 1, "this morning (đã qua) → listened."),
  P2(5, "I ___ my room two days ago.", ["tidy", "tidied", "didn't tidyed"], 1, "tidy: phụ âm + y → tidied. Phương án 'didn't tidyed' sai vì sau didn't động từ phải nguyên mẫu."),
  P2(6, "My parents ___ breakfast at 7 o'clock this morning.", ["cooked", "didn't cooked", "doesn't cook"], 0, "cook + ed = cooked. 'didn't cooked' sai (didn't + động từ nguyên mẫu)."),
  P2(7, "Did the children ___ in the garden after school yesterday? – No, they ___.", ["played / did", "play / didn't", "playing / did"], 1, "Did + động từ nguyên mẫu (play); trả lời No, they didn't."),
  P2(8, "We ___ the movie last weekend because it was interesting.", ["enjoyed", "didn't enjoy", "enjoys"], 0, "last weekend → quá khứ; 'interesting' = hay nên thích: enjoyed."),
  P2(9, "She ___ her grandmother last Sunday.", ["visited", "didn't visiting", "visiting"], 0, "visit + ed = visited."),
  P2(10, "I ___ my bike three days ago.", ["washed", "didn't washing", "wash"], 0, "three days ago → quá khứ: washed.")
];
const P4 = (n, q, o, c, why) => mc(q, o, c, why, W8 + " · IV." + n, { g: "tinhmat" });
A3.push(
  P4(1, "___ you ___ your room yesterday? – Yes, I did.", ["Did / cleaned", "Did / clean", "Didn't / cleaned"], 1, "Câu hỏi quá khứ: Did + chủ ngữ + động từ NGUYÊN MẪU (clean)."),
  P4(2, "___ she ___ to music on the bus this morning?", ["Did / listen", "Did / listened", "Didn't / listen"], 0, "Did + she + listen (nguyên mẫu)."),
  P4(3, "What time ___ they ___ at the party last night?", ["did / arrived", "didn't / arrived", "did / arrive"], 2, "What time + did + they + arrive (nguyên mẫu)."),
  P4(4, "___ you ___ the door when you left the house?", ["Did / locked", "Didn't / lock", "Did / lock"], 2, "Did + you + lock (nguyên mẫu).")
);
const B3 = [
  mc("My mum ___ dinner yesterday evening.", ["cooked", "cook", "didn't cooked"], 0, "yesterday evening → cooked.", "Đề mới"),
  mc("They ___ football last Sunday because it rained.", ["didn't play", "didn't played", "don't play"], 0, "Phủ định quá khứ: didn't + play (nguyên mẫu, không -ed).", "Đề mới"),
  mc("___ you watch TV yesterday? – Yes, I ___.", ["Did / did", "Do / did", "Did / watched"], 0, "Hỏi bằng Did; trả lời ngắn: Yes, I did.", "Đề mới"),
  mc("The bus ___ at the station two minutes ago.", ["stopped", "stoped", "stopt"], 0, "stop: gấp đôi p rồi thêm ed → stopped.", "Đề mới"),
  mc("She ___ her teeth this morning.", ["brushed", "brush", "brushes"], 0, "this morning (đã qua) → brushed — phải có -ed.", "Đề mới"),
  mc("___ Ben ___ his room last weekend?", ["Did / clean", "Did / cleaned", "Does / clean"], 0, "Did + Ben + clean (nguyên mẫu).", "Đề mới")
];
const CH3 = chang({ id: "c3", name: "Cầu Thang Did & Didn't", short: "Tuần 8 · C", date: "Tuần 8 · phiếu Week 8 phần II + IV (4/11)", color: "#ffd166", icon: "crown",
  blurb: "Chọn đáp án đúng như phần II (10 câu) và phần IV (tích Did/Didn't) của phiếu Week 8. Quy tắc vàng: sau Did / Didn't động từ luôn ở dạng nguyên mẫu.",
  secs: [["Giống phiếu Week 8 · phần II + IV", A3, true], ["Đề mới: chọn Did / didn't", B3, false]] });

// =====================================================================
// CHẶNG 4 — TUẦN 8 · D : nhìn hình viết câu (Phần III)
// =====================================================================
const PIC = (n, q, a, why, x) => fill(q, a, why, W8 + " · III." + n, Object.assign({ g: "kiennhan" }, x || {}));
const A4 = [
  PIC("1a", "We ___ tennis yesterday. (play)   Hình: 🎾 hai bạn chơi tennis", ["played"], "yesterday → played.", { ed: "play" }),
  PIC("1b", "We ___ computer games yesterday. (not play)   Gõ: didn't + động từ", N("didn't play"), "didn't + play (nguyên mẫu): didn't play."),
  PIC("2a", "Billy ___ pasta last Sunday. (cook)   Hình: 🍝 Billy nấu mì", ["cooked"], "last Sunday → cooked.", { ed: "cook" }),
  PIC("2b", "He ___ rice last Sunday. (not cook)   Gõ: didn't + động từ", N("didn't cook"), "didn't cook."),
  PIC("3a", "Oliver ___ his hands in the morning. (wash)   Hình: 🧼 rửa tay", ["washed"], "wash + ed = washed.", { ed: "wash" }),
  PIC("3b", "He ___ his face in the morning. (not wash)   Gõ: didn't + động từ", N("didn't wash"), "didn't wash."),
  PIC("4a", "Jimmy ___ the guitar two hours ago. (play)   Hình: 🎸", ["played"], "two hours ago → played.", { ed: "play" }),
  PIC("4b", "He ___ the drums two hours ago. (not play)   Gõ: didn't + động từ", N("didn't play"), "didn't play."),
  PIC("5a", "Alex ___ in the garden last Tuesday. (work)   Hình: 🌱 làm vườn", ["worked"], "work + ed = worked.", { ed: "work" }),
  PIC("5b", "He ___ in a factory last Tuesday. (not work)   Gõ: didn't + động từ", N("didn't work"), "didn't work."),
  PIC("6a", "Brad and his friend ___ a movie last night. (watch)   Hình: 🎬", ["watched"], "watch + ed = watched.", { ed: "watch" }),
  PIC("6b", "They ___ a cartoon last night. (not watch)   Gõ: didn't + động từ", N("didn't watch"), "didn't watch."),
  PIC("7a", "What did you do last night? – I ___ ice cream last night. (eat)   Hình: 🍦", ["ate"], "eat là động từ bất quy tắc: eat → ate (KHÔNG phải 'eated'). Cô đã sửa lỗi này của Bool.", { g: "thongminh" }),
  PIC("7b", "What didn't you do last night? – I ___ a movie last night. (not watch)   Gõ: didn't + động từ", N("didn't watch"), "didn't watch (cô chấm đúng bài của Bool).")
];
const B4 = [
  fill("Mia ___ her room last Saturday. (clean)", ["cleaned"], "last Saturday → cleaned.", "Đề mới", { ed: "clean" }),
  fill("She ___ the window last Saturday. (not clean)   Gõ: didn't + động từ", N("didn't clean"), "didn't + clean (nguyên mẫu).", "Đề mới"),
  fill("I ___ noodles for lunch yesterday. (eat)", ["ate"], "eat → ate (bất quy tắc, không viết eated).", "Đề mới", { g: "thongminh" }),
  fill("I ___ fish for lunch yesterday. (not eat)   Gõ: didn't + động từ", N("didn't eat"), "didn't eat — sau didn't dùng eat, KHÔNG dùng ate. (Ở câu có ate, thì 'ate' đã mang nghĩa quá khứ rồi.)", "Đề mới", { g: "thongminh" }),
  fill("The boys ___ in the park two days ago. (jump)", ["jumped"], "jump + ed = jumped.", "Đề mới", { ed: "jump" }),
  fill("The girls ___ in the park two days ago. (not jump)   Gõ: didn't + động từ", N("didn't jump"), "didn't jump.", "Đề mới")
];
const CH4 = chang({ id: "c4", name: "Phòng Tranh Hôm Qua", short: "Tuần 8 · D", date: "Tuần 8 · phiếu Week 8 phần III (4/11)", color: "#5eead4", icon: "star",
  blurb: "Nhìn hình rồi viết: việc đã làm (played, cooked…) và việc KHÔNG làm (didn't play, didn't cook…) như phần III của phiếu. Câu 7 là eat → ate. Hình trong game là mô tả bằng chữ + biểu tượng.",
  secs: [["Giống phiếu Week 8 · phần III", A4, true], ["Đề mới: đã làm / không làm", B4, false]] });

// =====================================================================
// CHẶNG 5 — TUẦN 9 · A : chia động từ trong câu (Phần I + II phiếu Week 9)
// =====================================================================
const Q1 = (n, q, a, v) => fill(q, [a], whyEd(v, a), W9 + " · I." + n, { g: "canthan", ed: v, ctxPre: n === 1 ? BOX9 : undefined });
const A5 = [
  Q1(1, "Yesterday the children ___ the zoo. (explore)", "explored", "explore"),
  Q1(2, "Kate ___ a tree in the garden yesterday. (climb)", "climbed", "climb"),
  Q1(3, "Dan and Lily ___ TV after lunch yesterday. (watch)", "watched", "watch"),
  Q1(4, "Max ___ basketball in the playground last Saturday. (play)", "played", "play"),
  Q1(5, "Mrs Goody ___ dinner for her family last night. (cook)", "cooked", "cook"),
  Q1(6, "Bella ___ to the birds yesterday morning. (listen)", "listened", "listen"),
  Q1(7, "Amy and Sam ___ at the stars in the sky last night. (look)", "looked", "look"),
  Q1(8, "Mr Jolly ___ to the park last Sunday. (walk)", "walked", "walk"),
  Q1(9, "Anna ___ her teeth yesterday morning. (brush)", "brushed", "brush"),
  Q1(10, "Ms Silver ___ a rocket last week. (mend)", "mended", "mend")
];
const NEG = (n, who, v, rest) => fill(`${who} ___ (not / ${v}) ${rest}   Gõ đủ: didn't + ${v}`, N("didn't " + v), `Phủ định quá khứ = didn't + động từ nguyên mẫu: didn't ${v}. Phải viết ĐỦ cả động từ (didn't ${v}), không chỉ viết didn't.`, W9 + " · II." + n, { g: "kiennhan" });
A5.push(
  NEG(11, "Lucy", "help", "her grandma yesterday."),
  NEG(12, "They", "play", "football last Sunday."),
  NEG(13, "Ben", "clean", "his room last night."),
  NEG(14, "I", "watch", "TV after dinner yesterday.")
);
const QD = (n, who, v, rest) => fill(`___ ${who} ___ (${v}) ${rest}   Gõ hai từ: Did + ${v}`, ["did " + v], `Câu hỏi quá khứ: Did + chủ ngữ + động từ NGUYÊN MẪU → Did ${who} ${v}…? (không viết ${v}ed).`, W9 + " · II." + n, { g: "kiennhan" });
A5.push(
  QD(15, "Amy", "walk", "to school yesterday?"),
  QD(16, "Jack", "brush", "his teeth yesterday morning?"),
  QD(17, "they", "listen", "to music last night?"),
  QD(18, "Mrs Green", "cook", "dinner yesterday?")
);
const B5 = [
  NEG("mới 1", "Tom", "tidy", "his bed this morning."),
  NEG("mới 2", "We", "visit", "the museum last month.")
];
B5.forEach(it => { it.ref = "Đề mới"; });
const CH5 = chang({ id: "c5", name: "Vườn Động Từ Quá Khứ", short: "Tuần 9 · A", date: "Tuần 9 · phiếu Week 9 phần I + II (6/11, cô chấm ✓ 18/18)", color: "#ff3fa4", icon: "gem",
  blurb: "Gõ lại phần I (chia 10 động từ trong khung) và phần II (didn't + động từ, Did + động từ) của phiếu Week 9. Chú ý: ở câu 11-14 phải viết ĐỦ didn't + động từ.",
  secs: [["Giống phiếu Week 9 · phần I + II", A5, true], ["Đề mới: didn't + động từ", B5, false]] });

// =====================================================================
// CHẶNG 6 — TUẦN 9 · B : sắp xếp câu + đọc hiểu (Phần III + IV phiếu Week 9)
// =====================================================================
const RO = (n, q, a, why, real) => fill("Sắp xếp thành câu: " + q, a, why, (real ? W9 + " · III." + n : "Đề mới"), { g: "tinhmat" });
const A6 = [
  RO(1, "children / the / at / looked / starfish / The / yesterday.", V("The children looked at the starfish yesterday."), "Chủ ngữ + looked at + tân ngữ + yesterday. Giữ đúng các từ cho sẵn.", true),
  RO(2, "to / Did / birds / they / the / listen / yesterday?", V("Did they listen to the birds yesterday?"), "Câu hỏi: Did + they + listen (nguyên mẫu) + to the birds. Chép ĐỦ chữ s của 'birds' (đề cho birds, số nhiều).", true),
  RO(3, "didn't / The / clean / boys / room / their / yesterday.", V("The boys didn't clean their room yesterday."), "The boys + didn't + clean + their room + yesterday. Giữ đúng số nhiều 'boys'.", true),
  RO(4, "Yesterday / he / his / morning, / teeth. / brushed", V("Yesterday morning, he brushed his teeth."), "Yesterday morning, he brushed his teeth. Động từ đề cho là brushed — phải có -ed (không viết brush). Cô đã chữa: Bool từng viết brush (thiếu -ed).", true),
  RO(5, "Anna / Did / her / last / room / clean / weekend?", V("Did Anna clean her room last weekend?"), "Did + Anna + clean (nguyên mẫu) + her room + last weekend.", true)
];
const TF = (n, s, c, why, real) => mc(s, ["True", "False"], c, why, real ? W9 + " · IV." + n : "Đề mới", { g: "tinhmat", ctx: OLIVER });
A6.push(
  TF(1, "Oliver and Grace visited a community garden last Sunday.", 0, "Đoạn đầu: Last Sunday, Oliver and his cousin Grace visited a community garden → True. Đọc kỹ.", true),
  TF(2, "The children picked three strawberries for their grandmother.", 1, "Họ hái three TOMATOES và để lại strawberries (chưa chín) → False. Đọc kỹ.", true),
  TF(3, "Oliver wanted to return to the garden.", 0, "Câu cuối: he wanted to return next month → True (Oliver muốn quay lại). Đọc kỹ từng chữ! Cô đã chữa: chỉ khoanh MỘT đáp án (True), Bool từng khoanh cả True lẫn False.", true),
  fill("Everyone moved into a wooden ___ .   (1 từ trong bài)", ["shed"], "Đoạn bài: everyone moved into a wooden shed.", W9 + " · IV.4", { g: "tinhmat", ctx: OLIVER }),
  fill("Oliver wrote his name in the visitor ___ .   (1 từ trong bài)", ["book"], "Đoạn bài: Oliver wrote his name in the visitor book.", W9 + " · IV.5", { g: "tinhmat", ctx: OLIVER })
);
const B6 = [
  RO(0, "dinner / Mrs Goody / cooked / last night.", V("Mrs Goody cooked dinner last night."), "Chủ ngữ + cooked + dinner + last night.", false),
  RO(0, "the / Did / zoo / children / explore / the / yesterday?", V("Did the children explore the zoo yesterday?"), "Did + the children + explore (nguyên mẫu) + the zoo + yesterday.", false),
  RO(0, "didn't / The / their / girls / tidy / room / yesterday.", V("The girls didn't tidy their room yesterday."), "The girls + didn't + tidy + their room. Giữ đúng số nhiều 'girls'.", false),
  TF(0, "Grace carried a watering can.", 1, "Trong bài: Grace dug small holes while OLIVER carried a watering can → False. Đọc kỹ ai làm gì.", false),
  TF(0, "The strawberries were ready.", 1, "Trong bài: they left the strawberries because they were NOT ready → False. Đọc kỹ.", false),
  TF(0, "A volunteer told them why bees are important.", 0, "Trong bài: a volunteer told them why bees are important → True. Đọc kỹ.", false),
  RO(0, "Yesterday / Ben / his / brushed / teeth / morning,", V("Yesterday morning, Ben brushed his teeth."), "Yesterday morning, Ben brushed his teeth. Chép ĐÚNG dạng đề cho: brushed (có -ed) — lỗi Bool đã bị cô chữa.", false),
  TF(0, "Oliver wanted to leave the garden and never return.", 1, "Câu cuối: he wanted to RETURN next month → câu này False. Chỉ khoanh MỘT đáp án.", false),
  fill("At eleven o'clock, it began to ___ .   (1 từ trong bài)", ["drizzle"], "Đoạn bài: At eleven o'clock, it began to drizzle (mưa phùn).", "Đề mới", { g: "tinhmat", ctx: OLIVER }),
  fill("Oliver was muddy and ___ .   (1 từ trong bài)", ["tired"], "Đoạn bài: He was muddy and tired.", "Đề mới", { g: "tinhmat", ctx: OLIVER })
];
const CH6 = chang({ id: "c6", name: "Nhà Kính Đọc Hiểu", short: "Tuần 9 · B", date: "Tuần 9 · phiếu Week 9 phần III + IV (6/11, cô chấm: sai III.4 và IV.3)", color: "#6ec6ff", icon: "star",
  blurb: "Sắp xếp 5 câu (cẩn thận câu 4: chép đúng brushed) và đọc bài Oliver & Grace ở vườn cộng đồng (3 True/False + 2 điền từ), đúng như phiếu Week 9. Đề mới thêm câu sắp xếp và đọc kỹ chi tiết.",
  secs: [["Giống phiếu Week 9 · phần III + IV", A6, true], ["Đề mới: sắp xếp & đọc kỹ", B6, false]] });

// =====================================================================
// CHẶNG 7 — ÔN CHIA THÌ A : hiện tại đơn · hiện tại tiếp diễn · was/were
// =====================================================================
const R = "Ôn chia thì · ";
const A7 = [
  ...spS3([["watch", "watches"], ["study", "studies"], ["wash", "washes"], ["play", "plays"], ["cry", "cries"], ["brush", "brushes"]], R + "he/she + s/es/ies"),
  mc("My sister ___ to school every day.", ["walks", "walk", "walked"], 0, "every day + she → hiện tại đơn, thêm -s: walks.", R + "hiện tại đơn"),
  mc("They ___ football on Sundays.", ["play", "plays", "played"], 0, "They (nhiều người) + on Sundays (thường xuyên) → play (không -s, không -ed).", R + "hiện tại đơn"),
  mc("He doesn't ___ TV in the morning.", ["watch", "watches", "watching"], 0, "Sau doesn't dùng động từ nguyên mẫu: watch.", R + "hiện tại đơn"),
  mc("___ she like apples?", ["Does", "Do", "Did"], 0, "Hiện tại đơn + she → Does she…?", R + "hiện tại đơn"),
  fill("Look! The children are ___ . (dance)", ["dancing"], "are + dancing (dance bỏ e + ing).", R + "-ing", { ing: "dance" }),
  fill("She is ___ now. (swim)", ["swimming"], "swim: 1 nguyên âm + 1 phụ âm → gấp đôi m: swimming.", R + "-ing", { ing: "swim" }),
  fill("I am ___ English now. (study)", ["studying"], "study + ing = studying — GIỮ y (không viết studing / studiing).", R + "-ing (lỗi cũ: studying)", { ing: "study" }),
  fill("What are you doing? – I'm ___ a book. (read)", ["reading"], "read + ing = reading, không gấp đôi (2 nguyên âm ea).", R + "-ing", { ing: "read" }),
  fill("The baby is ___ his hands. (clap)", ["clapping"], "clap → clapping (gấp đôi p).", R + "-ing", { ing: "clap" }),
  mc("My mum ___ at home yesterday.", ["was", "were", "are"], 0, "My mum (1 người) + yesterday → was.", R + "was/were", { wasw: [false, "was"] }),
  mc("The boys ___ at school last Monday.", ["was", "were", "is"], 1, "The boys (nhiều người) → were.", R + "was/were", { wasw: [true, "were"] }),
  mc("___ you tired last night?", ["Was", "Were", "Are"], 1, "you → Were you…? (last night → quá khứ).", R + "was/were"),
  fill("Was it cold? – No, it ___ .", N("wasn't"), "Trả lời ngắn: No, it wasn't (was not).", R + "was/were"),
  fill("Peter and Tom ___ at the park yesterday. (was / were)", ["were"], "Peter and Tom = 2 người → were.", R + "was/were", { wasw: [true, "were"] })
];
const CH7 = chang({ id: "c7", name: "Xưởng Chia Thì · Hiện Tại", short: "Ôn thì A", date: "Ôn chia thì · hiện tại đơn, -ing, was/were", color: "#b98cff", icon: "gem",
  blurb: "Ôn chia động từ ở hiện tại: he/she thêm -s/-es/-ies, am/is/are + -ing, và was/were (quá khứ của be). Toàn đề mới, đúng chương trình tuần 6-8 mà Bool đã học.",
  secs: [["Hiện tại đơn (he/she + s/es/ies)", A7.slice(0, 10), false], ["-ing (đang làm)", A7.slice(10, 15), false], ["was / were", A7.slice(15), false]] });

// =====================================================================
// CHẶNG 8 — ÔN CHIA THÌ B : chọn thì theo từ chỉ thời gian
// =====================================================================
const TH = "Chọn thì · ";
const TIP = "Mẹo: tìm từ chỉ thời gian — every day/morning = hiện tại đơn · now/look! = -ing · yesterday/last…/ago = quá khứ (-ed). ";
const A8 = [
  mc("Yesterday, I ___ my room.", ["clean", "cleaned", "am cleaning"], 1, TIP + "Yesterday → cleaned.", TH + "yesterday", { g: "thongminh" }),
  mc("Every morning, he ___ his teeth.", ["brushes", "brushed", "is brushing"], 0, TIP + "Every morning (thói quen) + he → brushes.", TH + "every morning", { g: "thongminh" }),
  mc("Look! They ___ now.", ["dance", "danced", "are dancing"], 2, TIP + "Look! / now → đang diễn ra: are dancing.", TH + "now", { g: "thongminh" }),
  mc("Last night, we ___ TV.", ["watch", "watched", "watching"], 1, TIP + "Last night → watched.", TH + "last night", { g: "thongminh" }),
  mc("She ___ her teeth now.", ["is brushing", "brushed", "brushes"], 0, TIP + "now → is brushing.", TH + "now", { g: "thongminh" }),
  mc("My dad ___ the dishes every evening.", ["washes", "washed", "is washing"], 0, TIP + "every evening + my dad → washes (watch/wash + es).", TH + "every evening", { g: "thongminh" }),
  mc("Two days ago, Tom ___ football.", ["plays", "played", "is playing"], 1, TIP + "two days ago → played.", TH + "ago", { g: "thongminh" }),
  mc("Now, I ___ a letter.", ["am writing", "write", "wrote"], 0, TIP + "Now → am writing (write bỏ e + ing).", TH + "now", { g: "thongminh" }),
  mc("Last Sunday, they ___ in the park.", ["walked", "walk", "are walking"], 0, TIP + "Last Sunday → walked.", TH + "last Sunday", { g: "thongminh" }),
  mc("He ___ to music at the moment.", ["listens", "is listening", "listened"], 1, TIP + "at the moment (lúc này) → is listening.", TH + "at the moment", { g: "thongminh" }),
  fill("Yesterday, Anna ___ dinner. (cook)", ["cooked"], "Yesterday → cooked.", TH + "quá khứ", { ed: "cook" }),
  fill("Every day, my mum ___ dinner. (cook)", ["cooks"], "Every day + my mum → cooks.", TH + "hiện tại đơn", { s3: "cook" }),
  fill("Now, Anna is ___ dinner. (cook)", ["cooking"], "Now → is cooking.", TH + "-ing", { ing: "cook" }),
  fill("Last week, we ___ our grandma. (visit)", ["visited"], "Last week → visited.", TH + "quá khứ", { ed: "visit" }),
  fill("He ___ English every night. (study)", ["studies"], "Every night + he → studies (y → ies).", TH + "hiện tại đơn", { s3: "study" }),
  fill("He ___ English last night. (study)", ["studied"], "Last night → studied (y → ied).", TH + "quá khứ", { ed: "study" }),
  fill("They are ___ now. (clap)", ["clapping"], "Now → clapping (gấp đôi p + ing).", TH + "-ing", { ing: "clap" }),
  fill("They ___ after the show yesterday. (clap)", ["clapped"], "Yesterday → clapped (gấp đôi p + ed).", TH + "quá khứ", { ed: "clap" }),
  fill("She ___ milk. (not / like)   (thói quen hiện tại)   Gõ: doesn't + động từ", N("doesn't like"), "Hiện tại + she → doesn't like (khác với didn't like ở quá khứ).", TH + "hiện tại phủ định"),
  fill("She ___ the movie last night. (not / like)   Gõ: didn't + động từ", N("didn't like"), "last night → didn't like.", TH + "quá khứ phủ định")
];
const CH8 = chang({ id: "c8", name: "Xưởng Chia Thì · Chọn Thì", short: "Ôn thì B", date: "Ôn chia thì · phân biệt hiện tại / đang làm / quá khứ", color: "#ffd166", icon: "crown",
  blurb: "Cùng một động từ, đổi từ chỉ thời gian là đổi thì: every day → cooks, now → cooking, yesterday → cooked. 20 câu tập tìm từ chỉ thời gian trước rồi mới chia.",
  secs: [["Chọn thì đúng theo từ chỉ thời gian", A8.slice(0, 10), false], ["Chia động từ trong ngoặc", A8.slice(10), false]] });

// =====================================================================
// CHẶNG 9 — TỔNG HỢP TUẦN 8 + 9 (toàn đề mới)
// =====================================================================
const G = "Tổng hợp · ";
const A9 = [
  ...spEd([["plan", "planned"], ["hurry", "hurried"], ["tidy", "tidied"], ["dance", "danced"]], G + "chính tả quá khứ"),
  fill("Sam ___ (not / clean) his room last night.   Gõ: didn't + động từ", N("didn't clean"), "didn't + clean (nguyên mẫu): phải viết đủ cả động từ.", G + "didn't + động từ"),
  fill("We ___ (not / jump) on the bed yesterday.   Gõ: didn't + động từ", N("didn't jump"), "didn't + jump (nguyên mẫu).", G + "didn't + động từ"),
  fill("I ___ (not / listen) to music this morning.   Gõ: didn't + động từ", N("didn't listen"), "didn't + listen (nguyên mẫu).", G + "didn't + động từ"),
  fill("___ Lily ___ (visit) her grandma last Sunday?   Gõ hai từ: Did + động từ", ["did visit"], "Did + Lily + visit (nguyên mẫu, không visited).", G + "câu hỏi"),
  fill("___ they ___ (watch) a movie last night?   Gõ hai từ: Did + động từ", ["did watch"], "Did + they + watch (nguyên mẫu).", G + "câu hỏi"),
  fill("Did you brush your teeth this morning? – Yes, I ___ .", ["did"], "Trả lời ngắn: Yes, I did.", G + "trả lời ngắn"),
  fill("Did Tom cook dinner? – No, he ___ .", N("didn't"), "Trả lời ngắn: No, he didn't.", G + "trả lời ngắn"),
  RO(0, "dinner / Mrs Goody / cooked / last night.", V("Mrs Goody cooked dinner last night."), "Chủ ngữ + cooked + dinner + last night.", false),
  RO(0, "Did / the / children / the / zoo / explore / yesterday?", V("Did the children explore the zoo yesterday?"), "Did + the children + explore (nguyên mẫu) + the zoo + yesterday?", false),
  RO(0, "The / didn't / girls / tidy / their / room / yesterday.", V("The girls didn't tidy their room yesterday."), "The girls + didn't + tidy + their room + yesterday. Giữ đúng số nhiều 'girls'.", false),
  mc("Now, Dan ___ his teeth.", ["is brushing", "brushed", "brushes"], 0, TIP + "Now → is brushing.", G + "chọn thì", { g: "thongminh" }),
  mc("Last night, Kate ___ TV.", ["watched", "watches", "is watching"], 0, TIP + "Last night → watched.", G + "chọn thì", { g: "thongminh" }),
  mc("Every day, she ___ her room.", ["cleans", "cleaned", "cleaning"], 0, TIP + "Every day + she → cleans.", G + "chọn thì", { g: "thongminh" })
];
const MIA = "Yesterday, Mia visited her aunt. She cooked noodles and played cards. She didn't watch TV because they were busy. Mia wasn't sad. She was happy.";
A9.push(
  mc("Mia visited her aunt yesterday.", ["True", "False"], 0, "Câu đầu: Yesterday, Mia visited her aunt → True. Đọc kỹ.", G + "đọc hiểu", { g: "tinhmat", ctx: MIA }),
  mc("Mia watched TV.", ["True", "False"], 1, "Trong bài: She didn't watch TV → False. Đọc kỹ.", G + "đọc hiểu", { g: "tinhmat", ctx: MIA }),
  fill("Mia ___ noodles.   (1 từ trong bài)", ["cooked"], "Trong bài: She cooked noodles.", G + "đọc hiểu", { g: "tinhmat", ctx: MIA, ed: "cook" })
);
const CH9 = chang({ id: "c9", name: "Ngai Vàng Thời Gian", short: "Tổng hợp 8+9", date: "Tuần 8 + 9 + ôn chia thì · toàn đề mới", color: "#b98cff", icon: "crown",
  blurb: "Trộn tất cả: chính tả -ed/-ied/gấp đôi, didn't + động từ, câu hỏi Did, trả lời ngắn, sắp xếp câu, chọn thì theo từ chỉ thời gian, đọc hiểu. Toàn đề mới — làm sau khi đã quen các chặng trước.",
  secs: [["Chính tả & didn't + động từ", A9.slice(0, 7), false], ["Câu hỏi, trả lời ngắn, sắp xếp", A9.slice(7, 14), false], ["Chọn thì & đọc hiểu", A9.slice(14), false]] });

const CHANGS = [CH1, CH2, CH3, CH4, CH5, CH6, CH7, CH8, CH9];
