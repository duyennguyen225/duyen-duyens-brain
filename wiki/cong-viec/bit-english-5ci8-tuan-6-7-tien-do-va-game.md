# English 5CI8 tuần 6-7 — tiến độ và game "Sao Băng Ước Nguyện" (Bit)

Ingest 8/11/2026 theo yêu cầu Duyên: folder Drive `Bit/5CI8_Eng/Week 6 - Week 7` (7 ảnh phiếu Cambridge English Worksheet, chủ điểm **WISH**). Kiến thức + lỗi thật: [[bit-english-cau-truc-wish-5ci8-tuan-6-7]]. Raw: [snapshot](../../raw/bit/2026-11-08-eng-5ci8-tuan6-7-phieu-wish-anh-chup-snapshot.md), ảnh gốc `raw/bit/assets/2026-11-08-eng-5ci8-tuan6-7/`.

**Game: https://claude.ai/artifact/NQsjwMafhuHiaoNSN4QSDQ** (v1, riêng tư — cần Share). Code `production/bit-english-wish-w67/` (khung `index.html` từ Đạo Tràng Ninja, dữ liệu `data-wish-w67.js`, `tools/check-data.js`, `tools/real-test.js`, `build-publish.py`; publish kèm `production/bit-game-kit.js`). Theme: vũ trụ/sao băng (xanh dương–vàng–cam) theo [[bit-ho-so-ca-nhan-hoa]], nhạc `quest`.

## Yêu cầu của Duyên → cách làm
- **Trọng tâm cấu trúc ngữ pháp** → mỗi chặng một nhóm cấu trúc (ước hiện tại / hối tiếc quá khứ / would–could) + chặng tổng hợp phân loại bằng dấu hiệu thời gian.
- **Xen câu giống hệt phiếu và câu mới** → trong mỗi chặng 1 câu phiếu, 1 câu mới (hoặc 2:1), thứ tự theo phiếu.
- **Chia chặng nâng level**: Ước hiện tại (chọn → viết) → Hối tiếc (chọn → viết + sửa lỗi) → Phiếu 30/10 (chọn → viết) → Would/Could (điền → viết) → Tổng hợp.
- **Đáp án có tham chiếu**: mỗi câu hiện dòng "Giống hệt Phiếu W6/W7 · I.3" + lý do; câu giống hệt phiếu ghi "đáp án theo phiếu cô chấm", nói rõ chỗ Bit từng chọn/viết khác và cô sửa gì.

## 9 chặng — 162 câu (đề cố định, ≤20 câu/chặng)
| Chặng | Câu | Phiếu giống hệt | Mới |
|---|---|---|---|
| 1 Đài Thiên Văn — ước hiện tại (điền/chọn) | 18 | W6 15/10 I.1-8 (8) | 10 |
| 2 Trạm Viết Lại — ước hiện tại | 16 | W6 15/10 II.1-5 (5) | 11 |
| 3 Cổng Hối Tiếc — ước quá khứ | 18 | W6 «now & regrets» I.1-8 (8; cũng phủ W7 I.1,4,5,6) | 10 |
| 4 Xưởng Săn Lỗi — viết lại + sửa lỗi | 18 | W6 «regrets» II.1-7 + III.1-5 (12) | 6 |
| 5 Phiếu 30/10 — chọn đáp án | 18 | W7 I.2,3,7,8,9,10 (6) | 12 |
| 6 Phiếu 30/10 — viết lại | 16 | W7 II.1-10 (10, gồm 3 câu cuối Bit chưa làm) | 6 |
| 7 Would & Could (phiếu 19/20) | 20 | W7 would–could I.1-15 (15) | 5 |
| 8 Would/Could viết câu (Tanya) | 18 | Tanya 6 ý (6) | 12 |
| 9 Bão Sao Băng — tổng hợp | 20 | — | 20 |

Tổng: **64 câu giống hệt phiếu** (nhãn xanh) · **6 câu của phiếu mà khoá do vault suy** (nhãn cam: W6a I.6 asked, II.3, W7 II.8-10, Tanya ý 3) · **92 câu mới** (nhãn cam, vault soạn đúng 3 cấu trúc của phiếu, không ngữ pháp ngoài bài). Bẫy nhắm đúng lỗi thật: chọn thì (≥10 câu), V3 (taken/ridden/woken/forgotten/eaten/broken/brought/gone), wishes ngôi 3, would have ↔ had, closer/farther… Phiếu W6 và W7 trùng 4 câu MC (W7 I.1,4,5,6) → chỉ làm 1 lần ở Chặng 3.

## Kiểm chứng (8/11/2026)
- `node tools/check-data.js`: đối chiếu 70 câu có `pid` với khoá chép từ raw → **khớp 100%**; không chặng nào >20 câu; soát bằng máy: mốc quá khứ ↔ had+V3, không `could + V2`, không `would be taller`, ngôi 3 phải `wishes`.
- `node tools/real-test.js 400` (headless Chrome): 9 cổng + 5 Châu Ngọc, không tràn ngang; mọi câu gõ nhận đúng / HOA+dấu chấm / sai; cả 9 chặng làm trọn: Next không khoá, ngọc = số câu đúng, đáp án không đổi, chốt lượt 2 lần → lịch sử 2 lượt, reload giữ dữ liệu, nhạc chạy, **không lỗi JS**. Đã xem ảnh chụp câu mc + trang chủ.
- Đã `Artifact list`: link có trong danh sách.
- **Chưa kiểm**: nghe nhạc bằng tai · thử trên điện thoại Bit (gõ cả câu tiếng Anh) · độ khó với Bit.

## Đang chờ Duyên
Xem mục "Điểm cần Duyên xác nhận" ở [[bit-english-cau-truc-wish-5ci8-tuan-6-7]] (ý Tanya 3 "would write" cô ✓, khoá câu "had asked", 3 câu cuối W7 vault suy). Bit chơi rồi bấm "Sao chép kết quả" gửi vào chat để biết chặng nào hổng; Share link cho Bit; có thêm dòng vào Sheet "Game Ôn Tập - Bit" không.
