/* Đề bổ sung "góc nhìn người lãnh đạo" (15/10/2026, điều phối viên soạn theo yêu cầu Duyên).
   Ghép vào trạm Anh và Văn qua D.anh_extra / D.van_extra (engine subjData). Khung: wiki/khai-niem/bit-dgnl-anh-phan-tich-va-kho-cau-hoi.md mục C2. */
window.DGS_DATA = window.DGS_DATA || {};

(window.DGS_DATA.anh_extra = window.DGS_DATA.anh_extra || []).push({
  id: "anh-leader", mode: "short", name: "Đề Leader — 30 phút", minutes: 30,
  intro: "Góc nhìn người lãnh đạo. Reading ngắn 8' · Writing 20' · 2' soát. Trước khi viết: 2 phút lập 4 ô từ khoá. Người dẫn đầu giỏi không phải người ra lệnh to nhất, mà là người lo cho cả nhóm và cho cả những người ngoài nhóm.",
  sections: [
    {
      title: "Part A — Reading", minutes: 8, passageTitle: "The Goose at the Front",
      passage: "Every autumn, wild geese fly thousands of kilometres to a warmer place. They do not fly in a messy crowd. They fly in a V shape, and one goose flies at the front.\n\nThe goose at the front has the hardest job. It pushes through the strong wind, so the geese behind it can fly more easily and save energy. When the leader gets tired, it does not keep the place for itself. It moves back into the V, and another goose takes its turn at the front.\n\nThe geese at the back are not quiet. They honk loudly to encourage the ones in front. If one goose is sick or hurt and has to land, two other geese often fly down and stay with it until it can fly again.\n\nIn a goose team, nobody is the boss forever. Everyone leads, everyone helps, and nobody is left behind.",
      items: [
        { type: "mc", q: "What is the text mainly about?", options: ["How to catch wild geese", "How geese share the hard job of leading and help each other on a long trip", "Why geese are afraid of the wind", "The best place for geese to live"], answer: 1,
          why: "Cả bài nói về cách đàn ngỗng thay phiên dẫn đầu, cổ vũ và không bỏ ai lại. A, C, D không có trong bài.", tag: "ý chính" },
        { type: "mc", q: "\"Another goose takes its turn at the front.\" What does \"takes its turn\" mean?", options: ["runs away from the group", "does something after someone else has done it, one by one", "becomes the boss forever", "falls asleep"], answer: 1,
          why: "\"Take a turn\" là lần lượt đến lượt mình làm. Câu trước nói con đầu đàn mệt thì lùi lại, nên con khác lên thay: lần lượt.", tag: "nghĩa của từ" },
        { type: "write", q: "Why does the leader goose move back into the V when it gets tired? What does this show about a good leader?", lines: 4,
          hint: "Ý 1: chi tiết trong bài (gió mạnh, mệt, con khác lên thay). Ý 2: điều đó cho thấy người dẫn đầu tốt nghĩ gì.",
          answer: "Vì đi đầu là việc khó nhất, phải đón gió; khi mệt nó nhường chỗ để cả đàn vẫn bay tốt. Người dẫn đầu tốt nghĩ cho cả nhóm, không giữ chỗ cho riêng mình, và tin để người khác cùng dẫn.",
          keyPoints: ["Một chi tiết trong bài làm bằng chứng (pushes through the wind / gets tired / another goose takes its turn)", "Một ý về người lãnh đạo: nghĩ cho cả nhóm, chia sẻ việc khó, không giữ quyền cho riêng mình"],
          checklist: ["Có ít nhất 1 chi tiết lấy từ bài đọc", "Trả lời đủ 2 vế: vì sao + điều đó cho thấy gì về người lãnh đạo", "Câu có chủ ngữ rõ, viết vừa 4 dòng"], tag: "suy luận" }
      ]
    },
    {
      title: "Part B — Writing", minutes: 20,
      items: [
        { type: "write", q: "Imagine you are the leader of a group of animals (choose any animal). What would you do to make the world a better place? Write about your first day as the leader.", lines: 14,
          hint: "4 ô từ khoá: (1) Loài nào + loài đó giỏi gì · (2) Đàn đang gặp chuyện khó gì · (3) Ngày đầu con làm gì (1 việc làm gương + 1 lần lắng nghe con không đồng ý) · (4) Ai ngoài đàn được tốt hơn + điều con học được. Con có thể nghĩ tới việc chỉ bạn tập bóng rổ, nhóm Robotics, hay khi con chăm em.",
          keyPoints: ["Lãnh đạo là trách nhiệm, không phải quyền: đầu đàn đi trước để che chắn, chia việc khó", "Có tầm nhìn: dẫn đàn tới đâu, vì sao điều đó tốt", "Có một lần đánh đổi hoặc bất đồng, và cách con xử lý (lắng nghe, giải thích, cùng chọn)", "Vòng quan tâm mở rộng: đàn mình → loài khác / con người / Trái Đất", "Một hình ảnh cụ thể + một cảm xúc gọi tên"],
          checklist: ["Câu đầu nói rõ con là đầu đàn của loài nào và vì sao chọn loài đó", "Có ít nhất 1 việc con LÀM TRƯỚC để làm gương (không chỉ ra lệnh)", "Có 1 lúc trong đàn có ý kiến khác, và con lắng nghe / giải quyết", "Có ít nhất 1 đối tượng NGOÀI đàn được tốt hơn (loài khác, con người, môi trường)", "Có 1 hình ảnh cụ thể (nhìn/nghe thấy) và 1 cảm xúc gọi tên", "Câu cuối: điều này quan trọng với mọi người vì… / con học được gì về làm người dẫn đầu", "5' cuối: soát thì động từ, dấu câu, viết hoa"],
          tag: "leader · tưởng tượng" }
      ]
    }
  ]
});

(window.DGS_DATA.van_extra = window.DGS_DATA.van_extra || []).push({
  id: "van-daudan", mode: "short", name: "Đề Đầu đàn — 15 phút", minutes: 15,
  intro: "Đúng dạng đề phụ huynh K8 kể lại. 3' lập dàn ý 4 ô · 10' viết 7-10 câu · 2' soát. Nhớ: cảm xúc + hình ảnh + quan sát, và người đầu đàn lo cho cả đàn lẫn thế giới quanh mình.",
  sections: [
    {
      title: "Viết đoạn văn", minutes: 13,
      items: [
        { type: "write", q: "Lập dàn ý 4 ô (mỗi ô không quá 5 chữ) cho đề bên dưới: Ai (loài gì) – Khó khăn của đàn – Việc đầu đàn làm – Thế giới tốt hơn ra sao.", lines: 4,
          hint: "Mỗi ô chỉ ghi từ khoá, không viết câu. Ô 3 nên có 1 việc đầu đàn làm trước để làm gương.",
          keyPoints: ["Đủ 4 ô theo đúng thứ tự", "Ô 3 là hành động cụ thể, ô 4 vượt ra ngoài đàn"],
          checklist: ["Đủ 4 ô", "Mỗi ô ≤ 5 chữ", "Ô 3 có một việc làm cụ thể", "Ô 4 nói tới người/loài ngoài đàn"], tag: "dàn ý" },
        { type: "write", q: "Nếu em là đầu đàn của một loài động vật, em sẽ làm gì để thế giới tốt hơn? Viết đoạn văn 7-10 câu.", lines: 10,
          hint: "Theo dàn ý 4 ô vừa lập. Có thể bay xa trong tưởng tượng (như một bạn từng viết: đàn khỉ đột thôi chiến tranh, sống hoà bình, rồi kết bạn với người ngoài hành tinh), miễn có thông điệp tốt cho mọi người.",
          keyPoints: ["Đầu đàn là người gánh trách nhiệm: đi trước, che chở, chia việc khó", "Có một lần đàn không đồng ý hoặc phải chọn giữa hai điều, và cách em xử lý", "Có ích cho người/loài ngoài đàn", "Cảm xúc + hình ảnh + quan sát", "Câu kết là điều em hiểu ra"],
          checklist: ["Đủ 7-10 câu", "Có ít nhất 1 hình ảnh cụ thể (màu, âm thanh, cảnh)", "Có ít nhất 1 cảm xúc được gọi tên", "Đầu đàn làm gương: tự làm trước một việc khó", "Có người/loài ngoài đàn được giúp", "Câu kết là điều em hiểu ra, không kết sáo", "Soát chính tả, dấu câu"], tag: "leader · viết đoạn" }
      ]
    }
  ]
});
