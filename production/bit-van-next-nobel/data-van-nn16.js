// Dữ liệu bổ sung cho game "Phòng Thi Văn" — Next Nobel BUỔI 16 (25/10/2026) + TĂNG CƯỜNG (27-28/10): Cách viết câu văn tả cảnh.
// MODULE RIÊNG: nạp SAU data-van-nn.js, đẩy thêm 3 đề vào window.DGS_DATA.van_extra (engine tự gộp vào môn "Tiếng Việt"). Không sửa đề buổi 15.
// Nguồn: raw/van-next-nobel/buoi-16-25102026-drive-snapshot.md (phiếu 16 + vở + nhận xét cô),
//        raw/van-next-nobel/buoi-tang-cuong-2710-2810-drive-snapshot.md (dàn ý chung, bảng hồ theo thời gian, kể chuyện sáng tạo).
// Quy ước: câu "mc/order/write" như data-van-nn.js. Câu có tag "tự soạn" là vault soạn từ nội dung của cô.
// Điểm "write": mỗi mục checklist 1 điểm; barem do vault tự soạn (cô không công bố thang chấm).
window.DGS_DATA = window.DGS_DATA || {};
(function () {
  function mc(q, options, answer, why, tag) { return { type: "mc", q: q, options: options, answer: answer, why: why, tag: tag }; }

  var PASSAGE = "THANH ÂM CỦA GIÓ (Theo Văn Thành Lê)\n\n" +
    "Chúng tôi đi chăn trâu, ngày nào cũng qua suối. Cỏ gần nước tươi tốt nên trâu ăn cỏ men theo bờ suối, rồi mới lên đồi, lên núi. Suối nhỏ, nước trong vắt, nắng chiều xuống đáy làm cát, sỏi ánh lên lấp lánh. Một bên suối là đồng cỏ rộng, tha hồ cho gió rong chơi. Thỉnh thoảng gió lại vút qua tai chúng tôi như đùa nghịch.\n\n" +
    "Chiều về, đàn trâu no cỏ đằm mình dưới suối, chúng tôi tha thẩn tìm những viên đá đẹp cho mình.\n\n" +
    "Bỗng em Bống nói:\n– Ơ, em bịt tai lại nghe tiếng gió lạ lắm.\n– Bịt tai thì nghe được gì? – Tôi hỏi Bống.\n– Bịt tai lại rồi mở ra và cứ lặp lại như thế. Anh thử xem.\n– Đúng rồi, tớ cũng nghe thấy tiếng gió thổi hay lắm. – Điệp reo lên.\n\n" +
    "Vừa nói, nó vừa lấy tay bịt hai tai rồi mở ra như Bống chỉ. Cả hội tụ lại, lần lượt đưa hai bàn tay lên bịt tai.\n– Nghe “u... u... u...” – Văn cười.\n– Không, phải thật im lặng, đầu mình nghĩ gì sẽ nghe tiếng gió nói ra như thế. – Thành nhíu mày như đang tập trung lắm.\n– Đúng rồi, tớ nghe thấy “vui, vui, vui, vui...”.\n– Còn tớ nghe thấy “cười, cười, cười, cười...”.\n\n" +
    "Mỗi đứa nghe thấy một thanh âm. Cứ thế, gió chiều thổi từ thung lũng dọc theo suối mang theo tiếng nói trong đầu mỗi đứa bay xa. Đứa nào cũng mê mải theo tiếng gió cho đến khi Văn la lên:\n– Gió nói “đói, đói, đói... rồi”.\n\n" +
    "Cả hội giật mình. Chiều đã muộn, mặt trời xuống thật thấp. Chúng tôi lùa trâu về, không quên đưa hai tay lên giữ tai để vẫn nghe tiếng gió.\n\n" +
    "Tối đó, tôi và Bống kể cho bố mẹ nghe về trò chơi bịt tai nghe tiếng gió. Bố bảo mới nghe chúng tôi kể thôi mà bố đã thích trò chơi ấy rồi. Bố còn nói nhất định sáng mai bố sẽ thử ngay xem gió nói điều gì.";

  // ================= PHẦN A — bám sát phiếu 16 + vở buổi 16 =================
  var A = {
    title: "Phần A — Bám sát phiếu 16 (cách viết câu văn tả cảnh) + đoạn tả mùa hè",
    minutes: 22,
    items: [
      mc("Phiếu 16, Bài 1a: thêm vị ngữ cho câu “Mặt trời lên cao.” để câu mềm mại, uyển chuyển hơn. Câu nào làm đúng yêu cầu của cô?",
        ["Mặt trời lên cao, rải ánh nắng vàng óng xuống phố phường và làm cửa kính sáng rực.", "Mặt trời lên cao lên cao.", "Mặt trời rất rất cao.", "Mặt trời, ánh nắng, cửa kính."], 0,
        "Vở cô: câu tả cảnh mềm mại, uyển chuyển khi có 2-3 VỊ NGỮ hoặc là câu ghép. Câu đúng có 3 vị ngữ nối tiếp: lên cao · rải ánh nắng · làm cửa kính sáng rực. Các câu còn lại lặp từ hoặc chỉ liệt kê, không thành câu có nhiều vị ngữ.", "phiếu 16 · Bài 1a"),
      mc("Vở cô chốt trình tự tả TRONG MỘT CÂU: “sự vật + màu sắc/hình dạng/đặc điểm + hoạt động/chuyển động”. Câu nào viết theo đúng trình tự đó?",
        ["Bầu trời xanh thẳm, trải ra mênh mông đến ngút tầm mắt.", "Trải ra mênh mông đến ngút tầm mắt, xanh thẳm, bầu trời.", "Xanh thẳm trải ra bầu trời mênh mông ngút.", "Ngút tầm mắt trải ra, bầu trời xanh thẳm."], 0,
        "Ví dụ của chính cô: “Bầu trời xanh thẳm” → “Bầu trời xanh thẳm, trải ra mênh mông đến ngút tầm mắt.” Sự vật (bầu trời) → đặc điểm (xanh thẳm) → chuyển động (trải ra…).", "vở 16 · mục II.1"),
      mc("Phiếu 16, Bài 1b: thêm NHÂN HOÁ cho câu “Chim hót líu lo.” Câu nào dùng nhân hoá?",
        ["Chim hót líu lo rất to.", "Cả hội chim chuyền cành, cất tiếng hát líu lo chào ngày mới.", "Chim hót líu lo như tiếng sáo.", "Có nhiều chim hót líu lo."], 1,
        "Nhân hoá là gán cho chim hành động của người: “cả hội”, “cất tiếng hát”, “chào ngày mới” (đúng ví dụ vở cô). Câu “như tiếng sáo” là SO SÁNH, không phải nhân hoá. Hai câu còn lại không thêm hình ảnh.", "phiếu 16 · Bài 1b"),
      mc("Phiếu 16, Bài 1b: thêm SO SÁNH cho câu “Mây trắng bồng bềnh.” Câu nào có so sánh đúng?",
        ["Mây trắng bồng bềnh trôi.", "Mây trắng bồng bềnh như những chiếc bông gòn khổng lồ trôi trên nền trời xanh.", "Mây trắng bồng bềnh và trắng.", "Mây trắng bồng bềnh đang chào đón mọi người."], 1,
        "So sánh cần hai vế và từ so sánh (như, tựa, giống…): mây trắng ↔ những chiếc bông gòn khổng lồ. Câu cuối là nhân hoá (“chào đón”).", "phiếu 16 · Bài 1b · tự soạn"),
      mc("Phiếu 16, Bài 1c: để câu “Những giọt sương đọng trên lá non.” giàu CẢM XÚC, cô dạy dùng cách nào?",
        ["Chỉ thêm màu sắc cho giọt sương.", "Thêm từ chỉ cảm xúc hoặc dùng câu cảm/câu hỏi để bộc lộ cảm xúc.", "Viết ngắn lại cho gọn.", "Đổi sang tả lá non."], 1,
        "Vở cô, ý ③: câu tả cảnh cần có cảm xúc — thêm từ chỉ cảm xúc (đến ngỡ ngàng, thật tuyệt vời, thú vị biết bao…) hoặc dùng câu cảm/câu hỏi. Ví dụ cô: “Những nụ đào chúm chím trên cành, phải chăng đó là sứ giả của mùa xuân?”", "phiếu 16 · Bài 1c"),
      mc("Câu nào dưới đây là câu tả cảnh có CẢM XÚC theo cách của cô (câu hỏi bộc lộ cảm xúc)?",
        ["Sương đọng trên lá non.", "Những giọt sương long lanh trên lá non, phải chăng đó là những viên ngọc mà buổi sớm vừa đánh rơi?", "Lá non có màu xanh nhạt.", "Sương xuất hiện vào buổi sáng."], 1,
        "Câu đúng vừa có hình ảnh (viên ngọc) vừa dùng câu hỏi “phải chăng…” để bộc lộ cảm xúc ngỡ ngàng, giống ví dụ về nụ đào của cô. Ba câu còn lại chỉ thông báo, không có cảm xúc.", "vở 16 · mục II.3 · tự soạn"),
      mc("Phiếu 16, Bài 2 (tả cảnh mùa hè) yêu cầu phần thân đoạn tả theo trình tự nào, và thứ tự các đối tượng gợi ý là gì?",
        ["Không gian từ trên xuống dưới: bầu trời → mặt trời, nắng → không khí → đường phố → cây cối → hoạt động của con người.", "Thời gian: sáng → trưa → chiều → tối.", "Không gian: cây cối → đường phố → bầu trời → mặt trời.", "Không theo trình tự, tả điều gì nhớ trước viết trước."], 0,
        "Phiếu ghi rõ: “lần lượt tả theo trình tự không gian từ trên xuống dưới” và liệt kê Bầu trời, Mặt trời, Nắng, Không khí, Đường phố, Cây cối, Hoạt động của con người.", "phiếu 16 · Bài 2"),
      { type: "order", q: "Phiếu 16, Bài 2. Sắp xếp 7 câu thành đoạn văn tả mùa hè theo trình tự từ trên xuống dưới (câu giới thiệu đứng đầu, câu cảm nghĩ đứng cuối). Bấm theo thứ tự đúng.",
        parts: [
          "(1) Dưới tán cây, các bạn nhỏ háo hức rủ nhau ra bể bơi, thưởng thức những ly kem mát lạnh.",
          "(2) Mùa hạ đến, khoác lên Hà Nội một bộ áo hoa mới đầy màu sắc!",
          "(3) Trên đường phố, xe cộ tấp nập, mọi người mặc áo chống nắng, đeo kính râm kín mít.",
          "(4) Trên cao, bầu trời xanh thẳm, trải ra mênh mông đến ngút tầm mắt.",
          "(5) Những cây phượng thi nhau khoe sắc đỏ lộng lẫy trên các hè phố, còn bằng lăng khoác lên mình chiếc áo tím biếc dịu dàng.",
          "(6) Mặt trời chói chang đổ ánh nắng óng ả xuống, làm các ô cửa kính sáng rực lên.",
          "(7) Rực rỡ và sôi động, đó là những ngày mùa hè trên thành phố em yêu."],
        answer: [1, 3, 5, 2, 4, 0, 6],
        why: "Thứ tự (2)→(4)→(6)→(3)→(5)→(1)→(7): mở đoạn → bầu trời → mặt trời, nắng → đường phố → cây cối → hoạt động của con người → kết đoạn. Đúng thứ tự gợi ý của phiếu (trên xuống dưới); câu giới thiệu và câu cảm nghĩ lấy từ ví dụ mở/kết của cô.", tag: "phiếu 16 · Bài 2 · tự soạn từ gợi ý" },
      {
        type: "write", q: "Phiếu 16, Bài 1 (viết giấy). Viết lại 4 câu: (a) thêm VỊ NGỮ cho “Mặt trời lên cao.”; (b) thêm SO SÁNH hoặc NHÂN HOÁ cho “Mây trắng bồng bềnh.”; (c) thêm CẢM XÚC (từ chỉ cảm xúc hoặc câu cảm/câu hỏi) cho “Những giọt sương đọng trên lá non.”; (d) viết 1 câu sinh động tả “Hoa đào”.",
        lines: 8,
        hint: "Làm theo từng ý của vở cô: câu mềm mại = 2-3 vị ngữ; câu sinh động = so sánh/nhân hoá; câu có cảm xúc = từ chỉ cảm xúc hoặc câu cảm/hỏi. Mỗi câu viết lại phải GIỮ ý của câu gốc rồi mới thêm.",
        keyPoints: [
          "Ba cách của cô tách bạch: vị ngữ / so sánh–nhân hoá / cảm xúc. Đề nào làm đúng cách của đề ấy.",
          "Giữ ý câu gốc, thêm vào, không thay bằng ý khác."
        ],
        outline: [
          "(a) Mặt trời lên cao + 1-2 vị ngữ nữa (rải ánh nắng…, làm… sáng rực…).",
          "(b) Mây trắng bồng bềnh + hình ảnh so sánh có từ “như/tựa” hoặc hành động của người gán cho mây.",
          "(c) Giọt sương đọng trên lá non + từ chỉ cảm xúc hoặc câu hỏi/câu cảm.",
          "(d) Hoa đào + màu sắc/hình dạng + hoạt động hoặc so sánh."
        ],
        checklist: [
          { t: "[(a) 1/2] Câu (a) vẫn có ý “mặt trời lên cao” và có thêm ÍT NHẤT MỘT vị ngữ nữa (tổng 2-3 vị ngữ hoặc là câu ghép).", p: 1 },
          { t: "[(b) 1/2] Câu (b) có SO SÁNH rõ hai vế hoặc NHÂN HOÁ rõ (gán hành động của người cho mây).", p: 1 },
          { t: "[(c) 1/2] Câu (c) có từ chỉ cảm xúc HOẶC là câu cảm/câu hỏi bộc lộ cảm xúc.", p: 1 },
          { t: "[(d) 1/2] Câu (d) tả hoa đào có màu sắc/hình dạng VÀ có hoạt động, so sánh hoặc nhân hoá (không chỉ nói “hoa đào đẹp”).", p: 1 },
          { t: "[TRÌNH BÀY 1/2] Mỗi câu đủ chủ ngữ – vị ngữ, hết câu có dấu chấm (câu cảm/hỏi có dấu ! hoặc ?).", p: 1 },
          { t: "[TRÌNH BÀY 2/2] Viết hoa đầu câu, soát chính tả, không viết tắt.", p: 1 }
        ],
        tag: "phiếu 16 · Bài 1 (viết câu)"
      },
      {
        type: "write", q: "Phiếu 16, Bài 2 (viết giấy). Viết một đoạn văn tả cảnh MÙA HÈ ở nơi em ở, theo trình tự không gian từ trên xuống dưới: mở đoạn – thân đoạn – kết đoạn, câu văn sinh động, uyển chuyển.",
        lines: 12,
        hint: "Khung của cô: Mở đoạn (giới thiệu mùa hè nơi em ở) → Thân đoạn: bầu trời → mặt trời, nắng → không khí → đường phố → cây cối (phượng, bằng lăng, hoàng yến) → hoạt động của con người → Kết đoạn: cảm nghĩ về mùa hè. Chọn từ trong gợi ý nhưng viết lại bằng lời của em.",
        keyPoints: [
          "Đúng MÙA HÈ: phượng đỏ, bằng lăng tím, hoàng yến là hoa của mùa hè (đề tả mùa thu thì lại là lỗi sai chi tiết).",
          "Một trình tự duy nhất: trên xuống dưới, không nhảy lên xuống.",
          "Câu có 2-3 vị ngữ hoặc câu ghép; có so sánh/nhân hoá; có ít nhất một chỗ bộc lộ cảm xúc."
        ],
        outline: [
          "Mở đoạn (1-2 câu): giới thiệu mùa hè nơi em ở (như ví dụ: “Mùa hạ đến, khoác lên … một bộ áo hoa mới…”).",
          "Thân đoạn — trên cao: bầu trời xanh, mặt trời, ánh nắng.",
          "Thân đoạn — tầm thấp: không khí nóng, đường phố tấp nập, cây cối (phượng/bằng lăng/hoàng yến) khoe sắc.",
          "Thân đoạn — hoạt động của con người: bơi lội, ăn kem, nghỉ mát.",
          "Kết đoạn (1-2 câu): cảm nghĩ về mùa hè (rực rỡ, sôi động, ngóng hè về…)."
        ],
        checklist: [
          { t: "[BÁM ĐỀ 1/3] Có câu MỞ đoạn giới thiệu mùa hè ở nơi em ở.", p: 1 },
          { t: "[BÁM ĐỀ 2/3] Có câu KẾT đoạn nêu cảm nghĩ của em về mùa hè.", p: 1 },
          { t: "[BÁM ĐỀ 3/3] Đúng MÙA HÈ: mọi chi tiết đều của mùa hè, không lẫn chi tiết mùa khác.", p: 1 },
          { t: "[Ý + TRÌNH TỰ 1/3] Thân đoạn đi theo MỘT trình tự không gian từ trên xuống dưới, không nhảy lên xuống.", p: 1 },
          { t: "[Ý + TRÌNH TỰ 2/3] Có ít nhất 4 đối tượng khác nhau trong gợi ý (bầu trời, mặt trời/nắng, không khí, đường phố, cây cối…).", p: 1 },
          { t: "[Ý + TRÌNH TỰ 3/3] Có hoạt động của con người, các ý không lặp nhau.", p: 1 },
          { t: "[CÂU VĂN 1/2] Có ít nhất 2 câu mềm mại: 2-3 vị ngữ hoặc câu ghép, đúng trình tự sự vật + đặc điểm + hoạt động.", p: 1 },
          { t: "[CÂU VĂN 2/2] Có ít nhất 2 hình ảnh SO SÁNH hoặc NHÂN HOÁ bằng lời của em (không chép nguyên gợi ý).", p: 1 },
          { t: "[CẢM XÚC + TRÌNH BÀY 1/2] Có ít nhất một chỗ bộc lộ cảm xúc: từ chỉ cảm xúc hoặc câu cảm/câu hỏi.", p: 1 },
          { t: "[CẢM XÚC + TRÌNH BÀY 2/2] Viết liền một đoạn (không tự ý xuống dòng), viết hoa đầu câu, soát chính tả.", p: 1 }
        ],
        tag: "phiếu 16 · Bài 2 (viết đoạn)"
      }
    ]
  };

  // ================= PHẦN B — chữa lỗi hồ mùa thu + tăng cường =================
  var B = {
    title: "Phần B — Chữa lỗi “hồ vào thu” + tăng cường (dàn ý chung, hồ theo thời gian)",
    minutes: 18,
    items: [
      mc("Đề: “Viết đoạn văn tả hồ nước vào thu.” Một bạn viết: “Ven hồ, hoa phượng đỏ rực, bằng lăng nở tím biếc…”. Lỗi cô chỉ ra ở bài về nhà này là gì?",
        ["Sai chi tiết và lạc đề: phượng, bằng lăng là hoa của MÙA HÈ, bài chưa tả hồ vào thu.", "Viết quá ngắn.", "Chữ viết xấu.", "Không có tên hồ."], 0,
        "Vở cô, lỗi cơ bản: “tả hồ nhưng không tả hồ vào thu (lạc đề), sai chi tiết: phượng đỏ, bằng lăng tím… là mùa hè”. Nhận xét lặp lại nhiều nhất của cô cho cả lớp: “chưa tả hồ vào mùa thu / chưa rõ đặc trưng hồ nước vào thu”.", "vở 16 · mục I chữa bài"),
      mc("Dòng nào toàn là nét ĐẶC TRƯNG của mùa THU (theo vở cô và bảng cây cối ven hồ)?",
        ["Phượng đỏ, bằng lăng tím, hoàng yến vàng", "Tiết trời mát mẻ hơn, lá vàng và rụng xuống, hương hoa sữa, hương cốm, hàng liễu", "Cây trơ trụi, cành khẳng khiu, trời giá rét", "Trăm hoa đua nở, mưa xuân lất phất"], 1,
        "Bảng tăng cường: mùa thu – hoa sữa, liễu; vở cô: tiết trời mát mẻ hơn, lá vàng và rụng xuống, hương hoa sữa, hương cốm. Dòng 1 là mùa hè, dòng 3 là mùa đông, dòng 4 là mùa xuân.", "vở 16 + TC 28/10"),
      mc("Ghép đúng MÙA – CÂY CỐI ven hồ theo bảng của cô: “cây cối trơ trụi, chỉ còn những nhánh cành khẳng khiu” là mùa nào?",
        ["Mùa đông", "Mùa xuân", "Mùa hè", "Mùa thu"], 0,
        "Bảng tăng cường: mùa đông – cây cối trơ trụi, chỉ còn những nhánh cành khẳng khiu; thu – hoa sữa, liễu; xuân – trăm hoa đua nở; hè – phượng, bằng lăng, muồng hoàng yến, lộc vừng.", "TC 28/10 · bảng hồ"),
      { type: "order", q: "Tăng cường 28/10: sắp xếp 5 câu tả HỒ GƯƠM theo các khoảng thời gian trong ngày (trình tự thời gian). Bấm theo thứ tự đúng.",
        parts: [
          "(1) Màn đêm buông xuống, mặt hồ sẫm màu như một tấm nhung đen, lung linh phản chiếu những vệt sáng đủ màu của ánh đèn điện.",
          "(2) Sáng sớm, hồ thấp thoáng trong làn sương mỏng như được phủ một tấm khăn voan.",
          "(3) Khi mặt trời từ từ nhô lên, vén màn sương mỏng, mặt hồ ánh lên sắc hồng lấp lánh những vệt sáng long lanh.",
          "(4) Hoàng hôn, mặt trời khuất dần sau những rặng cây, mặt hồ vàng rực lên như một chiếc gương quý làm bằng vàng ròng.",
          "(5) Ban trưa, bầu trời xanh ngắt, mặt hồ ngời lên sắc xanh biếc như một viên ngọc thạch quý giá."],
        answer: [1, 2, 4, 3, 0],
        why: "Thứ tự (2)→(3)→(5)→(4)→(1): sáng sớm → bình minh → ban trưa → hoàng hôn → đêm. Các câu bám sát cụm từ trong bảng cô cho (khăn voan, vén màn sương, ngọc thạch, gương bằng vàng ròng, tấm nhung đen).", tag: "TC 28/10 · hồ theo thời gian · tự soạn từ bảng" },
      mc("Dàn ý chung của cô (TC 27/10): thân đoạn tả theo trình tự THỜI GIAN thì chọn các thời điểm nào? Theo trình tự KHÔNG GIAN thì đi theo hướng nào?",
        ["Thời gian: sáng sớm – ban trưa – hoàng hôn – khi đêm xuống. Không gian: từ trên xuống dưới, từ bao quát đến chi tiết.", "Thời gian: tối – sáng – trưa. Không gian: từ dưới lên trên.", "Thời gian: chọn tất cả mọi giờ trong ngày, không bỏ giờ nào. Không gian: tả lần lượt từng thứ.", "Cả hai đều tả từ chi tiết đến bao quát."], 0,
        "Dàn ý chung: Thời gian = sáng sớm (bình minh), ban trưa, hoàng hôn, khi đêm xuống (chọn vài thời điểm tiêu biểu). Không gian = từ trên xuống dưới, từ bao quát đến chi tiết: bầu trời, mặt nước, cảnh vật xung quanh, hoạt động của con người. Lưu ý: chú trọng đặc điểm nổi bật, tránh dàn trải.", "TC 27/10 · dàn ý chung"),
      mc("Mẫu câu miêu tả của cô: “A thu hút người ngắm bởi…”. Câu nào dùng ĐÚNG mẫu này để tả cầu Thê Húc?",
        ["Cầu Thê Húc thu hút người ngắm bởi sắc đỏ son rực rỡ và dáng cầu cong cong như một dải lụa mềm mại.", "Cầu Thê Húc ở Hồ Gươm.", "Cầu Thê Húc đẹp quá đẹp.", "Em đi qua cầu Thê Húc."], 0,
        "Mẫu B3 trong dàn ý chung: A thu hút người ngắm bởi… Câu đúng còn gộp nhiều đặc điểm (màu sắc + hình dáng) trong một câu và có so sánh (như một dải lụa) — đúng bước B5 và B4 của cô.", "TC 27/10 · mẫu câu"),
      mc("Dàn ý chung bước B5 dạy gì về câu văn miêu tả?",
        ["Mỗi câu chỉ nên nói một đặc điểm cho dễ hiểu.", "Nên miêu tả nhiều đặc điểm của sự vật trong MỘT câu văn (nhấn lướt phù hợp).", "Không nên dùng so sánh, nhân hoá.", "Chỉ dùng từ thông báo như xanh, cong."], 1,
        "B5: miêu tả nhiều đặc điểm trong một câu. B2 còn dặn dùng từ miêu tả (xanh biếc, xanh ngọc, cong cong, uốn lượn) thay cho từ thông báo (xanh, cong).", "TC 27/10 · B2, B5"),
      {
        type: "write", q: "Viết lại bài về nhà phiếu 15 (viết giấy). Viết một đoạn văn tả HỒ NƯỚC VÀO THU (hồ Gươm, hồ Tây hoặc hồ gần nhà): mở đoạn – thân đoạn – kết đoạn, nhớ NÊU RÕ ĐẶC TRƯNG CỦA MÙA THU.",
        lines: 12,
        hint: "Nhận xét cô dành cho bài này: “chưa tả rõ đặc trưng của hồ nước vào mùa thu”. Khi viết, tự hỏi ở mỗi câu: câu này có phải là của MÙA THU không? Chọn ít di tích nổi bật (Tháp Rùa, Tháp Bút) rồi tả kỹ, tránh dàn trải. Gợi ý thu: tiết trời mát, lá vàng rơi, hoa sữa, liễu, hương cốm, nắng dịu.",
        keyPoints: [
          "Đặc trưng thu phải xuất hiện NHIỀU CHỖ (cây cối ven hồ, con đường, mùi hương, không khí), không chỉ một câu mở đoạn.",
          "Không lẫn chi tiết mùa hè (phượng, bằng lăng, hoàng yến).",
          "Tả bao quát trước, chi tiết sau; chọn 1-2 di tích nổi bật và dành câu văn đẹp cho chúng."
        ],
        outline: [
          "Mở đoạn: “Vào mùa thu, hồ … khoác lên mình vẻ đẹp dịu dàng và thơ mộng…” (có chữ thu, giới thiệu hồ).",
          "Thân đoạn — bao quát: nhìn từ xa, hồ trong nắng thu như một bức tranh / chiếc gương.",
          "Thân đoạn — cảnh sắc thiên nhiên mùa thu: hàng cây thay lá, lá vàng rơi, hoa sữa, liễu, tiết trời mát.",
          "Thân đoạn — di tích nổi bật (Tháp Rùa, Tháp Bút…) dưới bầu trời thu + hoạt động con người (gánh cốm, người đi dạo).",
          "Kết đoạn: cảm nghĩ về hồ vào thu, lời mời/mong muốn gìn giữ."
        ],
        checklist: [
          { t: "[BÁM ĐỀ 1/3] Có câu MỞ đoạn giới thiệu hồ và nhắc rõ MÙA THU.", p: 1 },
          { t: "[BÁM ĐỀ 2/3] Có câu KẾT đoạn nêu cảm nghĩ về hồ vào thu.", p: 1 },
          { t: "[BÁM ĐỀ 3/3] Đúng đề: tả HỒ NƯỚC (nêu tên hồ), viết thành một đoạn văn.", p: 1 },
          { t: "[ĐẶC TRƯNG THU 1/3] Có ÍT NHẤT 3 nét đặc trưng mùa thu khác nhau (lá vàng rơi, hoa sữa, liễu, hương cốm, trời mát, nắng dịu…).", p: 1 },
          { t: "[ĐẶC TRƯNG THU 2/3] KHÔNG lẫn chi tiết của mùa hè hay mùa khác (phượng đỏ, bằng lăng tím, hoàng yến…).", p: 1 },
          { t: "[ĐẶC TRƯNG THU 3/3] Nét thu gắn vào cảnh cụ thể của hồ (con đường quanh hồ, cây ven hồ, di tích dưới trời thu), không chỉ liệt kê.", p: 1 },
          { t: "[Ý + TRÌNH TỰ 1/2] Tả BAO QUÁT (nhìn từ xa) đứng trước, rồi mới tả chi tiết.", p: 1 },
          { t: "[Ý + TRÌNH TỰ 2/2] Chọn 1-2 di tích/đặc điểm NỔI BẬT và tả kỹ, không dàn trải; có hoạt động của con người.", p: 1 },
          { t: "[CÂU VĂN + TRÌNH BÀY 1/2] Có ít nhất 2 hình ảnh so sánh/nhân hoá; có câu 2-3 vị ngữ hoặc câu ghép; có chỗ bộc lộ cảm xúc.", p: 1 },
          { t: "[CÂU VĂN + TRÌNH BÀY 2/2] Viết liền một đoạn (không tự ý xuống dòng), viết hoa đầu câu, soát chính tả, chữ rõ ràng.", p: 1 }
        ],
        tag: "chữa phiếu 15 · hồ vào thu"
      }
    ]
  };

  // ================= ĐỀ KỂ CHUYỆN SÁNG TẠO (tăng cường, pptx "Kể chuyện sáng tạo") =================
  var C = {
    title: "Kể chuyện sáng tạo — đóng vai nhân vật (ngữ liệu “Thanh âm của gió”)",
    minutes: 20,
    passageTitle: "Truyện gốc — Thanh âm của gió",
    passage: PASSAGE,
    items: [
      mc("Theo slide của cô, kể chuyện SÁNG TẠO dựa vào một câu chuyện KHÔNG gồm cách nào sau đây?",
        ["Bổ sung chi tiết (lời kể, tả, lời thoại, suy nghĩ của nhân vật)", "Thay hoặc viết tiếp đoạn kết của truyện", "Đóng vai một nhân vật để kể lại đoạn truyện", "Chép lại nguyên văn truyện gốc rồi đổi tên nhân vật"], 3,
        "Slide cô: ba cách — (1) bổ sung chi tiết, (2) thay hoặc viết tiếp đoạn kết, (3) đóng vai một nhân vật. Chép nguyên văn không phải sáng tạo.", "tăng cường · kể chuyện sáng tạo"),
      mc("Em đóng vai bạn Văn kể lại buổi chiều bịt tai nghe gió. Mở đoạn nào ĐÚNG khung của cô?",
        ["Xin chào các bạn, tớ là Văn. Hôm nay tớ sẽ kể cho các bạn nghe câu chuyện về buổi chiều chăn trâu mà tớ không thể nào quên.", "“Thanh âm của gió” là một trong những câu chuyện mà tôi yêu thích nhất.", "Truyện kể về Văn, Bống, Điệp và Thành đi chăn trâu.", "Chúng tôi đi chăn trâu, ngày nào cũng qua suối."], 0,
        "Khung đóng vai: “Xin chào các bạn, tôi/tớ là … Hôm nay … sẽ kể cho các bạn nghe câu chuyện … mà tớ không thể nào quên.” Câu “Thanh âm của gió là một trong những câu chuyện…” là mở đoạn của kiểu GIỮ NGUYÊN ngôi kể; câu “Truyện kể về Văn, Bống…” kể ở ngôi thứ ba; câu “Chúng tôi đi chăn trâu…” là chép nguyên văn.", "tăng cường · slide 3"),
      mc("Câu nào dưới đây BỔ SUNG SUY NGHĨ của nhân vật Văn (không có trong truyện gốc)?",
        ["Tớ nghĩ thầm: “Bịt tai vào thì điếc đặc chứ nghe ngóng cái nỗi gì?”", "Bống nói: “Ơ, em bịt tai lại nghe tiếng gió lạ lắm.”", "Chiều đã muộn, mặt trời xuống thật thấp.", "Chúng tôi lùa trâu về."], 0,
        "Bài mẫu của cô có đúng câu suy nghĩ này. Lời Bống nói, cảnh chiều muộn, việc lùa trâu đều có sẵn trong truyện gốc. Bổ sung chi tiết = thêm hành động, lời nói, suy nghĩ, tả ngoại cảnh mà truyện chưa kể.", "tăng cường · slide 6"),
      mc("Viết tiếp đoạn kết cho truyện “Cánh đồng hoa” (các bạn biến bãi rác thành cánh đồng hoa). Đoạn kết nào hợp lý với mạch truyện và ý nghĩa bảo vệ môi trường?",
        ["Mùa xuân năm sau, cánh đồng hoa trở thành nơi tổ chức Lễ hội Mùa xuân; khách đến được tự tay trồng thêm cây mới, các bạn mỉm cười tự hào.", "Mùa xuân năm sau, mọi người lại mang rác tới đổ đầy cánh đồng.", "Các bạn bỏ làng đi nơi khác sống.", "Cánh đồng hoa biến mất vì chẳng ai quan tâm."], 0,
        "Bài mẫu của cô: kết sáng tạo là cảnh Lễ hội Mùa xuân, khách mang mầm cây tới trồng, nhóm bạn tự hào, rồi bài học “từ một hành động nhỏ…”. Đoạn kết phải nối đúng mạch và giữ nguyên ý nghĩa của truyện.", "tăng cường · slide 8"),
      mc("Kể lại truyện theo kiểu GIỮ NGUYÊN ngôi kể thì kết đoạn theo khung của cô là gì?",
        ["“Câu chuyện thật … (ý nghĩa, thú vị, xúc động…). Truyện giúp chúng ta nhận ra … (bài học/ý nghĩa).”", "“Xin chào các bạn, tớ là …”", "“Chuyện kể rằng …”", "Không cần kết đoạn."], 0,
        "Slide 3 mục a: mở “‘A’ là một trong những câu chuyện … mà tôi yêu thích nhất”, thân “Chuyện kể rằng…”, kết “Câu chuyện thật … Truyện giúp chúng ta nhận ra …”.", "tăng cường · slide 3"),
      {
        type: "write", q: "Viết đoạn văn tưởng tượng bằng cách ĐÓNG VAI (viết giấy). Em đóng vai BỐNG (em của người kể) kể lại buổi chiều bịt tai nghe tiếng gió, khoảng 8-10 câu.",
        lines: 12,
        hint: "Theo bài mẫu cô (đóng vai Văn): mở đoạn “Xin chào các bạn, tớ là Bống…”, kể theo thứ tự diễn biến, THÊM suy nghĩ – hành động – lời thoại – tả cảnh (suối, nắng chiều, gió), kết bằng sự việc cuối cùng + cảm nghĩ. Dùng ngôi “tớ” từ đầu đến cuối. Bống là người phát hiện ra trò chơi, nên tả vì sao Bống nghĩ ra.",
        keyPoints: [
          "Đúng vai: xưng “tớ/em” của Bống nhất quán; không lẫn sang ngôi “chúng tôi/họ”.",
          "Giữ đúng diễn biến truyện gốc (bịt tai → mỗi bạn nghe một thanh âm → Văn la “đói” → lùa trâu về → kể bố mẹ).",
          "Sáng tạo = thêm chi tiết mà truyện chưa kể (suy nghĩ, cảm giác, tả cảnh)."
        ],
        outline: [
          "Mở đoạn: “Xin chào các bạn, tớ là Bống. Hôm nay tớ sẽ kể…”.",
          "Thân đoạn 1: chiều chăn trâu ven suối, tả cảnh (suối, nắng, gió) + Bống phát hiện ra tiếng gió khi bịt tai (thêm suy nghĩ/cảm giác của Bống).",
          "Thân đoạn 2: anh Văn, Điệp, Thành thử theo, mỗi người nghe một thanh âm (thêm lời thoại, biểu cảm).",
          "Thân đoạn 3: Văn la “đói”, cả hội giật mình, lùa trâu về, tối kể bố mẹ.",
          "Kết đoạn: sự việc cuối + cảm nghĩ của Bống."
        ],
        checklist: [
          { t: "[ĐÚNG VAI 1/3] Mở đoạn đúng khung: “Xin chào các bạn, tớ là Bống…” và nói sẽ kể câu chuyện nào.", p: 1 },
          { t: "[ĐÚNG VAI 2/3] Xưng “tớ/em” của Bống nhất quán suốt bài, không lẫn ngôi kể.", p: 1 },
          { t: "[ĐÚNG VAI 3/3] Giữ đúng các diễn biến chính của truyện gốc (bịt tai → mỗi bạn nghe một thanh âm → Văn la “đói” → về → kể bố mẹ).", p: 1 },
          { t: "[CHI TIẾT SÁNG TẠO 1/4] Có ÍT NHẤT MỘT suy nghĩ hoặc cảm giác của Bống mà truyện gốc chưa kể.", p: 1 },
          { t: "[CHI TIẾT SÁNG TẠO 2/4] Có ÍT NHẤT MỘT lời thoại hoặc hành động mới của một bạn (Văn, Điệp, Thành).", p: 1 },
          { t: "[CHI TIẾT SÁNG TẠO 3/4] Có tả ngoại cảnh (suối, nắng chiều, cỏ, gió…) bằng từ miêu tả, không chỉ từ thông báo.", p: 1 },
          { t: "[CHI TIẾT SÁNG TẠO 4/4] Không chép nguyên văn từng câu của truyện gốc (viết lại bằng lời của Bống).", p: 1 },
          { t: "[DIỄN ĐẠT 1/3] Có ít nhất 2 câu sinh động: so sánh/nhân hoá hoặc 2-3 vị ngữ.", p: 1 },
          { t: "[DIỄN ĐẠT 2/3] Kết đoạn bằng sự việc cuối cùng và cảm nghĩ của Bống.", p: 1 },
          { t: "[DIỄN ĐẠT 3/3] Viết liền một đoạn, câu đủ chủ ngữ – vị ngữ, viết hoa, soát chính tả.", p: 1 }
        ],
        tag: "tăng cường · đóng vai kể chuyện"
      }
    ]
  };

  // Xoay vị trí đáp án đúng theo quy tắc CỐ ĐỊNH (không ngẫu nhiên) để đáp án không dồn vào một chữ cái.
  var mcN = 1;
  [A, B, C].forEach(function (sec) {
    sec.items.forEach(function (it) {
      if (it.type !== "mc") return;
      var k = (mcN * 3 + 1) % it.options.length; mcN++;
      if (!k) return;
      var o = it.options.slice(), n = o.length, rot = [];
      for (var i = 0; i < n; i++) rot[(i + k) % n] = o[i];
      it.options = rot; it.answer = (it.answer + k) % n;
    });
  });

  function autoOnly(sec, title, min) {
    var r = { title: title, minutes: min, items: sec.items.filter(function (x) { return x.type !== "write"; }) };
    if (sec.passage) { r.passage = sec.passage; r.passageTitle = sec.passageTitle; }
    return r;
  }

  window.DGS_DATA.van_extra = (window.DGS_DATA.van_extra || []).concat([
    {
      id: "van-nn16-full", mode: "full", name: "Buổi 16 · Bình Ngô Đại Cáo — Viết câu văn tả cảnh · Đề Full 40 phút", minutes: 40,
      intro: "Buổi 16 (25/10): Cách viết câu văn tả cảnh. Chia giờ: Phần A 22 phút (tám câu chọn/sắp xếp khoảng 8 phút, viết 4 câu khoảng 4 phút, viết đoạn mùa hè khoảng 10 phút); Phần B 18 phút (bảy câu khoảng 7 phút, viết lại đoạn hồ vào THU khoảng 11 phút). Viết bài lên giấy, hết giờ tự chấm theo dàn ý rồi ba mẹ duyệt.",
      sections: [A, B]
    },
    {
      id: "van-nn16-nhanh", mode: "short", name: "Buổi 16 · Chi Lăng — Viết câu văn tả cảnh · Đề Nhanh 15 phút", minutes: 15,
      intro: "Chỉ gồm câu chọn đáp án và sắp xếp câu của hai phần (cách viết câu, mùa thu, hồ theo thời gian, dàn ý chung). Dùng khi có ít thời gian hoặc ôn lại lần hai.",
      sections: [autoOnly(A, "Phần A — Phiếu 16", 8), autoOnly(B, "Phần B — Hồ vào thu + tăng cường", 7)]
    },
    {
      id: "van-nn16-sang-tao", mode: "full", name: "Tăng cường · Thánh Gióng — Kể chuyện sáng tạo · 20 phút", minutes: 20,
      intro: "Tăng cường: kể chuyện sáng tạo (bổ sung chi tiết, viết tiếp đoạn kết, đóng vai nhân vật). Năm câu chọn khoảng 6 phút rồi viết đoạn đóng vai Bống khoảng 14 phút; có truyện gốc “Thanh âm của gió” để đối chiếu. Viết giấy, tự chấm theo dàn ý rồi ba mẹ duyệt.",
      sections: [C]
    }
  ]);
})();
