// DỮ LIỆU GAME "Hành Trình Ngân Hà HK1" — English 5CI8, ôn HK1 Cambridge (Global English), Bit.
// NGUỒN: raw/bit/2026-11-19-eng-5ci8-tuan8-va-on-hk1-drive-snapshot.md (phiếu Week 8 cô chấm 46/50, Vocabulary Reviewer, Grammar Review, Kiến thức tuần)
//        raw/bit/2026-11-17-cambridge-hk1-thong-bao-noi-dung-on-tap-drive-snapshot.md (thông báo 13/11: câu ví dụ ngữ pháp + danh sách từ vựng thi).
// Nhãn nguồn trên từng câu (trường `src`):
//   "gr"  = câu/ví dụ cô đưa (Grammar Review, thông báo HK1, bảng Kiến thức tuần) — có trường `full` = nguyên câu đúng; tools/check-data.js tìm lại `full` trong raw
//   "w8"  = câu của phiếu Week 8 (pid), đáp án theo phiếu cô chấm
//   "own" = câu MỚI vault tự soạn, chỉ dùng cấu trúc có trong Grammar Review (không thêm ngữ pháp ngoài bài)
//   "rv"  = từ vựng + nghĩa chép từ Vocabulary Reviewer (data-vocab.js, check-data đối chiếu từng dòng raw)
//   "vs"  = từ có trong thông báo HK1 nhưng không có trong Reviewer → nghĩa vault tự viết
// Chặng từ vựng do tools/build-vocab.py sinh ra data-vocab.js (VOCAB_UNITS); file này ghép + làm phẳng.

const GEMS = {
  tinhtao:  { name: "Tỉnh Táo",  icon: "compass",   color: "#3fa7f5", why: "đọc kỹ dấu hiệu, chọn đúng thì / cấu trúc" },
  canthan:  { name: "Cẩn Thận",  icon: "telescope", color: "#41d99b", why: "gõ đúng từng chữ: V2, V3, hadn't, would have…" },
  kiennhan: { name: "Kiên Nhẫn", icon: "clock",     color: "#f5c542", why: "viết trọn cả câu, không bỏ trống" },
  sangtao:  { name: "Sáng Tạo",  icon: "puzzle",    color: "#a58bff", why: "phân biệt các loại câu điều kiện / câu ước" },
  benchi:   { name: "Bền Chí",   icon: "flame",     color: "#ff9147", why: "vượt đề tổng hợp nhiều thì" }
};

// ---------- trợ giúp tạo đáp án chấp nhận ----------
const NT = [["didn't", "did not"], ["hadn't", "had not"], ["wouldn't", "would not"], ["couldn't", "could not"], ["weren't", "were not"], ["wasn't", "was not"], ["doesn't", "does not"], ["don't", "do not"], ["won't", "will not"], ["isn't", "is not"]];
function expand(s) { const m = s.match(/\{([^{}]+)\}/); if (!m) return [s]; return m[1].split("|").flatMap(o => expand(s.replace(m[0], o))); }
function acc() { const out = []; [].slice.call(arguments).forEach(s => expand(s).forEach(e => { out.push(e); const alt = NT.reduce((t, p) => t.split(p[0]).join(p[1]), e); if (alt !== e) out.push(alt); })); return out.filter((x, i) => out.indexOf(x) === i); }

const mc = (q, o, c, why, ref, x) => Object.assign({ k: "mc",   g: "tinhtao",  max: 1, q, o, c, why, ref }, x || {});
const fw = (q, accept, why, ref, x) => Object.assign({ k: "fill", g: "canthan",  max: 1, q, accept: [].concat(accept), why, ref }, x || {});
const rw = (q, accept, why, ref, x) => Object.assign({ k: "fill", g: "kiennhan", max: 1, q, accept: [].concat(accept), why, ref, hint: "Gõ cả câu (không cần dấu chấm cuối). Hoa-thường không quan trọng." }, x || {});
const GR = t => "Grammar Review cô phát (ôn HK1) — " + t;
const NEW = "Câu mới (cùng cấu trúc Grammar Review)";
const gr = (full) => ({ src: "gr", full });
const own = { src: "own" };

// ---- quy tắc ngắn dùng lại trong lời giải ----
const R_PS = "Quá khứ đơn: động từ thường → V2 (broke, saw, went…); phủ định & câu hỏi → did/didn't + động từ NGUYÊN MẪU; be → was/were.";
const R_PP = "Quá khứ hoàn thành: had + V3. Dùng cho việc xảy ra TRƯỚC một việc quá khứ khác. Mọi chủ ngữ đều dùng had.";
const R_C1 = "Điều kiện loại 1 (có thể xảy ra ở tương lai): If + hiện tại đơn, will/won't + V. Sau if/unless KHÔNG dùng will.";
const R_C2 = "Điều kiện loại 2 (tưởng tượng hiện tại/tương lai): If + quá khứ đơn, would/wouldn't + V. Với be: If I were…";
const R_C3 = "Điều kiện loại 3 (điều đã KHÔNG xảy ra ở quá khứ): If + had + V3, would/wouldn't have + V3.";
const R_W = "WISH: hiện tại → wish + quá khứ đơn (be → were); khả năng → could + V; muốn người/việc khác đổi (phàn nàn) → would + V; hối tiếc quá khứ → had/hadn't + V3.";

// =====================================================================
// A. NGỮ PHÁP THEO TỪNG THÌ
// =====================================================================
// ---- G1 Quá khứ đơn ----
const G1 = [
  fw("I (break) ___ my leg last week.", "broke", "'last week' → quá khứ đơn; break là bất quy tắc: broke (không phải breaked / broken). " + R_PS, GR("Past Simple"), gr("I broke my leg last week.")),
  fw("My grandfather (visit) ___ Paris three times when he was alive.", "visited", "'when he was alive' = đã qua → visited (V-ed). " + R_PS, GR("Past Simple"), gr("My grandfather visited Paris three times when he was alive.")),
  mc("I visited the museum yesterday. We ___ a statue.", ["saw", "seen", "see"], 0, "see là bất quy tắc: saw (V2). 'seen' là V3, chỉ đi sau had/have.", GR("Past Simple"), gr("We saw a statue.")),
  fw("We (not / see) ___ a mummy.", acc("didn't see"), "Phủ định quá khứ: didn't + động từ NGUYÊN MẪU (see), không phải didn't saw. " + R_PS, GR("Past Simple"), gr("We didn't see a mummy.")),
  mc("___ you go to the museum yesterday?", ["Did", "Do", "Were"], 0, "Câu hỏi quá khứ với động từ thường: Did + chủ ngữ + động từ nguyên mẫu.", GR("Past Simple"), gr("Did you go to the museum?")),
  fw("Did you go to the museum? — No, I ___.", acc("didn't"), "Trả lời ngắn: Yes, I did. / No, I didn't.", GR("Past Simple"), gr("No, I didn't.")),
  mc("I ___ tired. They ___ tired.", ["was / weren't", "were / weren't", "was / wasn't"], 0, "was đi với I/he/she/it; were đi với you/we/they.", GR("was/were"), gr("I was tired. They weren't tired.")),
  fw("___ you tired? (câu hỏi với be, quá khứ)", "Were", "Câu hỏi với be: Was/Were + chủ ngữ…? You → Were.", GR("was/were"), gr("Were you tired?")),
  fw("Last night my brother (go) ___ to bed at nine.", "went", "go → went (bất quy tắc). 'Last night' = quá khứ.", NEW, own),
  fw("My grandad (ride) ___ his bike to work.", "rode", "ride → rode (bất quy tắc).", "Kiến thức tuần W1 Aug: Review regular and irregular verbs", gr("My grandad rode his bike to work.")),
  mc("Chọn câu ĐÚNG:", ["She didn't go to school yesterday.", "She didn't went to school yesterday.", "She not go to school yesterday."], 0, "Sau didn't là động từ nguyên mẫu (go). Lỗi hay gặp: didn't + V2.", NEW, own),
  fw("He (live) ___ in a wooden house.", "lived", "Động từ có quy tắc: live → lived (đã có e, chỉ thêm d).", "Kiến thức tuần W1 Aug", gr("He lived in a wooden house.")),
  fw("Sửa lỗi: Two days ago we visit a pyramid. → Two days ago we ___ a pyramid.", "visited", "'Two days ago' → quá khứ đơn: visited.", NEW, own),
  fw("Hỏi lại: She ate breakfast at seven. → ___ breakfast at seven? (gõ 3 từ)", acc("Did she eat"), "Câu hỏi: Did + she + eat (nguyên mẫu, không phải ate).", NEW, own),
  mc("Cụm từ nào thường đi với QUÁ KHỨ ĐƠN?", ["two days ago", "for the last two days", "by now"], 0, "Cô ghi: yesterday, last week, two days ago là dấu hiệu quá khứ đơn.", GR("Past Simple"), own),
  fw("The Romans (build) ___ aqueducts to bring water into the city.", "built", "build → built (bất quy tắc). Câu lấy ý từ bài đọc Roman baths (Week 8).", NEW, own),
  fw("The mummy (not / be) ___ in the museum yesterday.", acc("wasn't"), "be quá khứ, chủ ngữ số ít → wasn't.", NEW, own),
  fw("They (not / go) ___ to Rome last summer.", acc("didn't go"), "didn't + go (nguyên mẫu).", NEW, own)
];

// ---- G2 Cách đọc đuôi -ed ----
const PERM = [["/t/", "/d/", "/id/"], ["/d/", "/id/", "/t/"], ["/id/", "/t/", "/d/"]];
const EDW = [
  ["helped", "t", "help → /p/ (không rung)"], ["played", "d", "play → âm nguyên âm (rung)"], ["wanted", "id", "want → /t/"],
  ["walked", "t", "walk → /k/ (không rung)"], ["called", "d", "call → /l/ (rung)"], ["visited", "id", "visit → /t/"],
  ["laughed", "t", "laugh → /f/ (không rung)"], ["rubbed", "d", "rub → /b/ (rung)"], ["needed", "id", "need → /d/"],
  ["missed", "t", "miss → /s/ (không rung)"], ["seemed", "d", "seem → /m/ (rung)"], ["ended", "id", "end → /d/"],
  ["washed", "t", "wash → /ʃ/ (không rung)"], ["planned", "d", "plan → /n/ (rung)"], ["started", "id", "start → /t/"],
  ["watched", "t", "watch → /tʃ/ (không rung)"], ["dreamed", "d", "dream → /m/ (rung)"], ["suited", "id", "suit → /t/"]
];
const RULE_ED = { t: "âm cuối KHÔNG rung (trừ /t/) → -ed đọc /t/", d: "âm cuối RUNG (trừ /d/) → -ed đọc /d/", id: "âm cuối là /t/ hoặc /d/ → -ed đọc /id/ (thêm 1 âm tiết)" };
const G2 = EDW.map(([w, a, b], i) => {
  const p = PERM[(i % 3 + Math.floor(i / 3)) % 3], s = "/" + a + "/";
  return mc("Đuôi -ed trong «" + w + "» đọc là gì?", p, p.indexOf(s), "Động từ gốc: " + b + " → " + RULE_ED[a] + ". Mẹo cô: đặt hai ngón tay lên cổ, nói ssss rồi zzzz — zzzz rung là âm hữu thanh.", GR("How to Say -ed"), { src: "gr", full: w, fix: true });
});

// ---- G3 Quá khứ hoàn thành ----
const G3 = [
  mc("The bus ___ before we arrived.", ["had left", "left", "has left"], 0, "Bus rời đi TRƯỚC khi ta đến → had + V3 (had left). " + R_PP, GR("Past Perfect"), gr("The bus had left before we arrived.")),
  fw("The film (start) ___ before we sat down.", "had started", R_PP, GR("Past Perfect"), gr("The film had started before we sat down.")),
  fw("He (do) ___ all his homework before he went to bed last night.", "had done", "Làm bài xong TRƯỚC khi đi ngủ → had done (do → did → done).", "Thông báo HK1 — Past perfect", gr("He had done all his homework before he went to bed last night.")),
  fw("Julie was tired because she (not / eat) ___ all day.", acc("hadn't eaten"), "Phủ định: hadn't + V3 (eat → ate → eaten).", "Thông báo HK1 — Past perfect", gr("Julie was tired because she hadn't eaten all day.")),
  mc("___ you brought all the documents when you arrived at the office?", ["Had", "Have", "Did"], 0, "Câu hỏi quá khứ hoàn thành: Had + chủ ngữ + V3?", "Thông báo HK1 — Past perfect", gr("Had you brought all the documents when you arrived at the office?")),
  fw("Had the film started when you sat down? — No, it ___.", acc("hadn't"), "Trả lời ngắn: Yes, it had. / No, it hadn't.", GR("Past Perfect"), gr("No, it hadn't.")),
  fw("After he (finish) ___ the meeting, he made a telephone call.", "had finished", "Họp xong TRƯỚC, rồi mới gọi điện → had finished.", "Kiến thức tuần W4 (28/9): Past perfect", gr("After he had finished the meeting, he made a telephone call.")),
  fw("By the time I left for school, I (eat) ___ my breakfast.", "had eaten", "By the time + quá khứ đơn → mệnh đề kia ở quá khứ hoàn thành: had eaten.", "Kiến thức tuần W4 (28/9): Past perfect", gr("By the time I left for school, I had eaten my breakfast.")),
  fw("She (finish) ___ all her work by 8 p.m yesterday.", "had finished", "'by 8 p.m yesterday' = xong trước mốc quá khứ → had finished.", "Kiến thức tuần W4 (28/9): Past perfect", gr("She had finished all her work by 8 p.m yesterday.")),
  fw("As soon as I (finish) ___ my homework, I went to bed.", "had finished", "Việc xảy ra trước (làm xong bài) → had finished; việc sau (đi ngủ) → quá khứ đơn.", "Kiến thức tuần W4 (28/9): Past perfect", gr("As soon as I had finished my homework, I went to bed.")),
  mc("First, I ate lunch. Then, I went out. Câu nào đúng?", ["After I had eaten lunch, I went out.", "After I ate lunch, I had gone out.", "After I have eaten lunch, I went out."], 0, "Việc xảy ra TRƯỚC (ăn trưa) mới dùng had + V3.", NEW, own),
  mc("The film hadn't started when we sat down. Nghĩa là gì?", ["Phim chưa bắt đầu — vẫn còn thời gian.", "Phim đã bắt đầu từ lâu.", "Chúng tôi không ngồi xuống."], 0, "hadn't started = chưa bắt đầu tại thời điểm đó. Cô ghi: 'We still had time.'", GR("Past Perfect"), gr("The film hadn't started when we sat down. We still had time.")),
  fw("I (not / finish) ___ my homework when my friend called.", acc("hadn't finished"), "Lúc bạn gọi, bài chưa xong → hadn't finished.", NEW, own),
  mc("They had ___ already.", ["gone", "went", "go"], 0, "Sau had phải là V3 (past participle): gone. 'went' là V2.", GR("Past Perfect"), own),
  fw("After I (eat) ___ lunch, I went out.", "had eaten", "Ăn trước, ra ngoài sau.", NEW, own),
  fw("I (see) ___ that film before, so I didn't go with them.", "had seen", "Đã xem TRƯỚC khi họ rủ → had seen.", NEW, own),
  mc("Past perfect dùng 'had' với chủ ngữ nào?", ["Mọi chủ ngữ (I had, she had, they had)", "Chỉ I và they", "Chỉ he, she, it"], 0, "Cô ghi: Use had with every subject. I had finished and They had finished follow the same pattern.", GR("Past Perfect"), gr("Use had with every subject. I had finished and They had finished follow the same pattern.")),
  fw("When we got to the cinema, the film (already / start) ___.", acc("had already started", "had started already"), "Phim bắt đầu TRƯỚC khi ta tới → had already started.", NEW, own)
];

// ---- G4 Điều kiện loại 1 ----
const G4 = [
  fw("If it (rain) ___ tomorrow, we will stay at home.", "rains", "Sau if dùng HIỆN TẠI ĐƠN (rains), không dùng will. " + R_C1, GR("First Conditional"), gr("If it rains tomorrow, we will stay at home.")),
  fw("If it rains tomorrow, we ___ at home. (stay)", "will stay", "Mệnh đề kết quả: will + V nguyên mẫu.", GR("First Conditional"), gr("If it rains tomorrow, we will stay at home.")),
  mc("___ it rains tomorrow, we won't stay at home.", ["Unless", "If", "When"], 0, "Cô viết đúng như vậy: Unless + hiện tại đơn, will/won't. Unless = if … not.", "Thông báo HK1 — Conditional sentences", gr("Unless it rains tomorrow, we won't stay at home.")),
  fw("If I (wake) ___ up late, I will miss the school bus.", "wake", "If + hiện tại đơn (wake), kết quả will miss.", "Kiến thức tuần W4 (24–28/8): First conditional", gr("If I wake up late, I will miss the school bus.")),
  fw("Unless she (stop) ___ eating fast food, she will gain weight.", "stops", "Unless + hiện tại đơn, chủ ngữ she → stops (thêm -s).", "Kiến thức tuần W4 (24–28/8): First conditional", gr("Unless she stops eating fast food, she will gain weight.")),
  mc("Unless she stops eating fast food, she will gain weight. = ?", ["If she doesn't stop eating fast food, she will gain weight.", "If she stops eating fast food, she will gain weight.", "If she didn't stop eating fast food, she would gain weight."], 0, "Unless = if … not. Giữ nguyên thì: hiện tại đơn + will.", GR("First Conditional"), own),
  fw("We will play inside ___ it rains. (if / unless)", "if", "Đảo vế: không dùng dấu phẩy. We will play inside if it rains.", GR("First Conditional"), gr("We will play inside if it rains.")),
  fw("We will play outside ___ it rains. (if / unless)", "unless", "unless it rains = if it doesn't rain.", GR("First Conditional"), gr("We will play outside unless it rains.")),
  mc("Chọn câu ĐÚNG:", ["If it rains tomorrow, we will play inside.", "If it will rain tomorrow, we will play inside.", "If it rained tomorrow, we will play inside."], 0, "Cô ghi: will đứng ở mệnh đề kết quả, KHÔNG đứng sau if.", GR("First Conditional"), gr("If it rains tomorrow, we will play inside.")),
  fw("If I (find) ___ my torch, I will bring it.", "find", "Loại 1: có thể tìm thấy → find. (So với: If I had a torch, I would bring it = tưởng tượng.)", GR("Second Conditional (so sánh)"), gr("If I find my torch, I will bring it.")),
  fw("If you don't study, you ___ the test. (fail)", acc("will fail", "'ll fail"), "Kết quả có thể xảy ra → will fail.", NEW, own),
  rw("Viết lại với UNLESS: If you don't hurry, you will miss the bus.", acc("Unless you hurry, you will miss the bus."), "Unless = if … not, nên bỏ don't: Unless you hurry…", NEW, own),
  rw("Viết lại với IF: Unless it rains, we will play outside.", acc("If it doesn't rain, we will play outside."), "Cô ghi: Unless it rains = if it doesn't rain.", GR("First Conditional"), gr("This means if it doesn't rain, we will play outside.")),
  mc("Điều kiện loại 1 dùng khi nào?", ["Việc có thể thật sự xảy ra ở tương lai", "Việc tưởng tượng, không có thật", "Việc đã xảy ra và không thể đổi"], 0, "Cô ghi: Use the first conditional when something might really happen in the future.", GR("First Conditional"), gr("Use the first conditional when something might really happen in the future.")),
  fw("If we (not / hurry) ___, we will be late.", acc("don't hurry"), "If + hiện tại đơn phủ định: don't hurry.", NEW, own),
  mc("Chọn câu ĐÚNG:", ["We will be late if we don't hurry.", "We will be late if we won't hurry.", "We would be late if we don't hurry."], 0, "Vế if dùng hiện tại đơn (don't hurry); kết quả dùng will.", NEW, own),
  fw("Unless it (be) ___ sunny, we won't go to the beach.", "is", "Unless + hiện tại đơn: is (không dùng 'will be').", NEW, own),
  fw("If she (practise) ___ more, she will pass the exam.", acc("practises", "practices"), "Loại 1: practises (she → thêm -s).", NEW, own)
];

// ---- G5 Điều kiện loại 2 ----
const G5 = [
  fw("If I (have) ___ a time machine, I would visit ancient Egypt.", "had", "Tưởng tượng (tôi không có cỗ máy) → If + quá khứ đơn: had. " + R_C2, GR("Second Conditional"), gr("If I had a time machine, I would visit ancient Egypt.")),
  fw("If I had a time machine, I ___ ancient Egypt. (visit)", "would visit", "Kết quả: would + V nguyên mẫu.", GR("Second Conditional"), gr("If I had a time machine, I would visit ancient Egypt.")),
  fw("If I (not / have) ___ free time, I wouldn't learn to play the guitar.", acc("didn't have"), "If + quá khứ đơn phủ định: didn't have.", "Thông báo HK1 — Second conditional", gr("If I didn't have free time, I wouldn't learn to play the guitar.")),
  mc("Unless I had free time, I wouldn't learn to play the guitar. = ?", ["If I didn't have free time, I wouldn't learn to play the guitar.", "If I had free time, I wouldn't learn to play the guitar.", "If I don't have free time, I won't learn to play the guitar."], 0, "Unless + quá khứ đơn = If + didn't + V. Giữ nguyên loại 2.", "Thông báo HK1 — Second conditional", gr("Unless I had free time, I wouldn't learn to play the guitar.")),
  fw("I wouldn't enter the cave ___ I had a torch. (if / unless)", "unless", "Cô ghi: I wouldn't enter the cave unless I had a torch.", GR("Second Conditional"), gr("I wouldn't enter the cave unless I had a torch.")),
  rw("Viết lại với IF: I wouldn't enter the cave unless I had a torch. → I wouldn't enter the cave if ...", acc("if I didn't have a torch"), "Cô ghi: This means I wouldn't enter the cave if I didn't have a torch.", GR("Second Conditional"), gr("This means I wouldn't enter the cave if I didn't have a torch.")),
  fw("If I ___ you, I would bring a torch. (be)", "were", "Lời khuyên: If I were you — dùng were với mọi ngôi.", GR("Second Conditional — give advice"), gr("If I were you, I would bring a torch.")),
  fw("If I were you, I ___ a torch. (bring)", "would bring", "Lời khuyên: If I were you, I would + V.", GR("Second Conditional — give advice"), gr("If I were you, I would bring a torch.")),
  mc("Câu nào là TƯỞNG TƯỢNG (loại 2)?", ["If I had a torch, I would bring it.", "If I find my torch, I will bring it.", "Cả hai đều tưởng tượng"], 0, "Cô ghi: First conditional (might find it) / Second conditional (I'm imagining it).", GR("Second Conditional"), gr("If I had a torch, I would bring it. (I'm imagining it.)")),
  fw("If I (have) ___ a rocket, I would fly to the moon.", "had", "Tưởng tượng: had (quá khứ đơn).", "Kiến thức tuần W5 (31/8–11/9): Second conditional", gr("If I had a rocket, I would fly to the moon.")),
  fw("If I were you, I ___ clean up my room.", "would", "If I were you, I would + V.", "Kiến thức tuần W5 (31/8–11/9): Second conditional", gr("If I were you, I would clean up my room.")),
  fw("Unless she (be) ___ stuck in traffic, she would be here now.", "were", "Unless + quá khứ đơn (be → were).", "Kiến thức tuần W5 (31/8–11/9): Second conditional", gr("Unless she were stuck in traffic, she would be here now.")),
  mc("If she ___ more money, she would buy a new phone.", ["had", "has", "would have"], 0, "Loại 2: If + quá khứ đơn (had). Không dùng would sau if.", NEW, own),
  fw("If he (study) ___ harder, he would get better marks.", "studied", "Tưởng tượng: studied.", NEW, own),
  rw("Viết lại: I don't have a bike, so I can't ride to school. → If I ...", acc("If I had a bike, I could ride to school.", "If I had a bike, I would ride to school."), "Loại 2: If I had a bike, I could/would ride to school.", NEW, own),
  mc("Câu nào nói về điều TƯỞNG TƯỢNG ở hiện tại?", ["If I had wings, I would fly to school.", "If it rains, I will take an umbrella.", "If I had left earlier, I would have caught the bus."], 0, "had wings + would fly = loại 2. Câu 2 là loại 1, câu 3 là loại 3.", NEW, own),
  fw("If we (live) ___ near the sea, we would swim every day.", "lived", "Loại 2: lived (quá khứ đơn).", NEW, own),
  mc("If I ___ taller, I could reach the shelf.", ["were", "am", "would be"], 0, "Loại 2 với be: were (was cũng được trong văn nói). Không dùng am/would be sau if.", NEW, own)
];

// ---- G6 Điều kiện loại 3 ----
const G6 = [
  fw("If she (practise) ___ more, she would have passed the piano exam.", acc("had practised", "had practiced"), "Quá khứ không thể đổi → If + had + V3. " + R_C3, "Kiến thức tuần W5 (5/10): Third conditional", gr("If she had practised more, she would have passed the piano exam.")),
  fw("If my alarm (go off) ___, I wouldn't have been late to work.", "had gone off", "go off → went off → gone off. Loại 3: had gone off.", "Kiến thức tuần W5 (5/10): Third conditional", gr("If my alarm had gone off, I wouldn't have been late to work.")),
  mc("Cấu trúc nào là điều kiện LOẠI 3?", ["If + had + V3, would have + V3", "If + quá khứ đơn, would + V", "If + hiện tại đơn, will + V"], 0, R_C3, "Kiến thức tuần W5 (5/10)", own),
  fw("If it (not / rain) ___ yesterday, we would have played football.", acc("hadn't rained"), "'yesterday' → loại 3: hadn't + V3 (rained).", NEW, own),
  fw("If we had left earlier, we ___ the train. (catch)", "would have caught", "Kết quả loại 3: would have + V3 (catch → caught).", NEW, own),
  mc("Điều kiện loại 3 nói về:", ["Điều đã KHÔNG xảy ra ở quá khứ, giờ không thể đổi", "Việc có thể xảy ra ngày mai", "Điều tưởng tượng ở hiện tại"], 0, "Loại 3 = nuối tiếc/giả định về QUÁ KHỨ.", NEW, own),
  fw("If I (study) ___ harder, I would have passed the exam.", "had studied", "Quá khứ → had studied.", NEW, own),
  rw("Viết lại: He didn't bring his umbrella, so he got wet. → If he ...", acc("If he had brought his umbrella, he wouldn't have got wet.", "If he had brought his umbrella, he wouldn't have gotten wet.", "If he had brought his umbrella, he wouldn't have been wet."), "Vế 1 (không mang ô) → had brought; vế 2 (bị ướt) → wouldn't have got wet.", NEW, own),
  mc("If she had known, she ___ me.", ["would have told", "would told", "will tell"], 0, "Loại 3: would have + V3 (told).", NEW, own),
  fw("If they (leave) ___ earlier, they wouldn't have missed the bus.", "had left", "Loại 3: had + V3 (left).", NEW, own),
  fw("If they (listen) ___ carefully, they would have understood the lesson.", "had listened", "Loại 3: had listened → would have understood.", NEW, own),
  fw("If the Romans (not / build) ___ aqueducts, they wouldn't have had fresh water.", acc("hadn't built"), "Loại 3: hadn't + V3 (built). Ý lấy từ bài đọc Roman baths (Week 8).", NEW, own),
  rw("Viết lại: I didn't see the sign, so I turned the wrong way. → If I ...", acc("If I had seen the sign, I wouldn't have turned the wrong way."), "Vế 1 → had seen; vế 2 đảo nghĩa → wouldn't have turned.", NEW, own),
  mc("I didn't go to the party because I was ill. Câu nào đúng?", ["If I hadn't been ill, I would have gone to the party.", "If I hadn't been ill, I would go to the party.", "If I wasn't ill, I would have gone to the party."], 0, "Loại 3: hadn't been ill → would have gone.", NEW, own),
  fw("If she (not / forget) ___ her passport, she would have flown yesterday.", acc("hadn't forgotten"), "forget → forgot → forgotten. Loại 3: hadn't forgotten.", NEW, own),
  mc("Phân biệt: 'If we had more time this weekend, we would help.' là loại mấy?", ["Loại 2 (tưởng tượng hiện tại/tương lai)", "Loại 3 (quá khứ)", "Loại 1 (có thể xảy ra)"], 0, "'this weekend' chưa đến → tưởng tượng hiện tại/tương lai → loại 2 (had + would help). Đây là bẫy trong phiếu Week 8 câu III.4 — Bit từng chọn had / would have helped.", "Phiếu Week 8 III.4 (Bit sai)", own),
  fw("We ___ the bus if we had got up earlier. (not / miss)", acc("wouldn't have missed"), "Loại 3: wouldn't have + V3 (missed).", NEW, own)
];

// ---- G7 Wish: hiện tại + could/would ----
const G7 = [
  fw("I don't like this place. I wish I (live) ___ somewhere more interesting.", "lived", "Ước hiện tại → wish + quá khứ đơn (lived). Quá khứ đơn ở đây KHÔNG nói về quá khứ. " + R_W, GR("Wish — Present"), gr("I don't like this place. I wish I lived somewhere more interesting.")),
  fw("I wish I (have) ___ a bike. (I don't have one now.)", "had", "Hiện tại không có → wish + had.", GR("Wish — Present"), gr("I wish I had a bike.")),
  fw("She wishes she (live) ___ closer to school.", "lived", "Ngôi she → wishes; vế sau quá khứ đơn: lived.", GR("Wish — Present"), gr("She wishes she lived closer to school.")),
  fw("I wish I ___ taller. (be)", acc("{were|was}"), "Cô ghi: With be, you can say I wish I were taller.", GR("Wish — Present"), gr("I wish I were taller.")),
  fw("I wish I ___ swim. (I can't swim yet.)", "could", "Khả năng → wish + could + V.", GR("Wish — could"), gr("I wish I could swim.")),
  fw("He wishes he ___ come to the party. (He can't come.)", "could", "Không đến được → wishes he could come.", GR("Wish — could"), gr("He wishes he could come to the party.")),
  fw("I wish my brother ___ tidy his room. It's always messy. (complaint)", "would", "Phàn nàn muốn người khác đổi → wish + would + V.", "Thông báo HK1 — Wish using would/could", gr("I wish my brother would tidy his room. It's always messy.")),
  fw("She wishes she ___ play the piano. (ability)", "could", "Khả năng mình muốn có → could.", "Thông báo HK1 — Wish using would/could", gr("She wishes she could play the piano.")),
  fw("I wish it ___ stop raining. (It's still raining.)", "would", "Muốn việc đang xảy ra đổi → would stop.", GR("Wish — would"), gr("I wish it would stop raining.")),
  fw("She wishes her brother ___ knock before coming in.", "would", "Muốn người khác đổi thói quen → would.", GR("Wish — would"), gr("She wishes her brother would knock before coming in.")),
  mc("I wish it ___ so hot today. It's too hot!", ["weren't", "isn't", "hadn't been"], 0, "Ước hiện tại (hôm nay) → quá khứ đơn: weren't.", NEW, own),
  fw("I wish I (speak) ___ French. (I can't speak it.)", acc("spoke", "could speak"), "Ước hiện tại: spoke hoặc could speak.", NEW, own),
  fw("My classmates are noisy. I wish they ___ so loud. (not / be)", acc("weren't"), "Ước hiện tại với be: weren't.", NEW, own),
  mc("Tom wishes his sister ___ his things without asking. (complaint)", ["would stop taking", "stops taking", "had stopped taking"], 0, "Phàn nàn thói quen của người khác → would + V.", NEW, own),
  rw("Viết lại bằng WISH: My sister can't swim. → My sister wishes ...", acc("she could swim."), "can't → wishes she could + V.", NEW, own),
  rw("Viết lại bằng WISH: My neighbours make a lot of noise at night. It's annoying. → I wish ...", acc("I wish my neighbours wouldn't make a lot of noise at night."), "Phàn nàn → wouldn't + V nguyên mẫu (không phải wouldn't made).", NEW, own),
  mc("Chọn đúng: She ___ she could fly.", ["wishes", "wish", "wishing"], 0, "Cô ghi: I wish, you wish, they wish; he wishes, she wishes.", GR("Wish Sentences"), gr("Say I wish, you wish and they wish. Say he wishes and she wishes.")),
  mc("Khi nào dùng wish + would?", ["Muốn người/việc KHÁC thay đổi (phàn nàn)", "Nói điều mình làm được", "Hối tiếc chuyện quá khứ"], 0, R_W, GR("Wish — would"), own)
];

// ---- G8 Wish: quá khứ + chúc + tổng hợp ----
const G8 = [
  fw("I wish I (bring) ___ my umbrella. (I forgot it.)", "had brought", "Hối tiếc quá khứ → wish + had + V3 (brought).", GR("Wish — Past"), gr("I wish I had brought my umbrella.")),
  fw("We wish we (not / leave) ___ so early. (We left early and missed the show.)", acc("hadn't left"), "Hối tiếc quá khứ → hadn't + V3 (left).", GR("Wish — Past"), gr("We wish we hadn't left so early.")),
  fw("I wish I (not / spend) ___ so much money last month.", acc("hadn't spent"), "'last month' → hadn't spent.", "Thông báo HK1 — Wish for the past", gr("I wish I hadn't spent so much money last month.")),
  fw("He wishes he (not / lose) ___ his keys yesterday.", acc("hadn't lost"), "'yesterday' → hadn't lost.", NEW, own),
  rw("Yesterday my aunt drove too fast, so she got a ticket. → My aunt wishes ...", acc("she hadn't driven so fast.", "she hadn't driven too fast."), "Hối tiếc quá khứ → she hadn't driven (drive → drove → driven).", NEW, own),
  fw("I wish you ___ on your test! (chúc may mắn)", "good luck", "Wish someone well: wish + người + good luck.", GR("Wish someone well"), gr("I wish you good luck on your test!")),
  fw("We wish you ___! (chúc sinh nhật)", "a happy birthday", "wish + người + a happy birthday.", GR("Wish someone well"), gr("We wish you a happy birthday!")),
  mc("Câu nào nói về QUÁ KHỨ?", ["I wish I had brought my umbrella.", "I wish I had a bike.", "I wish it would stop raining."], 0, "had brought = hối tiếc quá khứ. Hai câu còn lại là hiện tại và phàn nàn.", GR("Wish Sentences"), own),
  mc("Câu nào nói về HIỆN TẠI?", ["I wish I lived near the sea.", "I wish I hadn't said that.", "I wish it had stopped."], 0, "lived near the sea = ước hiện tại. Hai câu còn lại là quá khứ.", GR("Wish Sentences"), own),
  mc("He wishes he ___ for the test last week.", ["had studied", "studied", "would study"], 0, "'last week' → quá khứ → had studied.", NEW, own),
  fw("I wish I (not / eat) ___ so much cake yesterday. I feel sick.", acc("hadn't eaten"), "eat → ate → eaten. Hối tiếc quá khứ.", NEW, own),
  mc("'I wish my brother would knock before coming in.' thuộc loại nào?", ["Muốn người khác thay đổi", "Hối tiếc quá khứ", "Ước hiện tại"], 0, "Cô ghi: She wants him to change what he does.", GR("Wish for a change"), gr("She wishes her brother would knock before coming in. (She wants him to change what he does.)")),
  rw("Viết lại bằng WISH: I broke my leg. → I wish ...", acc("I wish I hadn't broken my leg."), "Quá khứ → hadn't broken (break → broke → broken).", "Kiến thức tuần W6 (12/10): Regrets about the past", gr("I broke my leg. → I wish I hadn't broken my leg.")),
  rw("Viết lại bằng WISH: He lost his phone. → He wishes ...", acc("he hadn't lost his phone."), "Quá khứ → hadn't lost.", "Kiến thức tuần W6 (12/10): Regrets about the past", gr("He lost his phone. → He wishes he hadn't lost his phone.")),
  rw("Viết lại bằng WISH: My brother is naughty. → I wish ...", acc("I wish he weren't naughty.", "I wish he wasn't naughty."), "Hiện tại với be → weren't.", "Kiến thức tuần W6 (12/10): Wish about now", gr("My brother is naughty. → I wish he weren't naughty.")),
  rw("Viết lại bằng WISH: I don't live near my parents. → I wish ...", acc("I wish I lived near my parents."), "Hiện tại → lived.", "Kiến thức tuần W6 (12/10): Wish about now", gr("I don't live near my parents. → I wish I lived near my parents.")),
  mc("Câu nào SAI?", ["I wish I can fly.", "I wish I could fly.", "I wish I had wings."], 0, "Sau wish không dùng can/will: phải could/would hoặc quá khứ đơn.", NEW, own),
  fw("She wishes she (know) ___ the answer now.", "knew", "'now' → ước hiện tại → knew.", NEW, own)
];

// ---- G9 Mẫu câu nêu ý kiến ----
const G9 = [
  fw("What's your ___ about our class trip?", "opinion", "Hỏi ý kiến: What's your opinion about + topic?", GR("Phrases to Express Opinions"), gr("What's your opinion about our class trip?")),
  fw("What's your ___ on visiting the museum?", "view", "What's your view on + topic?", GR("Phrases to Express Opinions"), gr("What's your view on visiting the museum?")),
  mc("Câu nào dùng để HỎI ý kiến?", ["What's your view on this?", "I totally agree.", "I think I disagree because…"], 0, "Hai câu còn lại là đồng ý / không đồng ý.", GR("Phrases to Express Opinions"), own),
  fw("I think we should visit the museum ___ we can see real fossils.", "because", "Nêu ý kiến + lý do với because.", GR("Phrases to Express Opinions"), gr("I think we should visit the museum because we can see real fossils.")),
  mc("Câu nào thể hiện ĐỒNG Ý?", ["I totally agree.", "I think I disagree because…", "What's your view on…?"], 0, "Cô liệt kê: I definitely agree / I share your view / I think you're right / I totally agree / I absolutely agree with you!", GR("Phrases to Express Opinions"), own),
  fw("I ___ agree with you!", "absolutely", "I absolutely agree with you!", GR("Phrases to Express Opinions"), gr("I absolutely agree with you!")),
  fw("I ___ agree. We're learning about fossils in class.", "definitely", "I definitely agree. + lý do.", GR("Phrases to Express Opinions"), gr("I definitely agree. We're learning about fossils in class.")),
  fw("I share your ___ on that.", "view", "I share your view on that.", GR("Phrases to Express Opinions"), gr("I share your view on that.")),
  fw("I think you're ___. The museum sounds fun.", "right", "I think you're right.", GR("Phrases to Express Opinions"), gr("I think you're right. The museum sounds fun.")),
  mc("Từ chối lịch sự, câu nào đúng?", ["I think I disagree because the museum is too far away.", "I think I agree because the museum is too far away.", "No, you are wrong."], 0, "Disagree politely: I think I disagree because + reason.", GR("Phrases to Express Opinions"), gr("I think I disagree because the museum is too far away.")),
  fw("I think I ___ because the museum is too far away.", "disagree", "Cô ghi: I think I disagree because + reason.", GR("Phrases to Express Opinions"), gr("I think I disagree because the museum is too far away.")),
  mc("Sau 'because' ta viết gì?", ["Lý do", "Một câu hỏi", "Tên người"], 0, "Cô ghi: add a reason with because.", GR("Phrases to Express Opinions"), gr("When you share an opinion, add a reason with because.")),
  mc("'Building on Ahmed's point…' dùng để:", ["Nói tiếp, phát triển ý của bạn khác", "Từ chối ý kiến", "Hỏi ý kiến"], 0, "Cụm trong thông báo HK1: Building on (Ahmed's) point … = nói tiếp ý của người trước.", "Thông báo HK1 — Phrases to express opinions", own),
  mc("Chọn câu đồng ý kèm lý do:", ["I agree with you because we can take notes for our project.", "I agree with you because?", "Because I agree you."], 0, "Mẫu: I agree with you because + reason.", GR("Phrases to Express Opinions"), own),
  fw("I think we should read more books ___ we can learn new words.", "because", "I think + ý kiến + because + lý do.", NEW, own)
];

// ---- G10 Tổng hợp nhận diện thì ----
const G10 = [
  mc("Yesterday we ___ the Colosseum.", ["visited", "had visited", "would visit"], 0, "'Yesterday' → quá khứ đơn.", NEW, own),
  mc("When we arrived, the museum ___.", ["had already closed", "already closes", "would already close"], 0, "Đóng cửa TRƯỚC khi ta đến → had already closed.", NEW, own),
  mc("If it rains tomorrow, we ___ inside.", ["will play", "would play", "would have played"], 0, "Loại 1 (có thể xảy ra) → will.", NEW, own),
  mc("If I had a rocket, I ___ to the moon.", ["would fly", "will fly", "would have flown"], 0, "Loại 2 (tưởng tượng) → would + V.", NEW, own),
  mc("If she had listened, she ___ the answer.", ["would have known", "would know", "will know"], 0, "Loại 3 (quá khứ) → would have + V3.", NEW, own),
  mc("I wish I ___ a pet. (I don't have one.)", ["had", "have", "had had"], 0, "Ước hiện tại → quá khứ đơn (had).", NEW, own),
  mc("The film ___ when we sat down. We still had time.", ["hadn't started", "won't start", "wouldn't start"], 0, "Quá khứ hoàn thành phủ định: hadn't started.", NEW, own),
  fw("Unless he (hurry) ___, he will miss the train.", "hurries", "Loại 1: Unless + hiện tại đơn (hurries).", NEW, own),
  fw("I wish my sister (not / take) ___ my pen yesterday.", acc("hadn't taken"), "'yesterday' → hối tiếc quá khứ → hadn't taken.", NEW, own),
  fw("By the time we got home, the sun (set) ___.", "had set", "Mặt trời lặn TRƯỚC khi về đến nhà → had set.", NEW, own),
  fw("If I (be) ___ you, I would say sorry.", "were", "Lời khuyên loại 2: If I were you.", NEW, own),
  fw("If you (not / wear) ___ a coat, you will feel cold.", acc("don't wear"), "Loại 1: hiện tại đơn phủ định.", NEW, own),
  fw("I wish he (stop) ___ shouting. It's so noisy! (complaint)", "would stop", "Phàn nàn → wish + would + V.", NEW, own),
  fw("If we (leave) ___ earlier, we would have caught the bus.", "had left", "Loại 3: had + V3.", NEW, own),
  rw("Sửa lỗi: If I will see him, I will tell him.", acc("If I see him, I will tell him."), "Sau if dùng hiện tại đơn, không dùng will.", NEW, own),
  rw("Sửa lỗi: If I would have a robot, I would clean my room.", acc("If I had a robot, I would clean my room."), "Loại 2: If + quá khứ đơn, không dùng would sau if.", NEW, own),
  rw("Sửa lỗi: She wishes she has a dog.", acc("She wishes she had a dog."), "Sau wish dùng quá khứ đơn (had).", NEW, own),
  rw("Sửa lỗi: After she had finish her work, she went home.", acc("After she had finished her work, she went home."), "had + V3 (finished).", NEW, own),
  mc("Câu nào dùng UNLESS đúng?", ["Unless you hurry, you will be late.", "Unless you don't hurry, you will be late.", "Unless you hurried, you will be late."], 0, "Unless đã mang nghĩa 'if … not' nên không thêm don't.", NEW, own),
  mc("Câu nào là hối tiếc về QUÁ KHỨ?", ["I wish I hadn't eaten so much.", "I wish I ate less.", "I wish I could eat less."], 0, "hadn't eaten = quá khứ; hai câu kia là hiện tại / khả năng.", NEW, own)
];


// ---- G11 BỔ SUNG: đã dạy tuần 1–10 nhưng KHÔNG nằm trong thông báo HK1 ----
const EXT = "Kiến thức tuần (đã dạy, ngoài thông báo HK1)";
const G11 = [
  fw("I (visit) ___ many interesting places.", "have visited", "Hiện tại hoàn thành: have/has + V3 (kinh nghiệm/kết quả tới nay).", EXT + " — W1 Aug Present perfect", gr("I have visited many interesting places.")),
  fw("She (not / ride) ___ a bicycle.", acc("hasn't ridden"), "she → hasn't + V3 (ride → rode → ridden).", EXT + " — W1 Aug Present perfect", gr("She hasn't ridden a bicycle.")),
  mc("___ they prepared for the lesson yet?", ["Have", "Has", "Did"], 0, "Câu hỏi hiện tại hoàn thành với they: Have they + V3 …yet?", EXT + " — W1 Aug Present perfect", gr("Have they prepared for the lesson yet?")),
  fw("I (finish) ___ my homework already. Can I play now?", "have finished", "already → hiện tại hoàn thành: have finished.", NEW, own),
  fw("He (not / see) ___ that film yet.", acc("hasn't seen"), "yet + phủ định → hasn't seen.", NEW, own),
  mc("Have you ever ___ sushi?", ["eaten", "ate", "eat"], 0, "Have you ever + V3 (eaten).", NEW, own),
  mc("I ___ to Paris in 2019. (có mốc quá khứ rõ ràng)", ["went", "have been", "had gone"], 0, "Có mốc thời gian đã qua (in 2019) → quá khứ đơn, không dùng hiện tại hoàn thành.", EXT + " — W9 'Present perfect and past simple'", own),
  fw("We (watch) ___ a movie when the light went off.", "were watching", "Quá khứ tiếp diễn (đang làm) bị việc khác cắt ngang (quá khứ đơn).", EXT + " — W2 Sep Past simple vs past continuous", gr("We were watching a movie when the light went off.")),
  mc("While my mom ___, I was studying.", ["was cooking", "cooked", "has cooked"], 0, "While + quá khứ tiếp diễn: hai việc diễn ra song song.", EXT + " — W2 Sep Past simple vs past continuous", gr("While my mom was cooking, I was studying")),
  mc("While she ___ home, she met her teacher.", ["was going", "went", "has gone"], 0, "While/As she was going home, she met her teacher.", EXT + " — W2 Sep Past simple vs past continuous", gr("she was going home, she met her teacher")),
  fw("My brother (study) ___ when I came home.", "was studying", "Đang làm thì có việc khác xen vào → was studying.", NEW, own),
  fw("If you heat ice, it ___. (melt)", "melts", "Điều kiện loại 0 (sự thật luôn đúng): If + hiện tại, hiện tại.", EXT + " — W5 Zero conditional", gr("If you heat ice, it melts.")),
  fw("If the sun (set) ___, the sky gets dark.", "sets", "Loại 0: cả hai vế hiện tại đơn.", EXT + " — W5 Zero conditional", own),
  mc("Điều kiện loại 0 dùng khi nói về:", ["Sự thật, quy luật luôn đúng", "Việc tưởng tượng", "Việc đã xảy ra"], 0, "Loại 0 = facts and general truths.", EXT + " — W5 Zero conditional", own),
  fw("The boy ___ is talking to Ms Mira is good at Maths. (who / which)", "who", "who thay cho người.", EXT + " — W2 Aug Relative clauses", own),
  fw("The book ___ she gave Peter last week is written in French. (who / which)", "which", "which thay cho vật.", EXT + " — W2 Aug Relative clauses", own),
  mc("This is the place ___ I was born.", ["where", "who", "whose"], 0, "where thay cho nơi chốn.", EXT + " — W2 Aug Relative clauses", own),
  fw("I met a girl ___ father is a pilot. (whose)", "whose", "whose = của (người đó).", EXT + " — W2 Aug Relative clauses", own),
  fw("You like noodles, ___ you? (câu hỏi đuôi)", acc("don't"), "Vế khẳng định → đuôi phủ định: don't you?", EXT + " — Unit 4 question tags", own),
  mc("She is clever, ___ she?", ["isn't", "doesn't", "wasn't"], 0, "Vế khẳng định với is → đuôi isn't she?", EXT + " — Unit 4 question tags", own)
];

// =====================================================================
// B. PHIẾU WEEK 8 — Revision Unit 7 (cô chấm 46/50) — giống hệt phiếu, pid để máy đối chiếu
// =====================================================================
const W8P = "Phiếu Week 8 «Revision Unit 7: Ancient Rome and Egypt» (cô chấm 46/50) · ";
const w8 = (pid) => ({ src: "w8", pid });
const W8A = [
  fw("Phần I, hình 1 (ba kim tự tháp). Gõ từ: p______", acc("pyramids", "pyramid"), "pyramids = kim tự tháp, mộ vua Ai Cập. Bit đúng, cô ✓.", W8P + "I.1", w8("W8-I-1")),
  fw("Phần I, hình 2 (tượng nhân sư đầu người mình sư tử). Gõ từ: s_____", "sphinx", "sphinx = tượng nhân sư. Bit đúng, cô ✓.", W8P + "I.2", w8("W8-I-2")),
  fw("Phần I, hình 3 (các số IX, III). Gõ cụm 2 từ: R____ N_______", "Roman numerals", "Roman numerals = số La Mã. Bit đúng, cô ✓.", W8P + "I.3", w8("W8-I-3")),
  fw("Phần I, hình 4 (cống dẫn nước nhiều vòm). Gõ từ: a_______", acc("aqueduct", "aqueducts"), "aqueduct = cống/cầu dẫn nước của người La Mã. Bit đúng, cô ✓.", W8P + "I.4", w8("W8-I-4")),
  fw("Phần I, hình 5 (bình có nắp hình đầu thú). Gõ cụm 2 từ: c_____ j__", "canopic jar", "canopic jar = bình đựng nội tạng xác ướp Ai Cập. Bit đúng, cô ✓.", W8P + "I.5", w8("W8-I-5")),
  fw("Phần I, hình 6 (đấu trường tròn nhiều vòm ở Rome). Gõ từ: C________", acc("colosseum", "coliseum"), "Colosseum = đấu trường La Mã. Bit đúng, cô ✓.", W8P + "I.6", w8("W8-I-6")),
  fw("Phần I, hình 7 (bảng khắc hình vẽ chữ Ai Cập). Gõ từ: h___________", acc("hieroglyphic", "hieroglyphics"), "hieroglyphic = chữ tượng hình. Bit đúng, cô ✓.", W8P + "I.7", w8("W8-I-7")),
  fw("Phần I, hình 8 (nhà tắm La Mã có cột). Gõ cụm 2 từ: R____ b___", acc("Roman bath", "Roman baths"), "Roman bath = nhà tắm La Mã. Bit đúng, cô ✓.", W8P + "I.8", w8("W8-I-8")),
  fw("Phần I, hình 9 (xác ướp trong quan tài). Gõ từ: m____", "mummy", "mummy = xác ướp. Bit đúng, cô ✓.", W8P + "I.9", w8("W8-I-9")),
  fw("Phần I, hình 10 (chiến binh đội mũ sắt cầm giáo). Gõ từ: g________", "gladiator", "gladiator = võ sĩ giác đấu. Bit đúng, cô ✓.", W8P + "I.10", w8("W8-I-10"))
];
const WB = "Word bank: grateful · leap · merchant · tombs · amphitheater · jewellery · Pharaoh · chariot · treasure · axe · toga · tunic · spear · swift · dash";
const w8b = (n, q, a, why) => fw("Phần II, câu " + n + ": " + q, a, why + " Bit đúng, cô ✓.", W8P + "II." + n, Object.assign({ ctx: WB }, w8("W8-II-" + n)));
const W8Bp2 = [
  w8b(1, "places where dead people are buried, often made of stone", "tombs", "tombs = mộ (số nhiều)."),
  w8b(2, "the king of ancient Egypt", acc("Pharaoh", "Pharaohs"), "Pharaoh = vua Ai Cập cổ."),
  w8b(3, "a large open building with rows of seats, used for shows and sports in ancient times", acc("amphitheater", "amphitheatre"), "amphitheater (Mỹ) / amphitheatre (Anh) = đấu trường lộ thiên."),
  w8b(4, "a person who buys and sells goods", "merchant", "merchant = thương nhân."),
  w8b(5, "a light, two-wheeled vehicle pulled by horses, used in ancient times", "chariot", "chariot = xe ngựa chiến."),
  w8b(6, "a long, loose piece of cloth worn by men in ancient Rome", "toga", "toga = áo choàng La Mã."),
  w8b(7, "a simple piece of clothing worn in ancient times, like a long shirt", "tunic", "tunic = áo dài rộng."),
  w8b(8, "valuable things such as gold, jewels, or money", "treasure", "treasure = kho báu."),
];
const W8B = [
  w8b(9, "to run very quickly", "dash", "dash = chạy vụt."),
  w8b(10, "a long weapon with a sharp point, used for fighting or hunting", "spear", "spear = ngọn giáo."),
  w8b(11, "very fast", "swift", "swift = nhanh."),
  w8b(12, "a tool with a heavy metal blade used for cutting wood", "axe", "axe = rìu."),
  w8b(13, "feeling thankful", "grateful", "grateful = biết ơn."),
  w8b(14, "to jump a long or high distance", "leap", "leap = nhảy xa/cao."),
  w8b(15, "decorative items such as rings, necklaces, bracelets, and earrings that people wear", acc("jewellery", "jewelry"), "jewellery (Anh) = đồ trang sức."),
  mc("Phần III, câu 1: Choose the correct conditional sentence. «I got up late, so I didn't catch the bus.»", ["If I had got up early, I would have catched the bus.", "If I hadn't got up early, I would have caught the bus.", "If I hadn't got up late, I would have caught the bus."], 2, "Loại 3, đổi nghĩa: dậy muộn → bus lỡ; nếu KHÔNG dậy muộn → đã bắt kịp. A sai catched (caught), B sai vì dậy sớm mà đảo phủ định. Bit chọn C ✓.", W8P + "III.1", Object.assign({ fix: true }, w8("W8-III-1"))),
  mc("Phần III, câu 2: Alex would have known the latest information if you ___ him.", ["told", "have told", "had told"], 2, "Loại 3: if + had + V3 (had told). Bit chọn C ✓.", W8P + "III.2", Object.assign({ fix: true }, w8("W8-III-2"))),
  mc("Phần III, câu 3: We wish the weather ___ so cold today because we want to play sports outside after school.", ["isn't", "weren't", "hadn't been"], 1, "'today' → ước hiện tại → quá khứ đơn: weren't. Bit chọn B ✓.", W8P + "III.3", Object.assign({ fix: true }, w8("W8-III-3"))),
  mc("Phần III, câu 4: If we ___ more time this weekend, we ___ our teacher prepare the classroom for the school event.", ["had / would help", "have / helped", "had / would have helped"], 0, "'this weekend' → tưởng tượng hiện tại/tương lai → loại 2: had / would help. Bit chọn C (trộn loại 2 với loại 3) — cô khoanh lại A. ★ Câu Bit từng SAI.", W8P + "III.4", Object.assign({ fix: true }, w8("W8-III-4"))),
  mc("Phần III, câu 5: They ___ the lesson better if they ___ carefully to the teacher's explanation.", ["would have understood / had listened", "would have understood / listened", "understood / would listened"], 0, "Loại 3: would have understood / had listened. Bit chọn A ✓.", W8P + "III.5", Object.assign({ fix: true }, w8("W8-III-5"))),
  mc("Phần III, câu 6: Anna wishes her younger brother ___ making so much noise while she is trying to do her homework in the evening.", ["could stop", "would stop", "stops"], 1, "Phàn nàn người khác đang làm phiền → wish + would + V. Bit chọn B ✓.", W8P + "III.6", Object.assign({ fix: true }, w8("W8-III-6"))),
  mc("Phần III, câu 7: The walls of the temple had ___ symbols, which were pictures used by ancient Egyptians to write messages.", ["hieroglyphic", "aqueduct", "merchant"], 0, "hieroglyphic = chữ tượng hình. Bit chọn A ✓.", W8P + "III.7", Object.assign({ fix: true }, w8("W8-III-7"))),
  mc("Phần III, câu 8: The ___ is a large old stadium in Rome where people watched fights and shows.", ["colosseum", "tomb", "tunic"], 0, "Colosseum = đấu trường. Bit chọn A ✓.", W8P + "III.8", Object.assign({ fix: true }, w8("W8-III-8")))
];
const PASSAGE = "Ancient Roman baths\n\nThe ancient Romans are famous for their amazing engineering and buildings. One of the most incredible things they built was the public bath, or \"thermae.\" These baths were not just for getting clean; they were also places where people came to relax, exercise, and hang out with others.\n\nRoman baths had many purposes. While staying clean was important, the baths were also great for relaxing and meeting people. Romans thought that regular bathing was crucial for staying healthy. The baths were a good way to unwind after work, make new friends, and talk about politics, philosophy, and daily life.\n\nRoman baths were big and fancy. A typical bath had several areas. Bathers would start in a changing room with benches and lockers to undress and store their clothes.\n\nNext, they would go to a warm room to get used to the heat before moving to the hot room, where the water was very hot. Finally, they would cool off in the cold room after spending time in the hot water. Some bathhouses also had an exercise room for physical activities.\n\nWater was very important for Roman baths. The Romans were excellent engineers and built aqueducts to bring water from rivers and springs into the city. These aqueducts ensured a constant supply of fresh water for the baths, which helped keep the baths clean and the bathers healthy.\n\nBathing was a social activity in Roman times. People from all walks of life, from emperors to regular citizens, went to the baths. This mix of people allowed different classes to meet and share ideas. Bathhouses often had libraries, gardens, and places to eat and drink, making them popular spots for fun and culture.";
const vi = (n, k, q, a, c, why, extra) => Object.assign(k === "mc" ? mc(q, a, c, why, W8P + "VI." + n, { ctx: PASSAGE, fix: true }) : fw(q, a, why, W8P + "VI." + n, { ctx: PASSAGE }), w8("W8-VI-" + n), extra || {});
const W8C = [
  fw("Phần IV, câu 1 — sửa lỗi: «If I had left earlier yesterday, I would catch the bus.» Gõ cụm ĐÚNG thay cho 'would catch'.", acc("would have caught"), "Loại 3 ('yesterday'): would have + V3 → would have caught. Bit khoanh D và sửa đúng, cô ✓.", W8P + "IV.1", w8("W8-IV-1")),
  fw("Phần IV, câu 2 — sửa lỗi: «I wish I am taller so I could reach the top shelf.» Gõ từ ĐÚNG thay cho 'am'.", acc("{was|were}"), "Ước hiện tại → was/were. Bit sửa 'was/were', cô ✓.", W8P + "IV.2", w8("W8-IV-2")),
  fw("Phần IV, câu 3 — sửa lỗi: «She wishes she didn't forget her passport yesterday.» Gõ cụm ĐÚNG thay cho 'didn't forget'.", acc("hadn't forgotten"), "'yesterday' → hối tiếc quá khứ → hadn't forgotten. Bit đúng, cô ✓.", W8P + "IV.3", w8("W8-IV-3")),
  fw("Phần IV, câu 4 — sửa lỗi: «I wish my brother will stop borrowing my things without asking.» Gõ cụm ĐÚNG thay cho 'will stop'.", acc("would stop"), "Sau wish không dùng will → would stop (phàn nàn). Bit đúng, cô ✓.", W8P + "IV.4", w8("W8-IV-4")),
  fw("Phần IV, câu 5 — sửa lỗi: «If Tony has studied harder, he would have passed the exam last week.» Gõ cụm ĐÚNG thay cho 'has studied'.", acc("had studied"), "Loại 3: if + had + V3. Bit đúng, cô ✓.", W8P + "IV.5", w8("W8-IV-5")),
  rw("Phần V, câu 1 (Third conditional): She didn't check the weather, so she wore the wrong clothes. → If ...", acc("If she had checked the weather, she wouldn't have worn the wrong clothes.", "If she had checked the weather, she would have worn the right clothes.", "If she had checked the weather, she would have worn the correct clothes."), "Loại 3 đổi nghĩa: đã không kiểm tra → mặc sai; nếu đã kiểm tra → KHÔNG mặc sai (wouldn't have worn). Bit viết 'would have worn the wrong clothes' (cô vẫn ✓ nhưng nghĩa ngược) — vault lưu đáp án đúng nghĩa.", W8P + "V.1", w8("W8-V-1")),
  rw("Phần V, câu 2 (Third conditional): David forgot his girlfriend's birthday. She was angry with him. → If ...", acc("If David hadn't forgotten his girlfriend's birthday, she wouldn't have been angry with him."), "Hai vế đều phủ định đảo nghĩa. Bit đúng, cô ✓.", W8P + "V.2", w8("W8-V-2")),
  rw("Phần V, câu 3 (WISH): Her sister can't play badminton. → Her sister ...", acc("Her sister wishes she could play badminton."), "can't → wishes she could + V NGUYÊN MẪU (play). Bit viết 'could played' → cô trừ 0,5. ★", W8P + "V.3", w8("W8-V-3")),
  rw("Phần V, câu 4 (WISH): My classmates talk a lot when the teacher is explaining the lesson. It's annoying! → I wish ...", acc("I wish my classmates wouldn't talk a lot when the teacher is explaining the lesson."), "Phàn nàn → wouldn't + V nguyên mẫu (talk). Bit viết 'talked' → cô trừ 0,5. ★", W8P + "V.4", w8("W8-V-4")),
  rw("Phần V, câu 5 (WISH): Yesterday my uncle drove too fast, so he crashed into the traffic light. → My uncle ...", acc("My uncle wishes he hadn't driven so fast.", "My uncle wishes he hadn't driven too fast."), "Hối tiếc quá khứ → wishes he hadn't driven. Bit đúng, cô ✓.", W8P + "V.5", w8("W8-V-5")),
  vi(1, "mc", "Phần VI (bài đọc Ancient Roman baths), câu 1: What was the main purpose of the Roman baths?", ["Relaxation", "Exercise", "Hanging out", "All of the above"], 3, "Bài: relax, exercise, hang out with others → All of the above. Bit chọn D ✓."),
  vi(2, "mc", "Phần VI, câu 2: Which is NOT an area inside the Roman baths?", ["Changing room", "Warm room", "Bubble bathing room", "Cold room"], 2, "Bài kể changing room, warm room, hot room, cold room, exercise room — không có 'bubble bathing room'. Bit chọn C ✓."),
  vi(3, "mc", "Phần VI, câu 3: What was the purpose of the warm room in the bathing sequence?", ["To cool bathers down after the hottest room", "To help bathers adjust to the heat before entering the hot room", "To provide a place to store clothes before exercising", "To supply fresh water from nearby rivers"], 1, "Bài: 'get used to the heat before moving to the hot room'. Bit chọn B ✓."),
  vi(4, "mc", "Phần VI, câu 4: Why was bathing considered a social activity in Roman society?", ["People were asked to attend bath once a month.", "People from all walks of life went to baths and connected with each other.", "Baths were only for rich families in the society.", "Baths were not liked by many people in Roman society."], 1, "Bài: 'People from all walks of life … This mix of people allowed different classes to meet and share ideas.' Bit chọn B ✓."),
  vi(5, "fill", "Phần VI, câu 5 (KHÔNG quá 3 từ, lấy từ bài): The ancient Romans are well-known for their excellent ___", acc("engineering and buildings"), 0, "Bài: 'famous for their amazing engineering and buildings' → engineering and buildings (nhớ chữ s!). Bit viết 'building' thiếu s → cô ghi 0 và thêm s. ★"),
  vi(6, "fill", "Phần VI, câu 6: ___, which were constructed by engineers, were used for carrying water from rivers and springs into the city.", acc("aqueducts", "Aqueducts"), 0, "aqueducts (số nhiều vì 'were'). Bit đúng, cô ✓."),
  vi(7, "fill", "Phần VI, câu 7: The range of facilities in bathhouses helped make them popular places for both entertainment and ___", acc("culture"), 0, "Bài kết: 'popular spots for fun and culture'. Bit viết 'relaxation' rồi gạch, sửa thành culture ★ (đọc kỹ câu cuối bài).")
];

// =====================================================================
// C. TỪ VỰNG — sinh từ data-vocab.js (tools/build-vocab.py)
// =====================================================================
const VOCCH = [];
(function buildVocab() {
  const palette = ["#3fa7f5", "#41d99b", "#ffc940", "#a58bff", "#ff9147", "#ff5a5f"], icons = ["telescope", "compass", "galaxy", "puzzle", "rocket", "star", "orb", "clock"];
  VOCAB_UNITS.forEach(u => {
    u.chunks.forEach((words, ci) => {
      const items = words.map((e, i) => {
        const ref = e.src === "rv" ? "Vocabulary Reviewer " + u.unit + " (cô phát ôn HK1)" : "Từ trong thông báo HK1 — nghĩa do vault soạn (không có trong Reviewer)";
        const meta = { src: e.src, word: e.w, meaning: e.m };
        if (i % 3 === 2 && !e.n) {
          const others = words.map(x => x.m).filter(m => m !== e.m), pool = u.all.map(x => x.m).filter(m => m !== e.m);
          const d1 = others[(i * 5 + 1) % others.length] || pool[0], d2 = pool[(i * 11 + 3) % pool.length];
          const ds = [d1]; if (d2 !== d1) ds.push(d2); else ds.push(pool[(i * 11 + 4) % pool.length]);
          return mc("«" + e.w + "» nghĩa là gì?", [e.m].concat(ds), 0, e.w + " = " + e.m, ref, meta);
        }
        const hint = "Bắt đầu bằng «" + e.w.replace(/^\(/, "").charAt(0) + "» · " + e.w.replace(/[()]/g, "").trim().split(/\s+/).length + " từ · " + e.w.replace(/[()\s-]/g, "").length + " chữ cái";
        return fw("Nghĩa: «" + e.m + "»\nGõ từ / cụm từ tiếng Anh.", e.acc, e.w + " = " + e.m, ref, Object.assign({ hint, g: "canthan" }, meta));
      });
      VOCCH.push({ unit: u.unit, ci, n: u.chunks.length, items, sample: words.slice(0, 5).map(x => x.w).join(", ") });
    });
  });
})();

// ---------- ghép chặng ----------
const part = (name, items) => ({ name, items });
const ZA = "A · NGỮ PHÁP THEO TỪNG THÌ / CẤU TRÚC", ZB = "B · PHIẾU WEEK 8 (Ancient Rome & Egypt, cô chấm 46/50)", ZC = "C · TỪ VỰNG THEO UNIT (đối chiếu danh sách thi HK1)";
const CHANGS = [
  { id: "g1", zone: ZA, name: "Quá khứ đơn · was/were", short: "Quá khứ đơn", date: "Grammar Review + thông báo HK1 · 18 câu", color: "#3fa7f5", icon: "telescope", blurb: "V2, didn't + nguyên mẫu, Did…?, was/were. Câu ví dụ của cô xen câu mới (bất quy tắc: broke, saw, rode, built).", parts: [part("Quá khứ đơn", G1)] },
  { id: "g2", zone: ZA, name: "Cách đọc đuôi -ed: /t/ · /d/ · /id/", short: "Đuôi -ed", date: "Grammar Review «How to Say -ed» · 18 từ", color: "#41d99b", icon: "compass", blurb: "Nhìn âm cuối của động từ gốc (không rung → /t/, rung → /d/, t/d → /id/). Toàn bộ từ ví dụ của cô.", parts: [part("Chọn cách đọc", G2)] },
  { id: "g3", zone: ZA, name: "Quá khứ hoàn thành (had + V3)", short: "Past perfect", date: "Thông báo HK1 + kiến thức tuần 28/9 · 18 câu", color: "#ffc940", icon: "clock", blurb: "Việc xảy ra TRƯỚC một việc quá khứ: had finished, hadn't eaten, Had you brought…? By the time / After / As soon as.", parts: [part("Past perfect", G3)] },
  { id: "g4", zone: ZA, name: "Điều kiện loại 1 · if / unless", short: "Điều kiện 1", date: "Grammar Review + tuần 24–28/8 · 18 câu", color: "#a58bff", icon: "puzzle", blurb: "If + hiện tại đơn, will + V. Unless = if … not. Đảo vế bỏ dấu phẩy.", parts: [part("First conditional", G4)] },
  { id: "g5", zone: ZA, name: "Điều kiện loại 2 · tưởng tượng", short: "Điều kiện 2", date: "Grammar Review + tuần 31/8–11/9 · 18 câu", color: "#ff9147", icon: "rocket", blurb: "If + quá khứ đơn, would + V. Unless + quá khứ đơn. If I were you… Phân biệt với loại 1.", parts: [part("Second conditional", G5)] },
  { id: "g6", zone: ZA, name: "Điều kiện loại 3 · điều đã không xảy ra", short: "Điều kiện 3", date: "Tuần 5/10 + phiếu Week 8 · 18 câu", color: "#ff5a5f", icon: "star", blurb: "If + had + V3, would have + V3. Có bẫy phân biệt loại 2 / loại 3 (câu III.4 phiếu Week 8 Bit sai).", parts: [part("Third conditional", G6)] },
  { id: "g7", zone: ZA, name: "Câu ước WISH (1): hiện tại · could · would", short: "Wish hiện tại", date: "Grammar Review + tuần 12–23/10 · 18 câu", color: "#3fa7f5", icon: "galaxy", blurb: "wish + quá khứ đơn / could / would. Phàn nàn người khác → would. Sửa lỗi could played, wouldn't talked.", parts: [part("Wish: hiện tại, could, would", G7)] },
  { id: "g8", zone: ZA, name: "Câu ước WISH (2): quá khứ · chúc · tổng hợp", short: "Wish quá khứ", date: "Grammar Review + tuần 12/10 · 18 câu", color: "#41d99b", icon: "orb", blurb: "wish + had + V3 (hối tiếc), wish you good luck, và phân loại 3 kiểu wish bằng dấu hiệu thời gian.", parts: [part("Wish: quá khứ, chúc, phân loại", G8)] },
  { id: "g9", zone: ZA, name: "Mẫu câu nêu ý kiến (Express opinions)", short: "Nêu ý kiến", date: "Grammar Review «Phrases to Express Opinions» · 15 câu", color: "#ffc940", icon: "telescope", blurb: "Hỏi ý kiến · I think… because… · đồng ý (5 cách) · không đồng ý lịch sự. Phục vụ kỹ năng Nói/Viết.", parts: [part("Opinion phrases", G9)] },
  { id: "g10", zone: ZA, name: "Tổng hợp: nhận diện đúng thì / cấu trúc", short: "Tổng hợp thì", date: "20 câu mới trộn mọi thì + sửa lỗi", color: "#ff9147", icon: "trophy", blurb: "Quá khứ đơn · past perfect · điều kiện 1-2-3 · wish. Nhận dấu hiệu rồi chọn đúng — chặng thử thách cuối phần ngữ pháp.", parts: [part("Trộn các thì", G10)] },
  { id: "g11", zone: ZA, name: "Bổ sung: các thì đã dạy nhưng ngoài thông báo", short: "Bổ sung (ngoài TB)", date: "Kiến thức tuần W1–W10 · 20 câu", color: "#a58bff", icon: "puzzle", blurb: "Present perfect · past continuous · điều kiện 0 · mệnh đề quan hệ · câu hỏi đuôi. Thông báo HK1 không ghi nhưng cô đã dạy — làm sau khi xong 10 chặng trên.", parts: [part("Bổ sung ngoài thông báo", G11)] },
  { id: "p1", zone: ZB, name: "Phiếu Week 8 (1/3): từ vựng hình + nghĩa", short: "Phiếu W8 (1)", date: "Phiếu Week 8 phần I + II (1–8) · 18 câu giống hệt phiếu", color: "#a58bff", icon: "puzzle", blurb: "10 từ nhìn hình (pyramids, sphinx, Roman numerals…) và 8 nghĩa đầu của phần II. Bit đúng hết trên phiếu — gõ lại để không quên chính tả.", parts: [part("Phần I — nhìn hình, hoàn thành từ", W8A), part("Phần II — nghĩa → từ (câu 1–8)", W8Bp2)] },
  { id: "p2", zone: ZB, name: "Phiếu Week 8 (2/3): nghĩa còn lại + chọn đáp án", short: "Phiếu W8 (2)", date: "Phiếu Week 8 phần II (9–15) + III · 15 câu", color: "#ff5a5f", icon: "star", blurb: "7 nghĩa còn lại và 8 câu khoanh đáp án: điều kiện 3, wish, từ vựng. Có câu III.4 Bit từng sai (loại 2 hay loại 3?).", parts: [part("Phần II — nghĩa → từ (câu 9–15)", W8B.slice(0, 7)), part("Phần III — khoanh đáp án", W8B.slice(7))] },
  { id: "p3", zone: ZB, name: "Phiếu Week 8 (3/3): sửa lỗi · viết lại · đọc hiểu", short: "Phiếu W8 (3)", date: "Phiếu Week 8 phần IV + V + VI · 17 câu", color: "#41d99b", icon: "compass", blurb: "5 câu sửa lỗi, 5 câu viết lại (điều kiện 3 + wish) và bài đọc Ancient Roman baths. ★ = chỗ Bit bị trừ điểm (could played, wouldn't talked, buildings).", parts: [part("Phần IV — sửa lỗi", W8C.slice(0, 5)), part("Phần V — viết lại câu", W8C.slice(5, 10)), part("Phần VI — đọc hiểu Ancient Roman baths", W8C.slice(10))] }
];
const VCOL = ["#3fa7f5", "#41d99b", "#ffc940", "#a58bff", "#ff9147", "#ff5a5f"], VICO = ["galaxy", "telescope", "compass", "puzzle", "rocket", "star", "orb", "clock"];
VOCCH.forEach((v, i) => {
  CHANGS.push({ id: "v" + (i + 1), zone: ZC, name: "Từ vựng " + v.unit + " — phần " + (v.ci + 1) + "/" + v.n, short: "Từ vựng " + v.unit + " (" + (v.ci + 1) + "/" + v.n + ")", date: "Vocabulary Reviewer " + v.unit + " + thông báo HK1 · " + v.items.length + " câu", color: VCOL[i % VCOL.length], icon: VICO[i % VICO.length], blurb: "Nghĩa → gõ từ (chính tả đúng từng chữ) xen chọn nghĩa. Có: " + v.sample + "…", parts: [part("Từ vựng " + v.unit + " (" + (v.ci + 1) + "/" + v.n + ")", v.items)] });
});

// làm phẳng + xoay vị trí đáp án đúng bằng code (cố định, không random) cho mc không đặt fix
let mcK = 0;
CHANGS.forEach((ch, ci) => {
  ch.items = []; ch.sections = [];
  ch.parts.forEach(p => { const a = ch.items.length; p.items.forEach(it => ch.items.push(it)); ch.sections.push([p.name, a, ch.items.length]); });
  ch.items.forEach((it, i) => {
    it.n = i + 1; it.id = ch.id + "-" + (i + 1);
    if (it.k === "mc" && !it.fix) { const n = it.o.length, r = (mcK++ + 1) % n; if (r) { const o2 = it.o.slice(r).concat(it.o.slice(0, r)); it.c = (it.c - r + n) % n; it.o = o2; } }
  });
});
