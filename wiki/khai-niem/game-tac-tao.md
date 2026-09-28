# Game Tác Tạo (khái niệm lõi)

**Chốt 28/9/2026** (Duyên duyệt). Khái niệm nền cho một dòng game ôn tập mới — kế thừa cơ chế kỹ
thuật của skill [`game-hoa-bai-hoc`](../../.claude/skills/game-hoa-bai-hoc/SKILL.md) (đề cố định,
lưu lịch sử, không random...) nhưng đổi mục tiêu: không chỉ ôn kiến thức để đi thi, mà rèn cả tâm
thức và giá trị sống. Xem thêm [khung lý thuyết](game-tac-tao-khung-ly-thuyet.md), [kiến trúc nhân
bản](game-tac-tao-kien-truc.md), [lộ trình](../cong-viec/game-tac-tao-lo-trinh.md), và
[hub chủ đề](../game-tac-tao.md).

## Định nghĩa

**"Tác tạo"** = sáng **Tác** → **Tạo** ra thành quả không ngừng — game luôn tạo sinh giá trị: có
input là có output. Người chơi **làm ra** một thứ (bài giải tự đặt, trang sách, câu chuyện, món
quà...), không chỉ trả lời câu hỏi rồi nhận điểm. Không chỉ học kiến thức mà học **tâm thức, giá
trị sống** — bộ giá trị & công cụ tham chiếu là của **Vietwise** (Duyên sẽ cung cấp sau — xem mục
"Khe cắm giá trị Vietwise" bên dưới, hiện là khe cắm chờ nguồn, tiêu chí còn cập nhật).

## Phạm vi & yêu cầu

- **Thử nghiệm**: Bit (lớp 5, đang ôn thi lớp 6 CLC) và Bool (7 tuổi, lớp 2, tiếng Anh Cambridge) —
  xem hồ sơ cá nhân hoá ở [[bit-ho-so-ca-nhan-hoa]] và mục hồ sơ cá nhân hoá ở
  [hub Bool](../bool.md).
- **Nhân rộng ngay sau đó**: bạn bè của Bit/Bool và cộng đồng **Minewise**.
- Yêu cầu bắt buộc của mọi game Tác Tạo:
  1. **Cá nhân hoá** từng người chơi (không giao diện chung chung).
  2. **Chuyên môn hoá** theo lĩnh vực/môn/chủ đề/trải nghiệm.
  3. **Tự nâng trình** theo kết quả thật (không đứng yên ở một mức độ khó).
  4. **Lồng giá trị sống**, không chỉ kiến thức.
  5. **Nhân bản được** cho nhiều đối tượng/chủ đề khác nhau mà không viết lại từ đầu.

## Vòng lặp lõi — 5 bước

1. **Nhận** — kiến thức đầu vào (bài học, phiếu, buổi học đã có nguồn thật).
2. **Luyện** — luyện ngắn, độ khó tự chỉnh theo năng lực (xem tầng lõi ở "Hệ thưởng 2 tầng").
3. **Tạo** — con làm ra **tác phẩm của mình** (không chỉ chọn đáp án).
4. **Trao** — tác phẩm trở thành input cho người khác, bước ra đời thực (xem mục TRAO bên dưới).
5. **Soi** — phản tư.

Kết quả mỗi vòng lặp: cộng vào **Bộ sưu tập tác phẩm** của con + một **Phiếu kết quả** (dùng để tự
nâng trình giữa các game — xem [kiến trúc nhân bản](game-tac-tao-kien-truc.md)).

## Quy tắc chấm — theo loại nội dung, không dùng một khuôn cho tất cả

| Loại nội dung | Cách chấm | Ghi chú |
|---|---|---|
| **Luyện** (toán, ngữ pháp, từ vựng...) | LUÔN có đáp án đúng/sai + lời giải để con đối chiếu, dẫn nguồn phiếu/buổi gốc | Kế thừa nguyên tắc của skill `game-hoa-bai-hoc` |
| **Tạo** — tác phẩm tự do | KHÔNG chấm điểm. Luôn có lời ghi nhận tích cực, cụ thể theo 3 ý: **công sức** (thời gian, số lần sửa), **điểm hay cụ thể**, **giá trị cho người nhận** | Tránh khen chung chung kiểu "giỏi quá" — khen quá trình, không khen kết quả chung chung |
| **Tạo** — riêng đề toán con tự đặt | Không gắn nhãn "sai"; mời con "tự giải đề của mình trước khi trao" | Để con tự phát hiện chỗ chưa khớp, thay vì AI phán đúng/sai hộ |
| **Nội dung có chất liệu giá trị** (bài đọc tiếng Anh, văn, cảm nghĩ) | Câu hiểu bài vẫn chấm đúng/sai bình thường; bổ sung bước **Soi**: "bài này dạy mình điều gì" | Góc giá trị sống, phản tư mở, không chấm |
| **Toán thuần** | Không nhét giá trị vào nội dung câu hỏi | Giá trị nằm ở **cách chơi** (kiên trì làm lại câu sai, đặt đề tặng em) — ghi log cho mẹ, không chấm/nói với con |
| **Tình huống lựa chọn có hệ quả** trong cốt truyện | Không chấm | Ghi log cho mẹ để trò chuyện với con sau game |

## Hệ thưởng 2 tầng

### Tầng lõi (ẩn, chung cho mọi game)

Đo **thành thạo từng kỹ năng**, không phụ thuộc vỏ chủ đề:
- **Hộp ôn Leitner** — câu đúng lên hộp, câu sai quay lại hộp đầu.
- **Quy tắc 85%** — đúng > 85% thì tăng độ khó; đúng < 70% thì quay lại ôn.
- **Elo** — dùng để cùng lúc ước lượng độ khó câu hỏi và năng lực người chơi; để dành cho chặng
  nhân rộng khi đã đủ người chơi (xem [lộ trình](../cong-viec/game-tac-tao-lo-trinh.md) chặng 3).

### Tầng vỏ (hiện ra với con)

Ẩn dụ tiến bộ, icon, đơn vị điểm, âm thanh — **đổi theo môn/chủ đề VÀ theo người chơi**; ẩn dụ phải
khớp bản chất kỹ năng; luân phiên, không lặp mãi một vỏ.

| Con | Môn/lĩnh vực | Vỏ chủ đề | Cơ chế |
|---|---|---|---|
| Bit | Toán MathSpace | Vũ trụ | Mỗi dạng toán 1 hành tinh, thành thạo cắm cờ, đơn vị điểm là "nhiên liệu" |
| Bit | Tiếng Anh | Ninjago | Luyện "nguyên tố" = từng nhánh kỹ năng |
| Bit | Khoa học | Pokémon | Thu phục khái niệm, "tiến hoá" khi hiểu sâu |
| Bit | Tư duy/nói DGS | Karate | Lên đai |
| Bool | Tiếng Anh | Đá quý / vương miện | Mỗi tác phẩm là 1 viên đá gắn lên vương miện |
| Bool | Các môn khác | *(chờ bổ sung — chưa rõ sở thích Bool ở các môn khác)* | |

Nguyên tắc chung: **đai/cấp chỉ lên khi thành thạo thật**, không cộng điểm nhỏ giọt cho từng câu
đúng riêng lẻ. Phần thưởng chính là **Bộ sưu tập tác phẩm** — phần thưởng mang thông tin có giá
trị hơn phần thưởng chỉ là điểm số (theo Self-Determination Theory, xem
[khung lý thuyết](game-tac-tao-khung-ly-thuyet.md)). Với người chơi mới, mẫu hồ sơ có thêm mục
"con thích được ghi nhận kiểu nào".

## TRAO — bước ra đời thực

4 cấp, tăng dần phạm vi:

1. **Cầm được** — nút "In để Trao" xuất trang in A4/A5 theo vỏ chủ đề. Ví dụ: Bit in đề "Thử thách
   Hành tinh X" để bố mẹ giải trên giấy rồi Bit tự chấm; Bool in trang sách tranh, đóng thành một
   cuốn sách thật.
2. **Tặng người thân** — ảnh gửi Zalo, trao tận tay. Ví dụ: Bool đọc sách tự làm cho ông bà nghe;
   Bit gửi đề cho bạn cùng lớp.
3. **Giúp được ai đó** — dạy lại. Ví dụ: Bit giảng một dạng toán cho Bool (hiệu ứng người dạy học
   sâu nhất).
4. **Cộng đồng** (chặng nhân rộng) — Thư viện Tác Tạo chung giữa các gia đình/Minewise: tác phẩm
   của bé này là input cho bé khác.

**Vòng hồi đáp**: con chọn **"Thẻ Trao"** (trao cho ai, cách nào, khi nào) → mẹ bấm "Đã trao" + ghi
lại lời người nhận → hiện ở mục **"Dấu chân Trao đi"** cạnh Bộ sưu tập tác phẩm.

**Nguyên tắc**:
- **Trao KHÔNG đổi lấy điểm** — tránh biến lòng tốt thành giao dịch.
- Lên cộng đồng chỉ dùng **biệt danh**, không ảnh mặt; **phụ huynh duyệt trước** khi công khai.

Lớp giá trị Vietwise (xem mục dưới) sẽ neo chính vào bước Trao, ở chặng 2 của lộ trình.

## Khe cắm giá trị Vietwise — chờ nguồn

Bộ giá trị và công cụ tham chiếu chính thức cho phần "lồng giá trị sống" là của **Vietwise**.
**Duyên sẽ cung cấp sau** — hiện tại đây là một **khe cắm chờ nguồn**, chưa có nội dung cụ thể,
tiêu chí còn cập nhật. Không tự suy diễn hoặc bịa thêm bộ giá trị thay Vietwise. Khi có nguồn,
tích hợp vào: (a) "Gói giá trị" trong kiến trúc nhân bản (xem
[kiến trúc](game-tac-tao-kien-truc.md)), (b) tình huống lựa chọn có hệ quả trong bước Tạo, (c) câu
phản tư ở bước Soi, (d) nội dung cụ thể neo vào bước Trao chặng 2 (xem
[lộ trình](../cong-viec/game-tac-tao-lo-trinh.md)).

## Liên kết

- [Khung lý thuyết](game-tac-tao-khung-ly-thuyet.md) — Constructionism, học thích ứng, CASEL, SDT,
  sản phẩm tham khảo.
- [Kiến trúc nhân bản](game-tac-tao-kien-truc.md) — 4 thành phần lắp ghép, tự nâng trình 2 tầng, kế
  thừa từ game cũ, rủi ro.
- [Lộ trình](../cong-viec/game-tac-tao-lo-trinh.md) — 4 chặng, phân công, quyết định đã chốt, việc
  chờ Duyên.
- [Hub chủ đề Tác Tạo](../game-tac-tao.md).
- [[bit-ho-so-ca-nhan-hoa]] — hồ sơ cá nhân hoá của Bit (dùng cho vỏ chủ đề).
- [Hub Bool](../bool.md) — mục hồ sơ cá nhân hoá của Bool.
- Skill [`game-hoa-bai-hoc`](../../.claude/skills/game-hoa-bai-hoc/SKILL.md) — cơ chế kỹ thuật gốc
  (đề cố định, lưu lịch sử, nút sao chép kết quả...) mà Tác Tạo kế thừa; sẽ nâng thành skill
  `game-tac-tao` ở chặng 2 của lộ trình.
