# MathSpace CĐ3 buổi 3 (5/11), buổi 4 (12/11) + tăng cường — tiến độ, bài làm thật, game

Ingest 17/11/2026 từ 2 folder `Buổi 3_Tăng Cường_05112026` và `Buổi 4_12112026` (cùng CĐ3 DIỆN TÍCH TAM GIÁC). Kiến thức: [[bit-mathspace-cd3-hinh-thang-va-on-ti-so-kien-thuc]]. Buổi 1–2: [[bit-mathspace-cd3-buoi-1-2-tien-do]]. Nguồn thô + đáp án chép nguyên: [raw](../../raw/mathspace-cd3/2026-11-17-nguon-tang-cuong-5-11-va-buoi-4-12-11.md). Hub: [Bit](../bit.md).

## Dòng thời gian
| Ngày | Buổi | Nội dung |
|---|---|---|
| 29/10 | (folder `Buổi 3_29102026`) | **Chưa ingest** — có minitest tam giác (đề + đáp án), GT «Chinh phục kì thi về tam giác», BTVN buổi 2 đáp án, 6 ảnh bảng |
| 5/11 (T5) | **Buổi 3 — Hình thang (P1)** + minitest 5/11 18:00–18:15 (Ams 2009/10, đáp số 1400 cm²) + chữa minitest 29/10 | công thức hình thang, tăng/giảm diện tích (1 đáy, 2 đáy), bài 6 tính chất hai đường chéo |
| 12/11 (T5) | **Buổi 4 — online** | hình thang phần 2 (bài 7–12 GT, bài 13–15 thử thách) |
| 16/11 | Bit làm/ghi vở iPad (10:30) | BTVN buổi 3 (đủ 12 bài) + chép bài 7–12 buổi 4 |
**Không có nhận xét/dặn dò của cô** cho 2 buổi này (không có Doc) — hỏi Duyên nếu cô có gửi. BTVN buổi 4: chưa có PDF.

## Bài làm thật của Bit (xem chi tiết ở raw)
- **BTVN buổi 3**: 12/12 bài, đáp số cuối đúng; tự sửa 2 chỗ (bài 1a 80→50; bài 6 644→322 vì quên chia 2); bỏ trống «Đáp số» bài 10 và 12.
- **Buổi 4 online** bài 7–12: đúng toàn bộ so với MathX (135 · 360 · 62,5 · 50 · 280 · 375) — nhiều khả năng chép theo cô chữa; chưa có dấu hiệu Bit tự giải được bài thử thách nếu không có bài mẫu. Bài 13–15 chưa thấy.
- **BTVN Tăng cường số 1** (12 bài ôn tỉ số) + **minitest 5/11**: **chưa có ảnh bài làm/điểm**.

## Việc còn mở (cần Duyên)
1. Xác nhận: «Tăng Cường» = lượt tăng cường 29/10 hay 5/11? ingest tiếp folder `Buổi 3_29102026`? (hiện chưa).
2. Nhận xét của cô + điểm minitest 5/11, bài làm BTVN tăng cường, BTVN buổi 4.
3. Bài 1–6 và 13–15 giáo trình: Bit đã làm chưa? (game có đưa vào, dạng đề cũ).

## Game — thêm 5 chặng vào «Tinh Vân Tam Giác» (cùng link, version 3, 17/11/2026)
[Chơi](https://claude.ai/artifact/CW8xVVYXhFwUoPTN9Yaajm) (cổng 9 chặng; link «ai có link»). Code: module mới `production/bit-mathspace-cd3/data-cd3-b34.js` nạp sau `data-cd3.js` (không sửa 4 chặng cũ — theo nguyên tắc «thêm cửa mới»); kiểm: `tools/check-data.js` (đã gom cả 2 file), `tools/verify-b34.js` (kiểm đáp số bằng tọa độ), `tools/real-test.js` (9 chặng, headless 400px).
Theo yêu cầu Duyên 17/11: **chặng đầu y hệt đề cũ, chặng sau đề mới**.
| Chặng | Nội dung | Câu / điểm |
|---|---|---|
| **Tăng cường — đề cũ y hệt** (`tc1`) | BTVN Tăng cường số 1 (bài 1–8 điền, 9–12 tự luận) + Minitest 5/11 | 13 / 27 |
| **Tăng cường — đề mới** (`tc2`) | 3 lý thuyết + 8 điền (có đổi ha→m²) + 5 tự luận, trong đó có bản «song sinh» Minitest 5/11 (đáp số 840) | 16 / 30 |
| **Buổi 3 — Hình thang P1 (đề cũ y hệt)** (`ht1`) | 6 lý thuyết + BTVN buổi 3 (10 điền/trắc nghiệm, bài 7 tách 2 ý) + 4 tự luận 9–12 | 20 / 29 |
| **Buổi 4 — Hình thang P2 (đề cũ y hệt)** (`ht2`) | 3 lý thuyết (3 tính chất đường chéo) + VD1–2 + bài 1–10 giáo trình + thử thách 11–15 | 20 / 64 |
| **Hình thang — đề mới** (`ht3`) | 2 lý thuyết + 7 điền + 9 tự luận cùng dạng (tăng 1 hoặc 2 đáy, chéo cắt nhau, điểm giữa cạnh, bài trồng trọt) | 18 / 48 |
- Đáp án «y hệt» lấy từ PDF MathX (nhãn xanh); đề mới là «AI tự giải» (nhãn cam), đáp số đã kiểm bằng tọa độ + phép tính. Đề chữ bài 4, 5, 8 BTVN tăng cường **dựng lại từ lời giải** (không có hình gốc) — nếu Bit thấy lệch so với sách thì báo.
- Bài 1–6 và 13–15 giáo trình có trong game nhưng Bit **chưa có bài làm** trong vault (6 bài đầu có thể Bit đã làm ở lớp).
- **Chưa thử trên máy Bit**; chưa nghe nhạc bằng tai (dùng lại track `quest`).
