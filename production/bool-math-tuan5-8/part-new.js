
// =====================================================================
// PHẦN MỚI (tuần 5-8): phiếu tiếng Việt "Bồi dưỡng năng lực Toán" + "Hướng dẫn học cuối tuần"
// Nguồn: raw/bool/2026-11-02-math-phieu-w5-w8-vn-drive-snapshot.md (ảnh IMG_0736..0752). Mỗi câu y hệt phiếu ghi `ref` = ảnh + số câu.
// =====================================================================
const VNDAYS = ["Chủ nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"];
function calVi(y, m) {                // lịch chữ, tuần bắt đầu từ Thứ Hai (như tờ lịch trên phiếu)
  const first = (new Date(y, m - 1, 1).getDay() + 6) % 7, n = new Date(y, m, 0).getDate();
  let s = "Tháng " + m + " năm " + y + "\nT2  T3  T4  T5  T6  T7  CN\n" + "    ".repeat(first);
  for (let d = 1; d <= n; d++) { s += String(d).padStart(2, " ") + "  "; if ((first + d) % 7 === 0) s += "\n"; }
  return s.replace(/\s+$/, "");
}
function grp(total, k) {              // total quả chia thành k nhóm bằng nhau (khoanh tròn từng nhóm)
  const per = total / k, W = 74, H = 56; let s = "";
  for (let g = 0; g < k; g++) {
    const x0 = 10 + g * (W + 10);
    s += `<rect x="${x0}" y="6" width="${W}" height="${H}" rx="14" fill="none" stroke="#c2185b" stroke-width="2.5"/>`;
    for (let i = 0; i < per; i++) s += `<circle cx="${x0 + 16 + (i % 3) * 21}" cy="${20 + Math.floor(i / 3) * 21}" r="8" fill="#f9a825" stroke="#8d6e00"/>`;
  }
  return SV(10 + k * (W + 10), H + 12, s);
}
const T5 = (n, f) => `Phiếu Tuần 5 · ${f}`, T6 = f => `Phiếu Tuần 6 · ${f}`, T7 = f => `Phiếu Tuần 7 · ${f}`, T8 = f => `HDHC Tuần 8 · ${f}`;
const ORDQ = ["+", "−", "×", ":"];

// ---------------------------------------------------------------------
// TUẦN 5 — PHÉP CHIA (phiếu số 1, số 2)
// ---------------------------------------------------------------------
const P5A = [
  mc("Trong phép tính 14 : 2 = 7; “số chia” là:", ["14", "2", "7", "14 : 2"], 1, "14 là số bị chia, 2 là số chia, 7 là thương.", T5(1, "phiếu 1 · IMG_0736 câu 1")),
  mc("Điền dấu phép tính thích hợp:  12 □ 2 = 6", ORDQ, 3, "12 chia 2 bằng 6 → dấu chia (:).", "Phiếu Tuần 5 · phiếu 1 · IMG_0736 câu 2"),
  mc("Điền dấu phép tính thích hợp:  20 □ 2 = 10", ORDQ, 3, "20 : 2 = 10.", "Phiếu Tuần 5 · phiếu 1 · IMG_0736 câu 2"),
  mc("Điền dấu phép tính thích hợp:  12 □ 3 = 9", ORDQ, 1, "12 − 3 = 9 → dấu trừ.", "Phiếu Tuần 5 · phiếu 1 · IMG_0736 câu 2"),
  mc("Điền dấu phép tính thích hợp:  2 □ 8 = 10", ORDQ, 0, "2 + 8 = 10 → dấu cộng.", "Phiếu Tuần 5 · phiếu 1 · IMG_0736 câu 2"),
  mc("Hai bạn nhỏ chia đều số kẹo vừa nhận được. Hỏi số nào KHÔNG thể là tổng số kẹo của các bạn ấy?", ["10", "11", "14", "20"], 1, "Chia đều cho 2 bạn thì tổng phải là số chẵn (chia hết cho 2). 11 là số lẻ nên không chia đều được.", "Phiếu Tuần 5 · phiếu 1 · IMG_0736 câu 3"),
  mc("Ben có 16 quả táo, chia đều cho mình và Anna. Mỗi bạn nhận mấy quả táo?", ["2 quả táo", "4 quả táo", "6 quả táo", "8 quả táo"], 3, "16 : 2 = 8.", "Phiếu Tuần 5 · phiếu 1 · IMG_0736 câu 4", { chk: ["16/2", 8] }),
  mc("Có hai hộp, mỗi hộp có 5 cái bánh. Hỏi có tất cả bao nhiêu cái bánh? Chọn phép tính phù hợp:", ["10 : 2 = 5", "10 : 5 = 2", "5 × 2 = 10"], 2, "Mỗi hộp 5 cái, có 2 hộp → lấy 5 nhân 2 = 10.", "Phiếu Tuần 5 · phiếu 1 · IMG_0736 câu 5 (nối)"),
  mc("Chia đều 10 cái bánh cho 5 bạn. Hỏi mỗi bạn được mấy cái bánh? Chọn phép tính phù hợp:", ["10 : 2 = 5", "10 : 5 = 2", "5 × 2 = 10"], 1, "Chia đều cho 5 bạn → lấy 10 chia 5 = 2.", "Phiếu Tuần 5 · phiếu 1 · IMG_0736 câu 5 (nối)"),
  mc("Có 10 cái bánh, chia cho mỗi bạn 2 cái. Hỏi có mấy bạn được chia bánh? Chọn phép tính phù hợp:", ["10 : 2 = 5", "10 : 5 = 2", "5 × 2 = 10"], 0, "Cứ 2 cái cho 1 bạn → 10 : 2 = 5 bạn.", "Phiếu Tuần 5 · phiếu 1 · IMG_0736 câu 5 (nối)"),
  fill("Chia 8 quả cam thành 4 nhóm bằng nhau. Mỗi nhóm có ___ quả cam.", "2", "8 : 4 = 2.", "Phiếu Tuần 5 · phiếu 1 · IMG_0740 câu 7", { svg: grp(8, 4), g: "tinhmat", chk: ["8/4", 2] }),
  fill("Chia 6 quả dưa thành 2 nhóm bằng nhau. Mỗi nhóm có ___ quả dưa.", "3", "6 : 2 = 3.", "Phiếu Tuần 5 · phiếu 1 · IMG_0740 câu 7", { svg: grp(6, 2), g: "tinhmat", chk: ["6/2", 3] }),
  fill("Chia 9 quả chanh thành 3 nhóm bằng nhau. Mỗi nhóm có ___ quả chanh.", "3", "9 : 3 = 3.", "Phiếu Tuần 5 · phiếu 1 · IMG_0740 câu 7", { svg: grp(9, 3), g: "tinhmat", chk: ["9/3", 3] }),
  fill("Chia 12 quả lê thành 3 nhóm bằng nhau. Mỗi nhóm có ___ quả lê.", "4", "12 : 3 = 4.", "Phiếu Tuần 5 · phiếu 1 · IMG_0740 câu 7", { svg: grp(12, 3), g: "tinhmat", chk: ["12/3", 4] }),
  mc("Hình nào mà số củ cà rốt gấp đôi số quả lê và số củ cà rốt bằng một nửa số quả táo? (Hình D: 1 quả lê, 2 củ cà rốt, 4 quả táo)", ["Hình D: 1 lê · 2 cà rốt · 4 táo", "Hình có 2 lê · 2 cà rốt · 4 táo", "Hình có 1 lê · 4 cà rốt · 2 táo", "Hình có 3 lê · 2 cà rốt · 4 táo"], 0, "Cà rốt 2 = gấp đôi lê (1 × 2) và = nửa số táo (4 : 2). (Hình D trên phiếu — vault đọc hình, số quả chưa chắc 100%.)", "Phiếu Tuần 5 · phiếu 1 · IMG_0740 câu 8", { g: "thongminh" }),
  mc("Bố em làm việc tổng cộng 20 ngày trong 4 tuần lễ. Số ngày làm việc mỗi tuần như nhau. Mỗi tuần bố làm việc bao nhiêu ngày?", ["10 ngày", "8 ngày", "5 ngày", "2 ngày"], 2, "20 : 4 = 5 ngày.", "Phiếu Tuần 5 · phiếu 2 · IMG_0737 câu 1", { chk: ["20/4", 5] }),
  mc("Cô có 18 chiếc nhãn vở chia đều cho 3 bạn. Mỗi bạn được bao nhiêu chiếc?", ["15 chiếc", "10 chiếc", "5 chiếc", "6 chiếc"], 3, "18 : 3 = 6.", "Phiếu Tuần 5 · phiếu 2 · IMG_0737 câu 2", { chk: ["18/3", 6] }),
  mc("Nam có 2 chục viên bi. Nam cho em 4 viên bi, rồi chia đều số bi còn lại vào 2 túi. Mỗi túi có bao nhiêu viên?", ["8 viên", "10 viên", "5 viên", "20 viên"], 0, "2 chục = 20; 20 − 4 = 16; 16 : 2 = 8 viên.", "Phiếu Tuần 5 · phiếu 2 · IMG_0737 câu 3", { chk: ["(20-4)/2", 8], g: "thongminh" }),
  mc("Lan có 18 que tính. Hồng có số que tính bằng NỬA số que của Lan và thêm 1 que. Hồng có bao nhiêu que tính?", ["9 que", "10 que", "17 que", "18 que"], 1, "Nửa của 18 là 9; thêm 1 que → 10 que.", "Phiếu Tuần 5 · phiếu 2 · IMG_0737 câu 4", { chk: ["18/2+1", 10], g: "thongminh" }),
  mc("Kết quả của 20 + 10 : 2 = ?", ["15", "5", "20", "25"], 3, "Chia làm TRƯỚC, cộng sau: 10 : 2 = 5, rồi 20 + 5 = 25. (Bool đã làm từ trái sang phải ra 15 — cô sửa lỗi này.)", "Phiếu Tuần 5 · phiếu 2 · IMG_0737 câu 5", { chk: ["20+10/2", 25], g: "thongminh" }),
  mc("Hưng có 6 thẻ bài và bằng nửa số thẻ bài của bạn Nam. Hỏi cả hai bạn có tất cả bao nhiêu thẻ bài?", ["18", "5", "20", "25"], 0, "Hưng bằng NỬA Nam → Nam có 6 × 2 = 12 thẻ. Cả hai: 6 + 12 = 18.", "Phiếu Tuần 5 · phiếu 2 · IMG_0737 câu 6", { chk: ["6+6*2", 18], g: "thongminh" }),
  fill("Bảng chia: số bị chia 12, số chia 2. Thương = ___", "6", "12 : 2 = 6.", "Phiếu Tuần 5 · phiếu 2 · IMG_0737 câu 7", { chk: ["12/2", 6] }),
  fill("Bảng chia: số bị chia ___, số chia 2, thương 5.", "10", "10 : 2 = 5 (làm ngược: 5 × 2 = 10).", "Phiếu Tuần 5 · phiếu 2 · IMG_0737 câu 7", { chk: ["10/2", 5] }),
  fill("Bảng chia: số bị chia ___, số chia 4, thương 3.", "12", "12 : 4 = 3 (3 × 4 = 12).", "Phiếu Tuần 5 · phiếu 2 · IMG_0737 câu 7", { chk: ["12/4", 3] }),
  fill("Bảng chia: số bị chia 8, số chia 4. Thương = ___", "2", "8 : 4 = 2.", "Phiếu Tuần 5 · phiếu 2 · IMG_0737 câu 7", { chk: ["8/4", 2] }),
  fill("Bảng chia: số bị chia 6, số chia ___, thương 2.", "3", "6 : 3 = 2.", "Phiếu Tuần 5 · phiếu 2 · IMG_0737 câu 7", { chk: ["6/3", 2] }),
  fill("Bảng chia: số bị chia ___, số chia 2, thương 8.", "16", "16 : 2 = 8 (8 × 2 = 16).", "Phiếu Tuần 5 · phiếu 2 · IMG_0737 câu 7", { chk: ["16/2", 8] }),
  fill("Bảng chia: số bị chia 15, số chia 3. Thương = ___", "5", "15 : 3 = 5.", "Phiếu Tuần 5 · phiếu 2 · IMG_0737 câu 7", { chk: ["15/3", 5] }),
  mc("Mẹ có 6 túi để đựng táo, mẹ chia vào mỗi túi 2 quả và còn thừa 1 quả không có túi đựng. Mẹ đựng được bao nhiêu quả táo VÀO CÁC TÚI? Chọn phép tính đúng:", ["6 : 2 = 3", "2 × 6 = 12", "6 + 2 = 8", "12 : 2 = 6"], 1, "6 túi, mỗi túi 2 quả → NHÂN: 2 × 6 = 12 quả. (Bool đã viết 6 : 2 = 3 — nhầm phép chia; cô sửa thành 2 × 6 = 12.)", "Phiếu Tuần 5 · phiếu 2 · IMG_0738 câu 8a", { g: "tinhtao" }),
  fill("Mẹ đựng được 12 quả táo vào các túi, còn thừa 1 quả. Mẹ có TẤT CẢ ___ quả táo.", "13", "12 + 1 = 13 quả táo. (Bool đã viết 3 + 1 = 4 — cô sửa 12 + 1 = 13.)", "Phiếu Tuần 5 · phiếu 2 · IMG_0738 câu 8b", { chk: ["12+1", 13] }),
  mc("Có 12 con gà và thỏ, tổng cộng có 40 cái chân. Hỏi có bao nhiêu con gà, bao nhiêu con thỏ?", ["8 con gà và 4 con thỏ", "6 con gà và 6 con thỏ", "4 con gà và 8 con thỏ"], 2, "Thử: 4 gà (4 × 2 = 8 chân) + 8 thỏ (8 × 4 = 32 chân) = 40 chân ✓. Thử 6 gà + 6 thỏ: 12 + 24 = 36 chân ✗ (Bool chọn B, cô sửa sang C).", "Phiếu Tuần 5 · phiếu 2 · IMG_0738 Thử thách 1", { g: "thongminh", chk: ["4*2+8*4", 40] }),
  fill("45 chiếc bút chia đều cho các nhóm, mỗi nhóm 5 chiếc. Có ___ nhóm.", "9", "45 : 5 = 9 nhóm.", "Phiếu Tuần 5 · phiếu 2 · IMG_0738 Thử thách 2", { chk: ["45/5", 9] }),
  fill("45 chiếc bút chia đều cho các nhóm khác, mỗi nhóm 9 chiếc. Có ___ nhóm.", "5", "45 : 9 = 5 nhóm.", "Phiếu Tuần 5 · phiếu 2 · IMG_0738 Thử thách 2", { chk: ["45/9", 5] }),
  fill("Số nhóm ở hai cách chia hơn kém nhau ___ nhóm.", "4", "9 − 5 = 4 nhóm.", "Phiếu Tuần 5 · phiếu 2 · IMG_0738 Thử thách 2", { chk: ["9-5", 4], g: "thongminh" })
];
// --- Tuần 5: đề MỚI nhắm đúng lỗi thật của Bool ---
const N5R = "Đề mới · nhắm lỗi Tuần 5";
const P5B = [
  // lỗi 1: thứ tự phép tính — nhân/chia làm TRƯỚC, cộng/trừ làm SAU
  fill("10 + 8 : 2 = ___", "14", "Chia trước: 8 : 2 = 4; rồi 10 + 4 = 14. (Làm từ trái sang phải sẽ ra 9 — SAI.)", N5R, { chk: ["10+8/2", 14], g: "thongminh" }),
  fill("30 − 12 : 2 = ___", "24", "Chia trước: 12 : 2 = 6; rồi 30 − 6 = 24.", N5R, { chk: ["30-12/2", 24], g: "thongminh" }),
  fill("6 + 3 × 2 = ___", "12", "Nhân trước: 3 × 2 = 6; rồi 6 + 6 = 12.", N5R, { chk: ["6+3*2", 12], g: "thongminh" }),
  fill("20 − 10 : 5 = ___", "18", "Chia trước: 10 : 5 = 2; rồi 20 − 2 = 18.", N5R, { chk: ["20-10/5", 18], g: "thongminh" }),
  fill("2 × 4 + 6 : 2 = ___", "11", "Nhân/chia trước: 8 và 3; rồi 8 + 3 = 11.", N5R, { chk: ["2*4+6/2", 11], g: "thongminh" }),
  mc("Trong phép tính 40 + 20 : 4, phép nào làm TRƯỚC?", ["40 + 20", "20 : 4", "Làm từ trái sang phải", "Phép nào cũng được"], 1, "Có cả cộng và chia: phép CHIA làm trước → 20 : 4 = 5, rồi 40 + 5 = 45.", N5R, { g: "tinhtao" }),
  // lỗi 2: chọn phép nhân hay phép chia khi đọc bài toán
  mc("Có 5 túi, mỗi túi 3 quả cam. Hỏi có tất cả bao nhiêu quả cam? Chọn phép tính:", ["5 × 3 = 15", "5 : 3", "15 : 5 = 3", "5 + 3 = 8"], 0, "“Mỗi túi có … , có … túi” → NHÂN: 5 × 3 = 15.", N5R),
  fill("Có 4 hộp, mỗi hộp 5 chiếc bút. Có tất cả ___ chiếc bút.", "20", "4 × 5 = 20 (mỗi hộp … , có … hộp → nhân).", N5R, { chk: ["4*5", 20] }),
  fill("Mẹ có 7 đĩa, mỗi đĩa 3 quả. Mẹ còn thừa 2 quả không có đĩa. Mẹ có tất cả ___ quả.", "23", "7 × 3 = 21 quả trên đĩa; 21 + 2 = 23 quả. (Giống bài túi táo cô đã sửa.)", N5R, { chk: ["7*3+2", 23], g: "thongminh" }),
  fill("Có 20 cái kẹo chia đều cho 4 bạn. Mỗi bạn được ___ cái kẹo.", "5", "“Chia đều cho … bạn” → CHIA: 20 : 4 = 5.", N5R, { chk: ["20/4", 5] }),
  fill("Có 18 quả táo xếp vào các đĩa, mỗi đĩa 3 quả. Cần ___ cái đĩa.", "6", "Cứ 3 quả một đĩa → 18 : 3 = 6 đĩa.", N5R, { chk: ["18/3", 6] }),
  fill("Mẹ có 6 túi, mỗi túi đựng 4 quả cam và còn thừa 3 quả. Mẹ có tất cả ___ quả cam.", "27", "6 × 4 = 24; 24 + 3 = 27.", N5R, { chk: ["6*4+3", 27], g: "thongminh" }),
  fill("Bé có 8 túi, mỗi túi 2 cái kẹo. Bé có tất cả ___ cái kẹo.", "16", "8 × 2 = 16.", N5R, { chk: ["8*2", 16] }),
  mc("Lớp có 24 bạn xếp thành các hàng, mỗi hàng 6 bạn. Muốn biết có mấy hàng em làm phép tính nào?", ["24 : 6 = 4", "24 × 6", "24 − 6 = 18", "6 × 4 = 24 rồi cộng 6"], 0, "Biết cả lớp (24) và số bạn mỗi hàng (6) → CHIA: 24 : 6 = 4 hàng.", N5R),
  // lỗi 3: bài gà - thỏ (thử từng cách, kiểm số chân)
  mc("Có 10 con gà và thỏ, tổng cộng 28 cái chân. Có bao nhiêu con thỏ?", ["2 con thỏ", "4 con thỏ", "5 con thỏ", "6 con thỏ"], 1, "Thử 4 thỏ + 6 gà: 4 × 4 = 16 chân + 6 × 2 = 12 chân = 28 ✓.", N5R, { g: "thongminh", chk: ["4*4+6*2", 28] }),
  mc("Có 8 con gà và thỏ, tổng cộng 24 cái chân. Có bao nhiêu con gà?", ["2 con gà", "4 con gà", "6 con gà", "8 con gà"], 1, "Thử 4 gà + 4 thỏ: 4 × 2 = 8 chân + 4 × 4 = 16 chân = 24 ✓.", N5R, { g: "thongminh", chk: ["4*2+4*4", 24] }),
  fill("Có 6 con gà và thỏ, tổng cộng 20 cái chân. Có ___ con thỏ.", "4", "Thử 4 thỏ + 2 gà: 16 + 4 = 20 ✓. (Chú ý: ĐẾM CHÂN, đừng chỉ chia đôi số con.)", N5R, { g: "thongminh", chk: ["4*4+2*2", 20] }),
  fill("Có 10 con gà và thỏ, tổng cộng 32 cái chân. Có ___ con thỏ.", "6", "Thử 6 thỏ + 4 gà: 24 + 8 = 32 ✓.", N5R, { g: "thongminh", chk: ["6*4+4*2", 32] }),
  fill("Có 9 con gà và thỏ, tổng cộng 26 cái chân. Có ___ con thỏ.", "4", "Thử 4 thỏ + 5 gà: 16 + 10 = 26 ✓.", N5R, { g: "thongminh", chk: ["4*4+5*2", 26] }),
  // củng cố chung
  mc("Trong phép tính 18 : 3 = 6, số 18 gọi là:", ["số chia", "số bị chia", "thương", "hiệu"], 1, "18 số bị chia · 3 số chia · 6 thương.", N5R),
  mc("Trong phép tính 18 : 3 = 6, số 6 gọi là:", ["số chia", "số bị chia", "thương", "tổng"], 2, "6 là thương.", N5R),
  fill("Lan có 20 que tính. Hồng có số que bằng NỬA số que của Lan và thêm 3 que. Hồng có ___ que.", "13", "Nửa của 20 là 10; thêm 3 → 13.", N5R, { chk: ["20/2+3", 13], g: "thongminh" }),
  fill("Mai có 8 thẻ bài, bằng nửa số thẻ của Nam. Cả hai bạn có ___ thẻ.", "24", "Nam có 8 × 2 = 16; cả hai 8 + 16 = 24.", N5R, { chk: ["8+8*2", 24], g: "thongminh" }),
  fill("36 chiếc bút: chia mỗi nhóm 4 chiếc được ___ nhóm.", "9", "36 : 4 = 9.", N5R, { chk: ["36/4", 9] }),
  fill("Cũng 36 chiếc bút: chia mỗi nhóm 6 chiếc được ___ nhóm. Hai cách chia hơn kém nhau ___ nhóm (gõ số nhóm hơn kém).", "3", "36 : 6 = 6 nhóm; 9 − 6 = 3 nhóm.", N5R, { chk: ["36/4-36/6", 3], g: "thongminh" }),
  fill("Số bị chia 36, thương 9. Số chia là ___", "4", "36 : ? = 9 → 36 : 9 = 4.", N5R, { chk: ["36/9", 4], g: "thongminh" }),
  fill("Có 30 cái bánh chia đều cho 5 bạn. Mỗi bạn được ___ cái.", "6", "30 : 5 = 6.", N5R, { chk: ["30/5", 6] }),
  fill("Có 14 cái kẹo chia đều cho 2 bạn. Mỗi bạn được ___ cái.", "7", "14 : 2 = 7.", N5R, { chk: ["14/2", 7] })
];
const CH5W = chang({ id: "c1", name: "Bờ Biển Chia Kẹo", short: "Chặng 1 · Tuần 5", date: "Tuần 5 · Phép chia (phiếu 1 + 2) · đề mới nhắm lỗi", color: "#ff3fa4", icon: "gem",
  blurb: "Phép chia: số bị chia, số chia, thương; chia đều, chia nhóm; THỨ TỰ phép tính (nhân/chia trước, cộng/trừ sau); đọc bài toán chọn đúng NHÂN hay CHIA; bài gà – thỏ đếm chân. Nửa đầu là các câu giống phiếu, nửa sau là đề mới nhắm đúng chỗ Bool từng sai.",
  secs: [["Phiếu Tuần 5 y hệt (phiếu 1 + 2)", P5A, false], ["Mới: thứ tự phép tính", P5B.slice(0, 6), true], ["Mới: chọn nhân hay chia", P5B.slice(6, 14), true], ["Mới: gà – thỏ đếm chân", P5B.slice(14, 19), true], ["Mới: củng cố chia", P5B.slice(19), true]] });

// ---------------------------------------------------------------------
// TUẦN 6 — TIỀN TỆ VIỆT NAM (phiếu 1, hướng dẫn học cuối tuần, phiếu 2) + phiếu Cambridge Week 6
// ---------------------------------------------------------------------
const P6A = [
  mc("Chi tiết nào sau đây KHÔNG xuất hiện trên tờ tiền Việt Nam?", ["Tên nước Việt Nam", "Số tiền được viết bằng chữ", "Quốc huy nước Việt Nam", "Tên quê hương của Bác Hồ"], 3, "Tờ tiền có tên nước, số tiền bằng chữ, quốc huy. Không có tên quê hương Bác. (Bool đầu tiên chọn A — cô gạch, Bool sửa sang D.)", T6("phiếu 1 · IMG_0741 câu 1"), { g: "tinhtao" }),
  mc("Trong chương trình Toán lớp 2, em được học bao nhiêu mệnh giá tiền Việt Nam? (100, 200, 500, 1000 đồng)", ["2", "3", "4", "5"], 2, "Lớp 2 học 4 mệnh giá: 100 đồng, 200 đồng, 500 đồng, 1000 đồng. (Bool ghi 3 — cô sửa 4.)", "Phiếu Tuần 6 · phiếu 1 · IMG_0741 câu 2"),
  mc("An có 2 tờ 500 đồng, 4 tờ 200 đồng, 2 tờ 100 đồng. An có thể đổi sang bao nhiêu tờ 1000 đồng?", ["1 tờ", "2 tờ", "3 tờ", "4 tờ"], 1, "2 × 500 = 1000; 4 × 200 = 800; 2 × 100 = 200 → tổng 2000 đồng = 2 tờ 1000. (Bool ghi 1 tờ — cô sửa 2 tờ.)", "Phiếu Tuần 6 · phiếu 1 · IMG_0741 câu 3", { chk: ["2*500+4*200+2*100", 2000], g: "thongminh" }),
  mc("Mua đồ giá 300 đồng, em đưa 1 tờ 1000 đồng. Người bán trả lại (thối) tiền thừa theo cách nào?", ["1 tờ 100 đồng và 3 tờ 200 đồng", "1 tờ 300 đồng và 2 tờ 200 đồng", "1 tờ 500 đồng và 2 tờ 200 đồng", "2 tờ 200 đồng và 1 tờ 300 đồng"], 0, "Tiền thừa = 1000 − 300 = 700 đồng. A: 100 + 3 × 200 = 700 ✓. (C: 500 + 400 = 900 ✗; không có tờ 300 đồng!)", "Phiếu Tuần 6 · phiếu 1 · IMG_0741 câu 4", { chk: ["1000-300", 700], g: "thongminh" }),
  fill("Heo đất thứ nhất có 3 tờ 100 đồng và 1 tờ 200 đồng. Tổng cộng ___ đồng.", "500", "100 + 100 + 100 + 200 = 500 đồng.", "Phiếu Tuần 6 · phiếu 1 · IMG_0741 câu 5a", { chk: ["100*3+200", 500] }),
  mc("Để có 500 đồng, Mai có thể có cách nào sau đây? Hai cách “1 tờ 100 + 2 tờ 200” và “2 tờ 200 + 1 tờ 100” là:", ["Hai cách khác nhau", "CÙNG một cách (đổi chỗ các tờ không tạo cách mới)", "Cách thứ nhất đúng, cách thứ hai sai"], 1, "Cùng các tờ tiền (100 + 200 + 200) chỉ viết đổi chỗ → vẫn là 1 cách. (Cô gạch cách 3 của Bool vì trùng cách 1.)", "Phiếu Tuần 6 · phiếu 1 · IMG_0742 câu 5b", { g: "thongminh" }),
  mc("Cách nào KHÔNG tạo được đúng 500 đồng?", ["100 + 200 + 200", "100 + 100 + 100 + 100 + 100", "200 + 200 + 100", "200 + 200 + 200"], 3, "200 + 200 + 200 = 600 (không phải 500).", "Phiếu Tuần 6 · phiếu 1 · IMG_0742 câu 5b", { chk: ["200*3", 600] }),
  fill("Gói bánh giá 12 nghìn đồng, cái kẹo giá 7 nghìn đồng. Lan có 31 nghìn đồng. Lan mua 2 gói bánh và 1 cái kẹo thì hết ___ nghìn đồng (vừa hết số tiền của Lan).", "31", "12 + 12 = 24; 24 + 7 = 31 → Lan mua 2 gói bánh và 1 cái kẹo.", "Phiếu Tuần 6 · phiếu 1 · IMG_0742 Thử thách 1", { chk: ["12+12+7", 31], g: "thongminh" }),
  mc("Mai có 1 tờ 500 đồng, 1 tờ 200 đồng và 3 tờ 100 đồng. Mai có tất cả bao nhiêu tiền?", ["800 đồng", "900 đồng", "1000 đồng", "700 đồng"], 2, "500 + 200 + 3 × 100 = 1000 đồng.", "Phiếu Tuần 6 · HDHC · IMG_0743 câu 1", { chk: ["500+200+300", 1000] }),
  mc("Một cái kẹo mút giá năm trăm đồng. Mi mua 2 cái kẹo mút thì phải lấy 2 tờ tiền CÙNG LOẠI nào để trả đủ?", ["2 tờ 100 đồng", "2 tờ 200 đồng", "2 tờ 500 đồng", "2 tờ 1000 đồng"], 2, "2 cái × 500 = 1000 đồng = 2 tờ 500 đồng. (2 tờ 1000 là 2000 đồng — quá nhiều.)", "Phiếu Tuần 6 · HDHC · IMG_0743 câu 2", { chk: ["500*2", 1000], g: "tinhtao" }),
  fill("Nam mua 1 cái kẹo hết 1000 đồng. Ví Nam có 1 tờ 1000, 2 tờ 500, 2 tờ 200, 1 tờ 100. Nam có tất cả ___ cách trả đủ 1000 đồng. (Gợi ý: 1 tờ 1000 · 2 tờ 500 · 1 tờ 500 + 2 tờ 200 + 1 tờ 100)", "3", "3 cách: (1) 1 tờ 1000; (2) 2 tờ 500; (3) 500 + 200 + 200 + 100 = 1000. Cô ghi “Đọc kĩ đề con nhé!” ở phiếu này. (vault tự liệt kê; Bool ghi 2 hoặc 3 — cô gạch.)", "Phiếu Tuần 6 · HDHC · IMG_0743 câu 3", { g: "thongminh" }),
  mc("Đánh dấu x vào con heo đất đựng NHIỀU tiền nhất: heo 800 đồng · heo 1000 đồng · heo 100 đồng.", ["Heo 800 đồng", "Heo 1000 đồng", "Heo 100 đồng"], 1, "1000 > 800 > 100.", "Phiếu Tuần 6 · HDHC · IMG_0744 câu 4"),
  mc("Một que kem giá 1 đô-la, nhưng 6 que kem chỉ giá 5 đô-la. Với 16 đô-la Ben có thể mua được NHIỀU NHẤT bao nhiêu que kem?", ["16 que kem", "17 que kem", "18 que kem", "19 que kem"], 3, "16 = 5 + 5 + 5 + 1: mua 3 lần “6 que giá 5 đô” = 18 que (15 đô), còn 1 đô mua thêm 1 que → 19 que. (Bool chọn 17 — cô sửa 19.)", "Phiếu Tuần 6 · HDHC · IMG_0744 câu 5", { chk: ["3*6+1", 19], g: "thongminh" }),
  fill("Có 2 tờ 100 đồng, 1 tờ 200 đồng và 1 tờ 500 đồng. Tổng cộng ___ đồng.", "900", "100 + 100 + 200 + 500 = 900 đồng.", "Phiếu Tuần 6 · HDHC · IMG_0744 câu 6", { chk: ["100+100+200+500", 900] }),
  mc("Với 900 đồng (xem trên), các món: vở nhãn 600 đồng · bi 800 đồng · bóng bay 1000 đồng. Đề hỏi “có thể mua được LOẠI HÀNG nào?” — đáp án đúng là:", ["Chỉ vở nhãn", "Chỉ viên bi", "Vở nhãn và viên bi (600 và 800 đều ≤ 900)", "Cả ba món"], 2, "Đề hỏi LOẠI HÀNG chứ không hỏi tổng tiền: 600 ≤ 900 và 800 ≤ 900 được; 1000 > 900 không đủ. (Bool chỉ ghi “Đáp số 900 đồng” — cô gạch.)", "Phiếu Tuần 6 · HDHC · IMG_0744 câu 6", { g: "tinhtao" }),
  mc("Đơn vị tiền Việt Nam là gì?", ["Nghìn", "Đồng", "Nghìn đồng"], 1, "Đơn vị tiền Việt Nam là đồng.", "Phiếu Tuần 6 · phiếu 2 · IMG_0745 câu 1"),
  mc("Huệ có một số tờ tiền. Tổng tiền của Huệ KHÔNG vượt quá 1000 đồng và NHIỀU HƠN 500 đồng. Huệ có những tờ tiền nào?", ["1 tờ 200 đồng, 3 tờ 100 đồng", "2 tờ 100 đồng, 1 tờ 500 đồng", "1 tờ 500 đồng, 3 tờ 200 đồng"], 1, "A: 200 + 300 = 500 (không nhiều hơn 500) ✗. B: 200 + 500 = 700 ✓. C: 500 + 600 = 1100 (vượt 1000) ✗. (Bool chọn A — cô gạch.)", "Phiếu Tuần 6 · phiếu 2 · IMG_0745 câu 2", { g: "tinhtao" }),
  mc("Mai có: 1 tờ 100, 3 tờ 200, 1 tờ 500 đồng. Mi có: 1 tờ 100, 2 tờ 200, 3 tờ 500 đồng. “Mai có nhiều tờ 200 đồng hơn Mi.” Đúng hay sai?", ["Đúng", "Sai"], 0, "Mai 3 tờ 200, Mi 2 tờ 200 → Mai nhiều hơn → Đúng.", "Phiếu Tuần 6 · phiếu 2 · IMG_0745 câu 3a"),
  mc("(Như trên) “Mai có ÍT tờ 100 đồng hơn Mi.” Đúng hay sai?", ["Đúng", "Sai"], 1, "Cả hai đều có 1 tờ 100 → bằng nhau, nên “ít hơn” là Sai.", "Phiếu Tuần 6 · phiếu 2 · IMG_0745 câu 3b"),
  mc("(Như trên) “Mi có nhiều tờ 500 đồng hơn Mai.” Đúng hay sai?", ["Đúng", "Sai"], 0, "Mi 3 tờ 500, Mai 1 tờ 500 → Đúng.", "Phiếu Tuần 6 · phiếu 2 · IMG_0745 câu 3c"),
  mc("(Như trên) “Mai và Mi có SỐ TỜ tiền bằng nhau.” Đúng hay sai?", ["Đúng", "Sai"], 1, "Mai 1 + 3 + 1 = 5 tờ; Mi 1 + 2 + 3 = 6 tờ → khác nhau → Sai.", "Phiếu Tuần 6 · phiếu 2 · IMG_0745 câu 3d", { chk: ["1+3+1", 5] }),
  fill("Mẹ cho Mai 60 nghìn đồng mua vở và bút. Vở 12 nghìn, bút 8 nghìn; mua ít nhất 1 vở, 1 bút và hết đúng 60 nghìn. Mai mua 3 quyển vở và ___ chiếc bút.", "3", "3 × 12 = 36; 60 − 36 = 24; 24 : 8 = 3 chiếc bút.", "Phiếu Tuần 6 · phiếu 2 · IMG_0746 Thử thách 1", { chk: ["(60-3*12)/8", 3], g: "thongminh" }),
  mc("Máy bán nước: An chỉ có hai đồng 1 xu và ba đồng 5 xu. Đáp án nào gồm TẤT CẢ giá các lon nước mà An KHÔNG thể mua?", ["10 xu, 11 xu, 12 xu, 13 xu", "13 xu, 14 xu, 15 xu, 16 xu", "10 xu, 12 xu, 16 xu, 19 xu", "13 xu, 14 xu, 18 xu, 19 xu"], 3, "An tạo được 5a + b (a ≤ 3, b ≤ 2): 10, 11, 12, 15, 16, 17… Không tạo được 13, 14, 18, 19 → D.", "Phiếu Tuần 6 · phiếu 2 · IMG_0746 Thử thách 2", { g: "thongminh" })
];
const N6R = "Đề mới · nhắm lỗi Tuần 6";
const P6B = [
  // lỗi 1: đọc kĩ đề (không / nhiều hơn / ít hơn / loại hàng)
  mc("Tổng tiền KHÔNG vượt quá 1000 đồng và NHIỀU HƠN 600 đồng. Cách nào đúng?", ["500 + 200 + 200 (= 900)", "500 + 500 + 100 (= 1100)", "200 + 200 + 100 (= 500)", "500 + 100 (= 600)"], 0, "Cần 600 < tổng ≤ 1000: chỉ có 900. 1100 vượt 1000; 500 và 600 không nhiều hơn 600.", N6R, { g: "tinhtao" }),
  mc("Tổng tiền KHÔNG vượt quá 500 đồng và NHIỀU HƠN 300 đồng. Cách nào đúng?", ["100 + 100 + 200 (= 400)", "200 + 200 + 200 (= 600)", "100 + 200 (= 300)", "500 + 100 (= 600)"], 0, "300 < tổng ≤ 500 → 400 ✓.", N6R, { g: "tinhtao" }),
  mc("Số nào KHÔNG thể là tổng số tiền khi chỉ dùng các tờ 100 đồng và 200 đồng?", ["300 đồng", "500 đồng", "450 đồng", "700 đồng"], 2, "100 và 200 đều là số tròn trăm → tổng phải tròn trăm. 450 không tròn trăm nên không thể.", N6R, { g: "thongminh" }),
  mc("Một quyển vở giá 500 đồng, một cái bút giá 200 đồng. Mai có 600 đồng. Đề hỏi “Mai có thể mua LOẠI HÀNG nào?” Đáp án đúng:", ["Cả vở và bút (cộng lại 700)", "Chỉ bút", "Cả hai loại — mỗi loại mua riêng một món (500 ≤ 600 và 200 ≤ 600)", "Không mua được gì"], 2, "“Loại hàng nào” = xét TỪNG món có đủ tiền không: 500 ≤ 600 ✓, 200 ≤ 600 ✓. (Muốn cả hai cùng lúc thì cần 700.)", N6R, { g: "tinhtao" }),
  mc("Đề hỏi: “Tờ tiền nào KHÔNG có trong chương trình lớp 2?”", ["100 đồng", "500 đồng", "1000 đồng", "5000 đồng"], 3, "Lớp 2 học 100, 200, 500, 1000 đồng; 5000 đồng chưa học.", N6R),
  mc("Bạn nào có NHIỀU tờ tiền nhất? An: 2 tờ 500. Bình: 1 tờ 500 + 3 tờ 100. Chi: 5 tờ 100.", ["An (2 tờ)", "Bình (4 tờ)", "Chi (5 tờ)", "Bằng nhau"], 2, "Đếm SỐ TỜ chứ không đếm tiền: An 2, Bình 1 + 3 = 4, Chi 5 → Chi.", N6R, { g: "tinhtao" }),
  // lỗi 2: tính tổng nhiều mệnh giá + đổi tiền
  fill("2 tờ 200 đồng và 3 tờ 100 đồng. Tổng cộng ___ đồng.", "700", "400 + 300 = 700.", N6R, { chk: ["2*200+3*100", 700] }),
  fill("1 tờ 500 đồng, 2 tờ 200 đồng và 1 tờ 100 đồng. Tổng cộng ___ đồng.", "1000", "500 + 400 + 100 = 1000.", N6R, { chk: ["500+2*200+100", 1000] }),
  fill("5 tờ 100 đồng và 1 tờ 200 đồng. Tổng cộng ___ đồng.", "700", "500 + 200 = 700.", N6R, { chk: ["5*100+200", 700] }),
  fill("Có 4 tờ 500 đồng. Đổi được ___ tờ 1000 đồng.", "2", "4 × 500 = 2000 = 2 tờ 1000.", N6R, { chk: ["4*500/1000", 2], g: "thongminh" }),
  fill("Có 6 tờ 200 đồng và 4 tờ 100 đồng. Tổng cộng ___ đồng. (Gợi ý: 6 × 200 = 1200)", "1600", "1200 + 400 = 1600 đồng.", N6R, { chk: ["6*200+4*100", 1600], g: "thongminh" }),
  fill("Có 8 tờ 500 đồng. Đổi được ___ tờ 1000 đồng.", "4", "8 × 500 = 4000 = 4 tờ 1000.", N6R, { chk: ["8*500/1000", 4], g: "thongminh" }),
  // lỗi 3: thối tiền
  fill("Mua đồ giá 600 đồng, em đưa 1 tờ 1000 đồng. Người bán thối lại ___ đồng.", "400", "1000 − 600 = 400.", N6R, { chk: ["1000-600", 400] }),
  mc("Mua đồ giá 300 đồng, đưa 1 tờ 500 đồng. Cách thối tiền nào ĐÚNG?", ["1 tờ 200 đồng", "1 tờ 100 đồng", "2 tờ 200 đồng", "1 tờ 300 đồng"], 0, "500 − 300 = 200 = 1 tờ 200 đồng. (Không có tờ 300 đồng!)", N6R, { g: "thongminh", chk: ["500-300", 200] }),
  fill("Mua đồ giá 800 đồng, đưa 1 tờ 1000 đồng. Thối ___ đồng.", "200", "1000 − 800 = 200.", N6R, { chk: ["1000-800", 200] }),
  mc("Mua đồ giá 700 đồng, đưa 1 tờ 1000 đồng. Cách thối nào ĐÚNG?", ["1 tờ 200 đồng và 1 tờ 100 đồng", "1 tờ 300 đồng", "1 tờ 500 đồng", "2 tờ 200 đồng"], 0, "1000 − 700 = 300 = 200 + 100. (Không có tờ 300 đồng; 500 và 400 đều không phải 300.)", N6R, { g: "thongminh", chk: ["1000-700", 300] }),
  // lỗi 4: mua nhiều được giảm giá (que kem)
  fill("Một cây kẹo giá 1 nghìn đồng, nhưng 4 cây kẹo chỉ giá 3 nghìn đồng. Với 10 nghìn đồng mua được nhiều nhất ___ cây kẹo.", "13", "10 = 3 + 3 + 3 + 1: ba lần “4 cây giá 3 nghìn” = 12 cây (9 nghìn), còn 1 nghìn mua thêm 1 cây → 13 cây.", N6R, { chk: ["3*4+1", 13], g: "thongminh" }),
  fill("Một que kem giá 1 đô-la, nhưng 6 que kem chỉ giá 5 đô-la. Với 12 đô-la mua được nhiều nhất ___ que kem.", "14", "12 = 5 + 5 + 1 + 1: 12 que (10 đô) + 2 que (2 đô) = 14 que.", N6R, { chk: ["2*6+2", 14], g: "thongminh" }),
  fill("Một que kem giá 1 đô-la, nhưng 6 que kem chỉ giá 5 đô-la. Với 11 đô-la mua được nhiều nhất ___ que kem.", "13", "11 = 5 + 5 + 1 → 12 + 1 = 13 que.", N6R, { chk: ["2*6+1", 13], g: "thongminh" }),
  fill("Một quyển vở giá 3 nghìn đồng, nhưng 3 quyển chỉ giá 8 nghìn đồng. Với 17 nghìn đồng mua được nhiều nhất ___ quyển vở.", "6", "17 = 8 + 8 + 1: 6 quyển (16 nghìn); còn 1 nghìn không đủ mua thêm (1 quyển 3 nghìn) → 6 quyển.", N6R, { chk: ["2*3", 6], g: "thongminh" }),
  // liệt kê cách trả
  fill("Ví có 1 tờ 500 đồng, 2 tờ 200 đồng và 1 tờ 100 đồng. Trả đúng 500 đồng có ___ cách. (1 tờ 500 · hoặc 200 + 200 + 100)", "2", "2 cách: 1 tờ 500; hoặc 200 + 200 + 100.", N6R, { g: "thongminh" }),
  fill("Ví có 2 tờ 200 đồng và 3 tờ 100 đồng. Trả đúng 400 đồng có ___ cách. (2 tờ 200 · hoặc 1 tờ 200 + 2 tờ 100)", "2", "2 cách (4 tờ 100 thì ví không đủ).", N6R, { g: "thongminh" }),
  fill("Mai có 1 tờ 1000 đồng và 2 tờ 500 đồng. Mai có tất cả ___ đồng.", "2000", "1000 + 2 × 500 = 2000.", N6R, { chk: ["1000+2*500", 2000] }),
  mc("Hai tờ tiền khác loại cộng lại được 700 đồng. Hai tờ đó là:", ["500 đồng và 200 đồng", "500 đồng và 100 đồng", "200 đồng và 100 đồng", "1000 đồng và 200 đồng"], 0, "500 + 200 = 700.", N6R)
];
const CH6W = chang({ id: "c2", name: "Chợ Vàng Châu Ngọc", short: "Chặng 2 · Tuần 6", date: "Tuần 6 · Tiền tệ Việt Nam + phiếu Cambridge Week 6", color: "#b98cff", icon: "crown",
  blurb: "Tiền Việt Nam (100, 200, 500, 1000 đồng): cộng nhiều tờ, đổi tiền, thối tiền, liệt kê cách trả, mua nhiều có khuyến mãi — và QUAN TRỌNG: đọc kĩ đề (“không vượt quá”, “nhiều hơn”, “loại hàng nào”). Cô đã nhắc: “Đọc kĩ đề con nhé!”",
  secs: [["Phiếu Tuần 6 y hệt (phiếu 1, HDHC, phiếu 2)", P6A, false], ["Mới: đọc kĩ đề", P6B.slice(0, 6), true], ["Mới: cộng tiền, đổi tiền", P6B.slice(6, 12), true], ["Mới: thối tiền", P6B.slice(12, 16), true], ["Mới: mua nhiều có khuyến mãi", P6B.slice(16, 20), true], ["Mới: cách trả & tổng hợp", P6B.slice(20), true], ["Phiếu Cambridge Week 6 (Thống kê, cộng trừ, nhân chia)", W6, false]] });

// ---------------------------------------------------------------------
// TUẦN 7 — THỜI GIAN (phiếu 2, hướng dẫn học cuối tuần) + phiếu Cambridge Week 7
// ---------------------------------------------------------------------
const CAL25_11 = calVi(2025, 11), CAL25_4 = calVi(2025, 4);
const P7A = [
  mc("Mẹ đi công tác thứ Sáu ngày 15. Mẹ đi trong 8 ngày. Mẹ sẽ về vào:", ["Thứ Sáu ngày 23", "Thứ Bảy ngày 22", "Thứ Sáu ngày 22", "Thứ Bảy ngày 23"], 3, "15 + 8 = ngày 23. 8 ngày = 1 tuần + 1 ngày → thứ Sáu + 1 = thứ Bảy. Vậy: thứ Bảy ngày 23.", T7("phiếu 2 · IMG_0747 câu 1"), { vboth: [2026, 5, 23], g: "kiennhan" }),
  mc("Jenny tham dự dã ngoại 3 ngày, bắt đầu từ ngày 31 tháng 1. Jenny kết thúc dã ngoại vào ngày mấy tháng mấy?", ["Ngày 2 tháng 1", "Ngày 3 tháng 1", "Ngày 2 tháng 2", "Ngày 3 tháng 2"], 3, "Tháng 1 có 31 ngày: 31/1 + 3 ngày = 3/2 (qua tháng mới sau ngày 31).", "Phiếu Tuần 7 · phiếu 2 · IMG_0747 câu 2", { vplus: [[2026, 1, 31], 3, [3, 2]] }),
  mc("Nếu hôm nay là thứ Bảy, hỏi 4 ngày sau là thứ mấy trong tuần?", ["Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm"], 2, "Thứ Bảy → Chủ nhật (1) → thứ Hai (2) → thứ Ba (3) → thứ Tư (4).", "Phiếu Tuần 7 · phiếu 2 · IMG_0747 câu 3"),
  mc("Ô tô rời bến A khi kim ngắn chỉ số 1, kim dài chỉ số 12; đến bến B khi kim dài chỉ số 12, kim ngắn chỉ số 5. Ô tô chạy từ A đến B hết mấy giờ?", ["6 giờ", "2 giờ", "12 giờ", "4 giờ"], 3, "1 giờ → 5 giờ: 5 − 1 = 4 giờ.", "Phiếu Tuần 7 · phiếu 2 · IMG_0747 câu 4", { chk: ["5-1", 4] }),
  mc("Nếu hôm nay là thứ Tư và cũng là ngày đầu tiên của tháng 3. Vậy ngày 9 tháng 3 là thứ mấy?", ["Thứ Tư", "Thứ Bảy", "Thứ Sáu", "Thứ Năm"], 3, "9 − 1 = 8 ngày sau = 1 tuần + 1 ngày: thứ Tư + 1 = thứ Năm.", "Phiếu Tuần 7 · phiếu 2 · IMG_0747 câu 5"),
  fill("Mẹ đi làm về đến nhà lúc 18 giờ, lúc đó là buổi ___ .", ["chiều", "buổi chiều"], "18 giờ = 6 giờ chiều (hoặc đầu tối) → buổi chiều.", "Phiếu Tuần 7 · phiếu 2 · IMG_0747 câu 6a", { g: "kiennhan" }),
  mc("Tàu hỏa khởi hành ga Hà Nội lúc 8 giờ tối thứ Sáu ngày 31 tháng 7 năm 2026 và đến ga Đồng Hới lúc 7 giờ sáng. Tàu đến vào thứ mấy, ngày mấy?", ["Thứ Sáu ngày 31 tháng 7", "Thứ Bảy ngày 1 tháng 8", "Thứ Bảy ngày 31 tháng 7", "Chủ nhật ngày 2 tháng 8"], 1, "Qua nửa đêm đã sang ngày mới: sau thứ Sáu 31/7 là thứ Bảy 1/8.", "Phiếu Tuần 7 · phiếu 2 · IMG_0748 câu 7", { vboth: [2026, 8, 1] }),
  fill("Xem lịch tháng 4: ngày cuối cùng của tháng là ngày ___", "30", "Tháng 4 có 30 ngày.", "Phiếu Tuần 7 · phiếu 2 · IMG_0748 câu 8a", { ctxPre: CAL25_4 }),
  fill("Tháng 4 có 4 ngày thứ Bảy. Đó là các ngày: (gõ 4 số cách nhau bằng dấu phẩy)", ["5, 12, 19, 26", "5,12,19,26"], "Thứ Bảy: 5, 12, 19, 26 (mỗi tuần cộng 7).", "Phiếu Tuần 7 · phiếu 2 · IMG_0748 câu 8b", { ctxPre: CAL25_4, g: "tinhmat", chk: ["5+7", 12] }),
  fill("Thứ Tư, ngày 30 tháng 4 là ngày Giải phóng miền Nam. Vậy thứ Tư TUẦN TRƯỚC là ngày ___", "23", "30 − 7 = 23.", "Phiếu Tuần 7 · phiếu 2 · IMG_0748 câu 8c", { ctxPre: CAL25_4, chk: ["30-7", 23] }),
  fill("Ngày 8 tháng 5 năm đó là thứ mấy? (Thứ Tư 30/4 → …)", ["Thứ Năm", "thứ 5"], "30/4 là thứ Tư; 8/5 = 30/4 + 8 ngày = 1 tuần + 1 ngày → thứ Năm.", "Phiếu Tuần 7 · phiếu 2 · IMG_0748 câu 8d", { ctxPre: CAL25_4, vdow: [2025, 5, 8, "Thứ Năm"], g: "kiennhan" }),
  fill("Hôm nay là thứ Ba ngày 17. Vậy 5 ngày trước là thứ ___ , ngày ___ . (gõ: thứ + ngày, VD: Thứ Hai 3)", ["Thứ Năm 12", "Thứ Năm, 12", "Thứ 5 12"], "Lùi 5 ngày: ngày 17 − 5 = 12; thứ Ba lùi 5 ngày → thứ Năm.", "Phiếu Tuần 7 · phiếu 2 · IMG_0748 Thử thách 1", { g: "thongminh", chk: ["17-5", 12] }),
  fill("Mẹ Mai nói: 16 tháng nữa Mai học xong lớp học múa. Mai bắt đầu học múa vào tháng 4. Mai kết thúc vào tháng ___", "8", "Tháng 4 + 16 tháng = 4 + 12 (một năm, vẫn tháng 4) + 4 → tháng 8 (năm sau).", "Phiếu Tuần 7 · phiếu 2 · IMG_0748 Thử thách 2", { chk: ["(4+16-1)%12+1", 8], g: "thongminh" }),
  mc("Thứ Ba tuần này là ngày 15. Hỏi thứ Tư TUẦN SAU là ngày bao nhiêu?", ["Ngày 16", "Ngày 22", "Ngày 23", "Ngày 24"], 2, "Thứ Tư tuần này là 16; tuần sau + 7 → ngày 23.", "Phiếu Tuần 7 · HDHC · IMG_0749 câu 1", { chk: ["15+1+7", 23] }),
  mc("Ngày Quốc tế Thiếu nhi (1 tháng 6) năm nay là thứ Năm. Hỏi thứ Năm của TUẦN TRƯỚC đó là ngày nào?", ["Ngày 25 tháng 5", "Ngày 1 tháng 6", "Ngày 8 tháng 6", "Ngày 24 tháng 5"], 0, "Lùi 1 tuần = 7 ngày: 1/6 − 7 → 25/5 (tháng 5 có 31 ngày).", "Phiếu Tuần 7 · HDHC · IMG_0749 câu 2", { vplus: [[2026, 6, 1], -7, [25, 5]] }),
  mc("Lan về nhà lúc 16 giờ. Nam về nhà lúc 5 giờ chiều. Bình về nhà lúc 17 giờ rưỡi. Ai về nhà MUỘN nhất?", ["Lan", "Nam", "Bình", "Ba bạn về cùng nhau"], 2, "16 giờ = 4 giờ chiều; 5 giờ chiều = 17 giờ; 17 giờ rưỡi muộn nhất → Bình.", "Phiếu Tuần 7 · HDHC · IMG_0749 câu 3", { g: "tinhtao" }),
  mc("Bố được nghỉ phép 2 tuần lễ, bố đã nghỉ hết 6 ngày. Bố còn được nghỉ mấy ngày nữa?", ["7 ngày", "8 ngày", "9 ngày", "10 ngày"], 1, "2 tuần = 14 ngày; 14 − 6 = 8 ngày.", "Phiếu Tuần 7 · HDHC · IMG_0749 câu 4", { chk: ["2*7-6", 8] }),
  mc("Ngân học Toán lúc mấy giờ? (Kim ngắn gần số 11, kim dài chỉ số 3)", ["11 giờ 30 phút", "3 giờ 11 phút", "11 giờ 3 phút", "11 giờ 15 phút"], 3, "Kim dài chỉ số 3 = 15 phút → 11 giờ 15 phút.", "Phiếu Tuần 7 · HDHC · IMG_0749 câu 5", { g: "tinhmat" }),
  mc("Bé An đã được 1 năm và 3 tháng tuổi. Hỏi sau bao nhiêu tháng nữa thì An được 2 tuổi?", ["7 tháng", "8 tháng", "9 tháng", "10 tháng"], 2, "2 tuổi = 24 tháng; hiện tại 12 + 3 = 15 tháng; 24 − 15 = 9 tháng.", "Phiếu Tuần 7 · HDHC · IMG_0749 câu 6", { chk: ["2*12-(12+3)", 9], g: "thongminh" }),
  mc("Bây giờ là 10 giờ sáng. 1 giờ nữa Ben sẽ bắt đầu chuyến đi dài 3 giờ từ nhà mình đến nhà ông bà. Ben đến nhà ông bà lúc mấy giờ?", ["3 giờ chiều", "2 giờ chiều", "1 giờ chiều", "11 giờ trưa"], 1, "10 giờ + 1 giờ = 11 giờ bắt đầu đi; 11 + 3 = 14 giờ = 2 giờ chiều.", "Phiếu Tuần 7 · HDHC · IMG_0749 câu 7", { chk: ["10+1+3", 14], g: "thongminh" }),
  fill("Tháng 11 có ___ ngày.", "30", "Tháng 11 có 30 ngày.", "Phiếu Tuần 7 · HDHC · IMG_0750 câu 8", { ctxPre: CAL25_11 }),
  fill("Ngày Nhà giáo Việt Nam (20 tháng 11) là thứ mấy? (xem lịch tháng 11/2025)", ["Thứ Năm", "thứ 5"], "Lịch: ngày 20 nằm cột T5 → thứ Năm.", "Phiếu Tuần 7 · HDHC · IMG_0750 câu 8", { ctxPre: CAL25_11, vdow: [2025, 11, 20, "Thứ Năm"] }),
  fill("Thứ Năm tuần này là ngày 13 tháng 11. Thứ Năm tuần trước là ngày ___", "6", "13 − 7 = 6.", "Phiếu Tuần 7 · HDHC · IMG_0750 câu 8", { ctxPre: CAL25_11, chk: ["13-7", 6] }),
  fill("Thứ Bảy CUỐI CÙNG của tháng 11 là ngày ___", "29", "Thứ Bảy tháng 11: 1, 8, 15, 22, 29 → ngày 29.", "Phiếu Tuần 7 · HDHC · IMG_0750 câu 8", { ctxPre: CAL25_11, chk: ["1+7*4", 29], g: "tinhmat" }),
  mc("Bác Hải sơn nhà 2 tầng trong 3 ___ . Điền: phút, giờ hay ngày?", ["phút", "giờ", "ngày"], 2, "Sơn cả ngôi nhà 2 tầng phải mất nhiều ngày, không phải 3 giờ. (Bool ghi “giờ” — cô gạch.)", "Phiếu Tuần 7 · HDHC · IMG_0750 câu 9a", { g: "tinhtao" }),
  mc("Mẹ nấu ăn trong 2 ___ . Điền: phút, giờ hay ngày?", ["phút", "giờ", "ngày"], 1, "Nấu bữa ăn khoảng 2 giờ.", "Phiếu Tuần 7 · HDHC · IMG_0750 câu 9b"),
  mc("Nam bơi trong 30 ___ . Điền: phút, giờ hay ngày?", ["phút", "giờ", "ngày"], 0, "Bơi một buổi khoảng 30 phút.", "Phiếu Tuần 7 · HDHC · IMG_0750 câu 9c"),
  fill("Đường gấp khúc ABCD có AB = 10 cm, BC = 24 cm, CD = 15 cm. Độ dài đường gấp khúc là ___ cm (nhớ đơn vị khi viết lời giải).", ["49", "49 cm", "49 xăng-ti-mét"], "10 + 24 + 15 = 49 cm.", "Phiếu Tuần 7 · HDHC · IMG_0750 câu 10", { chk: ["10+24+15", 49] }),
  fill("Hôm nay là thứ Tư ngày 4 tháng 6. Sinh nhật Mai vào thứ Sáu TUẦN SAU. Vậy sinh nhật Mai vào ngày ___ tháng 6.", "13", "Thứ Tư 4 → thứ Sáu tuần này là 6; tuần sau + 7 = 13.", "Phiếu Tuần 7 · HDHC · IMG_0750 câu 11", { chk: ["4+2+7", 13], g: "thongminh" })
];
const N7R = "Đề mới · nhắm lỗi Tuần 7";
const CAL26_3 = calVi(2026, 3), CAL26_5 = calVi(2026, 5), CAL26_11 = calVi(2026, 11);
const P7B = [
  // lỗi 1: chọn đơn vị thời gian hợp lí (phút / giờ / ngày / tuần / tháng)
  mc("Bác thợ xây xong một ngôi nhà 3 tầng trong 4 ___ . Điền: giờ, ngày hay tháng?", ["giờ", "ngày", "tháng"], 2, "Xây nhà 3 tầng mất nhiều tháng; 4 giờ hay 4 ngày đều quá ngắn.", N7R, { g: "tinhtao" }),
  mc("Em đánh răng trong 3 ___ . Điền: phút, giờ hay ngày?", ["phút", "giờ", "ngày"], 0, "Đánh răng chỉ mất vài phút.", N7R),
  mc("Một buổi học ở trường dài khoảng 4 ___ . Điền: phút, giờ hay ngày?", ["phút", "giờ", "ngày"], 1, "Buổi học khoảng 4 giờ.", N7R),
  mc("Mùa hè kéo dài khoảng 3 ___ . Điền: ngày, tuần hay tháng?", ["ngày", "tuần", "tháng"], 2, "Mùa hè khoảng 3 tháng.", N7R, { g: "tinhtao" }),
  mc("Cô sơn lại cả căn phòng trong 2 ___ . Điền: phút, giờ hay ngày?", ["phút", "giờ", "ngày"], 2, "Sơn cả căn phòng → ngày (giống bác Hải sơn nhà — cô đã sửa lỗi này của Bool).", N7R, { g: "tinhtao" }),
  mc("Em ngủ mỗi đêm khoảng 9 ___ . Điền: phút, giờ hay ngày?", ["phút", "giờ", "ngày"], 1, "Ngủ 9 giờ mỗi đêm.", N7R),
  mc("Một chuyến du lịch của gia đình em kéo dài 5 ___ . Điền: phút, giờ hay ngày?", ["phút", "giờ", "ngày"], 2, "Chuyến du lịch thường tính bằng ngày.", N7R),
  mc("Xếp từ NGẮN đến DÀI: tháng, giờ, ngày, phút.", ["phút, giờ, ngày, tháng", "giờ, phút, ngày, tháng", "phút, ngày, giờ, tháng", "ngày, giờ, phút, tháng"], 0, "1 phút < 1 giờ < 1 ngày < 1 tháng.", N7R),
  // lỗi 2: cộng ngày qua tháng
  mc("Hôm nay là ngày 28 tháng 4. 5 ngày nữa là ngày mấy tháng mấy? (tháng 4 có 30 ngày)", ["Ngày 3 tháng 5", "Ngày 2 tháng 5", "Ngày 33 tháng 4", "Ngày 3 tháng 4"], 0, "28 → 29, 30 (hết tháng 4) → 1/5, 2/5, 3/5 → ngày 3 tháng 5.", N7R, { vplus: [[2026, 4, 28], 5, [3, 5]], g: "thongminh" }),
  mc("Hôm nay là ngày 30 tháng 9. 3 ngày nữa là ngày mấy tháng mấy? (tháng 9 có 30 ngày)", ["Ngày 33 tháng 9", "Ngày 3 tháng 10", "Ngày 2 tháng 10", "Ngày 3 tháng 9"], 1, "30/9 → 1/10, 2/10, 3/10.", N7R, { vplus: [[2026, 9, 30], 3, [3, 10]], g: "thongminh" }),
  mc("Hôm nay là ngày 28 tháng 2 (năm không nhuận: tháng 2 có 28 ngày). 3 ngày nữa là ngày mấy tháng mấy?", ["Ngày 31 tháng 2", "Ngày 3 tháng 3", "Ngày 2 tháng 3", "Ngày 3 tháng 2"], 1, "28/2 → 1/3, 2/3, 3/3.", N7R, { vplus: [[2026, 2, 28], 3, [3, 3]], g: "thongminh" }),
  mc("Hôm nay là ngày 29 tháng 10. 4 ngày nữa là ngày mấy tháng mấy? (tháng 10 có 31 ngày)", ["Ngày 2 tháng 11", "Ngày 1 tháng 11", "Ngày 3 tháng 11", "Ngày 33 tháng 10"], 0, "29 → 30, 31 (hết tháng 10) → 1/11, 2/11 → ngày 2 tháng 11.", N7R, { vplus: [[2026, 10, 29], 4, [2, 11]], g: "thongminh" }),
  mc("Hôm nay là ngày 31 tháng 12. 2 ngày nữa là ngày mấy tháng mấy?", ["Ngày 2 tháng 1", "Ngày 33 tháng 12", "Ngày 1 tháng 1", "Ngày 2 tháng 12"], 0, "31/12 → 1/1, 2/1 (sang tháng 1 năm sau).", N7R, { vplus: [[2026, 12, 31], 2, [2, 1]], g: "thongminh" }),
  mc("Lùi ngày: hôm nay là ngày 2 tháng 11. 4 ngày trước là ngày mấy tháng mấy? (tháng 10 có 31 ngày)", ["Ngày 29 tháng 10", "Ngày 28 tháng 11", "Ngày 30 tháng 10", "Ngày 29 tháng 11"], 0, "2/11 → 1/11 → 31/10 → 30/10 → 29/10.", N7R, { vplus: [[2026, 11, 2], -4, [29, 10]], g: "thongminh" }),
  // lỗi 3: số ngày giữa hai mốc / thứ trong tuần
  mc("Hôm nay là thứ Hai ngày 12. 10 ngày nữa là thứ mấy?", ["Thứ Năm", "Thứ Tư", "Thứ Sáu", "Thứ Bảy"], 0, "10 ngày = 1 tuần + 3 ngày: thứ Hai + 3 = thứ Năm.", N7R, { g: "thongminh" }),
  fill("Từ thứ Ba ngày 3 đến thứ Ba ngày 24 là ___ tuần.", "3", "24 − 3 = 21 ngày = 3 tuần.", N7R, { chk: ["(24-3)/7", 3] }),
  fill("Bố đi công tác 2 tuần và 3 ngày. Bố đi tất cả ___ ngày.", "17", "2 × 7 + 3 = 17.", N7R, { chk: ["2*7+3", 17] }),
  fill("Hôm nay là thứ Hai ngày 6 tháng 3 (xem lịch). Sinh nhật Mai vào thứ Sáu TUẦN SAU, ngày ___ tháng 3.", "17", "Thứ Sáu tuần này là 10; tuần sau 10 + 7 = 17.", N7R, { ctxPre: CAL26_3, chk: ["6+4+7", 17], g: "thongminh" }),
  fill("Ngày 20 tháng 11 năm 2026 là thứ mấy? (Tháng 11/2026 bắt đầu từ Chủ nhật 1.)", ["Thứ Sáu", "thứ 6"], "Chủ nhật 1 → 8 → 15 → 22 đều là Chủ nhật; 20 = 22 − 2 → thứ Sáu.", N7R, { ctxPre: CAL26_11, vdow: [2026, 11, 20, "Thứ Sáu"], g: "kiennhan" }),
  mc("Mẹ đi từ thứ Ba ngày 28 tháng 4 đến thứ Bảy TUẦN SAU. Mẹ về vào ngày nào? (tháng 4 có 30 ngày)", ["Ngày 9 tháng 5", "Ngày 2 tháng 5", "Ngày 8 tháng 5", "Ngày 39 tháng 4"], 0, "Thứ Bảy tuần này là 2/5; tuần sau + 7 → ngày 9 tháng 5.", N7R, { vplus: [[2026, 4, 28], 11, [9, 5]], g: "thongminh" }),
  mc("Hôm nay thứ Sáu. 9 ngày nữa là thứ mấy?", ["Thứ Bảy", "Chủ nhật", "Thứ Hai", "Thứ Sáu"], 2, "9 ngày = 1 tuần + 2 ngày: thứ Sáu + 2 = thứ Hai.", N7R, { g: "thongminh" }),
  fill("Hôm qua là thứ Tư. Ngày kia (sau ngày mai) là thứ ___ ?", ["Thứ Bảy", "thứ 7"], "Hôm qua thứ Tư → hôm nay thứ Năm → ngày mai thứ Sáu → ngày kia thứ Bảy.", N7R, { g: "kiennhan" }),
  // đồng hồ - giờ, tuổi
  fill("Xe buýt rời bến lúc 2 giờ chiều và đến nơi lúc 7 giờ tối. Xe chạy ___ giờ.", "5", "7 giờ tối = 19 giờ; 19 − 14 = 5 giờ.", N7R, { chk: ["19-14", 5] }),
  fill("Bé An 2 năm 4 tháng tuổi. Sau ___ tháng nữa thì An 3 tuổi.", "8", "3 tuổi = 36 tháng; hiện 24 + 4 = 28; 36 − 28 = 8 tháng.", N7R, { chk: ["36-(24+4)", 8], g: "thongminh" }),
  mc("Ai về nhà MUỘN nhất? Mai về 19 giờ. Lan về 6 giờ tối. Nam về 18 giờ 30 phút.", ["Mai", "Lan", "Nam", "Cả ba bạn như nhau"], 0, "19 giờ = 7 giờ tối > 18 giờ 30 > 6 giờ tối (18 giờ) → Mai.", N7R, { g: "tinhtao" })
];
const CH7W = chang({ id: "c3", name: "Tháp Đồng Hồ Cổ", short: "Chặng 3 · Tuần 7", date: "Tuần 7 · Thời gian & lịch + phiếu Cambridge Week 7", color: "#ffd166", icon: "star",
  blurb: "Thời gian & lịch: thứ – ngày – tháng, cộng/lùi ngày (kể cả qua tháng mới), giờ chiều/tối, đọc đồng hồ, tuổi theo tháng, và chọn ĐƠN VỊ thời gian hợp lý (phút/giờ/ngày). Có phiếu Cambridge Week 7 viết ngày bằng số.",
  secs: [["Phiếu Tuần 7 y hệt (phiếu 2 + HDHC)", P7A, false], ["Mới: chọn đơn vị thời gian", P7B.slice(0, 8), true], ["Mới: cộng ngày qua tháng", P7B.slice(8, 14), true], ["Mới: thứ trong tuần & số ngày", P7B.slice(14, 22), true], ["Mới: giờ & tuổi", P7B.slice(22), true], ["Phiếu Cambridge Week 7 · Viết ngày bằng số", W7, false]] });

// ---------------------------------------------------------------------
// TUẦN 8 — CỘNG TRỪ, SỐ BẰNG CHỮ, LÀM TRÒN (HDHC Tuần 8 + Cambridge Progress check Unit 6-7 + 8.1)
// ---------------------------------------------------------------------
const P8A = [
  mc("Trong phép tính 49 − 15 = 34, số 15 được gọi là:", ["Số bị trừ", "Số hạng", "Số trừ", "Hiệu"], 2, "49 số bị trừ · 15 số trừ · 34 hiệu.", T8("IMG_0751 câu 1")),
  mc("Hiệu của 56 và 13 là:", ["69", "96", "34", "43"], 3, "Hiệu = 56 − 13 = 43.", "HDHC Tuần 8 · IMG_0751 câu 2", { chk: ["56-13", 43] }),
  mc("Một sợi dây dài 80 cm, cắt đi một đoạn dài 20 cm. Sợi dây còn lại dài bao nhiêu xăng-ti-mét?", ["100 cm", "60 cm", "50 cm", "40 cm"], 1, "80 − 20 = 60 cm.", "HDHC Tuần 8 · IMG_0751 câu 3", { chk: ["80-20", 60] }),
  fill("Tổng của 10 và 40 là ___", "50", "10 + 40 = 50.", "HDHC Tuần 8 · IMG_0751 câu 4 (nối)", { chk: ["10+40", 50] }),
  fill("Tổng của 26 và 31 là ___", "57", "26 + 31 = 57.", "HDHC Tuần 8 · IMG_0751 câu 4 (nối)", { chk: ["26+31", 57] }),
  fill("Tổng của 45 và 54 là ___", "99", "45 + 54 = 99.", "HDHC Tuần 8 · IMG_0751 câu 4 (nối)", { chk: ["45+54", 99] }),
  fill("Tổng của 61 và 22 là ___", "83", "61 + 22 = 83.", "HDHC Tuần 8 · IMG_0751 câu 4 (nối)", { chk: ["61+22", 83] }),
  mc("Mai và Mi gấp được 56 cái thuyền, Mai gấp được 3 chục cái thuyền. Hỏi Mi gấp được bao nhiêu cái thuyền?", ["83 cái thuyền", "59 cái thuyền", "53 cái thuyền", "26 cái thuyền"], 3, "3 chục = 30; 56 − 30 = 26 cái.", "HDHC Tuần 8 · IMG_0751 câu 5", { chk: ["56-30", 26] }),
  mc("Có 7 bạn đang chơi ở cầu trượt, sau đó có thêm 4 bạn đến chơi cùng. Có tất cả bao nhiêu bạn chơi ở cầu trượt?", ["11 bạn", "12 bạn", "13 bạn", "14 bạn"], 0, "7 + 4 = 11.", "HDHC Tuần 8 · IMG_0751 câu 6", { chk: ["7+4", 11] }),
  mc("Phép tính nào dưới đây có kết quả LỚN NHẤT?", ["8 + 8", "9 + 6", "9 + 9", "7 + 8"], 2, "16, 15, 18, 15 → 9 + 9 = 18 lớn nhất.", "HDHC Tuần 8 · IMG_0751 câu 7"),
  fill("Hai chồng gạch: bên trái 17 viên (2 + 4 + 5 + 6), bên phải 11 viên (1 + 4 + 6). Cần chuyển ___ viên từ trái sang phải để hai chồng bằng nhau.", "3", "Chênh lệch 17 − 11 = 6; chuyển một nửa chênh lệch: 6 : 2 = 3 viên.", "HDHC Tuần 8 · IMG_0752 câu 8", { chk: ["(17-11)/2", 3], g: "thongminh" }),
  fill("Mẹ Lan có 15 quả trứng gà, mẹ biếu bà 10 quả. Mẹ Lan còn lại ___ quả trứng gà.", "5", "15 − 10 = 5 quả.", "HDHC Tuần 8 · IMG_0752 câu 9", { chk: ["15-10", 5] }),
  fill("Việt điền 4 số trong các số 5, 6, 7, 8, 9 để được 5 + 8 = 7 + 6. Việt KHÔNG sử dụng số ___", "9", "Dùng 5, 8, 7, 6 (5 + 8 = 13 = 7 + 6). Số còn lại là 9.", "HDHC Tuần 8 · IMG_0752 câu 10", { chk: ["5+8", 13], g: "thongminh" })
];
const N8R = "Đề mới · cộng trừ Tuần 8";
const P8B = [
  mc("Trong phép tính 63 − 21 = 42, số 63 được gọi là:", ["Số bị trừ", "Số trừ", "Hiệu", "Tổng"], 0, "63 số bị trừ · 21 số trừ · 42 hiệu.", N8R),
  fill("Hiệu của 78 và 25 là ___", "53", "78 − 25 = 53.", N8R, { chk: ["78-25", 53] }),
  fill("Tổng của 34 và 25 là ___", "59", "34 + 25 = 59.", N8R, { chk: ["34+25", 59] }),
  fill("Tìm số còn thiếu: 56 = 30 + ___", "26", "56 − 30 = 26.", N8R, { chk: ["56-30", 26], g: "thongminh" }),
  fill("Mai và Mi gấp được 72 cái thuyền, Mai gấp được 4 chục. Mi gấp được ___ cái.", "32", "4 chục = 40; 72 − 40 = 32.", N8R, { chk: ["72-40", 32] }),
  fill("Sợi dây dài 90 cm, cắt đi 30 cm. Còn lại ___ cm.", "60", "90 − 30 = 60.", N8R, { chk: ["90-30", 60] }),
  fill("Có 8 bạn chơi, thêm 5 bạn nữa. Có tất cả ___ bạn.", "13", "8 + 5 = 13.", N8R, { chk: ["8+5", 13] }),
  mc("Phép tính nào có kết quả NHỎ nhất?", ["6 + 7", "9 + 3", "5 + 8", "4 + 7"], 3, "13, 12, 13, 11 → 4 + 7 = 11 nhỏ nhất.", N8R),
  fill("Việt điền 4 số trong các số 3, 4, 5, 6, 7 để được phép so sánh đúng: 3 + 7 = 4 + 6. Việt KHÔNG dùng số ___", "5", "3 + 7 = 10 = 4 + 6. Số không dùng: 5.", N8R, { chk: ["3+7", 10], g: "thongminh" }),
  fill("Việt điền 4 số trong các số 2, 3, 4, 5, 6 để được 2 + 6 = 3 + 5. Việt KHÔNG dùng số ___", "4", "2 + 6 = 8 = 3 + 5. Không dùng 4.", N8R, { chk: ["2+6", 8], g: "thongminh" }),
  fill("Hai chồng gạch: bên trái 14 viên, bên phải 8 viên. Chuyển ___ viên từ trái sang phải để bằng nhau.", "3", "(14 − 8) : 2 = 3.", N8R, { chk: ["(14-8)/2", 3], g: "thongminh" }),
  fill("Làm tròn 47 đến chục gần nhất.", "50", "Hàng đơn vị là 7 ≥ 5 → lên: 50.", N8R, { rnd: 47 }),
  fill("Viết số 76 bằng chữ (tiếng Anh).", "seventy-six", "76 = seventy-six.", N8R, { num: 76, sp: true, g: "canthan" }),
  fill("Từ tiếng Anh của “làm tròn” (một từ, bắt đầu bằng R).", ["round", "rounding"], "round / rounding.", "Từ vựng Tuần 8", { sp: true, g: "canthan" }),
  fill("Từ tiếng Anh của “nhóm lại, tách số” (bắt đầu bằng R).", "regroup", "regroup.", "Từ vựng Tuần 8", { sp: true, g: "canthan" }),
  fill("Từ tiếng Anh của “dấu gạch nối” (bắt đầu bằng H).", "hyphen", "hyphen — như trong seventy-six.", "Từ vựng Tuần 8", { sp: true, g: "canthan" }),
  fill("Từ tiếng Anh của “gần nhất” (bắt đầu bằng N).", "nearest", "nearest — round to the nearest 10.", "Từ vựng Tuần 8", { sp: true, g: "canthan" })
];
const CH8W = chang({ id: "c4", name: "Cầu Thang Số Vàng", short: "Chặng 4 · Tuần 8", date: "Tuần 8 · Cộng trừ + Cambridge Progress check Unit 6-7 + 8.1 số bằng chữ, làm tròn, regroup", color: "#6ec6ff", icon: "crown",
  blurb: "Cộng trừ (số bị trừ, số trừ, hiệu, tổng), bài chuyển gạch, so sánh; kèm phiếu Cambridge “Do it again” (tiền + lịch bằng tiếng Anh), và sách 8.1: số bằng chữ, làm tròn đến chục, tách số (regroup). Nhớ GHI ĐƠN VỊ ở các câu tiếng Anh!",
  secs: [["HDHC Tuần 8 y hệt", P8A, false], ["Mới: cộng trừ & so sánh", P8B.slice(0, 11), true], ["Mới: làm tròn & từ vựng", P8B.slice(11), true],
    ["Phiếu Cambridge Week 8 · Tiền & Lịch (làm lại)", W8, false], ["Sách 8.1: số → chữ", NUMW, false], ["Sách 8.1: chữ → số", WNUM, false], ["Sách 8.1: làm tròn", RND, false], ["Sách 8.1: tách số (regroup)", REG, false],
    ["Mới (Cambridge): số & làm tròn", N1, true], ["Mới (Cambridge): tách số", N2, true], ["Mới (Cambridge): tiền", N3, true], ["Mới (Cambridge): lịch & thời gian", N4, true]] });

// ---------------------------------------------------------------------
// CHẶNG 5 — TỔNG HỢP TUẦN 5 → 8 (LEVEL CAO). Toàn đề mới, nhiều bước, trộn phép chia + tiền + thời gian + cộng trừ.
// ---------------------------------------------------------------------
const MX = "Tổng hợp T5-8 · đề mới";
const X1 = [
  fill("Mẹ có 3 túi, mỗi túi 6 quả cam. Mẹ chia đều số cam cho 2 bạn. Mỗi bạn được ___ quả cam.", "9", "3 × 6 = 18 quả; 18 : 2 = 9 quả.", MX, { chk: ["3*6/2", 9], g: "thongminh" }),
  fill("20 + 15 : 5 − 3 = ___", "20", "Chia trước: 15 : 5 = 3; rồi 20 + 3 = 23; 23 − 3 = 20.", MX, { chk: ["20+15/5-3", 20], g: "thongminh" }),
  fill("Có 24 cái kẹo chia đều cho 4 bạn. Mỗi bạn cho em 2 cái. Mỗi bạn còn ___ cái.", "4", "24 : 4 = 6; 6 − 2 = 4.", MX, { chk: ["24/4-2", 4], g: "thongminh" }),
  fill("Hộp 1 có 12 bút chia đều 3 nhóm; hộp 2 có 15 bút chia đều 3 nhóm. Nhóm nhỏ ở hộp 1 gộp với 1 nhóm nhỏ ở hộp 2 được ___ chiếc bút.", "9", "12 : 3 = 4; 15 : 3 = 5; 4 + 5 = 9.", MX, { chk: ["12/3+15/3", 9], g: "thongminh" }),
  fill("Có 9 con gà và thỏ, tổng cộng 26 cái chân. Có ___ con thỏ.", "4", "Thử 4 thỏ + 5 gà: 16 + 10 = 26 chân ✓.", MX, { chk: ["4*4+5*2", 26], g: "thongminh" }),
  fill("Có 12 con gà và thỏ, tổng cộng 34 cái chân. Có ___ con thỏ.", "5", "Thử 5 thỏ + 7 gà: 20 + 14 = 34 ✓.", MX, { chk: ["5*4+7*2", 34], g: "thongminh" }),
  fill("Số bị chia là 36, thương là 9. Số chia là ___", "4", "36 : 9 = 4.", MX, { chk: ["36/9", 4], g: "thongminh" }),
  fill("Lan có 16 que tính. An có số que bằng nửa số que của Lan và thêm 5 que. Hai bạn có tất cả ___ que.", "29", "An: 16 : 2 + 5 = 13; cả hai 16 + 13 = 29.", MX, { chk: ["16+16/2+5", 29], g: "thongminh" }),
  fill("45 bút chia mỗi nhóm 5 chiếc được 9 nhóm; chia mỗi nhóm 3 chiếc được ? nhóm. Hai cách chia hơn kém nhau ___ nhóm.", "6", "45 : 3 = 15; 15 − 9 = 6 nhóm.", MX, { chk: ["45/3-45/5", 6], g: "thongminh" })
];
const X2 = [
  fill("Vở 12 nghìn đồng, bút 8 nghìn đồng. Mua 2 quyển vở và 3 chiếc bút hết ___ nghìn đồng.", "48", "24 + 24 = 48 nghìn.", MX, { chk: ["2*12+3*8", 48], g: "thongminh" }),
  fill("Mẹ cho 60 nghìn đồng, mua 6 chiếc bút (8 nghìn/chiếc) và vài quyển vở 12 nghìn, hết đúng 60 nghìn. Mua ___ quyển vở.", "1", "6 × 8 = 48; 60 − 48 = 12 → 1 quyển vở.", MX, { chk: ["(60-6*8)/12", 1], g: "thongminh" }),
  fill("Mua 3 cái kẹo, mỗi cái 200 đồng, đưa 1 tờ 1000 đồng. Thối lại ___ đồng.", "400", "3 × 200 = 600; 1000 − 600 = 400.", MX, { chk: ["1000-3*200", 400], g: "thongminh" }),
  fill("3 bạn chia đều 900 đồng. Mỗi bạn được ___ đồng.", "300", "900 : 3 = 300.", MX, { chk: ["900/3", 300], g: "thongminh" }),
  fill("Ví An có 2 tờ 500 đồng, 1 tờ 200 đồng và 3 tờ 100 đồng. An có tất cả ___ đồng.", "1500", "1000 + 200 + 300 = 1500.", MX, { chk: ["2*500+200+3*100", 1500] }),
  fill("Một que kem 2 nghìn đồng, nhưng 4 que chỉ 6 nghìn đồng. Với 14 nghìn mua được nhiều nhất ___ que kem.", "9", "14 = 6 + 6 + 2: 4 + 4 + 1 = 9 que.", MX, { chk: ["4+4+1", 9], g: "thongminh" }),
  mc("Chỉ có các tờ 500 đồng và 200 đồng. Số tiền nào KHÔNG thể trả đúng được?", ["700 đồng", "1200 đồng", "450 đồng", "900 đồng"], 2, "Cả 500 và 200 đều chia hết cho 100 → tổng phải tròn trăm. 450 thì không.", MX, { g: "thongminh" }),
  fill("Ví có 1 tờ 500, 2 tờ 200 và 1 tờ 100. Trả đúng 500 đồng có ___ cách.", "2", "1 tờ 500; hoặc 200 + 200 + 100.", MX, { g: "thongminh" }),
  fill("Mai có 100 nghìn đồng, mua 2 gói bánh (12 nghìn/gói) và 1 cái kẹo (7 nghìn). Mai còn ___ nghìn đồng.", "69", "24 + 7 = 31; 100 − 31 = 69.", MX, { chk: ["100-2*12-7", 69], g: "thongminh" })
];
const X3 = [
  mc("Hôm nay là thứ Hai ngày 12. 10 ngày nữa là thứ mấy, ngày mấy?", ["Thứ Năm ngày 22", "Thứ Tư ngày 22", "Thứ Năm ngày 21", "Thứ Sáu ngày 22"], 0, "12 + 10 = 22; 10 ngày = 1 tuần + 3 ngày → thứ Hai + 3 = thứ Năm.", MX, { g: "thongminh" }),
  fill("Hôm nay là ngày 28 tháng 4. Sinh nhật Mai là 5 ngày nữa, vào ngày ___ tháng 5. (tháng 4 có 30 ngày)", "3", "28 → 30 (2 ngày), rồi 1/5, 2/5, 3/5 → ngày 3 tháng 5.", MX, { vplus: [[2026, 4, 28], 5, [3, 5]], g: "thongminh" }),
  fill("Xe rời bến lúc 8 giờ sáng và đến nơi lúc 3 giờ chiều. Xe chạy ___ giờ.", "7", "3 giờ chiều = 15 giờ; 15 − 8 = 7 giờ.", MX, { chk: ["15-8", 7], g: "thongminh" }),
  fill("An học bắt đầu lúc 2 giờ chiều và học 3 giờ. An học xong lúc ___ giờ chiều.", "5", "2 + 3 = 5 giờ chiều.", MX, { chk: ["2+3", 5] }),
  fill("Mai bắt đầu học múa vào tháng 5 và 14 tháng nữa thì xong. Mai xong vào tháng ___", "7", "5 + 14 = 19 → 19 − 12 = tháng 7 (năm sau).", MX, { chk: ["(5+14-1)%12+1", 7], g: "thongminh" }),
  fill("Tháng 11 năm 2026 bắt đầu từ Chủ nhật ngày 1. Ngày 20 tháng 11 là thứ mấy?", ["Thứ Sáu", "thứ 6"], "1, 8, 15, 22 là Chủ nhật; 20 = 22 − 2 → thứ Sáu.", MX, { ctxPre: CAL26_11, vdow: [2026, 11, 20, "Thứ Sáu"], g: "thongminh" }),
  fill("Tàu rời ga lúc 8 giờ tối thứ Sáu ngày 31 tháng 7 và đến nơi lúc 7 giờ sáng hôm sau. Tàu chạy ___ giờ.", "11", "8 giờ tối đến 12 giờ đêm = 4 giờ; thêm 7 giờ sáng = 11 giờ.", MX, { chk: ["4+7", 11], g: "thongminh" }),
  mc("Cô sơn lại cả ngôi nhà. Điền đơn vị thời gian hợp lý: cô làm trong 5 ___ .", ["phút", "giờ", "ngày"], 2, "Sơn cả ngôi nhà → ngày.", MX, { g: "tinhtao" })
];
const X4 = [
  fill("Làm tròn 47 đến chục gần nhất.", "50", "7 ≥ 5 → lên 50.", MX, { rnd: 47 }),
  fill("Một số làm tròn thành 70; cộng thêm 1 thì làm tròn thành 80. Số đó là ___", "74", "74 → 70; 75 → 80.", MX, { g: "thongminh" }),
  fill("Viết số 76 bằng chữ (tiếng Anh).", "seventy-six", "76 = seventy-six.", MX, { num: 76, sp: true, g: "canthan" }),
  fill("Hiệu của 82 và 37 là ___", "45", "82 − 37 = 45.", MX, { chk: ["82-37", 45] }),
  fill("Mai và Mi gấp 83 cái thuyền, Mai gấp 5 chục. Mi gấp ___ cái.", "33", "83 − 50 = 33.", MX, { chk: ["83-50", 33] }),
  fill("Việt điền 4 số trong 4, 5, 6, 7, 8 để được 4 + 8 = 5 + 7. Việt KHÔNG dùng số ___", "6", "4 + 8 = 12 = 5 + 7. Không dùng 6.", MX, { chk: ["4+8", 12], g: "thongminh" }),
  fill("Một sợi dây dài 80 cm cắt thành 4 đoạn bằng nhau. Mỗi đoạn dài ___ cm.", "20", "80 : 4 = 20 (cm).", MX, { chk: ["80/4", 20], g: "thongminh" }),
  fill("Hai chồng gạch 20 viên và 12 viên. Chuyển ___ viên để hai chồng bằng nhau.", "4", "(20 − 12) : 2 = 4.", MX, { chk: ["(20-12)/2", 4], g: "thongminh" }),
  fill("Mai có 45 viên bi chia đều vào 5 túi, rồi cho em 2 túi. Mai còn ___ viên bi.", "27", "45 : 5 = 9 viên một túi; còn 3 túi: 27 viên.", MX, { chk: ["45/5*3", 27], g: "thongminh" }),
  fill("Bố làm việc 20 ngày trong 4 tuần như nhau, mỗi ngày được 5 nghìn đồng. Mỗi tuần bố được ___ nghìn đồng.", "25", "20 : 4 = 5 ngày/tuần; 5 × 5 = 25 nghìn.", MX, { chk: ["20/4*5", 25], g: "thongminh" }),
  mc("Cô Mai viết: 20 + 12 : 4 = 8. Cô sai ở đâu?", ["Phải chia trước: 12 : 4 = 3, rồi 20 + 3 = 23", "Phải cộng trước: 32 : 4 = 8 là đúng", "20 + 12 = 31", "Không sai"], 0, "Nhân/chia làm trước cộng/trừ: 20 + (12 : 4) = 23.", MX, { g: "thongminh" }),
  mc("Chọn phép tính đúng: “Mai có 4 túi, mỗi túi 5 quả cam. Mai cho bạn 6 quả. Mai còn bao nhiêu quả?”", ["4 × 5 − 6 = 14", "4 × 5 : 6", "4 + 5 − 6 = 3", "5 × 6 − 4"], 0, "4 × 5 = 20; 20 − 6 = 14.", MX, { chk: ["4*5-6", 14], g: "thongminh" })
];
const CH9W = chang({ id: "c5", name: "Ngai Vàng Hoàng Gia", short: "Chặng 5 · Tổng hợp", date: "Tổng hợp Tuần 5 → Tuần 8 · LEVEL CAO · toàn đề mới", color: "#ff2d6b", icon: "crown",
  blurb: "Chặng cuối, khó nhất: trộn phép chia, thứ tự phép tính, tiền, thời gian – lịch, cộng trừ, làm tròn và số bằng chữ. Nhiều bước hơn, nhưng KHÔNG có kiến thức ngoài chương trình — chỉ là gặp lại tất cả những gì đã học từ tuần 5 đến tuần 8.",
  secs: [["Chia & phép tính nhiều bước", X1, true], ["Tiền & chia", X2, true], ["Thời gian & lịch", X3, true], ["Số, làm tròn, cộng trừ, so sánh", X4, true]] });

const CHANGS = [CH5W, CH6W, CH7W, CH8W, CH9W];
