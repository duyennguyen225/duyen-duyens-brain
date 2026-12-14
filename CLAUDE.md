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
- [JF](wiki/jf.md) — tập huấn giáo viên tiếng Nhật tại Nhật của Japan Foundation (bộ hồ sơ NC2027, 5 chương trình). Nguồn thô: `raw/jf/` (mỗi đợt 1 thư mục con).
- [Tài chính](wiki/tai-chinh.md) — kiến thức tài chính đã học (`tai-chinh-kt-<nguồn>-`, mỗi trang ghi rõ học từ ai) tách khỏi số liệu cá nhân của Duyên (`tai-chinh-cn-`, để ở `tai-chinh-rieng/`, git bỏ qua). Nguồn thô: `raw/tai-chinh/`.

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
- **Lint**: định kỳ rà soát — mâu thuẫn giữa các trang, claim cũ chưa cập nhật, trang mồ côi, khái niệm thiếu trang riêng, thiếu liên kết chéo, khoảng trống dữ liệu. **Bổ sung 1 câu hỏi chuẩn mỗi đợt rà soát** (chốt 30/9, xem "Đóng gói tri thức mới" ngay dưới): quy tắc/kỹ thuật đã ghi trong wiki có đang thực sự nằm trong code/skill không, hay chỉ là mô tả nằm im? — kiểm bằng cách đọc lại **sản phẩm thật** (Artifact, file production), không chỉ đọc lại trang wiki mô tả nó.

## Đóng gói tri thức mới — tránh "rơi rớt"

Chốt 30/9/2026, sau khi phát hiện 1 quy tắc kỹ thuật (bảng màu Bit) đã ghi đúng trong wiki từ 3 ngày
trước nhưng chưa từng được áp dụng, vì nó chỉ nằm ở dạng mô tả — không có gì buộc lần dựng sản phẩm
sau phải đọc lại và làm theo.

Một tri thức mới, sau khi được xác nhận (Duyên duyệt, hoặc phát hiện qua đối chiếu thực tế), có thể
thuộc 1 trong 3 tầng — mỗi tầng có "nhà" riêng, thiếu tầng nào thì tri thức dễ rơi rớt ở tầng đó dù
2 tầng kia đã lưu đúng:

1. **Giá trị/dữ liệu** (một sự thật cụ thể — màu yêu thích, đáp án đúng, mốc thi) → trang wiki
   hồ sơ/tham chiếu như bình thường (mục 2 ở trên).
2. **Kỹ thuật tái dùng được** (một cách làm áp dụng lặp lại cho nhiều sản phẩm — công thức CSS,
   module âm thanh, thuật toán Leitner) → phải đúc thành **code dùng chung** (hàm/kit trong
   `production/`) nếu có thể, không chỉ mô tả bằng lời — code không bị "quên đọc" như văn bản.
3. **Quy tắc bắt buộc** (một ràng buộc mọi lần thực hiện phải tuân theo) → phải vào **checklist của
   skill tương ứng** (`.claude/skills/*/SKILL.md`), kèm lý do phát sinh (để agent sau hiểu vì sao,
   không chỉ tuân lệnh mù quáng) và một **bước verify cụ thể** (đọc lại sản phẩm thật để xác nhận,
   không chỉ tin đã làm đúng).

Phân loại này chạy **ngay khi phát sinh** — không đợi tới đợt Lint định kỳ — mỗi lần một kỹ thuật/
quy tắc mới được xác nhận qua sản phẩm thực tế hoặc qua phát hiện lỗ hổng. Ví dụ áp dụng: bảng màu
Bit (tầng 1: `wiki/khai-niem/bit-ho-so-ca-nhan-hoa.md`; tầng 2: `BitKit.glowShadow()`/
`spaceGlowBg()` ở `production/bit-game-kit.js`; tầng 3: checklist bước 6 skill
`game-hoa-bai-hoc`) và tương tự cho Bool (`production/bool-game-kit.css`). Khi 1 tầng 2/3 lặp lại
đủ nhiều lần (ở đây là 2 lần: Bit rồi Bool, cùng ngày 30/9) đáng để tự nó thành **1 skill riêng**
đóng gói cả quy trình — xem [`dung-bo-thiet-ke-game`](.claude/skills/dung-bo-thiet-ke-game/SKILL.md)
làm ví dụ: không phải mọi tri thức tầng 2/3 cần thành skill riêng, chỉ khi quy trình tạo ra nó đủ
lặp lại được cho nhiều đối tượng khác nhau (ở đây là "nhiều người chơi khác nhau", sau này còn thêm
người mới/Minewise).

**Git hook kiểm tra nhất quán (chốt 26/11/2026, thay quyết định 30/9 bên dưới)**: tái diễn lần 2 —
Bản Đồ Game sót 5 game, chưa publish lại từ 25/11 dù quy tắc đã ghi trong wiki. Lần này lỗi là **2
file lệch nhau** nên máy kiểm chính xác được, không cần đoán theo đường dẫn → đã bật hook
`.githooks/pre-commit` chạy [`production/check-vault.py`](production/check-vault.py): **chặn** khi
(B1) game trong `artifacts.json` thiếu trên Bản Đồ Game, (B2) file Bản Đồ Game chưa sinh lại, (B3)
`ban-giao.md` còn dòng "chưa commit"/giữ chỗ từ commit trước; **cảnh báo** khi (C1) trang wiki mồ côi,
(C2) game Bit/Bool không nhúng kit màu. Luật mới thêm vào script chỉ khi kiểm được chính xác.
Giới hạn: hook không thấy claude.ai → "quên bấm publish" vẫn dựa vào skill. Không dùng
`--no-verify` khi chưa hỏi Duyên. Clone vault sang máy khác: chạy 1 lần
`git config core.hooksPath .githooks`. Nhật ký mỗi lần chạy: `.git/check-vault.log`.
**Đánh giá: CN 29/11 (nhanh) và T5 3/12 (chốt, trước kỳ thi 7/12)** — đếm bắt đúng / báo sai /
`--no-verify` / lọt lưới; báo sai ≥2 lần ở một luật → hạ luật đó thành cảnh báo; lọt lưới kiểm được
→ thêm luật.

**Trạng thái thử nghiệm (chốt 30/9, ĐÃ THAY bởi đoạn trên)**: cơ chế này dựa hoàn toàn vào việc agent tự giác đọc mục này +
câu tự hỏi ở `wiki/ban-giao.md` — Duyên cân nhắc thêm 1 git pre-commit hook để chặn cơ học nhưng
quyết định **chưa làm**, vì hook chỉ đoán được bằng heuristic đường dẫn file (không phán đoán ngữ
nghĩa được) và dễ báo động giả với phần lớn commit thuần wiki. **Cần đánh giá lại sau vài phiên có
ingest/production đáng kể**: có lặp lại tình huống "kỹ thuật/quy tắc mới chỉ nằm trong mô tả wiki,
chưa vào code/skill" (như vụ màu Bit) hay không — nếu gặp lại ≥1 lần, chủ động báo Duyên kèm đề xuất
xem lại quyết định bỏ hook, đừng đợi Duyên tự hỏi.

## Cập nhật file này

File sống — khi làm việc phát hiện quy tắc mới, ngoại lệ, hoặc cách tổ chức tốt hơn thì cập nhật trực tiếp vào đây, không chỉ nói miệng rồi quên.
