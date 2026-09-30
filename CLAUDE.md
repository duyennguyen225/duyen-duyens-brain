# DUYÊN'S BRAIN — Vault gốc & luật chung

Đây là vault kiến thức dạng wiki bền vững, không phải kho RAG đơn thuần. Mỗi khi nạp một nguồn mới, AI không chỉ index để tra cứu — mà **đọc, trích xuất, và tích hợp** vào một wiki sống, luôn cập nhật, luôn liên kết chéo. Kiến thức được biên soạn một lần rồi duy trì, không phải suy luận lại từ đầu mỗi câu hỏi.

File này là schema gốc — quy tắc dùng chung cho toàn vault, kể cả các sub-brain nằm bên trong. AI và người dùng cùng tiến hoá file này theo thời gian.

## Kiến trúc lồng nhau: vault gốc + sub-brain

- **DUYÊN'S BRAIN** (thư mục này) là vault gốc: chứa `raw/`, `wiki/`, `production/` **dùng chung** cho mọi chủ đề không thuộc riêng một sub-brain nào.
- **Sub-brain** là một thư mục con tự chứa (self-contained) với `raw/`, `wiki/`, `production/`, `CLAUDE.md` riêng — dành cho một chủ đề/dự án/persona đủ lớn, đủ khác biệt để có nguồn, thuật ngữ, công việc riêng.
- **Claude Code tự động đọc CLAUDE.md của mọi thư mục cha khi làm việc trong một thư mục con.** Vì vậy CLAUDE.md của một sub-brain **không lặp lại** luật chung ở đây — chỉ ghi phần khác biệt/đặc thù cho sub-brain đó (phạm vi, nguồn riêng, quy tắc riêng nếu có).

### Khi nào tạo sub-brain mới, khi nào chỉ thêm trang vào wiki gốc, khi nào dùng "chủ đề gom nhóm"

- Chỉ thêm trang vào wiki gốc nếu: chủ đề nhỏ, dùng chung nguồn với chủ đề khác, không có công việc/tiến độ riêng đáng theo dõi.
- Dùng **chủ đề gom nhóm** (xem mục ngay dưới) nếu: chủ đề có nguồn/công việc riêng đáng theo dõi, nhưng chưa đủ lớn/đủ khác biệt để cần bộ máy vận hành riêng (CLAUDE.md, index.md, log.md riêng) — vẫn là một phần "vận hành, tư duy" của vault gốc.
- Tạo sub-brain mới nếu: chủ đề có nguồn (raw) riêng biệt, thuật ngữ/bối cảnh riêng, công việc đang chạy riêng, và/hoặc cần `production/` riêng (bài viết, sales page, kịch bản...) không liên quan tới các chủ đề khác trong vault — đủ lớn để đáng có quy trình ingest/index/log vận hành độc lập.

### Chủ đề gom nhóm (không phải sub-brain): tiền tố tên file + hub page

Phương án trung gian — nhỏ hơn sub-brain, lớn hơn 1 trang lẻ rải rác. Nguồn thô và các trang wiki vẫn nằm đúng vị trí gốc (`raw/`, `wiki/khai-niem|quy-trinh|cong-viec|san-pham/`), không tạo cây raw/wiki/production song song:

- `raw/<chủ-đề>/` — một thư mục con trong `raw/` gốc, gom nguồn thô của riêng chủ đề đó.
- Trang wiki liên quan đặt tên với tiền tố `<chủ-đề>-` (ví dụ `cong-viec/bit-ke-hoach-thi-lop-6-clc.md`), vẫn nằm trong đúng danh mục theo loại kiến thức như bình thường.
- `wiki/<chủ-đề>.md` — 1 trang hub duy nhất, liệt kê lại mọi trang `<chủ-đề>-*.md` đang rải rác ở 4 danh mục, để gom lại dễ thao tác. Cập nhật hub này mỗi khi thêm/sửa một trang thuộc chủ đề đó. Link hub này ở `wiki/index.md`, mục "Hub theo chủ đề".

Ví dụ đang dùng:
- [Bit](wiki/bit.md) — kế hoạch học tập & ôn thi lớp 6 CLC cho Bit (con trai lớn của Duyên, lớp 5). Nguồn thô: `raw/bit/`.
- [Gen](wiki/gen.md) — hồ sơ giải mã gen (GMG) của 11 thành viên gia đình, nguồn từ 1 folder Google Drive riêng (tài khoản khác tài khoản công ty, kết nối qua Composio entity riêng). Nguồn thô: `raw/giai-ma-gen/`.

### Danh sách sub-brain hiện có

*(hiện chưa có — Bit trước đây từng là sub-brain, nay đã gộp thành "chủ đề gom nhóm" ở trên vì quy mô còn nhỏ)*

### Quy ước đặt tên & namespace

- 4 danh mục wiki (Khái niệm / Quy trình / Công việc / Sản phẩm) dùng thống nhất tên và cấu trúc ở mọi cấp — gốc và mọi sub-brain — để không gây nhầm lẫn khi đọc index.
- Nếu một trang ở sub-brain trùng chủ đề với một trang ở gốc, sub-brain nên **link tới trang gốc** thay vì tạo bản sao, trừ khi nội dung thực sự khác biệt theo bối cảnh riêng của sub-brain đó.

### Liên kết chéo giữa gốc và sub-brain

- Từ trong một sub-brain trỏ ra gốc: dùng relative path, ví dụ từ `BIT'S BRAIN/wiki/...` trỏ ra `../../wiki/khai-niem/ten-trang.md`.
- Từ gốc trỏ vào một sub-brain: ví dụ `BIT'S BRAIN/wiki/khai-niem/ten-trang.md`.

## Kiến trúc 4 lớp (áp dụng ở gốc và lặp lại y hệt trong mỗi sub-brain)

```
raw/         → Nguồn thô, bất biến (chỉ đọc)
wiki/        → Kiến thức do AI tổng hợp, phân loại theo 4 nhóm
production/  → Sản phẩm hoàn thiện, chia sẻ ra bên ngoài
CLAUDE.md    → Luật chơi của cấp này
```

### 1. `raw/` — Nguồn thô

- **Chỉ đọc. Không xoá. Không sửa.** Nguồn sự thật (source of truth).
- AI đọc từ đây để tổng hợp vào wiki, không bao giờ chỉnh sửa/xoá file trong `raw/`. Nguồn sai → ghi chú trong wiki, không sửa nguồn.
- `raw/assets/` chứa ảnh/tệp đính kèm tải về khi clip nguồn.

### 2. `wiki/` — Kiến thức do AI tạo, sở hữu và bảo trì

AI toàn quyền tạo, sửa, hợp nhất, tái cấu trúc các trang trong `wiki/`. Người dùng đọc; AI viết.

- **`wiki/khai-niem/`** — định nghĩa, ý tưởng, nguyên lý, thuật ngữ, mô hình tư duy.
- **`wiki/quy-trinh/`** — các bước, SOP, cách làm (how-to), checklist lặp lại được.
- **`wiki/cong-viec/`** — dự án, task, tiến độ, quyết định, deadline — trạng thái đang chạy.
- **`wiki/san-pham/`** — thông tin sản phẩm/dịch vụ, tính năng, thông số, so sánh, định vị.

Mỗi thư mục có `index.md` (mục lục: link + tóm tắt 1 dòng, cập nhật mỗi lần ingest/tạo trang). Cấp gốc và mỗi sub-brain có `wiki/log.md` **riêng** — nhật ký append-only, mỗi mục dạng `## [YYYY-MM-DD] loại | mô tả ngắn` (loại: `ingest`, `query`, `production`, `lint`).

**`wiki/ban-giao.md`** (chỉ ở cấp gốc, không lặp lại ở sub-brain) — bảng điều khiển bàn giao giữa các phiên: việc vừa làm gần đây (tóm tắt, không phải log đầy đủ), mọi link game/Sheet/production đang dùng gom theo chủ đề, và danh sách quyết định đang chờ Duyên. AI đọc trang này đầu phiên thay vì lục cả `log.md`; cập nhật 3 mục đó cuối mỗi phiên có thay đổi đáng kể (không cần cho việc vặt).

Quy tắc bảo trì: nguồn mới mâu thuẫn với trang cũ → không xoá âm thầm, ghi rõ cái gì bị thay thế và vì sao; một nguồn có thể chạm 10-15 trang wiki khác nhau, cập nhật hết; liên kết chéo bằng relative link, tránh trang mồ côi.

### 3. `production/` — Sản phẩm hoàn thiện, chia sẻ ra ngoài

Bài viết, blog, sách, tài liệu chia sẻ ra ngoài, trang bán hàng, quảng cáo, kịch bản video. Sinh ra từ `wiki/`, không viết thẳng từ `raw/`. Insight mới phát sinh khi soạn production nên được phản hồi ngược lại thành trang wiki.

## Quy trình làm việc (áp dụng ở mọi cấp — gốc hoặc từng sub-brain)

- **Ingest**: nạp nguồn vào `raw/` → đọc, thảo luận → cập nhật trang wiki liên quan → cập nhật `index.md` → ghi `log.md`.
- **Query**: đọc `index.md` để định vị → đọc sâu trang liên quan → trả lời có trích dẫn → câu trả lời có giá trị lâu dài thì lưu thành trang wiki mới.
- **Production**: xác định trang wiki là nguyên liệu → soạn thành phẩm trong `production/` → ghi log → cân nhắc phản hồi insight mới về wiki.
- **Lint**: định kỳ rà soát — mâu thuẫn giữa các trang, claim cũ chưa cập nhật, trang mồ côi, khái niệm thiếu trang riêng, thiếu liên kết chéo, khoảng trống dữ liệu.

## Cập nhật file này

File sống — khi làm việc phát hiện quy tắc mới, ngoại lệ, hoặc cách tổ chức tốt hơn thì cập nhật trực tiếp vào đây, không chỉ nói miệng rồi quên.
