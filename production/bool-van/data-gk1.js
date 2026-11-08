// DỮ LIỆU GAME "Giỏ Than Kỳ Diệu — Ôn tập giữa kì I Tiếng Việt" (Bool, lớp 2CI3). Khung dùng chung: index.html + van-visuals.js + van-core.js.
// NGUỒN: Bài khảo sát chất lượng giữa học kì I môn Tiếng Việt (Bool: 9,5/10; mất 0,5đ câu 8) — 2 ảnh trong folder "Văn-Tiếng Việt/2. Giữa Kỳ 1"
//        + các lỗi/ý đã gặp ở phiếu tuần 6-9 (câu giới thiệu, dấu chấm hỏi, sót từ khi xếp nhóm, đặc điểm chung chung).
//   Snapshot: raw/bool/2026-11-08-tieng-viet-tuan6-9-giua-ky1-drive-snapshot.md
// Chặng 1-3 = gõ lại ĐỀ THẬT (câu 1–5 · 6–8 · 9–10) + câu mới; chặng 4 nhắm lỗi; chặng 5 viết; chặng 6 = thi thử lần 2 (đề mới, thang 10).
const GAME = {
  key: "bool.van.gk1.v1", title: "Giỏ Than Kỳ Diệu", sub: "Tiếng Việt giữa kì I · Bool · ôn lại đề thi + thi thử lần 2",
  copyName: "GIO THAN KY DIEU (Bool, Tieng Viet giua ki I)",
  need: { gt: 5, hoi: 3, sot: 3, cuthe: 3 }
};
const DT = "Bài khảo sát giữa kì I";
const NEW = "Đề mới · ";
const KC = ["câu giới thiệu", "câu nêu hoạt động", "câu nêu đặc điểm"];
const KIEU = (s, i, why, ref, x) => Object.assign({ k: "mc", g: "kiennhan", max: 1, q: `“${s}” thuộc kiểu câu nào?`, o: KC.slice(), c: i, why, ref, t: i === 0 ? "gt" : undefined }, x || {});
const STORY = "Câu chuyện về cuốn sách và giỏ đựng than\nCó một cậu bé sống cùng với ông. Hằng ngày, ông thường dậy sớm đọc sách. Cậu bé cũng bắt chước ông, đọc sách mỗi ngày.\nMột lần, cậu hỏi:\n- Cháu cũng đọc sách như ông nhưng gấp sách vào cháu lại quên ngay. Đọc sách có gì tốt mà ông đọc thường xuyên thế ạ?\nÔng nói:\n- Cháu mang cái giỏ đựng than này ra sông và mang về cho ông một giỏ đầy nước nhé!\nCậu bé làm theo lời ông. Nhưng toàn bộ nước đã chảy ra hết trước khi cậu về. Cậu chạy đi chạy lại rất nhiều lần. Một lát sau, cậu nói:\n- Không thể đựng nước vào giỏ được ông ạ.\nÔng cười bảo:\n- Cháu nhìn vào chiếc giỏ xem.\nCậu bé nhìn vào giỏ. Cái giỏ than đen bẩn đã được nước làm cho sạch sẽ. Ông nhẹ nhàng nói:\n- Đó là những gì diễn ra khi cháu đọc sách đấy. Có thể cháu không hiểu hoặc không nhớ hết mọi thứ nhưng khi đọc sách, sách sẽ thay đổi cháu từ bên trong tâm hồn, như nước đã làm sạch giỏ than kia.\n(Theo Hạt giống tâm hồn)";
const SG = (q, right, wrongs, why, ref, x) => M(q, right, wrongs, why, ref, Object.assign({ ctx: STORY, g: "tinhmat" }, x || {}));
const GT_TEACH = { title: "Phân biệt 3 kiểu câu — chỗ Bool mất 0,5 điểm", text: "• CÂU GIỚI THIỆU: “X LÀ Y” — nói X là ai/cái gì. Ví dụ: Sách là kho tàng tri thức của nhân loại.\n• CÂU NÊU ĐẶC ĐIỂM: nói X THẾ NÀO. Ví dụ: Cuốn sách rất hay và có nhiều kiến thức bổ ích.\n• CÂU NÊU HOẠT ĐỘNG: nói X LÀM GÌ. Ví dụ: Cậu bé chạy đi chạy lại.\nTrong đề, “Cuốn sách rất hay và có nhiều kiến thức bổ ích” chỉ khen sách THẾ NÀO → câu nêu đặc điểm, KHÔNG phải câu giới thiệu. Mẹo: thay “là” bằng “chính là” — nghe đúng nghĩa thì đó là câu giới thiệu.", svg: VV.pics([["👋", "X là Y", "giới thiệu"], ["🌸", "X thế nào", "đặc điểm"], ["⚽", "X làm gì", "hoạt động"]], { cw: 112 }) };

// =====================================================================
// CHẶNG 1 — ĐỌC HIỂU "Giỏ đựng than" (đề thật câu 1–5)
// =====================================================================
const A1 = [
  SG("Ông bảo cậu bé mang giỏ đựng than ra sông làm gì?", "Mang về một giỏ đầy nước", ["Làm sạch giỏ đựng than", "Nhìn rõ chiếc giỏ đen bẩn"], "Ông nói: “mang về cho ông một giỏ đầy nước nhé!”", DT + " · câu 1 (0,5đ)"),
  SG("Sau lời giải thích của ông, cậu bé rút ra được điều gì khi chạy đi chạy lại múc nước vào giỏ nhiều lần?", "Nước có thể làm sạch giỏ than đen bẩn", ["Có thể đựng nước vào giỏ được", "Giỏ không chỉ đựng than mà còn đựng cả nước"], "Cậu bé nhìn vào giỏ: giỏ than đen bẩn đã được nước làm cho sạch sẽ.", DT + " · câu 2 (0,5đ)"),
  M("Nối cột A với cột B: “1. Nước” → …", "c. làm sạch giỏ than.", ["a. làm thay đổi từ bên trong tâm hồn.", "b. để đựng than, không thể đựng nước."], "Nước làm sạch giỏ than đen bẩn.", DT + " · câu 3 (0,75đ)", { g: "tinhmat", ctx: STORY }),
  M("Nối cột A với cột B: “2. Sách” → …", "a. làm thay đổi từ bên trong tâm hồn.", ["b. để đựng than, không thể đựng nước.", "c. làm sạch giỏ than."], "Ông nói: “sách sẽ thay đổi cháu từ bên trong tâm hồn”.", DT + " · câu 3 (0,75đ)", { g: "tinhmat", ctx: STORY }),
  M("Nối cột A với cột B: “3. Giỏ” → …", "b. để đựng than, không thể đựng nước.", ["a. làm thay đổi từ bên trong tâm hồn.", "c. làm sạch giỏ than."], "Giỏ dùng để đựng than; cậu bé nói không thể đựng nước vào giỏ.", DT + " · câu 3 (0,75đ)", { g: "tinhmat", ctx: STORY }),
  SG("Câu chuyện khuyên chúng ta điều gì?", "Nên đọc sách thường xuyên", ["Nên dùng giỏ để đựng than", "Nên dùng nước để làm sạch giỏ than"], "Ý nghĩa: đọc sách thường xuyên sẽ thay đổi mình từ bên trong, dù không nhớ hết.", DT + " · câu 4 (0,5đ)"),
  M("Viết một câu nêu tác dụng của việc đọc sách đối với em. Câu nào đúng yêu cầu?", "Cuốn sách giúp em học được nhiều kiến thức mới.", ["Cuốn sách đặt trên bàn học.", "Em mua cuốn sách ở hiệu sách.", "Cuốn sách có bìa màu xanh."], "Tác dụng = sách GIÚP em làm gì/được gì.", DT + " · câu 5 (1đ)", { g: "kiennhan" }),
  F("Hoàn thành câu nêu tác dụng: Cuốn sách giúp em học được nhiều ____ mới. (2 chữ)", ["kiến thức"], "Cuốn sách giúp em học được nhiều kiến thức mới.", DT + " · câu 5 (1đ)", { hint: "chữ k, nghĩa là điều em biết thêm" })
];
const B1 = [
  SG(NEW + "Vì sao cậu bé chạy đi chạy lại rất nhiều lần?", "Vì nước chảy ra hết trước khi cậu về đến chỗ ông.", ["Vì cậu bé thích chạy.", "Vì cậu bé muốn tắm sông."], "Giỏ than có nhiều lỗ nên nước chảy hết.", NEW + "đọc hiểu"),
  SG(NEW + "Cậu bé hỏi ông điều gì?", "Đọc sách có gì tốt mà ông đọc thường xuyên?", ["Vì sao ông dậy sớm?", "Ông có thích đi sông không?"], "Cậu bé hỏi “Đọc sách có gì tốt mà ông đọc thường xuyên thế ạ?”", NEW + "đọc hiểu"),
  SG(NEW + "Từ nào chỉ ĐẶC ĐIỂM của chiếc giỏ than lúc đầu?", "đen bẩn", ["đựng", "chảy ra", "sông"], "“Cái giỏ than đen bẩn”. Đựng, chảy ra: hoạt động; sông: sự vật.", NEW + "từ loại", { t: "sotu", g: "kiennhan" }),
  SG(NEW + "“Cậu bé chạy đi chạy lại.” Từ chỉ HOẠT ĐỘNG là:", "chạy", ["cậu bé", "nhiều lần", "đen bẩn"], "Chạy là việc cậu bé làm.", NEW + "từ loại", { t: "sotu", g: "kiennhan" }),
  SG(NEW + "Sau khi được nước làm sạch, chiếc giỏ than thế nào?", "sạch sẽ", ["nặng nề", "trống rỗng", "đen bẩn"], "“Cái giỏ than đen bẩn đã được nước làm cho sạch sẽ.”", NEW + "đọc hiểu"),
  SG(NEW + "Ông ví sách giống điều gì?", "Giống như nước làm sạch giỏ than: thay đổi con người từ bên trong.", ["Giống như giỏ đựng than.", "Giống như dòng sông chảy nhanh."], "Câu cuối của ông.", NEW + "đọc hiểu"),
  SG(NEW + "Trong câu chuyện, có mấy nhân vật chính?", "Hai: cậu bé và ông", ["Một: chỉ có cậu bé", "Ba: cậu bé, ông và bà", "Bốn: cậu bé, ông, bà và mẹ"], "Chỉ có cậu bé và ông.", NEW + "đọc hiểu")
];
const CH1 = chang({ id: "c1", name: "Giỏ Đựng Than", short: "Đọc hiểu", date: "Giữa kì I · câu 1–5 (đọc hiểu)", color: "#ff3fa4", icon: "gem",
  blurb: "Đọc lại truyện “Câu chuyện về cuốn sách và giỏ đựng than” và làm đúng như đề thật: ông bảo cậu bé làm gì, cậu rút ra điều gì, nối cột A với B, lời khuyên, viết câu nêu tác dụng của việc đọc sách. Rồi 7 câu đọc hiểu mới.",
  secs: [["Giống đề thật (câu 1–5)", A1, true], ["Đề mới: đọc hiểu", B1, false]] });

// =====================================================================
// CHẶNG 2 — TỪ NGỮ & KIỂU CÂU (đề thật câu 6–8)
// =====================================================================
const W9 = [["học trò", 0, "Học trò là người → sự vật."], ["mềm mịn", 2, "Mềm mịn nói đồ vật thế nào → đặc điểm."], ["sạch sẽ", 2, "Sạch sẽ nói thế nào → đặc điểm."], ["chăm sóc", 1, "Chăm sóc là việc làm → hoạt động."], ["bó đũa", 0, "Bó đũa là đồ vật → sự vật."], ["lật giở", 1, "Lật giở là việc làm → hoạt động."], ["chuông gió", 0, "Chuông gió là đồ vật → sự vật."], ["hồng hào", 2, "Hồng hào nói màu da/ khuôn mặt → đặc điểm."], ["cất giữ", 1, "Cất giữ là việc làm → hoạt động."]];
const A2 = [
  ...W9.map(w => LOAI(w[0], w[1], w[2], DT + " · câu 6 (1,5đ)")),
  M("Câu nào đặt đúng với từ chỉ đặc điểm “mềm mịn”?", "Chiếc gối của em rất mềm mịn.", ["Em mềm mịn chiếc gối.", "Mềm mịn gối của em.", "Gối em mềm mịn nhà."], "Câu đủ chủ ngữ (chiếc gối) + từ chỉ đặc điểm.", DT + " · câu 7 (0,75đ)", { g: "kiennhan" }),
  M("Câu nào dưới đây thuộc kiểu CÂU NÊU GIỚI THIỆU?", "Sách là kho tàng tri thức của nhân loại.", ["Giỏ than thật là đen bẩn.", "Cuốn sách rất hay và có nhiều kiến thức bổ ích."], "Câu giới thiệu dạng “X là Y”: Sách LÀ kho tàng tri thức. Hai câu còn lại nêu đặc điểm (đen bẩn / rất hay, nhiều kiến thức bổ ích).", DT + " · câu 8 (0,5đ)", { g: "kiennhan", t: "gt" })
];
const B2 = [
  KIEU(NEW + "Cuốn sách rất hay và có nhiều kiến thức bổ ích.", 2, "Câu chỉ nói cuốn sách THẾ NÀO (rất hay, nhiều kiến thức) → nêu đặc điểm.", NEW + "kiểu câu"),
  KIEU(NEW + "Sách là kho tàng tri thức của nhân loại.", 0, "Dạng “Sách LÀ …” giới thiệu sách là gì → câu giới thiệu.", NEW + "kiểu câu"),
  KIEU(NEW + "Giỏ than thật là đen bẩn.", 2, "Dù có chữ “là”, câu nói giỏ than THẾ NÀO (đen bẩn) → nêu đặc điểm; “thật là” chỉ nhấn mạnh.", NEW + "kiểu câu"),
  KIEU(NEW + "Cậu bé chạy đi chạy lại rất nhiều lần.", 1, "Nói cậu bé LÀM GÌ → nêu hoạt động.", NEW + "kiểu câu"),
  M(NEW + "Câu nào là CÂU GIỚI THIỆU về cuốn truyện?", "Cuốn truyện này là món quà của chị em.", ["Cuốn truyện này rất hay.", "Em đọc truyện mỗi tối.", "Cuốn truyện có nhiều tranh đẹp."], "Có dạng “Cuốn truyện này là …” → giới thiệu.", NEW + "kiểu câu", { g: "kiennhan", t: "gt" })
];
const CH2 = chang({ id: "c2", name: "Phân Loại Từ Và Kiểu Câu", short: "Từ ngữ & câu", date: "Giữa kì I · câu 6–8", color: "#6ec6ff", icon: "star",
  blurb: "Gõ lại đúng đề thật: xếp 9 từ vào sự vật / hoạt động / đặc điểm, đặt câu với “mềm mịn”, và câu 8 — chỗ Bool mất 0,5 điểm. Rồi 5 câu luyện phân biệt kiểu câu.",
  teach: GT_TEACH, secs: [["Giống đề thật (câu 6–8)", A2, true], ["Đề mới: kiểu câu", B2, false]] });

// =====================================================================
// CHẶNG 3 — DẤU CÂU & CHÍNH TẢ (đề thật câu 9–10)
// =====================================================================
const AN = "Sáng Chủ nhật, An xin mẹ cho đi hiệu sách mua đồ dùng học tập (1) Mẹ hỏi An:\n- Con cần mua những đồ dùng gì (2)\nAn nhanh nhảu:\n- Con cần mua bút màu, thước kẻ và gọt bút chì ạ (3)\n- Còn gì nữa không (4) Mẹ thấy bút chì của con cũng ngắn lắm rồi (5) - Mẹ nói.\nAn vui vẻ:\n- Con cảm ơn mẹ nhưng chiếc bút chì đó vẫn dùng được thêm ạ (6) Con rất thích nó (7)";
const DA = (n, q, i, why) => D(q, i, why, DT + " · câu 9 (2đ) ô " + n, { ctx: AN, t: "hoi" });
const A3 = [
  DA(1, "Ô (1): “… mua đồ dùng học tập …”", 0, "Câu kể → dấu chấm."),
  DA(2, "Ô (2): “Con cần mua những đồ dùng gì …”", 1, "Mẹ HỎI → dấu chấm hỏi."),
  DA(3, "Ô (3): “… thước kẻ và gọt bút chì ạ …”", 0, "An trả lời, kể → dấu chấm."),
  DA(4, "Ô (4): “Còn gì nữa không …”", 1, "Câu hỏi (…không) → dấu chấm hỏi."),
  DA(5, "Ô (5): “Mẹ thấy bút chì của con cũng ngắn lắm rồi …”", 0, "Câu kể → dấu chấm."),
  DA(6, "Ô (6): “… chiếc bút chì đó vẫn dùng được thêm ạ …”", 0, "Câu kể → dấu chấm (chữ “ạ” chỉ là lời lễ phép)."),
  DA(7, "Ô (7): “Con rất thích nó …”", 0, "Câu kể → dấu chấm."),
  F("Điền s hay x rồi gõ cả từ: dòng ___uối (nước chảy từ núi).", "dòng suối", "dòng suối viết s.", DT + " · câu 10a (2đ)", { hint: "s hay x? Gõ cả hai tiếng" }),
  F("Điền s hay x rồi gõ cả từ: máy xay ___inh tố (làm nước ép).", "máy xay sinh tố", "sinh tố viết s.", DT + " · câu 10a (2đ)", { hint: "s hay x? Gõ cả cụm" }),
  F("Điền s hay x rồi gõ cả từ: ___ôn ___ao (nhiều tiếng ồn).", "xôn xao", "xôn xao: cả hai viết x.", DT + " · câu 10a (2đ)", { hint: "s hay x? Gõ cả hai tiếng" }),
  F("Điền s hay x rồi gõ cả từ: nước chảy ___iết (chảy rất mạnh).", "xiết", "xiết viết x (nước chảy xiết).", DT + " · câu 10a (2đ)", { hint: "s hay x?" }),
  F("Ghép các tiếng: chong + chóng → viết thành một từ đúng chính tả.", "chong chóng", "chong chóng: món đồ chơi quay nhờ gió.", DT + " · câu 10b (2đ)", { hint: "2 tiếng, đều bắt đầu bằng ch" }),
  F("Ghép các tiếng: chải + tóc → viết thành một cụm đúng chính tả.", "chải tóc", "chải tóc: dùng lược chải cho tóc gọn.", DT + " · câu 10b (2đ)", { hint: "ch" }),
  F("Ghép các tiếng: trong + suốt → viết thành một từ đúng chính tả.", "trong suốt", "trong suốt: nhìn xuyên qua được.", DT + " · câu 10b (2đ)", { hint: "tr + s" }),
  F("Ghép các tiếng: trải + qua → viết thành một từ đúng chính tả.", "trải qua", "trải qua: đã từng đi qua, từng sống qua.", DT + " · câu 10b (2đ)", { hint: "tr + q" })
];
const B3 = [
  M(NEW + "Chọn chữ đúng điền vào chỗ trống: ___ chiếu (rải tấm chiếu ra sàn)", "trải", ["chải", "trảy"], "Trải chiếu (tr). “Chải” dùng với tóc, lông.", NEW + "chính tả tr/ch", { g: "canthan" }),
  M(NEW + "Chọn chữ đúng điền vào chỗ trống: ___ đầu (làm cho tóc gọn)", "chải", ["trải", "chãi"], "Chải đầu (ch).", NEW + "chính tả tr/ch", { g: "canthan" }),
  D(NEW + "Điền dấu câu: “Con đã làm xong bài tập chưa …”", 1, "Câu hỏi → dấu chấm hỏi.", NEW + "dấu câu", { t: "hoi" })
];
const CH3 = chang({ id: "c3", name: "Dấu Câu Và Chính Tả", short: "Dấu câu & chính tả", date: "Giữa kì I · câu 9–10", color: "#ffd166", icon: "gem",
  blurb: "Đúng đề thật: điền 7 ô dấu chấm / chấm hỏi trong truyện “An đi mua đồ dùng học tập”, điền s hay x, ghép tiếng thành từ đúng chính tả (chong chóng, chải tóc, trong suốt, trải qua). Rồi 3 câu mới.",
  secs: [["Giống đề thật (câu 9–10)", A3, true], ["Đề mới: tr/ch và dấu hỏi", B3, false]] });

// =====================================================================
// CHẶNG 4 — NHẮM LỖI: kiểu câu, soát nhóm, dấu hỏi
// =====================================================================
const A4 = [
  M("Dấu hiệu GIÚP nhận ra CÂU GIỚI THIỆU là gì?", "Thường có dạng “X là Y” (nói X là ai / cái gì)", ["Câu nào cũng có chữ “rất”", "Câu nào cũng kết thúc bằng dấu chấm hỏi", "Câu nào cũng có tên bạn"], "Câu giới thiệu: X LÀ Y.", NEW + "luật", { g: "kiennhan", t: "gt" }),
  KIEU(NEW + "Mai là bạn cùng bàn của em.", 0, "Giới thiệu Mai là ai (bạn cùng bàn).", NEW + "kiểu câu"),
  KIEU(NEW + "Mai viết chữ rất đẹp.", 2, "Nói Mai (chữ của Mai) thế nào → đặc điểm.", NEW + "kiểu câu"),
  KIEU(NEW + "Mai đang tưới cây ngoài sân.", 1, "Việc Mai đang làm → hoạt động.", NEW + "kiểu câu"),
  KIEU(NEW + "Chiếc thước kẻ là người bạn thân của em.", 0, "Giới thiệu thước kẻ là gì (người bạn thân).", NEW + "kiểu câu"),
  KIEU(NEW + "Quyển truyện này có nhiều tranh màu rực rỡ.", 2, "Nói quyển truyện thế nào → đặc điểm.", NEW + "kiểu câu"),
  KIEU(NEW + "Cuốn từ điển là người thầy thầm lặng của em.", 0, "Giới thiệu cuốn từ điển là gì → giới thiệu.", NEW + "kiểu câu"),
  KIEU(NEW + "Chiếc cặp sách của Nam nặng và chắc chắn.", 2, "Nặng, chắc chắn nói chiếc cặp thế nào → đặc điểm.", NEW + "kiểu câu"),
  D(NEW + "Mẹ hỏi: “Con cần mua thêm gì nữa …”", 1, "Câu hỏi → dấu chấm hỏi.", NEW + "dấu câu", { t: "hoi" }),
  D(NEW + "Mẹ nói bút chì của con ngắn lắm rồi …", 0, "Câu kể → dấu chấm.", NEW + "dấu câu", { t: "hoi" }),
  D(NEW + "Bạn có thích đọc sách không …", 1, "Câu hỏi (…không) → dấu chấm hỏi.", NEW + "dấu câu", { t: "hoi" }),
  M(NEW + "Có 6 từ: lật giở, mềm mịn, học trò, cất giữ, sạch sẽ, bó đũa. Nhóm SỰ VẬT gồm đúng:", "học trò, bó đũa", ["học trò, bó đũa, sạch sẽ", "lật giở, cất giữ", "học trò"], "Sự vật: học trò, bó đũa. Hoạt động: lật giở, cất giữ. Đặc điểm: mềm mịn, sạch sẽ. 2 + 2 + 2 = 6 từ, không thiếu từ nào.", NEW + "soát lại nhóm", { g: "kiennhan", t: "sot" }),
  M(NEW + "Với 6 từ ở câu trên, nhóm ĐẶC ĐIỂM gồm đúng:", "mềm mịn, sạch sẽ", ["mềm mịn, sạch sẽ, bó đũa", "mềm mịn", "lật giở, mềm mịn"], "Đặc điểm: mềm mịn, sạch sẽ (2 từ).", NEW + "soát lại nhóm", { g: "kiennhan", t: "sot" }),
  M(NEW + "Xếp từ: giỏ than, đen bẩn, đọc, sông, sạch sẽ, chạy. Nhóm HOẠT ĐỘNG gồm đúng:", "đọc, chạy", ["đọc, chạy, sông", "đọc", "đen bẩn, đọc, chạy"], "Hoạt động: đọc, chạy. Sự vật: giỏ than, sông. Đặc điểm: đen bẩn, sạch sẽ.", NEW + "soát lại nhóm", { g: "kiennhan", t: "sot" }),
  LOAI("kho tàng", 0, "Kho tàng là tên một vật (nơi chứa) → sự vật.", NEW + "từ loại"),
  LOAI("thay đổi", 1, "Thay đổi là việc làm → hoạt động.", NEW + "từ loại"),
  LOAI("thơm ngon", 2, "Thơm ngon nói đồ ăn thế nào → đặc điểm.", NEW + "từ loại")
];
const CH4 = chang({ id: "c4", name: "Sửa Lỗi Dễ Nhầm", short: "Sửa lỗi", date: "Giữa kì I · nhắm đúng chỗ dễ nhầm", color: "#b98cff", icon: "star",
  blurb: "Chặng chỉ nhắm vào những chỗ dễ sai: câu giới thiệu hay câu nêu đặc điểm, dấu chấm hỏi, và soát lại nhóm từ cho không sót.",
  teach: GT_TEACH, secs: [["Đề mới nhắm lỗi", A4, false]] });

// =====================================================================
// CHẶNG 5 — XƯỞNG VIẾT (ôn dàn ý đoạn văn)
// =====================================================================
const MIND = VV.mind("Giới thiệu một đồ vật / sách", [["1 · Tên", "Mình giới thiệu\ncái gì?"], ["2 · Đặc điểm", "Trông thế nào?\nmàu, hình, to – nhỏ"], ["3 · Từ đâu / dùng khi nào", "Ai tặng, mua?\nDùng lúc nào?"], ["4 · Công dụng / ích lợi", "Nó giúp em\nlàm gì?"], ["5 · Tình cảm", "Em thấy thế nào?\nGiữ gìn ra sao?"]], { emoji: "📚" });
const A5 = [
  M("Thứ tự đúng khi lập dàn ý đoạn văn giới thiệu đồ vật là:", "Tên → Đặc điểm → Từ đâu / dùng khi nào → Công dụng → Tình cảm", ["Tình cảm → Tên → Công dụng → Đặc điểm", "Công dụng → Tên → Tình cảm → Đặc điểm", "Đặc điểm → Tình cảm → Tên → Dùng khi nào"], "Đi từ “là gì” đến “trông thế nào”, “từ đâu”, “giúp gì”, cuối cùng nói tình cảm.", NEW + "dàn ý", { svg: MIND, g: "kiennhan" }),
  M("Câu “Cuốn truyện này là quà sinh nhật của chị em.” trả lời câu hỏi nào?", "Từ đâu mà có?", ["Trông thế nào?", "Giúp em làm gì?", "Em thấy thế nào?"], "Ai tặng / nhân dịp nào → nguồn gốc.", NEW + "hỏi–đáp", { g: "kiennhan" }),
  M("Câu “Cuốn truyện giúp em biết thêm nhiều điều thú vị.” thuộc phần nào?", "Công dụng / ích lợi", ["Tên", "Đặc điểm", "Tình cảm"], "Giúp em làm gì/ được gì.", NEW + "hỏi–đáp", { g: "kiennhan" }),
  M("Câu “Em rất yêu quý cuốn truyện và luôn giữ gìn nó.” thuộc phần nào?", "Tình cảm", ["Công dụng", "Đặc điểm", "Tên"], "Có tình cảm và việc em sẽ làm.", NEW + "hỏi–đáp", { g: "kiennhan" }),
  M("Câu “Bìa truyện màu cam, có hình chú thỏ đang chạy.” thuộc phần nào?", "Đặc điểm", ["Công dụng", "Từ đâu mà có", "Tình cảm"], "Màu cam, hình chú thỏ là điều nhìn thấy.", NEW + "hỏi–đáp", { g: "kiennhan" }),
  M("Câu nào nêu đặc điểm CỤ THỂ hơn?", "Quyển sách của em dày hai trăm trang, bìa màu xanh lá.", ["Quyển sách của em đẹp.", "Quyển sách của em hay.", "Quyển sách của em tốt."], "Hai trăm trang, bìa xanh lá là chi tiết thật.", NEW + "cụ thể hóa", { g: "kiennhan", t: "cuthe" }),
  M("Khi tả quyển vở, câu nào nêu đặc điểm CỤ THỂ hơn?", "Quyển vở của em bìa màu vàng, có bốn mươi tám trang kẻ ô li.", ["Quyển vở của em rất đẹp.", "Quyển vở của em tốt.", "Quyển vở của em hay lắm."], "Màu vàng, 48 trang, kẻ ô li.", NEW + "cụ thể hóa", { g: "kiennhan", t: "cuthe" }),
  M("Để phần đặc điểm giàu ý hơn, con nên hỏi thêm câu nào?", "Màu gì? Hình gì? To hay nhỏ? Có mấy cái? Xếp ra sao?", ["Giá bao nhiêu tiền?", "Bạn nào cũng có không?", "Hôm qua trời có mưa không?"], "Hỏi về màu, hình, kích thước, số lượng để liệt kê nhiều chi tiết.", NEW + "kỹ thuật hỏi", { g: "kiennhan", t: "cuthe" }),
  M("Sắp xếp thành đoạn văn: (A) Em luôn giữ nó sạch sẽ. (B) Đây là quyển từ điển của em. (C) Từ điển giúp em tra nghĩa của từ. (D) Bìa từ điển màu đỏ, rất dày.", "B – D – C – A", ["A – B – C – D", "B – C – D – A", "D – B – A – C"], "Tên (B) → đặc điểm (D) → công dụng (C) → tình cảm (A).", NEW + "sắp xếp ý", { g: "kiennhan" }),
  M("Câu nào KHÔNG thuộc đoạn giới thiệu đồ vật?", "Hôm qua em đi xem phim cùng bố.", ["Nó màu hồng và rất mềm.", "Bố mua tặng em.", "Em rất yêu quý nó."], "Câu về xem phim không nói gì về đồ vật.", NEW + "đúng/sai ý", { g: "kiennhan" }),
  M("Câu nào hợp phần TÌNH CẢM nhất?", "Em rất yêu quý nó nên sẽ giữ gìn cẩn thận.", ["Nó nặng hai ki-lô-gam.", "Nó có bốn chân.", "Nó để trong phòng khách."], "Nói cảm xúc và việc em sẽ làm.", NEW + "phân biệt phần", { g: "kiennhan" }),
  M("Khi viết về cuốn sách em thích, câu hỏi nào giúp nghĩ ra LÍ DO thích?", "Em thích phần nào trong sách? Sách cho em biết điều gì thú vị?", ["Sách có bao nhiêu chữ?", "Cô giáo đi giày màu gì?", "Hôm nay thứ mấy?"], "Lí do phải gắn với điều cụ thể trong sách.", NEW + "kỹ thuật hỏi", { g: "kiennhan", t: "cuthe" }),
  M("Phần nào của dàn ý nói “nó giúp gia đình/em làm gì”?", "Công dụng / ích lợi", ["Tên", "Tình cảm", "Từ đâu mà có"], "Công dụng = giúp làm gì.", NEW + "dàn ý", { g: "kiennhan", svg: MIND }),
  W("VIẾT: Giới thiệu một đồ dùng hoặc đồ chơi trong nhà con theo 5 phần dàn ý (nồi cơm điện, quạt, gấu bông, ô tô đồ chơi…).", {
    ref: NEW + "viết đoạn", svg: MIND,
    think: "Hỏi mình 5 câu: Là gì? Trông thế nào (liệt kê 2 chi tiết)? Từ đâu mà có / dùng khi nào? Giúp gì? Em thấy sao? Mỗi câu trả lời viết thành 1 câu có chữ hoa đầu câu và dấu chấm cuối câu.",
    steps: [
      { lab: "Tên", ask: "Đồ vật con giới thiệu là gì?", ex: "Đây là chiếc quạt máy của nhà em.", ph: "Đây là …" },
      { lab: "Đặc điểm", ask: "Màu gì, hình gì, to nhỏ, có mấy cánh/nút?", ex: "Quạt màu trắng, có ba cánh và ba nút bấm.", ph: "… màu … , có …" },
      { lab: "Từ đâu mà có", ask: "Ai mua / tặng? Khi nào dùng?", ex: "Bố mẹ mua quạt và nhà em bật vào mùa hè.", ph: "… mua/tặng … ; em dùng khi …" },
      { lab: "Công dụng", ask: "Nó giúp nhà em làm gì?", ex: "Quạt giúp cả nhà mát mẻ.", ph: "Nó giúp …" },
      { lab: "Tình cảm", ask: "Em thấy thế nào? Em sẽ làm gì?", ex: "Em rất thích quạt nên giữ gìn cẩn thận.", ph: "Em … nên em …" }
    ],
    model: "Đây là con gấu bông của em. Gấu có bộ lông màu nâu, rất mềm và to bằng chiếc gối. Bố đã tặng em nhân dịp sinh nhật bảy tuổi. Gấu bông cùng em ngủ mỗi tối nên em thấy thật ấm áp. Em rất yêu quý gấu và sẽ giữ gấu thật sạch sẽ.",
    checks: ["Có TÊN đồ vật", "Đặc điểm có ít nhất 2 chi tiết cụ thể", "Có nói từ đâu mà có / dùng khi nào", "Có CÔNG DỤNG / ích lợi", "Có TÌNH CẢM; viết hoa đầu câu, có dấu chấm cuối câu"]
  }),
  W("VIẾT: Viết 4–5 câu về một cuốn sách (hoặc quyển truyện) con thích, theo gợi ý của đề giữa kì: sách tên gì, nói về gì, vì sao thích, em học được gì.", {
    ref: NEW + "viết đoạn", svg: VV.pics([["📖", "tên sách"], ["🌟", "vì sao thích"], ["💡", "học được gì"], ["🔖", "sẽ làm gì"]]),
    think: "Giống đề: sách sẽ thay đổi mình từ bên trong. Hỏi mình: Sách tên gì? Nói về điều gì? Phần nào em thích nhất? Đọc xong em học được gì? Em sẽ làm gì để đọc sách thường xuyên?",
    steps: [
      { lab: "Tên sách", ask: "Con thích cuốn sách nào?", ex: "Cuốn sách em thích nhất là “Dế Mèn phiêu lưu ký”.", ph: "Cuốn sách em thích là …" },
      { lab: "Nói về gì", ask: "Sách kể về ai / về điều gì?", ex: "Sách kể về chú Dế Mèn đi phiêu lưu.", ph: "Sách kể về …" },
      { lab: "Vì sao thích", ask: "Em thích phần nào? Vì sao?", ex: "Em thích vì nhiều cuộc phiêu lưu hấp dẫn.", ph: "Em thích vì …" },
      { lab: "Học được gì", ask: "Đọc xong, em học được điều gì?", ex: "Em học được cách dũng cảm và tốt bụng.", ph: "Nhờ cuốn sách này, em …" },
      { lab: "Sẽ làm gì", ask: "Em sẽ làm gì để đọc sách thường xuyên?", ex: "Mỗi tối em sẽ đọc mười phút.", ph: "Em sẽ …" }
    ],
    model: "Cuốn sách em thích nhất là “Dế Mèn phiêu lưu ký”. Sách kể về chú Dế Mèn đi phiêu lưu và giúp đỡ nhiều bạn nhỏ. Em thích vì những cuộc phiêu lưu rất hấp dẫn. Nhờ cuốn sách này, em học được cách dũng cảm và tốt bụng. Mỗi tối em sẽ đọc sách mười phút.",
    checks: ["Có nói rõ TÊN sách", "Có nói sách kể về gì", "Có LÍ DO thích (cụ thể)", "Có điều em học được", "Viết hoa đầu câu, có dấu chấm cuối câu"]
  })
];
const CH5 = chang({ id: "c5", name: "Xưởng Viết Giữa Kì", short: "Viết đoạn", date: "Giữa kì I · ôn dàn ý viết đoạn (tuần 7, 8, 9)", color: "#5eead4", icon: "crown",
  blurb: "Ôn lại cách NGHĨ và HỎI trước khi viết đoạn: dàn ý 5 phần, câu nào thuộc phần nào, cách làm đặc điểm cụ thể, cách tìm lí do thích. Cuối chặng tự viết 2 đoạn rồi tự chấm.",
  teach: { title: "Ba bài viết đoạn đã học — cùng một cách nghĩ", text: "Tuần 7: giới thiệu bút màu sáp (tên – đặc điểm – dùng khi nào – công dụng – tình cảm).\nTuần 8: tả bút chì màu bằng “bánh burger” (tên – đặc điểm LIỆT KÊ màu, cách xếp – công dụng – ý thêm – nhận xét).\nTuần 9: giới thiệu bàn ăn nhà em và viết về môn học em thích (tên – đặc điểm – từ đâu mà có – ích lợi – tình cảm; môn gì – vì sao – rèn kĩ năng gì – sẽ làm gì).\nCách nghĩ chung: NHÌN – SỜ – HỎI 5 câu – MỖI CÂU TRẢ LỜI = 1–2 CÂU VĂN – ĐỌC LẠI và thêm chi tiết nếu còn “đẹp, hay, tốt”.", svg: MIND },
  secs: [["Hiểu dàn ý và cách hỏi", A5.slice(0, 13), false], ["Tự viết đoạn văn", A5.slice(13), false]] });

// =====================================================================
// CHẶNG 6 — THI THỬ LẦN 2 (đề mới, cấu trúc giống đề giữa kì, thang 10)
// =====================================================================
const PEN = "Chiếc bút chì ngắn cũn\nNam có một chiếc bút chì ngắn cũn. Nhiều bạn bảo Nam nên vứt đi. Nam không chịu. Em gọt thật khéo, rồi gắn thêm một đoạn bút bi cũ để dùng tiếp. Cô giáo thấy vậy liền khen Nam biết tiết kiệm. Từ đó cả lớp cùng dùng hết cây bút rồi mới đổi cây mới.";
const SP = (q, right, wrongs, why, ref, x) => M(q, right, wrongs, why, ref, Object.assign({ ctx: PEN, g: "tinhmat" }, x || {}));
const TT = "Thi thử lần 2";
const CT = "Nam hỏi cô giáo:\n- Cô ơi, em dùng bút này được không (1)\nCô mỉm cười gật đầu (2) Nam vui lắm (3)";
const A6 = [
  SP("Chiếc bút chì của Nam như thế nào?", "ngắn cũn", ["dài và mới", "to và nặng"], "Câu đầu bài: “chiếc bút chì ngắn cũn”.", TT + " · câu 1"),
  SP("Nam đã làm gì để dùng tiếp chiếc bút chì ngắn?", "Gọt thật khéo và gắn thêm một đoạn bút bi cũ", ["Vứt đi và mua cây mới", "Nhờ bạn gọt giúp"], "Bài viết: “Em gọt thật khéo, rồi gắn thêm một đoạn bút bi cũ”.", TT + " · câu 2"),
  M("Nối: “Nhiều bạn” → …", "bảo Nam nên vứt đi.", ["khen Nam biết tiết kiệm.", "gọt thật khéo."], "“Nhiều bạn bảo Nam nên vứt đi.”", TT + " · câu 3 (nối)", { g: "tinhmat", ctx: PEN }),
  M("Nối: “Cô giáo” → …", "khen Nam biết tiết kiệm.", ["bảo Nam nên vứt đi.", "gắn thêm đoạn bút bi."], "“Cô giáo … liền khen Nam biết tiết kiệm.”", TT + " · câu 3 (nối)", { g: "tinhmat", ctx: PEN }),
  M("Nối: “Nam” → …", "gọt bút thật khéo, không chịu vứt.", ["khen Nam biết tiết kiệm.", "bảo nên vứt đi."], "Nam không chịu vứt và gọt thật khéo.", TT + " · câu 3 (nối)", { g: "tinhmat", ctx: PEN }),
  SP("Theo bài “Chiếc bút chì ngắn cũn”, câu chuyện khuyên chúng ta điều gì?", "Nên biết tiết kiệm, giữ gìn đồ dùng", ["Nên mua nhiều bút mới", "Nên vứt đồ cũ đi"], "Cô khen Nam biết tiết kiệm; cả lớp dùng hết bút mới đổi.", TT + " · câu 4"),
  F("Hoàn thành: Cô giáo khen Nam biết ____. (2 chữ)", ["tiết kiệm"], "Cô giáo “khen Nam biết tiết kiệm”.", TT + " · câu 5", { hint: "chữ t, nghĩa là dùng cẩn thận, không phí", g: "tinhmat" }),
  LOAI("bút bi", 0, "Bút bi là đồ vật → sự vật.", TT + " · câu 6"),
  LOAI("gọt", 1, "Gọt là việc làm → hoạt động.", TT + " · câu 6"),
  LOAI("ngắn cũn", 2, "Ngắn cũn nói chiếc bút thế nào → đặc điểm.", TT + " · câu 6"),
  M("Câu nào đặt đúng với từ chỉ đặc điểm “ngắn cũn”?", "Chiếc bút chì của em ngắn cũn.", ["Em ngắn cũn chiếc bút chì.", "Ngắn cũn bút của chì em.", "Bút chì ngắn em cũn."], "Câu đủ chủ ngữ + từ chỉ đặc điểm.", TT + " · câu 7", { g: "kiennhan" }),
  KIEU("Chiếc bút chì này là món quà của bà em.", 0, "Dạng “… là món quà của bà” → giới thiệu.", TT + " · câu 8"),
  KIEU("Chiếc bút chì ngắn cũn của Nam rất dễ thương.", 2, "Nói chiếc bút thế nào → đặc điểm (không phải giới thiệu).", TT + " · câu 8"),
  D("Ô (1): “Cô ơi, em dùng bút này được không …”", 1, "Nam hỏi cô → dấu chấm hỏi.", TT + " · câu 9", { ctx: CT, t: "hoi" }),
  D("Ô (2): “Cô mỉm cười gật đầu …”", 0, "Câu kể việc cô làm → dấu chấm.", TT + " · câu 9", { ctx: CT, t: "hoi" }),
  D("Ô (3): “Nam vui lắm …”", 0, "Câu kể → dấu chấm.", TT + " · câu 9", { ctx: CT, t: "hoi" }),
  F("Điền s hay x rồi gõ cả từ: ___inh nhật (ngày em ra đời).", "sinh nhật", "sinh nhật viết s.", TT + " · câu 10a", { hint: "s hay x? Gõ cả hai tiếng" }),
  F("Điền ch hay tr rồi gõ cả từ: ___ăm ___ỉ (siêng năng).", "chăm chỉ", "chăm chỉ: cả hai đều viết ch.", TT + " · câu 10b", { hint: "ch hay tr? Gõ cả hai tiếng" }),
  M("Có 6 từ: bút bi, gọt, ngắn cũn, tiết kiệm, cặp sách, đẹp. Nhóm SỰ VẬT gồm đúng:", "bút bi, cặp sách", ["bút bi, cặp sách, đẹp", "gọt, tiết kiệm", "bút bi"], "Sự vật: bút bi, cặp sách. Hoạt động: gọt, tiết kiệm. Đặc điểm: ngắn cũn, đẹp. (2 + 2 + 2 = 6 từ).", TT + " · soát nhóm", { g: "kiennhan", t: "sot" }),
  M("Câu nào KHÔNG nêu đặc điểm của chiếc bút chì ngắn cũn?", "Nam gọt bút bằng chiếc gọt bút màu xanh.", ["Chiếc bút chì rất ngắn.", "Chiếc bút chì đã cũ.", "Chiếc bút chì được gắn thêm đoạn bút bi."], "Câu này kể việc Nam gọt bút (hoạt động); ba câu kia nói về bút.", TT + " · kiểu câu", { g: "kiennhan", t: "cuthe" })
];
const CH6 = chang({ id: "c6", name: "Thi Thử Giữa Kì Lần 2", short: "Thi thử lần 2", date: "Thi thử giữa kì I · đề mới", color: "#ff3fa4", icon: "crown",
  blurb: "Một đề mới có cấu trúc giống đề giữa kì: đọc truyện “Chiếc bút chì ngắn cũn” (câu 1–5), xếp từ, đặt câu, câu giới thiệu, điền dấu câu, chính tả. Điểm lượt này tính trên thang 10 — làm một lần rồi bấm “Chốt điểm”.",
  teach: GT_TEACH, secs: [["Đề mới (giống cấu trúc đề thật)", A6, false]] });

const CHANGS = [CH1, CH2, CH3, CH4, CH5, CH6];
