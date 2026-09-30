# Kiến trúc nhân bản — Game Tác Tạo

**Chốt 28/9/2026** (Duyên duyệt). Cách để mỗi game [Game Tác Tạo](game-tac-tao.md) mới **lắp ghép**
từ các mảnh dùng chung thay vì viết lại từ đầu — điều kiện bắt buộc để đi từ 2 con (Bit, Bool) tới
nhân rộng cho bạn bè và Minewise. Xem thêm [khung lý thuyết](game-tac-tao-khung-ly-thuyet.md) và
[lộ trình](../cong-viec/game-tac-tao-lo-trinh.md).

## 4 thành phần lắp ghép

Mỗi game = **Hồ sơ người chơi × Gói lĩnh vực × Gói giá trị × Vỏ chủ đề**. Skill lắp ghép 4 thành
phần này lại, không viết lại từ đầu mỗi lần.

| Thành phần | Nội dung | Đổi theo | Ví dụ hiện có |
|---|---|---|---|
| **Hồ sơ người chơi** | Gu, cá tính, trình độ từng kỹ năng, lịch sử chơi, tác phẩm đã tạo, kiểu ghi nhận ưa thích | Từng người, **bền vững** — hỏi/cập nhật 1 lần, dùng lại mãi | [[bit-ho-so-ca-nhan-hoa]]; mục hồ sơ cá nhân hoá ở [hub Bool](../bool.md) |
| **Gói lĩnh vực** | Kỹ năng cần luyện + ngân hàng câu theo cấp độ + loại tác phẩm phù hợp với lĩnh vực đó | Môn/chủ đề | Toán MathSpace, Tiếng Anh Up/Cambridge... |
| **Gói giá trị** | Khe cắm Vietwise: mỗi giá trị gồm 1 tình huống lựa chọn + 1 câu phản tư + hành vi quan sát được | Giá trị đang muốn nhấn | *Chờ nguồn Vietwise — xem [Game Tác Tạo, mục "Khe cắm giá trị Vietwise"](game-tac-tao.md)* |
| **Vỏ chủ đề** | Ẩn dụ tiến bộ, icon, đơn vị điểm, âm thanh (tầng vỏ của hệ thưởng) | Môn + người chơi, luân phiên | Vũ trụ, Ninjago, Pokémon, Karate (Bit); đá quý/vương miện (Bool) — xem bảng ở [Game Tác Tạo](game-tac-tao.md) |

**Bộ giao diện dùng chung**: hiện có **2 kit riêng biệt, cùng tinh thần khác cách đóng gói** —
`BitKit` ([production/bit-game-kit.js](../../production/bit-game-kit.js), hàm JS tham số hoá vì màu
Bit đổi tổ hợp giữa các game) và `bool-game-kit.css`
([production/bool-game-kit.css](../../production/bool-game-kit.css), CSS cố định vì màu Bool giữ
nguyên hồng-tím qua mọi game). **2 tầng phải kế thừa cả hai, không chỉ 1** (chốt 30/9 sau khi phát
hiện game Bit thiếu tầng 2 dù có tầng 1, và sau đó phát hiện tiếp Bool có tầng 2 "ẩn" — 2 game đẹp
là do agent chép tay CSS từ Artifact cũ mỗi lần, chưa từng đúc thành file — mất tới lần thứ 2 mới
được đúc): (1) **giá trị** — bảng màu/font/icon riêng theo từng hồ sơ người chơi (Bit:
[[bit-ho-so-ca-nhan-hoa]]; Bool: mục "Bộ thiết kế game dùng chung" ở [hub Bool](../bool.md)); (2)
**kỹ thuật thể hiện** — gradient nền nhiều lớp + box-shadow glow, đóng gói khác nhau tuỳ nhu cầu đổi
màu (hàm JS cho Bit, CSS cố định cho Bool) nhưng đều phải là **file dùng chung thật**, không phải
mô tả bằng lời hay "đọc lại Artifact cũ để chép tay". Quy trình "hồ sơ mới → sinh ngay 1 file kit
riêng" đã đóng gói thành skill
[`dung-bo-thiet-ke-game`](../../.claude/skills/dung-bo-thiet-ke-game/SKILL.md) (30/9) — kit dùng
chung Chặng 2 (nhân rộng cho bạn bè/Minewise) nên dùng thẳng skill này cho mỗi hồ sơ mới, thay vì
lặp lại quy trình "phát hiện thiếu rồi mới đúc" như cả 2 trường hợp Bit/Bool. Xem checklist bắt buộc
tương ứng ở skill `game-hoa-bai-hoc` bước 6.

## Tự nâng trình — 2 tầng

1. **Trong 1 game** — chạy tự động ngay lúc chơi, dùng cơ chế Leitner + quy tắc 85% (xem
   [khung lý thuyết, mục 2](game-tac-tao-khung-ly-thuyet.md)).
2. **Giữa các game** — chu trình: game xuất **Phiếu kết quả** → Duyên dán Phiếu kết quả cho Claude
   → Claude cập nhật Hồ sơ người chơi trong vault → sinh game kế tiếp khó hơn **đúng chỗ** cần khó
   hơn (không khó đều tất cả các kỹ năng).

## Kế thừa từ game cũ (giữ nguyên, không viết lại)

Các quy ước kỹ thuật đã kiểm chứng qua game của Bit/Bool trước đây, tiếp tục áp dụng cho Tác Tạo:
- Bộ câu **cố định, không random**.
- Có đề riêng cho **"Mảng hay nhầm"** (rút từ lưu ý/phân biệt của giáo viên).
- **1 link/chủ đề**, mở rộng dần theo thời gian thay vì tạo link mới mỗi lần.
- **Lịch sử lần chơi** lưu trong `localStorage`, không ghi đè khi làm lại.
- **Nút sao chép kết quả** để đưa dữ liệu ra khỏi trình duyệt.
- Mỗi câu có **lý do** + **dẫn nguồn** phiếu/buổi gốc.
- **Key `localStorage` riêng** cho mỗi game (không đè tiến độ giữa các game).

## Phác thảo trường dữ liệu tối thiểu

Chỉ ở mức khung — không phải schema code, để lúc dựng game cụ thể biết cần hỏi/lưu gì.

### Hồ sơ người chơi

| Trường | Ví dụ |
|---|---|
| Tên/biệt danh hiển thị | "Bit", "Bool" |
| Tuổi/lớp | Lớp 5 / Lớp 2 |
| Cá tính & động lực học | "cool boy", trầm tính, thích suy ngẫm |
| Màu/gu thẩm mỹ | Xanh lá, vàng, đỏ, xanh dương (Bit); [hồng-tím đá quý của Bool](../bool.md#hồ-sơ-cá-nhân-hoá-dùng-cho-game-ôn-tập---bền-vững-không-đổi-theo-môn-học) — nền tím than sâu + hồng neon + tím lilac phát sáng, đã kiểm chứng ở game "Nữ Hoàng Unit 2" |
| Chủ đề/nhân vật yêu thích (kho vỏ) | Dragon Ball, Ninjago, Pokémon, vũ trụ, Robotic, Karate |
| Kiểu ghi nhận ưa thích | *(mục mới cho người chơi mới — hỏi khi thu thập hồ sơ)* |
| Trình độ từng kỹ năng | Theo hộp Leitner hiện tại của từng dạng bài |
| Lịch sử chơi | Danh sách lần chơi (ngày, đề, điểm) |
| Tác phẩm đã tạo | Liên kết tới Bộ sưu tập tác phẩm |
| Dấu chân Trao đi | Danh sách "đã trao cho ai, khi nào, phản hồi gì" |

### Phiếu kết quả (xuất sau mỗi lần chơi)

| Trường | Ví dụ |
|---|---|
| Ngày, môn/chủ đề, đề đã làm | |
| Điểm số phần Luyện (đúng/sai theo câu) | |
| Câu sai + lý do | |
| Tác phẩm đã Tạo (nếu có) trong lần chơi | |
| Trạng thái Trao (đã trao/chưa, trao cho ai) | |
| Ghi chú Soi (nếu có nội dung giá trị) | |
| Ghi log riêng cho mẹ (tình huống lựa chọn có hệ quả, cách chơi Toán thuần) | Không hiện cho con |

### Gói giá trị (khi có nguồn Vietwise)

| Trường | Ví dụ |
|---|---|
| Tên giá trị | *(chờ Vietwise)* |
| Tình huống lựa chọn gắn giá trị đó | Có đánh đổi thật, không đáp án hiển nhiên |
| Câu phản tư đi kèm (bước Soi) | |
| Hành vi quan sát được (stealth assessment) | Không lộ ra là đang "chấm đạo đức" |
| Chặng neo (Trao cấp mấy) | Theo [lộ trình](../cong-viec/game-tac-tao-lo-trinh.md) chặng 2 |

## Rủi ro đã tính

- **Chấm tác phẩm tự do khó tự động hoá** → tách 2 phần: phần cấu trúc (Luyện) game tự kiểm; phần
  tự do (Tạo) mẹ xem trực tiếp hoặc Claude nhận xét qua Phiếu kết quả, không cố ép máy chấm tự do.
- **Bool 7 tuổi gõ chậm** → bước Tạo thiên về kéo-thả/ghép câu/chọn tranh, hạn chế gõ phím dài.
- **Tiến độ phân tán trên nhiều máy** (mỗi máy một `localStorage` riêng) → Phiếu kết quả xuất sau
  mỗi lần chơi, đồng bộ tự động là việc cần giải ở chặng 3 (nhân rộng).
- **Rủi ro động lực**: thưởng ngoại sinh có điều kiện làm giảm động lực nội sinh, mạnh nhất ở trẻ
  em — xem [khung lý thuyết, mục 4](game-tac-tao-khung-ly-thuyet.md)
  (Deci, Koestner & Ryan 2001, meta 128 nghiên cứu). Đây là lý do hệ thưởng ưu tiên Bộ sưu tập tác
  phẩm hơn điểm số, và đai/cấp chỉ lên khi thành thạo thật.

## Liên kết

- [Game Tác Tạo (khái niệm lõi)](game-tac-tao.md)
- [Khung lý thuyết](game-tac-tao-khung-ly-thuyet.md)
- [Lộ trình](../cong-viec/game-tac-tao-lo-trinh.md)
- [Hub chủ đề Tác Tạo](../game-tac-tao.md)
- [[bit-ho-so-ca-nhan-hoa]] — kho nguyên liệu vỏ chủ đề của Bit, bộ thiết kế `BitKit`.
- Skill [`game-hoa-bai-hoc`](../../.claude/skills/game-hoa-bai-hoc/SKILL.md) — nguồn của phần "kế
  thừa từ game cũ".
