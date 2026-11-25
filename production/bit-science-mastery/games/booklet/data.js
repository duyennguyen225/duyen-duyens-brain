// DỮ LIỆU GAME "Tàu Cẩm Nang Tinh Vân" — Science 5CI8 · Week 11 · FIRST TERM TEST — REVISION BOOKLET (8 phần, 80 điểm), Bit.
// NGUỒN: raw/bit/2026-11-25-science-w9-w11-booklet-reviewer-drive-snapshot.md (chép từ 13 ảnh Booklet; cô chấm đỏ). Bảng điểm bìa: I 8,5/11 · II 6,5/8 · III 9,5/11 · IV 8,5/10 · V 12/15 · VI–VIII để trống từng ô · TỔNG 69,5/80.
// src: ph = giống hệt phiếu (đáp án theo cô chấm) · sug = đề của phiếu nhưng cô không để dấu rõ (vault suy) · own = câu mới vault soạn.
const PB = loc => "Giống hệt Revision Booklet · " + loc;
const R = "Câu mới — ôn kiến thức Booklet";
const SV = (inner, w, h) => '<svg viewBox="0 0 ' + w + " " + h + '" xmlns="http://www.w3.org/2000/svg" font-family="Arial,sans-serif" role="img">' + inner + "</svg>";

// ---------- hình ----------
// 3 ô hạt a (đặc) / b (lỏng) / c (khí)
function particleSvg() {
  let s = "";
  const solid = [], liquid = [[30, 30], [52, 28], [75, 34], [34, 55], [58, 58], [80, 60], [42, 80], [66, 82], [28, 76]], gas = [[20, 22], [70, 18], [50, 45], [85, 55], [25, 70], [60, 82], [88, 85]];
  for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) solid.push([18 + c * 17, 18 + r * 17]);
  [[solid, 0, "a", 8], [liquid, 120, "b", 9], [gas, 240, "c", 8]].forEach(g => { s += '<rect x="' + (g[1] + 4) + '" y="4" width="105" height="105" fill="#f4f6ff" stroke="#556"/>'; g[0].forEach(p => { s += '<circle cx="' + (g[1] + 4 + p[0] * 0.95) + '" cy="' + (4 + p[1] * 0.95) + '" r="' + g[3] + '" fill="#6d7bd6" stroke="#333"/>'; }); s += '<text x="' + (g[1] + 56) + '" y="128" text-anchor="middle" font-size="16" font-weight="700" fill="#111">' + g[2] + "</text>"; });
  return SV(s, 350, 138);
}
// biểu đồ cột nhịp thở (Q13): Sitting 15, Walking 12, Jogging 24
function barSvg() {
  const D = [["Sitting", 15], ["Walking", 12], ["Jogging", 24]]; let s = '<line x1="40" y1="10" x2="40" y2="140" stroke="#222" stroke-width="2"/><line x1="40" y1="140" x2="250" y2="140" stroke="#222" stroke-width="2"/>';
  [0, 10, 20, 30].forEach(v => { s += '<text x="34" y="' + (144 - v * 4) + '" text-anchor="end" font-size="11" fill="#222">' + v + '</text><line x1="38" y1="' + (140 - v * 4) + '" x2="250" y2="' + (140 - v * 4) + '" stroke="#ccd" stroke-dasharray="2 3"/>'; });
  D.forEach((d, i) => { s += '<rect x="' + (60 + i * 65) + '" y="' + (140 - d[1] * 4) + '" width="40" height="' + d[1] * 4 + '" fill="#2d3a8c"/><text x="' + (80 + i * 65) + '" y="156" text-anchor="middle" font-size="12" fill="#111">' + d[0] + "</text>"; });
  s += '<text x="8" y="80" font-size="11" fill="#222" transform="rotate(-90 8 80)">breaths per minute</text>';
  return SV(s, 270, 166);
}
// đồ thị đường nhịp mạch 10 tuổi (Q9): 1pm 80, 2pm 82, 3pm 75, 4pm 76, 5pm 74, 6pm 80
function pulseSvg() {
  const T = ["1PM", "2PM", "3PM", "4PM", "5PM", "6PM"], V = [80, 82, 75, 76, 74, 80], y = v => 150 - (v - 70) * 10; let s = '<line x1="46" y1="10" x2="46" y2="150" stroke="#222" stroke-width="2"/><line x1="46" y1="150" x2="290" y2="150" stroke="#222" stroke-width="2"/>';
  [70, 74, 78, 82].forEach(v => { s += '<text x="40" y="' + (y(v) + 4) + '" text-anchor="end" font-size="11">' + v + '</text><line x1="46" y1="' + y(v) + '" x2="290" y2="' + y(v) + '" stroke="#dde" stroke-dasharray="2 3"/>'; });
  let pts = V.map((v, i) => (60 + i * 46) + "," + y(v)).join(" "); s += '<polyline points="' + pts + '" fill="none" stroke="#c62828" stroke-width="3"/>';
  V.forEach((v, i) => { s += '<circle cx="' + (60 + i * 46) + '" cy="' + y(v) + '" r="4" fill="#c62828"/><text x="' + (60 + i * 46) + '" y="166" text-anchor="middle" font-size="11">' + T[i] + "</text>"; });
  s += '<text x="10" y="90" font-size="11" transform="rotate(-90 10 90)">Pulse rate (bpm)</text>';
  return SV(s, 300, 176);
}

// =====================================================================
// CHẶNG 1 — I. The circulatory system (Q1–Q9) · cô 8,5/11
// =====================================================================
const B1 = [
  fw("Q1 — What are the THREE parts of the circulatory system? (gõ 3 ý)", lst("heart", "blood", "blood vessels"), "Hệ tuần hoàn gồm heart (tim), blood (máu), blood vessels (mạch máu). Bit ✓.", PB("I · Q1"), { pid: "B-Q1", g: "kiennhan" }),
  fw("Q2 — The TWO substances carried by the blood. (gõ 2 ý)", [].concat(lst("oxygen", "waste substances"), lst("oxygen", "waste"), lst("oxygen", "wastes")), "Máu chở oxygen (và thức ăn) đi nuôi cơ thể, và chở waste substances (chất thải) đi. Bit ✓.", PB("I · Q2"), { pid: "B-Q2", g: "kiennhan" }),
  fw("Q3 — The process of the heart pumping blood around the body is called ___.", "circulation", "Tim bơm máu đi khắp cơ thể = CIRCULATION. Bit ✓. (Ở Week 12 Bit từng viết nhầm 'heart rate'.)", PB("I · Q3"), { pid: "B-Q3" }),
  fw("Q4 — The THREE types of blood vessels. (gõ 3 loại)", [].concat(lst("vein", "capillary", "artery"), lst("veins", "capillaries", "arteries")), "Vein (tĩnh mạch, về tim), artery (động mạch, ra khỏi tim), capillary (mao mạch, thành mỏng trao đổi chất). Chính tả capillary: c-a-p-i-l-l-a-r-y. Bit ✓.", PB("I · Q4"), { pid: "B-Q4", g: "kiennhan" }),
  fw("Q5 — Name ONE factor that affects heart rate (apart from exercise).", acc("age", "health", "time of day", "mass", "anxiety", "emotions", "anxiety/emotions", "anxiety / emotions", "body mass", "stress", "fitness"), "Các yếu tố ảnh hưởng nhịp tim: age (tuổi), health (sức khoẻ), time of day (giờ trong ngày), mass (khối lượng cơ thể), anxiety/emotions (lo lắng/cảm xúc). Bit liệt kê đủ 5, cô trừ 0,5 (có chữ bị gạch ở ý (a) Age).", PB("I · Q5 · cô trừ 0,5"), { pid: "B-Q5", g: "tinhtao" }),
  mc("Q6 — Why does the heart rate INCREASE when your body is more active?", ["The body needs more oxygen and food", "The body needs less oxygen", "The blood vessels become smaller and closed"], 0, "Vận động → cơ cần nhiều oxygen và thức ăn hơn → tim đập nhanh hơn để chở nhiều hơn. Bit viết 'the body needs more oxygen and food' ✓.", PB("I · Q6"), { pid: "B-Q6", g: "sangtao" }),
  mc("Q8 — Students measured heart rate: Elephant (5000 kg) 30 bpm · Hen (2 kg) 312 bpm · Rat (0.2 kg) 420 bpm. Whose prediction is supported?", ["Alan: the larger the mass, the LOWER its heart rate", "Daisy: heavier vertebrates have a HIGHER heart rate", "Malti: mass does NOT affect heart rate"], 0, "Khối lượng tăng (rat → hen → elephant) thì nhịp tim GIẢM (420 → 312 → 30) → Alan đúng. Bit ✓.", PB("I · Q8"), { pid: "B-Q8", g: "sangtao", svg: tbl(["Vertebrate", "Mass (kg)", "Heart rate (bpm)"], [["Elephant", "5000", "30"], ["Hen", "2", "312"], ["Rat", "0.2", "420"]]) }),
  mc("Q9 — The graph shows the average pulse rate of a ten-year-old girl. What was she MOST LIKELY doing from 5:00 pm to 6:00 pm?", ["Reading a book", "Baking cookies", "Jogging in the park", "Sleeping"], 2, "Từ 5 pm (74) đến 6 pm (80) mạch TĂNG rõ → cô bé đang vận động (jogging). Đọc sách/ngủ làm mạch thấp hoặc giảm. Bit ✓.", PB("I · Q9"), { pid: "B-Q9", g: "sangtao", svg: pulseSvg() }),
  mc("Which type of blood vessel carries blood AWAY from the heart?", ["Vein", "Capillary", "Artery"], 2, "Artery đưa máu RA khỏi tim (away). Vein đưa máu VỀ tim.", R, OWN),
  mc("A small beat you can feel under the skin at your wrist is called the ___.", ["pulse", "circulation", "breathing rate"], 0, "PULSE = nhịp sờ thấy dưới da do áp lực của máu; đo bằng bpm (beats per minute).", R, OWN),
  fw("bpm stands for beats per ___.", "minute", "bpm = beats per minute (số nhịp mỗi phút). Bit viết 'Beat per minute' ✓ (ở Reviewer).", R, OWN),
  mc("The left side of the heart pumps blood to …", ["the lungs only", "the whole body", "the brain only"], 1, "Bên TRÁI bơm máu giàu oxy đi cả cơ thể; bên PHẢI chỉ bơm tới phổi.", R, OWN)
];

// =====================================================================
// CHẶNG 2 — II. The respiratory system (Q10–Q14) · cô 6,5/8
// =====================================================================
const B2 = [
  fw("Q10 — The AIR TUBE (windpipe) that carries air from the nose and mouth down to the lungs.", acc("trachea", "windpipe"), "TRACHEA (khí quản) = windpipe. Bit ✓.", PB("II · Q10 · A"), { pid: "B-Q10-A" }),
  fw("Q10 — The two organs in the chest where gas exchange happens.", acc("lungs", "lung"), "LUNGS (phổi). Bit ✓.", PB("II · Q10 · B"), { pid: "B-Q10-B", g: "tinhtao" }),
  fw("Q10 — Air goes into the body through the mouth or the ___.", "nose", "Không khí vào qua mũi (nose) hoặc miệng (mouth). Bit ✓.", PB("II · Q10 · C/D"), { pid: "B-Q10-C" }),
  fw("Q10 — The tubes that branch from the trachea into each lung (số nhiều).", acc("bronchi", "bronchus", "bronchial tubes", "bronchioles"), "BRONCHI (phế quản): chia nhánh từ khí quản vào từng lá phổi. Bit viết 'Brochi' thiếu chữ n — cô vẫn ✓ nhưng gõ đúng: b-r-o-n-c-h-i.", PB("II · Q10 · E"), { pid: "B-Q10-E" }),
  fw("Q10 — The muscle below the lungs that moves up and down when we breathe.", "diaphragm", "DIAPHRAGM (cơ hoành). Bit ✓.", PB("II · Q10 · F"), { pid: "B-Q10-F" }),
  mcf("Q11 — Lungs EXPAND / fill with air.", INEX, 0, "Hít vào (inhalation): phổi giãn ra, đầy không khí. Bit ✓.", PB("II · Q11"), { pid: "B-Q11-1" }),
  mcf("Q11 — Lungs get SMALLER / air is pushed out.", INEX, 1, "Thở ra (exhalation): phổi nhỏ lại, đẩy khí ra. Bit ✓.", PB("II · Q11"), { pid: "B-Q11-2" }),
  mcf("Q11 — Chest moves UP and OUT.", INEX, 0, "Ngực nâng lên và nở ra = INHALATION. Bit đã tick cả hai cột ✗ — chỉ được tick MỘT cột.", PB("II · Q11 · cô gạch"), { pid: "B-Q11-3", hard: true }),
  mcf("Q11 — Chest moves DOWN and IN.", INEX, 1, "Ngực hạ xuống và co vào = EXHALATION. Bit đã tick cả hai cột ✗ — mỗi dòng chỉ một đáp án.", PB("II · Q11 · cô gạch"), { pid: "B-Q11-4", hard: true }),
  mcf("Q11 — Diaphragm CONTRACTS / moves DOWN.", INEX, 0, "Cơ hoành co và hạ xuống → ngực rộng → hít vào (inhalation). Bit ✓.", PB("II · Q11"), { pid: "B-Q11-5" }),
  mcf("Q11 — Diaphragm RELAXES / moves UP.", INEX, 1, "Cơ hoành giãn, nâng lên → ngực hẹp → thở ra (exhalation). Cô trừ 0,5 ở dòng này.", PB("II · Q11 · cô trừ 0,5"), { pid: "B-Q11-6", hard: true }),
  fw("Q12 — Which bone protects our lungs?", acc("rib", "ribs", "rib cage"), "RIB (xương sườn) tạo lồng ngực che chắn phổi. Bit ✓.", PB("II · Q12"), { pid: "B-Q12" }),
  mc("Q13 — Nafi measured breathing rate: sitting 15 · walking 12 · jogging 24 breaths per minute. Which part of the results is UNUSUAL?", ["Sitting has a higher breathing rate than walking", "Jogging has the highest breathing rate", "Jogging is higher than sitting"], 0, "Bất thường = đi bộ (12) lại THẤP hơn ngồi (15), trong khi vận động nhiều hơn phải thở nhanh hơn. Bit ✓.", PB("II · Q13a"), { pid: "B-Q13a", g: "sangtao", svg: barSvg() }),
  mc("Q13 — How can Nafi lower the chance of an UNUSUAL result?", ["Calculate it correctly", "Repeat the measurement and take the average", "Measure only once but faster"], 1, "Muốn kết quả đáng tin: LẶP LẠI phép đo nhiều lần rồi lấy trung bình. Bit viết 'Calculate it correctly' ✗ → cô sửa 'repeat'.", PB("II · Q13b · cô gạch"), { pid: "B-Q13b", g: "sangtao", hard: true }),
  mc("Q14 — The two gases exchanging when a person breathes are …", ["Oxygen and carbon monoxide", "Carbon dioxide and oxygen", "Nitrogen and sulfur dioxide", "Sulfur dioxide and oxygen"], 1, "Ở phế nang: oxygen đi vào máu, carbon dioxide đi ra. Bit ✓.", PB("II · Q14"), { pid: "B-Q14" }),
  mc("Which gas does the body BREATHE OUT more of than it breathes in?", ["Oxygen", "Carbon dioxide", "Nitrogen"], 1, "Khí thở ra chứa nhiều CO₂ hơn khí hít vào (và ít oxygen hơn).", R, OWN),
  mc("Exercise makes breathing rate …", ["decrease", "increase", "stay exactly the same"], 1, "Vận động → cơ cần thêm oxygen → thở nhanh hơn (tăng). Nghỉ khoảng 16 lần/phút.", R, OWN)
];

// =====================================================================
// CHẶNG 3 — III. The reproductive system (Q15–Q16) · cô 9,5/11
// =====================================================================
const B3 = [
  fw("Q15a — The JOINING of female and male sex cells.", acc("fertilisation", "fertilization"), "FERTILISATION (thụ tinh). Bit ✓.", PB("III · Q15a"), { pid: "B-Q15a" }),
  fw("Q15b — The period bleeding caused by the release of an unfertilised egg together with the lining of the uterus.", "menstruation", "MENSTRUATION (kinh nguyệt). Chính tả: m-e-n-s-t-r-u-a-t-i-o-n. Bit ✓.", PB("III · Q15b"), { pid: "B-Q15b" }),
  fw("Q15c — The MALE sex cell.", "sperm", "SPERM = tế bào sinh dục đực. Bit ✓.", PB("III · Q15c"), { pid: "B-Q15c1" }),
  fw("Q15c — The FEMALE sex cell.", acc("ovum", "egg", "egg cell", "ova"), "OVUM (số nhiều ova) = trứng. Bit ✓.", PB("III · Q15c"), { pid: "B-Q15c2" }),
  fw("Q15d — The age at which a person becomes able to reproduce.", "puberty", "PUBERTY (dậy thì). Bit ✓.", PB("III · Q15d"), { pid: "B-Q15d" }),
  fw("Q16 (female) — Part where the baby DEVELOPS.", "uterus", "UTERUS (tử cung). Bit ✓.", PB("III · Q16"), { pid: "B-Q16-f1" }),
  fw("Q16 (female) — Tube where FERTILISATION happens.", "oviduct", "OVIDUCT (ống dẫn trứng). Bit ✓.", PB("III · Q16"), { pid: "B-Q16-f2" }),
  fw("Q16 (female) — The organ that makes the female sex cells.", "ovary", "OVARY (buồng trứng). Bit ✓.", PB("III · Q16"), { pid: "B-Q16-f3" }),
  fw("Q16 (female) — Where the sperm ENTERS the female body.", "vagina", "VAGINA (âm đạo). Bit ✓.", PB("III · Q16"), { pid: "B-Q16-f4" }),
  fw("Q16 (male) — The part that MAKES the male sex cells.", acc("testis", "testes", "testicle", "testicles"), "TESTIS (số nhiều testes) — tinh hoàn. Bit ✓.", PB("III · Q16"), { pid: "B-Q16-m1" }),
  fw("Q16 (male) — The tube that CARRIES the sex cells to the penis.", acc("sperm duct", "sperm ducts", "vas deferens"), "SPERM DUCT (ống dẫn tinh). Bit ghi 'Dudus' ✗ — cô viết đỏ 'sperm duct'. Gõ: s-p-e-r-m d-u-c-t.", PB("III · Q16 · cô gạch"), { pid: "B-Q16-m2", hard: true }),
  fw("Q16 (male) — Part labelled at the lower end of the male system, through which sperm leave the body.", "penis", "PENIS. Bit từng viết 'Urethra' rồi sửa thành 'Penis' (cô cho 0,5).", PB("III · Q16 · 0,5"), { pid: "B-Q16-m3", hard: true }),
  mc("At about what age does PUBERTY usually begin for girls?", ["About 5", "About 11", "About 30"], 1, "Dậy thì: bé gái ~11 tuổi, bé trai ~13 tuổi, do hormones điều khiển.", R, OWN),
  mc("After fertilisation, where does the baby develop?", ["Oviduct", "Ovary", "Uterus"], 2, "Trứng đã thụ tinh gắn vào thành UTERUS và phát triển thành em bé.", R, OWN),
  mc("What does a fertilised egg need to grow into a baby?", ["The sperm duct", "The uterus lining and food from the mother", "The windpipe"], 1, "Em bé được nuôi trong tử cung bằng chất dinh dưỡng từ mẹ.", R, OWN)
];

// =====================================================================
// CHẶNG 4 — IV. Diseases (Q17–Q20) · cô 8,5/10
// =====================================================================
const MD = ["Chicken pox", "Cholera", "Flu", "Malaria", "Dysentery", "Pneumonia"];
const B4 = [
  fw("Q17 — The FOUR types of disease-causing organisms (pathogens). (gõ 4 loại)", lst("fungi", "virus", "bacteria", "other parasites"), "4 nhóm: fungi (nấm), virus, bacteria (vi khuẩn), other parasites (ký sinh trùng khác). Bit ✓.", PB("IV · Q17"), { pid: "B-Q17", g: "kiennhan" }),
  mc("Q18 — What is an INFECTIOUS disease?", ["A disease that spreads between people", "A disease you are born with", "A disease caused by too little food"], 0, "Infectious = lây lan giữa người với người. Bit viết 'disease spread between people' ✓.", PB("IV · Q18"), { pid: "B-Q18" }),
  mcf("Q19 — Match the symptoms: ITCHY red bumpy spots and blisters →", MD, 0, "Nổi mẩn đỏ ngứa + mụn nước = CHICKEN POX (thuỷ đậu, do virus). Bit nối đúng ✓.", PB("IV · Q19 · A"), { pid: "B-Q19-A" }),
  mcf("Q19 — Match the symptoms: BLOODY diarrhoea and fever →", MD, 4, "Tiêu chảy ra MÁU + sốt = DYSENTERY (kiết lỵ, ký sinh trùng). Bit nối đúng ✓.", PB("IV · Q19 · B"), { pid: "B-Q19-B" }),
  mcf("Q19 — Match the symptoms: Fever, cough, sore throat and body ache →", MD, 2, "Sốt, ho, đau họng, đau người = FLU (cúm, virus). Bit CHƯA nối ý này — cô nối thêm.", PB("IV · Q19 · C · cô nối thêm"), { pid: "B-Q19-C", hard: true }),
  mcf("Q19 — Match the symptoms: High fever, chills and headache →", MD, 3, "Sốt cao, rét run, đau đầu = MALARIA (sốt rét; muỗi truyền). Bit CHƯA nối ý này — cô nối thêm.", PB("IV · Q19 · D · cô nối thêm"), { pid: "B-Q19-D", hard: true }),
  mcf("Q19 — Match the symptoms: WATERY diarrhoea and vomiting →", MD, 1, "Tiêu chảy phân LỎNG như nước + nôn = CHOLERA (tả, vi khuẩn). Bit ✓. (Bloody = dysentery; watery = cholera.)", PB("IV · Q19 · E"), { pid: "B-Q19-E", hard: true }),
  mcf("Q19 — Match the symptoms: Cough with phlegm and chest pain →", MD, 5, "Ho có đờm + đau ngực = PNEUMONIA (viêm phổi, do vi khuẩn). Bit ✓.", PB("IV · Q19 · F"), { pid: "B-Q19-F" }),
  fw("Q20 — Body defence that has chemicals to KILL BACTERIA (ở mắt).", acc("tears", "tear"), "TEARS (nước mắt) chứa chất diệt khuẩn. Cô viết gợi ý đỏ 'have chemical that kill bacteria'.", PB("IV · Q20 · cô sửa"), { pid: "B-Q20-1", hard: true }),
  fw("Q20 — Body defence that TRAPS germs (ở mũi, họng).", "mucus", "MUCUS (chất nhầy) bẫy vi trùng. Cô viết gợi ý 'Trap germs'. Chính tả: m-u-c-u-s.", PB("IV · Q20 · cô sửa"), { pid: "B-Q20-2", hard: true }),
  fw("Q20 — Body defence that PREVENTS parasites from getting inside.", "skin", "SKIN (da) là hàng rào chắn ký sinh trùng/vi trùng. Bit ✓.", PB("IV · Q20"), { pid: "B-Q20-3" }),
  fw("Q20 — Body defence that contains ACID that kills some parasites.", acc("stomach", "stomach acid", "the stomach"), "STOMACH (dạ dày) có acid diệt một số ký sinh trùng. Bit ✓.", PB("IV · Q20"), { pid: "B-Q20-4" }),
  mc("A mosquito that carries malaria from one person to another is called a ___.", ["host", "vector", "pathogen"], 1, "VECTOR truyền bệnh nhưng không mắc bệnh. HOST là sinh vật bị ký sinh.", R, OWN),
  mc("Infectious diseases spread MORE in …", ["cold and dry conditions", "warm and humid conditions", "very windy conditions"], 1, "Nóng ẩm giúp vi trùng, muỗi sinh sôi → bệnh lây nhanh (đề phiếu có in đậm ý này).", R, OWN),
  mc("Which is the best way to stop germs spreading?", ["Washing hands with soap", "Sharing cups", "Coughing without covering your mouth"], 0, "Good hygiene: rửa tay bằng xà phòng, che miệng khi ho, đậy thức ăn, đun sôi nước.", R, OWN)
];

// =====================================================================
// CHẶNG 5 — V.A States of matter (Q21–Q23)
// =====================================================================
const SMS = ["Solid", "Liquid", "Gas"];
const B5 = [
  mcf("Q21 — Label the picture: ICE CUBES are a …", SMS, 0, "Đá viên giữ nguyên hình dạng = SOLID. Bit ✓.", PB("V · Q21"), { pid: "B-Q21-1" }),
  mcf("Q21 — Label the picture: RAIN falling from a cloud is a …", SMS, 1, "Nước mưa chảy được, không có hình cố định = LIQUID. Bit ✓.", PB("V · Q21"), { pid: "B-Q21-2" }),
  mcf("Q21 — Label the picture: the AIR in an ‘empty’ glass is a …", SMS, 2, "Không khí lan ra lấp đầy cốc = GAS. Bit ✓.", PB("V · Q21"), { pid: "B-Q21-3" }),
  mcf("Q22 (box a) — Particles close together, lowest energy, move slowly, fixed shape, can’t flow. Which state?", SMS, 0, "Hạt xếp chặt, rung tại chỗ = SOLID (ô a).", PB("V · Q22 · a"), { pid: "B-Q22-a", svg: particleSvg() }),
  mcf("Q22 (box b) — Particles a bit further apart, move more quickly, no fixed shape, CAN FLOW to fill its container, fixed volume. Which state?", SMS, 1, "Hạt gần nhau nhưng trượt lên nhau = LIQUID (ô b). Chảy được nhưng thể tích cố định.", PB("V · Q22 · b"), { pid: "B-Q22-b", svg: particleSvg() }),
  mcf("Q22 (box c) — Particles very far apart, highest energy, move very quickly, no fixed shape, no fixed volume, can be compressed. Which state?", SMS, 2, "Hạt rất xa nhau, chuyển động nhanh nhất = GAS (ô c). Bị nén được.", PB("V · Q22 · c"), { pid: "B-Q22-c", svg: particleSvg() }),
  fw("Q22 — Complete: a liquid and a gas can ___ to fill their container. (1 từ)", "flow", "Chất lỏng và khí đều CHẢY (flow) để lấp đầy bình. Bit viết 'fix' ở cả 3 ô ✗ → cô sửa 'flow'. Chất rắn thì không flow.", PB("V · Q22 · cô sửa ×3"), { pid: "B-Q22-flow", hard: true }),
  fw("Q22 — Complete: particles in a SOLID have the lowest ___.", "energy", "Hạt chất rắn có năng lượng (energy) thấp nhất → rung chậm. Bit ✓.", PB("V · Q22 · a"), { pid: "B-Q22-en" }),
  fw("Q22 — Complete: a gas has no fixed ___ (it can be compressed).", "volume", "Chất khí không có thể tích cố định (volume) nên nén được. Bit ✓.", PB("V · Q22 · c"), { pid: "B-Q22-vol" }),
  mcf("Q23 — MELTING is the change from …", ["solid → liquid", "liquid → solid", "liquid → gas", "gas → liquid"], 0, "Melting: rắn → lỏng. Bit ✓.", PB("V · Q23"), { pid: "B-Q23-1" }),
  mcf("Q23 — FREEZING is the change from …", ["solid → liquid", "liquid → solid", "liquid → gas", "gas → liquid"], 1, "Freezing: lỏng → rắn. Bit ✓.", PB("V · Q23"), { pid: "B-Q23-2" }),
  mcf("Q23 — EVAPORATION is the change from …", ["solid → liquid", "liquid → solid", "liquid → gas", "gas → liquid"], 2, "Evaporation: lỏng → khí. Bit ✓ (viết 'liquid' lại có sửa nhẹ).", PB("V · Q23"), { pid: "B-Q23-3" }),
  mcf("Q23 — CONDENSATION is the change from …", ["solid → liquid", "liquid → solid", "liquid → gas", "gas → liquid"], 3, "Condensation: khí → lỏng (hơi nước gặp kính lạnh). Bit ✓.", PB("V · Q23"), { pid: "B-Q23-4" }),
  mc("Water droplets form on the outside of a cold glass. This is …", ["melting", "condensation", "evaporation"], 1, "Hơi nước trong không khí gặp bề mặt lạnh → ngưng tụ thành giọt nước.", R, OWN),
  mc("Which state of matter has particles with the MOST energy?", ["Solid", "Liquid", "Gas"], 2, "Gas: hạt nhiều năng lượng nhất, chuyển động nhanh nhất, xa nhau nhất.", R, OWN),
  mc("A puddle slowly disappears on a warm day. This is …", ["freezing", "evaporation", "melting"], 1, "Nước ở bề mặt bay hơi dần (evaporation) ở mọi nhiệt độ.", R, OWN)
];

// =====================================================================
// CHẶNG 6 — V.A (tiếp) Sôi, bay hơi, điểm nóng chảy/sôi (Q24–Q28)
// =====================================================================
const BE = ["Boiling", "Evaporation"];
const B6 = [
  mcf("Q24 — Which one happens FAST?", BE, 0, "Boiling: nhanh (sôi sùng sục). Evaporation: chậm. Bit ✓.", PB("V · Q24"), { pid: "B-Q24-1" }),
  mcf("Q24 — Which one makes BUBBLES?", BE, 0, "Boiling tạo bong bóng hơi trong lòng chất lỏng. Evaporation: không có bong bóng. Bit ✓.", PB("V · Q24"), { pid: "B-Q24-2" }),
  mcf("Q24 — Which one happens only at a FIXED temperature?", BE, 0, "Boiling ở nhiệt độ cố định (điểm sôi, vd nước 100°C). Evaporation: ở MỌI nhiệt độ. Bit ✓.", PB("V · Q24"), { pid: "B-Q24-3" }),
  mcf("Q24 — Which one happens ONLY ON THE SURFACE of the liquid?", BE, 1, "Evaporation chỉ xảy ra ở bề mặt; boiling xảy ra khắp chất lỏng (throughout). Bit ✓.", PB("V · Q24"), { pid: "B-Q24-4" }),
  mc("Q25 — What is the BOILING POINT?", ["The temperature at which a liquid changes to a gas", "The temperature at which a solid changes to a liquid", "The temperature at which a gas changes to a liquid"], 0, "Boiling point: nhiệt độ mà chất lỏng chuyển thành khí. Bit ✓.", PB("V · Q25"), { pid: "B-Q25" }),
  mc("Q26 — What is the MELTING POINT?", ["The temperature at which a liquid changes to a gas", "The temperature at which a solid changes to a liquid", "The temperature at which a gas changes to a liquid"], 1, "Melting point: nhiệt độ mà chất rắn chuyển thành lỏng. Bit ✓.", PB("V · Q26"), { pid: "B-Q26" }),
  mcf("Q27 — Freezing/boiling points: A 40/55 · B 35/80 · C 70/110 (°C). Which substance(s) is/are likely to be LIQUID at 60°C?", ["(1) B only", "(2) C only", "(3) A and B only", "(4) A and C only"], 0, "Lỏng khi nhiệt độ NẰM GIỮA điểm đông và điểm sôi. A: 60 > điểm sôi 55 → đã thành khí. B: 35 < 60 < 80 → lỏng ✓. C: 60 < 70 → còn rắn. Đáp án B only. Bit chọn (1) ✓.", PB("V · Q27"), { pid: "B-Q27", g: "sangtao", hard: true, svg: tbl(["Substance", "Freezing point (°C)", "Boiling point (°C)"], [["A", "40", "55"], ["B", "35", "80"], ["C", "70", "110"]]) }),
  mcf("Q28 — Which substances are LIQUID at 35°C? (xem bảng điểm nóng chảy / điểm sôi)", ["(1) Substances B and C only", "(2) Substances E and F only", "(3) Substances A, D and E only", "(4) Substances A, B, C, D and E only"], 2, "Lỏng ở 35°C khi điểm nóng chảy < 35 < điểm sôi. A (0–100) ✓ · B (5–20): 35 > 20 → khí · C (15–30): khí · D (20–110) ✓ · E (32–80) ✓ · F (44–175): 35 < 44 → rắn. Vậy A, D, E = (3). Bit chọn (3) rồi đổi sang (4) ✗ — đừng quên kiểm cả hai đầu!", PB("V · Q28 · cô gạch (4)"), { pid: "B-Q28", g: "sangtao", hard: true, svg: tbl(["Substance", "Melting point", "Boiling point"], [["A", "0°C", "100°C"], ["B", "5°C", "20°C"], ["C", "15°C", "30°C"], ["D", "20°C", "110°C"], ["E", "32°C", "80°C"], ["F", "44°C", "175°C"]]) }),
  fw("At what temperature does pure water boil (°C)? (gõ số)", acc("100", "100°c", "100 °c", "100 degrees", "100 degrees celsius"), "Nước nguyên chất sôi ở 100°C (điểm sôi), đóng băng ở 0°C.", R, OWN),
  mc("A substance has melting point 20°C and boiling point 80°C. At 50°C it is a …", ["solid", "liquid", "gas"], 1, "20 < 50 < 80 → LỎNG. Dưới 20°C: rắn; trên 80°C: khí.", R, Object.assign({ hard: true }, OWN)),
  mc("A substance has melting point 60°C and boiling point 150°C. At 25°C it is a …", ["solid", "liquid", "gas"], 0, "25°C < điểm nóng chảy 60°C → vẫn RẮN.", R, OWN),
  mc("A substance has melting point −10°C and boiling point 30°C. At 40°C it is a …", ["solid", "liquid", "gas"], 2, "40°C > điểm sôi 30°C → KHÍ.", R, OWN)
];

// =====================================================================
// CHẶNG 7 — V.B Thermal & electrical conductors (Q29–Q33) · phần VI cô cho từng ô
// =====================================================================
const B7 = [
  mcf("Q29 — Match: a CONDUCTOR is a material where …", ["heat and electricity flow easily", "heat and electricity do not flow"], 0, "Conductor (chất dẫn): nhiệt và điện đi qua dễ dàng. Bit nối đúng ✓.", PB("VI · Q29"), { pid: "B-Q29-1" }),
  mcf("Q29 — Match: an INSULATOR is a material where …", ["heat and electricity flow easily", "heat and electricity do not flow"], 1, "Insulator (chất cách nhiệt/điện): nhiệt và điện không đi qua. Bit ✓.", PB("VI · Q29"), { pid: "B-Q29-2" }),
  mcf("Q30 — STEEL is a …", CI, 0, "Thép (kim loại) = conductor. Bit ✓.", PB("VI · Q30"), { pid: "B-Q30-1" }),
  mcf("Q30 — SEAWATER is a …", CI, 0, "Nước biển có muối hoà tan → dẫn điện = CONDUCTOR. Bit tick cả conductor lẫn insulator ✗ — chỉ được một.", PB("VI · Q30 · cô gạch"), { pid: "B-Q30-2", hard: true }),
  mcf("Q30 — WOOD is a …", CI, 1, "Gỗ = insulator. Bit ✓.", PB("VI · Q30"), { pid: "B-Q30-3" }),
  mcf("Q30 — GLASS is a …", CI, 1, "Thuỷ tinh = insulator. Bit ✓.", PB("VI · Q30"), { pid: "B-Q30-4" }),
  mcf("Q30 — PLASTIC is a …", CI, 1, "Nhựa = insulator. Bit ✓.", PB("VI · Q30"), { pid: "B-Q30-5" }),
  mcf("Q30 — COPPER is a …", CI, 0, "Đồng = conductor tốt (dùng làm lõi dây điện). Bit ✓.", PB("VI · Q30"), { pid: "B-Q30-6" }),
  mc("Q31 — A circuit is connected at points X and Y. Which object most likely makes the light GLOW?", ["Plastic straw", "Cotton string", "Aluminium foil", "Rubber gloves"], 2, "Đèn sáng khi vật nối vào là conductor: lá nhôm (kim loại). Ống hút nhựa, dây bông, găng cao su đều cách điện. Bit ✓.", PB("VI · Q31"), { pid: "B-Q31" }),
  fw("Q32a — Lamp lights? A yes · B no · C yes · D yes · E no. Write the letters of ALL the objects that are ELECTRICAL INSULATORS.", lst("b", "e"), "Đèn KHÔNG sáng (no) = vật cách điện → B và E. Bit ✓.", PB("VI · Q32a"), { pid: "B-Q32a", g: "kiennhan", svg: tbl(["object", "lamp lights?"], [["A", "yes"], ["B", "no"], ["C", "yes"], ["D", "yes"], ["E", "no"]]) }),
  fw("Q32b — Oliver places a COPPER coin in the circuit. The lamp will ___ (1 từ).", acc("light", "light up", "glow", "shine", "light up."), "Đồng dẫn điện → mạch kín → đèn SÁNG (light). Bit ✓.", PB("VI · Q32b"), { pid: "B-Q32b1", g: "sangtao" }),
  mc("Q32b — Why? The lamp lights because copper is …", ["an electrical conductor", "an electrical insulator", "a gas"], 0, "Copper is an electrical conductor. Bit viết 'copper is an electrical conductor' ✓.", PB("VI · Q32b"), { pid: "B-Q32b2", g: "sangtao" }),
  fw("Q33a — A metal bar is heated at one end and the heat travels along it. What is the process called?", "conduction", "Nhiệt truyền qua chất rắn từ hạt này sang hạt khác = CONDUCTION (dẫn nhiệt). Bit ✓.", PB("VI · Q33a"), { pid: "B-Q33a" }),
  mc("Q33b — Four spoons (wood, metal, porcelain, plastic) stand in hot water. Which handle gets HOTTEST, and why?", ["Metal — metal is the best conductor of heat", "Wood — wood is the best conductor", "Plastic — plastic is a conductor of heat"], 0, "Kim loại dẫn nhiệt tốt nhất nên cán thìa kim loại nóng nhất. Bit khoanh đúng ✓.", PB("VI · Q33b"), { pid: "B-Q33b", g: "sangtao" }),
  mc("Why are cooking pot HANDLES often made of plastic or wood?", ["They are good thermal conductors", "They are thermal insulators, so they stay cooler to touch", "They are heavy"], 1, "Nhựa/gỗ cách nhiệt → tay cầm không nóng.", R, OWN),
  mc("Why is the core of an electric wire made of copper but covered with plastic?", ["Copper conducts electricity; plastic stops it reaching our hands", "Plastic conducts electricity better", "Copper is an insulator"], 0, "Lõi đồng dẫn điện; vỏ nhựa cách điện giữ an toàn.", R, OWN),
  mc("Which metal is the BEST thermal conductor of these?", ["Silver", "Wood", "Glass"], 0, "Bạc (silver) dẫn nhiệt tốt nhất trong các kim loại thường gặp; gỗ và thuỷ tinh cách nhiệt.", R, OWN)
];

// =====================================================================
// CHẶNG 8 — V.C Reversible & irreversible + hoà tan (Q34–Q38) · phần VII
// =====================================================================
const B8 = [
  mcf("Q34 — Melting ICE-LOLLY is …", RV, 0, "Chảy lỏng rồi đông lại được → REVERSIBLE. Bit ✓.", PB("VII · Q34"), { pid: "B-Q34-1" }),
  mcf("Q34 — Burning WOOD is …", RV, 1, "Gỗ cháy thành tro, khói → không quay lại gỗ → IRREVERSIBLE. Bit ✓.", PB("VII · Q34"), { pid: "B-Q34-2" }),
  mcf("Q34 — Adding SALT to water is …", RV, 0, "Muối tan; cho nước bay hơi lại thu được muối → REVERSIBLE (thay đổi vật lý). Phiếu này Bit có chữa R/I và cô cho điểm hàng đó.", PB("VII · Q34"), { pid: "B-Q34-3", src: "sug", hard: true }),
  mcf("Q34 — BAKING a potato is …", RV, 1, "Nấu chín = đổi chất, không về khoai sống → IRREVERSIBLE. Bit ✓.", PB("VII · Q34"), { pid: "B-Q34-4" }),
  mcf("Q34 — Melting TOFFEE is …", RV, 0, "Làm nguội lại cứng được → REVERSIBLE. Bit ✓.", PB("VII · Q34"), { pid: "B-Q34-5" }),
  mcf("Q34 — Cooking an EGG is …", RV, 1, "Trứng chín không thể trở lại trứng sống → IRREVERSIBLE. Bit ✓.", PB("VII · Q34"), { pid: "B-Q34-6" }),
  mcf("Q34 — Melting BUTTER is …", RV, 0, "Làm lạnh lại đông → REVERSIBLE. Bit ✓.", PB("VII · Q34"), { pid: "B-Q34-7" }),
  mcf("Q34 — Cooking MEAT is …", RV, 1, "Thịt chín → IRREVERSIBLE. Bit ✓.", PB("VII · Q34"), { pid: "B-Q34-8" }),
  mcf("Q34 — Melting CHOCOLATE is …", RV, 0, "Làm nguội lại cứng → REVERSIBLE. Bit ✓.", PB("VII · Q34"), { pid: "B-Q34-9" }),
  mcf("Q34 — BOILING water is …", RV, 0, "Nước sôi thành hơi, ngưng tụ lại thành nước → REVERSIBLE. Bit ✓.", PB("VII · Q34"), { pid: "B-Q34-10" }),
  mc("Q35 — To make a solute dissolve FASTER we can … (A stir · B heat · C leave it alone · D shake). Which are correct?", ["A and D", "A and B", "A, B and D", "B, C and D"], 2, "Khuấy (stir), làm nóng (heat) và lắc (shake) đều giúp tan nhanh hơn; để yên thì chậm. Bit ✓ (chọn C = A, B and D).", PB("VII · Q35"), { pid: "B-Q35", g: "sangtao" }),
  fw("Q36 — The property that describes how easily a substance dissolves in a liquid is its ___.", "solubility", "SOLUBILITY (độ tan). Cô viết đỏ 'Solubility' — Bit chưa nhớ từ này. Chính tả: s-o-l-u-b-i-l-i-t-y.", PB("VII · Q36 · cô viết"), { pid: "B-Q36", hard: true }),
  mc("Q37 — A solute will dissolve FASTER if the size of its grains is …", ["the same", "bigger", "smaller", "varied"], 2, "Hạt NHỎ hơn → tiếp xúc với nước nhiều hơn → tan nhanh hơn. Bit ✓.", PB("VII · Q37"), { pid: "B-Q37" }),
  fw("Q38 — In science we use the word ___ to describe how fast or slow something happens or changes.", "rate", "RATE (tốc độ). Bit viết 'Kinetics' rồi gạch, sửa thành 'Rate' ✓.", PB("VII · Q38"), { pid: "B-Q38" }),
  mc("Which of these is IRREVERSIBLE?", ["Water freezing into ice", "Baking a cake", "Sugar dissolving in water"], 1, "Nướng bánh tạo chất mới, không về bột/trứng. Đông đá và tan đường đều đảo ngược được.", R, OWN),
  mc("Sugar dissolves in water. How could you get the sugar back?", ["Let the water evaporate", "Freeze the water", "Add more water"], 0, "Cho nước bay hơi → còn lại đường. Đó là lý do tan là biến đổi thuận nghịch.", R, OWN),
  mc("Which dissolves FASTEST?", ["A sugar cube in cold water", "Sugar powder in hot water, stirred", "A sugar cube in cold water, not stirred"], 1, "Hạt nhỏ + nóng + khuấy = nhanh nhất.", R, OWN)
];

// =====================================================================
// CHẶNG 9 — VIII. Chemical reactions (Q39–Q42)
// =====================================================================
const B9 = [
  mc("Q39 — REACTANTS are …", ["the substances that react with each other (mixed together)", "the new substances made by a chemical reaction", "the arrow in an equation"], 0, "Reactants = chất tham gia (đứng TRƯỚC mũi tên). Bit ✓ ('substances react each other in a mixture').", PB("VIII · Q39"), { pid: "B-Q39-1" }),
  mc("Q39 — PRODUCTS are …", ["the substances that react together", "the new substances made by a chemical reaction", "the beaker"], 1, "Products = chất tạo thành (đứng SAU mũi tên). Bit ✓.", PB("VIII · Q39"), { pid: "B-Q39-2" }),
  fw("Every chemical equation must have: a reactant, a product and an ___ directing reactant to product.", "arrow", "Phương trình hoá học luôn có reactant → product, nối bằng mũi tên (arrow).", PB("VIII · khung"), { pid: "B-Q39-3" }),
  mcf("Q40 — CaCl₂ (calcium chloride) + NaHCO₃ (sodium bicarbonate) → CaCO₃ + NaCl + H₂O + CO₂. Which are the REACTANTS?", ["CaCl₂ + NaHCO₃", "CaCO₃ + NaCl", "H₂O + CO₂", "NaCl + H₂O + CO₂"], 0, "Reactants đứng bên TRÁI mũi tên: CaCl₂ + NaHCO₃. Bit ✓.", PB("VIII · Q40"), { pid: "B-Q40-1", g: "sangtao" }),
  mcf("Q40 — Same equation. Which are the PRODUCTS?", ["CaCl₂ + NaHCO₃", "CaCO₃ + NaCl + H₂O + CO₂", "CaCl₂ + CaCO₃", "NaHCO₃ + H₂O"], 1, "Products bên PHẢI mũi tên: CaCO₃ + NaCl + H₂O + CO₂ (có cả khí CO₂ → bong bóng). Bit ✓.", PB("VIII · Q40"), { pid: "B-Q40-2", g: "sangtao" }),
  fw("Q41a — Sui adds metal to a liquid; the beaker becomes WARM. Why? (gõ 1 cụm)", acc("a chemical reaction has happened", "because a chemical reaction has happened", "because a chemical reaction happened", "chemical reaction", "a chemical reaction happened", "a chemical reaction occurred", "chemical reaction happened"), "Cốc nóng lên = có phản ứng hoá học toả nhiệt. Bit ✓.", PB("VIII · Q41a"), { pid: "B-Q41a", g: "sangtao" }),
  fw("Q41b — Bubbles are formed on the metal. How can you tell a chemical reaction has occurred? (gõ 1 cụm)", acc("bubbles are formed", "bubbles", "gas formation", "bubbles are formed (gas formation)", "a gas is formed", "gas is formed", "gas forms", "gas is produced", "formation of a gas"), "Bong bóng = có KHÍ mới tạo thành (gas formation) → bằng chứng phản ứng. Bit ✓.", PB("VIII · Q41b"), { pid: "B-Q41b", g: "sangtao" }),
  fw("Q42 — Write ONE more piece of evidence of a chemical reaction (not gas bubbles).", acc("change smell", "change of smell", "smell changes", "change in smell", "a change in smell", "change colour", "change of colour", "colour changes", "change in colour", "a change in colour", "change temperature", "change in temperature", "temperature changes", "change of temperature", "a change in temperature", "new substance", "a new substance forms", "change color", "change of color"), "Bằng chứng khác: đổi mùi (smell), đổi màu (colour), đổi nhiệt độ (temperature), tạo chất mới. Bit viết đủ 3 ✓ (chú ý chính tả 'colour', 'temperature').", PB("VIII · Q42"), { pid: "B-Q42", g: "kiennhan" }),
  mc("Which is NOT evidence of a chemical reaction?", ["Bubbles of gas", "A change in colour", "Ice melting into water", "A new smell"], 2, "Đá tan chỉ đổi trạng thái (vật lý), không tạo chất mới.", R, OWN),
  mc("When iron rusts, the reactants are iron, oxygen and …", ["water", "salt", "sugar"], 0, "Rỉ sét: sắt + oxygen + water → rust (chất mới, không đảo ngược).", R, OWN),
  mc("Burning a candle is a …", ["physical change only", "chemical reaction (new substances form)", "change of state only"], 1, "Nến cháy tạo khí CO₂ và hơi nước (chất mới) → phản ứng hoá học.", R, OWN),
  mc("Which is a PHYSICAL change?", ["Cooking an egg", "Rust forming on a nail", "Grinding chalk into powder"], 2, "Nghiền phấn chỉ đổi kích thước, vẫn là phấn. Nấu trứng, rỉ sét tạo chất mới.", R, OWN)
];

const CHANGS = [
  { id: "b1", name: "Chặng 1 · I. Hệ tuần hoàn", short: "Tuần hoàn", date: "Booklet I · Q1–Q9 · cô 8,5/11 (12 câu)", color: "#ff5a8a", icon: "compass", blurb: "Tim, máu, mạch máu, nhịp tim và đọc bảng/đồ thị nhịp mạch.",
    recap: ["Hệ tuần hoàn = HEART (tim) + BLOOD (máu) + BLOOD VESSELS (mạch). Máu chở oxygen/thức ăn đi và chở chất thải về. Tim bơm máu = CIRCULATION.", "3 loại mạch: ARTERY (ra khỏi tim) · VEIN (về tim) · CAPILLARY (thành mỏng, trao đổi). PULSE = nhịp sờ thấy; đơn vị bpm.", "Nhịp tim tăng khi vận động vì cơ cần thêm oxygen + thức ăn. Yếu tố ảnh hưởng: age, health, time of day, mass, anxiety/emotions.", "Đọc bảng: khối lượng càng LỚN, nhịp tim càng THẤP (elephant 30 · hen 312 · rat 420)."], parts: [part("Q1–Q9 + câu mới", B1)] },
  { id: "b2", name: "Chặng 2 · II. Hệ hô hấp", short: "Hô hấp", date: "Booklet II · Q10–Q14 · cô 6,5/8 (17 câu)", color: "#3fa7f5", icon: "telescope", blurb: "Các bộ phận hô hấp, hít vào vs thở ra (cẩn thận: mỗi dòng chỉ một đáp án!), đọc biểu đồ nhịp thở, lặp lại phép đo.",
    recap: ["Đường đi: nose/mouth → TRACHEA (khí quản) → BRONCHI (phế quản) → LUNGS (phổi) → ALVEOLI. Cơ DIAPHRAGM ở dưới phổi; RIBS bảo vệ phổi.", "HÍT VÀO (inhalation): diaphragm CO + HẠ xuống · ngực NÂNG lên và NỞ ra · phổi GIÃN, đầy khí. THỞ RA (exhalation): diaphragm GIÃN + NÂNG lên · ngực HẠ và CO vào · phổi nhỏ lại.", "Mỗi dòng bảng hít/thở chỉ tick MỘT cột — Bit đã tick cả hai ở 2 dòng ‘chest’.", "Kết quả lạ → LẶP LẠI phép đo, lấy trung bình (không phải ‘calculate it correctly’)."], parts: [part("Q10–Q14 + câu mới", B2)] },
  { id: "b3", name: "Chặng 3 · III. Hệ sinh sản", short: "Sinh sản", date: "Booklet III · Q15–Q16 · cô 9,5/11 (15 câu)", color: "#a58bff", icon: "star", blurb: "Thụ tinh, kinh nguyệt, tế bào sinh dục, tên các bộ phận nam và nữ (sperm duct là chỗ Bit chưa nhớ).",
    recap: ["FERTILISATION = tinh trùng (SPERM) + trứng (OVUM) gặp nhau, xảy ra ở OVIDUCT. Em bé phát triển trong UTERUS.", "Nữ: ovary (buồng trứng) · oviduct · uterus · vagina. Nam: testis (tinh hoàn, làm tinh trùng) · SPERM DUCT (ống dẫn tinh) · penis.", "MENSTRUATION = chảy máu kinh khi trứng không được thụ tinh. PUBERTY (dậy thì) do hormones; gái ~11, trai ~13."], parts: [part("Q15–Q16 + câu mới", B3)] },
  { id: "b4", name: "Chặng 4 · IV. Bệnh tật", short: "Bệnh tật", date: "Booklet IV · Q17–Q20 · cô 8,5/10 (15 câu)", color: "#ff9147", icon: "bolt", blurb: "4 nhóm tác nhân, triệu chứng ↔ tên bệnh (flu, malaria Bit chưa nối), 4 hàng rào cơ thể.",
    recap: ["4 tác nhân: FUNGI · VIRUS · BACTERIA · OTHER PARASITES. INFECTIOUS = lây giữa người với người; nóng ẩm lây nhanh hơn.", "Bệnh: chicken pox (mẩn ngứa + mụn nước) · cholera (tiêu chảy NHƯ NƯỚC + nôn) · flu (sốt, ho, đau họng) · malaria (sốt cao + rét run, muỗi truyền) · dysentery (tiêu chảy RA MÁU) · pneumonia (ho đờm + đau ngực).", "4 hàng rào cơ thể: TEARS (có chất diệt khuẩn) · MUCUS (bẫy vi trùng) · SKIN (rào chắn) · STOMACH acid (diệt ký sinh trùng).", "VECTOR (muỗi) truyền bệnh nhưng không mắc; HOST là sinh vật bị ký sinh."], parts: [part("Q17–Q20 + câu mới", B4)] },
  { id: "b5", name: "Chặng 5 · V-A. Ba trạng thái của chất", short: "Trạng thái", date: "Booklet V · Q21–Q23 (16 câu)", color: "#41d99b", icon: "planet", blurb: "Rắn–lỏng–khí, mô hình hạt, 4 sự chuyển thể. Chỗ Bit sai: ‘flow’ viết thành ‘fix’.",
    recap: ["SOLID: hạt xếp chặt, rung tại chỗ, năng lượng thấp nhất, hình + thể tích cố định, KHÔNG chảy.", "LIQUID: hạt gần nhau nhưng trượt được, CHẢY (flow) để lấp đầy bình, thể tích cố định. GAS: hạt rất xa, nhanh nhất, không có hình/thể tích cố định, nén được.", "MELTING rắn→lỏng · FREEZING lỏng→rắn · EVAPORATION lỏng→khí · CONDENSATION khí→lỏng."], parts: [part("Q21–Q23 + câu mới", B5)] },
  { id: "b6", name: "Chặng 6 · V-B. Sôi, bay hơi, điểm sôi / điểm nóng chảy", short: "Điểm sôi", date: "Booklet V · Q24–Q28 (12 câu)", color: "#f5c542", icon: "clock", blurb: "Boiling vs evaporation và bài đọc bảng ‘chất nào đang ở thể lỏng ở nhiệt độ T’ — Bit sai Q28 vì quên kiểm đầu trên.",
    recap: ["BOILING: nhanh, có bong bóng, ở nhiệt độ CỐ ĐỊNH (điểm sôi), khắp chất lỏng. EVAPORATION: chậm, không bong bóng, ở MỌI nhiệt độ, chỉ ở bề mặt.", "Điểm nóng chảy (melting point): rắn→lỏng. Điểm sôi (boiling point): lỏng→khí.", "Chất ở T°C: nếu T < điểm nóng chảy → RẮN · nếu điểm nóng chảy < T < điểm sôi → LỎNG · nếu T > điểm sôi → KHÍ. Luôn kiểm CẢ HAI đầu.", "Nước: nóng chảy 0°C, sôi 100°C."], parts: [part("Q24–Q28 + câu mới", B6)] },
  { id: "b7", name: "Chặng 7 · VI. Dẫn nhiệt và dẫn điện", short: "Dẫn nhiệt/điện", date: "Booklet V-B/VI · Q29–Q33 (17 câu)", color: "#ffc940", icon: "bolt", blurb: "Conductor ↔ insulator, đèn sáng hay không, dẫn nhiệt (conduction), vì sao tay cầm bằng nhựa.",
    recap: ["CONDUCTOR (kim loại: thép, đồng, nhôm) cho nhiệt/điện đi qua dễ. INSULATOR (gỗ, nhựa, thuỷ tinh, cao su) thì không.", "Nước biển (có muối) DẪN điện — chỉ tick MỘT cột.", "Đèn sáng ⇒ vật là conductor; đèn không sáng ⇒ insulator. Đồng = conductor ⇒ đèn sáng.", "Nhiệt truyền qua chất rắn = CONDUCTION. Kim loại dẫn nhiệt tốt nhất ⇒ cán thìa kim loại nóng nhất."], parts: [part("Q29–Q33 + câu mới", B7)] },
  { id: "b8", name: "Chặng 8 · VII. Biến đổi thuận nghịch và hoà tan", short: "Thuận nghịch", date: "Booklet C · Q34–Q38 (17 câu)", color: "#ff7a59", icon: "puzzle", blurb: "10 hình R/I, tan nhanh hơn thế nào, solubility, rate.",
    recap: ["REVERSIBLE (đảo ngược được): melting, freezing, boiling/condensing, tan muối/đường (cho nước bay hơi là lấy lại). IRREVERSIBLE: cháy, nấu chín (egg, meat, potato), nướng bánh, rỉ sét.", "Muốn tan NHANH hơn: STIR (khuấy), HEAT (nóng), SHAKE (lắc), hạt SMALLER (nhỏ).", "SOLUBILITY = độ tan (độ dễ tan). RATE = tốc độ xảy ra (Bit viết ‘Kinetics’ — dùng RATE)."], parts: [part("Q34–Q38 + câu mới", B8)] },
  { id: "b9", name: "Chặng 9 · VIII. Phản ứng hoá học", short: "Phản ứng", date: "Booklet D · Q39–Q42 (12 câu)", color: "#3fd0c9", icon: "flame", blurb: "Reactant/product, đọc phương trình, bằng chứng của phản ứng.",
    recap: ["Phương trình hoá học luôn có: REACTANT → PRODUCT (có ARROW). Reactants bên trái, products bên phải.", "Bằng chứng có phản ứng: tạo KHÍ (bong bóng), ĐỔI MÀU, ĐỔI MÙI, ĐỔI NHIỆT ĐỘ (cốc nóng lên), tạo CHẤT MỚI.", "Rỉ sét: iron + oxygen + water → rust. Đổi trạng thái (đá tan) KHÔNG phải phản ứng hoá học."], parts: [part("Q39–Q42 + câu mới", B9)] }
];
finalize(CHANGS, { n: 27, name: "Boss — Tàu Cẩm Nang Tinh Vân", mins: 0 });
