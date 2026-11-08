// DỮ LIỆU GAME "Tiệm Chữ Ngọt Ngào — Tiếng Việt Tuần 8-9" (Bool, lớp 2CI3). Khung dùng chung: index.html + van-visuals.js + van-core.js.
// NGUỒN: phiếu BDNL Tiếng Việt tuần 8 (Trang sách gõ cửa niềm vui) · HDHC tuần 8 (Một chuyện cảm động) · Luyện viết đoạn tuần 8 (tả đồ dùng học tập)
//        · BDNL tuần 9 (trang 2: lá cây, câu giới thiệu, viết về môn học yêu thích) · Ôn tập giữa học kì 1 – tuần 9 (giới thiệu đồ dùng gia đình).
//   Snapshot: raw/bool/2026-11-08-tieng-viet-tuan6-9-giua-ky1-drive-snapshot.md
// Thiếu: trang 1 phiếu BDNL tuần 9 (IMG_0946 không có trong folder) và phiếu HDHC tuần 9.
const GAME = {
  key: "bool.van.w89.v1", title: "Tiệm Chữ Ngọt Ngào", sub: "Tiếng Việt tuần 8-9 · Bool · từ ngữ, câu, dàn ý viết đoạn",
  copyName: "TIEM CHU NGOT NGAO (Bool, Tieng Viet tuan 8-9)",
  need: { gt: 3, cuthe: 3, sot: 3, nng: 3 }
};
const R8 = "Phiếu BDNL tuần 8 · Trang sách gõ cửa niềm vui", H8 = "Phiếu HDHC tuần 8 · Một chuyện cảm động", V8 = "Phiếu Luyện viết đoạn tuần 8", R9 = "Phiếu BDNL tuần 9", V9 = "Phiếu Ôn tập giữa kì 1 · tuần 9";
const NEW = "Đề mới · ";
const TEACH_WORDS = { title: "Nhớ nhanh: sự vật – hoạt động – đặc điểm", text: "• SỰ VẬT: gọi tên người, vật, cây, con vật (bàn ăn, khóm hoa, thước kẻ, bạn Mai).\n• HOẠT ĐỘNG: việc làm (xếp, tô màu, đo, khóc).\n• ĐẶC ĐIỂM: thế nào (nhọn hoắt, thơm phức, ngay ngắn, trắng tinh).\nKhi xếp từ vào nhóm: đọc TỪNG từ một và hỏi “là cái gì? / làm gì? / thế nào?”, rồi ĐẾM lại số từ ở hai nhóm cộng lại có bằng số từ đề cho không — để không sót từ nào.", svg: VV.pics([["📏", "thước kẻ", "sự vật"], ["✂️", "cắt", "hoạt động"], ["✨", "rực rỡ", "đặc điểm"]], { cw: 112 }) };

// =====================================================================
// CHẶNG 1 — TUẦN 8 · Kho báu từ vựng (BDNL tuần 8)
// =====================================================================
const PAIR = (q, right, wrong, why, x) => M(q, right, [wrong], why, R8 + " · TT1 Kho báu từ vựng", Object.assign({ g: "canthan" }, x || {}));
const A1 = [
  PAIR("Chọn từ đúng: ___ sức (cố hết sức)", "gắng", "gắn", "Gắng sức (cố hết sức) viết ăng. “Gắn” là dán vào nhau (gắn bó).", { t: "nng" }),
  PAIR("Chọn từ đúng: ___ ngủi (không kéo dài)", "ngắn", "ngắng", "Ngắn ngủi: cả hai tiếng đều kết thúc bằng n.", { t: "nng" }),
  PAIR("Chọn từ đúng: ___ lội (đi vất vả, xa xôi)", "lặn", "lặng", "Lặn lội: vần ăn (kết thúc n).", { t: "nng" }),
  PAIR("Chọn từ đúng: ___ phiu (mặt vải rất phẳng)", "phẳng", "phẳn", "Phẳng phiu: phẳng kết thúc bằng ng.", { t: "nng" }),
  PAIR("Chọn từ đúng: công ___ (không thiên vị ai)", "bằng", "bằn", "Công bằng: tiếng “bằng” kết thúc bằng ng.", { t: "nng" }),
  PAIR("Chọn từ đúng: lăn ___ (nhỏ, lăn tăn)", "tăn", "tăng", "Lăn tăn: tăn kết thúc bằng n (như sóng nước lăn tăn).", { t: "nng" }),
  PAIR("Chọn từ đúng: vắng ___ (yên tĩnh, không tiếng động)", "lặng", "lặn", "Vắng lặng: lặng kết thúc bằng ng.", { t: "nng" }),
  PAIR("Chọn từ đúng: vầng ___ (trăng tròn trên trời)", "trăng", "trăn", "Vầng trăng: trăng kết thúc bằng ng.", { t: "nng" }),
  M("Dòng nào gồm các từ chỉ SỰ VẬT (trong số: sân trường, rợp mát, cột cờ, bắt mắt, xích đu, khóm hoa, thú vị, tim tím, thảm cỏ, xanh mướt)?", "sân trường, cột cờ, xích đu, khóm hoa, thảm cỏ", ["sân trường, rợp mát, cột cờ, xích đu, thảm cỏ", "rợp mát, bắt mắt, thú vị, tim tím, xanh mướt", "sân trường, cột cờ, xích đu, thảm cỏ (4 từ)"], "Năm từ sự vật: sân trường, cột cờ, xích đu, khóm hoa, thảm cỏ. Phải đủ 5 từ — không bỏ sót khóm hoa. Cô đã bổ sung chữ “khóm hoa” ở phiếu của Bool.", R8 + " · TT2 Ngăn tủ bí mật", { g: "kiennhan", t: "sot" }),
  M("Dòng nào gồm các từ chỉ ĐẶC ĐIỂM (cùng 10 từ ở trên)?", "rợp mát, bắt mắt, thú vị, tim tím, xanh mướt", ["sân trường, cột cờ, xích đu, khóm hoa, thảm cỏ", "rợp mát, bắt mắt, thú vị, tim tím", "rợp mát, cột cờ, thú vị, tim tím, xanh mướt"], "Năm từ đặc điểm: rợp mát, bắt mắt, thú vị, tim tím, xanh mướt.", R8 + " · TT2 Ngăn tủ bí mật", { g: "kiennhan", t: "sot" }),
  M("Nhóm từ chỉ SỰ VẬT còn thiếu một từ: sân trường, cột cờ, xích đu, thảm cỏ, … Từ còn thiếu là:", "khóm hoa", ["thú vị", "tim tím", "rợp mát"], "Khóm hoa là tên một vật (cây cối) → sự vật.", NEW + "soát lại nhóm", { g: "kiennhan", t: "sot" }),
  M("Câu nào đặt đúng với từ chỉ đặc điểm “xanh mướt”?", "Giàn mướp nhà em xanh mướt.", ["Em xanh mướt giàn mướp.", "Xanh mướt nhà em giàn.", "Giàn mướp xanh mướt em nhà."], "Câu đúng: có chủ ngữ (giàn mướp) + từ chỉ đặc điểm. Viết hoa đầu câu, có dấu chấm cuối câu.", R8 + " · TT3 Lật mở điều kì diệu", { g: "kiennhan" }),
  M("Câu nào SỬ DỤNG SAI dấu chấm hỏi?", "Gió bấc là dấu hiệu của mùa đông?", ["Bố bạn là bác sĩ à?", "Có cần nói nhỏ khi lên thư viện không?", "Hôm nay, thời tiết thế nào?"], "“Gió bấc là dấu hiệu của mùa đông” là câu KỂ, không hỏi → phải dùng dấu chấm. Ba câu kia đều là câu hỏi.", R8 + " · TT4a", { g: "kiennhan", t: "hoi" }),
  M("Câu nào dùng ĐÚNG dấu câu?", "Em vẽ ông mặt trời và biển cả mênh mông.", ["Bạn đang vẽ ông mặt trời và biển cả ư.", "Bạn yêu những gì ở trường, lớp mình.", "Hàng phượng vĩ trên sân trường đã nở hoa chưa."], "Câu B là câu kể → dấu chấm (đúng). Câu “Bạn đang vẽ … ư” và “… đã nở hoa chưa” là câu hỏi, câu “Bạn yêu những gì…” cũng là câu hỏi → phải có dấu chấm hỏi.", R8 + " · TT4b", { g: "kiennhan", t: "hoi" }),
  M("Từ nào KHÔNG THỂ điền vào chỗ trống: “Chiếc bút máy là người bạn … nhất của em.”", "hạnh phúc", ["tốt", "thân thiết", "thân thương"], "Có thể nói bạn tốt, bạn thân thiết, bạn thân thương; không nói “bạn hạnh phúc nhất” (hạnh phúc là cảm xúc của người).", R8 + " · TT4c", { g: "kiennhan" })
];
const B1 = [
  F(NEW + "Điền n hay ng rồi gõ cả từ: thẳ___ tắp (cây mọc thẳng).", "thẳng tắp", "thẳng tắp: thẳng kết thúc bằng ng.", NEW + "chính tả n/ng", { t: "nng", hint: "n hay ng ở cuối tiếng đầu?" }),
  F(NEW + "Điền n hay ng rồi gõ cả từ: bằ___ phẳ___ (mặt sân không gồ ghề).", "bằng phẳng", "bằng phẳng: cả hai tiếng kết thúc bằng ng.", NEW + "chính tả n/ng", { t: "nng", hint: "gõ cả hai tiếng" }),
  F(NEW + "Điền n hay ng rồi gõ cả từ: vắ___ vẻ (ít người qua lại).", "vắng vẻ", "vắng vẻ: vắng kết thúc bằng ng.", NEW + "chính tả n/ng", { t: "nng", hint: "n hay ng?" }),
  F(NEW + "Điền n hay ng rồi gõ cả từ: ngay ngắ___ (xếp rất đều hàng).", "ngay ngắn", "ngay ngắn: ngắn kết thúc bằng n.", NEW + "chính tả n/ng", { t: "nng", hint: "n hay ng?" })
];
const CH1 = chang({ id: "c1", name: "Kho Báu Từ Vựng", short: "Tuần 8 · A", date: "Tuần 8 · phiếu BDNL (Trang sách gõ cửa niềm vui)", color: "#ff3fa4", icon: "gem",
  blurb: "Gõ lại bài phiếu tuần 8: chọn từ đúng chính tả (n/ng cuối tiếng), xếp từ vào nhóm sự vật – đặc điểm (nhớ ĐẾM để không sót), đặt câu, dấu chấm hỏi. Rồi 4 câu chính tả mới.",
  teach: TEACH_WORDS, secs: [["Giống phiếu tuần 8 (BDNL)", A1, true], ["Đề mới: chính tả n/ng", B1, false]] });

// =====================================================================
// CHẶNG 2 — TUẦN 8 · Một chuyện cảm động (HDHC tuần 8)
// =====================================================================
const STORY8 = "MỘT CHUYỆN CẢM ĐỘNG\nCô Tôm-xơn dạy lớp năm tại trường Tiểu học ở một thị trấn nhỏ. Vào ngày khai giảng, cô đặc biệt chú ý tới cậu học sinh Tét-đi ngồi ngay bàn đầu, quần áo lôi thôi lếch thếch, người ngợm bẩn thỉu, hay gây gổ với bạn bè.\nSau ngày khai giảng, cô Tôm-xơn mới có thì giờ đọc học bạ của Tét-đi. Cô hết sức ngạc nhiên khi biết hồi học lớp một, lớp hai Tét-đi là một học sinh xuất sắc, sau khi mẹ mất, do thiếu sự quan tâm chăm sóc, em trở nên buồn chán và không thích học.\nLễ Giáng sinh năm ấy, học sinh trong lớp tặng cô những món quà gắn nơ rất đẹp. Riêng Tét-đi tặng cô món quà bọc vụng về bằng giấy gói hàng cũ màu nâu xỉn. Khi cô mở món quà của Tét-đi, các bạn trong lớp cười ồ lên vì thấy đó là chiếc vòng giả kim cương cũ đã mất vài hột đá và lọ nước hoa chỉ còn một ít. Nhưng cô đã dập tắt những tiếng cười nhạo bằng cách đeo chiếc vòng vào tay và xức một ít nước hoa lên cổ tay. Cuối giờ Tét-đi nán lại nói với cô: “Thưa cô, hôm nay cô thơm như mẹ em ngày xưa.” Sau khi Tét-đi về, cô Tôm-xơn đã khóc. Từ đó cô lưu tâm chăm sóc Tét-đi hơn trước. Cô càng động viên, em càng tiến bộ nhanh và trở thành học sinh giỏi nhất lớp.\n(Theo Đàm Thư)";
const S8 = (q, right, wrongs, why, ref, x) => M(q, right, wrongs, why, ref, Object.assign({ ctx: STORY8, g: "tinhmat" }, x || {}));
const A2 = [
  S8("Cô Tôm-xơn dạy lớp mấy?", "Lớp năm", ["Lớp một", "Lớp ba"], "Câu đầu bài: “Cô Tôm-xơn dạy lớp năm”.", H8 + " · câu 1"),
  S8("Tại sao Tét-đi trở nên buồn chán và không thích học?", "Do mẹ mất và thiếu sự quan tâm chăm sóc.", ["Do Tét-đi không có thời gian học bài.", "Do bạn bè không thích chơi với Tét-đi."], "Đoạn 2: “sau khi mẹ mất, do thiếu sự quan tâm chăm sóc, em trở nên buồn chán và không thích học”.", H8 + " · câu 2"),
  S8("Việc làm nào của cô Tôm-xơn đã giúp Tét-đi thay đổi?", "Đeo chiếc vòng và xức nước hoa do Tét-đi tặng.", ["Khen ngợi Tét-đi vì đạt kết quả học tập tốt.", "Phê bình các bạn vì đã cười nhạo Tét-đi."], "Cô đeo vòng, xức nước hoa → Tét-đi cảm động, nói “cô thơm như mẹ em ngày xưa”.", H8 + " · câu 3"),
  S8("Ý nghĩa của câu chuyện này là gì?", "Sự quan tâm, động viên có thể thay đổi một con người.", ["Học sinh cần phải đoàn kết, chăm chỉ học hành.", "Cô giáo luôn phải nghiêm khắc với học sinh."], "Nhờ cô quan tâm, động viên, Tét-đi tiến bộ thành học sinh giỏi nhất lớp.", H8 + " · câu 4"),
  M("Gạch chân từ ngữ KHÁC với những từ còn lại: sách, vở, trắng tinh, bút mực, cục tẩy", "trắng tinh", ["bút mực", "cục tẩy", "sách"], "Bốn từ kia là tên đồ vật (sự vật); “trắng tinh” là từ chỉ đặc điểm.", H8 + " · câu 5A", { g: "kiennhan", t: "sotu" }),
  M("Gạch chân từ ngữ KHÁC: nhọn hoắt, thẳng tắp, thơm phức, ngay ngắn, bảng đen", "bảng đen", ["nhọn hoắt", "thơm phức", "ngay ngắn"], "Bốn từ đầu là đặc điểm; “bảng đen” là tên đồ vật (sự vật).", H8 + " · câu 5B", { g: "kiennhan", t: "sotu" }),
  M("Gạch chân từ ngữ KHÁC (đều là đồ dùng học tập, trừ một từ): thước kẻ, hộp màu, giấy kiểm tra, bút chì, bàn ăn", "bàn ăn", ["thước kẻ", "hộp màu", "bút chì"], "Bàn ăn là đồ dùng trong gia đình; các từ còn lại là đồ dùng học tập.", H8 + " · câu 5C", { g: "kiennhan" }),
  M("Câu nào đặt đúng với từ “trắng tinh”?", "Quyển vở của em trắng tinh.", ["Em trắng tinh quyển vở.", "Trắng tinh vở em của.", "Quyển vở trắng tinh em."], "Câu đủ ý: sự vật (quyển vở của em) + đặc điểm (trắng tinh).", H8 + " · câu 6", { g: "kiennhan" }),
  D("Điền dấu câu: “Thân chia nhiều đốt rất mau, rất đều …”", 0, "Câu thơ kể đặc điểm → dấu chấm.", H8 + " · câu 7 (câu đố)", { t: "hoi" }),
  D("Điền dấu câu: “Muốn biết dài ngắn mọi chiều có em …”", 0, "Câu thơ kể công dụng → dấu chấm.", H8 + " · câu 7 (câu đố)", { t: "hoi" }),
  D("Điền dấu câu: “Là cái gì …” (câu đố)", 1, "Đây là câu HỎI → dấu chấm hỏi.", H8 + " · câu 7 (câu đố)", { t: "hoi" }),
  F("Giải câu đố: “Đầu vuông đuôi vắn như nhau / Thân chia nhiều đốt rất mau, rất đều / Tính tình chân thực đáng yêu / Muốn biết dài ngắn mọi chiều có em.” Là cái gì? (2 chữ)", ["thước kẻ"], "Có vạch chia đều, đo dài ngắn → thước kẻ.", H8 + " · câu 7", { g: "kiennhan", hint: "đồ dùng học tập, đo độ dài" }),
  M("Nối đúng: “Bàn học của em …”", "còn thơm mùi gỗ.", ["có nhiều kiến thức bổ ích.", "có nhiều hình thù ngộ nghĩnh."], "Bàn học làm bằng gỗ → còn thơm mùi gỗ.", H8 + " · câu 8 (nối)", { g: "kiennhan" }),
  M("Nối đúng: “Quyển sách …”", "có nhiều kiến thức bổ ích.", ["còn thơm mùi gỗ.", "có nhiều hình thù ngộ nghĩnh."], "Sách cho em nhiều kiến thức.", H8 + " · câu 8 (nối)", { g: "kiennhan" }),
  M("Nối đúng: “Cục tẩy …”", "có nhiều hình thù ngộ nghĩnh.", ["còn thơm mùi gỗ.", "có nhiều kiến thức bổ ích."], "Cục tẩy có thể làm hình con vật, hình trái cây… ngộ nghĩnh.", H8 + " · câu 8 (nối)", { g: "kiennhan" })
];
const B2 = [
  S8(NEW + "Vì sao các bạn trong lớp cười ồ lên khi cô mở món quà của Tét-đi?", "Vì đó là chiếc vòng giả kim cương cũ mất vài hột đá và lọ nước hoa chỉ còn một ít.", ["Vì món quà gắn nơ rất đẹp.", "Vì Tét-đi tặng cô một quyển sách."], "Món quà cũ, mất đá, nước hoa còn ít nên các bạn buồn cười.", NEW + "đọc hiểu"),
  S8(NEW + "Tét-đi đã nói gì với cô giáo sau khi cô xức nước hoa?", "“Thưa cô, hôm nay cô thơm như mẹ em ngày xưa.”", ["“Thưa cô, em xin lỗi vì đã gây gổ.”", "“Thưa cô, em muốn đổi chỗ ngồi.”"], "Câu nói làm cô xúc động đến mức khóc.", NEW + "đọc hiểu"),
  S8(NEW + "Từ nào trong bài chỉ ĐẶC ĐIỂM của quần áo Tét-đi ngày khai giảng?", "lôi thôi lếch thếch", ["gắn nơ", "giả kim cương", "tiến bộ"], "“Quần áo lôi thôi lếch thếch” → đặc điểm.", NEW + "từ loại", { t: "sotu" }),
  S8(NEW + "Nhờ được cô quan tâm, động viên, Tét-đi trở thành học sinh như thế nào?", "học sinh giỏi nhất lớp", ["học sinh hay gây gổ", "học sinh buồn chán", "học sinh nghỉ học nhiều"], "Câu cuối bài: “trở thành học sinh giỏi nhất lớp”.", NEW + "đọc hiểu")
];
const CH2 = chang({ id: "c2", name: "Món Quà Của Tét-đi", short: "Tuần 8 · B", date: "Tuần 8 · phiếu HDHC (Một chuyện cảm động) ⭐", color: "#6ec6ff", icon: "star",
  blurb: "Đọc truyện “Một chuyện cảm động” rồi làm giống phiếu: đọc hiểu, tìm từ khác loại, đặt câu, câu đố thước kẻ, nối cột A với cột B.",
  secs: [["Giống phiếu HDHC tuần 8", A2, true], ["Đề mới: đọc hiểu", B2, false]] });

// =====================================================================
// CHẶNG 3 — TUẦN 8 · Xưởng viết: tả một đồ dùng học tập (Luyện viết đoạn tuần 8)
// =====================================================================
const BURGER8 = VV.burger([["Tên đồ dùng học tập", "Đây là cái gì?"], ["Đặc điểm", "Màu? hình? to – nhỏ? xếp thế nào?"], ["Công dụng", "Nó giúp em làm gì?"], ["Ý thêm: cách dùng / giữ gìn", "Em dùng ra sao? Cất ở đâu?"], ["Nhận xét / suy nghĩ", "Em thấy nó thế nào?"]]);
const A3 = [
  M("Đoạn văn tả đồ dùng học tập (chiếc bánh burger) có các lớp theo thứ tự nào?", "Tên → Đặc điểm → Công dụng → Ý thêm → Nhận xét", ["Nhận xét → Tên → Công dụng → Đặc điểm", "Công dụng → Nhận xét → Tên → Đặc điểm", "Đặc điểm → Tên → Nhận xét → Công dụng"], "Lớp trên là tên đồ vật, lớp dưới cùng là nhận xét/suy nghĩ của em.", V8 + " · khung", { svg: BURGER8, g: "kiennhan" }),
  M("Bạn viết phần ĐẶC ĐIỂM: “Nhỏ gọn, khi tô nó sẽ rất đẹp đẽ.” Muốn đoạn văn đầy đủ hơn, con nên hỏi thêm câu nào?", "Có những màu sắc nào? Nó được xếp như thế nào trong hộp?", ["Nó giá bao nhiêu tiền?", "Hôm qua em đi đâu?", "Ai là bạn thân của em?"], "Cô nhận xét phần đặc điểm: hãy liệt kê một số màu sắc và nói nó được xếp thế nào trong hộp.", V8 + " · lời cô gợi ý", { svg: BURGER8, g: "kiennhan", t: "cuthe" }),
  M("Câu nào TRẢ LỜI cho “Nó được xếp như thế nào trong hộp?”", "Các cây bút xếp ngay ngắn, từ màu nhạt đến màu đậm.", ["Em dùng bút để tô màu.", "Em rất yêu quý hộp bút.", "Bút này mẹ mua cho em."], "Ngay ngắn, từ nhạt đến đậm là cách xếp.", NEW + "hỏi–đáp", { g: "kiennhan", t: "cuthe" }),
  M("Câu nào LIỆT KÊ màu sắc cụ thể hơn?", "Hộp bút chì màu có đỏ, cam, vàng, xanh lá, xanh dương và tím.", ["Hộp bút chì màu có rất nhiều màu.", "Hộp bút chì màu đẹp lắm.", "Hộp bút chì màu để tô."], "Gọi tên từng màu giúp người đọc hình dung rõ.", NEW + "cụ thể hóa", { g: "kiennhan", t: "cuthe" }),
  M("Phần CÔNG DỤNG: “Giúp bức tranh rực rỡ hơn.” Câu nào mở rộng tốt hơn?", "Bút chì màu giúp em tô màu, vẽ cây cối và làm bức tranh thêm rực rỡ.", ["Giúp tranh.", "Bút chì màu rất ngoan.", "Em để bút chì màu vào hộp."], "Công dụng nên nói rõ giúp em làm những việc gì (tô, vẽ…).", V8 + " · công dụng", { g: "kiennhan", t: "cuthe" }),
  M("Phần NHẬN XÉT / SUY NGHĨ nên viết gì?", "Em thấy nó rất đẹp và sẽ giữ gìn cẩn thận.", ["Nó có 12 màu.", "Nó dùng để tô.", "Đây là hộp bút chì màu."], "Nhận xét = cảm xúc, suy nghĩ và việc em sẽ làm (giữ gìn).", V8 + " · nhận xét", { g: "kiennhan" }),
  M("Phần nào nói đồ dùng “giúp em làm gì”?", "Công dụng", ["Tên", "Nhận xét", "Đặc điểm"], "Công dụng = đồ dùng giúp em làm gì.", NEW + "dàn ý", { g: "kiennhan", svg: BURGER8 }),
  M("Câu nào thuộc phần ĐẶC ĐIỂM?", "Hộp màu nước có mười hai ô màu, nắp trong suốt.", ["Hộp màu giúp em vẽ tranh.", "Em rất thích hộp màu.", "Đây là hộp màu của em."], "Mười hai ô màu, nắp trong suốt là điều nhìn thấy.", NEW + "phân biệt phần", { g: "kiennhan" }),
  M("Sắp xếp câu thành đoạn văn: (A) Em sẽ giữ gìn nó thật cẩn thận. (B) Đây là cục tẩy của em. (C) Cục tẩy giúp em làm sạch chữ viết sai. (D) Cục tẩy màu trắng, hình chữ nhật.", "B – D – C – A", ["A – B – C – D", "B – C – D – A", "D – B – A – C"], "Tên (B) → đặc điểm (D) → công dụng (C) → nhận xét (A).", NEW + "sắp xếp ý", { g: "kiennhan" }),
  M("Câu nào cụ thể hơn khi tả cái thước kẻ?", "Thước kẻ của em dài hai mươi xăng-ti-mét, có vạch số màu đen.", ["Thước kẻ của em đẹp.", "Thước kẻ của em tốt.", "Thước kẻ của em hay."], "Hai mươi xăng-ti-mét, vạch số màu đen là chi tiết thật.", NEW + "cụ thể hóa", { g: "kiennhan", t: "cuthe" }),
  M(NEW + "Từ nào chỉ HOẠT ĐỘNG khi dùng bút chì màu?", "tô", ["rực rỡ", "hộp bút", "nhỏ gọn"], "Tô là việc làm. Rực rỡ, nhỏ gọn: đặc điểm; hộp bút: sự vật.", NEW + "từ loại", { g: "kiennhan", t: "sotu" }),
  D(NEW + "Điền dấu câu: “Em dùng bút chì màu để tô tranh …”", 0, "Câu kể → dấu chấm.", NEW + "dấu câu", { t: "hoi" }),
  D(NEW + "Điền dấu câu: “Các cây bút được xếp như thế nào trong hộp …”", 1, "Đây là câu hỏi (…như thế nào) → dấu chấm hỏi.", NEW + "dấu câu", { t: "hoi" }),
  M(NEW + "Câu “Em rất yêu quý hộp bút và sẽ giữ gìn nó.” nằm ở lớp nào của bánh burger?", "Nhận xét / suy nghĩ", ["Tên đồ dùng học tập", "Đặc điểm", "Công dụng"], "Có tình cảm và việc em sẽ làm → lớp nhận xét.", NEW + "dàn ý", { g: "kiennhan", svg: BURGER8 }),
  W("VIẾT: Tả một đồ dùng học tập của con theo 5 lớp “bánh burger” (tên – đặc điểm – công dụng – ý thêm – nhận xét).", {
    ref: V8 + " · viết đoạn", svg: BURGER8,
    think: "Cầm đồ vật thật lên NHÌN và SỜ. Hỏi mình từng lớp: (1) Là cái gì? (2) Màu nào, hình gì, mấy cái, xếp ra sao? — nhớ lời cô: LIỆT KÊ màu, nói cách xếp. (3) Giúp em làm gì? (4) Em dùng/giữ gìn thế nào? (5) Em thấy nó thế nào?",
    steps: [
      { lab: "Tên", ask: "Đồ dùng học tập con tả là gì?", ex: "Đây là hộp màu nước của em.", ph: "Đây là …" },
      { lab: "Đặc điểm (liệt kê)", ask: "Màu gì? Hình gì? Có mấy ô/mấy cái? Xếp thế nào trong hộp?", ex: "Hộp có mười hai ô màu, xếp thành hai hàng ngay ngắn.", ph: "Nó có … , màu … , xếp …" },
      { lab: "Công dụng", ask: "Nó giúp em làm gì?", ex: "Hộp màu giúp em vẽ tranh thật rực rỡ.", ph: "Nó giúp em …" },
      { lab: "Ý thêm: cách dùng / giữ gìn", ask: "Em dùng nó thế nào? Cất ở đâu?", ex: "Em dùng xong là đậy nắp và cất vào cặp.", ph: "Em dùng … rồi …" },
      { lab: "Nhận xét", ask: "Em thấy nó thế nào? Em sẽ làm gì?", ex: "Em rất yêu quý hộp màu nên luôn giữ gìn cẩn thận.", ph: "Em thấy … nên em …" }
    ],
    model: "Đây là hộp bút chì màu của em. Hộp có mười hai cây bút, màu đỏ, cam, vàng, xanh lá, xanh dương, tím… được xếp ngay ngắn từ nhạt đến đậm. Bút chì màu giúp em tô màu và vẽ cây cối, hoa lá. Em dùng xong là cất vào hộp để bút không bị gãy. Em rất yêu quý hộp bút chì màu và sẽ giữ gìn nó thật cẩn thận.",
    checks: ["Có câu nói rõ TÊN đồ dùng", "Đặc điểm: LIỆT KÊ ít nhất 2 màu hoặc 2 chi tiết (số lượng, hình dạng)", "Có nói NÓ ĐƯỢC XẾP/ĐỂ như thế nào", "Có CÔNG DỤNG: giúp em làm gì", "Có NHẬN XÉT/giữ gìn; viết hoa đầu câu, có dấu chấm"]
  }),
  W("VIẾT: Tả quyển vở hoặc cái bàn học của con (4 câu) — hỏi 4 câu: là gì? thế nào? giúp gì? em thấy sao?", {
    ref: NEW + "viết đoạn", svg: VV.pics([["📓", "quyển vở"], ["🪑", "bàn học"], ["💡", "đèn bàn"]]),
    think: "Mỗi câu trả lời cho một câu hỏi. Nhớ nói cụ thể: màu gì? bao nhiêu trang/ngăn? làm bằng gì?",
    steps: [
      { lab: "Là gì?", ask: "Con tả đồ vật nào?", ex: "Đây là bàn học của em.", ph: "Đây là …" },
      { lab: "Thế nào?", ask: "Màu, hình, làm bằng gì, to nhỏ?", ex: "Bàn làm bằng gỗ, màu nâu, có một ngăn kéo.", ph: "… màu … , làm bằng …" },
      { lab: "Giúp gì?", ask: "Nó giúp em làm gì?", ex: "Bàn giúp em có chỗ học bài.", ph: "Nó giúp em …" },
      { lab: "Em thấy sao?", ask: "Em thấy thế nào? Giữ gìn ra sao?", ex: "Em luôn lau bàn sạch sẽ.", ph: "Em … nên …" }
    ],
    model: "Đây là quyển vở Tiếng Việt của em. Bìa vở màu xanh, bên trong có bốn mươi tám trang kẻ ô li. Vở giúp em chép bài và luyện viết chữ đẹp. Em luôn giữ vở sạch sẽ vì em rất yêu quý nó.",
    checks: ["Có tên đồ vật", "Có ít nhất 2 đặc điểm cụ thể", "Có công dụng", "Có câu cảm nghĩ; viết hoa, có dấu chấm"]
  })
];
const CH3 = chang({ id: "c3", name: "Xưởng Burger Chữ", short: "Tuần 8 · Viết", date: "Tuần 8 · phiếu Luyện viết đoạn (tả đồ dùng học tập)", color: "#5eead4", icon: "crown",
  blurb: "Học cách NGHĨ rồi viết đoạn tả đồ dùng học tập theo 5 lớp “bánh burger”, dùng chính lời gợi ý của cô: liệt kê màu sắc, nói nó được xếp thế nào. Cuối chặng tự viết 2 đoạn và tự chấm.",
  teach: { title: "Dàn ý “bánh burger” — tự đặt câu hỏi cho từng lớp", text: "Lớp 1 TÊN: Mình tả cái gì?\nLớp 2 ĐẶC ĐIỂM: Màu gì (kể TỪNG màu)? Hình gì? Mấy cái? Xếp thế nào?\nLớp 3 CÔNG DỤNG: Nó giúp em làm gì?\nLớp 4 Ý THÊM: Em dùng và giữ gìn ra sao?\nLớp 5 NHẬN XÉT: Em thấy nó thế nào?\nMẹo: nếu câu trả lời chỉ có “đẹp”, “hay”, “tốt” thì hỏi lại “đẹp ở chỗ nào?” để thêm chi tiết nhìn thấy được.", svg: BURGER8 },
  secs: [["Hiểu dàn ý và cách hỏi", A3.slice(0, 14), false], ["Tự viết đoạn văn", A3.slice(14), false]] });

// =====================================================================
// CHẶNG 4 — TUẦN 9 · Tiệm trà sữa chữ nghĩa (phiếu BDNL tuần 9, trang 2)
// =====================================================================
const GT_TEACH = { title: "Phân biệt 3 kiểu câu: giới thiệu – nêu đặc điểm – nêu hoạt động", text: "• CÂU GIỚI THIỆU: nói “X là Y” (X là ai/cái gì). Ví dụ: Mai và Hoa là hai người bạn thân nhất của em. — thường có chữ LÀ.\n• CÂU NÊU ĐẶC ĐIỂM: nói X THẾ NÀO. Ví dụ: Cuốn sách rất hay và có nhiều kiến thức bổ ích.\n• CÂU NÊU HOẠT ĐỘNG: nói X LÀM GÌ. Ví dụ: Giờ ra chơi, em chơi đá cầu.\nMẹo: tìm chữ “là” có nghĩa “chính là”. Nếu thay được bằng “chính là” (Sách chính là kho tàng tri thức) → câu giới thiệu.", svg: VV.pics([["👋", "X là Y", "giới thiệu"], ["🌸", "X thế nào", "đặc điểm"], ["⚽", "X làm gì", "hoạt động"]], { cw: 112 }) };
const A4 = [
  M("Dòng nào gồm các từ ngữ miêu tả LÁ CÂY?", "sum suê, um tùm, nhẵn bóng, xanh non", ["cao vút, xanh mơn mởn, non nớt, đen láy", "úa vàng, nhẵn bóng, trơ trụi, hồng hào", "chín mọng, sần sùi, chi chít, trĩu quả"], "Lá cây: sum suê, um tùm, nhẵn bóng, xanh non. “Chín mọng, trĩu quả” tả quả; “đen láy” tả mắt.", R9 + " · TT2c", { g: "kiennhan" }),
  M("Câu nào là CÂU GIỚI THIỆU?", "Mai và Hoa là hai người bạn thân nhất của em.", ["Ngoài trời, những giọt mưa rơi tí tách.", "Vào mùa hè, hoa phượng vĩ nở đỏ rực.", "Buổi sáng, em thức dậy sớm để tập thể dục."], "Câu có dạng “Mai và Hoa LÀ bạn thân” → giới thiệu. Các câu kia tả cảnh/ kể việc.", R9 + " · TT2d", { g: "kiennhan", t: "gt" }),
  W("VIẾT: Viết một đoạn văn ngắn 3–4 câu kể về MÔN HỌC EM THÍCH NHẤT (theo 4 câu hỏi gợi ý của phiếu).", {
    ref: R9 + " · TT3 Hương vị ngọt ngào", svg: VV.pics([["🔬", "Science"], ["📖", "Tiếng Việt"], ["➗", "Toán"], ["🎨", "Mĩ thuật"], ["⚽", "Thể dục"]], { cw: 84, size: 38 }),
    think: "Phiếu gợi ý 4 câu hỏi — mỗi câu hỏi = 1 câu văn: (1) Môn học em thích nhất là môn gì? (2) Vì sao em thích? (3) Nhờ môn đó em rèn được kĩ năng nào? (4) Em sẽ làm gì để học môn đó tốt hơn? Nói cụ thể: thích phần nào của môn học? kể một việc đã làm?",
    steps: [
      { lab: "Môn gì?", ask: "Môn học em thích nhất ở trường là môn gì?", ex: "Môn học em thích nhất là môn Science.", ph: "Môn học em thích nhất là …" },
      { lab: "Vì sao thích?", ask: "Vì sao em thích môn đó? (một lí do cụ thể)", ex: "Em thích vì được làm thí nghiệm vui.", ph: "Em thích vì …" },
      { lab: "Kĩ năng rèn được", ask: "Nhờ môn học đó em rèn được kĩ năng nào?", ex: "Nhờ đó em rèn được kĩ năng quan sát.", ph: "Nhờ môn học này, em …" },
      { lab: "Sẽ làm gì", ask: "Em sẽ làm gì để học môn đó tốt hơn?", ex: "Em sẽ chăm chỉ làm bài và hỏi cô khi chưa hiểu.", ph: "Em sẽ …" }
    ],
    model: "Môn học em thích nhất là môn Tiếng Việt. Em thích vì được đọc những câu chuyện hay và học cách viết văn. Nhờ môn học này, em rèn được kĩ năng đọc to và viết câu đủ ý. Em sẽ đọc sách mỗi tối để học Tiếng Việt tốt hơn.",
    checks: ["Có nói rõ TÊN môn học", "Có LÍ DO thích (vì sao)", "Có kĩ năng rèn được", "Có điều em SẼ LÀM để học tốt hơn", "Viết hoa đầu câu, có dấu chấm cuối câu"]
  })
];
const B4 = [
  M(NEW + "Câu nào là CÂU GIỚI THIỆU về chiếc bút máy?", "Chiếc bút máy là người bạn thân thiết của em.", ["Chiếc bút máy viết rất êm.", "Em dùng bút máy để viết bài.", "Bút máy màu xanh rất đẹp."], "Có dạng “… là …” giới thiệu chiếc bút là gì.", NEW + "kiểu câu", { g: "kiennhan", t: "gt" }),
  M(NEW + "Câu nào là CÂU GIỚI THIỆU về cô Lan?", "Cô Lan là giáo viên chủ nhiệm lớp em.", ["Cô Lan rất hiền.", "Cô Lan đang giảng bài.", "Cô Lan có giọng nói ấm áp."], "Câu giới thiệu cô Lan là ai.", NEW + "kiểu câu", { g: "kiennhan", t: "gt" }),
  M(NEW + "Câu nào là câu NÊU ĐẶC ĐIỂM?", "Quyển sách của em có nhiều hình đẹp.", ["Quyển sách là món quà của bà.", "Em đọc sách mỗi tối.", "Đây là quyển sách của em."], "“Có nhiều hình đẹp” nói sách thế nào.", NEW + "kiểu câu", { g: "kiennhan", t: "gt" }),
  M(NEW + "Câu nào là câu NÊU HOẠT ĐỘNG?", "Giờ ra chơi, em chơi đá cầu cùng các bạn.", ["Sân trường em rất rộng.", "Em là học sinh lớp 2.", "Quả bóng màu đỏ tươi."], "Có việc làm (chơi đá cầu).", NEW + "kiểu câu", { g: "kiennhan" }),
  M(NEW + "Dòng nào gồm các từ ngữ miêu tả QUẢ?", "chín mọng, trĩu quả, sần sùi, chi chít", ["sum suê, um tùm, nhẵn bóng", "cao vút, to khỏe, sần sùi", "đỏ rực, rực rỡ, sum suê"], "Quả chín mọng, trĩu quả… Từ như sum suê, um tùm thường tả lá cây.", NEW + "từ miêu tả", { g: "kiennhan" }),
  M(NEW + "Dòng nào gồm các từ ngữ miêu tả HOA?", "đỏ thắm, thơm ngát, rực rỡ, tươi tắn", ["nhẵn bóng, xanh non, um tùm", "chín mọng, sần sùi, trĩu quả", "cao vút, vạm vỡ, chắc nịch"], "Hoa đỏ thắm, thơm ngát…", NEW + "từ miêu tả", { g: "kiennhan" }),
  M(NEW + "Muốn viết về MÔN HỌC EM THÍCH, câu hỏi nào giúp em nghĩ ra LÍ DO thích?", "Em thích phần nào của môn học này? Em đã làm được việc gì thú vị?", ["Môn học này có mấy tiết?", "Cô giáo đi giày màu gì?", "Hôm nay thứ mấy?"], "Lí do phải gắn với phần/việc cụ thể em thấy thú vị.", NEW + "kỹ thuật hỏi", { g: "kiennhan", t: "cuthe" }),
  M(NEW + "Câu nào có LÍ DO cụ thể hơn?", "Em thích môn Toán vì em được giải những câu đố vui về số.", ["Em thích môn Toán vì nó hay.", "Em thích môn Toán vì em thích.", "Em thích môn Toán vì Toán là môn học."], "“Giải câu đố vui về số” là việc cụ thể; “hay, thích” còn chung chung.", NEW + "cụ thể hóa", { g: "kiennhan", t: "cuthe" }),
  M(NEW + "Câu nào nói về KĨ NĂNG rèn được nhờ môn học?", "Nhờ môn Thể dục, em rèn được sức khỏe và sự nhanh nhẹn.", ["Môn Thể dục học vào sáng thứ Ba.", "Em mặc đồng phục môn Thể dục.", "Cô dạy Thể dục là cô Hoa."], "Kĩ năng/điều tốt em nhận được từ môn học.", NEW + "hỏi–đáp", { g: "kiennhan" }),
  M(NEW + "Câu nào nói điều em SẼ LÀM để học tốt hơn?", "Em sẽ luyện viết mỗi ngày mười phút.", ["Em đã luyện viết hôm qua.", "Chữ em rất đẹp.", "Em có ba quyển vở."], "Dùng “sẽ” + việc làm cụ thể.", NEW + "hỏi–đáp", { g: "kiennhan" }),
  M(NEW + "Từ nào chỉ ĐẶC ĐIỂM của lá cây?", "xanh non", ["rơi", "cành cây", "gió"], "Xanh non nói lá thế nào. “Rơi” là hoạt động; cành cây, gió là sự vật.", NEW + "từ loại", { g: "kiennhan", t: "sotu" }),
  M(NEW + "Xếp từ vào nhóm: lá cây, xanh non, um tùm, cành cây. Nhóm SỰ VẬT gồm:", "lá cây, cành cây", ["xanh non, um tùm", "lá cây, xanh non", "cành cây, um tùm"], "Sự vật: lá cây, cành cây. Đặc điểm: xanh non, um tùm. Cả 4 từ đã được xếp đủ.", NEW + "soát lại nhóm", { g: "kiennhan", t: "sot" })
];
const CH4 = chang({ id: "c4", name: "Tiệm Trà Sữa Chữ Nghĩa", short: "Tuần 9 · A", date: "Tuần 9 · phiếu BDNL (trang 2)", color: "#ffd166", icon: "gem",
  blurb: "Phiếu tuần 9: từ ngữ miêu tả lá cây, câu giới thiệu, và đoạn văn về môn học em thích nhất. Học cách phân biệt câu giới thiệu / nêu đặc điểm / nêu hoạt động và cách tìm lí do cụ thể.",
  teach: GT_TEACH, secs: [["Giống phiếu BDNL tuần 9", A4, true], ["Đề mới: kiểu câu, từ miêu tả, hỏi để viết", B4, false]] });

// =====================================================================
// CHẶNG 5 — TUẦN 9 · Xưởng viết: giới thiệu đồ dùng gia đình / đồ chơi (Ôn tập giữa kì tuần 9)
// =====================================================================
const MIND9 = VV.mind("Giới thiệu một đồ chơi / đồ dùng gia đình", [["1 · Tên đồ vật", "Mình giới thiệu\ncái gì?"], ["2 · Đặc điểm", "Trông thế nào?\nto, dài, màu, chất liệu"], ["3 · Từ đâu mà có", "Ai mua / ai tặng?\nLàm ra sao?"], ["4 · Ích lợi", "Nó giúp gia đình\nlàm gì?"], ["5 · Tình cảm", "Em thấy thế nào?\nGiữ gìn ra sao?"]], { emoji: "🍽️" });
const A5 = [
  M("Phiếu ôn tập giữa kì tuần 9 có mấy phần khi giới thiệu một đồ chơi hoặc đồ dùng gia đình?", "5 phần: tên, đặc điểm, đồ vật từ đâu mà có, ích lợi, tình cảm", ["3 phần: tên, đặc điểm, tình cảm", "4 phần: tên, màu, giá tiền, bạn bè", "6 phần: tên, màu, giá, cửa hàng, ích lợi, tình cảm"], "Sơ đồ: tên – đặc điểm – từ đâu mà có – ích lợi – tình cảm.", V9 + " · sơ đồ", { svg: MIND9, g: "kiennhan" }),
  M("Câu “Bàn ăn nhà em rất dài và có một tấm kính ở trên.” thuộc phần nào?", "Đặc điểm", ["Tên đồ vật", "Ích lợi", "Tình cảm"], "Dài, có tấm kính = điều nhìn thấy → đặc điểm.", V9 + " · bàn ăn", { g: "kiennhan" }),
  M("Câu “Ông bà của em đã mua nó.” trả lời câu hỏi nào?", "Đồ vật từ đâu mà có?", ["Đồ vật trông thế nào?", "Đồ vật giúp gì?", "Em thấy thế nào?"], "Ai mua/ai tặng/ làm ra → nguồn gốc.", V9 + " · bàn ăn", { g: "kiennhan" }),
  M("Câu “Giúp nhà em có chỗ để ăn.” thuộc phần nào?", "Ích lợi", ["Đặc điểm", "Tên đồ vật", "Từ đâu mà có"], "Giúp gia đình làm gì → ích lợi.", V9 + " · bàn ăn", { g: "kiennhan" }),
  M("Câu “Em sẽ giữ gìn nó thật sạch sẽ và em rất yêu quý nó.” thuộc phần nào?", "Tình cảm", ["Ích lợi", "Đặc điểm", "Tên đồ vật"], "Có tình cảm (yêu quý) và việc làm giữ gìn.", V9 + " · bàn ăn", { g: "kiennhan" }),
  M("Muốn phần ĐẶC ĐIỂM của bàn ăn đầy đủ hơn, em nên hỏi thêm?", "Bàn dài bao nhiêu, làm bằng gì, màu gì, có mấy ghế?", ["Bàn ăn đắt hay rẻ?", "Nhà hàng xóm có bàn ăn không?", "Hôm nay nấu món gì?"], "Hỏi về kích thước, chất liệu, màu, số ghế để đặc điểm cụ thể.", NEW + "kỹ thuật hỏi", { g: "kiennhan", t: "cuthe" }),
  M("Câu nào nêu đặc điểm CỤ THỂ hơn?", "Bàn ăn nhà em làm bằng gỗ, dài hai mét, có sáu cái ghế.", ["Bàn ăn nhà em rất đẹp.", "Bàn ăn nhà em tốt lắm.", "Bàn ăn nhà em hay."], "Gỗ, hai mét, sáu cái ghế là chi tiết thật.", NEW + "cụ thể hóa", { g: "kiennhan", t: "cuthe" }),
  M("Câu nào nêu đặc điểm CỤ THỂ hơn (nồi cơm điện)?", "Nồi cơm điện nhà em màu trắng, có nắp tròn và một nút bấm đỏ.", ["Nồi cơm điện nhà em đẹp lắm.", "Nồi cơm điện nhà em hay.", "Nồi cơm điện nhà em dùng được."], "Màu trắng, nắp tròn, nút bấm đỏ giúp người đọc hình dung.", NEW + "cụ thể hóa", { g: "kiennhan", t: "cuthe" }),
  M("Câu nào thuộc phần TỪ ĐÂU MÀ CÓ?", "Bố mẹ mua tặng em vào sinh nhật năm ngoái.", ["Gấu bông rất mềm và to.", "Em ôm gấu bông khi đi ngủ.", "Em rất yêu gấu bông."], "Nói ai mua/ai tặng/khi nào.", NEW + "phân biệt phần", { g: "kiennhan" }),
  M("Câu nào thuộc phần ÍCH LỢI (quạt máy)?", "Quạt máy giúp cả nhà mát mẻ vào mùa hè.", ["Quạt máy màu xanh có ba cánh.", "Bà ngoại mua quạt máy cho nhà em.", "Em rất thích quạt máy."], "Giúp gia đình thế nào → ích lợi.", NEW + "phân biệt phần", { g: "kiennhan" }),
  M("Sắp xếp thành đoạn văn: (A) Em rất yêu gấu bông. (B) Đây là con gấu bông của em. (C) Bố tặng em nhân dịp sinh nhật. (D) Gấu bông màu nâu, rất mềm. (E) Gấu bông cùng em ngủ mỗi tối.", "B – D – C – E – A", ["B – C – D – A – E", "A – B – C – D – E", "D – B – E – C – A"], "Tên (B) → đặc điểm (D) → từ đâu mà có (C) → ích lợi (E) → tình cảm (A).", NEW + "sắp xếp ý", { g: "kiennhan" }),
  M("Câu nào hợp phần TÌNH CẢM nhất?", "Em sẽ giữ gìn nó cẩn thận vì ông bà đã mua cho em.", ["Nó nặng ba ki-lô-gam.", "Nó có bốn chân.", "Nó ở trong phòng khách."], "Nói cảm xúc và việc em sẽ làm.", NEW + "phân biệt phần", { g: "kiennhan" }),
  M("Câu nào KHÔNG thuộc dàn ý giới thiệu đồ vật?", "Hôm qua trời mưa to cả ngày.", ["Nó màu nâu, to và mềm.", "Bố mua tặng em.", "Em rất yêu quý nó."], "Câu về trời mưa không nói gì về đồ vật.", NEW + "đúng/sai ý", { g: "kiennhan" }),
  M(NEW + "Câu nào KHÔNG nêu đặc điểm của chiếc bàn ăn?", "Bố mẹ ngồi ăn cơm cùng em mỗi tối.", ["Bàn ăn làm bằng gỗ.", "Bàn ăn có sáu cái ghế.", "Bàn ăn màu nâu, mặt bàn phẳng."], "“Ngồi ăn cơm” là việc làm. Ba câu kia nói bàn trông thế nào.", NEW + "phân biệt phần", { g: "kiennhan", t: "cuthe" }),
  M(NEW + "Câu nào thuộc phần ÍCH LỢI (tủ lạnh)?", "Tủ lạnh giúp cả nhà giữ thức ăn tươi lâu.", ["Tủ lạnh màu trắng, cao bằng em.", "Cô mua tủ lạnh vào dịp Tết.", "Em rất thích mở tủ lạnh."], "Giúp cả nhà làm gì → ích lợi.", NEW + "phân biệt phần", { g: "kiennhan" }),
  W("VIẾT: Giới thiệu một đồ chơi hoặc đồ dùng trong gia đình con (gấu bông, ô tô đồ chơi, nồi cơm điện, quạt máy…) theo 5 phần.", {
    ref: V9 + " · viết đoạn", svg: MIND9,
    think: "Bàn ăn nhà Bool đã viết thế này: tên – dài, có tấm kính – ông bà mua – cho nhà có chỗ ăn – giữ gìn. Bây giờ con chọn đồ vật khác và hỏi 5 câu. Thử đưa thêm 1 chi tiết nhìn thấy (màu, to nhỏ, chất liệu) và 1 chi tiết về cảm xúc.",
    steps: [
      { lab: "Tên đồ vật", ask: "Con giới thiệu cái gì?", ex: "Đây là chiếc bàn ăn của gia đình em.", ph: "Đây là …" },
      { lab: "Đặc điểm", ask: "To nhỏ, màu, chất liệu, có gì đặc biệt?", ex: "Bàn rất dài, làm bằng gỗ và có một tấm kính ở trên.", ph: "Nó … , màu … , làm bằng …" },
      { lab: "Từ đâu mà có", ask: "Ai mua/tặng/làm ra? Từ khi nào?", ex: "Ông bà đã mua bàn cho nhà em.", ph: "… mua/tặng nó cho em." },
      { lab: "Ích lợi", ask: "Nó giúp gia đình làm gì?", ex: "Bàn giúp cả nhà có chỗ ngồi ăn cơm.", ph: "Nó giúp …" },
      { lab: "Tình cảm", ask: "Em thấy thế nào? Em sẽ làm gì?", ex: "Em rất yêu quý bàn nên giữ gìn sạch sẽ.", ph: "Em … nên em sẽ …" }
    ],
    model: "Đây là con gấu bông của em. Gấu có bộ lông màu nâu, rất mềm và to bằng chiếc gối. Bố đã tặng em nhân dịp sinh nhật bảy tuổi. Gấu bông cùng em ngủ mỗi tối nên em thấy thật ấm áp. Em rất yêu quý và sẽ giữ gấu bông thật sạch sẽ.",
    checks: ["Có TÊN đồ vật", "Đặc điểm có ít nhất 2 chi tiết cụ thể", "Có nói TỪ ĐÂU MÀ CÓ", "Có ÍCH LỢI", "Có TÌNH CẢM; viết hoa đầu câu, có dấu chấm cuối câu"]
  })
];
const CH5 = chang({ id: "c5", name: "Xưởng Đồ Dùng Nhà Em", short: "Tuần 9 · Viết", date: "Tuần 9 · phiếu Ôn tập giữa kì 1 (giới thiệu đồ dùng gia đình)", color: "#5eead4", icon: "crown",
  blurb: "Học cách lập dàn ý 5 phần cho đoạn giới thiệu đồ chơi / đồ dùng gia đình (theo bài “bàn ăn” của phiếu), cách hỏi để mỗi phần có chi tiết cụ thể, rồi tự viết và tự chấm.",
  teach: { title: "5 câu hỏi tạo dàn ý giới thiệu đồ dùng gia đình", text: "1. ĐÂY LÀ CÁI GÌ? (tên)\n2. TRÔNG THẾ NÀO? (to nhỏ, màu, chất liệu — kể thêm một chi tiết nhìn thấy)\n3. TỪ ĐÂU MÀ CÓ? (ai mua / tặng / làm ra, khi nào)\n4. ÍCH LỢI GÌ? (giúp cả nhà làm gì)\n5. EM THẤY THẾ NÀO? (cảm xúc, việc em sẽ giữ gìn)\nMỗi câu trả lời thành 1–2 câu. Đọc lại: câu nào chỉ có “đẹp, tốt, hay” thì hỏi thêm “đẹp ở chỗ nào?”.", svg: MIND9 },
  secs: [["Hiểu dàn ý và cách hỏi", A5.slice(0, 15), false], ["Tự viết đoạn văn", A5.slice(15), false]] });

// =====================================================================
// CHẶNG 6 — TỔNG HỢP TUẦN 8-9 (toàn đề mới)
// =====================================================================
const LAMP = "Chiếc đèn bàn của Lan có thân màu hồng, chụp đèn hình chiếc nón nhỏ. Tối nào, Lan cũng bật đèn để làm bài. Ánh đèn vàng ấm áp, soi sáng cả góc học tập. Lan rất yêu quý chiếc đèn nên luôn lau bụi cho nó.";
const SL = (q, right, wrongs, why, ref, x) => M(q, right, wrongs, why, ref, Object.assign({ ctx: LAMP, g: "tinhmat" }, x || {}));
const A6 = [
  SL(NEW + "Chiếc đèn bàn của Lan có màu gì?", "hồng", ["vàng", "xanh", "trắng"], "“Thân màu hồng” (ánh đèn mới màu vàng).", NEW + "đọc hiểu"),
  SL(NEW + "Chụp đèn có hình gì?", "hình chiếc nón nhỏ", ["hình quả bóng", "hình ngôi sao", "hình trái tim"], "Câu đầu: “chụp đèn hình chiếc nón nhỏ”.", NEW + "đọc hiểu"),
  SL(NEW + "Từ nào trong bài chỉ ĐẶC ĐIỂM của ánh đèn?", "ấm áp", ["bật", "lau", "góc học tập"], "Ánh đèn vàng ấm áp. Bật, lau: hoạt động; góc học tập: sự vật.", NEW + "từ loại", { t: "sotu" }),
  SL(NEW + "Câu nào trong bài là câu nêu HOẠT ĐỘNG?", "Tối nào, Lan cũng bật đèn để làm bài.", ["Chiếc đèn bàn của Lan có thân màu hồng.", "Ánh đèn vàng ấm áp.", "Lan rất yêu quý chiếc đèn."], "“Bật đèn để làm bài” là việc Lan làm.", NEW + "kiểu câu", { g: "kiennhan" }),
  SL(NEW + "Vì sao Lan luôn lau bụi cho đèn?", "Vì Lan rất yêu quý chiếc đèn.", ["Vì đèn bị hỏng.", "Vì mẹ bảo Lan lau."], "Câu cuối bài.", NEW + "đọc hiểu"),
  M(NEW + "Xếp 10 từ: bút mực, rực rỡ, thước kẻ, tô màu, xanh mướt, hộp bút, kẻ, nhẵn bóng, cặp sách, đo. Nhóm SỰ VẬT gồm đúng:", "bút mực, thước kẻ, hộp bút, cặp sách", ["bút mực, rực rỡ, thước kẻ, hộp bút", "tô màu, kẻ, đo, thước kẻ", "bút mực, thước kẻ, hộp bút"], "Sự vật: bút mực, thước kẻ, hộp bút, cặp sách (4 từ). Hoạt động: tô màu, kẻ, đo. Đặc điểm: rực rỡ, xanh mướt, nhẵn bóng. 4 + 3 + 3 = 10 từ.", NEW + "soát lại nhóm", { g: "kiennhan", t: "sot" }),
  M(NEW + "Cùng 10 từ trên, nhóm HOẠT ĐỘNG gồm đúng:", "tô màu, kẻ, đo", ["tô màu, kẻ, đo, nhẵn bóng", "rực rỡ, xanh mướt, nhẵn bóng", "tô màu, kẻ"], "Hoạt động: tô màu, kẻ, đo (đủ 3 từ).", NEW + "soát lại nhóm", { g: "kiennhan", t: "sot" }),
  M(NEW + "Câu nào là CÂU GIỚI THIỆU về chiếc cặp sách?", "Đây là chiếc cặp sách của em.", ["Chiếc cặp sách rất nặng.", "Em đeo cặp đến trường.", "Cặp sách có hai ngăn."], "“Đây là …” giới thiệu đồ vật.", NEW + "kiểu câu", { g: "kiennhan", t: "gt" }),
  M(NEW + "Câu nào là CÂU GIỚI THIỆU về bà ngoại?", "Bà ngoại là người nấu ăn ngon nhất nhà em.", ["Bà ngoại đang nấu cơm.", "Bà ngoại rất hiền.", "Bà ngoại có mái tóc bạc."], "Dạng “Bà ngoại là …” giới thiệu người.", NEW + "kiểu câu", { g: "kiennhan", t: "gt" }),
  F(NEW + "Điền n hay ng rồi gõ cả từ: lặ___ lẽ (im lặng, ít nói).", "lặng lẽ", "lặng lẽ: lặng kết thúc bằng ng.", NEW + "chính tả n/ng", { t: "nng", hint: "n hay ng ở cuối tiếng đầu?" }),
  F(NEW + "Điền n hay ng rồi gõ cả từ: gọn gà___ (xếp ngăn nắp).", "gọn gàng", "gọn gàng: gàng kết thúc bằng ng.", NEW + "chính tả n/ng", { t: "nng", hint: "n hay ng ở cuối tiếng thứ hai?" }),
  F(NEW + "Điền n hay ng rồi gõ cả từ: vâ___ lời (nghe lời).", "vâng lời", "vâng lời: vâng kết thúc bằng ng.", NEW + "chính tả n/ng", { t: "nng", hint: "n hay ng?" }),
  D(NEW + "Mẹ hỏi: “Con đã đánh răng chưa …”", 1, "Câu hỏi (…chưa) → dấu chấm hỏi.", NEW + "dấu câu", { t: "hoi" }),
  D(NEW + "Gió bấc là dấu hiệu của mùa đông …", 0, "Câu kể → dấu chấm (đây là câu bị dùng sai dấu chấm hỏi trong phiếu).", NEW + "dấu câu", { t: "hoi" }),
  M(NEW + "Từ nào KHÔNG thể điền: “Quyển truyện là người bạn … của em.”", "cao vút", ["thân thiết", "hiền lành", "thân thương"], "Không nói “bạn cao vút”.", NEW + "điền từ", { g: "kiennhan" }),
  M(NEW + "Khi viết đoạn tả đồ vật, “Nó được xếp như thế nào?” là câu hỏi giúp viết phần nào?", "Đặc điểm", ["Tên", "Tình cảm", "Công dụng"], "Cách xếp là điều nhìn thấy → đặc điểm.", NEW + "dàn ý", { g: "kiennhan", t: "cuthe" }),
  W("VIẾT (thử thách tổng hợp): Giới thiệu chiếc đèn bàn / quyển truyện / hộp bút của con trong 4–5 câu theo dàn ý đã học.", {
    ref: NEW + "viết đoạn", svg: VV.pics([["💡", "đèn bàn"], ["📚", "quyển truyện"], ["🗃️", "hộp bút"]]),
    think: "Chọn một đồ vật con quen thuộc. Hỏi: là gì? trông thế nào (liệt kê)? từ đâu mà có / giúp gì? em thấy sao? Mỗi câu trả lời = 1 câu văn đủ chủ ngữ + vị ngữ.",
    steps: [
      { lab: "Tên", ask: "Đồ vật con chọn là gì?", ex: "Đây là chiếc đèn bàn của em.", ph: "Đây là …" },
      { lab: "Đặc điểm", ask: "Màu, hình, to nhỏ, chất liệu?", ex: "Đèn có thân màu hồng, chụp đèn hình chiếc nón.", ph: "… màu … , hình …" },
      { lab: "Từ đâu mà có / dùng khi nào", ask: "Ai tặng / em dùng lúc nào?", ex: "Mẹ mua cho em và em bật đèn mỗi tối.", ph: "… mua/tặng … ; em dùng khi …" },
      { lab: "Ích lợi", ask: "Nó giúp em làm gì?", ex: "Đèn soi sáng để em làm bài.", ph: "Nó giúp em …" },
      { lab: "Tình cảm", ask: "Em thấy thế nào? Giữ gìn ra sao?", ex: "Em rất yêu quý đèn nên luôn lau bụi.", ph: "Em … nên em …" }
    ],
    model: "Đây là quyển truyện tranh của em. Bìa truyện màu cam, có hình chú thỏ đang chạy. Chị Hà tặng em nhân dịp em đạt điểm tốt. Truyện giúp em biết thêm nhiều điều thú vị. Em rất yêu quý quyển truyện nên luôn cất vào giá sách.",
    checks: ["Có TÊN đồ vật", "Đặc điểm có ít nhất 2 chi tiết cụ thể", "Có nói từ đâu mà có hoặc dùng khi nào", "Có ÍCH LỢI/công dụng", "Có TÌNH CẢM; viết hoa đầu câu, có dấu chấm cuối câu"]
  })
];
const CH6 = chang({ id: "c6", name: "Tiệm Tổng Hợp", short: "Tuần 8-9 · Tổng hợp", date: "Tuần 8 + 9 · toàn đề mới", color: "#ff3fa4", icon: "crown",
  blurb: "Đề mới trộn kiến thức hai tuần: đọc hiểu đoạn về chiếc đèn bàn, xếp từ vào nhóm (nhớ đếm đủ), câu giới thiệu / hoạt động, chính tả n/ng, dấu chấm và chấm hỏi, và một bài viết đoạn.",
  teach: GT_TEACH, secs: [["Đề mới tổng hợp tuần 8-9", A6, false]] });

const CHANGS = [CH1, CH2, CH3, CH4, CH5, CH6];
