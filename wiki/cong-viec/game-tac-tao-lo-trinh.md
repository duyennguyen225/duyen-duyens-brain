# Lộ trình — Game Tác Tạo

**Chốt 28/9/2026** (Duyên duyệt). Lộ trình 4 chặng cho dự án [Game Tác Tạo](../khai-niem/game-tac-tao.md),
từ chốt kiến trúc tới nhân rộng ra Minewise. Xem thêm [khung lý thuyết](../khai-niem/game-tac-tao-khung-ly-thuyet.md),
[kiến trúc nhân bản](../khai-niem/game-tac-tao-kien-truc.md), [hub chủ đề](../game-tac-tao.md).

## Cách vận hành dự án

Claude làm **điều phối viên**, giao việc theo tầng model:
- **Haiku** — quét/tìm kiếm.
- **Sonnet** — nghiên cứu/viết/code.
- **Opus** — kiến trúc & quyết định.

Quyết định cuối cùng do **Duyên chốt**. Chỉ điều phối viên (không phải các agent con) được sửa
`index.md`, `log.md`, các trang hub (`bit.md`, `bool.md`), và skill.

## 4 chặng

### Chặng 0 — Nền (đến 5/10/2026)

Chốt kiến trúc, dựng wiki (4 trang khái niệm/công việc + hub), soạn tài liệu chiến lược v1 để chia
sẻ ra ngoài (`production/game-tac-tao-chien-luoc-v1.md`).

### Chặng 1 — Game mẫu (tháng 10/2026)

- **Bit — Toán MathSpace**: luyện từ ngân hàng câu có sẵn → **Tạo** đề toán của riêng con → **Trao**
  cho mẹ/bạn giải; vỏ chủ đề **Vũ trụ**.
- **Bool — Tiếng Anh unit đang học**: luyện từ/câu → **Tạo** trang sách tranh bằng kéo-thả → **Trao**
  tặng anh Bit; vỏ chủ đề **đá quý/vương miện**.
- Chơi thử 2-3 tuần, quan sát phản ứng thật trước khi mở rộng.

### Chặng 2 — Giá trị & tự nâng trình (tháng 11/2026)

- Cắm **Gói giá trị Vietwise** vào (khi có nguồn — xem mục "việc đang chờ Duyên" bên dưới).
- Chạy vòng tự nâng trình **giữa các game** (Phiếu kết quả → cập nhật hồ sơ → sinh game kế khó hơn
  đúng chỗ).
- Nâng skill `game-hoa-bai-hoc` thành skill **`game-tac-tao`**.

### Chặng 3 — Nhân rộng (tháng 12/2026 – tháng 1/2027)

- Dựng mẫu hồ sơ cho người chơi mới, hướng dẫn phụ huynh.
- Thử với 3-5 gia đình bạn bè → Minewise.
- Bật **Elo** (cần đủ người chơi mới có ý nghĩa).
- Giải bài toán đồng bộ tiến độ giữa nhiều máy/nhiều gia đình.

## Quyết định đã chốt (28/9/2026)

- Định nghĩa "Game Tác Tạo" và vòng lặp lõi 5 bước (Nhận-Luyện-Tạo-Trao-Soi).
- Quy tắc chấm theo loại nội dung (Luyện có đúng/sai; Tạo không chấm điểm, chỉ ghi nhận 3 ý).
- Hệ thưởng 2 tầng: tầng lõi ẩn (Leitner + quy tắc 85%, Elo để dành chặng 3), tầng vỏ hiện ra (ẩn
  dụ theo môn + theo người, luân phiên).
- TRAO 4 cấp (Cầm được → Tặng người thân → Giúp được ai đó → Cộng đồng) + nguyên tắc "Trao không
  đổi lấy điểm" + cộng đồng chỉ dùng biệt danh, phụ huynh duyệt trước.
- Kiến trúc nhân bản 4 thành phần: Hồ sơ người chơi × Gói lĩnh vực × Gói giá trị × Vỏ chủ đề.
- Kế thừa nguyên vẹn các quy ước kỹ thuật từ skill `game-hoa-bai-hoc` (đề cố định, lịch sử
  `localStorage`, nút sao chép kết quả...).
- Phạm vi thử nghiệm: Bit + Bool → nhân rộng bạn bè + Minewise.
- Cách vận hành: Claude điều phối theo tầng model, Duyên chốt quyết định.

## Việc đang chờ Duyên

- **Tài liệu Tác Tạo & Vietwise** — bộ giá trị và công cụ chính thức của Vietwise để lồng vào Gói
  giá trị (hiện là khe cắm chờ nguồn, xem [Game Tác Tạo](../khai-niem/game-tac-tao.md)).
- **Minewise là gì** — chưa có thông tin để mô tả cộng đồng này trong wiki; cần Duyên cung cấp
  trước khi lên kế hoạch chi tiết cho chặng 3.
- **Sở thích thêm của Bool** — ngoài Tiếng Anh (vỏ đá quý/vương miện), chưa rõ sở thích/nhân vật để
  dựng vỏ chủ đề cho các môn khác của Bool (xem bảng vỏ chủ đề ở
  [Game Tác Tạo](../khai-niem/game-tac-tao.md)).

## Lịch sử

- **[2026-09-28]** Duyên duyệt toàn bộ nội dung khái niệm Game Tác Tạo (định nghĩa, vòng 5 bước,
  quy tắc chấm, hệ thưởng 2 tầng, TRAO, kiến trúc nhân bản, khung lý thuyết, lộ trình 4 chặng).
  Dựng wiki chặng 0.
