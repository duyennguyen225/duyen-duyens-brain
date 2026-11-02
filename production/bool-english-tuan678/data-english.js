// DỮ LIỆU GAME "Lâu Đài Tiếng Anh — English Tuần 6-7-8" (Bool, lớp 2CI3, Cambridge Global English Stage 2). Tách khỏi khung trang (index.html).
// NGUỒN (ghi trên từng câu bằng `ref`):
//   Phiếu: W6 19/10 (-ing) · Progression Check Unit 3 20/10 (25/25) · Was/Were 23/10 · Was/Were Questions 27/10 (file W8, đầu phiếu ghi "WEEK 7").
//   Sách: Learner's Book (LB) + Workbook (WB) Cambridge Global English Stage 2 — Unit 3 (tr.LB 50-53, WB 39-50) và Unit 4 (LB 64-71, WB 53-59).
//   Bảng kiến thức tuần 8 (26-30/10): English = 4.2 Light and shadow + Past simple (regular verbs).
//   Snapshot: raw/bool/2026-11-02-english-w678-phieu-sach-cam-kien-thuc-tuan8-drive-snapshot.md
// Chặng 1 = Tuần 6 · Chặng 2 = Tuần 7 · Chặng 3 = Tuần 8 · Chặng 4 = Tổng hợp 3 tuần (toàn đề MỚI).
// Mỗi chặng có 1-2 mục "Giống phiếu/sách" (real) và mục "Đề mới" (đáp án do vault tự soạn, kiểm bằng tools/check-data.js).
// Thuộc tính kiểm máy: ing (động từ gốc → accept[0] kết thúc bằng dạng -ing), ed (→ dạng -ed), wasw ([số nhiều?, "was"|"were"]).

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
// V(s): câu đầy đủ + bản viết tắt (I'm, isn't, wasn't…) — cmp() của khung bỏ dấu câu/HOA nên chỉ cần 2 dạng
const V = s => { const t = s.replace(/\bI am\b/g, "I'm").replace(/\b(He|She|It|That|There) is\b/g, "$1's").replace(/\b(they|we|you|They|We|You) are\b/g, m => m.replace(" are", "'re"))
  .replace(/\bis not\b/g, "isn't").replace(/\bare not\b/g, "aren't").replace(/\bwas not\b/g, "wasn't").replace(/\bwere not\b/g, "weren't").replace(/\bcan not\b/g, "can't").replace(/\bdo not\b/g, "don't");
  return t === s ? [s] : [s, t]; };
const T_ = x => x; // (giữ chỗ cho dễ đọc)

// luật -ing / -ed chỉ dùng để viết lời giải (suy từ đáp án đã gõ tay); bộ kiểm độc lập ở tools/check-data.js
const whyIng = (v, a) => a === v.slice(0, -1) + "ing" ? `${v} tận cùng chữ e câm → bỏ e rồi thêm -ing: ${a}.` : a.length === v.length + 4 ? `${v}: 1 nguyên âm + 1 phụ âm → gấp đôi phụ âm cuối rồi thêm -ing: ${a}.` : `${v} + ing = ${a}.`;
const whyEd = (v, a) => a === v + "d" ? `${v} đã có e → chỉ thêm -d: ${a}.` : a === v.slice(0, -1) + "ied" ? `${v}: phụ âm + y → đổi y thành i rồi thêm -ed: ${a}.` : a.length === v.length + 3 ? `${v}: 1 nguyên âm + 1 phụ âm → gấp đôi phụ âm cuối rồi thêm -ed: ${a}.` : `${v} + ed = ${a}.`;
const spIng = (pairs, ref, x) => pairs.map(p => sp(`Viết dạng -ing của: ${p[0]}`, p[1], p[2] || whyIng(p[0], p[1]), ref, Object.assign({ ing: p[0] }, x || {})));
const spEd = (pairs, ref, x) => pairs.map(p => sp(`Viết dạng quá khứ (past simple) của: ${p[0]}`, p[1], p[2] || whyEd(p[0], p[1]), ref, Object.assign({ ed: p[0] }, x || {})));
const vi = (en, hint) => `Viết bằng tiếng Anh: ${en}`;   // câu hỏi chính tả theo nghĩa tiếng Việt

function chang(o) {
  const items = [], sections = [];
  o.secs.forEach(([name, list, real]) => { const a = items.length; list.forEach(it => { it.real = !!real; items.push(it); }); sections.push([name, a, items.length]); });
  items.forEach((it, i) => { it.n = i + 1; it.id = o.id + "-" + (i + 1); });
  return Object.assign({}, o, { items, sections });
}

// ---------- đoạn văn gốc từ phiếu ----------
const PENG = "What can swim, dive and slide? Penguins can! Penguins can move fast. They cannot fly as most other birds do, but they can swim well. They can dive deep into water. Penguins can swim faster than people can. Penguins can move fast in ice too. They lay on the ice and push with their feet and wings. They can slide fast on their bellies.";
const HILL = "Hilltown 50 years ago (tranh trong phiếu — vault mô tả lại từ đáp án cô chấm): có ice cream shop, có flowers, có vài cây (không phải “a lot of trees”). KHÔNG có train station, KHÔNG có restaurant.";
const MUS = {
  bus: "The bus ride was long, but the children weren't bored. They were happy and noisy on the bus.",
  wea: "The weather outside wasn't nice — it was very cloudy and cold. But inside, it was warm and bright.",
  din: "First, the students were in the dinosaur room. The dinosaur bones weren't small; they were huge! Sam was scared, but his friends were brave.",
  toy: "Next, they were in the ancient toys room. The old wooden dolls weren't new, but they were very pretty. Anna was tired by lunchtime, so she wasn't able to run around, but she was happy to sit and eat her sandwich."
};
const P6 = "Phiếu W6 19/10 · Ex 1", P6b = "Phiếu W6 19/10 · Ex 2";
const P7 = "Phiếu Progression Check 20/10", P7w = "Phiếu Was/Were 23/10", P8 = "Phiếu Was/Were Questions 27/10";

// =====================================================================
// CHẶNG 1 — TUẦN 6 : V-ing / Present continuous
// =====================================================================
const A1 = [];
const SHEET6 = [["fly", "flying"], ["swim", "swimming"], ["ride", "riding"], ["sing", "singing"], ["skip", "skipping"], ["read", "reading"], ["write", "writing"],
  ["study", "studying", "Cô đã sửa lỗi này của Bool: Bool viết “studies” (dạng he/she của hiện tại đơn). Khi thêm -ing, GIỮ NGUYÊN chữ y: study → studying."],
  ["watch", "watching"], ["cook", "cooking"], ["run", "running"], ["sleep", "sleeping"], ["drink", "drinking"],
  ["eat", "eating", "Cô đã sửa lỗi này của Bool: Bool viết “eatting” (gấp đôi t). Eat có 2 nguyên âm (ea) + 1 phụ âm → KHÔNG gấp đôi: eating."],
  ["dance", "dancing"]];
A1.push(...spIng(SHEET6, P6));
A1.push(fill("Look and answer: What are you doing?  (Hình: 🏊 bạn đang bơi)", V("I am swimming."), "Trả lời: I am + động từ-ing. Bool đã làm đúng câu này trên phiếu.", P6b));
A1.push(fill("(play)  They are ___ football.", ["playing"], "play + ing = playing (y sau nguyên âm a → giữ y).", "WB tr.44 · Ex 1a", { ing: "play" }));
A1.push(fill("(ride)  They are ___ bikes.", ["riding"], "ride tận cùng e câm → bỏ e: riding.", "WB tr.44 · Ex 1/2a", { ing: "ride" }));
A1.push(...spIng([["wave", "waving"], ["rip", "ripping"], ["cut", "cutting"], ["kick", "kicking"], ["climb", "climbing"], ["win", "winning"], ["balance", "balancing"], ["hop", "hopping"]], "LB tr.52-53 · Language detective + Ex 3 (School field day)"));
A1.push(fill("(fold)  She's ___ it.  (gấp tờ giấy)", ["folding"], "fold + ing = folding.", "LB tr.52 · Ex 1", { ing: "fold" }));
A1.push(mc("Partner A is cutting paper. Partner B asks: “___ you cutting the paper?”", ["Are", "Is", "Am"], 0, "Với “you” dùng “are”: Are you cutting the paper?", "LB tr.52 · Ex 2"));
A1.push(fill("Are you cutting the paper?  Trả lời NO (đầy đủ): ", ["No, I'm not", "No, I am not"], "Câu trả lời ngắn phủ định: No, I'm not.", "LB tr.52 · Ex 2"));

const B1 = [];
B1.push(...spIng([["jump", "jumping"], ["make", "making"], ["sit", "sitting"], ["clap", "clapping"], ["nod", "nodding"], ["shake", "shaking"], ["tap", "tapping"], ["roll", "rolling"], ["bake", "baking"], ["stop", "stopping"]], "Đề mới · -ing (3 luật: bỏ e / gấp đôi / giữ nguyên)"));
B1.push(...spIng([["try", "trying"], ["copy", "copying"], ["cry", "crying"], ["carry", "carrying"]], "Đề mới · giống lỗi “studying” của Bool", { g: "thongminh" }).map(it => { it.why += " (cô đã sửa lỗi dạng này của Bool: không đổi y thành ies/ied khi thêm -ing)."; return it; }));
B1.push(...spIng([["meet", "meeting"], ["feed", "feeding"], ["keep", "keeping"], ["read", "reading"]], "Đề mới · giống lỗi “eatting” của Bool", { g: "thongminh" }).map(it => { it.why += " (2 nguyên âm đứng trước → KHÔNG gấp đôi — cô đã sửa lỗi dạng này của Bool)."; return it; }));
B1.push(mc("Which is correct?  She is ___ lunch.", ["eating", "eatting", "eatin"], 0, "eat → eating. Không gấp đôi t (cô đã sửa lỗi “eatting”).", "Đề mới"));
B1.push(mc("Which is correct?  He is ___ for the test.", ["studying", "studies", "studing"], 0, "He is + studying. “studies” dùng cho hiện tại đơn (He studies every day), không đi với is.", "Đề mới"));
B1.push(mc("Which is correct?  They are ___ in the park.", ["running", "runing", "runnning"], 0, "run: 1 nguyên âm + 1 phụ âm → gấp đôi n: running.", "Đề mới"));
B1.push(mc("Which is correct?  We are ___ at the party.", ["dancing", "danceing", "dancng"], 0, "dance bỏ e rồi + ing = dancing.", "Đề mới"));
[["Tom (swim)", "is swimming", "in the pool now."], ["The birds (fly)", "are flying", "in the sky."], ["Mum (cook)", "is cooking", "dinner."], ["I (write)", "am writing", "a letter."],
 ["The boys (run)", "are running", "in the park."], ["She (study)", "is studying", "English."]].forEach(a =>
  B1.push(fill(`${a[0]} ___ ${a[2]}  (viết am/is/are + động từ-ing)`, [a[1], `${a[0].split(" (")[0]} ${a[1]}`], `${a[1]}: be (am/is/are) + động từ-ing.`, "Đề mới", { ingS: a[1] })));
B1.push(mc("I ___ reading a book.", ["am", "is", "are"], 0, "I đi với am.", "Đề mới"));
B1.push(mc("My sister ___ singing.", ["is", "am", "are"], 0, "Một người (she) → is.", "Đề mới"));
B1.push(mc("The children ___ sleeping.", ["are", "is", "am"], 0, "Nhiều người → are.", "Đề mới"));
B1.push(fill("What is he doing?  (Hình: 🚴 bạn nam đang đạp xe)", [].concat(V("He is riding a bike."), V("He is cycling.")), "He is + riding. (ride → riding; cycle → cycling như ví dụ của cô).", "Đề mới"));
B1.push(fill("What is she doing?  (Hình: 📖 bạn nữ đang đọc sách)", V("She is reading a book."), "She is reading. read + ing, không gấp đôi.", "Đề mới"));
B1.push(fill("What are they doing?  (Hình: 💃 hai bạn đang nhảy múa)", V("They are dancing."), "They are dancing.", "Đề mới"));

const CH1 = chang({ id: "c1", name: "Cổng Động Từ -ing", short: "Tuần 6", date: "Tuần 6 · phiếu 19/10 + sách Unit 3.4", color: "#ff3fa4", icon: "gem",
  blurb: "Ôn lại đúng phiếu Week 6 (15 động từ -ing + câu What are you doing?) và bài sách 3.4, rồi đề mới nhắm trúng 2 lỗi cô sửa: studying (không đổi y) và eating (không gấp đôi t).",
  secs: [["Giống phiếu & sách Tuần 6", A1, true], ["Đề mới: -ing và am/is/are", B1, false]] });

// =====================================================================
// CHẶNG 2 — TUẦN 7 : Unit 3 Progression Check + Was/Were
// =====================================================================
const A2 = [];
A2.push(fill("Jenny is ___ off the ladder. (fall)", ["falling"], "fall + ing = falling.", P7 + " · I.2", { ing: "fall", g: "canthan" }));
A2.push(fill("Tom and Liam are ___ their hands. (clap)", ["clapping"], "clap: 1 nguyên âm + 1 phụ âm → gấp đôi p: clapping.", P7 + " · I.3", { ing: "clap", g: "canthan" }));
A2.push(fill("Ms. Rachel is ___ her hand. (wave)", ["waving"], "wave bỏ e: waving.", P7 + " · I.4", { ing: "wave", g: "canthan" }));
A2.push(fill("Camomile is ___ . (run)", ["running"], "run → running.", P7 + " · I.1", { ing: "run", g: "canthan" }));
A2.push(fill("Nick is ___ on one foot. (stand)", ["standing"], "stand + ing = standing (stand có 2 phụ âm cuối → không gấp đôi).", P7 + " · I.5", { ing: "stand", g: "canthan" }));
A2.push(mc("An ostrich can walk and run fast, ___ it can't fly.", ["and", "but", "or"], 1, "“but” nối hai ý trái ngược (chạy nhanh NHƯNG không bay).", P7 + " · II.1"));
A2.push(mc("Today, the weather is windy ___ cold.", ["and", "but", "or"], 0, "“and” nối hai ý cùng loại (gió VÀ lạnh).", P7 + " · II.2"));
A2.push(mc("My brother doesn't like cherries ___ oranges.", ["and", "but", "or"], 2, "Câu phủ định nối 2 thứ → “or” (không thích cherries HOẶC oranges).", P7 + " · II.3"));
A2.push(mc("___ birds can swim.", ["All", "Most", "Some"], 2, "Chỉ MỘT SỐ loài chim biết bơi (penguin, duck…) → Some.", P7 + " · III.1"));
A2.push(mc("I can shake my head and ___ on one foot.", ["hop", "shake", "wave"], 0, "hop = nhảy lò cò trên một chân.", P7 + " · III.2"));
A2.push(mc("When I am sick, I feel ___ .", ["confused", "tired", "happy"], 1, "Khi ốm ta thấy mệt: tired.", P7 + " · III.3"));
A2.push(mc("All female birds lay eggs and have ___ .", ["feathers", "fur", "hair"], 0, "Chim có LÔNG VŨ (feathers). Cô đã sửa lỗi này của Bool: Bool chọn fur.", P7 + " · III.4 (lỗi thật)"));
A2.push(mc("Odd one out.", ["carrots", "juice", "cheese"], 1, "carrots và cheese là thức ăn; juice là đồ uống → juice là từ khác loại.", P7 + " · III.5"));
A2.push(mc("There ___ some oranges.", ["are", "is", "am"], 0, "oranges là số nhiều → There are. Cô đã sửa lỗi này của Bool: Bool chọn is.", P7 + " · III.6 (lỗi thật)"));
A2.push(fill("I am ___ at the party.  (chọn từ: dancing / Are / Can / does / can't)", ["dancing"], "I am + động từ-ing → dancing.", P7 + " · IV.1"));
A2.push(fill("___ you ride a bike?  (chọn từ: dancing / Are / Can / does / can't)", ["Can"], "Hỏi về khả năng: Can you…?", P7 + " · IV.2"));
A2.push(fill("Alex ___ play football, but I can.  (chọn từ: dancing / Are / Can / does / can't)", ["can't", "cant"], "“but I can” → vế đầu phủ định: Alex can't…", P7 + " · IV.3"));
A2.push(fill("(Mr Lucas is playing basketball.)  Henry ___ .  (Hình: 🏃 Henry đang chạy)", ["is running", "Henry is running"], "Henry is running.", P7 + " · V.1", { ingS: "is running" }));
A2.push(sp("Olivia is ___ TV. (watch + ing, chú ý có chữ T!)", "watching", "watching có chữ t. Bool viết “waching” thiếu t — cô chưa trừ nhưng sẽ trừ ở bài thi!", P7 + " · V.2 (chính tả)", { ing: "watch" }));
A2.push(fill("Olivia ___ TV.  (Hình: 📺 bạn nữ đang xem tivi) Viết đủ is + động từ-ing", ["is watching", "Olivia is watching TV"], "Olivia is watching TV.", P7 + " · V.2", { ingS: "is watching" }));
const PEGS = [["Penguins can fly fast.", 1, "Trong bài: They cannot fly → sai."], ["Penguins can't move fast.", 1, "Trong bài: Penguins can move fast → sai."],
  ["Penguins can dive into water.", 0, "Trong bài: They can dive deep into water → đúng."], ["Penguins can use feet and wings to push themselves.", 0, "Trong bài: push with their feet and wings → đúng."]];
PEGS.forEach((a, i) => A2.push(mc(a[0], ["True (T)", "False (F)"], a[1], a[2], P7 + " · VI." + (i + 1), { ctx: PENG })));
A2.push(fill("Sắp xếp thành câu: don't / nests / . / build / fly / or / Penguins", V("Penguins don't fly or build nests."), "Penguins don't fly or build nests.", P7 + " · VII.1"));
A2.push(fill("Sắp xếp thành câu: Are / excited / they / unhappy / or / ?", ["Are they excited or unhappy"], "Câu hỏi bắt đầu bằng Are: Are they excited or unhappy?", P7 + " · VII.2"));
// phiếu was/were 23/10
[["I", "was", "was", "I was in my grandmother's house last night."], ["He", "was", "was", "He was in the garden to water the flower."], ["we", "were", "were", "Last year, we were in England."],
 ["They", "were", "were", "They were out with their friends last Saturday."], ["It", "was", "was", "It was sunny all day last week."]].forEach((a, i) =>
  A2.push(mc(a[3].replace(a[2], "___").replace(/\bwas\b|\bwere\b/, "___"), ["was", "were"], a[1] === "was" ? 0 : 1, `${a[0]} đi với ${a[1]}.`, P7w + " · I." + (i + 1), { wasw: [a[1] === "were", a[1]] })));
[["He ___ a good student.", "was", false, "He"], ["Dick ___ at the bank yesterday.", "was", false, "Dick", "Cô đã sửa lỗi này của Bool: Bool viết were. Dick là MỘT người → was."], ["Peter and David ___ very sleepy last night.", "were", true, "Peter and David"],
 ["My aunt Lucy ___ at the shopping centre last night.", "was", false, "My aunt Lucy"], ["Uncle Thomas ___ at home the whole weekend.", "was", false, "Uncle Thomas"], ["You ___ very noisy in class yesterday.", "were", true, "You"],
 ["They ___ at school yesterday.", "were", true, "They"], ["Sara ___ at the hospital yesterday afternoon.", "was", false, "Sara"], ["The teacher ___ very cross.", "was", false, "The teacher"]].forEach((a, i) =>
  A2.push(fill(a[0] + "  (was / were)", [a[1]], a[4] || `${a[3]} ${a[2] ? "là nhiều người/you → were" : "là một người/vật → was"}.`, P7w + " · II." + (i + 1), { wasw: [a[2], a[1]], g: "kiennhan" })));
A2.push(fill("My family ___ in Madrid on holidays last summer.  (was / were)", ["were", "was"], "Cô chấm đúng “were” cho câu này (family = cả gia đình nhiều người). Nhận cả was.", P7w + " · II.7"));
A2.push(fill("I ___ at the supermarket yesterday.  (viết cả câu: I … at the supermarket yesterday)", ["I was at the supermarket yesterday"], "I was at the supermarket yesterday.", P7w + " · III.1"));
A2.push(fill("My father and mother ___ at the park last Monday.  (1 từ: was / were)", ["were"], "Cô đã sửa lỗi này của Bool: Bool viết “were go to the park”. Sau was/were KHÔNG thêm động từ go — dùng giới từ: were AT the park.", P7w + " · III.2 (lỗi thật)", { wasw: [true, "were"] }));
A2.push(...[["nose", "cái mũi"], ["tummy", "cái bụng"], ["fingers", "các ngón tay"], ["toes", "các ngón chân"], ["feathers", "lông vũ của chim"], ["nests", "những cái tổ"], ["penguin", "chim cánh cụt"], ["ostrich", "đà điểu"]]
  .map(a => sp(vi(a[1]), a[0], `${a[1]} = ${a[0]}.`, "Chính tả · WB tr.39-43 / phiếu Progression Check")));

const B2 = [];
B2.push(mc("___ birds can fly, but penguins and ostriches can't.", ["Most", "All"], 0, "Đa số chim bay được nhưng có ngoại lệ → Most.", "Đề mới"));
B2.push(mc("Every animal needs water. → ___ animals need water.", ["All", "Some", "Most"], 0, "Mọi loài vật đều cần nước → All.", "Đề mới (WB 3.3)"));
B2.push(mc("___ birds build nests. (penguins don't, but nearly all other birds do)", ["Most", "All"], 0, "Đa số chim làm tổ (sách WB 3.3: Most birds build nests).", "Đề mới (WB 3.3)"));
B2.push(mc("I like apples ___ bananas.", ["and", "but", "or"], 0, "Thích cả hai → and.", "Đề mới"));
B2.push(mc("Do you want milk ___ juice?", ["or", "and", "but"], 0, "Hỏi lựa chọn → or.", "Đề mới"));
B2.push(mc("A frog can jump, ___ it can't fly.", ["but", "and", "or"], 0, "Hai ý trái ngược → but.", "Đề mới"));
B2.push(fill("A penguin has wings, but it ___ fly.  (can / can't)", ["can't", "cant", "cannot"], "Penguin không bay được → can't.", "Đề mới"));
B2.push(fill("Can fish swim?  Trả lời đầy đủ: Yes, …", V("Yes, they can."), "Yes, they can.", "Đề mới"));
B2.push(fill("Can a turtle fly?  Trả lời đầy đủ: No, …", ["No, it can't", "No, it cannot"], "No, it can't.", "Đề mới"));
B2.push(mc("There ___ a banana on the table.", ["is", "are", "am"], 0, "Một quả → There is.", "Đề mới", { }));
B2.push(mc("There ___ two birds in the tree.", ["are", "is", "am"], 0, "Hai con → There are.", "Đề mới"));
B2.push(mc("There ___ some carrots in the bag.", ["are", "is", "am"], 0, "carrots số nhiều → are (giống lỗi “There is some oranges” của Bool).", "Đề mới"));
B2.push(mc("There ___ some apples in the box.", ["are", "is", "am"], 0, "apples số nhiều → are.", "Đề mới"));
B2.push(mc("Odd one out.", ["milk", "apples", "cheese"], 1, "milk và cheese là sữa/đồ làm từ sữa; apples là trái cây.", "Đề mới", { g: "thongminh" }));
B2.push(mc("Birds have ___ .", ["feathers", "fur", "scales"], 0, "Chim có feathers (cô đã sửa lỗi “fur” của Bool).", "Đề mới"));
B2.push(fill("Birds have wings and ___ . (feathers / fur)", ["feathers"], "Birds have wings and feathers. Không phải fur.", "Đề mới", { g: "canthan", sp: true }));
B2.push(mc("A penguin is a bird. It has ___ .", ["feathers", "fur", "hair"], 0, "Penguin là chim → feathers.", "Đề mới"));
[["Anna", "was", false, "Anna", "at the library yesterday."], ["My dad", "was", false, "My dad", "at work last night."], ["Dick and Sam", "were", true, "Dick and Sam", "at the zoo last Sunday."],
 ["The bank", "was", false, "The bank", "closed yesterday."], ["Mr Tom", "was", false, "Mr Tom", "at the bank this morning."], ["We", "were", true, "We", "very happy last Friday."]].forEach(a =>
  B2.push(fill(`${a[0]} ___ ${a[4]}  (was / were)`, [a[1]], `${a[3]} ${a[2] ? "→ nhiều người → were" : "→ một người/vật → was (giống lỗi Dick)"}.`, "Đề mới", { wasw: [a[2], a[1]] })));
B2.push(mc("Which is correct?", ["She was at the library.", "She was go to the library.", "She was goes to the library."], 0, "Sau was/were đi với giới từ (at) — không thêm động từ go (cô đã sửa lỗi “were go to the park”).", "Đề mới"));
B2.push(mc("Which is correct?", ["My parents were at the park.", "My parents were go to the park.", "My parents was at the park."], 0, "My parents (nhiều người) were at the park. Không thêm go.", "Đề mới"));
B2.push(fill("Dịch: Bố mẹ tớ ở nhà hàng tối qua.  (My parents ___ at the restaurant last night.)", ["were", "My parents were at the restaurant last night"], "were + giới từ at.", "Đề mới"));
B2.push(fill("Sắp xếp thành câu: swim / can / Penguins / well / .", V("Penguins can swim well."), "Penguins can swim well.", "Đề mới"));
B2.push(fill("Sắp xếp thành câu: they / Can / swim / ? (chim cánh cụt)", ["Can they swim"], "Câu hỏi bắt đầu bằng Can: Can they swim?", "Đề mới"));
B2.push(fill("Sắp xếp thành câu: was / hot / It / yesterday / .", ["It was hot yesterday"], "It was hot yesterday.", "Đề mới"));

const CH2 = chang({ id: "c2", name: "Sân Khấu Can & Was/Were", short: "Tuần 7", date: "Tuần 7 · phiếu 20/10 + 23/10", color: "#6ec6ff", icon: "star",
  blurb: "Ôn đúng bài kiểm tra Unit 3 (25/25) và phiếu Was/Were, rồi đề mới nhắm trúng các lỗi cô sửa: feathers, There are some…, Dick was, và không thêm “go” sau was/were.",
  secs: [["Giống phiếu Progression Check 20/10", A2.slice(0, 26), true], ["Giống phiếu Was/Were 23/10", A2.slice(26, 43), true], ["Chính tả từ vựng Unit 3", A2.slice(43), true], ["Đề mới: Unit 3 + Was/Were", B2, false]] });

// =====================================================================
// CHẶNG 3 — TUẦN 8 : Was/Were questions + Light and shadow + Past simple (regular)
// =====================================================================
const A3 = [];
const HQ = [["Was there an ice cream shop?", "Yes, there was.", "Yes, there was."], ["Were there flowers?", "Yes, there were.", "Yes, there were."],
  ["Were there a lot of trees?", "No, there weren't.", "Cô đã sửa lỗi này của Bool: Bool viết “Yes, there were”. 50 năm trước KHÔNG có nhiều cây → No, there weren't."], ["Was there a restaurant?", "No, there wasn't.", "No, there wasn't. (Bool làm đúng)."],
  ["Was there a train station?", "No, there wasn't.", "Đây là câu ví dụ của phiếu: No, there wasn't."]];
HQ.forEach((a, i) => A3.push(fill(`Hilltown 50 years ago.  ${a[0]}`, [a[1]], a[2], P8 + " · I." + (i + 1), { ctx: HILL, g: "tinhmat" })));
A3.push(fill("Sắp xếp thành câu hỏi: last / they / Were / the / playground / at / week / ?", ["Were they at the playground last week"], "Were they at the playground last week?", P8 + " · II.1"));
A3.push(fill("Were they at the playground last week?  Trả lời Yes: ", ["Yes, they were"], "Yes, they were.", P8 + " · II.1"));
A3.push(fill("Sắp xếp thành câu hỏi: rainy / it / was / ?", ["Was it rainy"], "Câu hỏi: ĐỘNG TỪ was/were đứng ĐẦU câu: Was it rainy? Cô đã sửa lỗi này của Bool: Bool viết “It was rainy?”.", P8 + " · II.2 (lỗi thật)"));
A3.push(fill("Was it rainy?  Trả lời Yes: ", ["Yes, it was"], "Yes, it was.", P8 + " · II.2"));
A3.push(fill("Sắp xếp thành câu hỏi: Were / excited / they / ?", ["Were they excited"], "Were they excited?", P8 + " · II.3"));
A3.push(fill("Were they excited?  Trả lời Yes: ", ["Yes, they were"], "Yes, they were.", P8 + " · II.3"));
[["Was the bus ride short?", MUS.bus, "No, it wasn't."], ["Were the children bored on the bus?", MUS.bus, "No, they weren't."], ["Was the weather outside nice and sunny?", MUS.wea, "No, it wasn't."],
 ["Were the dinosaur bones huge?", MUS.din, "Yes, they were."], ["Were the old toys new?", MUS.toy, "No, they weren't."]].forEach((a, i) =>
  A3.push(fill(`Đọc rồi trả lời (gõ cả câu): ${a[0]}`, [a[2]], `Đáp án: ${a[2]}`, P8 + " · III." + (i + 1) + " (Museum)", { ctx: a[1], g: "tinhmat" })));
// chính tả từ vựng bảng tuần 8
[["đồng hồ mặt trời", "sundial"], ["đồng hồ điện tử (2 từ: digital …)", "digital clock"], ["đồng hồ kim (2 từ: analogue …)", "analogue clock"], ["đồng hồ đeo tay", "watch"], ["giờ (60 phút)", "hour"],
 ["bầu trời", "sky"], ["những đám mây", "clouds"], ["cái bóng", "shadow"], ["ở phía sau", "behind"], ["bức tranh", "picture"], ["bên ngoài", "outside"], ["ánh sáng", "light"], ["khác nhau", "different"], ["có mây", "cloudy"]]
  .forEach(a => A3.push(sp(vi(a[0]), a[1], `${a[0]} = ${a[1]}.`, "Bảng kiến thức tuần 8 · Vocabulary")));
A3.push(mc("Label: “The Sun is yellow. The ___ are black. The sky is blue. The cloud is grey.”", ["shadows", "sundial", "light"], 0, "Tô đen cái bóng: shadows.", "WB tr.53 · 4.1 Ex 1"));
[["In the morning, is the Sun high or low in the sky?", "low", "Buổi sáng mặt trời thấp (low)."], ["In the morning, is the shadow long or short?", "long", "Mặt trời thấp → bóng DÀI (long)."],
 ["At midday, is the Sun high or low in the sky?", "high", "Giữa trưa mặt trời CAO (high)."], ["At midday, is the shadow long or short?", "short", "Mặt trời cao → bóng NGẮN (short)."]].forEach((a, i) =>
  A3.push(fill(a[0] + "  (gõ 1 từ)", [a[2] ? a[1] : a[1]], a[2], "LB tr.65 · 4.1 Ex 3" + "abcd"[i], { sp: true, g: "canthan" })));
A3.push(mc("A sundial is like a clock. A clock uses ___ to point at the numbers; a sundial uses a ___ .", ["hands / shadow", "shadow / hands", "light / clouds"], 0, "Đồng hồ dùng kim (hands); đồng hồ mặt trời dùng bóng (shadow).", "LB tr.66 · 4.2 Ex 2"));
A3.push(mc("Make a sundial — which step is FIRST?", ["Put a ball of clay on a paper plate.", "Push a pencil into the clay.", "Leave it in a sunny place.", "Mark the shadow in the morning."], 0, "Thứ tự: 1 đặt cục đất sét lên đĩa → 2 cắm bút chì → 3 để chỗ nắng → 4 đánh dấu bóng.", "LB tr.66 / WB tr.54 · 4.2 Ex 3"));
A3.push(mc("Make a sundial — which step is LAST (step 4)?", ["Mark the shadow in the morning and in the afternoon.", "Push a pencil into the clay.", "Put a ball of clay on a paper plate."], 0, "Bước 4: đánh dấu chỗ bóng buổi sáng và buổi chiều.", "LB tr.66 / WB tr.54 · 4.2 Ex 3"));
A3.push(mc("Can you use a sundial on a CLOUDY day?", ["No — there is no Sun, so there is no shadow.", "Yes — a sundial uses clouds.", "Yes — it uses a torch inside."], 0, "Sundial cần bóng của Mặt Trời; ngày nhiều mây không có bóng → không dùng được.", "WB tr.54 · Challenge"));
// past simple regular: bảng tuần 8 + sách
A3.push(...spEd([["study", "studied"], ["play", "played"], ["talk", "talked"], ["chat", "chatted"], ["hurry", "hurried"], ["love", "loved"], ["use", "used"]], "Bảng kiến thức tuần 8 · Past simple (regular verb)"));
A3.push(...spEd([["walk", "walked"], ["watch", "watched"], ["wave", "waved"], ["climb", "climbed"], ["jump", "jumped"]], "LB tr.70-71 · 4.4 / WB tr.58"));
A3.push(fill("They ___ to the park yesterday.  (walk)", ["walked"], "walk + ed = walked. Mẫu của bảng tuần: They walked to the park yesterday.", "Bảng tuần 8 · ví dụ", { ed: "walk" }));
A3.push(fill("I ___ the highest mountain in the world.  (climb)", ["climbed"], "climb + ed = climbed.", "WB tr.58 · 4.4 Ex 1.1", { ed: "climb" }));
A3.push(fill("I ___ football in Brazil.  (play)", ["played"], "play + ed = played.", "WB tr.58 · 4.4 Ex 1.2", { ed: "play" }));
A3.push(fill("I ___ to the astronauts in the spaceship.  (wave)", ["waved"], "wave + d = waved.", "WB tr.58 · 4.4 Ex 1.3", { ed: "wave" }));
A3.push(fill("Did you play football in Brazil?  Trả lời Yes (cả câu: Yes. I … football in Brazil.)", ["Yes, I played football in Brazil", "Yes. I played football in Brazil"], "Yes. I played football in Brazil.", "WB tr.58 · 4.4 Ex 2b"));

const B3 = [];
B3.push(...spEd([["clap", "clapped"], ["stop", "stopped"], ["skip", "skipped"], ["hop", "hopped"]], "Đề mới · past simple (gấp đôi phụ âm)"));
B3.push(...spEd([["bake", "baked"], ["dance", "danced"], ["smile", "smiled"], ["like", "liked"]], "Đề mới · past simple (có e → thêm d)"));
B3.push(...spEd([["carry", "carried"], ["cry", "cried"], ["try", "tried"], ["copy", "copied"]], "Đề mới · past simple (đổi y → ied)", { g: "thongminh" }));
B3.push(...spEd([["help", "helped"], ["want", "wanted"], ["look", "looked"], ["cook", "cooked"]], "Đề mới · past simple (thêm ed)"));
[["Yesterday I ___ with my sister.  (play)", "played"], ["Last night Mum ___ dinner.  (cook)", "cooked"], ["We ___ at the Moon.  (look)", "looked"], ["He ___ to his friend on the phone.  (talk)", "talked"],
 ["Yesterday she ___ English for one hour.  (study)", "studied"], ["The boys ___ to school.  (hurry)", "hurried"]].forEach(a =>
  B3.push(fill(a[0], [a[1]], `Quá khứ của động từ có quy tắc: ${a[1]}.`, "Đề mới", { ed: a[0].match(/\((\w+)\)/)[1] })));
B3.push(mc("Which sentence is about the PAST?", ["I am playing football.", "I played football yesterday.", "I play football."], 1, "yesterday + played → quá khứ.", "Đề mới · now vs in the past (LB tr.71)"));
B3.push(mc("Which sentence is about NOW?", ["She is reading.", "She was at home.", "She walked to school."], 0, "is + động từ-ing = đang xảy ra BÂY GIỜ.", "Đề mới · now vs in the past (LB tr.71)"));
B3.push(mc("Now → In the past:   She is  →  She ___", ["was", "were", "been"], 0, "Bảng LB tr.71: I am → I was; She is → She was; They are → They were.", "LB tr.71 · bảng Now / In the past"));
B3.push(mc("Now → In the past:   They are  →  They ___", ["were", "was", "are"], 0, "They are → They were.", "LB tr.71 · bảng Now / In the past"));
// khu phố mới: lớp học năm ngoái
const CLS = "Lan's classroom LAST YEAR (đề mới của vault): có a big table, two windows, a board. KHÔNG có computer, KHÔNG có carpet.";
[["Was there a computer?", "No, there wasn't."], ["Were there two windows?", "Yes, there were."], ["Was there a board?", "Yes, there was."], ["Were there carpets?", "No, there weren't."], ["Was there a big table?", "Yes, there was."]].forEach(a =>
  B3.push(fill(`${a[0]}  (gõ cả câu trả lời ngắn)`, [a[1]], `Đáp án: ${a[1]} (was dùng với 1 vật, were với nhiều vật).`, "Đề mới (nhắm lỗi “Were there a lot of trees?”)", { ctx: CLS, g: "tinhmat" })));
B3.push(fill("Sắp xếp thành câu hỏi: sunny / was / it / ?", ["Was it sunny"], "Was it sunny? — was đứng đầu.", "Đề mới (nhắm lỗi “It was rainy?”)"));
B3.push(fill("Sắp xếp thành câu hỏi: Was / yesterday / cold / it / ?", ["Was it cold yesterday"], "Was it cold yesterday?", "Đề mới"));
B3.push(fill("Sắp xếp thành câu hỏi: at / Were / you / school / ?", ["Were you at school"], "Were you at school?", "Đề mới"));
B3.push(fill("Sắp xếp thành câu hỏi: tired / Was / he / ?", ["Was he tired"], "Was he tired?", "Đề mới"));
B3.push(mc("The Sun is HIGH in the sky. The shadow is…", ["short", "long", "blue"], 0, "Mặt trời cao → bóng ngắn.", "Đề mới · shadows"));
B3.push(mc("It is the evening. The Sun is LOW. The shadow is…", ["long", "short", "gone at midday"], 0, "Chiều tối mặt trời thấp → bóng dài (WB tr.55 · Ex 5).", "WB tr.55 · 4.2 Ex 5"));
B3.push(mc("Torch experiment: the tape is FAR from the toy. To make the shadow touch the tape, hold the torch…", ["low", "high"], 0, "Cần bóng DÀI → đèn thấp (hint trong sách: does the shadow need to be long or short?).", "LB tr.67 · 4.2 Ex 5 (vault suy theo gợi ý sách)", { g: "thongminh" }));
B3.push(mc("Torch experiment: the tape is CLOSE to the toy. To make the shadow touch the tape, hold the torch…", ["high", "low"], 0, "Cần bóng NGẮN → đèn cao.", "LB tr.67 · 4.2 Ex 5 (vault suy theo gợi ý sách)", { g: "thongminh" }));
B3.push(mc("Outside, the source of light that makes shadows is…", ["the Sun", "the Moon", "a sundial"], 0, "Ngoài trời, nguồn sáng tạo bóng là Mặt Trời (LB tr.67). Trong lớp có thể dùng torch.", "LB tr.67 · 4.2 Ex 4"));

const CH3 = chang({ id: "c3", name: "Tháp Đồng Hồ Mặt Trời", short: "Tuần 8", date: "Tuần 8 · phiếu 27/10 + bảng tuần 8 + sách Unit 4", color: "#ffd166", icon: "crown",
  blurb: "Phiếu Was/Were questions, bài đọc bảo tàng, từ vựng Light and shadow, past simple của động từ có quy tắc (studied, hurried, chatted…). Đề mới nhắm lỗi “Were there a lot of trees?” và “It was rainy?”.",
  secs: [["Giống phiếu 27/10 (Was/Were questions)", A3.slice(0, 16), true], ["Từ vựng & Light and shadow (bảng tuần + sách)", A3.slice(16, 39), true], ["Past simple có quy tắc (bảng tuần + sách)", A3.slice(39), true], ["Đề mới: Tuần 8", B3, false]] });

// =====================================================================
// CHẶNG 4 — TỔNG HỢP TUẦN 6 + 7 + 8 (toàn đề mới)
// =====================================================================
const C4a = [], C4b = [], C4c = [], C4d = [];
// chính tả tổng hợp
[["đang đạp xe — dạng -ing của cycle", "cycling"], ["đà điểu", "ostrich"], ["lông vũ", "feathers"], ["đồng hồ mặt trời", "sundial"], ["cái bóng", "shadow"], ["bầu trời", "sky"], ["ánh sáng", "light"], ["bên ngoài", "outside"]]
  .forEach(a => C4a.push(sp(vi(a[0]), a[1], `${a[0]} = ${a[1]}.`, "Tổng hợp · chính tả")));
C4a.push(...spIng([["study", "studying"], ["eat", "eating"], ["swim", "swimming"], ["make", "making"], ["fly", "flying"]], "Tổng hợp · -ing (hai lỗi cũ: studying, eating)").map(it => { it.q = it.q; return it; }));
C4a.push(...spEd([["study", "studied"], ["chat", "chatted"], ["love", "loved"], ["hurry", "hurried"], ["play", "played"]], "Tổng hợp · past simple"));
// chọn đúng dạng
const FORM = [
  ["Right now, my brother ___ his homework.", ["is doing", "was doing", "did"], 0, "right now → is + V-ing.", "Tổng hợp · now"],
  ["Yesterday, my brother ___ at the park.", ["was", "is", "were"], 0, "yesterday → quá khứ; brother 1 người → was.", "Tổng hợp · was/were"],
  ["Yesterday, my friends ___ at the park.", ["were", "was", "are"], 0, "friends nhiều người → were.", "Tổng hợp · was/were"],
  ["Yesterday, we ___ to the park.", ["walked", "walk", "are walking"], 0, "yesterday + động từ có quy tắc → walked.", "Tổng hợp · past simple"],
  ["Look! The cat ___ .", ["is sleeping", "was sleeping", "slept"], 0, "Look! (đang xảy ra) → is sleeping.", "Tổng hợp · now"],
  ["Last night, Mum ___ very tired.", ["was", "were", "is"], 0, "Mum 1 người → was.", "Tổng hợp · was/were"],
  ["___ there a lot of trees in the park last year?", ["Were", "Was", "Is"], 0, "trees nhiều → Were there…?", "Tổng hợp · there was/were"],
  ["___ it sunny yesterday?", ["Was", "Were", "It was"], 0, "Câu hỏi: Was ở đầu → Was it sunny?", "Tổng hợp · câu hỏi"],
  ["I can swim, ___ I can't fly.", ["but", "and", "or"], 0, "Hai ý trái ngược → but.", "Tổng hợp · conjunctions"],
  ["Do you like tea ___ coffee?", ["or", "and", "but"], 0, "Hỏi lựa chọn → or.", "Tổng hợp · conjunctions"],
  ["___ birds can swim: penguins and ducks can, but eagles can't.", ["Some", "All", "Most"], 0, "Chỉ một vài loài chim biết bơi → Some (giống câu “Some birds can swim” của phiếu Tuần 7).", "Tổng hợp · quantifiers", { g: "thongminh" }],
  ["There ___ some feathers on the ground.", ["are", "is", "am"], 0, "feathers nhiều → There are.", "Tổng hợp · there are"]
];
FORM.forEach(a => C4b.push(mc(a[0], a[1], a[2], a[3], a[4], a[5])));
[["Yesterday my friends (play) ___ football.", "played"], ["Last week they (study) ___ for the test.", "studied"], ["Now the girls (dance) ___ .", "are dancing"], ["Look! The boy (eat) ___ an apple.", "is eating"],
 ["Last Sunday, we (visit) ___ the museum.", "visited"], ["Yesterday I (chat) ___ with my friends.", "chatted"]].forEach(a =>
  C4b.push(fill(a[0], [a[1]], `${a[1]}.`, "Tổng hợp · chia động từ", /\(([a-z]+)\)/.test(a[0]) && a[1].endsWith("ed") ? { ed: a[0].match(/\(([a-z]+)\)/)[1] } : { ingS: a[1] })));
[["Dick and Sam", "were"], ["My uncle", "was"], ["Sara and I", "were"], ["The dog", "was"]].forEach(a =>
  C4b.push(fill(`${a[0]} ___ at the zoo yesterday.  (was / were)`, [a[1]], `${a[0]} ${a[1] === "were" ? "(nhiều người) → were" : "(một người/con vật) → was"}.`, "Tổng hợp · was/were", { wasw: [a[1] === "were", a[1]] })));
// câu hỏi + trả lời ngắn
const GAR = "Last year, in Mai's garden: có a tree, some flowers, a swing. KHÔNG có pond, KHÔNG có bench. (đề mới của vault)";
[["Was there a tree?", "Yes, there was."], ["Were there flowers?", "Yes, there were."], ["Was there a pond?", "No, there wasn't."], ["Was there a bench?", "No, there wasn't."], ["Were there two swings?", "No, there weren't."], ["Was there a swing?", "Yes, there was."]].forEach(a =>
  C4c.push(fill(`${a[0]}  (gõ cả câu trả lời ngắn)`, [a[1]], `Đáp án: ${a[1]}`, "Tổng hợp · there was/were", { ctx: GAR, g: "tinhmat" })));
C4c.push(fill("Sắp xếp thành câu hỏi: yesterday / Were / happy / they / ?", ["Were they happy yesterday"], "Were they happy yesterday?", "Tổng hợp · câu hỏi"));
C4c.push(fill("Sắp xếp thành câu hỏi: your / Was / sad / mum / ?", ["Was your mum sad"], "Was your mum sad?", "Tổng hợp · câu hỏi"));
C4c.push(fill("Sắp xếp thành câu: playing / are / The / football / boys / .", ["The boys are playing football"], "The boys are playing football.", "Tổng hợp · sắp xếp"));
C4c.push(fill("Sắp xếp thành câu: Most / birds / can / fly / , / but / penguins / can't / .", [].concat(V("Most birds can fly, but penguins can't.")), "Most birds can fly, but penguins can't.", "Tổng hợp · nâng cao", { g: "thongminh" }));
// đọc hiểu mini
const READ1 = "Last Saturday, Tom and Anna were at the park. The weather was sunny. They played football and walked by the lake. Tom was tired, but Anna was happy. In the afternoon, they were at home. Now Tom is studying and Anna is reading.";
[["Where were Tom and Anna last Saturday?", ["At the park", "They were at the park", "at the park"], "They were at the park."], ["Was the weather rainy?", ["No, it wasn't"], "Bài ghi: The weather was sunny → No, it wasn't."],
 ["Were Tom and Anna at home in the afternoon?", ["Yes, they were"], "Bài ghi: In the afternoon, they were at home → Yes, they were."], ["What is Tom doing now?", ["He is studying", "He's studying", "Tom is studying", "studying"], "Now Tom is studying."],
 ["Was Anna tired?", ["No, she wasn't"], "Anna was happy → No, she wasn't."]].forEach(a =>
  C4d.push(fill(`Đọc và trả lời: ${a[0]}`, a[1], a[2], "Tổng hợp · đọc hiểu", { ctx: READ1, g: "tinhmat" })));
C4d.push(mc("Odd one out: sundial / digital clock / watch / penguin", ["sundial", "digital clock", "watch", "penguin"], 3, "sundial, digital clock, watch đều dùng để xem giờ; penguin là con chim.", "Tổng hợp · suy luận", { g: "thongminh" }));
C4d.push(mc("A sundial shows the time with…", ["a shadow", "a battery", "wings"], 0, "Sundial dùng bóng của Mặt Trời.", "Tổng hợp · suy luận (Tuần 8)", { g: "thongminh" }));
C4d.push(mc("Penguins can swim fast. They can slide on the ice. Which sentence is TRUE?", ["Penguins can't fly.", "Penguins can fly fast.", "Penguins can't swim."], 0, "Bài đọc Tuần 7: They cannot fly… → Penguins can't fly.", "Tổng hợp · suy luận (Tuần 7)", { ctx: PENG, g: "thongminh" }));
C4d.push(mc("Which is correct?", ["Last night I was at my grandmother's house.", "Last night I were at my grandmother's house.", "Last night I was go to my grandmother's house."], 0, "I + was; sau was không thêm go.", "Tổng hợp · lỗi thật", { g: "thongminh" }));
C4d.push(mc("Which is correct?", ["They are studying English.", "They are studies English.", "They are studing English."], 0, "are + studying (giữ y).", "Tổng hợp · lỗi thật (studying)", { g: "thongminh" }));
C4d.push(mc("Which is correct?", ["He is eating a sandwich.", "He is eatting a sandwich.", "He is eatin a sandwich."], 0, "eating — không gấp đôi t.", "Tổng hợp · lỗi thật (eating)", { g: "thongminh" }));

const CH4 = chang({ id: "c4", name: "Ngai Vàng Tổng Hợp", short: "Tổng hợp", date: "Tuần 6 + 7 + 8 · toàn đề mới", color: "#b98cff", icon: "crown",
  blurb: "Trộn cả ba tuần: -ing, was/were, past simple, there was/were, conjunctions, shadow, đọc hiểu. Toàn đề mới, có vài câu suy luận nhẹ (vẫn trong chương trình). Làm sau khi đã quen 3 chặng tuần.",
  secs: [["Chính tả & dạng từ (6-7-8)", C4a, false], ["Chọn đúng & chia động từ", C4b, false], ["Câu hỏi, trả lời ngắn, sắp xếp", C4c, false], ["Đọc hiểu & suy luận", C4d, false]] });

const CHANGS = [CH1, CH2, CH3, CH4];
