---
name: dung-bo-thiet-ke-game
description: Dựng/vá "bộ thiết kế game" (bảng màu + kỹ thuật phát sáng gradient/glow, font, icon) dùng chung cho mọi game của 1 người chơi — đúc từ sản phẩm đã được xác nhận đẹp, để game sau tái dùng thay vì chép tay/tự chế lại CSS mỗi lần. Dùng khi — (1) một người chơi mới sắp có game đầu tiên và đã có đủ hồ sơ gu thẩm mỹ; (2) một người chơi đã có ít nhất 1 game được Duyên khen đẹp nhưng CHƯA có file kit riêng trong production/ (dấu hiệu "rơi rớt" — kỹ thuật chỉ đang nằm trong 1 Artifact cũ, chưa đúc thành code dùng chung); (3) Duyên yêu cầu trực tiếp "làm/kiểm tra bộ màu cho ai đó". Xuất phát từ 2 vụ thật 30/9/2026: BitKit (production/bit-game-kit.js) và bool-game-kit.css (production/bool-game-kit.css).
---

# Skill: Dựng bộ thiết kế game (màu + phát sáng) dùng chung cho 1 người chơi

Ra đời sau 2 lần phát hiện liên tiếp "tri thức rơi rớt" trong cùng 1 phiên (30/9/2026, xem
`wiki/log.md` mục cùng ngày): game của Bit có bảng màu đúng nhưng thiếu kỹ thuật phát sáng
(gradient/glow) đúc thành code dùng chung; ngay sau đó phát hiện tiếp game của Bool đẹp **2 lần liên
tiếp** nhưng không phải nhờ kit — mà nhờ agent đọc lại Artifact cũ rồi chép tay CSS mỗi lần. Cả 2 vụ
cho thấy: "đẹp 1 lần" không tự động thành "đẹp mọi lần" trừ khi được đúc thành file dùng chung ngay.
Skill này đóng gói lại quy trình đó để không phải chờ phát hiện sự cố mới làm.

## Khi nào chạy

- Một người chơi mới đã có đủ hồ sơ gu thẩm mỹ (màu yêu thích, phong cách sáng/tối — xem bước 2 skill
  `game-hoa-bai-hoc`) và sắp dựng game đầu tiên.
- Một người chơi đã có **≥1 sản phẩm được Duyên khen đẹp** (màu sắc/hình ảnh/hiệu ứng) nhưng chưa có
  file kit riêng trong `production/` — chạy skill này **ngay sau lần khen đầu tiên**, không đợi tới
  game thứ 2 (bài học từ Bool: mất từ 28/9 tới 30/9, 2 game, mới được đúc).
- Duyên yêu cầu trực tiếp.

## Các bước

### 1. Thu thập/xác nhận hồ sơ gu thẩm mỹ

Tái dùng đúng trang hồ sơ cá nhân hoá đã có của người đó (không hỏi lại nếu đã có) — màu yêu thích,
phong cách sáng/rực rỡ hay tối/huyền bí, có mascot/chủ đề riêng không. Nếu người mới hoàn toàn và
chưa có trang hồ sơ, chạy bước 2 của skill `game-hoa-bai-hoc` trước.

### 2. Quyết định kiểu đóng gói: JS tham số hoá hay CSS cố định

| Chọn **JS** (hàm tham số hoá màu) khi | Chọn **CSS** cố định khi |
|---|---|
| Bộ màu **đổi tổ hợp** giữa các game (vd Bit: 4 màu, mỗi game chọn 2-3 màu khác nhau) | Bộ màu **giữ nguyên xuyên suốt** mọi game (vd Bool: luôn hồng-tím) |
| Mẫu đã có: `production/bit-game-kit.js` (`BitKit.glowShadow(hex)`, `BitKit.spaceGlowBg([...hex])`) | Mẫu đã có: `production/bool-game-kit.css` (biến `:root` + class cố định) |

Không chắc → hỏi Duyên, hoặc mặc định CSS cố định (đơn giản hơn, đủ dùng nếu chưa rõ có cần đổi màu
giữa các game không).

### 3. Viết đúng kỹ thuật "phát sáng" — không tô phẳng màu

4 kỹ thuật cốt lõi (rút từ cả BitKit và bool-game-kit.css, đã kiểm chứng đẹp qua nhiều game):
1. **Nền nhiều lớp**: 2-3 `radial-gradient` mờ (màu accent, alpha thấp ~.15-.3) phủ lên 1 màu nền
   tối đặc — không dùng nền phẳng 1 màu.
2. **Thẻ/hộp gradient chéo 2 tông**: `linear-gradient(160deg, tôngSáng, tôngTối)` thay vì 1 màu
   phẳng.
3. **Box-shadow glow**: mọi nút chính/thẻ nổi bật có `box-shadow` cùng tông màu accent — không chỉ
   viền phẳng.
4. **Tiêu đề gradient chữ**: `background:linear-gradient(...); -webkit-background-clip:text;
   background-clip:text; color:transparent` cho H1/tiêu đề lớn.

### 4. Lưu thành file dùng chung trong `production/`

Đặt tên `production/<tên người>-game-kit.js` hoặc `.css`. Nếu JS: theo khuôn `window.<Tên>Kit =
{...}` (xem `bit-game-kit.js` làm mẫu — 3 hàm `hexA`/`glowShadow`/`spaceGlowBg` tái dùng được
**nguyên vẹn** cho người mới, chỉ đổi `PALETTE`, không cần viết lại). Nếu CSS: copy nguyên khối biến
`:root` + class đã kiểm chứng đẹp từ Artifact cũ (nếu đã có sản phẩm) vào file mới.

### 5. Ghi vào đúng trang hồ sơ người đó

Thêm/cập nhật mục **"Bộ thiết kế game dùng chung"** trong trang hồ sơ cá nhân hoá của người đó (đúng
tên mục đã dùng cho Bit và Bool, để nhất quán khi đọc lướt vault) — gồm: bảng màu hex đầy đủ (vai
trò | mã màu | dùng cho), font, đường dẫn file kit, quy tắc phối nếu có nhiều màu.

### 6. Trỏ vào checklist bắt buộc của `game-hoa-bai-hoc`

Cập nhật bước 6 SKILL.md của `game-hoa-bai-hoc` (mục "phát sáng") để liệt kê rõ file kit mới — người
dựng game sau chỉ cần đọc đúng 1 chỗ, không phải đoán/tự chế lại.

### 7. Verify bằng sản phẩm thật, không chỉ tin đã áp dụng

Dựng 1 màn hình mẫu (hoặc dùng chính game sắp publish) nhúng file kit, `Artifact read` lại để soi CSS
thực tế có gradient/glow không — cùng nguyên tắc verify đã áp dụng cho phần âm thanh/link tồn tại ở
skill `game-hoa-bai-hoc`.

### 8. Ghi log

1 mục `wiki/log.md` loại `production`, nêu rõ người chơi nào, file kit nào, lý do (đúc mới hay vá lỗ
hổng phát hiện được).

## Nguyên tắc quan trọng

- **Đúc ngay lần đầu được khen đẹp** — đừng đợi lần 2 (bài học Bool, 2 game mới được đúc).
- **Không đọc lại Artifact cũ để chép tay CSS/JS** khi đã có file kit — chỉ đọc lại Artifact cũ khi
  cần chép phần **nội dung** (câu hỏi, icon, mảng LEVELS); chép nội dung khác với chép kỹ thuật
  trình bày.
- 1 người chơi = tối đa **1 file kit sống**, mở rộng dần (thêm màu/hàm khi cần), không tạo nhiều bản
  kit trùng lặp.

## Liên kết

- [production/bit-game-kit.js](../../production/bit-game-kit.js) · trang hồ sơ liên quan: xem hub
  Bit trong vault (mục "Bộ thiết kế game dùng chung" ở trang hồ sơ cá nhân hoá của Bit).
- **Cập nhật 1/11/2026 (Bool, game "Kho Báu Hoàng Gia")**: `bool-game-kit.css` dùng được làm nền tảng cho game có engine riêng — nhúng file, dùng `--pink/--lilac/--gold/--bg-*`, `.btn .btn-primary .btn-ghost .btn-copy`, `#app`; **lớp riêng của game đặt tiền tố `m`** để không đè `.btn/.opt/.gem` của kit (kit có sẵn class cùng tên). Mỗi chặng đổi `--ac` (hồng/lilac) để có ≥2 accent. Kit **chưa** có phần âm thanh/pháo hoa → game Bool đang mượn `BitKit.Sound/makeBurst`; nếu có game Bool thứ 3, tách module trung tính đó thành `production/game-audio-kit.js` dùng chung (tầng 2, chưa làm). Icon: bộ `<svg><symbol>` kit vẫn chưa đóng gói riêng; game này dùng 3 icon inline (gem, crown, star).
- [production/bool-game-kit.css](../../production/bool-game-kit.css) · trang hồ sơ liên quan: mục
  "Bộ thiết kế game dùng chung" ở hub Bool trong vault.
- Skill [`game-hoa-bai-hoc`](../game-hoa-bai-hoc/SKILL.md) — nơi gọi tới skill này ở bước 2/6, và
  nơi dùng kit đã đúc khi dựng game thật.
- `CLAUDE.md` gốc mục "Đóng gói tri thức mới" — nguyên lý chung đằng sau skill này (giá trị/kỹ
  thuật/quy tắc bắt buộc).
