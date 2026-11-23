// DỮ LIỆU GAME "Phi Thuyền Mặt Trăng — English Tuần 10" (Bool, lớp 2CI3, Cambridge Global English Stage 2). Tách khỏi khung trang (index.html).
// NGUỒN (ghi trên từng câu bằng `ref`):
//   Phiếu Week 10 (13/11/2026): "CAMBRIDGE ENGLISH PROGRESSION CHECK · Unit 4 The Big Sky" — 4 ảnh IMG_1663–1666, cô chấm 25/25 "Super!".
//   Thông báo ôn thi HK1 (13/11) mục Unit 4: danh sách từ vựng + phonics long a / long i. Bảng Kiến Thức Tuần 10: 4.5 Long /i/, 4.6 Our trip to the Moon (compound nouns), Progress Check Unit 4, Past simple.
//   Snapshot: raw/bool/2026-11-23-english-w10-w11-drive-snapshot.md
// Bool làm đúng hết 25/25 → game giữ phiếu để ôn lại + đề mới cùng kiến thức; điểm cần cẩn thận (vault nghi): Ex4 Bool có gạch thừa (often, Don't forget) rồi chọn lại.
// Chặng 1 = Từ vựng Unit 4 · 2-6 = theo từng phần phiếu · 7 = Tổng hợp. Mỗi chặng 15-20 câu. Thuộc tính kiểm máy: ed · cp · voc · wasw.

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


const W10 = "Phiếu Week 10 (13/11)", HK = "Thông báo HK1 (13/11) · Unit 4";
const BOX10 = "Khung từ trong phiếu: star · sky · low · Moon · shadow";
const PLANETS = "The planets in our solar system. All of the planets in the solar system move around the Sun. Mercury, Venus, Earth and Mars are called ‘terrestrial planets’. They are mostly made of rock and metal. Jupiter, Saturn, Uranus and Neptune are called ‘gas giants’. They are mostly made of gas and they have rings. The smallest planet is Mercury and the biggest is Jupiter. Neptune is the coldest and Venus is the hottest planet.";
const TR = s => { const a = [s]; const t = s.replace(/\bthere's\b/gi, m => m[0] + "here is").replace(/\bthere're\b/gi, m => m[0] + "here are"); if (t !== s) a.push(t); return [...new Set(a)]; };

// =====================================================================
// CHẶNG 1 — TỪ VỰNG UNIT 4 (thông báo ôn thi HK1 13/11): kiểm tra chính tả
// =====================================================================
const VQ = (vi, w, extra) => sp("Từ tiếng Anh nghĩa là: " + vi, [w], `${w} = ${vi}. Gõ đủ từng chữ cái, chú ý: ${w.split("").join("-")}.`, HK, Object.assign({ voc: w }, extra || {}));
const A1 = [
  VQ("cái bóng (của người, của đồ vật khi có nắng)", "shadow"), VQ("ánh sáng", "light"), VQ("đồng hồ mặt trời", "sundial"),
  VQ("buổi sáng", "morning"), VQ("giữa trưa (12 giờ)", "midday"), VQ("buổi tối / chiều tối", "evening"), VQ("buổi chiều", "afternoon"),
  VQ("bầu trời", "sky"), VQ("dài", "long"), VQ("ngắn", "short"), VQ("cao (Mặt Trời lên cao lúc giữa trưa)", "high"),
  VQ("thấp (Mặt Trời buổi sáng sớm ở vị trí ...)", "low"), VQ("Mặt Trời", "Sun"), VQ("Trái Đất", "Earth"), VQ("Mặt Trăng", "Moon"),
  VQ("các ngôi sao (nhiều)", "stars"), VQ("hành tinh", "planet"), VQ("ban ngày / một ngày", "day"), VQ("ban đêm", "night"), VQ("đám mây", "cloud")
];
const CH1 = chang({ id: "c1", name: "Kho Từ Vựng Bầu Trời", short: "Từ vựng U4", date: "Unit 4 The Big Sky · từ trong thông báo ôn thi HK1 (13/11)", color: "#ffd166", icon: "gem",
  blurb: "20 từ Unit 4 chép từ thông báo ôn thi HK1: shadow, light, sundial, morning, midday, evening, sky, long, short, high, low, Sun, Earth, Moon, stars, planet, day, night, cloud + afternoon. Gõ đúng từng chữ cái.",
  secs: [["Chính tả từ vựng Unit 4", A1, false]] });

// =====================================================================
// CHẶNG 2 — BẦU TRỜI LỚN (phiếu Week 10 · Ex 1 + Ex 2 câu 5-7) + đề mới
// =====================================================================
const E1 = (n, q, a, why) => fill(q, [a], why, W10 + " · Ex1." + n, { g: "canthan", sp: true, ctxPre: n === 1 ? BOX10 : undefined });
const A2 = [
  E1(1, "In the daytime, we can see the Sun in the ___ .   (chọn từ trong khung)", "sky", "Ban ngày ta thấy Mặt Trời trên bầu trời: sky. Cô chấm ✓."),
  E1(2, "My ___ is sometimes short and sometimes long.   (chọn từ trong khung)", "shadow", "Cái bóng của mình lúc ngắn lúc dài: shadow. Cô chấm ✓."),
  E1(3, "The Sun is the biggest ___ .   (chọn từ trong khung)", "star", "Mặt Trời là ngôi sao lớn nhất (trong hệ Mặt Trời của ta): star."),
  E1(4, "The ___ circles around Earth.   (chọn từ trong khung)", "Moon", "Mặt Trăng quay quanh Trái Đất: Moon (viết hoa M)."),
  mc("The Sun gives us heat and ___ .", ["light", "darkness", "coolness"], 0, "Mặt Trời cho ta nhiệt (heat) và ánh sáng (light). Cô chấm ✓.", W10 + " · Ex2.5"),
  mc("Our shadows are the shortest ___ .", ["in the morning", "at midday", "in the afternoon"], 1, "Giữa trưa (midday) Mặt Trời ở cao nhất → bóng ngắn nhất. Cô chấm ✓.", W10 + " · Ex2.6"),
  mc("Which word has a long i sound?", ["skip", "light", "give"], 1, "light có âm i dài /aɪ/ (như 'ai'); skip và give là i ngắn. Cô chấm ✓.", W10 + " · Ex2.7", { g: "tinhmat" })
];
A2.forEach(it => it.real = true);
const B2 = [
  mc("In the morning, the Sun is ___ in the sky.", ["low", "high", "dark"], 0, "Buổi sáng Mặt Trời mới mọc → còn thấp (low). Giữa trưa mới cao (high).", "Đề mới", { g: "tinhtao" }),
  mc("At midday, the Sun is ___ in the sky.", ["low", "high", "short"], 1, "Giữa trưa Mặt Trời lên cao nhất (high) → bóng ngắn nhất.", "Đề mới", { g: "tinhtao" }),
  mc("In the morning and in the afternoon, our shadows are ___ .", ["short", "long", "orange"], 1, "Mặt Trời thấp → bóng dài (long). Giữa trưa mới ngắn.", "Đề mới", { g: "thongminh" }),
  fill("The Sun is a ___ .   Gõ 1 từ: star hay planet?", ["star"], "Mặt Trời là một ngôi sao (star), không phải hành tinh.", "Đề mới", { g: "kiennhan" }),
  fill("We live on the planet ___ .", ["Earth"], "Chúng ta sống trên hành tinh Trái Đất: Earth.", "Đề mới", { g: "canthan", sp: true }),
  mc("We see the Moon and the stars in the ___ .", ["day", "night", "morning"], 1, "Mặt Trăng và các ngôi sao thấy rõ vào ban đêm (night).", "Đề mới", { g: "tinhtao" }),
  mc("A sundial uses the Sun to show the ___ .", ["time", "weather", "colour"], 0, "Đồng hồ mặt trời dùng bóng của Mặt Trời để chỉ giờ (time).", "Đề mới", { g: "thongminh" }),
  fill("Clouds are in the ___ .", ["sky"], "Mây ở trên bầu trời: sky.", "Đề mới", { g: "canthan", sp: true }),
  fill("The Sun gives us light and ___ .   (1 từ)", ["heat"], "Mặt Trời cho ta ánh sáng (light) và nhiệt (heat).", "Đề mới", { g: "kiennhan" }),
  mc("Which is true?", ["The Moon is a star.", "The Sun is a star.", "Earth is a star."], 1, "Chỉ Mặt Trời là ngôi sao (star). Mặt Trăng là Moon, Trái Đất là hành tinh (planet).", "Đề mới", { g: "thongminh" }),
  mc("My shadow is the shortest when the Sun is ___ .", ["high", "low", "behind a cloud at night"], 0, "Mặt Trời cao → bóng ngắn nhất.", "Đề mới", { g: "thongminh" })
];
const CH2 = chang({ id: "c2", name: "Bầu Trời Lớn", short: "Bầu trời", date: "Tuần 10 · phiếu Week 10 Ex1 + Ex2 (13/11, cô chấm 25/25)", color: "#6ec6ff", icon: "star",
  blurb: "Gõ lại Ex1 (sky, shadow, star, Moon) và Ex2 chọn đáp án (heat and light, bóng ngắn nhất lúc giữa trưa, âm i dài). Rồi đề mới về Mặt Trời thấp/cao và độ dài bóng.",
  secs: [["Giống phiếu Week 10 · Ex1 + Ex2", A2, true], ["Đề mới: Mặt Trời, bóng, bầu trời", B2, false]] });

// =====================================================================
// CHẶNG 3 — XƯỞNG TỪ GHÉP (Ex 4) + đề mới
// =====================================================================
const CPN = "Từ ghép (compound word) = hai từ nhỏ ghép lại thành MỘT từ mới. ";
const A3 = [
  mc("Chọn MỘT từ ghép trong câu:  We should wear sunglasses when it's sunny.", ["sunglasses", "should", "wear", "when"], 0, CPN + "sun + glasses = sunglasses. Cô chấm ✓.", W10 + " · Ex4.13", { g: "tinhmat", real: true }),
  mc("Chọn MỘT từ ghép trong câu:  My mom often wakes up at sunrise and does exercise.", ["often", "wakes", "sunrise", "exercise"], 2, CPN + "sun + rise = sunrise. 'often' (of + ten) không phải từ ghép — trên phiếu Bool có gạch 'often' trước rồi chọn lại sunrise (cô vẫn ✓).", W10 + " · Ex4.14", { g: "tinhmat", real: true }),
  mc("Chọn MỘT từ ghép trong câu:  Don't forget your backpack when you go to school.", ["Don't", "forget", "backpack", "school"], 2, CPN + "back + pack = backpack. 'forget' (for + get) không phải từ ghép — trên phiếu Bool có gạch thừa ở 'Don't forget' (cô vẫn ✓).", W10 + " · Ex4.15", { g: "tinhmat", real: true })
];
const CP = (a, b, w, vi) => sp(`Ghép hai từ: ${a} + ${b} = ?   (${vi})`, [w], `${a} + ${b} = ${w} (viết LIỀN, không cách, không gạch nối). ${CPN}`, "Đề mới · từ ghép", { cp: [a, b], g: "kiennhan" });
const B3 = [
  CP("sun", "glasses", "sunglasses", "kính râm"), CP("sun", "rise", "sunrise", "bình minh, lúc Mặt Trời mọc"), CP("sun", "set", "sunset", "hoàng hôn"),
  CP("sun", "light", "sunlight", "ánh nắng"), CP("moon", "light", "moonlight", "ánh trăng"), CP("back", "pack", "backpack", "ba lô"),
  CP("foot", "ball", "football", "bóng đá"), CP("note", "book", "notebook", "vở ghi chép"), CP("rain", "bow", "rainbow", "cầu vồng"),
  CP("book", "case", "bookcase", "tủ sách"), CP("class", "room", "classroom", "phòng học"), CP("play", "ground", "playground", "sân chơi")
];
B3.push(
  mc("Which one is NOT a compound word?", ["sunrise", "sunset", "sunny", "sunlight"], 2, "sunny = sun + y (đuôi -y, tính từ) → KHÔNG phải ghép hai từ nhỏ. Sunrise, sunset, sunlight đều là sun + một từ.", "Đề mới · từ ghép", { g: "thongminh" }),
  mc("Which one is a compound word?", ["often", "forget", "rainbow", "morning"], 2, "rain + bow = rainbow. often, forget, morning không tách thành hai từ nhỏ có nghĩa.", "Đề mới · từ ghép", { g: "tinhmat" }),
  mc("Chọn MỘT từ ghép:  I put my notebook in my backpack.", ["put", "notebook", "my", "in"], 1, CPN + "note + book = notebook. put, my, in là từ đơn, không tách được.", "Đề mới · từ ghép", { g: "tinhmat" })
);
const CH3 = chang({ id: "c3", name: "Xưởng Từ Ghép", short: "Từ ghép", date: "Tuần 10 · phiếu Week 10 Ex4 (cô ✓ 3/3)", color: "#ff3fa4", icon: "gem",
  blurb: "Ex4: tìm MỘT từ ghép trong câu (sunglasses, sunrise, backpack) rồi tự ghép từ mới: sun + set, foot + ball, rain + bow… Phân biệt với từ trông giống ghép nhưng không phải (often, forget, sunny).",
  secs: [["Giống phiếu Week 10 · Ex4", A3, true], ["Đề mới: ghép từ", B3, false]] });

// =====================================================================
// CHẶNG 4 — ÂM I DÀI & A DÀI (Ex2 câu 7 + phonics thông báo HK1)
// =====================================================================
const LI = "Âm i dài (long i, nghe như 'ai'): night, light, fly, sky, shine, kite. ";
const LA = "Âm a dài (long a, nghe như 'ây'): day, clay, rain, paint, snake, same. ";
const A4 = [
  mc("Which word has a long i sound?", ["skip", "light", "give"], 1, LI + "light có /aɪ/; skip, give là i ngắn.", W10 + " · Ex2.7", { g: "tinhmat", real: true })
];
const LIQ = (q, o, c, w) => mc(q, o, c, LI + w, "Đề mới · long i", { g: "tinhmat" });
const B4 = [
  LIQ("Which word has a long i sound?", ["kite", "sit", "pin"], 0, "kite /kaɪt/ có i dài (chữ e cuối làm i đọc 'ai')."),
  LIQ("Which word has a long i sound?", ["big", "night", "fish"], 1, "night /naɪt/ — igh đọc là 'ai'."),
  LIQ("Which word has a long i sound?", ["fly", "milk", "ship"], 0, "fly /flaɪ/ — y cuối từ đọc 'ai'."),
  LIQ("Which word has a long i sound?", ["win", "six", "shine"], 2, "shine /ʃaɪn/ — i + e câm."),
  LIQ("Which word has a long i sound?", ["sky", "pig", "kick"], 0, "sky /skaɪ/ — y đọc 'ai'."),
  LIQ("Which word does NOT have a long i sound?", ["light", "night", "give", "kite"], 2, "give /gɪv/ là i ngắn; light, night, kite là i dài."),
  sp("Từ có âm i dài nghĩa là 'con diều':", ["kite"], LI + "kite = con diều (k-i-t-e).", "Đề mới · long i", { g: "canthan" }),
  sp("Từ có âm i dài nghĩa là 'tỏa sáng, chiếu sáng':", ["shine"], LI + "shine = tỏa sáng (s-h-i-n-e).", "Đề mới · long i", { g: "canthan" }),
  sp("Từ có âm i dài nghĩa là 'ban đêm':", ["night"], LI + "night = ban đêm (n-i-g-h-t).", "Đề mới · long i", { g: "canthan" }),
  sp("Từ có âm i dài nghĩa là 'bay':", ["fly"], LI + "fly = bay (f-l-y).", "Đề mới · long i", { g: "canthan" }),
  mc("Which word has a long a sound?", ["rain", "cat", "hand"], 0, LA + "rain /reɪn/ — ai đọc 'ây'.", "Đề mới · long a", { g: "tinhmat" }),
  mc("Which word has a long a sound?", ["bag", "snake", "map"], 1, LA + "snake /sneɪk/ — a + e câm.", "Đề mới · long a", { g: "tinhmat" }),
  mc("Which word has a long a sound?", ["day", "dad", "back"], 0, LA + "day /deɪ/ — ay đọc 'ây'.", "Đề mới · long a", { g: "tinhmat" }),
  sp("Từ có âm a dài nghĩa là 'sơn, tô màu' (động từ):", ["paint"], LA + "paint = sơn/vẽ màu (p-a-i-n-t).", "Đề mới · long a", { g: "canthan" }),
  sp("Từ có âm a dài nghĩa là 'giống nhau' (same):", ["same"], LA + "same = giống nhau (s-a-m-e).", "Đề mới · long a", { g: "canthan" }),
  sp("Từ có âm a dài nghĩa là 'đất sét':", ["clay"], LA + "clay = đất sét (c-l-a-y).", "Đề mới · long a", { g: "canthan" }),
  mc("Which pair has the SAME long vowel sound?", ["night – light", "night – rain", "kite – snake"], 0, "night và light cùng âm i dài /aɪ/. night–rain (i dài / a dài) và kite–snake (i dài / a dài) khác nhau.", "Đề mới · long i + a", { g: "thongminh" })
];
const CH4 = chang({ id: "c4", name: "Phòng Âm Dài", short: "Âm i dài", date: "Tuần 10 · phonics long i (phiếu Ex2.7) + long a (thông báo HK1)", color: "#5eead4", icon: "star",
  blurb: "Phiếu Week 10 hỏi âm i dài (light). Ở đây luyện cả nhóm night, light, fly, sky, shine, kite, rồi long a (day, rain, paint, snake, same, clay) như trong thông báo ôn thi.",
  secs: [["Giống phiếu Week 10 · Ex2.7", A4, true], ["Đề mới: long i", B4.slice(0, 10), false], ["Đề mới: long a", B4.slice(10), false]] });

// =====================================================================
// CHẶNG 5 — QUÁ KHỨ (Ex2 câu 8-10, Ex3, Ex5)
// =====================================================================
const PS = "Ôn quá khứ · ";
const A5 = [
  mc("Where were you yesterday? – I ___ in Ninh Binh.", ["am", "were", "was"], 2, "Chủ ngữ I + quá khứ → was (wasn't/was): was. Cô chấm ✓ (câu was/were theo chủ ngữ).", W10 + " · Ex2.8", { wasw: [false, "was"] }),
  mc("Mike ___ at the school last Monday. He was at the bank.", ["was", "wasn't", "weren't"], 1, "Câu sau nói 'He was at the bank' → Mike KHÔNG ở trường: wasn't (was not). Cô chấm ✓.", W10 + " · Ex2.9"),
  mc("My father ___ a tree last year. He ___ a flower.", ["didn't planted / planted", "didn't plant / plant", "didn't plant / planted"], 2, "didn't + động từ NGUYÊN MẪU (didn't plant); câu khẳng định dùng quá khứ (planted). Cô chấm ✓ (didn't + động từ).", W10 + " · Ex2.10"),
  fill("What did they do last night?  (study)   Gõ cả câu: They … last night.", ["They studied last night"], "study: phụ âm + y → bỏ y thêm ied: studied (-ied). Cô chấm ✓.", W10 + " · Ex3.11", { g: "kiennhan" }),
  fill("What did she do two hours ago?  (hop)   Gõ cả câu: She … two hours ago.", ["She hopped two hours ago"], "hop: 1 nguyên âm + 1 phụ âm → gấp đôi p rồi thêm ed: hopped (gấp đôi). Cô chấm ✓.", W10 + " · Ex3.12", { g: "kiennhan" }),
  fill("We ___ (walk) around a quiet village and visited a big farm.", ["walked"], "walk + ed = walked.", W10 + " · Ex5.16", { ed: "walk", ctx: "Last weekend, my family and I were in the countryside. We (16. walk) around a quiet village and visited a big farm. My brother (17. climb) an apple tree, but he (18. not pick) any fruit. Afterward, we travelled back home by car and (19. enjoy) the beautiful sunset." }),
  fill("My brother ___ (climb) an apple tree.", ["climbed"], "climb + ed = climbed (b câm, vẫn viết đủ).", W10 + " · Ex5.17", { ed: "climb", g: "canthan" }),
  fill("... but he ___ (not pick) any fruit.   Gõ: didn't + động từ", N("didn't pick"), "didn't + động từ nguyên mẫu: didn't pick (viết ĐỦ cả pick). Cô chấm ✓.", W10 + " · Ex5.18"),
  fill("... and ___ (enjoy) the beautiful sunset.   (we)", ["enjoyed"], "enjoy: nguyên âm + y → giữ y, chỉ thêm ed: enjoyed (KHÔNG phải enjoied).", W10 + " · Ex5.19", { ed: "enjoy", g: "canthan" })
];
const B5 = [
  mc("Anna ___ at school yesterday. She was ill.", ["was", "wasn't", "weren't"], 1, "She was ill (ốm) → Anna KHÔNG ở trường: wasn't.", "Đề mới", { g: "tinhtao" }),
  mc("The children ___ in the garden last night.", ["was", "were", "am"], 1, "The children = nhiều người → were (was/were theo chủ ngữ số nhiều).", "Đề mới", { wasw: [true, "were"], g: "tinhtao" }),
  mc("Where ___ they last weekend? – They were in the countryside.", ["was", "were", "is"], 1, "they + quá khứ → were.", "Đề mới", { wasw: [true, "were"], g: "tinhtao" }),
  mc("Which sentence is correct?", ["She didn't played football.", "She didn't play football.", "She not played football."], 1, "Sau didn't phải là động từ nguyên mẫu: didn't play (didn't + động từ).", "Đề mới", { g: "thongminh" }),
  fill("My sister ___ (not / dance) at the party yesterday.   Gõ: didn't + động từ", N("didn't dance"), "didn't + dance (nguyên mẫu): viết ĐỦ cả động từ.", "Đề mới"),
  fill("They ___ (not / pick) any apples yesterday.   Gõ: didn't + động từ", N("didn't pick"), "didn't + pick: viết ĐỦ cả động từ.", "Đề mới"),
  fill("My dad ___ (plant) a tree last year.", ["planted"], "plant + ed = planted.", "Đề mới", { ed: "plant", g: "canthan" }),
  fill("He ___ (carry) a box yesterday.", ["carried"], "carry: phụ âm + y → ied: carried (-ied).", "Đề mới", { ed: "carry", g: "canthan" }),
  fill("They ___ (clap) their hands last night.", ["clapped"], "clap: gấp đôi p rồi thêm ed: clapped (gấp đôi).", "Đề mới", { ed: "clap", g: "canthan" }),
  fill("We ___ (travel) to Hue last summer.", ["travelled", "traveled"], "travel → travelled (Anh-Anh gấp đôi l); traveled (Anh-Mỹ) cũng chấp nhận. Trên phiếu có 'travelled'.", "Đề mới", { ed: "travel", g: "canthan" }),
  fill("I ___ (study) English yesterday.", ["studied"], "study → studied (-ied).", "Đề mới", { ed: "study", g: "canthan" })
];
const CH5 = chang({ id: "c5", name: "Hành Trình Quá Khứ", short: "Quá khứ", date: "Tuần 10 · phiếu Week 10 Ex2.8-10, Ex3, Ex5 (cô ✓)", color: "#b98cff", icon: "crown",
  blurb: "Gõ lại các câu quá khứ của phiếu (was, wasn't, didn't plant, studied, hopped, walked, climbed, didn't pick, enjoyed) rồi luyện thêm was/were theo chủ ngữ, didn't + động từ, -ied, gấp đôi.",
  secs: [["Giống phiếu Week 10 · Ex2, Ex3, Ex5", A5, true], ["Đề mới: was/were, didn't, chính tả -ed", B5, false]] });

// =====================================================================
// CHẶNG 6 — SẮP XẾP CÂU + HÀNH TINH (Ex6 + Ex7)
// =====================================================================
const RO = (n, q, a, why, real) => fill("Sắp xếp thành câu: " + q, a, why, real ? W10 + " · Ex6." + n : "Đề mới", { g: "tinhmat" });
const A6 = [
  RO(20, "Lisa / at / was / the park / with / her friends / yesterday /./", V("Lisa was at the park with her friends yesterday."), "Chủ ngữ + was + nơi chốn + với ai + yesterday. Cô chấm ✓.", true),
  RO(21, "to / last Sunday / school / Jim / didn't / go /./", N("Jim didn't go to school last Sunday."), "Jim + didn't + go (nguyên mẫu) + to school + last Sunday. Cô chấm ✓.", true),
  RO(22, "helped / I / last Friday / in / my dad / the kitchen /./", V("I helped my dad in the kitchen last Friday."), "I + helped + my dad + in the kitchen + last Friday. Cô chấm ✓.", true),
  fill("All of the planets in the solar system travel around the ___ .   (1 từ trong bài)", ["Sun"], "Trong bài: All of the planets … move around the Sun. Cô chấm ✓.", W10 + " · Ex7.23", { g: "tinhmat", ctx: PLANETS }),
  fill("Mercury is the ___ planet.   (1 từ trong bài)", ["smallest"], "Trong bài: The smallest planet is Mercury. Cô chấm ✓.", W10 + " · Ex7.24", { g: "tinhmat", ctx: PLANETS }),
  fill("Jupiter is the ___ planet.   (1 từ trong bài)", ["biggest"], "Trong bài: the biggest is Jupiter. (big → biggest: gấp đôi g.) Cô chấm ✓.", W10 + " · Ex7.25", { g: "tinhmat", ctx: PLANETS })
];
A6.forEach(it => it.real = true);
const PQ = (q, a, why, x) => fill(q, a, why, "Đề mới · đọc hiểu", Object.assign({ g: "tinhmat", ctx: PLANETS }, x || {}));
const B6 = [
  RO(0, "yesterday / Tom / his grandma / visited /./", V("Tom visited his grandma yesterday."), "Tom + visited + his grandma + yesterday."),
  RO(0, "didn't / my room / I / clean / last Sunday /./", N("I didn't clean my room last Sunday."), "I + didn't + clean (nguyên mẫu) + my room + last Sunday."),
  RO(0, "was / Anna / the zoo / at / last week /./", V("Anna was at the zoo last week."), "Anna + was + at the zoo + last week."),
  PQ("Venus is the ___ planet.   (1 từ trong bài)", ["hottest"], "Trong bài: Venus is the hottest planet. (hot → hottest: gấp đôi t.)"),
  PQ("Neptune is the ___ planet.   (1 từ trong bài)", ["coldest"], "Trong bài: Neptune is the coldest."),
  PQ("Mercury, Venus, Earth and Mars are called ‘___ planets’.   (1 từ trong bài)", ["terrestrial"], "Trong bài: ‘terrestrial planets’ (hành tinh đất đá).", { sp: true, g: "canthan" }),
  mc("Which planets are ‘gas giants’?", ["Mercury, Venus, Earth and Mars", "Jupiter, Saturn, Uranus and Neptune", "Only Jupiter"], 1, "Trong bài: Jupiter, Saturn, Uranus and Neptune are called ‘gas giants’.", "Đề mới · đọc hiểu", { g: "tinhmat", ctx: PLANETS }),
  mc("Terrestrial planets are mostly made of ___ .", ["gas", "rock and metal", "water"], 1, "Trong bài: They are mostly made of rock and metal.", "Đề mới · đọc hiểu", { g: "tinhmat", ctx: PLANETS }),
  mc("Gas giants have rings.", ["True", "False"], 0, "Trong bài: they are mostly made of gas and they have rings → True. Đọc kỹ.", "Đề mới · đọc hiểu", { g: "tinhmat", ctx: PLANETS }),
  mc("Mercury is the biggest planet.", ["True", "False"], 1, "Mercury là hành tinh NHỎ nhất (smallest); lớn nhất là Jupiter → False. Đọc kỹ.", "Đề mới · đọc hiểu", { g: "tinhmat", ctx: PLANETS }),
  mc("Venus is the coldest planet.", ["True", "False"], 1, "Venus là hottest (nóng nhất); coldest là Neptune → False. Đọc kỹ.", "Đề mới · đọc hiểu", { g: "tinhmat", ctx: PLANETS })
];
const CH6 = chang({ id: "c6", name: "Hệ Mặt Trời", short: "Hành tinh", date: "Tuần 10 · phiếu Week 10 Ex6 + Ex7 (cô ✓)", color: "#ffd166", icon: "star",
  blurb: "Ex6: sắp xếp từ thành câu (was, didn't, helped). Ex7: đọc bài 'The planets in our solar system' và điền 1 từ (Sun, smallest, biggest). Rồi đề mới: hottest, coldest, gas giants, True/False.",
  secs: [["Giống phiếu Week 10 · Ex6 + Ex7", A6, true], ["Đề mới: sắp xếp & đọc hiểu", B6, false]] });

// =====================================================================
// CHẶNG 7 — TỔNG HỢP UNIT 4 (toàn đề mới)
// =====================================================================
const G10 = "Tổng hợp · ";
const A7 = [
  mc("At midday, my shadow is ___ .", ["short", "long", "dark red"], 0, "Giữa trưa Mặt Trời cao nhất → bóng ngắn nhất (short).", G10 + "Mặt Trời & bóng", { g: "thongminh" }),
  mc("In the evening, the Sun is ___ in the sky and my shadow is ___ .", ["low / long", "high / short", "low / short"], 0, "Chiều tối Mặt Trời thấp (low) → bóng dài (long).", G10 + "Mặt Trời & bóng", { g: "thongminh" }),
  fill("The ___ circles around Earth.", ["Moon"], "Mặt Trăng (Moon) quay quanh Trái Đất.", G10 + "vũ trụ", { g: "canthan", sp: true }),
  sp("Từ ghép nghĩa là 'bình minh' (sun + rise):", ["sunrise"], CPN + "sun + rise = sunrise (viết liền).", G10 + "từ ghép", { g: "canthan" }),
  sp("Từ ghép nghĩa là 'hoàng hôn' (sun + set):", ["sunset"], CPN + "sun + set = sunset (viết liền).", G10 + "từ ghép", { g: "canthan" }),
  mc("Chọn MỘT từ ghép:  We saw a rainbow after the rain.", ["saw", "rainbow", "after", "the"], 1, CPN + "rain + bow = rainbow.", G10 + "từ ghép", { g: "tinhmat" }),
  mc("Which word has a long i sound?", ["fly", "dog", "hat"], 0, LI + "fly /flaɪ/.", G10 + "âm i dài", { g: "tinhmat" }),
  sp("Từ có âm i dài nghĩa là 'ánh sáng' (l-i-g-h-t):", ["light"], LI + "light = ánh sáng.", G10 + "âm i dài", { g: "canthan" }),
  mc("Yesterday, my brother ___ at the park.", ["was", "were", "is"], 0, "my brother (1 người) + quá khứ → was.", G10 + "quá khứ", { wasw: [false, "was"], g: "tinhtao" }),
  mc("Yesterday, my friends ___ at the zoo.", ["was", "were", "are"], 1, "my friends (nhiều người) + quá khứ → were.", G10 + "quá khứ", { wasw: [true, "were"], g: "tinhtao" }),
  fill("She ___ (not / play) the piano last night.   Gõ: didn't + động từ", N("didn't play"), "didn't + play (nguyên mẫu): viết đủ cả động từ.", G10 + "didn't"),
  fill("The boys ___ (hop) in the garden yesterday.", ["hopped"], "hop → hopped (gấp đôi p).", G10 + "chính tả -ed", { ed: "hop", g: "canthan" }),
  fill("Mum ___ (study) English last night.", ["studied"], "study → studied (-ied).", G10 + "chính tả -ed", { ed: "study", g: "canthan" }),
  fill("We ___ (enjoy) the sunset yesterday.", ["enjoyed"], "enjoy → enjoyed (giữ y).", G10 + "chính tả -ed", { ed: "enjoy", g: "canthan" }),
  fill("Sắp xếp: she / listened / to music / last night /./", V("She listened to music last night."), "She + listened + to music + last night.", G10 + "sắp xếp", { g: "tinhmat" }),
  mc("Jupiter is the ___ planet in our solar system.", ["biggest", "smallest", "hottest"], 0, "Jupiter lớn nhất (biggest); Mercury nhỏ nhất; Venus nóng nhất.", G10 + "hành tinh", { g: "thongminh" }),
  mc("Our shadows are the shortest at ___ .", ["morning", "midday", "evening"], 1, "Giữa trưa (midday) bóng ngắn nhất.", G10 + "Mặt Trời & bóng", { g: "tinhtao" })
];
const CH7 = chang({ id: "c7", name: "Ngai Vàng Bầu Trời", short: "Tổng hợp", date: "Tuần 10 · toàn đề mới", color: "#b98cff", icon: "crown",
  blurb: "Trộn mọi mảng Unit 4: Mặt Trời & bóng, từ ghép, âm i dài, was/were, didn't + động từ, chính tả -ed, hành tinh. Toàn đề mới — làm sau khi đã quen các chặng trước.",
  secs: [["Mặt Trời, từ ghép, âm i dài", A7.slice(0, 8), false], ["Quá khứ & hành tinh", A7.slice(8), false]] });

const CHANGS = [CH1, CH2, CH3, CH4, CH5, CH6, CH7];
