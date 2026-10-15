// DATA MẪU để test engine "Phòng Thi DGS". Chỉ điền môn nào CHƯA có data thật (window.DGS_DATA.x).
// Sẽ bị thay bằng data-anh.js / data-toan.js / data-van.js thật.
(function () {
  var D = window.DGS_DATA = window.DGS_DATA || {};
  function mk(id, name, subtitle, des) { return { id: id, name: name, subtitle: subtitle, minutesNote: "(data mẫu)", _stub: true, des: des }; }

  if (!D.anh) D.anh = mk("anh", "English", "Đọc hiểu và viết (data mẫu)", [
    {
      id: "anh-full", mode: "full", name: "Đề Full (mẫu) - 6 phút", minutes: 6,
      intro: "Đề mẫu để test. Đọc bài trước, làm trắc nghiệm, rồi viết trên giấy.",
      sections: [
        {
          title: "Part A - Reading", minutes: 3, passageTitle: "The Night Telescope",
          passage: "Mai found an old telescope in her grandfather's shed. It was dusty, but the lens was still clear.\n\nThat night she pointed it at the sky and saw three tiny moons around a bright planet. She wrote the date in her notebook and felt proud.",
          items: [
            { type: "mc", q: "Where did Mai find the telescope?", options: ["A. In a shop", "B. In her grandfather's shed", "C. At school", "D. In her bedroom"], answer: 1, why: "Câu 1 của bài: 'in her grandfather's shed'.", tag: "chi tiết" },
            { type: "mc", q: "The word 'proud' is closest in meaning to:", options: ["A. pleased with herself", "B. afraid", "C. bored", "D. tired"], answer: 0, why: "Cô bé ghi lại ngày và thấy tự hào: hài lòng về việc mình làm.", tag: "nghĩa của từ" },
            { type: "mc", q: "Why did Mai write the date in her notebook?", options: ["A. She forgot her homework", "B. She wanted to remember the discovery", "C. Her teacher asked her", "D. The telescope was broken"], answer: 1, why: "Ghi ngày để nhớ lại khám phá: bằng chứng trong bài là cô thấy ba mặt trăng và ghi lại.", tag: "Why" }
          ]
        },
        {
          title: "Part B - Writing", minutes: 3,
          items: [
            {
              type: "write", q: "Tell about one time you discovered something new. What did you learn?", lines: 6,
              hint: "Khung 4 ô: Chuyện - Nghĩ - Làm - Học.",
              keyPoints: ["Có một khoảnh khắc cụ thể: ai, ở đâu, lúc nào", "Có điều con học được"],
              checklist: ["Câu đầu trả lời thẳng đề, không quá 15 từ", "Có ít nhất 1 tên/nơi/con số thật", "Tô vòng động từ: chuyện đã qua đều ở thì quá khứ", "Có câu kết nói điều con học được"],
              tag: "viết đoạn"
            }
          ]
        }
      ]
    },
    {
      id: "anh-short", mode: "short", name: "Đề Vắn tắt (mẫu) - 2 phút", minutes: 2,
      intro: "Đề ngắn để test.",
      sections: [
        { title: "Quick check", minutes: 2, items: [
          { type: "mc", q: "Choose the past tense of 'teach'.", options: ["A. teached", "B. taught", "C. teaches", "D. teaching"], answer: 1, why: "teach - taught - taught là động từ bất quy tắc.", tag: "thì quá khứ" },
          { type: "write", q: "Write 2 lines: what did you do last weekend?", lines: 2, hint: "Dùng 2 động từ quá khứ.", keyPoints: ["Có một việc cụ thể"], checklist: ["Có 2 động từ ở thì quá khứ", "Có dấu chấm cuối mỗi câu"], tag: "viết đoạn" }
        ] }
      ]
    }
  ]);

  if (!D.toan) D.toan = mk("toan", "Toán", "Tỉ số phần trăm, số thập phân (data mẫu)", [
    {
      id: "toan-full", mode: "full", name: "Đề Full (mẫu) - 5 phút", minutes: 5,
      intro: "Làm trắc nghiệm trước, tự luận viết giấy.",
      sections: [
        { title: "Phần 1 - Trắc nghiệm", minutes: 2, items: [
          { type: "mc", q: "30% của 80 là bao nhiêu?", options: ["A. 24", "B. 26", "C. 240", "D. 2,4"], answer: 0, why: "80 x 30 : 100 = 24.", tag: "phần trăm" },
          { type: "mc", q: "2,5 x 100 = ?", options: ["A. 0,25", "B. 25", "C. 250", "D. 2500"], answer: 2, why: "Nhân 100: dấu phẩy dời sang phải 2 chữ số: 250.", tag: "số thập phân" }
        ] },
        { title: "Phần 2 - Tự luận", minutes: 3, items: [
          { type: "write", q: "Một cái áo giá 200 000 đồng, giảm 15%. Hỏi giá sau khi giảm?", lines: 5, hint: "Hỏi gì - làm gì - vì sao - thử lại.",
            keyPoints: ["Hiểu 15% là của giá gốc", "Có đơn vị ở đáp số"],
            checklist: ["Có viết phép tính 200 000 x 15 : 100", "Có phép trừ ra giá sau giảm", "Đáp số có đơn vị đồng", "Có bước thử lại (giá sau giảm nhỏ hơn giá gốc)"],
            solution: ["Số tiền giảm: 200 000 x 15 : 100 = 30 000 (đồng)", "Giá sau giảm: 200 000 - 30 000 = 170 000 (đồng)"], answer: "170 000 đồng", tag: "tự luận" }
        ] }
      ]
    },
    {
      id: "toan-short", mode: "short", name: "Đề Vắn tắt (mẫu) - 2 phút", minutes: 2,
      intro: "Đề ngắn để test.",
      sections: [ { title: "Luyện nhanh", minutes: 2, items: [
        { type: "mc", q: "Trung bình cộng của 4, 6 và 8 là?", options: ["A. 5", "B. 6", "C. 7", "D. 18"], answer: 1, why: "(4 + 6 + 8) : 3 = 18 : 3 = 6.", tag: "trung bình cộng" }
      ] } ]
    }
  ]);

  if (!D.van) D.van = mk("van", "Tiếng Việt", "Đọc hiểu và viết đoạn (data mẫu)", [
    {
      id: "van-full", mode: "full", name: "Đề Full (mẫu) - 4 phút", minutes: 4,
      intro: "Đọc bài, trả lời trắc nghiệm, viết đoạn trên giấy.",
      sections: [
        { title: "Đọc hiểu", minutes: 2, passageTitle: "Cậu bé và chiếc diều",
          passage: "Nam làm một chiếc diều bằng giấy báo. Gió thổi mạnh, diều bay vút lên cao.\n\nDây diều bỗng đứt. Nam chạy theo mãi, cuối cùng nhặt lại được chiếc diều trên mái nhà bà Tư.",
          items: [
            { type: "mc", q: "Nam làm diều bằng gì?", options: ["A. Vải", "B. Giấy báo", "C. Nhựa", "D. Lá chuối"], answer: 1, why: "Câu đầu bài: 'bằng giấy báo'.", tag: "chi tiết" },
            { type: "mc", q: "Từ nào là từ láy?", options: ["A. giấy báo", "B. chầm chậm", "C. chạy theo", "D. mái nhà"], answer: 1, why: "'chầm chậm' lặp âm đầu và vần: từ láy. Các từ còn lại là từ ghép.", tag: "từ loại" }
          ] },
        { title: "Viết đoạn", minutes: 2, items: [
          { type: "write", q: "Viết 4-5 câu kể về một lần con gặp khó khăn và cách con vượt qua.", lines: 7, hint: "Ai - Khó khăn - Cách gỡ - Điều học được.",
            keyPoints: ["Có một khó khăn cụ thể", "Có điều con hiểu ra"],
            checklist: ["Có nhân vật và hoàn cảnh cụ thể", "Có cách con gỡ khó khăn", "Câu kết nói điều con hiểu ra, không kết sáo", "Viết hoa đầu câu, có dấu chấm"], tag: "viết đoạn" }
        ] }
      ]
    },
    {
      id: "van-short", mode: "short", name: "Đề Vắn tắt (mẫu) - 2 phút", minutes: 2,
      intro: "Đề ngắn để test.",
      sections: [ { title: "Luyện nhanh", minutes: 2, items: [
        { type: "mc", q: "Câu nào có hình ảnh nhân hoá?", options: ["A. Trời mưa to.", "B. Cây tre nghiêng mình chào gió.", "C. Em đi học.", "D. Con mèo màu đen."], answer: 1, why: "Cây tre 'nghiêng mình chào' như người.", tag: "biện pháp tu từ" }
      ] } ]
    }
  ]);
})();
