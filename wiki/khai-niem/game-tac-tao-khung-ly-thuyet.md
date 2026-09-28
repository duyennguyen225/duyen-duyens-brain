# Khung lý thuyết — Game Tác Tạo

**Chốt 28/9/2026** (Duyên duyệt). Các khung lý thuyết làm nền cho khái niệm
[Game Tác Tạo](game-tac-tao.md) — mỗi khung kết bằng một dòng "→ Áp dụng" nối thẳng về cơ chế cụ
thể trong game. Xem thêm [kiến trúc nhân bản](game-tac-tao-kien-truc.md) và
[lộ trình](../cong-viec/game-tac-tao-lo-trinh.md).

## 1. Constructionism (Papert)

Học bền nhất khi người học **dựng ra một sản phẩm có thật** để chia sẻ với người khác, không chỉ
tiếp nhận kiến thức thụ động. Trong khung này, AI/công nghệ nên đóng vai **vật liệu và giàn giáo**
để con tự sáng tác, không phải cái máy làm hộ con.

→ **Áp dụng**: đây là gốc rễ của toàn bộ vòng lặp **Tạo → Trao** trong Game Tác Tạo — bước "Tạo"
bắt buộc phải sinh ra một tác phẩm thật (bài toán tự đặt, trang sách, câu chuyện...), và bước
"Trao" bắt buộc tác phẩm đó bước ra khỏi màn hình, tới một người nhận thật.

**Nguồn**:
- https://doi.org/10.21240/constr/2025/36.x
- https://www.diva-portal.org/smash/get/diva2:1978739/FULLTEXT01.pdf

## 2. Học thích ứng không cần máy chủ

Bốn cơ chế kết hợp để độ khó luôn khớp năng lực hiện tại, chạy được ngay trong `localStorage` của
trình duyệt, không cần server:
- **Mastery learning** — chỉ coi là "xong" khi đạt ngưỡng thành thạo 80-90%, không phải làm hết 1
  lượt là dừng.
- **Hộp Leitner** — câu đúng lên hộp cao hơn (ôn thưa hơn), câu sai quay lại hộp 1 (ôn dày hơn).
- **ZPD** (Vùng phát triển gần — Vygotsky) — độ khó nên nằm ngay trên mức con đang làm được, không
  quá dễ (chán) cũng không quá khó (nản).
- **Elo** — ước lượng đồng thời độ khó của từng câu hỏi và năng lực của người chơi; cần nhiều người
  chơi mới có ý nghĩa, nên để dành cho chặng nhân rộng.
- **Quy tắc 85%** — đúng > 85% thì tăng khó, đúng < 70% thì quay lại ôn (ngưỡng cụ thể dùng trong
  Game Tác Tạo, kết hợp cả 4 cơ chế trên).

→ **Áp dụng**: đây là toàn bộ **tầng lõi (ẩn)** của hệ thưởng 2 tầng — người chơi chỉ thấy vỏ ngoài
(ẩn dụ, icon, lên đai...), còn việc tăng/giảm độ khó và lịch ôn chạy ngầm theo các cơ chế này.

**Nguồn**:
- https://en.wikipedia.org/wiki/Leitner_system
- https://research.duolingo.com/papers/settles.acl16.pdf
- https://www.pnas.org/doi/10.1073/pnas.1815156116
- https://www.researchgate.net/publication/299590303_Applications_of_the_Elo_Rating_System_in_Adaptive_Educational_Systems
- https://arxiv.org/pdf/1904.12268

## 3. Giá trị & nhân cách — CASEL, tình huống có hệ quả, stealth assessment

- **Khung CASEL — 5 năng lực**: tự nhận thức, tự quản lý, nhận thức xã hội, kỹ năng quan hệ, ra
  quyết định có trách nhiệm.
- Giá trị dạy hiệu quả nhất khi gắn vào **lựa chọn có hệ quả, có đánh đổi thật** — không phải đáp
  án hiển nhiên đến mức thành thuyết giáo lộ liễu.
- **Stealth assessment** — đo giá trị/thái độ qua hành vi trong lúc chơi, không phải qua một bài
  test riêng lộ ra là đang bị "kiểm tra đạo đức".
- **Phản tư cuối game (debrief)** — bước dừng lại nhìn lại có chủ đích, không để tình huống trôi
  qua mà không ai gọi tên bài học.

→ **Áp dụng**: nền cho bước **Soi** (phản tư mở "bài này dạy mình điều gì") và cho các "tình huống
lựa chọn có hệ quả trong cốt truyện" (chấm bằng ghi log cho mẹ trò chuyện sau, không chấm điểm) —
xem quy tắc chấm ở [Game Tác Tạo](game-tac-tao.md).
Đây cũng là nơi Gói giá trị Vietwise (khe cắm chờ nguồn) sẽ neo vào.

**Nguồn**:
- https://casel.org/fundamentals-of-sel/what-is-the-casel-framework/
- https://www.filamentgames.com/blog/what-is-the-casel-framework-and-why-are-educational-game-developers-using-it
- https://www.sciencedirect.com/science/article/pii/S0747563224002929

## 4. Động lực — SDT, thưởng ngoại sinh, kiểu chơi ở tuổi 7-11

- **Self-Determination Theory (SDT)** — 3 nhu cầu tâm lý cốt lõi: **tự chủ, năng lực, kết nối**.
  Đáp ứng đủ 3 nhu cầu này thì động lực nội sinh (thích tự làm, không cần ai thúc) bền hơn nhiều so
  với thưởng ngoài.
- **Thưởng ngoại sinh có điều kiện làm giảm động lực nội sinh** — hiệu ứng này **mạnh nhất ở trẻ
  em** (meta-analysis 128 nghiên cứu, Deci, Koestner & Ryan 2001).
- **Bartle/Hexad** (các khung "kiểu người chơi" phổ biến trong game hoá) **chưa có bằng chứng vững**
  cho lứa 7-11 tuổi. Ở tuổi này trẻ thường nghiêng về **Achiever** (thích hoàn thành/thành thạo) và
  **Free Spirit** (thích tự khám phá theo ý mình) — nên hạn chế cạnh tranh trực diện (bảng xếp
  hạng, đua điểm với người khác).

→ **Áp dụng**: giải thích vì sao hệ thưởng ưu tiên **Bộ sưu tập tác phẩm** hơn điểm số thuần tuý
("phần thưởng mang thông tin" > "phần thưởng điểm số"), vì sao **XP không cộng nhỏ giọt cho từng
câu đúng** mà chỉ lên cấp/đai khi thành thạo thật, và vì sao thiết kế cho trẻ **tự chọn 2-3 cách
chơi** cùng một nội dung thay vì ép một lối chơi — kiểu chơi nên được **suy ra từ hành vi thực tế**
khi chơi, không bắt trẻ làm một bài test riêng để phân loại.

**Nguồn**:
- https://www.selfdeterminationtheory.org/SDT/documents/2001_DeciKoestnerRyan.pdf
- https://selfdeterminationtheory.org/wp-content/uploads/2020/04/2020_RyanDeci_CEP_PrePrint.pdf
- https://link.springer.com/article/10.1007/s44322-024-00021-w

## 5. Sản phẩm tham khảo — học được gì, tránh gì

| Sản phẩm | Học được | Tránh |
|---|---|---|
| **Duolingo** | Lịch ôn thích ứng theo năng lực từng người | Cơ chế "streak" (chuỗi ngày liên tiếp) có thể gây lo âu, áp lực không cần thiết ở trẻ nhỏ |
| **Prodigy** | Kiến thức nằm ngay trong cơ chế lõi của game, không phải lớp vỏ tách rời | Bán vật phẩm/trả tiền để mạnh hơn (pay-to-win) |
| **Khan Academy Kids** | Giao diện sạch, không quảng cáo, an toàn cho trẻ nhỏ | Lộ trình quá tuyến tính, ít không gian tự chọn |
| **Minecraft Education** | Mục tiêu mở nuôi động lực nội sinh rất tốt | Cần một khung nhiệm vụ rõ ràng đi kèm, nếu không trẻ dễ lạc hướng |
| **Quest to Learn** | Kết hợp nhiệm vụ + debrief (phản tư có người dẫn) | Cần người lớn chủ động dẫn debrief, không tự chạy một mình được |

→ **Áp dụng**: Game Tác Tạo lấy lịch ôn thích ứng của Duolingo (mục 2) nhưng bỏ streak; lấy tinh
thần "kiến thức trong cơ chế lõi" của Prodigy nhưng không có hệ thống mua bán; lấy sự an toàn/sạch
của Khan Academy Kids; lấy độ mở của Minecraft Education nhưng đóng khung lại bằng vòng 5 bước
Nhận-Luyện-Tạo-Trao-Soi; lấy cặp nhiệm vụ + debrief của Quest to Learn, với mẹ (Duyên) đóng vai
người dẫn debrief ở bước Soi và bước Trao.

**Nguồn**:
- https://en.wikipedia.org/wiki/Quest_to_Learn
- https://trophy.so/blog/prodigy-math-game-gamification-case-study

## Liên kết

- [Game Tác Tạo (khái niệm lõi)](game-tac-tao.md)
- [Kiến trúc nhân bản](game-tac-tao-kien-truc.md)
- [Lộ trình](../cong-viec/game-tac-tao-lo-trinh.md)
- [Hub chủ đề Tác Tạo](../game-tac-tao.md)
