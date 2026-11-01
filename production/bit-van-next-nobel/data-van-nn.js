// Dữ liệu game "Phòng Thi Văn" — Next Nobel, Buổi 15 (18/10/2026): Sắp xếp ý trong văn tả cảnh.
// Nguồn: raw/van-next-nobel/buoi-15-18102026-drive-snapshot.md (phiếu + vở ghi chép + nhận xét cô),
//        raw/van-next-nobel/buoi-14-11102026-drive-snapshot.md (tìm ý bằng giác quan, 3 nguyên tắc).
// Phần A = BÁM SÁT PHIẾU (ngữ liệu, đề, đáp án là của cô). Phần B = MỞ RỘNG BỔ TRỢ (câu tự soạn, kiến thức chuẩn,
// ghi "tự soạn" ở tag). Quy ước dữ liệu: production/bit-dgs-phong-thi/tools/SCHEMA.md, thêm 2 điểm mới:
//   - type "order": { q, parts:["(1) ...",...], answer:[chỉ số 0-based theo thứ tự đúng], why, tag }
//   - checklist của câu "write" có thể là object { t:"mục", p:điểm } (không có p = 1 điểm); outline = dàn ý chấm điểm.
window.DGS_DATA = window.DGS_DATA || {};
(function () {
  var VB1 = "Đoạn 1: Một buổi có những đám mây bay về. Những đám mây lớn nặng và đặc xịt lồm ngồm đầy trời. Mây tản ra từng nắm nhỏ rồi san đều trên một nền đen xám xịt. Gió nam thổi giật mãi. Gió bỗng đổi mát lạnh, nhuốm hơi nước. Từ phía nam bỗng nổi lên một hồi khua động dạt dào. Mưa đã xuống bên kia sông: gió càng thêm mạnh, mặc sức điên đảo trên cành cây.\n\n" +
    "Đoạn 2: Mưa đến rồi, lẹt đẹt... lẹt đẹt... mưa giáo đầu. Những giọt nước lăn xuống mái phên nứa: mưa thực rồi. Mưa ù xuống khiến cho mọi người không tưởng được là mưa lại kéo đến chóng thế. Lúc nãy là mấy giọt lách tách, bây giờ bao nhiêu nước tuôn rào rào. Nước xiên xuống, lao xuống, lao vào bụi cây. Lá đào, lá na, lá sói vẫy tai run rẩy. Con gà sống (trống) ướt lượt thượt ngật ngưỡng tìm chỗ trú. Mưa xuống sầm sập, giọt ngã, giọt bay, bụi tung trắng xoá. Trong nhà bỗng tối sầm, một mùi nồng ngai ngái, cái mùi xa lạ, man mác của những trận mưa mới đầu mùa. Mưa rào rào trên sân gạch. Mưa đầm độp trên phên nứa, đập bùng bùng vào lòng lá chuối. Tiếng giọt tranh đổ ò ò...\n\n" +
    "Đoạn 3: Nước chảy đỏ ngòm bốn bề sân, cuồn cuộn dồn vào các rãnh cống đổ xuống ao chuôm. Mưa xối nước được một lúc lâu thì bỗng trong vòm trời tối thẫm vang lên một hồi ục ục, ì ầm. Tiếng sấm, tiếng sấm của mưa mới đầu mùa...\n\n" +
    "Đoạn 4: Mưa đã ngớt. Trời rạng dần. Mấy con chào mào từ hốc cây nào đó bay ra hót râm ran. Mưa tạnh, phía đông một mảng trời trong vắt. Mặt trời ló ra chói lọi trên những vòm lá bưởi lấp lánh. (Theo Tô Hoài)";
  var VB2 = "Trong rừng trúc có một con suối nhỏ, nước rất trong. Suối chảy lững lờ, làm những sợi rêu xanh bám vào những tảng đá xám hai bên bờ nhảy múa nhịp nhàng. Ở giữa dòng, một bầy cá nhỏ chỉ bằng ngón tay út vẫy vây và đuôi, miệng khẽ há ra, lặng lẽ bơi đứng. Gần như không có một tiếng động nào báo hiệu sự có mặt của con suối ở quãng rừng có lẽ là đầu nguồn này. Bên kia suối, đã thấy những chiếc măng trúc non bị nhím ăn dở, chân chúng in lỗ chỗ như vết chân chuột. Những cây trúc vàng óng, vút cao, đã bắt đầu trổ hoa. Hoa trúc cứng và vàng, không có hương vị gì, vậy mà đâu đó, vẫn thoảng một mùi thơm nhẹ nhõm, xa ngái,... (Theo Trần Nhuận Minh)";

  var A = {
    title: "Phần A — Bám sát phiếu bài (Văn bản 1, Văn bản 2, Bài 2, Bài 3)",
    minutes: 22,
    items: [
      { type: "mc", q: "Văn bản 1 (tả cơn mưa rào, Tô Hoài) gồm mấy đoạn?",
        options: ["3 đoạn", "4 đoạn", "5 đoạn", "6 đoạn"], answer: 1,
        why: "Đếm các đoạn xuống dòng: (1) mây kéo về, gió nổi; (2) mưa đến rồi, mưa xuống sầm sập; (3) nước chảy, tiếng sấm; (4) mưa ngớt, trời tạnh. Vở cô chữa: văn bản gồm 4 đoạn.", tag: "phiếu 14 · Bài 1a" },
      { type: "mc", q: "Ở Văn bản 1, đoạn 2 và đoạn 3 cùng tả quang cảnh nào?",
        options: ["Quang cảnh trước khi mưa", "Quang cảnh trong khi mưa", "Quang cảnh sau khi mưa", "Quang cảnh cả ba lúc trên"], answer: 1,
        why: "Vở ghi của cô: đoạn 1 tả TRƯỚC khi mưa; đoạn 2 + 3 tả TRONG khi mưa (mưa xuống sầm sập, nước chảy, tiếng sấm); đoạn 4 tả SAU khi mưa.", tag: "phiếu 14 · Bài 1a" },
      { type: "mc", q: "Các ý trong Văn bản 1 được triển khai theo trình tự nào?",
        options: ["Trình tự không gian (từ xa đến gần)", "Trình tự thời gian (trước – trong – sau cơn mưa)", "Từ ý quan trọng đến ý ít quan trọng", "Không theo trình tự nào"], answer: 1,
        why: "Cảnh mưa thay đổi theo thời gian: trước mưa → trong mưa → sau mưa nên cô kết luận: trình tự thời gian. Quy tắc nhớ: cảnh CÓ NHIỀU THAY ĐỔI (mưa...) thường dùng trình tự thời gian.", tag: "trình tự thời gian" },
      { type: "mc", q: "Văn bản 2 (Trần Nhuận Minh) tả gì, và các ý được sắp xếp theo trình tự nào?",
        options: ["Tả cơn mưa trong rừng, theo trình tự thời gian", "Tả con suối trong rừng trúc, theo trình tự không gian (hai bên bờ → giữa dòng → bên kia suối)", "Tả rừng trúc, theo trình tự thời gian", "Tả đàn cá nhỏ, theo trình tự thời gian"], answer: 1,
        why: "Văn bản tả con suối nhỏ trong rừng trúc. Vở cô vẽ sơ đồ 3 nhánh: hai bên bờ (rêu, đá xám) · ở giữa dòng (bầy cá) · bên kia suối (măng trúc, cây trúc). Đó là trình tự không gian.", tag: "phiếu 14 · Bài 1b" },
      { type: "mc", q: "Cụm từ nào trong Văn bản 2 giúp em nhận ra trình tự KHÔNG GIAN?",
        options: ["\"nước rất trong\"", "\"hai bên bờ\", \"Ở giữa dòng\", \"Bên kia suối\"", "\"lặng lẽ bơi đứng\"", "\"một mùi thơm nhẹ nhõm\""], answer: 1,
        why: "Các cụm chỉ VỊ TRÍ (hai bên bờ, ở giữa dòng, bên kia suối) là dấu hiệu của trình tự không gian. Khi tả cảnh theo thời gian, dấu hiệu là các cụm chỉ lúc (trước khi, bỗng, đã ngớt...).", tag: "nhận diện trình tự" },
      { type: "order", q: "Bài 2a. Sắp xếp 5 câu thành đoạn văn tả rừng. Bấm theo thứ tự đúng: câu giới thiệu đứng đầu, các câu sau theo trình tự không gian. (Ghi lên giấy phần CÁCH SẮP XẾP nếu in đề.)",
        parts: [
          "(1) Trên các trảng rộng và chung quanh những lùm bụi thấp mọc theo các lạch nước, nơi mà sắc lá còn xanh, ta có thể nghe tiếng gió vù vù bất tận của hàng nghìn loại côn trùng có cánh không ngớt, bay đi bay lại trên những bông hoa nhiệt đới sặc sỡ, vừa lộng lẫy nở ra đã vội tàn nhanh trong nắng.",
          "(2) Những ngày nắng ráo như hôm nay, rừng khô hiện lên với tất cả vẻ uy nghi tráng lệ của nó trong ánh mặt trời vàng óng.",
          "(3) Từ trong biển lá xanh rờn đã bắt đầu ngả sang màu úa, ngát dậy một mùi hương lá tràm bị hun nóng dưới mặt trời.",
          "(4) Những thân cây tràm vươn thẳng lên trời, chẳng khác gì những cây nến khổng lồ, đầu lá rủ phất phơ như những đầu liễu bạt ngàn.",
          "(5) Tiếng chim không ngớt vang ra, vọng mãi lên trời xanh cao thẳm không cùng."],
        answer: [1, 3, 2, 4, 0],
        why: "Đáp án của cô: (2) → (4) → (3) → (5) → (1). Câu (2) là câu GIỚI THIỆU chung về cảnh rừng nên đứng đầu; các câu sau xếp theo trình tự không gian.", tag: "phiếu 14 · Bài 2a" },
      { type: "order", q: "Bài 2b. Sắp xếp 3 câu thành đoạn văn tả núi. Bấm theo thứ tự đúng.",
        parts: [
          "(1) Hòn núi từ màu xám xịt đổi ra màu tím sẫm, từ màu tím sẫm đổi ra màu hồng, rồi từ màu hồng lần lần đổi ra màu vàng nhạt.",
          "(2) Cho đến lúc mặt trời chễm chệ ngự trị trên chòm mây, ngọn núi mới trở lại màu xanh biếc thường ngày của nó.",
          "(3) Những buổi bình minh, mặt trời còn bẽn lên núi sau sườn núi, phong cảnh nhuộm những màu sắc đẹp lạ lùng."],
        answer: [2, 0, 1],
        why: "Đáp án của cô: (3) → (1) → (2), theo trình tự thời gian: bình minh → màu núi đổi dần → mặt trời lên cao, núi trở lại màu xanh.", tag: "phiếu 14 · Bài 2b" },
      { type: "mc", q: "Ở Bài 2a, vì sao câu (2) \"Những ngày nắng ráo như hôm nay, rừng khô hiện lên với tất cả vẻ uy nghi tráng lệ của nó...\" được đặt đầu đoạn?",
        options: ["Vì nó là câu dài nhất", "Vì nó là câu giới thiệu chung về cảnh rừng, các câu sau tả cụ thể", "Vì nó tả tiếng chim", "Vì nó tả thân cây tràm"], answer: 1,
        why: "Cô ghi: câu đầu giới thiệu (2), các câu sau sắp xếp theo không gian. Một đoạn tả cảnh thường mở bằng câu giới thiệu rồi mới đi vào chi tiết.", tag: "câu giới thiệu" },
      { type: "mc", q: "Cảnh nào nên chọn trình tự THỜI GIAN để sắp xếp ý?",
        options: ["Một vườn hoa có khu hoa hồng, khu hoa cúc, ao sen", "Cơn mưa rào từ lúc mây kéo đến đến lúc trời tạnh", "Công viên có cổng, hồ nước, đồi cây", "Sân trường có cột cờ, dãy lớp, vườn cây"], answer: 1,
        why: "Vở cô: trình tự thời gian dùng cho cảnh CÓ NHIỀU THAY ĐỔI (mưa...); trình tự không gian dùng cho cảnh CÓ NHIỀU KHU, NHIỀU BỘ PHẬN (công viên, trường học...). Ba phương án còn lại đều là cảnh nhiều khu vực.", tag: "chọn trình tự" },
      {
        type: "write", q: "Bài 3. Dựa vào gợi ý, viết một đoạn văn miêu tả vẻ đẹp của hồ Gươm vào mùa thu (mở đoạn – thân đoạn – kết đoạn).",
        lines: 12,
        hint: "Khung của cô: Mở đoạn (giới thiệu hồ) → Thân đoạn: tả bao quát (nhìn từ xa) rồi tả chi tiết [cảnh sắc thiên nhiên: nước hồ, mặt hồ, cây cối · di tích: Tháp Rùa, Tháp Bút, Đài Nghiên, cầu Thê Húc, đền Ngọc Sơn · hoạt động của con người] → Kết đoạn: cảm nghĩ.",
        keyPoints: [
          "Bao quát trước (nhìn từ xa, hình ảnh so sánh), chi tiết sau.",
          "Chi tiết có hai nhóm: cảnh sắc thiên nhiên và di tích lịch sử, rồi hoạt động con người; trong mỗi nhóm đi theo một hướng (không nhảy qua lại).",
          "Có ít nhất một nét của MÙA THU (đề nói mùa thu), diễn đạt bằng lời của mình, không chép nguyên gợi ý."
        ],
        outline: [
          "Mở đoạn (1 câu): giới thiệu hồ Gươm — ở đâu, trái tim của thủ đô...",
          "Thân đoạn — TẢ BAO QUÁT: nhìn từ xa, hồ như một bức tranh / như chiếc gương bầu dục sáng loáng.",
          "Thân đoạn — TẢ CHI TIẾT (trình tự không gian): (a) cảnh sắc thiên nhiên: nước hồ, mặt hồ, cây cối quanh hồ; (b) di tích: Tháp Rùa giữa hồ → Tháp Bút, Đài Nghiên → cầu Thê Húc → đền Ngọc Sơn; (c) hoạt động của con người.",
          "Kết đoạn (1-2 câu): nêu cảm nghĩ về hồ Gươm."
        ],
        checklist: [
          { t: "[BÁM ĐỀ 1/3] Có câu MỞ đoạn giới thiệu hồ Gươm (ở đâu, vì sao đặc biệt).", p: 1 },
          { t: "[BÁM ĐỀ 2/3] Có câu KẾT đoạn nêu cảm nghĩ của em về hồ.", p: 1 },
          { t: "[BÁM ĐỀ 3/3] Đúng đề: tả hồ Gươm và có ít nhất một nét của MÙA THU (bằng lời của em, không chép gợi ý).", p: 1 },
          { t: "[Ý + TRÌNH TỰ 1/3] Tả BAO QUÁT (nhìn từ xa) đứng TRƯỚC, rồi mới tả chi tiết.", p: 1 },
          { t: "[Ý + TRÌNH TỰ 2/3] Tả chi tiết đủ hai nhóm (cảnh sắc thiên nhiên VÀ di tích), mỗi nhóm đi một mạch, không nhảy qua lại.", p: 1 },
          { t: "[Ý + TRÌNH TỰ 3/3] Có hoạt động của con người, các ý không lặp nhau.", p: 1 },
          { t: "[GIÁC QUAN + HÌNH ẢNH 1/2] Dùng ít nhất 2 giác quan (nhìn màu sắc, nghe âm thanh, ngửi, chạm...).", p: 1 },
          { t: "[GIÁC QUAN + HÌNH ẢNH 2/2] Có ít nhất 2 hình ảnh so sánh hoặc nhân hoá bằng lời của em.", p: 1 },
          { t: "[TRÌNH BÀY 1/2] Câu đủ chủ ngữ – vị ngữ, dùng từ chính xác, câu chưa khô khan.", p: 1 },
          { t: "[TRÌNH BÀY 2/2] Viết liền một đoạn (không tự ý xuống dòng), viết hoa đầu câu, soát chính tả.", p: 1 }
        ],
        tag: "phiếu 14 · Bài 3 (viết đoạn)"
      }
    ]
  };

  A.passageTitle = "Ngữ liệu phiếu bài (Bài 1)";
  A.passage = "VĂN BẢN 1 — Cơn mưa rào\n\n" + VB1 + "\n\nVĂN BẢN 2 — Con suối trong rừng trúc\n\n" + VB2;

  var B = {
    title: "Phần B — Mở rộng bổ trợ (cùng kỹ năng, cảnh mới)",
    minutes: 18,
    items: [
      { type: "mc", q: "Em tả sân trường vào giờ ra chơi, có cột cờ, vườn cây, dãy lớp và sân bóng. Nên chọn trình tự nào là hợp lý nhất?",
        options: ["Trình tự không gian (từ cổng vào / từ xa đến gần)", "Chỉ trình tự thời gian vì sân trường có nhiều thay đổi", "Không cần trình tự", "Ý nào nghĩ ra trước thì viết trước"], answer: 0,
        why: "Sân trường là cảnh có nhiều khu, nhiều bộ phận → trình tự không gian (vở cô: công viên, trường học). Có thể kết hợp thêm thời gian (đầu giờ, giữa giờ, cuối giờ ra chơi) nếu cảnh thay đổi.", tag: "tự soạn · chọn trình tự" },
      { type: "mc", q: "Bài tả biển buổi sáng của bạn có dàn ý: bầu trời → mặt trời → mặt biển → bờ cát → con người. Đây là trình tự nào?",
        options: ["Thời gian", "Không gian (từ trên xuống dưới)", "Từ ý hay nhất đến ý ít hay", "Ngẫu nhiên"], answer: 1,
        why: "Đề phiếu 14 yêu cầu viết 10 câu tả biển theo trình tự TỪ TRÊN XUỐNG DƯỚI: trên cao (bầu trời, mặt trời, nắng, mây, cánh chim) rồi dưới thấp (mặt biển, sóng, cá, thuyền, bờ cát, cây dừa, con người). Đó là trình tự không gian.", tag: "phiếu 14 · bài về nhà tả biển" },
      { type: "order", q: "Sắp xếp 6 câu thành đoạn văn tả bãi biển buổi sáng theo trình tự từ trên xuống dưới (câu giới thiệu đứng đầu). Bấm theo thứ tự đúng.",
        parts: [
          "(1) Dưới chân hàng dừa, vài người dậy sớm đang thong thả đi bộ, tiếng cười nói rộn ràng cả một khoảng bờ.",
          "(2) Sáng sớm, bãi biển quê em đẹp như một bức tranh mới được vẽ.",
          "(3) Sát bờ, bãi cát vàng mịn trải dài như một dải lụa mềm, những cây dừa nghiêng mình đón gió.",
          "(4) Trên cao, mặt trời chầm chậm nhô lên, rải những tia nắng hồng nhạt xuống mặt nước.",
          "(5) Mặt biển phẳng lặng, sóng lăn tăn đuổi nhau vào bờ; xa xa, vài con thuyền buồm căng gió nhẹ.",
          "(6) Cả bầu trời như đang được thức dậy trong ánh sáng ấm áp."],
        answer: [1, 3, 4, 2, 0, 5],
        why: "Thứ tự (2)→(4)→(5)→(3)→(1)→(6): câu giới thiệu → trên cao (mặt trời) → dưới thấp (mặt biển, thuyền) → bờ cát, cây dừa → con người → câu kết cảm nghĩ." , tag: "tự soạn · sắp xếp ý" },
      { type: "mc", q: "Dòng nào ghép ĐÚNG câu văn với giác quan được dùng? (Vở buổi 14: tìm ý bằng thị giác, thính giác, khứu giác, vị giác, xúc giác)",
        options: ["\"Mùi phở thơm hấp dẫn bay ra từ quán ăn\" — khứu giác", "\"Tiếng chim hót râm ran trong tán cây\" — thị giác", "\"Gió mát lùa qua mái tóc\" — vị giác", "\"Sóng xanh biếc trải dài đến chân trời\" — thính giác"], answer: 0,
        why: "Mùi → khứu giác. Tiếng chim → thính giác; gió mát → xúc giác; sóng xanh biếc (nhìn thấy) → thị giác. Cô dặn: vận dụng linh hoạt các giác quan để quan sát và miêu tả vẻ đẹp của cảnh.", tag: "tự soạn · giác quan" },
      { type: "mc", q: "Đề: \"Viết 10 câu tả cảnh biển buổi sáng.\" Bài của một bạn chỉ có 6 câu, toàn tả bầu trời và mặt trời. Nhận xét nào của cô sát nhất?",
        options: ["Bài đủ ý vì đã tả đẹp", "Thiếu số câu và chưa bám sát đề: chưa tả nước biển, mặt biển, sóng biển, bờ cát", "Chỉ sai chính tả", "Chỉ cần thêm lời thoại"], answer: 1,
        why: "Nhận xét thật của cô ở buổi 15: nhiều bạn viết thiếu câu, chưa tả đủ biển (nước biển, mặt biển, sóng biển...), chưa bám sát đề. Quy tắc: đếm đủ số câu đề yêu cầu và phủ đủ các đối tượng của cảnh.", tag: "lỗi cô nhắc" },
      { type: "mc", q: "Em viết MỘT đoạn văn tả cảnh 10 câu. Cách trình bày nào đúng?",
        options: ["Hết mỗi câu xuống dòng cho dễ nhìn", "Viết liền mạch một đoạn, chỉ xuống dòng khi sang đoạn mới, chữ đầu đoạn lùi vào một ô", "Xuống dòng tuỳ ý khi hết chỗ", "Viết gạch đầu dòng từng câu"], answer: 1,
        why: "Cô nhắc: viết đoạn văn thì không tự ý xuống dòng. (Chỉ khi đề cho phép gạch đầu dòng, như phần tìm ý, mới gạch đầu dòng.)", tag: "lỗi cô nhắc" },
      { type: "mc", q: "Câu nào tả biển sinh động hơn (có hình ảnh, giác quan)?",
        options: ["Sáng nay biển rất đẹp.", "Mặt biển loang loáng ánh vàng, sóng lăn tăn đuổi nhau vào bờ như những chú cá nhỏ nghịch ngợm.", "Biển có nước và có sóng.", "Em thấy biển ở trước mặt em."], answer: 1,
        why: "Câu B nêu hình ảnh cụ thể (loang loáng ánh vàng, sóng lăn tăn) và có hình ảnh so sánh, nhân hoá (như những chú cá nhỏ nghịch ngợm). Cô nhận xét nhiều bài \"câu văn cần sinh động hơn\".", tag: "tự soạn · câu sinh động" },
      {
        type: "write", q: "Viết đoạn văn 10 câu tả cảnh SÂN TRƯỜNG em vào một buổi sáng. Ghi tên trình tự em chọn (thời gian / không gian / kết hợp) ở đầu giấy.",
        lines: 12,
        hint: "Làm đúng 3 bước của cô: Tìm ý (giác quan: nhìn, nghe, ngửi, chạm) → Sắp xếp ý theo MỘT trình tự → Viết câu. Có thể dùng khung: câu giới thiệu → từ trên cao xuống dưới / từ cổng vào trong → cảm nghĩ.",
        keyPoints: [
          "Đủ 10 câu, bám sát đề (đúng cảnh sân trường, đúng buổi sáng).",
          "Tìm ý phong phú: ít nhất 4 đối tượng khác nhau (cây, sân, cột cờ, dãy lớp, học sinh, tiếng nói...).",
          "Một trình tự rõ ràng, nhất quán từ đầu đến cuối."
        ],
        outline: [
          "Câu giới thiệu: buổi sáng ở sân trường em.",
          "Các câu thân đoạn: sắp xếp theo MỘT trình tự đã chọn — không gian (từ cổng vào / từ trên xuống) hoặc thời gian (trước giờ vào lớp → khi trống vang → lúc học sinh vào lớp) hoặc kết hợp.",
          "Mỗi câu một ý, phủ đủ các đối tượng (cây, sân, cờ, dãy lớp, bạn bè, âm thanh, mùi hương...).",
          "Câu cuối: cảm nghĩ về sân trường."
        ],
        checklist: [
          { t: "[BÁM ĐỀ 1/3] Đếm trên giấy đủ 10 câu (thiếu câu là lỗi cô nhắc nhiều nhất).", p: 1 },
          { t: "[BÁM ĐỀ 2/3] Đúng đề: tả SÂN TRƯỜNG vào buổi SÁNG (không lạc sang cảnh khác).", p: 1 },
          { t: "[BÁM ĐỀ 3/3] Có câu giới thiệu ở đầu và câu cảm nghĩ ở cuối.", p: 1 },
          { t: "[Ý + TRÌNH TỰ 1/3] Có ít nhất 4 đối tượng khác nhau được tả (gạch chân được 4 đối tượng).", p: 1 },
          { t: "[Ý + TRÌNH TỰ 2/3] Có ghi tên trình tự ở đầu giấy (thời gian / không gian / kết hợp).", p: 1 },
          { t: "[Ý + TRÌNH TỰ 3/3] Các câu đi đúng trình tự đã ghi, không nhảy lung tung, không lặp ý.", p: 1 },
          { t: "[GIÁC QUAN + HÌNH ẢNH 1/2] Dùng ít nhất 3 giác quan (tô màu khác nhau: nhìn / nghe / ngửi / chạm).", p: 1 },
          { t: "[GIÁC QUAN + HÌNH ẢNH 2/2] Có ít nhất 2 hình ảnh so sánh hoặc nhân hoá bằng lời của em.", p: 1 },
          { t: "[TRÌNH BÀY 1/2] Câu đủ chủ ngữ – vị ngữ, dùng từ chính xác, câu chưa khô khan.", p: 1 },
          { t: "[TRÌNH BÀY 2/2] Viết liền một đoạn (không tự ý xuống dòng), viết hoa đầu câu, soát chính tả.", p: 1 }
        ],
        tag: "tự soạn · viết đoạn tả cảnh"
      }
    ]
  };

  // Xoay vị trí đáp án đúng theo quy tắc CỐ ĐỊNH (không ngẫu nhiên) để đáp án không dồn vào một chữ cái.
  var mcN = 0;
  [A, B].forEach(function (sec) {
    sec.items.forEach(function (it) {
      if (it.type !== "mc") return;
      var k = (mcN * 3 + 1) % it.options.length; mcN++;
      if (!k) return;
      var o = it.options.slice(), n = o.length, rot = [];
      for (var i = 0; i < n; i++) rot[(i + k) % n] = o[i];
      it.options = rot; it.answer = (it.answer + k) % n;
    });
  });

  // Đề nhanh: chỉ phần tự chấm (không viết giấy)
  function autoOnly(sec, title, min) {
    return { title: title, minutes: min, items: sec.items.filter(function (x) { return x.type !== "write"; }) };
  }

  window.DGS_DATA.van = {
    id: "van",
    name: "Văn Việt Nam — Next Nobel",
    subtitle: "Buổi 15-16 + tăng cường: văn tả cảnh, viết câu, kể chuyện sáng tạo",
    minutesNote: "Bám sát phiếu (cô cho) + mở rộng bổ trợ. Có đồng hồ, dàn ý chấm điểm cho 2 bài viết.",
    des: [
      {
        id: "van-nn15-full", mode: "full", name: "Buổi 15 · Hịch Tướng Sĩ — Sắp xếp ý tả cảnh · Đề Full 40 phút", minutes: 40,
        intro: "Chia giờ: Phần A 22 phút (chín câu chọn/sắp xếp khoảng 10 phút, viết đoạn hồ Gươm khoảng 12 phút); Phần B 18 phút (bảy câu khoảng 7 phút, viết đoạn sân trường khoảng 11 phút). Viết bài lên giấy, hết giờ tự chấm theo dàn ý rồi ba mẹ duyệt.",
        sections: [A, B]
      },
      {
        id: "van-nn15-nhanh", mode: "short", name: "Buổi 15 · Bạch Đằng Giang — Sắp xếp ý tả cảnh · Đề Nhanh 15 phút", minutes: 15,
        intro: "Chỉ gồm câu chọn đáp án và sắp xếp câu của hai phần. Dùng khi có ít thời gian hoặc ôn lại lần hai.",
        sections: [autoOnly(A, "Phần A — Bám sát phiếu", 8), autoOnly(B, "Phần B — Mở rộng", 7)]
      }
    ]
  };
})();
