// Dữ liệu môn Tiếng Anh — game "Phòng Thi DGS" (soạn 15/10/2026). Đề MÔ PHỎNG, không phải đề thật.
(function () {
  window.DGS_DATA = window.DGS_DATA || {};

  var C_DIRECT = "Câu đầu tiên trả lời thẳng điều đề hỏi (không rào đón, không hỏi ngược người chấm)";
  var C_REAL = "Có ít nhất 1 chi tiết thật của con: một tên, một nơi, hoặc một lần cụ thể";
  var C_TAIL = "Có câu đuôi nối ra người khác, kiểu \"...and this matters to everyone because...\"";
  var C_PAST = "Tô vòng động từ: chuyện đã xảy ra thì tất cả ở thì quá khứ (went, felt, thought, tried...)";
  var C_FIT = "Viết vừa số dòng cho sẵn và có câu kết (bài có kết hơn bài dài)";

  window.DGS_DATA.anh = {
    id: "anh",
    name: "English",
    subtitle: "Đọc hiểu (nghĩa của từ, scanning, vì sao nhân vật...) + viết có ví dụ thật",
    minutesNote: "Đề Full 90 phút (môn quyết định) · Đề Vắn tắt khoảng 35 phút",
    des: [
      {
        id: "anh-full",
        mode: "full",
        name: "Đề Full — 90 phút",
        minutes: 90,
        intro: "Chia giờ: Warm-up 3' · Reading 1 15' · Reading 2 22' · Writing 1 20' · Writing 2 20' = 80', cộng 5' CUỐI để soát (tô vòng động từ quá khứ, dấu câu, viết hoa) và 5' đệm để chuyển phần. Mỗi bài viết: 2 phút đầu gạch từ khoá đề và điền 4 ô từ khoá, rồi mới viết. Ô viết có hạn, không xin thêm giấy; hết chỗ mà chưa xong thì viết ngay câu kết.",
        sections: [
          {
            title: "Part A — Warm-up",
            minutes: 3,
            items: [
              {
                type: "write",
                q: "How are you feeling today, and why?",
                lines: 3,
                hint: "Chuyện–Nghĩ–Làm–Học thu nhỏ, 4 ô từ khoá: (1) cảm xúc có TÊN (không chỉ good/happy) · (2) vì sao · (3) một chi tiết nhỏ đúng của con (sáng nay, ở đâu, với ai) · (4) con định làm gì tiếp theo / sau bài thi này.",
                keyPoints: [
                  "Cảm xúc được gọi tên rõ và có nguyên nhân (feeling + because)",
                  "Một chi tiết nhỏ, thật, của riêng con",
                  "Đây là lúc người chấm nghe giọng thật: viết như đang nói chuyện, không viết cho đẹp"
                ],
                checklist: [
                  C_DIRECT + ", ≤ 15 từ",
                  "Có 1 từ chỉ cảm xúc cụ thể (vd nervous, excited, calm...), không dừng ở \"good\" hay \"happy\"",
                  "Có từ \"because\" nối cảm xúc với lý do",
                  C_REAL,
                  "Viết vừa 3 dòng, không bỏ dở giữa câu"
                ],
                tag: "câu mở"
              }
            ]
          },
          {
            title: "Part B — Reading 1",
            minutes: 15,
            passageTitle: "The Relay Race",
            passage: `Every year, Grade 5 at Lake View School holds a relay race on Sports Day. Each team has four runners, and each runner runs 100 metres. This year, Coach Hung put a new girl, Mai, on Nam's team. Mai was nine years old, a year younger than the other runners, and she had joined the school only two months ago.

At practice, Mai ran 100 metres in 21 seconds. Nam ran it in 17 seconds. Coach Hung said, "On Sports Day, Mai will start five metres ahead of the line. This gives her a small head start."

Nam protested. "That is not fair!" he said. "The other teams do not get a head start. In a race, everybody should follow the same rules and start at the same place."

Mai looked down at her shoes. "I can run without a head start," she said quietly. "I just don't want to make the team lose."

Linh, the team captain, disagreed with Nam. "Fair does not always mean the same," she said. "Mai is younger, and her legs are shorter. A head start gives her a more equal chance. Last year, a small boy in my brother's team got one, and he was so proud when he finished."

Nam thought about it for a long time. He did not change his mind completely, but he asked, "Could we ask the other teams if they agree?" Coach Hung smiled. "That is a very good idea, Nam."

On Sports Day, all four teams agreed that any runner under ten years old could start three metres ahead. Mai ran with a big smile, and Nam was the first person to clap for her.`,
            items: [
              {
                type: "mc",
                q: "What is this story mainly about?",
                options: [
                  "A. A runner who wants to win the Sports Day race",
                  "B. Two team-mates disagree about whether a head start is fair, and the teams find a way together",
                  "C. How to train for a 100-metre race",
                  "D. A new student who decides to leave the school"
                ],
                answer: 1,
                why: "Cả bài xoay quanh bất đồng giữa Nam và Linh về việc cho Mai xuất phát sớm, rồi các đội cùng đồng ý một cách chung (B). A và C chỉ là chi tiết nền; D sai vì Mai ở lại và cười tươi.",
                tag: "ý chính"
              },
              {
                type: "mc",
                q: "Scan the story quickly: how many seconds did Mai need to run 100 metres at practice?",
                options: ["A. 17", "B. 21", "C. 5", "D. 3"],
                answer: 1,
                why: "Mai chạy 100 m mất 21 giây (đoạn 2). 17 là thời gian của Nam, 5 là số mét xuất phát sớm ban đầu, 3 là số mét xuất phát sớm cuối cùng: cả ba đều là con số có trong bài nhưng không phải đáp án.",
                tag: "scanning"
              },
              {
                type: "mc",
                q: "In the sentence \"Nam protested. 'That is not fair!'\", what does the word \"protested\" mean?",
                options: [
                  "A. said strongly that he did not agree",
                  "B. clapped his hands happily",
                  "C. asked a question politely",
                  "D. ran away very fast"
                ],
                answer: 0,
                why: "Câu ngay sau là \"That is not fair!\" với dấu chấm than, và Nam nói tiếp lý do phản đối. Thay nghĩa A vào câu thì vẫn hợp. B, C, D không hợp với lời nói giận dữ/phản đối đó.",
                tag: "nghĩa của từ"
              },
              {
                type: "write",
                q: "Why did Nam say, \"That is not fair!\"? Use one detail from the story.",
                lines: 4,
                hint: "Câu \"Why did the character...\" trả lời bằng: nhân vật MUỐN hay LO điều gì + 1 chi tiết trong bài làm bằng chứng. 4 ô từ khoá: Nam muốn gì · chi tiết trong bài · \"because\" nối hai ý · câu kết ngắn.",
                answer: "Nam tin mọi đội phải theo cùng luật và xuất phát cùng chỗ; các đội khác không được xuất phát sớm, nên cho Mai xuất phát sớm là không công bằng với đội khác.",
                keyPoints: [
                  "Nói được điều Nam muốn: cùng một luật, cùng một vạch xuất phát cho mọi đội",
                  "Dùng đúng chi tiết trong bài (the other teams do not get a head start / everybody should start at the same place)",
                  "Trả lời bằng bài đọc, không bằng ý kiến riêng của con"
                ],
                checklist: [
                  "Câu đầu bắt đầu thẳng bằng \"Nam said it because...\" hoặc tương đương, ≤ 15 từ",
                  "Có 1 chi tiết lấy từ bài (gạch chân được trong đoạn đọc)",
                  "Có từ \"because\"",
                  "Không chép nguyên cả câu dài của bài, đã diễn đạt lại bằng lời mình",
                  "Viết vừa 4 dòng và có câu kết"
                ],
                tag: "vì sao nhân vật"
              },
              {
                type: "write",
                q: "Have you ever felt that a rule was unfair, or seen someone get extra help? What happened, and how did you feel?",
                lines: 5,
                hint: "Chuyện–Nghĩ–Làm–Học, 4 ô từ khoá: Chuyện (ai, ở đâu, lúc nào) · Nghĩ (con thấy gì, cảm xúc có tên) · Làm (con đã nói/làm gì) · Học (giờ con nghĩ khác thế nào về \"fair\"). Vd con có thể nghĩ tới sân bóng rổ, buổi tập Karate, lớp Robotics... nhưng chỉ viết chuyện có thật của con.",
                keyPoints: [
                  "Một khoảnh khắc cụ thể: ai, ở đâu, lúc nào",
                  "Cảm xúc/suy nghĩ thật của con tại lúc đó",
                  "Có bước Học: giờ con hiểu \"fair\" khác trước thế nào (delta)"
                ],
                checklist: [
                  C_DIRECT + " (vd \"Yes, I have.\" hoặc \"One time, ...\")",
                  C_REAL,
                  C_PAST,
                  "Có 1 câu về điều con nghĩ/cảm thấy lúc đó",
                  "Có câu Học (vd \"Now I think...\" / \"Since then, I...\")",
                  C_FIT
                ],
                tag: "liên hệ bản thân"
              }
            ]
          },
          {
            title: "Part C — Reading 2",
            minutes: 22,
            passageTitle: "Homework and AI: Help or Shortcut?",
            passage: `AI helpers can now write stories, solve maths problems and explain science in seconds. Many students use them for homework, so schools are asking an important question: is this a smart tool or a shortcut? A recent survey of 200 students at one city school found that 120 of them had already used an AI helper for homework. We asked three people what they think.

Ms Thao, a teacher with 15 years of experience, is worried. "Homework is like training for a runner," she says. "If a machine runs for you, your own legs do not get stronger. Last term, 9 students in my class of 32 handed in stories that sounded almost the same. When I asked them to explain their ideas, many could not." She believes children should finish their homework first and only then check it with a tool.

Khoa, an 11-year-old student, disagrees. "My AI helper is like a patient tutor," he says. "When I did not understand fractions, it showed me the steps again and again, and it never got tired. Now I understand them well enough to teach my younger cousin." Khoa thinks the tool is useful when you choose to learn from it.

Mr Quan, a father of two, has a middle view. "A calculator did not destroy maths, but nobody learns to add by pressing buttons all day," he says. "In our home, the rule is simple: ask the AI to explain, never to copy. My children must tell me the idea in their own words afterwards." He adds that parents and teachers should guide children instead of banning the tool completely.

So the question may not be whether AI is good or bad. It may be how children can use it so that they still do the thinking themselves.`,
            items: [
              {
                type: "mc",
                q: "What is this article mainly about?",
                options: [
                  "A. How to build an AI helper",
                  "B. Why schools should ban all computers",
                  "C. Three people give different views about students using AI helpers for homework",
                  "D. How Khoa taught fractions to his cousin"
                ],
                answer: 2,
                why: "Bài hỏi ba người và mỗi người có một quan điểm khác về việc dùng AI làm bài tập (C). A và B không được nói tới; D chỉ là một chi tiết nhỏ trong lời của Khoa.",
                tag: "ý chính"
              },
              {
                type: "mc",
                q: "Scan the article: how many students in Ms Thao's class handed in stories that sounded almost the same?",
                options: ["A. 32", "B. 15", "C. 9", "D. 120"],
                answer: 2,
                why: "Cô Thao nói \"9 students in my class of 32\" (đoạn 2). 32 là sĩ số lớp, 15 là số năm kinh nghiệm của cô, 120 là số học sinh đã dùng AI trong khảo sát: cả ba đều có trong bài nhưng trả lời câu hỏi khác.",
                tag: "scanning"
              },
              {
                type: "mc",
                q: "Khoa says his AI helper is \"like a patient tutor\". What does \"patient\" mean here?",
                options: [
                  "A. calm and willing to explain again without getting angry or tired",
                  "B. very fast at finding answers",
                  "C. a little afraid of making mistakes",
                  "D. always correct"
                ],
                answer: 0,
                why: "Câu sau giải thích: \"it showed me the steps again and again, and it never got tired\". Lặp lại nhiều lần mà không mệt, không bực = kiên nhẫn (A). Thay B, C, D vào thì câu sau không còn hợp.",
                tag: "nghĩa của từ"
              },
              {
                type: "write",
                q: "Compare the views of Ms Thao and Khoa. Write one difference and one thing they might agree on.",
                lines: 4,
                hint: "4 ô từ khoá: Thao nghĩ gì (+ chi tiết) · Khoa nghĩ gì (+ chi tiết) · khác nhau ở đâu · điểm chung (họ cùng muốn điều gì?). Dùng \"while\", \"but\", \"both\".",
                answer: "Khác nhau: cô Thao lo AI làm thay nên học sinh không tự luyện (ví dụ người chạy bộ); Khoa thấy AI là gia sư kiên nhẫn giúp mình hiểu bài. Điểm chung: cả hai đều muốn học sinh thật sự hiểu và tự làm được.",
                keyPoints: [
                  "Nêu đúng quan điểm của Thao (AI làm thay thì mình không mạnh lên) và của Khoa (AI giúp hiểu nếu mình chủ động học)",
                  "Có 1 điểm khác biệt rõ ràng, có chi tiết trong bài làm chứng",
                  "Có 1 điểm chung (cả hai quan tâm tới việc học thật sự)"
                ],
                checklist: [
                  "Câu đầu nêu thẳng điểm khác nhau của hai người, ≤ 20 từ",
                  "Có tên cả hai người (Ms Thao và Khoa) trong bài viết",
                  "Có 1 từ nối so sánh (while / but / however / both)",
                  "Có 1 chi tiết lấy từ bài cho mỗi người",
                  "Viết vừa 4 dòng, có câu về điểm chung"
                ],
                tag: "so sánh quan điểm"
              },
              {
                type: "write",
                q: "Do you think students should use AI helpers for homework? Give two sides, then choose your own opinion and explain why.",
                lines: 7,
                hint: "Ý–Vì sao–Ví dụ–Vậy nên, 4 ô từ khoá: Ý (con chọn gì, câu đầu) · Vì sao (một lý do + phía còn lại: \"on the other hand\") · Ví dụ (một lần thật của con với máy tính / Scratch / Robotics / tự học, vd con có thể nghĩ tới những lúc tự code hoặc tự học Kids A-Z) · Vậy nên (câu đuôi nối ra mọi người).",
                keyPoints: [
                  "Nêu cả hai phía rồi mới chọn (không kết luận tuyệt đối)",
                  "Một ví dụ thật của chính con, không phải ví dụ chung chung",
                  "Một nấc ý nghĩa với người khác: học sinh, thầy cô, ba mẹ"
                ],
                checklist: [
                  C_DIRECT + ", ≤ 15 từ (nói rõ con ủng hộ hay phản đối hay \"it depends\")",
                  "Có đủ hai phía, có cụm \"on the other hand\" / \"However\" / \"It depends\"",
                  C_REAL,
                  "Mỗi lý do có từ \"because\" hoặc \"so\"",
                  C_TAIL,
                  C_FIT
                ],
                tag: "ý kiến hai phía"
              }
            ]
          },
          {
            title: "Part D — Writing 1",
            minutes: 20,
            items: [
              {
                type: "write",
                q: "Imagine you can design one machine to help protect nature (for example the ocean, a forest or a river). Write a letter to the leader of your city. Explain what your machine does and why the city should build it.",
                lines: 13,
                hint: "Ý–Vì sao–Ví dụ–Vậy nên, 4 ô từ khoá: Ý (máy làm việc gì, câu đầu trả lời thẳng) · Vì sao (vấn đề nó giải quyết, ai gặp vấn đề) · Ví dụ (một chi tiết cụ thể: máy hoạt động thế nào, hoặc một nơi thật con từng thấy) · Vậy nên (ai được lợi, kể cả người dễ bị quên). Vd con có thể nghĩ tới Robotics, Scratch, hoặc cảnh Trái Đất nhìn từ xa trong vũ trụ. Mở thư bằng \"Dear...\" và kết bằng \"Yours sincerely,\".",
                keyPoints: [
                  "Ít mà sâu: 2-3 ý, mỗi ý có lý do (không liệt kê dài như danh sách mua sắm)",
                  "Một chi tiết cụ thể có thật hoặc có logic rõ (máy làm gì, ở đâu, cho ai)",
                  "Giọng thư: nói với người lãnh đạo, lịch sự, thuyết phục",
                  "Ít nhất một ý nối về con người/cộng đồng, không chỉ về cái máy"
                ],
                checklist: [
                  "Có \"Dear...\" ở đầu và kết thư ở cuối",
                  C_DIRECT + " (nói ngay máy làm gì)",
                  "Có ít nhất 1 chi tiết cụ thể: một nơi, một con vật/cây, hoặc một con số",
                  "Mỗi ý có lý do (\"because\", \"so\", \"this means\")",
                  C_TAIL + " hoặc nêu rõ ai được lợi",
                  "Nếu nhắc chuyện đã xảy ra (vd \"I saw...\"), tô vòng động từ và thấy đều ở quá khứ; " + C_FIT.toLowerCase()
                ],
                tag: "viết thư tưởng tượng"
              }
            ]
          },
          {
            title: "Part E — Writing 2",
            minutes: 20,
            items: [
              {
                type: "write",
                q: "Write about a time you wanted to give up something (a sport, a skill, a hard task) but kept going, or a time you did give up. What happened, and how did it change you?",
                lines: 13,
                hint: "Chuyện–Nghĩ–Làm–Học, 4 ô từ khoá: Chuyện (cái gì, ở đâu, lúc nào) · Nghĩ (con đã nghĩ/cảm gì lúc muốn bỏ, có hình ảnh hoặc âm thanh nhỏ) · Làm (con làm gì tiếp theo, ai giúp) · Học (giờ con khác thế nào). Ô Học phải có chỗ, đừng để Chuyện chiếm hết 13 dòng. Vd con có thể nghĩ tới Karate, bóng rổ, Robotics, Scratch... nhưng chỉ viết điều thật.",
                keyPoints: [
                  "Một khoảnh khắc cụ thể: ai, ở đâu, lúc nào",
                  "Một cảm xúc có tên + một hình ảnh/âm thanh quan sát được",
                  "Điều con đã LÀM (không chỉ nghĩ), và bước Học: giờ con khác thế nào",
                  "Điều con học được có ý nghĩa với người khác (vd con nói gì với một bạn đang muốn bỏ)"
                ],
                checklist: [
                  C_DIRECT + " (nói ngay chuyện gì và con bỏ hay tiếp tục)",
                  C_REAL + " (vd tên môn, tên người, nơi tập)",
                  C_PAST,
                  "Có câu Học (\"Now I...\" / \"Since then, I...\" / \"I used to think... now I think...\")",
                  C_TAIL,
                  C_FIT
                ],
                tag: "viết trải nghiệm"
              }
            ]
          }
        ]
      },
      {
        id: "anh-short",
        mode: "short",
        name: "Đề Vắn tắt — khoảng 35 phút",
        minutes: 35,
        intro: "Chia giờ: Reading mini 10' · Writing 20' · 5' CUỐI để soát (tô vòng động từ quá khứ, dấu câu, viết hoa). Viết xong 4 ô từ khoá trong 2 phút đầu rồi mới viết. Hết chỗ mà chưa xong thì viết ngay câu kết.",
        sections: [
          {
            title: "Part A — Reading mini",
            minutes: 10,
            passageTitle: "The Carrot Message",
            passage: `On Monday, Duc read a message in his class group chat: "Eating lots of carrots helps you see in the dark. Scientists say so!" Everyone in the chat sent a thumbs-up. Only his friend Hana sent a question: "Which scientists? Where is the proof?"

Duc felt a little annoyed. "Why do you always ask so many questions?" he said at lunch. "Everybody believes it."

Hana opened her tablet. "Many people believe things that are not true," she said. "I want to check first." She found a science website. It said carrots have vitamin A, which is good for the eyes, but they cannot give you special night vision. The idea began as a story told during a war, many years ago.

Duc read the page twice. Then he deleted his thumbs-up and typed a new message: "Let's check before we share."`,
            items: [
              {
                type: "mc",
                q: "What is this story mainly about?",
                options: [
                  "A. Why carrots are the best vegetable",
                  "B. A student who checks a claim before believing it, and her friend changes his mind",
                  "C. How to use a tablet at lunch",
                  "D. A war that happened many years ago"
                ],
                answer: 1,
                why: "Hana đòi bằng chứng, tìm trên trang khoa học, và Duc đổi ý (B). A sai vì bài nói cà rốt không cho thị lực ban đêm đặc biệt; C và D chỉ là chi tiết phụ.",
                tag: "ý chính"
              },
              {
                type: "mc",
                q: "In the sentence \"Duc felt a little annoyed\", what does the word \"annoyed\" mean?",
                options: [
                  "A. very sleepy",
                  "B. slightly angry or bothered",
                  "C. extremely proud",
                  "D. afraid of something"
                ],
                answer: 1,
                why: "Ngay sau đó Duc nói \"Why do you always ask so many questions?\" với giọng khó chịu. Khó chịu nhẹ = annoyed (B); \"a little\" cũng cho biết mức độ nhẹ.",
                tag: "nghĩa của từ"
              },
              {
                type: "write",
                q: "Why did Duc delete his thumbs-up? Use one detail from the story.",
                lines: 3,
                hint: "Nhân vật MUỐN/LO điều gì + 1 chi tiết trong bài. 4 ô từ khoá: Duc đã đọc thấy gì · điều đó làm Duc nghĩ gì · \"because\" · câu kết ngắn.",
                answer: "Duc đọc trang khoa học và biết tin nhắn không hoàn toàn đúng (cà rốt tốt cho mắt nhưng không cho thị lực ban đêm đặc biệt), nên không muốn tiếp tục đồng ý/chia sẻ khi chưa kiểm tra.",
                keyPoints: [
                  "Duc đã đọc trang khoa học (Duc read the page twice) và thấy tin nhắn không hoàn toàn đúng",
                  "Một chi tiết trong bài (vitamin A tốt cho mắt nhưng không cho night vision)",
                  "Trả lời bằng bài đọc, không bằng ý kiến riêng của con"
                ],
                checklist: [
                  "Câu đầu bắt đầu thẳng bằng \"Duc deleted it because...\" hoặc tương đương",
                  "Có 1 chi tiết lấy từ bài (gạch chân được trong đoạn đọc)",
                  "Có từ \"because\"",
                  "Không chép nguyên cả câu của bài, đã diễn đạt lại bằng lời mình",
                  "Viết vừa 3 dòng và có câu kết"
                ],
                tag: "vì sao nhân vật"
              }
            ]
          },
          {
            title: "Part B — Writing",
            minutes: 20,
            items: [
              {
                type: "write",
                q: "Why can differences between people be a strength? Explain your idea and give an example.",
                lines: 12,
                hint: "Ý–Vì sao–Ví dụ–Vậy nên, 4 ô từ khoá: Ý (câu đầu trả lời thẳng, bằng lời của con) · Vì sao (một lý do + phía còn lại \"on the other hand\", khi nào khác biệt gây khó) · Ví dụ (một nhóm/đội/lớp thật của con, tên người, nơi cụ thể; vd con có thể nghĩ tới đội bóng rổ, nhóm Robotics của lớp) · Vậy nên (câu đuôi: vì sao điều này quan trọng với mọi người).",
                keyPoints: [
                  "Định nghĩa/ý bằng lời của con, không kiểu từ điển",
                  "Hai phía: khác biệt giúp được gì, và khi nào gây khó (\"it depends\")",
                  "Một ví dụ đời thật cụ thể của con",
                  "Câu đuôi nối ra người khác hoặc một cộng đồng lớn hơn"
                ],
                checklist: [
                  C_DIRECT + ", ≤ 15 từ",
                  "Có đủ hai phía, có cụm \"on the other hand\" / \"However\" / \"It depends\"",
                  C_REAL,
                  "Mỗi lý do có từ \"because\" hoặc \"so\"",
                  C_TAIL,
                  "Nếu kể ví dụ đã xảy ra, tô vòng động từ và thấy đều ở quá khứ; " + C_FIT.toLowerCase()
                ],
                tag: "khái niệm / giá trị"
              }
            ]
          }
        ]
      }
    ]
  };
})();
