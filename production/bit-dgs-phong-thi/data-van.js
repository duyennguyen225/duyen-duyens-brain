window.DGS_DATA = window.DGS_DATA || {};
window.DGS_DATA.van = {
  id: "van",
  name: "Tiếng Việt",
  subtitle: "Môn điều kiện: đạt ngưỡng chắc, không cần hay",
  minutesNote: "Đề thật 30 phút: 4 trắc nghiệm + 3 câu đọc hiểu + 1 đoạn viết 7-10 câu",
  des: [
    {
      id: "van-full",
      mode: "full",
      name: "Đề Full — 30 phút",
      minutes: 30,
      intro: "Chia giờ: 5 phút trắc nghiệm, 10 phút đọc hiểu, 12 phút viết (2 phút đầu lập 4 ô), 3 phút soát. Câu khó làm sau, không bỏ trống câu nào.",
      sections: [
        {
          title: "Phần A — Luyện từ và câu",
          minutes: 5,
          items: [
            {
              type: "mc",
              q: "Dòng nào gồm toàn từ láy?",
              options: [
                "bàn ghế, ông bà, học sinh",
                "long lanh, thon thả, rì rào",
                "chăm chỉ, xe đạp, nhanh nhẹn",
                "sách vở, rực rỡ, bạn bè"
              ],
              answer: 1,
              why: "Từ láy là các tiếng lặp lại âm đầu, vần hoặc cả tiếng: long lanh, thon thả, rì rào đều lặp âm đầu. Dòng A toàn từ ghép (ghép theo nghĩa). Dòng C có xe đạp là từ ghép. Dòng D có sách vở, bạn bè là từ ghép.",
              tag: "từ láy - từ ghép"
            },
            {
              type: "mc",
              q: "Dòng nào gồm toàn động từ?",
              options: [
                "nặn, vẽ, nung",
                "bình, lò, đất",
                "thon thả, đỏ rực, chai sần",
                "xưởng, ông, cháu"
              ],
              answer: 0,
              why: "Động từ chỉ hoạt động hoặc trạng thái: nặn, vẽ, nung. Dòng B và D là danh từ (chỉ sự vật, người). Dòng C là tính từ (chỉ đặc điểm, tính chất).",
              tag: "từ loại"
            },
            {
              type: "mc",
              q: "Câu nào dưới đây là câu ghép?",
              options: [
                "Ông Tư nhào đất rồi vuốt thành chiếc bình.",
                "Cô giáo ở Đà Nẵng gọi điện đặt mười chiếc bình.",
                "Nam quay phim, còn ông Tư vẽ hoa lên bình.",
                "Chiếc bình thon thả được đặt ở đầu hiên."
              ],
              answer: 2,
              why: "Câu ghép có từ 2 cụm chủ - vị trở lên, mỗi vế có chủ - vị riêng. Câu C có 2 vế: (Nam / quay phim) và (ông Tư / vẽ hoa lên bình). Câu A chỉ có một chủ ngữ (Ông Tư) với hai động từ nên là câu đơn. Câu B và D cũng là câu đơn.",
              tag: "câu ghép"
            },
            {
              type: "mc",
              q: "Câu nào dùng biện pháp nhân hoá?",
              options: [
                "Chiếc bình thon như một cô gái.",
                "Đôi tay ông chai sần như vỏ cây.",
                "Đất sét có màu nâu đỏ.",
                "Ngọn lửa trong lò nung reo vui đón mẻ gốm mới."
              ],
              answer: 3,
              why: "Nhân hoá là gán cho vật hành động, cảm xúc như người: ngọn lửa reo vui đón. Câu A và B là so sánh (có từ như). Câu C chỉ tả màu, không dùng biện pháp nào.",
              tag: "so sánh - nhân hoá"
            }
          ]
        },
        {
          title: "Phần B — Đọc hiểu",
          minutes: 10,
          passageTitle: "Cái hồn của chiếc bình",
          passage: "Sáng sớm, ông Tư đã ngồi bên bàn xoay trong xưởng gốm nhỏ ở Bát Tràng. Đôi bàn tay chai sần của ông nâng niu từng cục đất sét, vuốt đi vuốt lại cho đến khi thành chiếc bình thon thả. Cậu cháu Nam ngồi cạnh, chăm chú nhìn mà chẳng dám thở mạnh.\n\nHôm nọ, Nam khoe với ông chiếc điện thoại của bố. Cậu bé đề nghị: \"Ông ơi, cháu quay video những chiếc bình của ông rồi đăng lên mạng, chắc sẽ có nhiều người ở xa biết đến.\" Ông Tư ngần ngại. Ông sợ người ta chỉ xem qua màn hình rồi quên mất công sức cả tháng trời nhào đất, vẽ hoa, nung lò.\n\nNam không bỏ cuộc. Cậu quay cảnh ông vẽ từng cánh sen, cảnh lửa đỏ rực trong lò nung, rồi ghép thành một đoạn phim ngắn đăng lên mạng. Vài hôm sau, một cô giáo ở Đà Nẵng gọi điện đặt mười chiếc bình để tặng học sinh. Ông Tư nhìn cháu, mắt rưng rưng: \"Ông cứ tưởng máy móc làm mất cái hồn của nghề. Hoá ra có cháu, cái hồn ấy đi được xa hơn.\"\n\nTừ đó, buổi chiều nào ông cũng dạy Nam nặn đất, còn Nam dạy ông dùng điện thoại. Hai ông cháu bảo nhau: \"Cái cũ và cái mới mà biết nhường nhau thì đều thêm đẹp.\"",
          items: [
            {
              type: "write",
              q: "Nam đã làm gì để nhiều người ở xa biết đến những chiếc bình của ông Tư? Việc đó mang lại kết quả gì?",
              lines: 2,
              hint: "Tìm trong đoạn 3 hai chi tiết: Nam làm gì, rồi ai gọi điện. Trả lời bằng câu trọn vẹn, bằng lời của mình.",
              keyPoints: [
                "Nam quay cảnh ông vẽ hoa, cảnh lửa trong lò, ghép thành phim ngắn đăng lên mạng",
                "Kết quả: cô giáo ở Đà Nẵng gọi điện đặt mười chiếc bình"
              ],
              checklist: [
                "Có nêu việc Nam làm (quay phim, đăng lên mạng)",
                "Có nêu kết quả (cô giáo ở Đà Nẵng đặt mười chiếc bình)",
                "Viết thành câu trọn vẹn, không chép cả đoạn"
              ],
              solution: [
                "Việc Nam làm: quay cảnh ông vẽ hoa, lửa trong lò nung, ghép thành đoạn phim ngắn rồi đăng lên mạng.",
                "Kết quả: một cô giáo ở Đà Nẵng gọi điện đặt mười chiếc bình để tặng học sinh."
              ],
              answer: "Nam quay phim ngắn về nghề gốm của ông rồi đăng lên mạng; một cô giáo ở Đà Nẵng đã đặt mười chiếc bình.",
              tag: "đọc hiểu - chi tiết"
            },
            {
              type: "write",
              q: "Ông Tư nói: \"Hoá ra có cháu, cái hồn ấy đi được xa hơn.\" Em hiểu \"cái hồn\" của nghề gốm là gì, và \"đi được xa hơn\" nghĩa là sao?",
              lines: 3,
              hint: "Nghĩ xem ông Tư lo mất điều gì khi dùng máy, rồi nối với việc Nam đã làm.",
              keyPoints: [
                "Giải thích \"cái hồn\" bằng lời mình: điều quý riêng của nghề (công sức, sự tỉ mỉ, nét riêng của người thợ)",
                "\"Đi xa hơn\": nhiều người ở xa biết và quý nghề gốm nhờ phim của Nam",
                "Nối với việc nhân vật làm: Nam dùng điện thoại mà vẫn giữ nét riêng của nghề"
              ],
              checklist: [
                "Có một câu giải thích \"cái hồn\" bằng lời của mình",
                "Có một câu giải thích \"đi được xa hơn\"",
                "Có nhắc tới việc Nam làm để nối ý",
                "Không chép nguyên câu của ông Tư"
              ],
              tag: "đọc hiểu - ý nghĩa lời nói"
            },
            {
              type: "write",
              q: "Nếu em là Nam và ông Tư còn ngần ngại, em sẽ làm gì để ông yên tâm mà vẫn vui?",
              lines: 3,
              hint: "Nói thẳng em sẽ làm gì, một lý do, một ví dụ nhỏ của em.",
              keyPoints: [
                "Nói rõ việc em sẽ làm (có hành động cụ thể)",
                "Có một lý do vì sao cách đó khiến ông yên tâm",
                "Có một ví dụ nhỏ từ trải nghiệm của chính em"
              ],
              checklist: [
                "Câu đầu nói thẳng em sẽ làm gì",
                "Có một lý do (vì...)",
                "Có một ví dụ nhỏ của em (một lần em đã làm hay thấy)"
              ],
              tag: "đọc hiểu - nếu là em"
            }
          ]
        },
        {
          title: "Phần C — Viết 7-10 câu",
          minutes: 12,
          items: [
            {
              type: "write",
              q: "Chọn MỘT trong hai đề, viết đoạn văn 7-10 câu.\nĐề 1: Nếu em là chú robot đầu tiên được đưa vào xưởng gốm của ông Tư, ngày đầu tiên em sẽ làm gì để giúp ông mà không làm mất cái hồn của nghề?\nĐề 2: Em hãy nghĩ ra một câu chuyện mới về một bạn nhỏ dùng điều mình biết (máy tính, điện thoại, robot, thể thao...) để giúp một người lớn trong gia đình hay trong xóm.",
              lines: 10,
              hint: "Trong 2 phút đầu, lập 4 ô từ khoá: Ai – Khó khăn – Cách gỡ – Điều học được. Rồi mới viết. Sắp hết giờ mà chưa tới kết thì viết ngay câu kết.",
              keyPoints: [
                "Có một cảm xúc được gọi tên (hồi hộp, tự hào, lo lắng...)",
                "Có một hình ảnh nhìn hoặc nghe được (màu, tiếng, ánh sáng, dáng người)",
                "Nhân vật làm một việc cụ thể giúp người khác",
                "Câu kết là điều nhân vật hiểu ra, nói bằng lời riêng"
              ],
              checklist: [
                "Đủ 7-10 câu (đếm dấu chấm cuối câu)",
                "Có ít nhất 1 hình ảnh cụ thể (gạch dưới được)",
                "Có ít nhất 1 cảm xúc được gọi tên (khoanh tròn được)",
                "Có việc nhân vật làm cho người khác",
                "Câu kết là điều hiểu ra, không phải \"em sẽ cố gắng học giỏi\"",
                "Đã soát chính tả và dấu câu"
              ],
              tag: "viết đoạn"
            }
          ]
        }
      ]
    },
    {
      id: "van-short",
      mode: "short",
      name: "Đề Vắn tắt — 12 phút",
      minutes: 12,
      intro: "Chia giờ: 2 phút trắc nghiệm, 4 phút đọc hiểu, 5 phút lập dàn ý 4 ô, 1 phút soát. Đề này chỉ lập dàn ý, chưa viết cả đoạn.",
      sections: [
        {
          title: "Phần 1 — Đọc và trả lời",
          minutes: 6,
          passageTitle: "Chuyến đò chiều",
          passage: "Mưa suốt ba ngày, nước sông Lam dâng lên tận bậc thềm. Chiều nay, bác Hà lái chiếc đò nhỏ đi dọc xóm, thấy nhà nào nước tràn vào là ghé lại. Bé Lan đứng trên gác, ôm con mèo, sợ run. Bác Hà đưa tay ra: \"Cứ nhảy sang đây, bác đỡ!\" Trên đò đã có hai cụ già, một bao gạo và mấy chiếc đèn pin. Đò lắc lư giữa mưa gió, rẽ nước đi chầm chậm. Đến nhà văn hoá, cả xóm đã chờ sẵn với nồi cháo nóng. Bác Hà cười hiền: \"Hôm nay mình giúp bà con, mai bà con lại giúp mình. Cả xóm sống nhờ nhau mà.\" Lan nắm chặt tay bác, thấy lòng ấm hẳn lên giữa trời lạnh.",
          items: [
            {
              type: "mc",
              q: "Từ nào dưới đây là từ láy?",
              options: ["bậc thềm", "đèn pin", "lắc lư", "bao gạo"],
              answer: 2,
              why: "Lắc lư lặp âm đầu l nên là từ láy. Bậc thềm, đèn pin, bao gạo là từ ghép (ghép theo nghĩa).",
              tag: "từ láy - từ ghép"
            },
            {
              type: "mc",
              q: "Chọn cặp kết từ điền đúng vào chỗ trống: \"... trời mưa rất lạnh, ... cả xóm vẫn ra bờ sông giúp bác Hà.\"",
              options: ["Tuy – nhưng", "Vì – nên", "Nếu – thì", "Hễ – là"],
              answer: 0,
              why: "Hai vế nói điều trái ngược (mưa lạnh nhưng vẫn giúp) nên dùng cặp chỉ quan hệ tương phản: Tuy – nhưng. Vì – nên chỉ nguyên nhân, kết quả. Nếu – thì chỉ điều kiện, kết quả. Hễ – là chỉ sự lặp lại, không hợp nghĩa câu này.",
              tag: "kết từ"
            },
            {
              type: "write",
              q: "Bác Hà nói: \"Hôm nay mình giúp bà con, mai bà con lại giúp mình.\" Em hiểu lời nói đó nghĩa là gì? Việc nào bác Hà làm cho thấy bác nói đúng?",
              lines: 3,
              hint: "Giải thích bằng lời mình, rồi nối với một việc bác Hà làm trong đoạn.",
              keyPoints: [
                "Giải thích: giúp nhau là chuyện hai chiều, người giúp hôm nay có thể được giúp ngày mai",
                "Nêu được một việc bác làm (lái đò đón người, đưa tay đỡ Lan...)",
                "Nối lời nói với việc làm"
              ],
              checklist: [
                "Có một câu giải thích lời bác Hà bằng lời của mình",
                "Có nêu một việc bác Hà làm trong đoạn",
                "Không chép nguyên lời bác Hà"
              ],
              tag: "đọc hiểu - ý nghĩa lời nói"
            }
          ]
        },
        {
          title: "Phần 2 — Lập dàn ý",
          minutes: 5,
          items: [
            {
              type: "write",
              q: "Đề viết 7-10 câu (hôm nay chỉ lập dàn ý): Nếu em là bé Lan, vài ngày sau trận lũ em sẽ làm gì để cảm ơn bác Hà và giúp xóm?\nLập dàn ý 4 ô, mỗi ô ghi từ khoá, không quá 5 chữ.",
              lines: 4,
              hint: "Mỗi dòng một ô theo thứ tự: Ai – Khó khăn – Cách gỡ – Điều học được. Chỉ ghi từ khoá, không viết thành câu dài.",
              keyPoints: [
                "Ô Cách gỡ nêu việc làm cụ thể cho người khác",
                "Có 1 hình ảnh nhìn hoặc nghe được trong dàn ý",
                "Ô cuối là điều học được, không phải lời hứa sáo"
              ],
              checklist: [
                "Đủ 4 ô: Ai, Khó khăn, Cách gỡ, Điều học được",
                "Mỗi ô không quá 5 chữ (đếm được)",
                "Có 1 ô chứa hình ảnh cụ thể",
                "Ô cuối là điều học được"
              ],
              tag: "lập dàn ý"
            }
          ]
        }
      ]
    }
  ]
};
