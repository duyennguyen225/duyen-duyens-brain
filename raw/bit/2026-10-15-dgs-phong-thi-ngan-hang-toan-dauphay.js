window.DGS_DATA = window.DGS_DATA || {};
(window.DGS_DATA.toan_extra = window.DGS_DATA.toan_extra || []).push({
  id: "toan-dauphay",
  mode: "short",
  name: "Đề Bẫy dấu phẩy — 20 phút",
  minutes: 20,
  intro: "Mẹo chung: ƯỚC LƯỢNG TRƯỚC (làm tròn các số về số nguyên gần nhất để biết đáp án khoảng bao nhiêu), ĐẾM CHỮ SỐ THẬP PHÂN SAU (đặt dấu phẩy ở bước cuối rồi đối chiếu lại với ước lượng). Chia giờ: 12 câu trắc nghiệm khoảng 10 phút, 2 bài tự luận khoảng 10 phút.",
  sections: [
    {
      title: "Phần A — Phép tính nhanh (12 câu)",
      minutes: 10,
      items: [
        {
          type: "mc",
          q: "151,1 − 90,859 = ?",
          options: ["A. 61,241", "B. 60,251", "C. 60,241", "D. 59,241"],
          answer: 2,
          why: "Đặt các dấu phẩy thẳng cột, số 151,1 chỉ có 1 chữ số thập phân nên viết thêm 00 thành 151,100 rồi trừ như số tự nhiên: 151,100 − 90,859 = 60,241. Ước lượng: 151 − 91 = 60 nên đáp án phải gần 60. Bẫy: không thêm 0 nên trừ lệch hàng. (Nguồn: MathSpace giữa kì I)",
          tag: "cộng trừ khác số chữ số thập phân"
        },
        {
          type: "mc",
          q: "6,8 × 54 = ?",
          options: ["A. 36,72", "B. 367,2", "C. 3672", "D. 3,672"],
          answer: 1,
          why: "Nhân như số tự nhiên: 68 × 54 = 3672. Thừa số 6,8 có 1 chữ số thập phân nên tích có 1 chữ số thập phân: 367,2. Ước lượng: 7 × 54 ≈ 378 nên đáp án phải gần 370. (Nguồn: MathSpace giữa kì I)",
          tag: "nhân số thập phân với số tự nhiên"
        },
        {
          type: "mc",
          q: "0,3 × 0,2 = ?",
          options: ["A. 0,6", "B. 0,06", "C. 0,006", "D. 6"],
          answer: 1,
          why: "Nhân như số tự nhiên 3 × 2 = 6, rồi ĐẾM TỔNG số chữ số thập phân của hai thừa số: 1 + 1 = 2 chữ số, nên phải tách 2 chữ số từ phải sang: viết 6 thành 0,06 (thêm số 0 đằng trước). Ước lượng: 0,3 × 0,2 là 3 phần mười của 2 phần mười, rất bé, nhỏ hơn 0,1 nên loại A. (Câu tự soạn)",
          tag: "nhân 2 số thập phân (phải thêm 0)"
        },
        {
          type: "mc",
          q: "2,5 × 1,6 = ?",
          options: ["A. 40", "B. 0,4", "C. 400", "D. 4"],
          answer: 3,
          why: "Nhân như số tự nhiên 25 × 16 = 400. Tổng số chữ số thập phân của hai thừa số là 1 + 1 = 2, nên tách 2 chữ số: 4,00 = 4 (hai chữ số 0 ở cuối phần thập phân có thể bỏ). Ước lượng: 2,5 × 1,6 gần 2,5 × 2 = 5 (hơi nhỏ hơn 5) nên đáp án 4 hợp lý. Bẫy: bỏ quên không tách dấu phẩy nên ra 400, hoặc chỉ tách 1 chữ số ra 40. (Câu tự soạn)",
          tag: "nhân 2 số thập phân (tích tận cùng 0)"
        },
        {
          type: "mc",
          q: "52,6 × 0,01 = ?",
          options: ["A. 0,526", "B. 5,26", "C. 526", "D. 0,0526"],
          answer: 0,
          why: "Nhân với 0,01 cũng như chia cho 100, nên dời dấu phẩy sang TRÁI 2 chữ số: 52,6 thành 0,526 (nhân với số bé hơn 1 thì tích phải BÉ hơn 52,6). Bẫy: dời sang phải (526) hoặc chỉ dời 1 chữ số (5,26) hoặc dời 3 chữ số (0,0526). (Câu tự soạn)",
          tag: "nhân với 0,01"
        },
        {
          type: "mc",
          q: "14,45 : 0,1 = ?",
          options: ["A. 1,445", "B. 144,5", "C. 14,45", "D. 1445"],
          answer: 1,
          why: "Chia cho 0,1 cũng như nhân với 10, nên dời dấu phẩy sang PHẢI 1 chữ số: 144,5. Ước lượng: chia cho số bé hơn 1 thì thương phải LỚN hơn 14,45 nên loại A và C. (Nguồn: MathSpace giữa kì I)",
          tag: "chia cho 0,1"
        },
        {
          type: "mc",
          q: "3,24 : 4 = ?",
          options: ["A. 8,1", "B. 0,081", "C. 0,81", "D. 81"],
          answer: 2,
          why: "Chia phần nguyên trước: 3 : 4 được 0, viết 0 và đặt dấu phẩy ở thương, rồi hạ chữ số đầu tiên của phần thập phân: 32 : 4 = 8, hạ 4: 4 : 4 = 1. Thương là 0,81. Ước lượng: 3,24 : 4 nhỏ hơn 1 (vì 3,24 < 4) và gần 3 : 4 = 0,75. Bẫy: viết 8,1 hoặc 0,081 vì đặt sai chỗ dấu phẩy của thương. (Câu tự soạn)",
          tag: "chia số thập phân cho số tự nhiên"
        },
        {
          type: "mc",
          q: "23,56 : 6,2 = ?",
          options: ["A. 3,8", "B. 38", "C. 0,38", "D. 3,08"],
          answer: 0,
          why: "Dời dấu phẩy của CẢ số bị chia và số chia sang phải cùng 1 chữ số (vì số chia 6,2 có 1 chữ số thập phân): 235,6 : 62 = 3,8. Ước lượng: 24 : 6 = 4 nên thương phải gần 4. Bẫy: chỉ dời dấu phẩy của số chia, hoặc bỏ sót chữ số 0 nên ra 3,08. (Nguồn: MathSpace giữa kì I)",
          tag: "chia cho số thập phân"
        },
        {
          type: "mc",
          q: "9 : 0,25 = ?",
          options: ["A. 3,6", "B. 36", "C. 360", "D. 0,36"],
          answer: 1,
          why: "Số chia 0,25 có 2 chữ số thập phân nên dời dấu phẩy cả hai số sang phải 2 chữ số. Số bị chia 9 không có dấu phẩy nên phải THÊM 2 chữ số 0: 9 thành 900. Khi đó 900 : 25 = 36. Ước lượng: 0,25 là một phần tư, 9 chứa 36 phần tư (mỗi đơn vị có 4 phần tư), thương phải lớn hơn 9. (Câu tự soạn)",
          tag: "chia cho số thập phân (thêm 0)"
        },
        {
          type: "mc",
          q: "7 : 4 = ?",
          options: ["A. 17,5", "B. 0,175", "C. 1,25", "D. 1,75"],
          answer: 3,
          why: "7 : 4 được 1 dư 3. Muốn chia tiếp, viết dấu phẩy ở thương, thêm 0 vào số dư: 30 : 4 = 7 dư 2, thêm 0 nữa: 20 : 4 = 5. Thương là 1,75. Ước lượng: 7 : 4 nằm giữa 1 và 2 (vì 4 × 1 = 4, 4 × 2 = 8) nên đáp án phải có phần nguyên là 1, loại A và B. (Câu tự soạn)",
          tag: "chia ra thương thập phân"
        },
        {
          type: "mc",
          q: "2345 kg = ? tấn",
          options: ["A. 23,45 tấn", "B. 0,2345 tấn", "C. 2,345 tấn", "D. 234,5 tấn"],
          answer: 2,
          why: "1 tấn = 1000 kg nên đổi từ kg sang tấn là chia cho 1000, tức dời dấu phẩy sang TRÁI 3 chữ số: 2345 thành 2,345. Ước lượng: 2345 kg hơn 2 tấn một chút nên đáp án phải gần 2. (Nguồn: MathSpace giữa kì I)",
          tag: "đổi đơn vị"
        },
        {
          type: "mc",
          q: "Số nào lớn nhất trong các số: 0,45; 0,405; 0,5; 0,099?",
          options: ["A. 0,45", "B. 0,405", "C. 0,5", "D. 0,099"],
          answer: 2,
          why: "Các số đều có phần nguyên 0, so tiếp phần mười: 0,5 có 5 phần mười, còn 0,45 và 0,405 có 4 phần mười, 0,099 có 0 phần mười. Nên 0,5 lớn nhất. Cách chắc ăn: viết thêm 0 cho cùng số chữ số thập phân: 0,500; 0,450; 0,405; 0,099 rồi so như số tự nhiên (500 lớn nhất). Bẫy: tưởng số có nhiều chữ số hơn thì lớn hơn (0,405 lớn hơn 0,5). (Câu tự soạn)",
          tag: "so sánh số thập phân"
        }
      ]
    },
    {
      title: "Phần B — Lời giải có dấu phẩy (2 bài)",
      minutes: 10,
      items: [
        {
          type: "write",
          q: "Cô Lan có 150 nghìn đồng. Cô mua 2,4 kg nho, giá mỗi ki-lô-gam nho là 45,5 nghìn đồng. Số tiền còn lại cô dùng hết để mua dưa hấu, giá mỗi ki-lô-gam dưa hấu là 5,1 nghìn đồng. Hỏi: (a) cô phải trả bao nhiêu tiền mua nho? (b) cô mua được bao nhiêu ki-lô-gam dưa hấu?",
          lines: 7,
          hint: "Khung 4 ô: Đề hỏi gì (tiền nho; số kg dưa) → Làm thế nào (nhân 2 số thập phân, trừ, rồi chia cho số thập phân) → Vì sao (đếm chữ số thập phân, dời dấu phẩy) → Thử lại (ước lượng, tính ngược).",
          keyPoints: [
            "Phép nhân 2,4 × 45,5: nhân như số tự nhiên 24 × 455 rồi đếm TỔNG số chữ số thập phân của hai thừa số (1 + 1 = 2) mới đặt dấu phẩy",
            "Phép trừ 150 − 109,2: đặt dấu phẩy thẳng cột, viết 150 thành 150,0 trước khi trừ",
            "Phép chia 40,8 : 5,1: dời dấu phẩy cả số bị chia và số chia sang phải 1 chữ số (thành 408 : 51)",
            "Có dòng ước lượng và thử lại cho thấy kết quả hợp lý (đơn vị nghìn đồng và ki-lô-gam)"
          ],
          checklist: [
            "Đặt tính thẳng cột dấu phẩy (cộng/trừ): phép 150 − 109,2 có dấu phẩy thẳng cột",
            "Phép nhân: đếm tổng số chữ số phần thập phân của 2 thừa số rồi mới đặt dấu phẩy",
            "Phép chia cho số thập phân: dời dấu phẩy cả số chia và số bị chia cùng số chữ số",
            "Có dòng ước lượng/thử lại cho thấy kết quả hợp lý (vd 2,4 × 45,5 gần 2 × 45 = 90 hoặc hơn một chút)",
            "Mỗi phép tính có câu lời giải ngắn đứng trước, đơn vị (nghìn đồng, kg) ghi sau mỗi kết quả",
            "Đáp số có đơn vị và đúng điều đề hỏi, cho cả (a) và (b)"
          ],
          solution: [
            "Đề hỏi gì: (a) tiền mua 2,4 kg nho; (b) số ki-lô-gam dưa hấu mua được bằng số tiền còn lại.",
            "Ước lượng trước: 2,4 kg nho giá khoảng 2 × 45 = 90 đến 3 × 46 = 138 nghìn đồng, nên tiền nho gần 110 nghìn đồng.",
            "Tiền mua nho: 2,4 × 45,5 = 109,2 (nghìn đồng). Làm: nhân như số tự nhiên 24 × 455 = 10 920; hai thừa số có 1 + 1 = 2 chữ số thập phân nên tách 2 chữ số từ phải sang: 109,20 = 109,2.",
            "Số tiền còn lại: 150 − 109,2 = 40,8 (nghìn đồng). Làm: đặt 150,0 − 109,2 thẳng cột dấu phẩy.",
            "Số ki-lô-gam dưa hấu: 40,8 : 5,1 = 408 : 51 = 8 (kg). Làm: số chia 5,1 có 1 chữ số thập phân nên dời dấu phẩy của cả 40,8 và 5,1 sang phải 1 chữ số.",
            "Thử lại: 5,1 × 8 = 40,8 (nghìn đồng); 109,2 + 40,8 = 150 (nghìn đồng), đúng bằng số tiền cô có.",
            "Đáp số có đơn vị: (a) 109,2 nghìn đồng (109 200 đồng); (b) 8 kg dưa hấu."
          ],
          answer: "(a) 109,2 nghìn đồng (109 200 đồng); (b) 8 kg dưa hấu",
          tag: "tự luận: nhân, trừ, chia số thập phân (tiền)"
        },
        {
          type: "write",
          q: "Một mảnh vườn hình chữ nhật có chiều dài 12,5 m, chiều rộng 6,4 m. Mỗi mét vuông đất cần tưới 1,5 lít nước. Bác Hùng tưới bằng thùng, mỗi thùng chứa 7,5 lít nước. Hỏi: (a) diện tích mảnh vườn là bao nhiêu mét vuông? (b) cần bao nhiêu lít nước để tưới cả mảnh vườn? (c) bác Hùng phải tưới đủ bao nhiêu thùng nước?",
          lines: 7,
          hint: "Khung 4 ô: Đề hỏi gì (diện tích; lít nước; số thùng) → Làm thế nào (nhân 2 số thập phân, nhân tiếp, rồi chia cho số thập phân) → Vì sao (đếm chữ số thập phân, dời dấu phẩy) → Thử lại (ước lượng, tính ngược).",
          keyPoints: [
            "Diện tích 12,5 × 6,4: nhân như số tự nhiên 125 × 64 = 8000, đếm TỔNG chữ số thập phân (1 + 1 = 2) ra 80,00 thì viết gọn là 80 (tích tận cùng là 0)",
            "Lượng nước 80 × 1,5: tách đúng 1 chữ số thập phân từ phải sang",
            "Số thùng 120 : 7,5: dời dấu phẩy cả hai số sang phải 1 chữ số (120 thành 1200, 7,5 thành 75) rồi chia 1200 : 75",
            "Đơn vị đi đúng chỗ: m² cho diện tích, lít cho nước, thùng cho số thùng"
          ],
          checklist: [
            "Đặt tính thẳng cột dấu phẩy (cộng/trừ): nếu có phép cộng/trừ thì viết thẳng cột, bài này kiểm tra bằng phép thử lại",
            "Phép nhân: đếm tổng số chữ số phần thập phân của 2 thừa số rồi mới đặt dấu phẩy",
            "Phép chia cho số thập phân: dời dấu phẩy cả số chia và số bị chia cùng số chữ số (thêm 0 nếu số bị chia thiếu)",
            "Có dòng ước lượng/thử lại cho thấy kết quả hợp lý (vd 12,5 × 6,4 gần 12 × 6 = 72, hơi lớn hơn một chút)",
            "Mỗi phép tính có câu lời giải ngắn đứng trước, ghi đơn vị m², lít, thùng",
            "Đáp số có đơn vị và trả lời đủ cả (a), (b), (c)"
          ],
          solution: [
            "Đề hỏi gì: (a) diện tích mảnh vườn; (b) lượng nước tưới cả vườn; (c) số thùng nước.",
            "Ước lượng trước: diện tích gần 12 × 6 = 72 đến 13 × 7 = 91 mét vuông, nên khoảng 80 mét vuông.",
            "Diện tích mảnh vườn: 12,5 × 6,4 = 80 (m²). Làm: nhân như số tự nhiên 125 × 64 = 8000; hai thừa số có 1 + 1 = 2 chữ số thập phân nên tách 2 chữ số: 80,00 = 80.",
            "Lượng nước cần tưới: 80 × 1,5 = 120 (lít). Làm: 80 × 15 = 1200, thừa số 1,5 có 1 chữ số thập phân nên tách 1 chữ số: 120,0 = 120.",
            "Số thùng nước: 120 : 7,5 = 1200 : 75 = 16 (thùng). Làm: số chia 7,5 có 1 chữ số thập phân nên dời dấu phẩy của cả hai số sang phải 1 chữ số: 120 thành 1200 (thêm 0), 7,5 thành 75.",
            "Thử lại: 7,5 × 16 = 120 (lít); 120 : 1,5 = 80 (m²), khớp với diện tích đã tính.",
            "Đáp số có đơn vị: (a) 80 m²; (b) 120 lít; (c) 16 thùng."
          ],
          answer: "(a) 80 m²; (b) 120 lít; (c) 16 thùng",
          tag: "tự luận: nhân, chia số thập phân (diện tích, lít)"
        }
      ]
    }
  ]
});
