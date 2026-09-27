# Đáp án chính thức MathX (đề cương + 5 đề giữa kì I) — snapshot từ Drive

Duyên upload thêm 2 file đáp án chính thức vào folder `Bit/Toán_MathSpace` lúc 26/9/2026 00h:
- `MATHX_LỚP 5_ĐỀ CƯƠNG ÔN THI GIỮA HỌC KÌ I_ĐÁP ÁN.pdf` (14 trang)
- `MATHX_LOP5_ĐỀ_THI_GIỮA_KÌ_I_TOÁN_5_KNTT_ĐÁP_ÁN.pdf` (20 trang, gồm cả 5 đề)

Đọc bằng cách mount Google Drive Desktop cục bộ tại `G:\My Drive` (không qua connector MCP —
connector bị "session expired" suốt phiên 25-26/9, có thể do đổi tài khoản; đọc trực tiếp qua
filesystem ổn định hơn nhiều, xem cách dùng ở [[bit]] — cần cập nhật hub ghi lại cách này).

## Kết quả đối chiếu với 13 đề đã tự giải trong game "Trạm Vũ Trụ Toán"

**Đề cương (B1-B4, 50 câu): khớp 100%** — không cần sửa gì. Đã kiểm từng câu 1-30 (trắc nghiệm) và
Bài 1-20 (tự luận) so với đáp án chính thức, tất cả đúng.

**5 đề (C1-C5, 52 câu): khớp phần lớn, phát hiện 4 câu sai** do đọc nhầm thứ tự tử số/mẫu số khi
OCR (ví dụ đọc "6/5" thay vì "5/6" đúng trong ảnh gốc) — đã sửa cả câu hỏi lẫn đáp án:

| Đề | Câu | Sai (cũ) | Đúng (đã sửa) |
|---|---|---|---|
| C1 (Đề số 1) | Bài1a | `6/5×17/5−6/5×2/5+1` = 4 3/5 | `5/6×17/5−5/6×2/5+1` = **7/2** |
| C2 (Đề số 2) | Bài4a | `3/4+5/6` = 1 7/12 | `3/4+6 1/5` = **6 19/20** |
| C2 (Đề số 2) | Bài4c | `9/4×4/3−1+1/3:15/32` = 2 32/45 | `4/9×3/4−1+1/3:15/32` = **2/45** |
| C5 (Đề số 5) | Bài1a | `7/3+11/9` = 3 5/9 | `3/7+11/9` = **1 41/63** (=104/63) |

Đã sửa trực tiếp trong Artifact "Trạm Vũ Trụ Toán" (republish version 2, cùng URL
https://claude.ai/artifact/9jHLEJoPb8oC6Hsd8iYnJT) và trong bản snapshot code
[raw/bit/2026-09-26-toan-mathspace-ngan-hang-cau-hoi-giuaki1-v2.js](2026-09-26-toan-mathspace-ngan-hang-cau-hoi-giuaki1-v2.js).

Các câu còn lại của C1-C5 (46/52 câu) đã đối chiếu và đều khớp — chi tiết đối chiếu từng câu xem log
phiên làm việc 26/9, không chép lại toàn bộ ở đây.

## Bài học rút ra (đã lưu vào memory phía AI)

Duyên phản hồi (26/9): "lần sau nhớ hỏi trước khi tự đi giải nha" — khi tài liệu gốc thiếu đáp án,
nên hỏi trước khi tự giải thay vì tự làm rồi báo sau. Việc đối chiếu lần này cũng cho thấy: khi phải
tự giải hàng loạt câu từ OCR text (không phải đọc trực tiếp ảnh/PDF), rủi ro đọc nhầm thứ tự phân số
là có thật (4/52 câu, ~7.7%) — ưu tiên đọc ảnh trang gốc thay vì chỉ trích text khi có thể, đặc biệt
với công thức toán.

## Chưa có đáp án chính thức

Minitest Quyển 2 Buổi 5 (17/9/2026, lớp 5G2 — Cô Yến) vẫn chưa có file đáp án riêng trong Drive.
Đề A4 của game (dựa theo nội dung minitest này) vẫn là AI tự giải, gắn nhãn rõ trong footer game.
