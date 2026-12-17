# Bool — Toán cuối kì I: đề ôn của trường + bộ đề luyện + game "Vương Miện Cuối Kì"

Ingest 10/12/2026 (Duyên báo "`Toán/4. Cuối Kỳ 1` có up file mới nhất"). Nguồn: [snapshot](../../raw/bool/2026-12-10-math-cuoi-ky-1-de1-drive-snapshot.md). Hub: [Bool](../bool.md). Đề trước cùng khuôn: [[bool-math-giua-ky-1-ket-qua-va-game]].

> **Cập nhật 17/12/2026:** Bool đã làm giấy Đề 1 (**8/10**) cùng Đề 7, 8, 10 → lỗi thật và game mới ở [[bool-math-cuoi-ky-1-bai-lam-tien-do-va-game]]. Bảng «bẫy dự đoán» dưới đây giữ nguyên làm lịch sử; các bẫy đã đúng: ghép bìa (câu 3), nhím (11) và biểu đồ túi (12); lịch qua năm, 6 giờ tối → 18 giờ, đơn vị cm, số lẻ nhỏ nhất **Bool làm đúng**.

## Nguồn
- 1 file `Toán_Đề 1.pdf`: **Đề ôn tập Toán cuối HK1 26-27, đề số 1** của trường (12 câu, 10 điểm, 4 trang). Chưa làm, chưa chấm → **chưa có lỗi thật** của Bool.
- Khuôn đề: 5 câu trắc nghiệm → hình (đếm tam giác, thẳng hàng, côn trùng) → đặt tính → giờ/cm → bài giải → Đ/S đường đi → biểu đồ tranh. Giống khuôn đề giữa kì (nhiều bẫy nhỏ, mỗi câu 0,5–1,5 điểm).

## Các «bẫy» của đề 1 (dự đoán, chưa có dữ kiện lỗi thật)
| Câu | Bẫy |
|---|---|
| 1 | «Số lẻ nhỏ nhất có hai chữ số» = **11**, không phải 10 (10 chẵn) |
| 3 | Ghép bìa: số 0 đứng đầu không tính (09 không phải số có hai chữ số) → 9 số, không phải 10 |
| 4 | Tờ tiền có thật (200, 500…); phải trừ 1000 − 600 = 400 rồi tách thành 2 tờ 200 |
| 5 | Lịch **qua năm**: 31/12/2024 Thứ Ba → 1/1/2025 Thứ Tư |
| 6 | Ba điểm thẳng hàng: viết cách nhau bằng dấu phẩy (đã mất 0,5đ giữa kì vì «DEC»); tam giác ghép nhiều ô (ABD, ACD…) |
| 9a | «6 giờ tối → 20 giờ»: đổi hết về 24 giờ trước khi trừ → 2 giờ |
| 9b, 10 | Đơn vị cm/điểm (thiếu bị trừ 0,5đ); «cao hơn» → trừ |
| 11, 12 | Cộng nhiều đoạn rồi so sánh; biểu đồ tranh: số túi × 10, «bớt 1 quả mỗi túi» = nhân 9 chứ không trừ 1 |

## Sản phẩm (10/12/2026)
- **Game** [Vương Miện Cuối Kì Toán](https://claude.ai/artifact/L3ZZN9zFo9FtKgyNpRdCKf) (riêng tư, **cần Share**): 8 chặng ≤19 câu, 106 câu, có hình SVG vẽ lại: c1–c2 gõ lại **Đề 1 thật** · c3–c4 **luyện bẫy** (đề mới: số lẻ/chẵn, tên gọi phép tính, ghép bìa, tiền, nhiều/ít hơn, lịch qua năm, giờ chiều/tối, cm, đếm hình, biểu đồ) · c5–c6 **Đề 2** · c7–c8 **Đề 3** (2 đề tự soạn cùng khuôn, số liệu khác). Mã: `production/bool-math-cuoi-ky-1/`.
- **Bộ đề in**: Đề 1 (làm lại), Đề 2, Đề 3 + Đáp án/lời giải (cho mẹ) — 4 file A4. Trong game: 4 nút «Tải đề» (quyền `downloads` của Artifact, file `.html` mở ra bấm Ctrl+P). **PDF** để sẵn trong Drive `Bool/2CI3/Toán/4. Cuối Kỳ 1/Bộ đề luyện/` (và `production/bool-math-cuoi-ky-1/print/`).
- **Một nguồn duy nhất**: `EXAMS` trong `data-math-ck1.js` sinh cả chặng game lẫn bản in (`print-kit.js`) → đáp án game và đáp án in không thể lệch nhau.

## Kiểm máy (đã chạy)
`tools/check-data.js` "khớp 100%": phép tính, ghép bìa (đếm cặp chữ số), thứ trong tuần bằng `Date` (lịch qua năm), cộng ngày qua tháng/năm, đếm tam giác/đoạn thẳng từ toạ độ, bộ ba thẳng hàng duy nhất, loại côn trùng ít nhất, tờ tiền có thật, mỗi đề 12 câu tổng 10 điểm, vị trí đáp án mc không dồn. `tools/real-test.js 400` (Chrome headless): 25/25 mục OK — mọi accept đúng, HOA/chấm, sai, **thiếu đơn vị = sai**, Next không khoá, ngọc = số câu đúng, lịch sử không ghi đè, reload, không tràn ngang, không lỗi JS.

## Còn mở / chưa chắc
- Câu 7 «loại ít nhất» và số đo hình nhím câu 11 đọc từ ảnh mờ → câu 7 chỉ hỏi số loại; câu 11 ghi "vault đọc từ hình".
- Nút «Tải đề» trong Artifact chưa thử trên máy Bool (headless không có runtime `downloads`); nếu không tải được thì dùng PDF trong Drive.
- Chờ: Bool làm Đề 1 trên giấy (+ cô chấm nếu có) → ingest lỗi thật, thay bảng «bẫy dự đoán» ở trang chủ game. Nếu trường up thêm đề 2, đề 3 thật → đối chiếu với 2 đề tự soạn.
