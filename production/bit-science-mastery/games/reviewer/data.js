// DỮ LIỆU GAME "Trạm Y Tế Vũ Trụ" — Science 5CI8 · Week 11 · FIRST TERM TEST REVIEWER · Revision WS 1: Human Body System (Bit làm 17/11/2026).
// NGUỒN: raw/bit/2026-11-25-science-w9-w11-booklet-reviewer-drive-snapshot.md (chép từ 8 ảnh; "Check by Phi Linh"; cô chấm 22,5/30 — mốc đạt 24/30 = 80%).
// Ảnh Drive chỉ có Q1–Q5, Q10–Q11, Q13–Q15, Q18 (các câu Q6–Q9, Q12, Q16–Q17 và sau Q18 chưa có ảnh → chưa ingest).
// src: ph = giống hệt phiếu (đáp án theo cô chấm) · sug = vault suy · own = câu mới vault soạn.
const PR = loc => "Giống hệt First Term Test Reviewer · " + loc;
const R = "Câu mới — ôn Human Body System";
const SV = (inner, w, h) => '<svg viewBox="0 0 ' + w + " " + h + '" xmlns="http://www.w3.org/2000/svg" font-family="Arial,sans-serif" role="img">' + inner + "</svg>";

// ---------- hình ----------
// Linda: nhịp thở sau khi ngừng chạy: 40 → 15 tại phút 7 rồi đi ngang
function lindaSvg() {
  const x = m => 50 + m * 23, y = v => 150 - v * 3.2; let s = '<line x1="50" y1="10" x2="50" y2="150" stroke="#222" stroke-width="2"/><line x1="50" y1="150" x2="290" y2="150" stroke="#222" stroke-width="2"/>';
  [0, 10, 15, 20, 30, 40].forEach(v => { s += '<text x="44" y="' + (y(v) + 4) + '" text-anchor="end" font-size="11">' + v + '</text><line x1="50" y1="' + y(v) + '" x2="290" y2="' + y(v) + '" stroke="#dde" stroke-dasharray="2 3"/>'; });
  [0, 2, 4, 6, 8, 10].forEach(m => { s += '<text x="' + x(m) + '" y="166" text-anchor="middle" font-size="11">' + m + "</text>"; });
  s += '<polyline points="' + [[0, 40], [2, 33], [4, 25], [6, 20], [7, 15], [10, 15]].map(p => x(p[0]) + "," + y(p[1])).join(" ") + '" fill="none" stroke="#c62828" stroke-width="3"/>';
  s += '<text x="8" y="90" font-size="10" transform="rotate(-90 8 90)">Breathing rate (breaths per minute)</text><text x="170" y="180" text-anchor="middle" font-size="11">Time after exercise (min)</text>';
  return SV(s, 300, 188);
}
// Ali: 4 đồ thị nhịp tim nhỏ
function aliSvg() {
  const G = { 1: [[0, 0], [10, 35], [30, 38], [35, 28], [60, 28], [70, 45], [100, 45], [108, 25], [140, 25]], 2: [[0, 22], [28, 38], [36, 30], [60, 30], [100, 52], [140, 2]], 3: [[0, 20], [10, 38], [35, 38], [42, 22], [70, 22], [80, 48], [105, 48], [112, 22], [140, 22]], 4: [[0, 20], [10, 38], [35, 38], [42, 22], [70, 22], [80, 48], [105, 48], [140, 0]] }; let s = "";
  [1, 2, 3, 4].forEach((k, i) => { const ox = (i % 2) * 175 + 14, oy = Math.floor(i / 2) * 100 + 14, p = G[k].map(q => (ox + 20 + q[0]) + "," + (oy + 70 - q[1] * 1.0)).join(" ");
    s += '<text x="' + ox + '" y="' + (oy + 6) + '" font-size="14" font-weight="700">(' + k + ')</text><line x1="' + (ox + 20) + '" y1="' + (oy + 8) + '" x2="' + (ox + 20) + '" y2="' + (oy + 72) + '" stroke="#222"/><line x1="' + (ox + 20) + '" y1="' + (oy + 72) + '" x2="' + (ox + 165) + '" y2="' + (oy + 72) + '" stroke="#222"/><polyline points="' + p + '" fill="none" stroke="#2d3a8c" stroke-width="2.5"/>';
    if (k === 3) s += '<line x1="' + (ox + 20) + '" y1="' + (oy + 50) + '" x2="' + (ox + 165) + '" y2="' + (oy + 50) + '" stroke="#999" stroke-dasharray="3 3"/>'; });
  s += '<text x="190" y="214" text-anchor="middle" font-size="11" fill="#333">trục đứng: heart rate (beats/min) · trục ngang: time (min)</text>';
  return SV(s, 380, 222);
}
// sơ đồ đường đi của máu (Q13): A tim→não, B tim→phổi, C não→phổi (SAI), D thân dưới→tim
function bloodSvg() {
  let s = '<defs><marker id="ah2" markerWidth="9" markerHeight="9" refX="8" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 z" fill="#333"/></marker></defs>';
  const box = (x, y, w, t) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="30" rx="8" fill="#eef3ff" stroke="#556" stroke-width="1.5"/><text x="' + (x + w / 2) + '" y="' + (y + 20) + '" text-anchor="middle" font-size="14" font-weight="700">' + t + "</text>";
  s += box(110, 8, 100, "brain") + box(190, 90, 90, "lungs") + box(110, 170, 100, "heart") + box(60, 245, 200, "lower parts of the body");
  const ar = (x1, y1, x2, y2, L, lx, ly) => '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#333" stroke-width="2.2" marker-end="url(#ah2)"/><circle cx="' + lx + '" cy="' + ly + '" r="12" fill="#ff7a00"/><text x="' + lx + '" y="' + (ly + 5) + '" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">' + L + "</text>";
  s += ar(140, 170, 140, 40, "A", 122, 105) + ar(190, 175, 235, 122, "B", 226, 156) + ar(205, 36, 240, 90, "C", 242, 56) + ar(160, 245, 160, 202, "D", 142, 224);
  return SV(s, 320, 290);
}
const SYS = [["Ovary", "Uterus", "Vagina"], ["Penis", "Testis"]];

// =====================================================================
// CHẶNG 1 — Hệ sinh sản + hô hấp (Q1, Q2, air sac, Q3)
// =====================================================================
const V1 = [
  fw("Q1(i) — System X (FEMALE). Part A: the oval organ at the end of each tube that makes egg cells. Name it.", "ovary", "A = OVARY (buồng trứng): làm ra trứng (ovum). Bit viết 'Ovary' nhưng cô GẠCH ✗ ở chữ — nhiều khả năng do viết chữ ‘y’ cuối bị đọc thành ‘g’; gõ chậm: o-v-a-r-y.", PR("Q1(i) · cô gạch"), { pid: "V-Q1-A", hard: true }),
  fw("Q1(ii) — Part B: the thick lining inside the uterus (the part shed in menstruation). Name it.", acc("uterus lining", "lining of the uterus", "uterus wall", "uterine lining", "lining of uterus", "uterus"), "B = UTERUS LINING (lớp niêm mạc tử cung) — bong ra khi hành kinh. Bit ✓.", PR("Q1(ii)"), { pid: "V-Q1-B" }),
  fw("Q1(iii) — Part C: the tube at the bottom where sperm enters the female body. Name it.", "vagina", "C = VAGINA. Bit ✓.", PR("Q1(iii)"), { pid: "V-Q1-C" }),
  fw("Q1(iv) — System Y (MALE). Part D: the organ at the lower middle that carries the sperm out of the body. Name it.", "penis", "D = PENIS. Bit để TRỐNG — cô viết đỏ 'Penis'. Nhớ: hệ nam = testis (làm tinh trùng) + sperm duct + penis.", PR("Q1(iv) · Bit bỏ trống"), { pid: "V-Q1-D", hard: true }),
  fw("Q1(v) — Part E: the pair of organs that make the male sex cells. Name it.", acc("testis", "testes", "testicle", "testicles"), "E = TESTIS (số nhiều: testes). Bit viết 'Testis' ✓.", PR("Q1(v)"), { pid: "V-Q1-E" }),
  fw("Q1 — Which of the parts A, B, C, D and E produce the CELLS necessary for reproduction? (gõ chữ cái)", lst("a", "e"), "Chỉ A (ovary → trứng) và E (testis → tinh trùng) TẠO RA tế bào sinh sản. B, C, D không tạo tế bào. Bit ✓.", PR("Q1b"), { pid: "V-Q1b", g: "sangtao" }),
  fw("Q2 — What is the process called when a sperm cell from a male joins with an egg cell from a female?", acc("fertilisation", "fertilization"), "FERTILISATION (thụ tinh). Bit ✓.", PR("Q2"), { pid: "V-Q2" }),
  mc("Q3 (air sac) — Jon has just INHALED. Gases pass between the air sac and the tiny blood vessel. Which is correct?", ["Oxygen goes from the blood into the air sac; carbon dioxide goes from the air sac into the blood", "Carbon dioxide goes from the blood into the air sac; oxygen goes from the air sac into the blood", "Water vapour goes from the blood into the air sac; oxygen goes out of the body"], 1, "Ở phế nang: CO₂ đi từ máu RA khí (rồi thở ra); oxygen đi từ khí VÀO máu. Bit chọn (d) đúng ✓.", PR("Q — air sac · gas A/B"), { pid: "V-Qair", g: "sangtao", hard: true }),
  fw("Q3a(i) — Pauline’s model: the SYRINGE BARREL represents which part of the body?", acc("chest cavity", "chest", "rib cage", "thorax", "the chest cavity", "chest cavity (rib cage)"), "Ống tiêm (barrel) = khoang ngực (chest cavity / rib cage). Bit ✓.", PR("Q3a(i)"), { pid: "V-Q3a1" }),
  fw("Q3a(ii) — The BALLOON in the model represents the ___.", acc("lung", "lungs", "a lung"), "Quả bóng = phổi (lung). Bit ✓. (Rubber sheet + plunger = diaphragm.)", PR("Q3a(ii)"), { pid: "V-Q3a2" }),
  mc("Q3b — State ONE difference between the air ENTERING the lungs and the air LEAVING the lungs.", ["Air entering has more oxygen and less carbon dioxide", "Air entering has more carbon dioxide and less oxygen", "Air entering is colder and has no oxygen"], 0, "Khí HÍT VÀO nhiều oxygen, ít CO₂; khí THỞ RA ít oxygen, nhiều CO₂. Bit để trống — cô viết ‘Air entering the lungs contains more oxygen and less carbon dioxide’.", PR("Q3b · cô viết"), { pid: "V-Q3b", hard: true }),
  mc("Q3c — The gills of a fish have MANY FOLDS. How does this help the fish take in oxygen?", ["It increases the surface area so more oxygen can be taken in", "It lets the air get in easily", "It makes the gills heavier so the fish sinks"], 0, "Nhiều nếp gấp → DIỆN TÍCH BỀ MẶT lớn → hấp thụ được nhiều oxygen hơn. Bit viết ‘Air can get in easily’ ✗ — cô cần ý ‘tăng diện tích (surface area)’.", PR("Q3c · cô gạch"), { pid: "V-Q3c", g: "sangtao", hard: true })
];

// =====================================================================
// CHẶNG 2 — Tuần hoàn + đọc số liệu/đồ thị (Q5, Q11, Ali, Q13)
// =====================================================================
const V2 = [
  fw("Q5a — Jane’s pulse rate is measured in bpm. What does ‘bpm’ stand for?", acc("beats per minute", "beat per minute", "beats per min"), "bpm = BEATS PER MINUTE (nhịp mỗi phút). Bit ✓.", PR("Q5a"), { pid: "V-Q5a" }),
  mc("Q5b — Speed of cycling (m/min) → heart rate (bpm): 10→80 · 30→90 · 50→100 · 70→100 · 90→100. Which sentence DESCRIBES the relationship?", ["As the speed increases, the heart rate increases up to 100 bpm at 50 m/min, then stays at 100 bpm", "When Jane cycles faster her body needs more food and oxygen", "The heart rate always goes up by 10 bpm for each speed"], 0, "‘Describe the relationship’ = MÔ TẢ SỐ LIỆU (tăng từ 80 lên 100 bpm đến tốc độ 50, sau đó đứng yên ở 100). Bit viết lời GIẢI THÍCH (cần thức ăn và oxygen) → cô gạch ✗ vì đề hỏi mô tả, giải thích là câu (c).", PR("Q5b · cô gạch"), { pid: "V-Q5b", g: "sangtao", hard: true, svg: tbl(["Speed of cycling (m/min)", "Heart rate (bpm)"], [["10", "80"], ["30", "90"], ["50", "100"], ["70", "100"], ["90", "100"]]) }),
  mc("Q5c — EXPLAIN why the heart rate increases when we exercise.", ["The body needs more food and oxygen, so the heart pumps faster", "The heart gets tired and beats randomly", "The blood vessels become empty"], 0, "Giải thích = NÊU LÝ DO: cơ cần thêm oxygen + thức ăn nên tim bơm nhanh hơn. Bit ✓ (cô ghi ‘no need’ vì Bit lặp lại ý ở câu (b)).", PR("Q5c"), { pid: "V-Q5c", g: "sangtao" }),
  fw("Q10(a) — Which organ controls everything in the body?", "brain", "BRAIN (não) điều khiển mọi hoạt động. Bit ✓.", PR("Q10a"), { pid: "V-Q10a" }),
  fw("Q10(b) — Which organs are in PAIRS (lungs, heart, stomach, brain, kidneys)? (gõ 2 cơ quan)", lst("lungs", "kidneys"), "Có CẶP (hai bên): lungs (2 lá phổi) và kidneys (2 quả thận). Tim, dạ dày, não chỉ có một. Bit ✓.", PR("Q10b"), { pid: "V-Q10b", g: "kiennhan" }),
  mc("Q10(c) — What is the function of the HEART?", ["To pump blood to all parts of the body", "To digest food", "To control everything in the body"], 0, "Heart = bơm máu đi khắp cơ thể. Bit viết ‘pump blood to all the parts’ ✓.", PR("Q10c"), { pid: "V-Q10c" }),
  fw("Q11a — Graph: after Linda stops running, her breathing rate falls from 40 and then stays flat from minute 7. State her NORMAL breathing rate (viết đủ đơn vị).", acc("15 breaths per minute", "15 breaths per min", "15 breaths/min", "15 breaths a minute", "15 beats per minute", "15 beats per min", "15 breath per minute"), "Nhịp thở BÌNH THƯỜNG = giá trị đồ thị đi ngang = 15 breaths per minute. Bit viết ‘15 bpm’ → cô gạch ✗ vì cần đơn vị đúng: bpm là beats per minute (nhịp tim); thở là BREATHS per minute.", PR("Q11a · cô gạch"), { pid: "V-Q11a", g: "sangtao", hard: true, svg: lindaSvg() }),
  mc("Q11b — Based on the graph, what happened to Linda’s breathing rate once she stopped running?", ["It fell, because her body stopped needing so much food and oxygen", "It increased, because she was tired", "It did not change"], 0, "Ngừng chạy → cơ cần ít oxygen hơn → nhịp thở GIẢM dần về mức bình thường. Bit ✓.", PR("Q11b"), { pid: "V-Q11b", g: "sangtao", svg: lindaSvg() }),
  mcf("Q — Ali walks slowly 10 min, rests on a bench 10 min, jogs home at a constant speed 20 min, then rests on his sofa. Which graph shows his heart rate?", ["(1)", "(2)", "(3)", "(4)"], 2, "Đi bộ chậm = mức vừa; nghỉ = thấp (đường nét đứt); chạy đều = CAO và ĐI NGANG; nghỉ trên sofa = GIẢM VỀ mức nghỉ (không về 0). Chỉ (3) đúng. Bit chọn (3) ✓.", PR("Q — Ali"), { pid: "V-Qali", g: "sangtao", hard: true, svg: aliSvg() }),
  mcf("Q13 — Arrows A, B, C, D show how blood travels. Which arrow is INCORRECT?", ["A", "B", "C", "D"], 2, "Từ não máu phải đi VỀ tim, không đi thẳng sang phổi. Mũi tên C (não → phổi) là SAI. Bit ✓.", PR("Q13"), { pid: "V-Q13", g: "sangtao", hard: true, svg: bloodSvg() }),
  mc("Blood flowing from the LUNGS back to the heart is rich in …", ["oxygen", "carbon dioxide", "waste substances only"], 0, "Qua phổi máu nhận oxygen và thải CO₂ nên máu từ phổi về tim giàu oxygen.", R, OWN),
  mc("Blood flowing from the BODY back to the heart contains more …", ["carbon dioxide", "oxygen", "air"], 0, "Cơ thể đã dùng oxygen và thải CO₂ vào máu nên máu từ cơ thể về tim nhiều CO₂.", R, OWN)
];

// =====================================================================
// CHẶNG 3 — Cơ quan + hệ hô hấp (Q14, Q15, Q18)
// =====================================================================
const V3 = [
  mc("Q14(a) — What is the function of the BRAIN?", ["Brings oxygen into the body", "Controls everything in the body", "Digests food", "Takes food into the body"], 1, "Brain = điều khiển mọi thứ trong cơ thể. Bit ✓.", PR("Q14a"), { pid: "V-Q14a" }),
  mcf("Q15 — Which of the following are carried by blood? (A water · B oxygen · C carbon dioxide · D dissolved food · E waste substances)", ["(1) A and B only", "(2) C and E only", "(3) A, B and D only", "(4) A, B, C, D and E"], 3, "Máu chở TẤT CẢ: nước, oxygen, CO₂, thức ăn hoà tan và chất thải. Bit chọn (4) ✓.", PR("Q15"), { pid: "V-Q15", g: "kiennhan" }),
  fw("Q18(i) — The diagram shows the human respiratory system. Part A (two spongy organs in the chest): name it.", acc("lungs", "lung"), "A = LUNGS (phổi). Bit ✓.", PR("Q18(i)"), { pid: "V-Q18a" }),
  fw("Q18(i) — Part B (the air tube from the throat down to the lungs): name it.", acc("trachea", "windpipe"), "B = TRACHEA (khí quản). Bit ✓. Chính tả t-r-a-c-h-e-a.", PR("Q18(i)"), { pid: "V-Q18b" }),
  fw("Q18(ii) — What is the function of part A (the lungs)? (gõ ngắn)", acc("help us breathe", "to help us breathe", "helps us breathe", "breathing", "to breathe", "breathe", "gas exchange", "for breathing", "exchange gases", "take in oxygen", "to take in oxygen and remove carbon dioxide"), "Lungs: giúp chúng ta THỞ (breathe) — trao đổi khí: nhận oxygen, thải CO₂. Bit để trống — cô viết ‘Help us breathe’.", PR("Q18(ii) · Bit bỏ trống"), { pid: "V-Q18c", hard: true }),
  mc("Which organ pumps blood around the body?", ["Kidneys", "Heart", "Stomach"], 1, "Heart là cơ bơm máu.", R, OWN),
  mc("Which organs clean the blood and make urine?", ["Kidneys", "Lungs", "Brain"], 0, "Kidneys (thận) lọc máu, thải chất thải qua nước tiểu.", R, OWN),
  mc("Which organ digests food?", ["Heart", "Stomach", "Brain"], 1, "Stomach (dạ dày) nhào trộn và tiêu hoá thức ăn.", R, OWN)
];

// =====================================================================
// CHẶNG 4 — Level Up: viết câu trả lời đủ ý (câu mới)
// =====================================================================
const V4 = [
  mc("Fish gills have many folds. The BEST scientific answer to ‘how does this help the fish?’ is …", ["More surface area to take in more oxygen from the water", "The folds make the gills strong", "The folds help the fish swim"], 0, "Cấu trúc → chức năng: nhiều nếp → diện tích lớn → trao đổi khí nhiều hơn.", R, OWN),
  mc("In the lungs, the air sacs (alveoli) have very THIN walls. Why?", ["So gases can pass quickly between the air and the blood", "So the lungs are lighter", "So blood cannot enter"], 0, "Thành mỏng giúp oxygen và CO₂ khuếch tán nhanh giữa phế nang và mao mạch.", R, OWN),
  fw("In Pauline’s syringe model, pulling the plunger DOWN is like the diaphragm moving ___ when we breathe in.", acc("down", "downwards", "downward", "down."), "Hít vào: cơ hoành co và HẠ xuống → khoang ngực rộng → phổi (bóng) phồng lên.", R, OWN),
  fw("In the model, the rubber sheet and the plunger represent the ___.", "diaphragm", "Tấm cao su + piston = DIAPHRAGM (cơ hoành).", R, OWN),
  mc("When asked to ‘DESCRIBE the relationship’ between two variables in a table you should …", ["use the numbers: say how one changes when the other changes", "explain the biology only", "copy the question"], 0, "‘Describe’ = nói số liệu thay đổi thế nào. ‘Explain’ = nêu lý do. Hai việc khác nhau!", R, OWN),
  mc("When asked to ‘EXPLAIN why’, a good answer gives …", ["a reason (cause)", "only a number from the graph", "one word"], 0, "‘Explain’ = nêu nguyên nhân: ‘because the body needs more oxygen…’.", R, OWN),
  fw("Breathing rate is measured in ___ per minute.", acc("breaths", "breath"), "Breathing rate = BREATHS per minute. Heart rate/pulse = BEATS per minute (bpm). Đừng lẫn đơn vị!", R, Object.assign({ hard: true }, OWN)),
  mc("After hard exercise, the heart rate and breathing rate both …", ["increase, because the muscles need more oxygen", "decrease, because muscles need more oxygen", "stay the same, because the body does not change"], 0, "Cơ vận động cần nhiều oxygen → tim và phổi làm việc nhanh hơn.", R, OWN),
  mc("Fertilisation happens in the …", ["oviduct", "uterus", "vagina"], 0, "Thụ tinh xảy ra ở OVIDUCT (ống dẫn trứng); sau đó em bé phát triển ở tử cung.", R, OWN),
  mc("An experiment gives one unusual result. The best way to make the data more RELIABLE is to …", ["repeat the measurement and calculate the average", "ignore every result", "measure only once, quickly"], 0, "Lặp lại nhiều lần rồi lấy trung bình giảm sai số.", R, OWN),
  mc("Which body part protects the lungs?", ["Skull", "Rib cage", "Skin only"], 1, "Rib cage (lồng ngực/xương sườn) bảo vệ phổi và tim.", R, OWN),
  mc("Which sentence about the male and female systems is correct?", ["Testes make sperm; ovaries make eggs", "Ovaries make sperm; testes make eggs", "Both make blood"], 0, "Testis (tinh hoàn) = tinh trùng; ovary (buồng trứng) = trứng.", R, OWN)
];

const CHANGS = [
  { id: "v1", name: "Chặng 1 · Sinh sản + hô hấp", short: "Sinh sản & thở", date: "Reviewer Q1–Q3 · cô trừ 5 điểm ở chặng này (12 câu)", color: "#ff5a8a", icon: "telescope", blurb: "Tên bộ phận hệ nam/nữ, trao đổi khí ở phế nang, mô hình ống tiêm, nếp gấp mang cá.",
    recap: ["Làm ra tế bào sinh sản: OVARY (nữ → trứng) và TESTIS (nam → tinh trùng). Hệ nam còn có sperm duct + PENIS. Thụ tinh = FERTILISATION.", "Ở phế nang: CO₂ đi từ máu ra khí; OXYGEN đi từ khí vào máu. Khí hít vào nhiều oxygen, ít CO₂; khí thở ra ngược lại.", "Mô hình ống tiêm: barrel = chest cavity; balloon = lung; rubber sheet/plunger = diaphragm.", "Mang cá có nhiều NẾP GẤP → tăng DIỆN TÍCH BỀ MẶT → lấy nhiều oxygen hơn."], parts: [part("Q1–Q3", V1)] },
  { id: "v2", name: "Chặng 2 · Tuần hoàn + đọc đồ thị", short: "Số liệu", date: "Reviewer Q5, Q11, Ali, Q13 · cô trừ ở Q5b, Q11a (12 câu)", color: "#3fa7f5", icon: "compass", blurb: "Mô tả vs giải thích, đơn vị đúng (breaths ≠ beats), đồ thị nhịp thở và nhịp tim, mũi tên máu.",
    recap: ["‘DESCRIBE’ = nói số liệu thay đổi thế nào (tăng đến 100 rồi đi ngang). ‘EXPLAIN’ = nêu LÝ DO (cơ cần thêm oxygen và thức ăn). Hai câu khác nhau — đừng chép lẻ lẫn nhau.", "Đơn vị: nhịp tim/mạch = BEATS per minute (bpm); nhịp thở = BREATHS per minute. Viết đủ đơn vị.", "Đồ thị sau khi ngừng chạy: nhịp thở GIẢM về mức bình thường rồi đi ngang (ở đây 15). Sau khi chạy xong, nhịp tim cũng giảm VỀ mức nghỉ, không về 0.", "Máu: tim → phổi (lấy oxygen) → tim → cơ thể → tim. Từ não máu về TIM, không sang phổi."], parts: [part("Q5 · Q10–Q11 · Ali · Q13", V2)] },
  { id: "v3", name: "Chặng 3 · Cơ quan trong cơ thể", short: "Cơ quan", date: "Reviewer Q14, Q15, Q18 · Bit bỏ trống ý ‘help us breathe’ (8 câu)", color: "#41d99b", icon: "puzzle", blurb: "Chức năng não, tim, thận, dạ dày, phổi; máu chở những gì; viết chức năng của phổi.",
    recap: ["BRAIN điều khiển · HEART bơm máu · LUNGS giúp THỞ (trao đổi khí) · KIDNEYS lọc máu · STOMACH tiêu hoá.", "Máu chở: nước, oxygen, CO₂, thức ăn hoà tan, chất thải — tất cả!", "Hỏi chức năng thì viết một câu ngắn: ‘Lungs help us breathe (take in oxygen and remove carbon dioxide).’ — không được bỏ trống."], parts: [part("Q14 · Q15 · Q18 + câu mới", V3)] },
  { id: "v4", name: "Chặng 4 · Level Up — viết câu trả lời đủ ý", short: "Level Up", date: "Câu mới (12) nhắm đúng chỗ cô trừ điểm: cấu trúc → chức năng, mô tả vs giải thích", color: "#a58bff", icon: "star", blurb: "Biết lập luận như thí sinh đạt: cấu trúc → chức năng, đơn vị, độ tin cậy của phép đo, mô hình.",
    recap: ["Cấu trúc → chức năng: nếp gấp mang cá, thành mỏng phế nang, tấm piston (cơ hoành).", "Phép đo lạ → LẶP LẠI + lấy trung bình để đáng tin cậy.", "Mốc đạt của bài là 24/30 (80%): Bit được 22,5 — thiếu 1,5 điểm = ~3 ý ‘nhỏ’ ở các chặng trên."], parts: [part("Câu mới", V4)] }
];
finalize(CHANGS, { n: 18, name: "Boss — Trạm Y Tế Vũ Trụ", mins: 0 });
