// DỮ LIỆU GAME "Thư Viện Bút Màu — Tiếng Việt Tuần 6-7" (Bool, lớp 2CI3, Trường Tiểu học Nguyễn Siêu). Khung dùng chung: index.html + van-visuals.js.
// NGUỒN (ghi trên từng câu bằng `ref`): phiếu "Bồi dưỡng năng lực Tiếng Việt" tuần 6, 7 + "Hướng dẫn học cuối tuần" tuần 6, 7 + "Luyện viết đoạn tuần 7".
//   Snapshot: raw/bool/2026-11-08-tieng-viet-tuan6-9-giua-ky1-drive-snapshot.md
// Mỗi chặng 15–20 câu. Mục "Giống phiếu" (real) + "Đề mới" (đáp án vault tự soạn). Thuộc tính kiểm máy: t = nhãn lỗi thật (check-data đếm ≥3 câu/nhãn).
const GAME = {
  key: "bool.van.w67.v1", title: "Thư Viện Bút Màu", sub: "Tiếng Việt tuần 6-7 · Bool · từ ngữ, câu, dàn ý viết đoạn",
  copyName: "THU VIEN BUT MAU (Bool, Tieng Viet tuan 6-7)",
  need: { hoi: 3, sotu: 3, cuthe: 3 }
};
const R6 = "Phiếu BDNL Tiếng Việt tuần 6 · Sân trường nhộn nhịp", H6 = "Phiếu HDHC tuần 6 · Món quà tuyệt vời nhất", R7 = "Phiếu BDNL Tiếng Việt tuần 7 · Niềm vui đến trường", H7 = "Phiếu HDHC tuần 7 · Thiên thần áo xanh", V7 = "Phiếu Luyện viết đoạn tuần 7";
const NEW = "Đề mới · ";
const TEACH_WORDS = { title: "Mẹo phân biệt 3 loại từ (hỏi 1 câu là biết)", text: "• Hỏi “là AI? là CÁI GÌ?” → từ chỉ SỰ VẬT (cặp sách, cây bàng, bạn Mai).\n• Hỏi “đang LÀM GÌ?” → từ chỉ HOẠT ĐỘNG (chạy, nhảy, đọc, quét).\n• Hỏi “NHƯ THẾ NÀO?” → từ chỉ ĐẶC ĐIỂM (xanh tốt, nhanh nhẹn, thơm, rực rỡ).\nMẹo: thử thêm chữ “rất” vào trước. “Rất xanh”, “rất đẹp” nói được → đặc điểm. “Rất chạy” thì không → hoạt động.", svg: VV.pics([["🎒", "cặp sách", "sự vật"], ["🏃", "chạy", "hoạt động"], ["🌳", "xanh tốt", "đặc điểm"]], { cw: 112 }) };

// =====================================================================
// CHẶNG 1 — TUẦN 6 · Sân trường nhộn nhịp (phiếu BDNL tuần 6)
// =====================================================================
const A1 = [
  F("Điền s hay x rồi gõ cả từ: ___a ___ôi (ở rất xa).", "xa xôi", "xa xôi: cả hai đều viết x.", R6 + " · TT1", { hint: "s hay x? Gõ cả hai tiếng" }),
  F("Điền s hay x rồi gõ cả từ: ___en kẽ (xen vào giữa).", "xen kẽ", "xen kẽ viết x.", R6 + " · TT1", { hint: "s hay x? Gõ cả hai tiếng" }),
  F("Điền s hay x rồi gõ cả từ: ___áng ___ủa (sân trường nắng ___).", "sáng sủa", "sáng sủa: cả hai đều viết s.", R6 + " · TT1", { hint: "s hay x? Gõ cả hai tiếng" }),
  F("Điền s hay x rồi gõ cả từ: ___áng tạo (nghĩ ra cái mới).", "sáng tạo", "sáng tạo viết s.", R6 + " · TT1", { hint: "s hay x? Gõ cả hai tiếng" }),
  F("Điền s hay x rồi gõ cả từ: ___ắp ___ếp (cho gọn gàng).", "sắp xếp", "sắp xếp: sắp viết s, xếp viết x.", R6 + " · TT1", { hint: "s hay x? Gõ cả hai tiếng" }),
  F("Điền s hay x rồi gõ cả từ: chia ___ẻ (cho bạn một nửa).", "chia sẻ", "chia sẻ viết s.", R6 + " · TT1", { hint: "s hay x?" }),
  M("“Gầy nhom là cây thước.” Từ chỉ đặc điểm của cây thước là:", "gầy nhom", ["cây thước", "là", "thước kẻ"], "“Gầy nhom” cho biết thước trông như thế nào → từ chỉ đặc điểm.", R6 + " · TT2", { g: "kiennhan", t: "sotu" }),
  M("“Những trang sách giấy thơm.” Từ chỉ đặc điểm của trang sách là:", "thơm", ["trang sách", "giấy", "những"], "“Thơm” nói về đặc điểm của giấy (mùi). Trang sách, giấy là từ chỉ sự vật.", R6 + " · TT2", { g: "kiennhan", t: "sotu" }),
  M("Từ nào dưới đây là từ chỉ ĐẶC ĐIỂM?", "thẳng tắp", ["góc sân", "bầu trời", "khung cửa"], "Thẳng tắp nói cái gì đó trông thế nào. Góc sân, bầu trời, khung cửa là sự vật.", R6 + " · TT3 Góc sân xanh", { g: "kiennhan", t: "sotu" }),
  M("Từ nào dưới đây là từ chỉ SỰ VẬT?", "búp măng", ["trong xanh", "tròn xoe", "đỏ thắm"], "Búp măng là một vật (cây non). Trong xanh, tròn xoe, đỏ thắm nói về đặc điểm.", R6 + " · TT3 Góc sân xanh", { g: "kiennhan", t: "sotu" }),
  F("Đặt tên nhóm: sắc nhọn, thẳng tắp, trong xanh, tròn xoe, đỏ thắm, nhọn hoắt → “Nhóm từ chỉ …” (gõ 2 chữ).", "đặc điểm", "Các từ này đều nói về đặc điểm.", R6 + " · TT3", { g: "kiennhan" }),
  F("Đặt tên nhóm: học sinh, góc sân, búp măng, bầu trời, cơn gió, khung cửa → “Nhóm từ chỉ …” (gõ 2 chữ).", "sự vật", "Các từ này đều là tên người/vật/cây cối.", R6 + " · TT3", { g: "kiennhan" }),
  M("Viết tiếp thành câu nêu đặc điểm: “Lớp học của em …”", "rất sạch sẽ.", ["đang quét lớp.", "ở tầng hai và bạn.", "học bài."], "Câu nêu đặc điểm phải có từ nói lớp học thế nào: rất sạch sẽ.", R6 + " · TT4", { t: "cuthe" }),
  M("Viết tiếp thành câu nêu đặc điểm: “Các bạn lớp em …”", "rất chăm chỉ.", ["đang chơi nhảy dây.", "đi vào lớp.", "và cô giáo."], "“Rất chăm chỉ” nói các bạn như thế nào → đặc điểm.", R6 + " · TT4", { t: "cuthe" }),
  M("Viết tiếp thành câu nêu đặc điểm: “Hàng cây trên sân trường em …”", "xanh tốt.", ["đang chạy.", "trồng và tưới.", "học bài."], "Xanh tốt nói hàng cây thế nào → đặc điểm.", R6 + " · TT4", { t: "cuthe" })
];
const B1 = [
  M(NEW + "Từ nào là từ chỉ HOẠT ĐỘNG?", "nhảy dây", ["sân trường", "rực rỡ", "cái trống"], "Nhảy dây là việc làm (làm gì?). Sân trường, cái trống: sự vật. Rực rỡ: đặc điểm.", NEW + "từ loại", { g: "kiennhan", t: "sotu" }),
  M(NEW + "Dòng nào chỉ gồm các từ chỉ SỰ VẬT?", "cái trống, bạn Mai, cây bàng", ["xanh tốt, nhanh nhẹn, thơm", "chạy, nhảy, đọc", "cái trống, chạy, xanh"], "Ba từ cái trống, bạn Mai, cây bàng đều gọi tên vật/người/cây. Các dòng khác lẫn từ khác loại.", NEW + "từ loại", { g: "kiennhan", t: "sotu" }),
  F(NEW + "Điền s hay x rồi gõ cả từ: ___ân trường (nơi em chơi giờ ra chơi).", "sân trường", "sân trường viết s.", NEW + "chính tả s/x", { hint: "s hay x?" }),
  M(NEW + "Câu nào là câu NÊU ĐẶC ĐIỂM?", "Cây phượng cao vút.", ["Em tưới cây phượng.", "Mai đang đọc sách.", "Bố đưa em đi học."], "Chỉ câu “Cây phượng cao vút” nói cây phượng THẾ NÀO. Các câu còn lại kể việc làm.", NEW + "kiểu câu", { g: "kiennhan", t: "cuthe" })
];
const CH1 = chang({ id: "c1", name: "Sân Trường Nhộn Nhịp", short: "Tuần 6 · A", date: "Tuần 6 · phiếu BDNL (Sân trường nhộn nhịp)", color: "#ff3fa4", icon: "star",
  blurb: "Gõ lại bài phiếu tuần 6: chính tả s/x, từ chỉ đặc điểm của đồ dùng học tập, xếp từ vào 2 nhóm, viết tiếp câu nêu đặc điểm. Rồi 4 câu mới.",
  teach: TEACH_WORDS, secs: [["Giống phiếu tuần 6 (BDNL)", A1, true], ["Đề mới: từ loại, s/x, kiểu câu", B1, false]] });

// =====================================================================
// CHẶNG 2 — TUẦN 6 · Món quà tuyệt vời nhất (phiếu HDHC tuần 6)
// =====================================================================
const STORY6 = "MÓN QUÀ TUYỆT VỜI NHẤT\nHọc trò của thầy sẻ nâu ai cũng đáng yêu, ngoan ngoãn. Đặc biệt là ếch nhút nhát nhưng rất tốt bụng. Ếch trực nhật giúp bạn bị ốm, cho bạn mượn đồ dùng học tập. Mấy hôm nay, các bạn chuẩn bị chào mừng ngày lễ của thầy cô. Ong mật lên tiếng trước:\n- Mình sẽ tặng thầy giáo bầu mật thơm ngon!\nBướm vàng xòe đôi cánh:\n- Mình sẽ múa thật đẹp để chúc mừng thầy.\nCả lớp lao xao, chỉ có ếch rụt rè không dám nói. Cuối cùng, ếch ấp úng:\n- Mình sẽ… hát tặng thầy một bài….\nKhi các bạn chúc mừng thầy sẻ nâu, ếch lên nói lời cảm ơn và xin hát tặng thầy một bài.\nRồi ếch hát say sưa, giọng trầm ấm. Cả lớp đều bất ngờ.\nẾch nhìn các bạn với đôi mắt thân ái và bắt nhịp cho các bạn hát theo. Thầy giáo rất vui và cảm động vì thấy học trò đoàn kết, ngoan ngoãn. Đó là món quà tuyệt vời nhất đối với thầy.\n(Theo Nguyễn Thị Bích Phương)";
const S6 = (q, right, wrongs, why, ref, x) => M(q, right, wrongs, why, ref, Object.assign({ ctx: STORY6, g: "tinhmat" }, x || {}));
const A2 = [
  S6("Các bạn trong lớp của thầy sẻ nâu đang bàn việc gì?", "Chuẩn bị mừng ngày lễ của thầy cô.", ["Tập một tiết mục văn nghệ tập thể.", "Chuẩn bị tặng quà cho nhau."], "Bài viết: “các bạn chuẩn bị chào mừng ngày lễ của thầy cô”.", H6 + " · câu 1"),
  S6("Những từ ngữ nào cho thấy ếch nhút nhát?", "rụt rè, ấp úng", ["xinh đẹp, ngoan ngoãn", "tốt bụng, chăm học"], "Ếch “rụt rè không dám nói”, “ấp úng” → nhút nhát.", H6 + " · câu 2"),
  M("Nối nhân vật với món quà (1): Ong mật tặng thầy …", "bầu mật thơm ngon", ["một bài hát", "một bài múa"], "Ong mật nói: “Mình sẽ tặng thầy giáo bầu mật thơm ngon!”", H6 + " · câu 3 (nối)", { g: "tinhmat", svg: VV.pics([["🐝", "ong mật"], ["🦋", "bướm vàng"], ["🐸", "ếch"]]) }),
  M("Nối nhân vật với món quà (2): Bướm vàng tặng thầy …", "một bài múa", ["một bài hát", "bầu mật thơm ngon"], "Bướm vàng xòe đôi cánh: “Mình sẽ múa thật đẹp”.", H6 + " · câu 3 (nối)", { g: "tinhmat", svg: VV.pics([["🐝", "ong mật"], ["🦋", "bướm vàng"], ["🐸", "ếch"]]) }),
  M("Nối nhân vật với món quà (3): Ếch tặng thầy …", "một bài hát", ["một bài múa", "bầu mật thơm ngon"], "Ếch ấp úng: “Mình sẽ hát tặng thầy một bài”.", H6 + " · câu 3 (nối)", { g: "tinhmat", svg: VV.pics([["🐝", "ong mật"], ["🦋", "bướm vàng"], ["🐸", "ếch"]]) }),
  S6("Vì sao thầy giáo sẻ nâu cảm động?", "Vì học trò đoàn kết, ngoan ngoãn.", ["Vì học trò múa đẹp.", "Vì học trò hát hay."], "Câu cuối: thầy cảm động “vì thấy học trò đoàn kết, ngoan ngoãn”.", H6 + " · câu 4"),
  M("Theo em, thầy giáo sẻ nâu sẽ nói gì sau khi nhận được những món quà ấy?", "Thầy cảm ơn các con, những món quà này thật đáng quý!", ["Các con ồn ào quá, ngồi xuống đi!", "Thầy không cần quà của các con.", "Mai cả lớp nghỉ học nhé!"], "Thầy rất vui và cảm động nên sẽ nói lời cảm ơn, khen món quà.", H6 + " · câu 5", { g: "tinhmat" }),
  LOAI("nhẵn thín", 2, "Nhẵn thín nói cục tẩy/đồ vật thế nào → đặc điểm.", H6 + " · câu 6 (tô màu)"),
  LOAI("cục tẩy", 0, "Cục tẩy là tên đồ vật → sự vật (tô màu xanh).", H6 + " · câu 6 (tô màu)"),
  LOAI("viết bài", 1, "Viết bài là việc làm → hoạt động (KHÔNG tô xanh, KHÔNG tô vàng).", H6 + " · câu 6 (tô màu)"),
  LOAI("xanh dương", 2, "Xanh dương là màu sắc → đặc điểm (tô vàng).", H6 + " · câu 6 (tô màu)"),
  M("Câu nào nêu đặc điểm của cục tẩy?", "Cục tẩy nhỏ xinh trong hộp bút của em.", ["Em cầm cục tẩy lên.", "Em đi mua cục tẩy.", "Mai đưa cục tẩy cho bạn."], "“Nhỏ xinh” nói cục tẩy thế nào. Ba câu kia nói về việc làm.", H6 + " · câu 7", { g: "kiennhan", t: "cuthe" })
];
const B2 = [
  S6(NEW + "Trong bài, bạn nào nhút nhát nhưng rất tốt bụng?", "ếch", ["ong mật", "bướm vàng"], "Đầu bài: “Đặc biệt là ếch nhút nhát nhưng rất tốt bụng”.", NEW + "đọc hiểu"),
  S6(NEW + "Từ nào nói về giọng hát của ếch?", "trầm ấm", ["hồng hào", "nhỏ xinh", "mềm mại"], "“Ếch hát say sưa, giọng trầm ấm”.", NEW + "đọc hiểu", { t: "sotu" }),
  S6(NEW + "“Bướm vàng xòe đôi cánh.” Từ chỉ HOẠT ĐỘNG là:", "xòe", ["bướm", "cánh", "vàng"], "Xòe là việc bướm làm. Bướm, cánh: sự vật; vàng: đặc điểm.", NEW + "từ loại", { t: "sotu", g: "kiennhan" }),
  F(NEW + "Hoàn thành câu: Thầy giáo cảm động vì học trò ____, ngoan ngoãn.", ["đoàn kết", "đoàn kết,"], "Theo bài: “vì thấy học trò đoàn kết, ngoan ngoãn”.", NEW + "chép lại ý", { g: "tinhmat", hint: "2 chữ, bắt đầu bằng chữ đ" })
];
const CH2 = chang({ id: "c2", name: "Món Quà Của Ếch", short: "Tuần 6 · B", date: "Tuần 6 · phiếu HDHC (Món quà tuyệt vời nhất)", color: "#6ec6ff", icon: "gem",
  blurb: "Đọc truyện “Món quà tuyệt vời nhất” rồi trả lời giống phiếu: ai bàn việc gì, ếch nhút nhát thế nào, nối quà, tô màu từ sự vật / đặc điểm, đặt câu.",
  teach: TEACH_WORDS, secs: [["Giống phiếu HDHC tuần 6", A2, true], ["Đề mới: đọc hiểu + từ loại", B2, false]] });

// =====================================================================
// CHẶNG 3 — TUẦN 7 · Niềm vui đến trường (phiếu BDNL tuần 7)
// =====================================================================
const DOITO = "Đợi ô tô qua\nTan học, thấy cu Tí cứ chần chừ mãi không về, một chị lớp 5 hỏi:\n- Sao em chưa về …\n- Bà dặn em khi nào thấy ô tô đi qua mới được sang đường …\n- Nhưng cổng trường mình có bao giờ có ô tô chạy qua đâu …\n- Chính vì thế nên em không về được ạ …";
const A3 = [
  F("Điền an hay ang rồi gõ cả từ: S___ sông bé vẽ cây cầu.", "sang", "Sang sông (đi qua sông): vần ang.", R7 + " · TT1", { hint: "gõ 4 chữ cái, có chữ s ở đầu" }),
  F("Điền an hay ang rồi gõ cả từ: Rồi thì bé vẽ đ___ gà.", "đàn", "Đàn gà (nhiều con gà): vần an, dấu huyền.", R7 + " · TT1", { hint: "có dấu huyền" }),
  F("Điền an hay ang rồi gõ cả từ: Vẽ ông đ___ nở nụ cười.", "đang", "“Đang” chỉ việc đang diễn ra: vần ang.", R7 + " · TT1", { hint: "bổ sung dấu thanh nếu cần" }),
  F("Điền an hay ang rồi gõ cả từ (thêm dấu thanh): Vẽ bà tóc bạc d___ người lưng cong.", "dáng", "Dáng người: vần ang, dấu sắc. Cô đã nhắc Bool sửa chỗ này (vần an/ang).", R7 + " · TT1", { hint: "có dấu sắc" }),
  F("Điền ng hay ngh rồi gõ cả từ: Mẹ cha cấy cày ___oài đồng.", "ngoài", "Ngoài đồng: trước o phải viết ng.", R7 + " · TT1", { hint: "ng hay ngh?" }),
  F("Điền ng hay ngh rồi gõ cả từ: Vẽ bà tóc bạc dáng ___ười lưng cong.", "người", "Người: trước ư/ơ… viết ng. Quy tắc: ngh chỉ đứng trước e, ê, i.", R7 + " · TT1", { hint: "ng hay ngh?" }),
  M("Trường hợp nào viết “ngh” ĐÚNG?", "nghe", ["ngoan", "ngày", "ngủ"], "ngh chỉ đứng trước e, ê, i (nghe, nghề, nghỉ). Ngoan, ngày, ngủ viết ng.", R7 + " · TT1 (luật)", { g: "canthan" }),
  M("Đóng vai CỤC TẨY, câu nào giới thiệu đúng theo mẫu “Tôi là bút chì. Tôi giúp các bạn học sinh làm bài, kẻ đường thẳng…”?", "Tôi là cục tẩy. Tôi giúp các bạn làm sạch chữ viết sai.", ["Tôi là cục tẩy. Tôi rất ngoan.", "Cục tẩy màu trắng và nhỏ xinh.", "Tôi đi học cùng các bạn."], "Mẫu có 2 phần: “Tôi là …” + “Tôi giúp … (công dụng)”.", R7 + " · TT2", { g: "sangtao", svg: VV.pics([["✏️", "bút chì", "mẫu"], ["🧽", "cục tẩy", "đóng vai"]]) }),
  F("Hoàn thành theo mẫu: Tôi là thước kẻ. Tôi giúp các bạn ____ (nêu công dụng, 2-3 chữ).", ["kẻ đường thẳng", "vẽ đường thẳng", "đo độ dài", "đo"], "Công dụng của thước kẻ: kẻ đường thẳng / đo độ dài.", R7 + " · TT2", { g: "sangtao", hint: "thước giúp bạn làm gì?" }),
  M("“Quyển vở của em be bé, xinh xinh.” Hai từ chỉ đặc điểm là:", "be bé, xinh xinh", ["quyển vở, em", "vở, xinh", "của em, be bé"], "Be bé, xinh xinh nói quyển vở thế nào (từ láy).", R7 + " · TT3 Vườn hoa", { g: "kiennhan", ctx: "Quyển vở của em be bé, xinh xinh. Chữ nào cũng đẹp, dòng nào cũng ngay ngắn, thẳng hàng. Khi viết xong, em xếp vở gọn gàng trong ngăn bàn. Quyển vở này là người bạn yêu quý của em.", t: "sotu" }),
  M("Từ nào KHÔNG phải từ chỉ đặc điểm của chữ trong vở?", "xếp", ["đẹp", "ngay ngắn", "thẳng hàng"], "Xếp là việc làm. Đẹp, ngay ngắn, thẳng hàng là đặc điểm của chữ/dòng.", R7 + " · TT3 Vườn hoa", { g: "kiennhan", ctx: "Quyển vở của em be bé, xinh xinh. Chữ nào cũng đẹp, dòng nào cũng ngay ngắn, thẳng hàng. Khi viết xong, em xếp vở gọn gàng trong ngăn bàn. Quyển vở này là người bạn yêu quý của em.", t: "sotu" }),
  D("Điền dấu câu: “Sao em chưa về …”", 1, "Đây là câu HỎI (Sao …?) → dấu chấm hỏi.", R7 + " · TT4 Nụ cười tuổi thơ", { ctx: DOITO, t: "hoi" }),
  D("Điền dấu câu: “Bà dặn em khi nào thấy ô tô đi qua mới được sang đường …”", 0, "Câu KỂ lời bà dặn → dấu chấm.", R7 + " · TT4 Nụ cười tuổi thơ", { ctx: DOITO, t: "hoi" }),
  D("Điền dấu câu: “Nhưng cổng trường mình có bao giờ có ô tô chạy qua đâu …”", 1, "Câu có “có bao giờ … đâu” là câu HỎI (ý: chưa bao giờ có) → dấu chấm hỏi. Cô đã sửa lỗi này của Bool (Bool điền dấu chấm).", R7 + " · TT4 Nụ cười tuổi thơ", { ctx: DOITO, t: "hoi" }),
  D("Điền dấu câu: “Chính vì thế nên em không về được ạ …”", 0, "Câu kể lý do → dấu chấm (chữ “ạ” chỉ là lời lễ phép).", R7 + " · TT4 Nụ cười tuổi thơ", { ctx: DOITO, t: "hoi" })
];
const B3 = [
  D(NEW + "Mẹ hỏi: “Con đã làm bài xong chưa …”", 1, "“…chưa” hỏi một việc có làm hay chưa → dấu chấm hỏi.", NEW + "dấu câu", { t: "hoi" }),
  D(NEW + "Chim sâu hót líu lo trên cành cây …", 0, "Câu KỂ, không hỏi gì → dấu chấm.", NEW + "dấu câu", { t: "hoi" }),
  D(NEW + "Trong sân trường, ai đang chơi nhảy dây …", 1, "“Ai … đang…” là câu HỎI → dấu chấm hỏi.", NEW + "dấu câu", { t: "hoi" })
];
const CH3 = chang({ id: "c3", name: "Vườn Hoa Của Bé", short: "Tuần 7 · A", date: "Tuần 7 · phiếu BDNL (Niềm vui đến trường)", color: "#ffd166", icon: "star",
  blurb: "Gõ lại bài phiếu tuần 7: điền an/ang và ng/ngh trong bài thơ, đóng vai đồ dùng học tập, từ chỉ đặc điểm của quyển vở, điền dấu chấm / chấm hỏi trong truyện “Đợi ô tô qua”.",
  secs: [["Giống phiếu tuần 7 (BDNL)", A3, true], ["Đề mới: dấu chấm hỏi", B3, false]] });

// =====================================================================
// CHẶNG 4 — TUẦN 7 · Thiên thần áo xanh (phiếu HDHC tuần 7)
// =====================================================================
const STORY7 = "THIÊN THẦN ÁO XANH\nBây giờ chúng em không phải băng rừng, lội suối để đến trường nữa vì chúng em đã có một ngôi trường mới. Trường mới ở ngay cạnh bản có ba lớp học và phòng học nào cũng có đủ bàn ghế và bảng đen. Trường còn có một sân chơi, không rộng lắm nhưng bằng phẳng. Trên sân, những cây bàng non đã bén đất vươn lên.\nNgôi trường này là kỉ niệm của các anh chị thanh niên tình nguyện tặng bản em. Các anh chị lên bản từ tháng trước. Có các anh chị, dân bản khỏe hơn, con ngựa chạy nhanh hơn, đàn lợn béo mập hơn, cây lúa trên nương đơm hạt nặng hơn, đêm nào bản cũng vang tiếng đàn, tiếng hát, vui như ngày hội. Già làng gọi các anh chị là “Thiên thần áo xanh”.\n(Sưu tầm)";
const S7 = (q, right, wrongs, why, ref, x) => M(q, right, wrongs, why, ref, Object.assign({ ctx: STORY7, g: "tinhmat" }, x || {}));
const FS7 = (q, a, why, ref) => F(q, a, why, ref, { ctx: STORY7, g: "tinhmat" });
const A4 = [
  FS7("Trường mới ở ngay cạnh bản có ____ và phòng học nào cũng có đủ bàn ghế và bảng đen. (gõ 3 chữ)", ["ba lớp học"], "Đúng theo bài: “có ba lớp học”.", H7 + " · câu 1"),
  FS7("Phòng học nào cũng có đủ bàn ghế và ____. (gõ 2 chữ)", ["bảng đen"], "“Bàn ghế và bảng đen”.", H7 + " · câu 1"),
  FS7("Trường còn có một sân chơi, không rộng lắm nhưng ____. (gõ 2 chữ)", ["bằng phẳng"], "“Không rộng lắm nhưng bằng phẳng”.", H7 + " · câu 1"),
  FS7("Trên sân, những cây bàng non đã ____ vươn lên. (gõ 2 chữ)", ["bén đất"], "“Những cây bàng non đã bén đất vươn lên”.", H7 + " · câu 1"),
  S7("Ai đã xây dựng ngôi trường mới cho các bạn nhỏ?", "Các anh chị thanh niên tình nguyện", ["Già làng và bà con trong thôn bản", "Các anh chị thanh niên tình nguyện và dân bản"], "“Ngôi trường này là kỉ niệm của các anh chị thanh niên tình nguyện tặng bản em”.", H7 + " · câu 2"),
  S7("Vì sao già làng gọi các anh chị thanh niên tình nguyện là “Thiên thần áo xanh”?", "Vì các anh chị đã mang lại cuộc sống tốt đẹp cho dân bản.", ["Vì các anh chị băng rừng, lội suối đến trường.", "Vì các anh chị mang tiếng hát đến bản."], "Dân bản khỏe hơn, ngựa chạy nhanh hơn, đêm nào cũng vui như ngày hội → cuộc sống tốt đẹp.", H7 + " · câu 3"),
  M("Em có suy nghĩ gì về các anh chị thanh niên tình nguyện?", "Các anh chị thanh niên tình nguyện rất tốt bụng.", ["Các anh chị thanh niên thích đi chơi xa.", "Các anh chị lên bản để nghỉ ngơi."], "Họ xây trường, giúp dân bản → tốt bụng. (Cô chấm đúng khi Bool viết ý này.)", H7 + " · câu 4", { g: "tinhmat" }),
  F("Điền vào bảng: Bút chì — dùng để ____ (2 chữ).", ["vẽ tranh", "vẽ"], "Bút chì dùng để vẽ tranh.", H7 + " · câu 5", { g: "kiennhan", svg: VV.pics([["✏️", "bút chì"], ["🧽", "cục tẩy"], ["🖍️", "bút màu"], ["🖊️", "bút dạ"], ["🗃️", "hộp bút"]], { cw: 72, size: 36 }) }),
  F("Điền vào bảng: Cục tẩy — giúp em ____ khi viết sai. (3 chữ)", ["làm sạch", "tẩy sạch", "xóa chữ", "xóa"], "Cục tẩy giúp em làm sạch chữ khi viết sai.", H7 + " · câu 5", { g: "kiennhan" }),
  F("Điền vào bảng: Bút màu — dùng để ____ (2 chữ).", ["tô màu"], "Bút màu dùng để tô màu.", H7 + " · câu 5", { g: "kiennhan" }),
  F("Điền vào bảng: Bút dạ — giúp em ____ (2 chữ, nghĩ tới chỗ cô giáo hay viết).", ["viết bảng"], "Bút dạ giúp em viết bảng.", H7 + " · câu 5", { g: "kiennhan" }),
  F("Điền vào bảng: Hộp bút — dùng để ____ bút. (1 chữ)", ["đựng", "để", "cất"], "Hộp bút dùng để đựng bút.", H7 + " · câu 5", { g: "kiennhan" }),
  D("Điền dấu câu: “Một cậu bé đứng lắc người, vặn vẹo mãi …”", 0, "Câu kể → dấu chấm.", H7 + " · câu 6", { t: "hoi", ctx: "Một cậu bé đứng lắc người, vặn vẹo mãi. Thấy vậy, bạn cậu hỏi:\n- Cậu làm gì vậy? Cậu mỏi người à?\n- Tớ vừa uống thuốc xong. Trên vỏ hộp thuốc có để: “Lắc đều trước khi uống”. Mà uống xong tớ mới đọc được dòng chữ ấy." }),
  D("Điền dấu câu: “- Cậu làm gì vậy …”", 1, "Bạn HỎI cậu bé → dấu chấm hỏi.", H7 + " · câu 6", { t: "hoi", ctx: "Một cậu bé đứng lắc người, vặn vẹo mãi. Thấy vậy, bạn cậu hỏi:\n- Cậu làm gì vậy? Cậu mỏi người à?\n- Tớ vừa uống thuốc xong. Trên vỏ hộp thuốc có để: “Lắc đều trước khi uống”. Mà uống xong tớ mới đọc được dòng chữ ấy." }),
  D("Điền dấu câu: “Cậu mỏi người à …”", 1, "“…à?” là câu hỏi → dấu chấm hỏi.", H7 + " · câu 6", { t: "hoi" }),
  D("Điền dấu câu: “Tớ vừa uống thuốc xong …”", 0, "Câu trả lời, kể một việc → dấu chấm.", H7 + " · câu 6", { t: "hoi" })
];
const B4 = [
  S7(NEW + "Vì sao bây giờ các em nhỏ không phải băng rừng, lội suối để đến trường nữa?", "Vì đã có ngôi trường mới ngay cạnh bản.", ["Vì các em chuyển ra thành phố.", "Vì các em nghỉ học."], "Câu đầu bài: “vì chúng em đã có một ngôi trường mới”.", NEW + "đọc hiểu"),
  S7(NEW + "“Sân chơi không rộng lắm nhưng bằng phẳng.” Từ chỉ đặc điểm của sân chơi là:", "bằng phẳng", ["sân chơi", "trường mới", "ba lớp học"], "“Bằng phẳng” (và “không rộng lắm”) nói sân chơi thế nào.", NEW + "từ loại", { t: "sotu", g: "kiennhan" }),
  S7(NEW + "“Những cây bàng non đã bén đất vươn lên.” Từ chỉ HOẠT ĐỘNG là:", "vươn lên", ["bàng non", "những cây", "sân trường"], "Vươn lên là việc cây làm. Cây bàng: sự vật; non: đặc điểm.", NEW + "từ loại", { t: "sotu", g: "kiennhan" })
];
const CH4 = chang({ id: "c4", name: "Thiên Thần Áo Xanh", short: "Tuần 7 · B", date: "Tuần 7 · phiếu HDHC (Thiên thần áo xanh) ⭐", color: "#6ec6ff", icon: "gem",
  blurb: "Đọc bài “Thiên thần áo xanh”: điền chỗ trống, chọn ý đúng, bảng đồ dùng học tập – công dụng, điền dấu câu truyện “Lắc đều trước khi uống”.",
  secs: [["Giống phiếu HDHC tuần 7", A4, true], ["Đề mới: đọc hiểu + từ loại", B4, false]] });

// =====================================================================
// CHẶNG 5 — TUẦN 7 · Xưởng viết: giới thiệu một đồ vật (Luyện viết đoạn tuần 7)
// =====================================================================
const MIND5 = VV.mind("Giới thiệu một đồ vật", [["1 · Tên", "Nó là cái gì?"], ["2 · Đặc điểm", "Trông thế nào?\nmàu, hình, to – nhỏ"], ["3 · Dùng khi nào", "Em dùng lúc nào?\nTừ đâu mà có?"], ["4 · Công dụng", "Nó giúp em\nlàm gì?"], ["5 · Tình cảm", "Em thấy thế nào?\nGiữ gìn ra sao?"]], { emoji: "🖍️" });
const A5 = [
  M("Muốn viết đoạn văn giới thiệu một đồ vật, việc ĐẦU TIÊN con làm là gì?", "Nhìn kỹ đồ vật và gọi đúng tên nó.", ["Viết ngay câu nói tình cảm.", "Viết dấu chấm cuối bài.", "Kể chuyện không liên quan."], "Phải biết mình tả cái gì (tên) rồi mới hỏi tiếp các câu khác.", V7 + " · bước 1", { svg: MIND5 }),
  M("Dàn ý đúng của đoạn giới thiệu đồ vật (theo phiếu tuần 7) là:", "Tên → Đặc điểm → Dùng khi nào → Công dụng → Tình cảm", ["Tình cảm → Tên → Công dụng → Đặc điểm", "Công dụng → Tên → Tình cảm → Đặc điểm", "Đặc điểm → Tình cảm → Tên → Dùng khi nào"], "Đi từ “nó là gì” đến “trông thế nào”, “dùng lúc nào”, “giúp gì”, cuối cùng nói tình cảm của em.", V7 + " · dàn ý", { svg: MIND5 }),
  M("Câu “Hộp bút của em màu hồng, có hai ngăn, hình chữ nhật.” trả lời câu hỏi nào?", "Nó trông thế nào?", ["Em dùng nó khi nào?", "Nó giúp em làm gì?", "Em thấy thế nào về nó?"], "Màu hồng, hai ngăn, hình chữ nhật = ĐẶC ĐIỂM (nhìn bằng mắt).", V7 + " · hỏi–đáp"),
  M("Câu “Em dùng nó khi tô màu, vẽ, học vẽ.” thuộc phần nào của dàn ý?", "Dùng khi nào", ["Tên", "Công dụng", "Tình cảm"], "Có chữ “khi” → nói thời điểm dùng.", V7 + " · hỏi–đáp"),
  M("Câu “Công dụng là tô màu, vẽ, tạo nên bức tranh rực rỡ màu sắc.” thuộc phần nào?", "Công dụng", ["Đặc điểm", "Dùng khi nào", "Tên"], "“Công dụng” = đồ vật GIÚP em làm gì.", V7 + " · hỏi–đáp"),
  M("Câu “Em rất yêu quý hộp bút vì nó giúp em rất nhiều việc.” thuộc phần nào?", "Tình cảm", ["Công dụng", "Đặc điểm", "Tên"], "Có từ “yêu quý”, nói cảm xúc của em → phần tình cảm.", V7 + " · hỏi–đáp"),
  M("Để phần ĐẶC ĐIỂM giàu ý hơn, con nên tự hỏi thêm câu nào?", "Nó màu gì? Hình gì? To hay nhỏ? Có mấy cái, xếp ra sao?", ["Nó giá bao nhiêu tiền?", "Bạn nào cũng có nó không?", "Hôm qua trời có mưa không?"], "Hỏi về màu, hình, kích thước, số lượng giúp liệt kê nhiều đặc điểm (cô nhắc: liệt kê màu sắc, cách xếp trong hộp).", NEW + "kỹ thuật hỏi", { t: "cuthe", svg: VV.pics([["👀", "nhìn", "màu, hình"], ["✋", "sờ", "mềm, nhẵn"], ["👃", "ngửi", "thơm"]]) }),
  M("Câu nào nêu đặc điểm CỤ THỂ hơn?", "Hộp bút của em màu hồng, có hình ngôi sao và hai ngăn.", ["Hộp bút của em đẹp.", "Hộp bút của em hay.", "Hộp bút của em rất tốt."], "Màu hồng, hình ngôi sao, hai ngăn là chi tiết nhìn thấy được. “Đẹp/hay/tốt” còn chung chung.", NEW + "cụ thể hóa", { t: "cuthe", g: "kiennhan" }),
  M("Khi tả bút chì màu, câu nào cụ thể hơn?", "Bút chì màu của em có 12 màu, xếp từ nhạt đến đậm.", ["Bút chì màu của em rất đẹp.", "Bút chì màu của em giúp em.", "Em có bút chì màu."], "Có số lượng (12 màu) và cách xếp. Cô nhắc rõ: nên nói nó được xếp như thế nào trong hộp.", NEW + "cụ thể hóa", { t: "cuthe", g: "kiennhan" }),
  M("Sắp xếp 4 câu thành đoạn văn đúng thứ tự: (A) Em rất yêu quý nó. (B) Đây là chiếc thước kẻ của em. (C) Thước màu xanh, dài và thẳng. (D) Thước giúp em kẻ đường thẳng.", "B – C – D – A", ["A – B – C – D", "B – D – C – A", "C – B – A – D"], "Tên (B) → đặc điểm (C) → công dụng (D) → tình cảm (A).", NEW + "sắp xếp ý", { g: "kiennhan" }),
  M("Câu nào thuộc phần CÔNG DỤNG?", "Nó giúp em làm sạch chữ viết sai.", ["Nó màu trắng và nhỏ xinh.", "Em rất thích nó.", "Mẹ mua nó cho em."], "Công dụng = giúp em làm gì.", NEW + "phân biệt phần", { g: "kiennhan" }),
  M("Từ nào là từ chỉ ĐẶC ĐIỂM có thể dùng khi tả bút màu sáp?", "rực rỡ", ["tô màu", "quyển vở", "vẽ tranh"], "Rực rỡ nói màu sắc. Tô màu, vẽ tranh: hoạt động; quyển vở: sự vật.", NEW + "từ loại", { t: "sotu", g: "kiennhan" }),
  M("Muốn viết phần TÌNH CẢM, con tự hỏi câu nào?", "Em thấy đồ vật này thế nào? Em sẽ giữ gìn nó ra sao?", ["Đồ vật này làm bằng gì?", "Đồ vật này nặng mấy ki-lô-gam?", "Nó có bao nhiêu cái?"], "Phần tình cảm: nói cảm xúc và việc em sẽ làm để giữ gìn.", NEW + "kỹ thuật hỏi", { g: "kiennhan" }),
  W("VIẾT: Giới thiệu một đồ dùng học tập em yêu thích (bút, thước, cục tẩy, hộp bút, cặp sách…). Trả lời từng câu hỏi, mỗi câu 1 câu văn.", {
    ref: V7 + " · viết đoạn",
    svg: MIND5,
    think: "Làm 3 việc: (1) NHÌN – SỜ đồ vật thật. (2) Trả lời 5 câu hỏi vàng, mỗi câu trả lời viết thành 1 câu có chữ hoa đầu câu, dấu chấm cuối câu. (3) Ghép lại, đọc to, thêm chi tiết (màu sắc, số lượng, cách xếp) nếu thấy còn sơ sài.",
    steps: [
      { lab: "Tên đồ vật", ask: "Mình giới thiệu đồ vật gì?", ex: "Đây là chiếc hộp bút của em.", ph: "Đây là …" },
      { lab: "Đặc điểm", ask: "Nó màu gì, hình gì, to hay nhỏ, có mấy ngăn/mấy cái, xếp thế nào?", ex: "Hộp bút màu hồng, có hình ngôi sao, hai ngăn đựng bút gọn gàng.", ph: "Nó màu … , hình … , …" },
      { lab: "Dùng khi nào / từ đâu mà có", ask: "Em dùng nó lúc nào? Ai tặng hoặc mua cho em?", ex: "Em dùng nó mỗi buổi đi học.", ph: "Em dùng nó khi …" },
      { lab: "Công dụng", ask: "Nó giúp em làm gì?", ex: "Hộp bút giúp em đựng bút, thước và cục tẩy.", ph: "Nó giúp em …" },
      { lab: "Tình cảm", ask: "Em thấy nó thế nào? Em sẽ giữ gìn ra sao?", ex: "Em rất yêu quý hộp bút nên luôn cất nó cẩn thận.", ph: "Em rất … nên em sẽ …" }
    ],
    model: "Đây là chiếc thước kẻ của em. Thước màu xanh, dài và thẳng, có những vạch số nhỏ xíu. Em dùng thước mỗi khi làm bài toán và kẻ lề vở. Thước giúp em kẻ đường thẳng và đo độ dài thật chính xác. Em rất yêu quý chiếc thước nên luôn cất nó vào hộp bút cẩn thận.",
    checks: ["Có câu nói rõ TÊN đồ vật", "Có ít nhất 2 đặc điểm cụ thể (màu, hình, to/nhỏ, số lượng…)", "Có nói dùng khi nào hoặc từ đâu mà có", "Có câu nói CÔNG DỤNG (giúp em làm gì)", "Có câu TÌNH CẢM; đầu câu viết hoa, cuối câu có dấu chấm"]
  }),
  W("VIẾT: Đóng vai MỘT ĐỒ DÙNG HỌC TẬP tự giới thiệu mình (theo mẫu “Tôi là bút chì. Tôi giúp các bạn học sinh làm bài, kẻ đường thẳng và còn vẽ tranh nữa.”). Viết 3 câu.", {
    ref: R7 + " · TT2 (mở rộng)",
    svg: VV.pics([["🧽", "cục tẩy"], ["📏", "thước kẻ"], ["🎒", "cặp sách"], ["🗃️", "hộp bút"]]),
    think: "Đóng vai: con là đồ vật đó, nên viết “Tôi là …”. Hỏi mình: (1) Tôi là ai? (2) Tôi trông thế nào? (3) Tôi giúp các bạn làm gì?",
    steps: [
      { lab: "Tôi là ai?", ask: "Chọn một đồ dùng và giới thiệu tên.", ex: "Tôi là cục tẩy.", ph: "Tôi là …" },
      { lab: "Tôi trông thế nào?", ask: "Nói 1–2 đặc điểm.", ex: "Tôi nhỏ xinh và trắng tinh.", ph: "Tôi … và …" },
      { lab: "Tôi giúp gì?", ask: "Nêu công dụng.", ex: "Tôi giúp các bạn làm sạch chữ viết sai.", ph: "Tôi giúp các bạn …" }
    ],
    model: "Tôi là chiếc cặp sách. Tôi to, chắc chắn và có hai quai đeo vai. Tôi giúp các bạn mang sách vở đến trường mỗi ngày.",
    checks: ["Câu đầu bắt đầu bằng “Tôi là …”", "Có từ chỉ đặc điểm (nhỏ xinh, chắc chắn…)", "Có công dụng: “Tôi giúp các bạn …”"]
  })
];
const CH5 = chang({ id: "c5", name: "Xưởng Viết Đồ Vật", short: "Tuần 7 · Viết", date: "Tuần 7 · phiếu Luyện viết đoạn (giới thiệu đồ vật)", color: "#5eead4", icon: "crown",
  blurb: "Học cách NGHĨ trước khi viết: 5 câu hỏi vàng tạo dàn ý, biết câu nào thuộc phần nào, cách hỏi để đặc điểm không sơ sài. Cuối chặng tự viết đoạn văn và tự chấm.",
  teach: { title: "5 câu hỏi vàng để lập dàn ý", text: "Trước khi viết, con hỏi mình 5 câu theo thứ tự:\n1. NÓ LÀ GÌ? (tên)\n2. NÓ TRÔNG THẾ NÀO? (nhìn, sờ: màu, hình, to nhỏ, số lượng)\n3. EM DÙNG KHI NÀO / TỪ ĐÂU MÀ CÓ?\n4. NÓ GIÚP EM LÀM GÌ? (công dụng)\n5. EM THẤY THẾ NÀO? SẼ GIỮ GÌN RA SAO? (tình cảm)\nMỗi câu trả lời = 1–2 câu văn. Viết xong tự đọc lại: còn chung chung (“đẹp”, “hay”) thì hỏi thêm “đẹp như thế nào?”.", svg: MIND5 },
  secs: [["Hiểu dàn ý và cách hỏi", A5.slice(0, 13), false], ["Tự viết đoạn văn", A5.slice(13), false]] });

// =====================================================================
// CHẶNG 6 — TỔNG HỢP TUẦN 6-7 (toàn đề mới)
// =====================================================================
const BAG = "Chiếc cặp sách của Nam màu xanh, có hai ngăn rộng. Mỗi sáng, Nam xếp sách vở gọn gàng vào cặp rồi đeo lên vai đến trường. Cặp sách luôn sạch sẽ vì Nam rất biết giữ gìn.";
const A6 = [
  M(NEW + "“Cặp sách” là loại từ nào?", "từ chỉ sự vật", ["từ chỉ hoạt động", "từ chỉ đặc điểm"], "Cặp sách là tên một đồ vật.", NEW + "từ loại", { g: "kiennhan", t: "sotu" }),
  M(NEW + "Trong bài: “Nam xếp sách vở gọn gàng vào cặp.” Từ chỉ HOẠT ĐỘNG là:", "xếp", ["sách vở", "gọn gàng", "cặp"], "Xếp là việc Nam làm. Gọn gàng: đặc điểm. Sách vở, cặp: sự vật.", NEW + "từ loại", { ctx: BAG, g: "tinhmat", t: "sotu" }),
  M(NEW + "Từ nào trong bài chỉ ĐẶC ĐIỂM của chiếc cặp sách?", "rộng", ["đeo", "sáng", "Nam"], "“Hai ngăn rộng” nói về cặp. Đeo: hoạt động; Nam: tên người.", NEW + "đọc hiểu", { ctx: BAG, g: "tinhmat", t: "sotu" }),
  M(NEW + "Vì sao cặp sách của Nam luôn sạch sẽ?", "Vì Nam rất biết giữ gìn.", ["Vì cặp mới mua.", "Vì mẹ giặt mỗi ngày."], "Câu cuối: “vì Nam rất biết giữ gìn”.", NEW + "đọc hiểu", { ctx: BAG, g: "tinhmat" }),
  M(NEW + "Câu nào trong bài nêu ĐẶC ĐIỂM của chiếc cặp?", "Chiếc cặp sách của Nam màu xanh, có hai ngăn rộng.", ["Mỗi sáng, Nam xếp sách vở vào cặp.", "Nam đeo cặp lên vai đến trường.", "Nam rất biết giữ gìn."], "Màu xanh, hai ngăn rộng là hai đặc điểm của cặp.", NEW + "kiểu câu", { ctx: BAG, g: "tinhmat", t: "cuthe" }),
  F(NEW + "Điền s hay x rồi gõ cả từ: ___ách vở (đồ dùng học tập).", "sách vở", "sách vở viết s.", NEW + "chính tả s/x", { hint: "s hay x?" }),
  F(NEW + "Điền s hay x rồi gõ cả từ: ___inh ___ắn (đẹp, dễ thương).", "xinh xắn", "xinh xắn: cả hai viết x.", NEW + "chính tả s/x", { hint: "s hay x? Gõ cả hai tiếng" }),
  F(NEW + "Điền ăn hay ăng rồi gõ cả từ: Trưa hè, trời có n___ chói chang.", "nắng", "Nắng (ánh sáng mặt trời): vần ăng, dấu sắc.", NEW + "chính tả", { hint: "có dấu ă và dấu sắc" }),
  F(NEW + "Điền ng hay ngh rồi gõ cả từ: ___ỉ hè (thời gian không đi học).", "nghỉ hè", "Trước i phải viết ngh: nghỉ hè.", NEW + "chính tả ng/ngh", { hint: "ng hay ngh?" }),
  F(NEW + "Điền ng hay ngh rồi gõ cả từ: ___oan ___oãn (biết nghe lời).", "ngoan ngoãn", "Ngoan ngoãn: trước o, oã viết ng.", NEW + "chính tả ng/ngh", { hint: "ng hay ngh? Gõ cả hai tiếng" }),
  D(NEW + "Mai hỏi: “Bạn học lớp nào …”", 1, "Mai hỏi → dấu chấm hỏi.", NEW + "dấu câu", { t: "hoi" }),
  D(NEW + "Em được cô khen vì viết chữ đẹp …", 0, "Câu kể → dấu chấm.", NEW + "dấu câu", { t: "hoi" }),
  D(NEW + "Sao hôm nay bạn không đến lớp …", 1, "“Sao …” → câu hỏi → dấu chấm hỏi.", NEW + "dấu câu", { t: "hoi" }),
  M(NEW + "Câu nào là câu NÊU HOẠT ĐỘNG?", "Giờ ra chơi, em và các bạn chơi nhảy dây.", ["Sân trường em rất rộng.", "Trường em có nhiều cây xanh.", "Cây bàng cao và to."], "Có việc làm (chơi nhảy dây). Ba câu kia nêu đặc điểm.", NEW + "kiểu câu", { g: "kiennhan" }),
  M(NEW + "Chọn từ chỉ đặc điểm điền vào chỗ trống: “Chiếc bút máy là người bạn … nhất của em.”", "thân thiết", ["đang viết", "quyển vở", "chạy nhảy"], "Thân thiết nói về bạn thế nào → đặc điểm.", NEW + "điền từ", { g: "kiennhan" }),
  M(NEW + "Khi viết đoạn giới thiệu đồ vật, phần nào nói “nó giúp em làm gì”?", "Công dụng", ["Tên", "Tình cảm", "Dùng khi nào"], "Công dụng = đồ vật giúp em làm gì.", NEW + "dàn ý", { svg: MIND5, g: "kiennhan" }),
  M(NEW + "Câu nào cụ thể hơn khi tả quyển vở?", "Quyển vở của em bìa màu vàng, có 48 trang, kẻ ô li.", ["Quyển vở của em đẹp.", "Quyển vở của em tốt.", "Quyển vở của em hay."], "Màu vàng, 48 trang, kẻ ô li là chi tiết thật.", NEW + "cụ thể hóa", { t: "cuthe", g: "kiennhan" }),
  W("VIẾT (thử thách tổng hợp): Giới thiệu cái cặp sách (hoặc quyển vở) của con trong 4–5 câu, theo đúng dàn ý 5 câu hỏi vàng.", {
    ref: NEW + "viết đoạn",
    svg: MIND5,
    think: "Hỏi mình lần lượt: Nó là gì? Trông thế nào (2 đặc điểm)? Dùng khi nào? Giúp em làm gì? Em thấy thế nào? Viết mỗi câu trả lời thành 1 câu.",
    steps: [
      { lab: "Tên", ask: "Đồ vật con chọn là gì?", ex: "Đây là chiếc cặp sách của em.", ph: "Đây là …" },
      { lab: "Đặc điểm", ask: "Màu gì, to/nhỏ, mấy ngăn, chất liệu?", ex: "Cặp màu xanh, có hai ngăn rộng.", ph: "Cặp … , có …" },
      { lab: "Dùng khi nào", ask: "Em dùng lúc nào?", ex: "Mỗi sáng em đeo cặp đến trường.", ph: "Em dùng … khi …" },
      { lab: "Công dụng", ask: "Giúp em làm gì?", ex: "Cặp giúp em mang sách vở gọn gàng.", ph: "Nó giúp em …" },
      { lab: "Tình cảm", ask: "Em thấy thế nào, giữ gìn ra sao?", ex: "Em luôn giữ cặp sạch sẽ.", ph: "Em … nên em …" }
    ],
    model: "Đây là quyển vở Tiếng Việt của em. Bìa vở màu vàng, có 48 trang kẻ ô li. Em dùng vở mỗi ngày trên lớp. Vở giúp em chép bài và luyện viết chữ đẹp. Em rất yêu quý quyển vở nên luôn giữ nó sạch sẽ.",
    checks: ["Có TÊN đồ vật", "Có ít nhất 2 đặc điểm cụ thể", "Có dùng khi nào hoặc từ đâu mà có", "Có CÔNG DỤNG", "Có TÌNH CẢM; viết hoa đầu câu, có dấu chấm cuối câu"]
  })
];
const CH6 = chang({ id: "c6", name: "Thư Viện Tổng Hợp", short: "Tuần 6-7 · Tổng hợp", date: "Tuần 6 + 7 · toàn đề mới", color: "#ff3fa4", icon: "crown",
  blurb: "Đề mới trộn kiến thức cả hai tuần: loại từ, đọc hiểu một đoạn về chiếc cặp, chính tả s/x – ng/ngh, dấu chấm / chấm hỏi, câu nêu đặc điểm / hoạt động, và một bài viết đoạn.",
  teach: TEACH_WORDS, secs: [["Đề mới tổng hợp tuần 6-7", A6, false]] });

const CHANGS = [CH1, CH2, CH3, CH4, CH5, CH6];
