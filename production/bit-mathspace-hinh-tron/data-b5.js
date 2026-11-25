// DỮ LIỆU THÊM — "Tinh Vân Tam Giác": Buổi 5 (20/11/2026, HÌNH TRÒN) + BTVN Buổi 4 (hình thang P2). Nạp SAU data-core.js. (Game «Hành Tinh Tròn» = level 2 của «Tinh Vân Tam Giác».)
// Module riêng, không sửa các chặng cũ (Duyên: "thêm cửa mới").
// NGUỒN: "MathX" = lời giải trong PDF MathX Quyển 3 (GIÁO TRÌNH BUỔI 5, BTVN BUỔI 4) — raw/mathspace-cd3/pdf/MX_Q3_*; bảng cô 20/11 + bài Bit làm trong sách (raw/mathspace-cd3/assets/b5/).
//        "AI" = đề mới do vault soạn; đáp số kiểm bằng tools/verify-b5.js (tính lại từng biểu thức `expr`).
// KIỂU CÂU MỚI "gd" (giải theo bước — cô dẫn dắt): mỗi bước = một CÂU LỜI GIẢI như cô viết ("Bán kính hình tròn là:") + Bit gõ kết quả (kèm đơn vị).
//   lvl 1 = hiện gợi ý công thức trước khi gõ; lvl 2 = không gợi ý, chỉ hiện sau khi gõ sai.  Cô trừ điểm ở: câu lời giải, phép tính, đơn vị, đáp số → bài giải mẫu in đủ 4 thứ.
// Lỗi THẬT của Bit trong sách buổi 5 (đã nhắm vào bài): lấy đường kính làm bán kính (1,6 × 1,6 × 3,14); đổi cm² → m² sai (÷100 thay vì ÷10 000);
//   nhân thập phân sai (45 × 38,5 ra 1692,5 thay vì 1732,5); ghi chu vi bằng dm² (đơn vị diện tích).

const gd = (g, ref, q, steps, ans, tip, src, fig, lvl) => ({ k: "gd", g, max: steps.length, ref, q, steps, ans, tip, src: src || "MathX", fig, lvl: lvl || 1 });
const st = (say, expr, n, u, hint, trap) => ({ say, expr, n, u, hint: hint || "", trap: trap || "" });
const wT = (f, T) => Object.assign({}, f, { T });

// ---------- hình tròn (SVG thô; $F = màu tô, $L = màu nét, $D = nét đứt) ----------
const FIG_EX2 = F(220, 180, { A: [30, 10], B: [30, 170], C: [190, 170], D: [190, 10] }, "AB BC CD DA",
  { X: '<path d="M30,10H190V170H30Z M30,10A80,80 0 0 1 30,170Z M190,170A80,80 0 0 1 190,10Z" fill="$F" fill-rule="evenodd"/><path d="M30,10A80,80 0 0 1 30,170M190,170A80,80 0 0 1 190,10" fill="none" stroke="$L" stroke-width="2.2"/>' });
const FIG_SIGN = F(220, 160, {}, "", { X: '<circle cx="110" cy="80" r="70" fill="$F" stroke="$L" stroke-width="2.2"/><line x1="40" y1="80" x2="180" y2="80" stroke="$D" stroke-dasharray="5 4" stroke-width="2"/>', T: [[84, 72, "50cm"]] });
const FIG_H = F(240, 150, {}, "", { X: '<path d="M60,30H180A45,45 0 0 1 180,120H60A45,45 0 0 1 60,30Z" fill="$F" stroke="$L" stroke-width="2.2"/><path d="M60,30V120M180,30V120" stroke="$L" stroke-width="1.6"/><line x1="60" y1="30" x2="60" y2="75" stroke="$D" stroke-dasharray="4 3" stroke-width="2"/>', T: [[108, 22, "18cm"], [30, 58, "6cm"]] });
const FIG_B4 = F(200, 160, { A: [30, 10], B: [30, 150], C: [170, 150], D: [170, 10] }, "AB BC CD DA",
  { X: '<path d="M30,10H170V150H30Z M30,80A70,70 0 1 0 170,80A70,70 0 1 0 30,80Z" fill="$F" fill-rule="evenodd"/><circle cx="100" cy="80" r="70" fill="none" stroke="$L" stroke-width="2.2"/>' });
const FIG_B5 = F(200, 170, { O: [100, 85] }, "", { nl: "O",
  X: '<path d="M25,85A75,75 0 1 0 175,85A75,75 0 1 0 25,85Z M56,85A44,44 0 1 0 144,85A44,44 0 1 0 56,85Z" fill="$F" fill-rule="evenodd"/><circle cx="100" cy="85" r="75" fill="none" stroke="$L" stroke-width="2.2"/><circle cx="100" cy="85" r="44" fill="none" stroke="$L" stroke-width="2.2"/><line x1="100" y1="85" x2="153" y2="32" stroke="$D" stroke-dasharray="4 3" stroke-width="2"/><line x1="100" y1="85" x2="131" y2="116" stroke="$D" stroke-dasharray="4 3" stroke-width="2"/>',
  T: [[100, 100, "O"], [138, 52, "0,85m"], [118, 112, "0,5m"]] });
const FIG_B6 = F(280, 150, {}, "", { X: '<rect x="20" y="15" width="240" height="120" fill="none" stroke="$L" stroke-width="2.2"/><circle cx="140" cy="75" r="14" fill="$F" stroke="$L" stroke-width="2"/>', T: [[120, 8, "45m"], [150, 100, "bồn hoa d = 3,2m"]] });
const FIG_B7 = F(180, 150, { A: [20, 10], B: [140, 10], C: [140, 130], D: [20, 130] }, "AB BC CD DA",
  { X: '<path d="M20,10H140V130H20Z M20,10H80A60,60 0 0 1 20,70Z M140,10V70A60,60 0 0 1 80,10Z M140,130H80A60,60 0 0 1 140,70Z M20,130V70A60,60 0 0 1 80,130Z" fill="$F" fill-rule="evenodd"/><path d="M80,10A60,60 0 0 1 20,70M140,70A60,60 0 0 1 80,10M80,130A60,60 0 0 1 140,70M20,70A60,60 0 0 1 80,130" fill="none" stroke="$L" stroke-width="2"/>', T: [[70, 5, "4cm"]] });
const FIG_B8 = F(220, 180, { A: [30, 90], B: [190, 90] }, "AB", { nl: "",
  X: '<circle cx="110" cy="90" r="80" fill="none" stroke="$L" stroke-width="2.2"/><circle cx="70" cy="90" r="40" fill="none" stroke="$D" stroke-width="2"/><circle cx="150" cy="90" r="40" fill="none" stroke="$D" stroke-width="2"/>',
  T: [[106, 108, "O"], [66, 108, "M"], [146, 108, "N"], [96, 70, "AB = 8cm"]] });
const lens = r => `<path d="M30,10A80,80 0 0 0 110,90A80,80 0 0 0 30,10Z" transform="rotate(${r} 110 90)" fill="$F"/>`;
const FIG_B9 = F(220, 180, { A: [30, 10], B: [30, 170], C: [190, 170], D: [190, 10] }, "AB BC CD DA",
  { X: [0, 90, 180, 270].map(lens).join("") + '<path d="M30,10A80,80 0 0 0 190,10M30,10A80,80 0 0 1 30,170M30,170A80,80 0 0 1 190,170M190,10A80,80 0 0 0 190,170" fill="none" stroke="$L" stroke-width="2"/>', T: [[96, 8, "10cm"]] });
const FIG_B10 = F(200, 160, { A: [30, 10], B: [30, 130], C: [150, 130], D: [150, 10] }, "AB BC CA", { D: "AD DC",
  X: '<path d="M30,10A120,120 0 0 1 150,130Z" fill="$F"/><path d="M30,10A120,120 0 0 1 150,130" fill="none" stroke="$L" stroke-width="2.2"/>', T: [[0, 72, "4cm"]] });
const FIG_B11 = F(220, 180, { A: [30, 10], B: [190, 10], C: [190, 170], D: [30, 170], O: [110, 90] }, "AB BC CD DA AC BD", { nl: "O",
  X: '<path d="M110,-23A113.1,113.1 0 1 0 110,203A113.1,113.1 0 1 0 110,-23Z M30,10H190V170H30Z" fill="$F" fill-rule="evenodd"/><circle cx="110" cy="90" r="113.1" fill="none" stroke="$L" stroke-width="2.2"/>', T: [[114, 86, "O"], [100, 5, "8cm"]] });
const FIG_B12 = F(220, 180, { A: [50, 30], B: [50, 150], C: [170, 150], D: [170, 30] }, "AB BC CD DA",
  { X: '<circle cx="110" cy="90" r="60" fill="$F" stroke="$L" stroke-width="2.2"/><circle cx="110" cy="90" r="84.85" fill="none" stroke="$L" stroke-width="2.2"/>' });

// =====================================================================
// CHẶNG HN1 — HÌNH TRÒN, CÔ CẦM TAY (đề cũ y hệt: ví dụ 1–2 + bài 1–6 giáo trình MathX buổi 5)
// =====================================================================
const HN1 = [
  mc("Đường kính và bán kính của một hình tròn liên hệ với nhau thế nào?",
    ["d = r : 2", "d = 2 × r (đường kính dài gấp đôi bán kính)", "d = r × r", "d = r + 2"], 1,
    "Sách MathX: «Đường kính dài gấp đôi bán kính», d = 2 × r. Bảng cô: Đường kính = 2 × bán kính.", "Giáo trình B5 · A.1; bảng 20/11"),
  mc("Công thức tính CHU VI hình tròn là:",
    ["r × r × 3,14", "đường kính × 3,14 (hoặc bán kính × 2 × 3,14)", "đường kính × đường kính × 3,14", "bán kính × 3,14"], 1,
    "C = d × 3,14 = r × 2 × 3,14. Chu vi là độ dài đường bao nên đơn vị là cm, dm, m (không có ²).", "Giáo trình B5 · A.2; bảng 20/11"),
  mc("Công thức tính DIỆN TÍCH hình tròn là:",
    ["đường kính × 3,14", "bán kính × 2 × 3,14", "bán kính × bán kính × 3,14", "đường kính × đường kính × 3,14"], 2,
    "S = r × r × 3,14. Phải là BÁN KÍNH nhân với chính nó, không phải đường kính. Đơn vị diện tích có ² (cm², dm², m²).", "Giáo trình B5 · A.2; bảng 20/11"),
  mc("Hình bán nguyệt (nửa hình tròn) có diện tích bằng bao nhiêu so với hình tròn cùng bán kính? Còn hình quạt 1/4 thì sao?",
    ["Bán nguyệt = 1/2, hình quạt = 1/4 diện tích hình tròn", "Bán nguyệt = 1/4, hình quạt = 1/2", "Cả hai đều = 1/2", "Không so sánh được"], 0,
    "Bảng cô «Một số hình đặc biệt»: bán nguyệt S = 1/2 × S hình tròn; hình quạt S = 1/4 × S hình tròn.", "Bảng 20/11"),
  mc("Hình «nửa lá» là phần hình quạt 1/4 hình tròn nằm ngoài tam giác vuông cân (hai cạnh góc vuông là bán kính r). Diện tích nửa lá tính thế nào?",
    ["1/4 × S hình tròn − 1/2 × r × r", "1/4 × S hình tròn + 1/2 × r × r", "1/2 × S hình tròn − r × r", "r × r × 3,14"], 0,
    "Bảng cô: S = S quạt − S tam giác = 1/4 × S tròn − 1/2 × r × r. Tam giác vuông có hai cạnh góc vuông đều là r nên S tam giác = r × r : 2.", "Bảng 20/11"),
  mc("Đề cho «đường kính 1,6cm» và hỏi diện tích. Việc ĐẦU TIÊN phải làm là:",
    ["Nhân 1,6 × 1,6 × 3,14", "Tìm bán kính: 1,6 : 2 = 0,8cm", "Nhân 1,6 × 3,14", "Cộng 1,6 + 3,14"], 1,
    "Công thức diện tích dùng BÁN KÍNH. Bit từng viết 1,6 × 1,6 × 3,14 = 8,0384 rồi gạch đi làm lại — vì 1,6 là đường kính. Luôn đọc kỹ đề cho r hay d.", "Giáo trình B5 · bài 1b; bài làm Bit"),
  // --- cô cầm tay: ví dụ ---
  gd("canthan", "Giáo trình B5 · Ví dụ 1a", "Tính diện tích hình tròn có chu vi C = 6,908m.",
    [st("Bán kính hình tròn là:", "6,908 : (2 × 3,14)", 1.1, "m", "Chu vi C = r × 2 × 3,14 nên r = C : (2 × 3,14).", "Chia cho cả (2 × 3,14) = 6,28. Chia mỗi 3,14 thì mới ra đường kính."),
     st("Suy ra, diện tích hình tròn là:", "3,14 × 1,1 × 1,1", 3.7994, "m2", "S = r × r × 3,14.", "")],
    "Đáp số: 3,7994 m²", "Cách cô viết: câu lời giải → phép tính = kết quả (đơn vị) → «Suy ra…».", "MathX"),
  gd("canthan", "Giáo trình B5 · Ví dụ 1b", "Tính diện tích hình tròn có chu vi C = 25,12dm.",
    [st("Bán kính hình tròn là:", "25,12 : (2 × 3,14)", 4, "dm", "r = C : (2 × 3,14).", ""),
     st("Suy ra, diện tích hình tròn là:", "3,14 × 4 × 4", 50.24, "dm2", "S = r × r × 3,14.", "")],
    "Đáp số: 50,24 dm²", "Cùng khuôn với 1a — chỉ đổi số.", "MathX"),
  gd("sangtao", "Giáo trình B5 · Ví dụ 2", "Hình vuông ABCD có diện tích 20cm². Hai nửa hình tròn (màu trắng) có đường kính bằng cạnh hình vuông như hình vẽ. Tính diện tích phần tô đậm.",
    [st("Diện tích hai nửa hình tròn (ghép lại thành một hình tròn bán kính a : 2) là:", "20 × 3,14 : 4", 15.7, "cm2",
        "Gọi cạnh hình vuông là a thì a × a = 20. Hình tròn bán kính a : 2 có S = (a : 2) × (a : 2) × 3,14 = a × a : 4 × 3,14.", "Không cần tìm a! Thay luôn a × a = 20 vào."),
     st("Diện tích phần tô đậm là:", "20 − 15,7", 4.3, "cm2", "Phần tô = hình vuông − phần trắng.", "")],
    "Đáp số: 4,3 cm²", "Mẹo của cô: không tìm cạnh a, chỉ dùng a × a = diện tích hình vuông.", "MathX", FIG_EX2),
  // --- bài 1 ---
  gd("canthan", "Giáo trình B5 · Bài 1a", "Tìm chu vi và diện tích hình tròn có r = 5cm.",
    [st("Chu vi hình tròn là:", "5 × 2 × 3,14", 31.4, "cm", "C = r × 2 × 3,14.", "Chu vi là độ dài: đơn vị cm."),
     st("Diện tích hình tròn là:", "5 × 5 × 3,14", 78.5, "cm2", "S = r × r × 3,14.", "Bit từng ghi tạm 7,85 rồi sửa lại 78,5 — 25 × 3,14 = 78,5.")],
    "Đáp số: C = 31,4 cm; S = 78,5 cm²", "", "MathX"),
  gd("canthan", "Giáo trình B5 · Bài 1b", "Tìm chu vi và diện tích hình tròn có đường kính d = 1,6cm.",
    [st("Bán kính hình tròn là:", "1,6 : 2", 0.8, "cm", "Đề cho ĐƯỜNG KÍNH → bán kính = d : 2.", "1,6 là đường kính, không phải bán kính!"),
     st("Chu vi hình tròn là:", "1,6 × 3,14", 5.024, "cm", "Có đường kính thì C = d × 3,14 (không cần nhân 2).", "Nếu dùng r thì phải r × 2 × 3,14 = 0,8 × 2 × 3,14."),
     st("Diện tích hình tròn là:", "0,8 × 0,8 × 3,14", 2.0096, "cm2", "S = r × r × 3,14 với r = 0,8.", "0,8 × 0,8 = 0,64 (hai chữ số thập phân + hai chữ số = bốn chữ số thập phân sau khi nhân 3,14).")],
    "Đáp số: C = 5,024 cm; S = 2,0096 cm²", "Bit làm bài này phải sửa lại: lần đầu dùng 1,6 làm bán kính.", "MathX"),
  gd("canthan", "Giáo trình B5 · Bài 1c", "Tìm chu vi và diện tích hình tròn có r = 3/5 dm.",
    [st("Đổi phân số ra số thập phân, bán kính là:", "3 : 5", 0.6, "dm", "3/5 = 3 : 5 = 0,6.", ""),
     st("Chu vi hình tròn là:", "0,6 × 2 × 3,14", 3.768, "dm", "C = r × 2 × 3,14.", "Chu vi → đơn vị dm, KHÔNG phải dm². Bit từng ghi dm² cho chu vi."),
     st("Diện tích hình tròn là:", "0,6 × 0,6 × 3,14", 1.1304, "dm2", "S = r × r × 3,14.", "")],
    "Đáp số: C = 3,768 dm; S = 1,1304 dm²", "Chu vi = độ dài (dm), diện tích = dm².", "MathX"),
  // --- bài 2 (Bit sai đổi đơn vị) ---
  gd("canthan", "Giáo trình B5 · Bài 2 (bài Bit sai)", "Một bảng chỉ đường hình tròn có đường kính 50cm.\na) Tính diện tích bảng đó theo mét vuông.\nb) Người ta sơn 2 mặt của tấm bảng. Mỗi mét vuông hết 170 000 đồng. Hỏi sơn tấm bảng hết bao nhiêu tiền?",
    [st("Bán kính bảng chỉ đường là:", "50 : 2", 25, "cm", "Đề cho đường kính 50cm.", ""),
     st("Diện tích bảng chỉ đường là:", "3,14 × 25 × 25", 1962.5, "cm2", "S = r × r × 3,14.", ""),
     st("Đổi diện tích ra mét vuông (1m² = 10 000cm²):", "1962,5 : 10 000", 0.19625, "m2", "1m = 100cm nên 1m² = 100 × 100 = 10 000cm². Chia cho 10 000.", "Bit đã chia cho 100 → ra 6 672 500 đồng (sai). 1m² = 10 000cm², không phải 100cm²!"),
     st("Diện tích 2 mặt bảng là:", "0,19625 × 2", 0.3925, "m2", "Sơn 2 mặt → nhân 2.", ""),
     st("Sơn tấm bảng hết số tiền là:", "0,3925 × 170 000", 66725, "dong", "Tiền = diện tích (m²) × giá mỗi m².", "Gõ số liền: 66725 đồng.")],
    "Đáp số: a) 0,19625 m²; b) 66 725 đồng", "Cô gạch «Sai» chỗ đổi đơn vị diện tích. Nhớ: m → cm nhân 100, nhưng m² → cm² nhân 10 000.", "MathX", FIG_SIGN),
  gd("sangtao", "Giáo trình B5 · Bài 3", "Cho hình H được tạo bởi một hình chữ nhật dài 18cm và hai nửa hình tròn ở hai đầu có đường kính bằng chiều rộng hình chữ nhật (bán kính mỗi nửa hình tròn là 6cm). Tính diện tích hình H.",
    [st("Chiều rộng hình chữ nhật là:", "6 × 2", 12, "cm", "Chiều rộng = đường kính = 2 × bán kính.", ""),
     st("Diện tích hình chữ nhật là:", "12 × 18", 216, "cm2", "S = dài × rộng.", ""),
     st("Hai nửa hình tròn ghép lại được một hình tròn bán kính 6cm, diện tích là:", "3,14 × 6 × 6", 113.04, "cm2", "Hai nửa = một hình tròn đầy đủ.", ""),
     st("Diện tích hình H là:", "216 + 113,04", 329.04, "cm2", "Hình H = chữ nhật + hình tròn.", "")],
    "Đáp số: 329,04 cm²", "Bit làm đúng bài này; chú ý lời giải cô: «Hai nửa hình tròn ghép lại được một hình tròn».", "MathX", FIG_H),
  gd("sangtao", "Giáo trình B5 · Bài 4", "Cho hình vuông ABCD có chu vi 48dm; hình tròn nằm trong hình vuông và tiếp xúc cả bốn cạnh. Tính diện tích phần bôi xám (phần hình vuông nằm ngoài hình tròn).",
    [st("Độ dài một cạnh hình vuông là:", "48 : 4", 12, "dm", "Chu vi hình vuông = 4 × cạnh.", ""),
     st("Diện tích hình vuông là:", "12 × 12", 144, "dm2", "", ""),
     st("Bán kính hình tròn là (bằng nửa cạnh hình vuông):", "12 : 2", 6, "dm", "Đường kính hình tròn = cạnh hình vuông.", ""),
     st("Diện tích hình tròn là:", "3,14 × 6 × 6", 113.04, "dm2", "S = r × r × 3,14.", ""),
     st("Diện tích phần bôi xám là:", "144 − 113,04", 30.96, "dm2", "Phần xám = hình vuông − hình tròn.", "")],
    "Đáp số: 30,96 dm²", "", "MathX", FIG_B4),
  gd("canthan", "Giáo trình B5 · Bài 5", "Tính diện tích phần tô đậm (hình vành khuyên) biết hai hình tròn cùng tâm O, bán kính lần lượt là 0,85m và 0,5m.",
    [st("Diện tích hình tròn to là:", "3,14 × 0,85 × 0,85", 2.26865, "m2", "0,85 × 0,85 = 0,7225.", ""),
     st("Diện tích hình tròn nhỏ là:", "3,14 × 0,5 × 0,5", 0.785, "m2", "", ""),
     st("Diện tích phần tô màu là:", "2,26865 − 0,785", 1.48365, "m2", "Vành khuyên = hình to − hình nhỏ.", "")],
    "Đáp số: 1,48365 m²", "Bit làm đúng bài này (cô ✓).", "MathX", FIG_B5),
  gd("tinhtao", "Giáo trình B5 · Bài 6 (bài Bit sai phép nhân)", "Sân trường hình chữ nhật có chiều dài 45m và chiều rộng kém chiều dài 6,5m. Ở chính giữa sân có một bồn hoa hình tròn đường kính 3,2m. Tính diện tích phần còn lại của sân trường.",
    [st("Chiều rộng sân trường là:", "45 − 6,5", 38.5, "m", "«Kém» nghĩa là ít hơn → trừ.", ""),
     st("Diện tích sân trường là:", "45 × 38,5", 1732.5, "m2", "45 × 38,5 = 45 × 38 + 45 × 0,5 = 1710 + 22,5.", "Bit ghi 1692,5 (và lần đầu 19692,5) → sai. Cách kiểm: 45 × 38,5 ≈ 45 × 40 = 1800 nên kết quả phải gần 1800."),
     st("Bán kính bồn hoa là:", "3,2 : 2", 1.6, "m", "Đề cho đường kính.", ""),
     st("Diện tích bồn hoa là:", "3,14 × 1,6 × 1,6", 8.0384, "m2", "1,6 × 1,6 = 2,56.", ""),
     st("Diện tích phần còn lại của sân là:", "1732,5 − 8,0384", 1724.4616, "m2", "Phần còn lại = sân − bồn hoa.", "")],
    "Đáp số: 1724,4616 m²", "Lỗi của Bit ở phép nhân số thập phân — hãy ước lượng trước (làm tròn) để kiểm kết quả.", "MathX", FIG_B6)
];

// =====================================================================
// CHẶNG HN2 — HÌNH TRÒN: TỰ TRÌNH BÀY (bài 7–12 giáo trình, không gợi ý công thức) + luyện cách ghi
// =====================================================================
const HN2 = [
  mc("Đề cho đường kính 1,6cm. Cách ghi lời giải bước tìm bán kính nào ĐÚNG và ĐỦ như cô viết?",
    ["1,6 : 2 = 0,8", "Bán kính hình tròn là: 1,6 : 2 = 0,8 (cm)", "r = 1,6 × 2 = 3,2cm", "Bán kính = 0,8"], 1,
    "Một bước giải đủ 3 phần: câu lời giải («Bán kính hình tròn là:») + phép tính (1,6 : 2) = kết quả + đơn vị trong ngoặc (cm). Thiếu câu lời giải hoặc đơn vị là bị trừ điểm.", "Cách trình bày trong sách + bài chữa"),
  mc("Dòng nào dưới đây ghi SAI đơn vị?",
    ["Chu vi hình tròn là: 2 × 3,14 × 5 = 31,4 (cm)", "Diện tích hình tròn là: 5 × 5 × 3,14 = 78,5 (cm²)", "Chu vi hình tròn là: 0,6 × 2 × 3,14 = 3,768 (dm²)", "Diện tích hình tròn là: 0,6 × 0,6 × 3,14 = 1,1304 (dm²)"], 2,
    "Chu vi là độ dài → dm. Chỉ diện tích mới có ². Bit từng ghi dm² cho chu vi ở bài 1c.", "Bài 1c; bài làm Bit"),
  mc("Đề hỏi diện tích theo mét vuông nhưng em tính được 1962,5cm². Em làm gì tiếp?",
    ["Ghi luôn 1962,5 m²", "Chia cho 100", "Chia cho 10 000 → 0,19625 m²", "Nhân với 10 000"], 2,
    "1m² = 100cm × 100cm = 10 000cm² nên đổi từ cm² sang m² là chia cho 10 000. Chia 100 là đổi độ dài (m ↔ cm) — đây chính là lỗi bài 2 của Bit.", "Bài 2; bài làm Bit"),
  mc("Dòng cuối cùng của bài giải phải là:",
    ["Phép tính cuối cùng", "Đáp số: … kèm đơn vị (bài có ý a), b) thì ghi đủ từng ý)", "Không cần ghi gì thêm", "Chỉ cần ghi kết quả không có chữ"], 1,
    "Cô nào cũng chấm «Đáp số». Bài 2 có hai ý nên đáp số phải có cả a) và b). Có bài Bit chỉ viết «Đ/S:» rồi bỏ trống — chữ Đ/S phải đi với số.", "Cách trình bày trong sách"),
  // --- tự viết, lvl 2: không hiện gợi ý ---
  gd("sangtao", "Giáo trình B5 · Bài 7", "Cho hình vuông ABCD có cạnh 4cm. Tính diện tích phần tô đậm của hình vuông (bốn hình quạt 1/4 hình tròn bán kính 2cm ở bốn góc để trắng).",
    [st("Diện tích hình vuông là:", "4 × 4", 16, "cm2", "", ""),
     st("Bốn phần trắng ở bốn góc ghép lại được một hình tròn có bán kính:", "4 : 2", 2, "cm", "Mỗi góc là 1/4 hình tròn, bán kính bằng nửa cạnh.", ""),
     st("Diện tích phần hình tròn trắng là:", "3,14 × 2 × 2", 12.56, "cm2", "", ""),
     st("Diện tích phần tô đậm là:", "16 − 12,56", 3.44, "cm2", "", "")],
    "Đáp số: 3,44 cm²", "Bit làm đúng bài này (cô ✓). Ý chính: 4 góc 1/4 ghép lại = 1 hình tròn đầy đủ.", "MathX", FIG_B7, 2),
  gd("canthan", "Giáo trình B5 · Bài 8", "Cho hình tròn tâm O, đường kính AB = 8cm. M là tâm hình tròn đường kính OA, N là tâm hình tròn đường kính OB. Tính chu vi ba hình tròn tâm O, tâm M, tâm N rồi so sánh tổng chu vi hai hình tròn M và N với chu vi hình tròn O.",
    [st("OA = OB bằng:", "8 : 2", 4, "cm", "O là trung điểm AB.", ""),
     st("Chu vi hình tròn tâm O (đường kính AB) là:", "3,14 × 8", 25.12, "cm", "", ""),
     st("Chu vi hình tròn tâm M (đường kính OA) là:", "3,14 × 4", 12.56, "cm", "", ""),
     st("Tổng chu vi hai hình tròn tâm M và tâm N là:", "12,56 + 12,56", 25.12, "cm", "Chu vi tâm N cũng = 3,14 × 4.", "")],
    "Đáp số: 25,12cm; 12,56cm; 12,56cm. Tổng chu vi hai hình tròn M và N bằng chu vi hình tròn O.", "Chu vi KHÔNG chia đôi diện tích — đường kính chia đôi thì chu vi chia đôi.", "MathX", FIG_B8, 2),
  gd("sangtao", "Giáo trình B5 · Bài 9 (bảng cô chữa)", "Cho hình vuông có cạnh 10cm và các phần hình tròn như hình vẽ (nửa hình tròn đường kính là mỗi cạnh, hướng vào trong). Tính diện tích phần tô đậm (bốn cánh hoa).",
    [st("Diện tích hình vuông là:", "10 × 10", 100, "cm2", "", ""),
     st("Diện tích hình tròn là:", "3,14 × 5 × 5", 78.5, "cm2", "Bán kính = 10 : 2 = 5.", ""),
     st("Diện tích phần trắng là:", "2 × (100 − 78,5)", 43, "cm2", "Phần trắng = 2 lần (hình vuông − hình tròn).", "Đừng quên dấu ngoặc: trừ trước rồi mới nhân 2."),
     st("Diện tích phần tô màu là:", "100 − 43", 57, "cm2", "", "")],
    "Đáp số: 57 cm²", "Cô viết đúng như thế trên bảng 20/11: «Dtích của hình vuông là… Dtích của h.tròn là… Dtích phần trắng là… Dtích phần tô màu là…».", "MathX", FIG_B9, 2),
  gd("sangtao", "Giáo trình B5 · Bài 10 (hình nửa lá)", "Cho cạnh hình vuông là 4cm. Hình quạt 1/4 hình tròn tâm B bán kính BA (A, C trên đường tròn). Tính diện tích phần tô đậm (nằm giữa cung AC và dây AC).",
    [st("Diện tích 1/4 hình tròn tâm B bán kính BA là:", "1/4 × 3,14 × 4 × 4", 12.56, "cm2", "Hình quạt = 1/4 hình tròn.", "Gõ 12,56 (đã tính xong)."),
     st("Diện tích tam giác ABC là:", "4 × 4 : 2", 8, "cm2", "Tam giác vuông cân, hai cạnh góc vuông 4cm.", ""),
     st("Diện tích phần bôi đen là:", "12,56 − 8", 4.56, "cm2", "Nửa lá = hình quạt − tam giác.", "")],
    "Đáp số: 4,56 cm²", "Cô: «ghép hình → diện tích phần gạch chéo bằng diện tích phần bôi đen».", "MathX", FIG_B10, 2),
  es("dungcam", "Giáo trình B5 · Bài 11 (thử thách — Amsterdam 2007)",
    "Cho hình vuông ABCD có cạnh 8cm, AC cắt BD tại O. Vẽ đường tròn tâm O bán kính OA. Tính diện tích phần gạch chéo (phần hình tròn nằm ngoài hình vuông).", 4,
    [[1, "S_ABC = 8 × 8 : 2 = 32 (cm²)"],
     [1, "S_ABC = OB × AC : 2 = OA × OA (vì OB = OA và AC = 2 × OA) ⇒ OA × OA = 32"],
     [1, "S hình tròn = 3,14 × OA × OA = 3,14 × 32 = 100,48 (cm²)"],
     [0.5, "S gạch chéo = 100,48 − 64 = 36,48 (cm²)"], [0.5, "Đáp số: 36,48cm²"]],
    "Đáp số: 36,48cm²", "Không cần tìm OA! Chỉ cần OA × OA = 32 (tam giác ABC vuông cân, S = nửa hình vuông).", "MathX", FIG_B11),
  es("dungcam", "Giáo trình B5 · Bài 12 (thử thách)",
    "Hình vuông có cạnh a. Hình tròn nhỏ nằm trong hình vuông và tiếp xúc 4 cạnh; hình tròn to đi qua 4 đỉnh hình vuông. Tìm tỉ số diện tích của hình tròn nhỏ và hình tròn to.", 3,
    [[1, "Hình tròn nhỏ có bán kính a : 2 ⇒ S nhỏ = a × a : 4 × 3,14"],
     [1, "R là nửa đường chéo; hình vuông gồm 2 tam giác vuông cân cạnh R nên a × a = 2 × R × R ⇒ R × R = a × a : 2 ⇒ S to = a × a : 2 × 3,14"],
     [0.5, "Tỉ số = (a × a : 4 × 3,14) : (a × a : 2 × 3,14) = 1/2"], [0.5, "Đáp số: 1/2"]],
    "Đáp số: 1/2", "Bài này chỉ chỉ ra «a × a» bằng bao nhiêu lần «R × R» — số 3,14 và a bị rút gọn hết.", "MathX", FIG_B12)
];

// =====================================================================
// CHẶNG HN3 — HÌNH TRÒN: ĐỀ MỚI (nhắm đúng lỗi thật của Bit: đường kính↔bán kính, đổi đơn vị diện tích, phép nhân thập phân)
// =====================================================================
const HN3 = [
  mc("Đề cho «chu vi hình tròn là 18,84dm» và hỏi diện tích. Bước ĐẦU TIÊN là:",
    ["18,84 × 3,14", "Tìm bán kính: 18,84 : 3,14 : 2 = 3dm", "18,84 : 2", "18,84 × 18,84 × 3,14"], 1,
    "Từ chu vi → bán kính (C : 3,14 : 2, hay C : (2 × 3,14)), rồi mới tính S = r × r × 3,14. Giống Ví dụ 1.", "Đề mới (dạng ví dụ 1)"),
  mc("Một bánh xe lăn đúng 1 vòng thì quãng đường đi được bằng:",
    ["diện tích bánh xe", "chu vi bánh xe", "bán kính bánh xe", "2 lần diện tích bánh xe"], 1,
    "Một vòng lăn là một lần mặt lăn hết một đường tròn → quãng đường = chu vi.", "Đề mới (ứng dụng chu vi)"),
  fill("Một bồn hoa hình tròn có đường kính 2,5m. Tính chu vi bồn hoa.", 7.85, "m",
    "Có đường kính thì C = d × 3,14 = 2,5 × 3,14 = 7,85 (m). Chu vi tính bằng m, không phải m².", "Đề mới · chu vi", AI),
  fill("Bánh xe đạp có đường kính 0,6m, lăn 10 vòng trên đường. Hỏi xe đi được bao nhiêu mét?", 18.84, "m",
    "Một vòng = chu vi = 0,6 × 3,14 = 1,884m. 10 vòng: 1,884 × 10 = 18,84 (m).", "Đề mới · chu vi, lăn vòng", AI),
  fill("Một chiếc đĩa tròn có bán kính 30cm. Tính diện tích đĩa theo mét vuông.", 0.2826, "m2",
    "S = 30 × 30 × 3,14 = 2826cm² = 2826 : 10 000 = 0,2826 (m²). Đổi cm² → m² chia cho 10 000.", "Đề mới · đổi đơn vị diện tích (lỗi bài 2)", AI),
  fill("Tấm kính hình tròn có đường kính 80cm. Tính diện tích tấm kính theo mét vuông.", 0.5024, "m2",
    "r = 80 : 2 = 40cm; S = 40 × 40 × 3,14 = 5024cm² = 0,5024 (m²).", "Đề mới · đường kính + đổi đơn vị", AI),
  fill("Chu vi một hình tròn là 18,84dm. Tính diện tích hình tròn đó.", 28.26, "dm2",
    "r = 18,84 : (2 × 3,14) = 3 (dm); S = 3 × 3 × 3,14 = 28,26 (dm²).", "Đề mới · từ chu vi tìm diện tích", AI),
  fill("Mặt bàn tròn có đường kính 1,2m. Sơn một mặt, mỗi mét vuông hết 150 000 đồng. Hỏi tiền sơn mặt bàn? (gõ số liền, ví dụ 12345 đồng)", 169560, "dong",
    "r = 0,6m; S = 0,6 × 0,6 × 3,14 = 1,1304m²; tiền = 1,1304 × 150 000 = 169 560 (đồng).", "Đề mới · bài toán tiền", AI),
  gd("tinhtao", "Đề mới · dạng bài 6 (sân − bồn hoa)", "Sân chơi hình chữ nhật có chiều dài 36m, chiều rộng kém chiều dài 4,5m. Ở giữa sân có một bồn cây hình tròn đường kính 2,4m. Tính diện tích phần còn lại của sân.",
    [st("Chiều rộng sân là:", "36 − 4,5", 31.5, "m", "", ""),
     st("Diện tích sân là:", "36 × 31,5", 1134, "m2", "", "36 × 31,5 = 36 × 30 + 36 × 1,5 = 1080 + 54. Ước lượng: ≈ 36 × 30 = 1080."),
     st("Bán kính bồn cây là:", "2,4 : 2", 1.2, "m", "", "Đề cho đường kính."),
     st("Diện tích bồn cây là:", "3,14 × 1,2 × 1,2", 4.5216, "m2", "", "1,2 × 1,2 = 1,44."),
     st("Diện tích phần còn lại của sân là:", "1134 − 4,5216", 1129.4784, "m2", "", "")],
    "Đáp số: 1129,4784 m²", "Cùng khuôn bài 6 của sách — đổi số.", AI, null, 2),
  gd("canthan", "Đề mới · dạng bài 2 (sơn biển, đổi đơn vị)", "Một biển báo hình tròn có đường kính 40cm. Người ta sơn cả 2 mặt biển, mỗi mét vuông hết 180 000 đồng. Hỏi sơn biển hết bao nhiêu tiền?",
    [st("Bán kính biển báo là:", "40 : 2", 20, "cm", "", ""),
     st("Diện tích biển báo là:", "3,14 × 20 × 20", 1256, "cm2", "", ""),
     st("Đổi diện tích ra mét vuông:", "1256 : 10 000", 0.1256, "m2", "", "Chia cho 10 000 (không phải 100!)."),
     st("Diện tích 2 mặt biển là:", "0,1256 × 2", 0.2512, "m2", "", ""),
     st("Sơn biển hết số tiền là:", "0,2512 × 180 000", 45216, "dong", "", "Gõ 45216 đồng.")],
    "Đáp số: 45 216 đồng", "Cùng khuôn bài 2: tính cm² → đổi m² → nhân 2 mặt → nhân giá.", AI, null, 2),
  gd("sangtao", "Đề mới · dạng bài 4 (vuông ngoài hình tròn)", "Hình vuông ABCD có chu vi 36dm; hình tròn nằm trong hình vuông và tiếp xúc cả bốn cạnh. Tính diện tích phần xám (hình vuông nằm ngoài hình tròn).",
    [st("Cạnh hình vuông là:", "36 : 4", 9, "dm", "", ""),
     st("Diện tích hình vuông là:", "9 × 9", 81, "dm2", "", ""),
     st("Bán kính hình tròn là:", "9 : 2", 4.5, "dm", "", ""),
     st("Diện tích hình tròn là:", "3,14 × 4,5 × 4,5", 63.585, "dm2", "", "4,5 × 4,5 = 20,25; rồi nhân 3,14."),
     st("Diện tích phần xám là:", "81 − 63,585", 17.415, "dm2", "", "")],
    "Đáp số: 17,415 dm²", "Cùng khuôn bài 4.", AI, FIG_B4, 2),
  gd("canthan", "Đề mới · dạng bài 5 (vành khuyên)", "Hai hình tròn cùng tâm O có bán kính lần lượt 1,2dm và 0,7dm. Tính diện tích phần tô đậm (vành khuyên giữa hai đường tròn).",
    [st("Diện tích hình tròn to là:", "3,14 × 1,2 × 1,2", 4.5216, "dm2", "", ""),
     st("Diện tích hình tròn nhỏ là:", "3,14 × 0,7 × 0,7", 1.5386, "dm2", "", "0,7 × 0,7 = 0,49."),
     st("Diện tích phần tô màu là:", "4,5216 − 1,5386", 2.983, "dm2", "", "")],
    "Đáp số: 2,983 dm²", "", AI, wT(FIG_B5, [[100, 100, "O"], [138, 52, "1,2dm"], [118, 112, "0,7dm"]]), 2),
  gd("sangtao", "Đề mới · dạng bài 7 (bốn góc)", "Cho hình vuông ABCD có cạnh 6cm; bốn hình quạt 1/4 hình tròn ở bốn góc (bán kính bằng nửa cạnh) để trắng. Tính diện tích phần tô đậm.",
    [st("Diện tích hình vuông là:", "6 × 6", 36, "cm2", "", ""),
     st("Bốn phần trắng ghép lại thành hình tròn bán kính:", "6 : 2", 3, "cm", "", ""),
     st("Diện tích hình tròn trắng là:", "3,14 × 3 × 3", 28.26, "cm2", "", ""),
     st("Diện tích phần tô đậm là:", "36 − 28,26", 7.74, "cm2", "", "")],
    "Đáp số: 7,74 cm²", "", AI, wT(FIG_B7, [[70, 5, "6cm"]]), 2),
  gd("sangtao", "Đề mới · dạng bài 3 (hình H)", "Hình H gồm một hình chữ nhật dài 20cm và hai nửa hình tròn ở hai đầu có đường kính bằng chiều rộng hình chữ nhật (bán kính mỗi nửa hình tròn là 5cm). Tính diện tích hình H.",
    [st("Chiều rộng hình chữ nhật là:", "5 × 2", 10, "cm", "", ""),
     st("Diện tích hình chữ nhật là:", "10 × 20", 200, "cm2", "", ""),
     st("Hai nửa hình tròn ghép thành hình tròn bán kính 5cm, diện tích là:", "3,14 × 5 × 5", 78.5, "cm2", "", ""),
     st("Diện tích hình H là:", "200 + 78,5", 278.5, "cm2", "", "")],
    "Đáp số: 278,5 cm²", "", AI, wT(FIG_H, [[108, 22, "20cm"], [30, 58, "5cm"]]), 2),
  es("sangtao", "Đề mới · dạng bài 9 (bốn cánh hoa)",
    "Cho hình vuông có cạnh 20cm; trên mỗi cạnh vẽ một nửa hình tròn đường kính là cạnh đó, hướng vào trong hình vuông (như hình). Tính diện tích phần tô đậm (bốn cánh hoa).", 4,
    [[1, "S hình vuông = 20 × 20 = 400 (cm²)"], [1, "S hình tròn bán kính 10cm = 3,14 × 10 × 10 = 314 (cm²)"],
     [1, "S phần trắng = 2 × (400 − 314) = 172 (cm²)"], [0.5, "S phần tô đậm = 400 − 172 = 228 (cm²)"], [0.5, "Đáp số: 228cm²"]],
    "Đáp số: 228cm²", "Cùng cách cô chữa bài 9 (trắng = 2 lần (vuông − tròn)).", AI, wT(FIG_B9, [[96, 8, "20cm"]])),
  es("sangtao", "Đề mới · dạng bài 10 (hình nửa lá)",
    "Cho hình quạt 1/4 hình tròn tâm B, bán kính BA = BC = 6cm (góc B vuông). Tính diện tích phần nằm giữa cung AC và dây AC.", 4,
    [[1, "S hình quạt = 1/4 × 3,14 × 6 × 6 = 28,26 (cm²)"], [1, "S tam giác ABC = 6 × 6 : 2 = 18 (cm²)"],
     [1, "S phần nửa lá = 28,26 − 18 = 10,26 (cm²)"], [1, "Đáp số: 10,26cm²"]],
    "Đáp số: 10,26cm²", "Nửa lá = quạt − tam giác vuông cân.", AI, wT(FIG_B10, [[0, 72, "6cm"]])),
  es("kiennhan", "Đề mới · dạng ví dụ 2",
    "Hình vuông ABCD có diện tích 80cm². Hai nửa hình tròn màu trắng có đường kính bằng cạnh hình vuông (như Ví dụ 2). Tính diện tích phần tô đậm.", 4,
    [[1, "Gọi cạnh là a: a × a = 80. Hai nửa hình tròn ghép thành hình tròn bán kính a : 2"],
     [1, "S hình tròn trắng = (a : 2) × (a : 2) × 3,14 = 80 : 4 × 3,14 = 62,8 (cm²)"],
     [1, "S phần tô đậm = 80 − 62,8 = 17,2 (cm²)"], [1, "Đáp số: 17,2cm²"]],
    "Đáp số: 17,2cm²", "Không tìm cạnh a — chỉ dùng a × a = 80.", AI, FIG_EX2)
];

// =====================================================================
// CHẶNG HT4 — BTVN BUỔI 4 (hình thang P2): làm lại y hệt phiếu BTVN (cô chữa bài 7 trên bảng 20/11)
// =====================================================================
const hA = [75, 15], hB = [170, 15], hC = [245, 120], hD = [10, 120];
const HT4 = [
  fill("Cho hình thang ABCD có đáy nhỏ AB = 18cm, đáy lớn CD = 28cm. Nếu kéo dài đáy lớn thêm 6cm thì diện tích hình tăng thêm 42cm². Tính diện tích hình thang đã cho.", 322, "cm2",
    "Chiều cao = 42 × 2 : 6 = 14 (cm); S = (18 + 28) × 14 : 2 = 322 (cm²). Phần tăng thêm là tam giác đáy 6cm, cao = chiều cao hình thang. (Giống bài 6 BTVN buổi 3 — Bit từng sai 644 vì quên chia 2.)", "BTVN B4 · bài 1", "MathX",
    xtz({}, "", { T: [[118, 12, "18cm"], [118, 138, "28cm"]] })),
  fill("Một miếng đất hình thang có diện tích 705,5m², đáy lớn hơn đáy bé 8m. Nếu đáy lớn tăng thêm 6m thì diện tích là 756,5m². Tính độ dài ĐÁY LỚN.", 45.5, "m",
    "Phần tăng 756,5 − 705,5 = 51m²; cao = 51 × 2 : 6 = 17m; tổng hai đáy = 705,5 × 2 : 17 = 83m; đáy lớn = (83 + 8) : 2 = 45,5 (m).", "BTVN B4 · bài 2a", "MathX"),
  fill("Cùng bài trên (S = 705,5m², đáy lớn hơn đáy bé 8m, tăng đáy lớn 6m thì S = 756,5m²). Tính độ dài ĐÁY BÉ.", 37.5, "m",
    "Tổng hai đáy 83m, đáy lớn 45,5m ⇒ đáy bé = 83 − 45,5 = 37,5 (m).", "BTVN B4 · bài 2b", "MathX"),
  fill("(LTV 2012–2013) Hình thang ABCD có diện tích 612cm², đáy CD gấp hai lần đáy AB. Tính diện tích tam giác ABC.", 204, "cm2",
    "Chung chiều cao nên S_ABC/S_ADC = AB/CD = 1/2 ⇒ S_ABCD = 3 × S_ABC ⇒ S_ABC = 612 : 3 = 204 (cm²).", "BTVN B4 · bài 3a", "MathX",
    xtz({}, "AC", { S: ["ABC"], T: [[118, 12, "AB"], [118, 138, "CD = 2AB"]] })),
  fill("Cùng bài trên (S_ABCD = 612cm², CD = 2 × AB). Tính diện tích tam giác ACD.", 408, "cm2",
    "S_ACD = 612 − 204 = 408 (cm²) (gấp đôi S_ABC).", "BTVN B4 · bài 3b", "MathX", xtz({}, "AC", { S: ["ACD"] })),
  mc("(LTV 2018–2019) Hai hình thang có diện tích bằng nhau. Hình thang thứ nhất có hai đáy 8cm và 10cm; hình thang thứ hai có hai đáy 5cm và 14cm. Hình thang nào có chiều cao lớn hơn?",
    ["Hình thang thứ nhất", "Hình thang thứ hai", "Bằng nhau", "Không so sánh được"], 0,
    "S = (tổng hai đáy) × cao : 2. S bằng nhau mà tổng đáy thứ nhất (8 + 10 = 18) nhỏ hơn thứ hai (5 + 14 = 19) nên chiều cao thứ nhất phải lớn hơn.", "BTVN B4 · bài 4"),
  fill("(Archimedes 2018–2019) AE = EF = FB, DH = HG = GC; diện tích hình thang ABCD bằng 15cm². Tính diện tích tứ giác GHEF.", 5, "cm2",
    "Ba hình thang AEHD, EFGH, FBCG có hai đáy bằng nhau và cùng chiều cao nên bằng nhau ⇒ S_GHEF = 15 : 3 = 5 (cm²).", "BTVN B4 · bài 5", "MathX",
    xtz({ E: xlp(hA, hB, 1 / 3), F: xlp(hA, hB, 2 / 3), H: xlp(hD, hC, 1 / 3), G: xlp(hD, hC, 2 / 3) }, "EH FG", { S: ["GHEF"] })),
  fill("(Archimedes 2022–2023) Tứ giác ABCD chia bởi các đoạn BH, CK thành: tam giác ABH có hai cạnh góc vuông 5cm và 3cm; hình thang vuông BHKC có hai đáy 5cm và 4cm, chiều cao 4cm; tam giác DKC có hai cạnh góc vuông 4cm và 5cm. Tính diện tích tứ giác ABCD. (Hình gốc không đọc được — đề chữ dựng lại từ lời giải MathX.)", 35.5, "cm2",
    "S_ABH = 5 × 3 : 2 = 7,5; S_BHKC = (5 + 4) × 4 : 2 = 18; S_DKC = 4 × 5 : 2 = 10; S_ABCD = 7,5 + 18 + 10 = 35,5 (cm²).", "BTVN B4 · bài 6", "MathX"),
  fill("Hình thang ABCD, hai đường chéo AC, BD cắt nhau tại O. Biết S_AOB = 16cm², S_DOC = 64cm². Tính diện tích hình thang ABCD.", 144, "cm2",
    "S_AOD = S_BOC = n; n × n = 16 × 64 = 1024 = 32 × 32 ⇒ n = 32. S = 16 + 64 + 32 + 32 = 144 (cm²). (Cô chữa bài này trên bảng 20/11: viết 16 × 64 = (4×4) × (8×8) = 32 × 32.)", "BTVN B4 · bài 7 (cô chữa 20/11)", "MathX",
    xtz({ O: xX(hA, hC, hB, hD) }, "AC BD", { T: [[118, 38, "16"], [118, 100, "64"]] })),
  fill("Hình thang ABCD (đáy AB, CD). M ∈ AB, N ∈ CD; AN và DM cắt nhau tại E; CM và BN cắt nhau tại F. Biết S_AED + S_BFC = 512cm². Tính diện tích tứ giác MENF.", 512, "cm2",
    "Nối M với N: S_ADN = S_MDN ⇒ S_AED = S_MEN; S_MNC = S_BNC ⇒ S_BFC = S_MFN. Vậy S_MENF = S_AED + S_BFC = 512 (cm²).", "BTVN B4 · bài 8", "MathX",
    (() => { const M = xlp(hA, hB, 0.45), N = xlp(hD, hC, 0.55); return xtz({ M, N, E: xX(hA, N, hD, M), F: xX(hC, M, hB, N) }, "AN DM CM BN MN", { S: ["MENF"] }); })()),
  fill("Hình thang ABCD, hai đường chéo cắt nhau tại O. Biết S_AOB = 30cm², AO = 4cm, OC = 6cm. Tính diện tích hình thang ABCD.", 187.5, "cm2",
    "S_AOB/S_BOC = AO/OC = 2/3 ⇒ S_BOC = 45; S_AOD = S_BOC = 45; S_AOD/S_DOC = 2/3 ⇒ S_DOC = 67,5; S = 30 + 45 + 45 + 67,5 = 187,5 (cm²).", "BTVN B4 · bài 9", "MathX",
    xtz({ O: xX(hA, hC, hB, hD) }, "AC BD", { T: [[118, 38, "30"]] })),
  fill("Hình thang ABCD có đáy nhỏ AB, hai đường chéo cắt nhau tại O. Biết S_AOB = 25cm², DO = 20cm và DO = 4 × OB. Tính diện tích hình thang ABCD.", 625, "cm2",
    "OB = 5cm nên BO/OD = 1/4: S_AOD = 25 × 4 = 100; S_BOC = 100; S_DOC = 100 × 4 = 400; S = 25 + 100 + 100 + 400 = 625 (cm²).", "BTVN B4 · bài 10a", "MathX",
    xtz({ O: xX(hA, hC, hB, hD) }, "AC BD", { T: [[118, 38, "25"]] })),
  mc("Cùng bài 10 (đáy nhỏ AB, S_AOB = 25cm², DO = 4 × OB, S_AOD = 100cm², S_DOC = 400cm²): tỉ số AB/DC bằng:",
    ["1/4", "1/2", "1/5", "1/16"], 0,
    "AB/DC = S_ABD/S_ADC (chiều cao hạ từ A xuống CD và từ D xuống AB bằng nhau) = (25 + 100)/(100 + 400) = 125/500 = 1/4. Cũng bằng OB/OD = 1/4.", "BTVN B4 · bài 10b"),
  es("dungcam", "BTVN B4 · bài 11 (tự luận)",
    "Cho hình thang ABCD, hai đường chéo AC, BD cắt nhau tại I. Biết S_AIB = 9cm², S_CID = 16cm².\na) Tìm các cặp tam giác có diện tích bằng nhau.\nb) Tính diện tích tam giác AID và tam giác BIC.\nc) Tính tỉ số AI/IC và AB/CD.", 5,
    [[1, "a) S_ACD = S_BCD (chung đáy CD, chiều cao bằng nhau) ⇒ trừ chung S_CID: S_AID = S_BIC; tương tự S_ABD = S_ABC"],
     [1, "b) S_ABI/S_AID = BI/ID = S_BIC/S_DIC ⇒ S_AID × S_BIC = S_AIB × S_DIC = 9 × 16 = 144"],
     [1, "144 = 12 × 12 và S_AID = S_BIC ⇒ S_AID = S_BIC = 12 (cm²)"],
     [1, "c) AI/IC = S_AID/S_DIC = 12/16 = 3/4"], [1, "AB/CD = S_ABD/S_ADC = (9 + 12)/(12 + 16) = 21/28 = 3/4"]],
    "Đáp số: a) S_ACD = S_BCD; S_AID = S_BIC; S_ABD = S_ABC; b) 12cm² và 12cm²; c) AI/IC = AB/CD = 3/4", "3 tính chất: ① S_IAD = S_IBC ② S_IAB × S_ICD = S_IAD × S_IBC ③ AI/IC = IB/ID = AB/CD.", "MathX",
    xtz({ I: xX(hA, hC, hB, hD) }, "AC BD", { T: [[118, 38, "9"], [118, 100, "16"]] })),
  es("dungcam", "BTVN B4 · bài 12 (tự luận)",
    "Cho hình thang ABCD có đáy nhỏ AB; hai đường chéo AC, BD cắt nhau tại O. Biết S_AOB = 60cm², S_BOC = 90cm².\na) Tính diện tích hình thang ABCD.\nb) Tính tỉ số AB/CD.", 5,
    [[1, "a) S_AOB/S_BOC = 60/90 = 2/3 = AO/OC (chung chiều cao hạ từ B xuống AC)"],
     [1, "S_AOD = S_BOC = 90 (vì S_ADC = S_BDC, trừ chung S_DOC)"],
     [1, "S_AOD/S_DOC = AO/OC = 2/3 ⇒ S_DOC = 90 : 2 × 3 = 135 (cm²)"],
     [1, "S_ABCD = 60 + 90 + 90 + 135 = 375 (cm²)"],
     [1, "b) AB/CD = S_ABD/S_ADC = (60 + 90)/(90 + 135) = 150/225 = 2/3"]],
    "Đáp số: a) 375cm²; b) AB/CD = 2/3", "Tỉ số AB/CD = AO/OC = 2/3 (tính chất ③) — khớp.", "MathX",
    xtz({ O: xX(hA, hC, hB, hD) }, "AC BD", { T: [[118, 38, "60"], [200, 70, "90"]] }))
];

// =====================================================================
const b5CH = [
  { id: "hn1", name: "Buổi 5 — Hình tròn: cô cầm tay (đề cũ y hệt)", short: "Hình tròn 1", date: "20/11/2026", color: "#3fa7f5", icon: "planet",
    blurb: "Công thức hình tròn rồi làm lại Ví dụ 1–2 và Bài 1–6 trong sách, THEO TỪNG BƯỚC như cô viết: câu lời giải → phép tính → đơn vị → đáp số. Có gợi ý công thức ở mỗi bước; chỗ Bit từng sai (đường kính↔bán kính, đổi cm²→m², nhân thập phân) có lưu ý riêng.",
    sections: [["Lý thuyết (như bảng cô)", 0, 6], ["Ví dụ 1–2 (cô cầm tay)", 6, 9], ["Bài 1 (chu vi, diện tích)", 9, 12], ["Bài 2–6 (bài toán thực tế & hình ghép)", 12, 17]], items: HN1 },
  { id: "hn2", name: "Buổi 5 — Hình tròn: tự trình bày (bài 7–12)", short: "Hình tròn 2", date: "20/11/2026", color: "#a58bff", icon: "puzzle",
    blurb: "Luyện cách GHI bài giải đúng như cô (câu lời giải + đơn vị + đáp số), rồi tự giải bài 7–10 KHÔNG gợi ý (chỉ hiện gợi ý khi sai), và 2 bài thử thách bài 11–12 (Amsterdam 2007) tự luận có barem.",
    sections: [["Trình bày đúng như cô", 0, 4], ["Tự viết bài giải (bài 7–10)", 4, 8], ["Thử thách (bài 11–12)", 8, 10]], items: HN2 },
  { id: "hn3", name: "Hình tròn — đề mới (nhắm đúng lỗi của Bit)", short: "Hình tròn mới", date: "đề mới cùng dạng", color: "#ff9147", icon: "trophy",
    blurb: "Đề MỚI cùng dạng buổi 5: lăn bánh xe, đổi cm²→m², sân trừ bồn hoa, vành khuyên, bốn cánh hoa, nửa lá… nhắm vào lỗi thật của Bit. Làm sau khi ôn đề cô cho.",
    sections: [["Nhìn đúng đề", 0, 2], ["Đúng đơn vị (điền đáp số)", 2, 8], ["Tự dẫn bài giải (không gợi ý)", 8, 14], ["Tự luận (barem)", 14, 17]], items: HN3 },
  { id: "ht4", name: "BTVN Buổi 4 — Hình thang P2 (đề cũ y hệt)", short: "BTVN B4", date: "BTVN buổi 4 (cô chữa 20/11)", color: "#41d99b", icon: "rocket",
    blurb: "Làm lại ĐÚNG phiếu BTVN buổi 4 (hình thang phần 2): 13 câu điền/chọn + 2 tự luận (bài 11–12). Cô chữa bài 7 trên bảng 20/11 (16 × 64 = 32 × 32). Đáp án có sẵn trong PDF MathX; chưa có bài làm của Bit.",
    sections: [["Điền đáp án (bài 1–10)", 0, 13], ["Tự luận (bài 11–12)", 13, 15]], items: HT4 }
];
b5CH.forEach(c => { CHANGS.push(c); c.items.forEach((it, i) => { it.id = c.id + "-" + (i + 1); it.n = i + 1; }); });
