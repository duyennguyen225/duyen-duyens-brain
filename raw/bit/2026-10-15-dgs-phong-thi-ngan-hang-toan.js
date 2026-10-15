window.DGS_DATA = window.DGS_DATA || {};
window.DGS_DATA.toan = {
  id: "toan",
  name: "Toán",
  subtitle: "Cơ bản như trên lớp 4-5, thêm vài câu tư duy vừa phải",
  minutesNote: "Đề Full 40 phút (không dùng máy tính) · Đề Vắn tắt 15 phút",
  des: [
    {
      id: "toan-full",
      mode: "full",
      name: "Đề Full — 40 phút",
      minutes: 40,
      intro: "Chia giờ: 10 câu trắc nghiệm khoảng 13 phút (kẹt quá 1 phút 20 giây thì đánh dấu, đi tiếp), 3 bài tự luận khoảng 20 phút, và chừa 5 phút cuối để soát lại (dấu phẩy, đơn vị, câu hỏi cuối đề). Không dùng máy tính.",
      sections: [
        {
          title: "Phần A — Trắc nghiệm (10 câu)",
          minutes: 13,
          items: [
            {
              type: "mc",
              q: "Câu 1. 3,6 : 0,06 = ?",
              options: ["A. 0,6", "B. 6", "C. 60", "D. 600"],
              answer: 2,
              why: "Nhân cả số bị chia và số chia với 100 thì thương không đổi: 3,6 : 0,06 = 360 : 6 = 60. Chia cho số nhỏ hơn 1 thì kết quả phải LỚN hơn 3,6 nên loại A và B. Bẫy: nhầm với 3,6 : 6 = 0,6 hoặc đếm sai số chữ số sau dấu phẩy nên ra 6 hoặc 600.",
              tag: "số thập phân"
            },
            {
              type: "mc",
              q: "Câu 2. Lớp 5A có 12 bạn đạt điểm 10, chiếm 40% số học sinh cả lớp. Hỏi lớp 5A có bao nhiêu học sinh?",
              options: ["A. 30 học sinh", "B. 4,8 học sinh", "C. 52 học sinh", "D. 28 học sinh"],
              answer: 0,
              why: "Đây là tìm số biết một số phần trăm của nó: 12 : 40 × 100 = 30. Thử ngược: 40% của 30 = 12, đúng. Bẫy: lấy 12 × 40 : 100 = 4,8 (tính % của 12, sai gốc); hoặc 12 + 40 = 52, 40 − 12 = 28 (cộng trừ thẳng với con số %). Cả lớp phải nhiều hơn 12 bạn.",
              tag: "tìm số biết %"
            },
            {
              type: "mc",
              q: "Câu 3. 2 3/4 + 1 1/2 = ?",
              options: ["A. 3 4/6", "B. 4 1/2", "C. 3 3/8", "D. 4 1/4"],
              answer: 3,
              why: "Quy đồng phần phân số: 3/4 + 1/2 = 3/4 + 2/4 = 5/4 = 1 1/4. Cộng phần nguyên 2 + 1 = 3, rồi 3 + 1 1/4 = 4 1/4. Cách khác: 11/4 + 6/4 = 17/4 = 4 1/4. Bẫy: cộng tử với tử, mẫu với mẫu (3/4 + 1/2 = 4/6) cho đáp án A; quên cộng phần dư 1 từ phân số ra phần nguyên cho đáp án B.",
              tag: "phân số, hỗn số"
            },
            {
              type: "mc",
              q: "Câu 4. Trên bản đồ tỉ lệ 1 : 500 000, quãng đường từ thành phố A đến thành phố B dài bao nhiêu xăng-ti-mét, biết ngoài thực tế quãng đường đó dài 60 km?",
              options: ["A. 120 cm", "B. 12 cm", "C. 1,2 cm", "D. 30 cm"],
              answer: 1,
              why: "60 km = 6 000 000 cm. Độ dài trên bản đồ = 6 000 000 : 500 000 = 12 cm. Thử lại: 12 cm × 500 000 = 6 000 000 cm = 60 km. Bẫy: đổi 60 km sang cm bị thiếu hoặc thừa một chữ số 0 (ra 1,2 hoặc 120); nhân thay vì chia.",
              tag: "tỉ lệ bản đồ"
            },
            {
              type: "mc",
              q: "Câu 5. Trung bình cộng của ba số là 20. Biết hai trong ba số đó là 17 và 25. Số thứ ba là:",
              options: ["A. 20", "B. 21", "C. 18", "D. 22"],
              answer: 2,
              why: "Tổng ba số = 20 × 3 = 60. Số thứ ba = 60 − 17 − 25 = 18. Thử lại: (17 + 25 + 18) : 3 = 60 : 3 = 20, đúng. Bẫy: lấy (17 + 25) : 2 = 21, hoặc cho rằng số thứ ba chính là trung bình 20.",
              tag: "trung bình cộng"
            },
            {
              type: "mc",
              q: "Câu 6. Một mảnh vườn hình chữ nhật có chiều dài 24 m, chiều rộng bằng 3/4 chiều dài. Chu vi mảnh vườn là:",
              options: ["A. 84 m", "B. 42 m", "C. 432 m", "D. 66 m"],
              answer: 0,
              why: "Chiều rộng = 24 × 3/4 = 18 m. Chu vi = (24 + 18) × 2 = 84 m. Bẫy: quên nhân 2 (ra 42 m, đó mới là nửa chu vi); tính diện tích 24 × 18 = 432 (đơn vị m² chứ không phải m); lấy 24 + 18 + 24 = 66 (thiếu một cạnh).",
              tag: "hình học, chu vi"
            },
            {
              type: "mc",
              q: "Câu 7. Quãng đường AB dài 90 km. Một xe máy khởi hành từ A lúc 6 giờ 30 phút, đi với vận tốc 36 km/giờ. Xe máy đến B lúc mấy giờ (không nghỉ dọc đường)?",
              options: ["A. 9 giờ 20 phút", "B. 9 giờ", "C. 9 giờ 30 phút", "D. 8 giờ 30 phút"],
              answer: 1,
              why: "Thời gian đi = 90 : 36 = 2,5 giờ = 2 giờ 30 phút (0,5 giờ là 30 phút, không phải 50 phút). Đến B lúc 6 giờ 30 phút + 2 giờ 30 phút = 9 giờ. Bẫy: đọc 2,5 giờ thành 2 giờ 50 phút (cho đáp án A); hoặc cộng thiếu/thừa 30 phút khi cộng giờ.",
              tag: "quãng đường – thời gian"
            },
            {
              type: "mc",
              q: "Câu 8. (Câu tư duy) Tìm số tiếp theo của dãy: 3, 5, 9, 17, 33, ...",
              options: ["A. 49", "B. 57", "C. 65", "D. 66"],
              answer: 2,
              why: "Hiệu hai số liền nhau là 2, 4, 8, 16 (mỗi lần gấp đôi), nên hiệu tiếp theo là 32 và số tiếp theo là 33 + 32 = 65. Cách khác: mỗi số bằng số liền trước × 2 − 1 (33 × 2 − 1 = 65). Bẫy: thấy hiệu cuối là 16 rồi cộng tiếp 16 (49) hoặc cộng 24 (57).",
              tag: "tư duy: dãy số"
            },
            {
              type: "mc",
              q: "Câu 9. (Câu tư duy) Bình hơn An 3 tuổi. Chi kém Bình 5 tuổi. Hỏi Chi hơn hay kém An bao nhiêu tuổi?",
              options: ["A. Chi hơn An 2 tuổi", "B. Chi kém An 8 tuổi", "C. Chi hơn An 8 tuổi", "D. Chi kém An 2 tuổi"],
              answer: 3,
              why: "Thử số cho dễ thấy: An 10 tuổi thì Bình 13 tuổi, Chi 13 − 5 = 8 tuổi. Chi kém An 10 − 8 = 2 tuổi. Phép tính chung: +3 rồi −5 = −2. Bẫy: cộng 3 với 5 ra 8, hoặc đảo chiều hơn/kém.",
              tag: "tư duy: suy luận"
            },
            {
              type: "mc",
              q: "Câu 10. (Câu tư duy) Từ bốn chữ số 1, 2, 3, 4 lập được bao nhiêu số có hai chữ số khác nhau?",
              options: ["A. 8", "B. 12", "C. 16", "D. 24"],
              answer: 1,
              why: "Chữ số hàng chục có 4 cách chọn; chữ số hàng đơn vị phải khác hàng chục nên còn 3 cách: 4 × 3 = 12 số. Có thể liệt kê theo hàng chục: 12, 13, 14 / 21, 23, 24 / 31, 32, 34 / 41, 42, 43. Bẫy: cho phép trùng chữ số (11, 22, ...) sẽ ra 4 × 4 = 16.",
              tag: "tư duy: đếm"
            }
          ]
        },
        {
          title: "Phần B — Tự luận (3 bài)",
          minutes: 20,
          items: [
            {
              type: "write",
              q: "Bài 1. Một cửa hàng giảm giá 20% cho mọi chiếc quạt đứng. Sau khi giảm, một chiếc quạt có giá 360 000đ. Hỏi: (a) giá ban đầu của chiếc quạt là bao nhiêu? (b) Cô Lan mua 2 chiếc quạt như vậy thì tiết kiệm được bao nhiêu tiền so với giá ban đầu?",
              lines: 8,
              hint: "Khung 4 ô: Đề hỏi gì (giá ban đầu; tiền tiết kiệm của 2 chiếc) → Làm thế nào (giá sau giảm là bao nhiêu % của giá ban đầu?) → Vì sao làm vậy → Thử lại.",
              keyPoints: [
                "Chọn đúng gốc: giá ban đầu là 100%, giá sau giảm là 100% − 20% = 80% của giá ban đầu (không tính 20% trên 360 000đ)",
                "Tìm số biết một số phần trăm của nó: 360 000 : 80 × 100",
                "Trả lời đủ hai câu hỏi và đúng thứ tự (a) rồi (b); câu (b) hỏi số tiền TIẾT KIỆM chứ không phải số tiền phải trả",
                "Nhân với 2 chiếc ở bước cuối, đáp số có đơn vị đồng"
              ],
              checklist: [
                "Có dòng \"Tìm: ...\" ghi rõ hai thứ cần tìm trước khi tính",
                "Có viết ra \"giá sau giảm là 80% giá ban đầu\" (hoặc ý tương đương), không tính phần trăm trên 360 000đ",
                "Mỗi phép tính có một câu lời giải ngắn đứng trước, kèm đơn vị đồng",
                "Có dòng thử lại: 450 000 giảm 20% có ra 360 000 không (hoặc ước lượng: giá ban đầu phải lớn hơn 360 000)",
                "Cuối bài có đáp số cho cả (a) và (b), đúng điều đề hỏi, có đơn vị"
              ],
              solution: [
                "Đề hỏi gì: (a) giá ban đầu của chiếc quạt; (b) số tiền tiết kiệm khi mua 2 chiếc.",
                "Giá ban đầu là 100%. Giảm 20% thì giá sau giảm là 100% − 20% = 80% giá ban đầu.",
                "80% giá ban đầu là 360 000đ, nên 1% giá ban đầu là 360 000 : 80 = 4 500 (đồng).",
                "Giá ban đầu: 4 500 × 100 = 450 000 (đồng).",
                "Mỗi chiếc tiết kiệm được: 450 000 − 360 000 = 90 000 (đồng).",
                "Mua 2 chiếc tiết kiệm được: 90 000 × 2 = 180 000 (đồng).",
                "Thử lại: 20% của 450 000 là 450 000 × 20 : 100 = 90 000, giá sau giảm 450 000 − 90 000 = 360 000, đúng đề."
              ],
              answer: "(a) 450 000 đồng; (b) 180 000 đồng",
              tag: "tự luận: giảm giá, tìm số biết %"
            },
            {
              type: "write",
              q: "Bài 2. Cửa hàng tạp hóa có 72 kg gạo. Buổi sáng bán được 3/8 số gạo đó. Buổi chiều bán tiếp 1/3 số gạo còn lại sau buổi sáng. Sau đó cửa hàng nhập thêm 18 kg gạo. Hỏi lúc này cửa hàng có bao nhiêu ki-lô-gam gạo?",
              lines: 8,
              hint: "Khung 4 ô: Đề hỏi gì (gạo lúc này, sau khi nhập thêm) → Làm thế nào (mỗi lần \"lấy một phần\" thì phần đó là của số nào?) → Vì sao → Thử lại.",
              keyPoints: [
                "Buổi sáng lấy 3/8 của 72 kg; buổi chiều lấy 1/3 của số CÒN LẠI (45 kg), không phải 1/3 của 72 kg",
                "Phân biệt số đã bán với số còn lại sau mỗi lần; làm từng bước, ghi số còn lại sau mỗi bước",
                "Nhớ cộng 18 kg nhập thêm ở cuối, trả lời đúng điều đề hỏi (lúc này đang có bao nhiêu)"
              ],
              checklist: [
                "Có dòng \"Tìm: ...\" nói rõ cần tìm số gạo lúc này (sau khi đã nhập thêm)",
                "Ghi rõ buổi chiều lấy 1/3 của số gạo còn lại (45 kg), không lấy 1/3 của 72 kg",
                "Mỗi phép tính có lời giải ngắn đứng trước và đơn vị ki-lô-gam",
                "Có dòng thử lại: ví dụ 72 × 5/8 × 2/3 + 18, hoặc ước lượng rằng đáp số lớn hơn số gạo còn lại sau buổi chiều",
                "Đáp số có đơn vị kg và đúng điều đề hỏi (số lúc này, không phải số đã bán)"
              ],
              solution: [
                "Đề hỏi gì: số gạo của cửa hàng sau khi bán sáng, bán chiều và nhập thêm 18 kg.",
                "Buổi sáng bán: 72 : 8 × 3 = 27 (kg).",
                "Số gạo còn lại sau buổi sáng: 72 − 27 = 45 (kg).",
                "Buổi chiều bán 1/3 số gạo còn lại: 45 : 3 = 15 (kg).",
                "Số gạo còn lại sau buổi chiều: 45 − 15 = 30 (kg).",
                "Sau khi nhập thêm 18 kg: 30 + 18 = 48 (kg).",
                "Thử lại bằng cách khác: sáng bán 3/8 nên còn 5/8: 72 × 5/8 = 45; chiều bán 1/3 nên còn 2/3: 45 × 2/3 = 30; 30 + 18 = 48, trùng."
              ],
              answer: "48 kg",
              tag: "tự luận: phân số, nhiều bước"
            },
            {
              type: "write",
              q: "Bài 3. Bể nước của trường hình hộp chữ nhật, bên trong dài 2 m, rộng 1,5 m, cao 1,2 m. Bể đang có 1,2 m³ nước. Người ta mở vòi, mỗi phút chảy vào bể 30 lít nước. Hỏi: (a) bể chứa đầy được tối đa bao nhiêu lít nước? (b) Mở vòi bao lâu thì bể đầy? (Đổi ra giờ và phút nếu cần)",
              lines: 8,
              hint: "Khung 4 ô: Đề hỏi gì (sức chứa tối đa; thời gian đầy) → Làm thế nào (thể tích, rồi đổi m³ sang lít, rồi tìm phần còn thiếu) → Vì sao → Thử lại.",
              keyPoints: [
                "Thể tích bể = dài × rộng × cao = 3,6 m³; đổi đơn vị: 1 m³ = 1000 lít",
                "Phải tìm lượng nước còn THIẾU (3,6 − 1,2 = 2,4 m³), không dùng cả sức chứa để chia cho 30 lít/phút",
                "Đổi 1,2 m³ và 2,4 m³ sang lít trước khi chia cho 30 lít/phút để hai đại lượng cùng đơn vị",
                "Đổi 80 phút thành 1 giờ 20 phút và ghi đủ cả hai câu hỏi"
              ],
              checklist: [
                "Có dòng \"Tìm: ...\" ghi rõ hai thứ cần tìm: sức chứa (lít) và thời gian để đầy",
                "Mỗi phép tính có lời giải ngắn; đơn vị m³ và lít ghi cạnh từng số, không trộn lẫn",
                "Ghi rõ phép đổi 1 m³ = 1000 lít (đã đổi trước khi chia cho 30 lít/phút)",
                "Có dòng thử lại: ví dụ 30 lít × 80 phút = 2400 lít, cộng 1200 lít đang có = 3600 lít, bằng sức chứa",
                "Cuối bài có đáp số cho cả (a) và (b) với đơn vị lít và phút (giờ phút)"
              ],
              solution: [
                "Đề hỏi gì: (a) sức chứa tối đa của bể, tính bằng lít; (b) thời gian mở vòi để bể đầy.",
                "Thể tích bể: 2 × 1,5 × 1,2 = 3,6 (m³).",
                "Đổi: 3,6 m³ = 3600 lít. Vậy bể chứa tối đa 3600 lít.",
                "Nước đang có: 1,2 m³ = 1200 lít.",
                "Lượng nước còn thiếu để đầy bể: 3600 − 1200 = 2400 (lít).",
                "Thời gian mở vòi: 2400 : 30 = 80 (phút) = 1 giờ 20 phút.",
                "Thử lại: 30 × 80 = 2400 lít chảy thêm; 1200 + 2400 = 3600 lít, đúng bằng sức chứa."
              ],
              answer: "(a) 3600 lít; (b) 80 phút = 1 giờ 20 phút",
              tag: "tự luận: thể tích, đổi m³ – lít"
            }
          ]
        }
      ]
    },
    {
      id: "toan-short",
      mode: "short",
      name: "Đề Vắn tắt — 15 phút",
      minutes: 15,
      intro: "Chia giờ: 4 câu trắc nghiệm khoảng 5 phút, 1 bài tự luận khoảng 8 phút, chừa 2 phút cuối để soát lại đơn vị và câu hỏi cuối đề.",
      sections: [
        {
          title: "Phần A — Trắc nghiệm (4 câu)",
          minutes: 5,
          items: [
            {
              type: "mc",
              q: "Câu 1. Mẹ mua 2,5 kg táo, giá 48 000đ một ki-lô-gam. Mẹ phải trả bao nhiêu tiền?",
              options: ["A. 96 000đ", "B. 120 000đ", "C. 1 200 000đ", "D. 50 500đ"],
              answer: 1,
              why: "Tiền = 48 000 × 2,5 = 120 000đ (48 000 × 2 = 96 000, cộng thêm nửa ki-lô-gam là 24 000). Ước lượng: hơn 2 kg và chưa tới 3 kg, tức khoảng 100 000đ, nên loại C. Bẫy: bỏ quên 0,5 kg (ra 96 000đ); sai dấu phẩy khi nhân (ra 1 200 000đ); cộng thay vì nhân (50 500đ).",
              tag: "số thập phân"
            },
            {
              type: "mc",
              q: "Câu 2. Một cửa hàng có 250 chiếc bóng đèn, đã bán 36% số đó. Hỏi còn lại bao nhiêu chiếc bóng đèn?",
              options: ["A. 90 chiếc", "B. 214 chiếc", "C. 64 chiếc", "D. 160 chiếc"],
              answer: 3,
              why: "Còn lại là 100% − 36% = 64% số bóng, tức 250 × 64 : 100 = 160 chiếc. Cách khác: đã bán 250 × 36 : 100 = 90 chiếc, còn 250 − 90 = 160 chiếc. Bẫy: ghi số đã bán (90) mà đề hỏi số còn lại; hoặc lấy 250 − 36 = 214 (trừ thẳng con số %).",
              tag: "tỉ số %"
            },
            {
              type: "mc",
              q: "Câu 3. Trên bản đồ tỉ lệ 1 : 2000, chiều dài sân trường là 4 cm. Chiều dài thật của sân trường là:",
              options: ["A. 8 m", "B. 80 m", "C. 800 m", "D. 8000 m"],
              answer: 1,
              why: "Chiều dài thật = 4 × 2000 = 8000 cm = 80 m (đổi từng bước: 100 cm = 1 m nên chia cho 100). Ước lượng: sân trường dài hàng chục mét là hợp lý, 8000 m = 8 km thì quá dài. Bẫy: quên đổi cm sang m (chọn D) hoặc đổi sai một chữ số 0.",
              tag: "tỉ lệ bản đồ"
            },
            {
              type: "mc",
              q: "Câu 4. (Câu tư duy) Tìm số tiếp theo của dãy: 3, 4, 7, 11, 18, ...",
              options: ["A. 25", "B. 27", "C. 29", "D. 36"],
              answer: 2,
              why: "Mỗi số (từ số thứ ba) bằng tổng hai số đứng ngay trước nó: 3 + 4 = 7, 4 + 7 = 11, 7 + 11 = 18, nên số tiếp theo là 11 + 18 = 29. Bẫy: thấy các hiệu 1, 3, 4, 7 rồi cộng bừa; hoặc nhân đôi 18 ra 36.",
              tag: "tư duy: dãy số"
            }
          ]
        },
        {
          title: "Phần B — Tự luận (1 bài)",
          minutes: 8,
          items: [
            {
              type: "write",
              q: "Bài 1. Tiền điện nhà bạn Hà tháng 1 là 420 000đ. Tháng 2 tiền điện giảm 15% so với tháng 1. Tháng 3 tiền điện là 363 000đ. Hỏi: (a) tháng 2 nhà Hà phải trả bao nhiêu tiền điện? (b) Trung bình mỗi tháng trong ba tháng nhà Hà trả bao nhiêu tiền điện?",
              lines: 7,
              hint: "Khung 4 ô: Đề hỏi gì (tiền tháng 2; trung bình ba tháng) → Làm thế nào (tháng 2 là bao nhiêu % của tháng 1?) → Vì sao → Thử lại.",
              keyPoints: [
                "Tính % trên đúng gốc là tháng 1 (420 000đ); tháng 2 phải trả 100% − 15% = 85% của tháng 1",
                "Hỏi tiền PHẢI TRẢ tháng 2, không ghi số tiền được giảm",
                "Trung bình cộng = tổng ba tháng : 3, dùng số tiền tháng 2 vừa tìm"
              ],
              checklist: [
                "Có dòng \"Tìm: ...\" ghi rõ hai thứ cần tìm",
                "Ghi rõ tháng 2 bằng 85% tháng 1 (hoặc tính số tiền giảm rồi trừ đi), mỗi phép tính có lời giải ngắn",
                "Đáp số (a) là số tiền phải trả, không phải số tiền được giảm",
                "Có dòng thử lại hoặc ước lượng: trung bình phải nằm giữa số nhỏ nhất và số lớn nhất của ba tháng",
                "Đáp số cho cả (a) và (b) đều có đơn vị đồng"
              ],
              solution: [
                "Đề hỏi gì: (a) tiền điện tháng 2; (b) trung bình cộng tiền điện ba tháng.",
                "Tháng 2 phải trả 100% − 15% = 85% tiền điện tháng 1.",
                "Tiền điện tháng 2: 420 000 × 85 : 100 = 357 000 (đồng).",
                "Tổng tiền điện ba tháng: 420 000 + 357 000 + 363 000 = 1 140 000 (đồng).",
                "Trung bình mỗi tháng: 1 140 000 : 3 = 380 000 (đồng).",
                "Thử lại: số tiền được giảm 420 000 × 15 : 100 = 63 000, 420 000 − 63 000 = 357 000. Trung bình 380 000 nằm giữa 357 000 và 420 000, hợp lý."
              ],
              answer: "(a) 357 000 đồng; (b) 380 000 đồng",
              tag: "tự luận: % và trung bình cộng"
            }
          ]
        }
      ]
    }
  ]
};
