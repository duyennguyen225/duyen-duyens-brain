# Bool — Math tuần 6–8: điểm phiếu, lỗi thật, game "Kho Báu Hoàng Gia"

Ingest 1/11/2026 (Duyên up Math WEEK 6+7+8, Sách Cam, Kiến thức tuần 8). Kiến thức: [[bool-math-tien-te-lich-lam-tron-kien-thuc-tuan-8]]. Nguồn thô: [snapshot](../../raw/bool/2026-11-01-math-phieu-w678-sach-cam-kien-thuc-tuan8-drive-snapshot.md) + ảnh ở `raw/bool/assets/2026-11-01-*`. Hub: [[bool]]. Điểm lưu ở [[bool-ket-qua-kiem-tra]].

## Điểm các phiếu (cô chấm)
| Phiếu | Ngày | Điểm | Ghi chú |
|---|---|---|---|
| Week 1 · Review Unit 3: Measures | 11/9 | **10/10** | đúng hết |
| Week 6 · Check Your Progress 3 (Unit 4+5: thống kê, số đến 100, nhân–chia) | 15/10 | **27,5/30** | mất 0,5 Carroll, 1,5 thiếu đơn vị (cupcakes), 0,5 không ghi kết quả 2 × 6 |
| Week 7 · Writing dates in numbers and in words | 22/10 | chưa chấm (/15) | trang 1 đúng cả 3 câu; chỉ có trang 1 |
| Week 8 · Review Unit 6 Money & Unit 7 Time | 24/10 | **4/10 — cô ghi "Do it again"** | xem lỗi dưới; chưa có bản làm lại |

## Lỗi thật (dữ liệu quý — dùng làm trọng tâm ôn)
1. **Thiếu đơn vị** (Week 6, 3 câu −1,5đ): đáp số trần "17", "3", "62" — đề hỏi "bao nhiêu cupcakes". Game: câu có `unit` bắt buộc ghi đơn vị.
2. **"Show one way" / trả lời bằng đúng loại đại lượng** (Week 8): trà "US$1 and 20c" chép lại giá thay vì chỉ tờ/xu ("US$1 and 2 dimes"); "còn lại" của US$10 − US$4 trả lời "1 penny and 1 nickel" thay vì **US$6**.
3. **Quên +1 tuần = cùng thứ** (Week 8 câu 5): ghi "Tuesday 14th May" thay vì Thursday.
4. **Nhầm "before/after"**: "month before November" viết December (tháng sau).
5. Mất kết quả khi dùng number line (2 × 6 không ghi 12).
- Điểm mạnh: đo lường (10/10), cộng–trừ, nhân–chia cơ bản, đếm tally, số thứ tự (4th), viết ngày bằng số (3/3).
- Chưa rõ vì sao cô gạch ô [1] câu 4 (khoanh 14/7/26) — nếu cần, hỏi Duyên.

## Tuần 8 cần ôn (theo bảng trường)
Progress check Unit 6 (Money) + Unit 7 (Time); 8.1 Numbers in words, rounding and regrouping (LB tr.118-121, WB tr.124-129). Tuần sau: 8.2 Fractions of Numbers. (English: 4.2 Light and shadow + past simple regular; Science: healthy eating, being ill — chưa ingest sâu, không thuộc game này.)

## Game "Kho Báu Hoàng Gia" (1/11/2026)
Artifact **https://claude.ai/artifact/FDxyUzLVDdBg9ni8akMGzx** (v1, riêng tư — cần Share cho Bool). Code `production/bool-math-tuan8/` (khung từ Đạo Tràng Ninja của Bit, giao diện nhúng `bool-game-kit.css`, âm thanh dùng module Web Audio của `bit-game-kit.js`).
- **Chặng 1 "Kho Báu Chính Tả" — 202 câu, gõ**: số→chữ (14), chữ→số (10), làm tròn (23), tách số (14), chính tả tiền & thực đơn (21), tháng & thứ (19), số thứ tự (11), thời gian (13), đo lường/thống kê/nhân chia (20), rồi các câu **giống hệt phiếu**: Week 8 (11), Week 7 (3), Week 6 (31), Week 1 (12). Có hình tally, thước, khối chục–đơn vị, mảng chấm, lịch chữ.
- **Chặng 2 "Cung Điện Thử Thách" — 91 câu, đề mới**: số & làm tròn (26: có 99 → 100, fourteen/forty), regroup quy tắc "chục + 1" (8), tiền (12: 9 cách tạo 20c, trả tiền thối), lịch & thời gian (18: +7/+14 ngày, ordinal 12th/23rd), thống kê–nhân–chia (20), đo lường (7).
- Rèn đúng lỗi thật: ghi đơn vị (39 câu `unit`), +7 ngày giữ thứ, before/after, "left" trả bằng đô, "show one way".
- Đáp án chặng 1 lấy từ phiếu/sách; chỗ vault tự suy được ghi rõ: đáp án sách không in (vd Marcus sai, Arun, 9 cách 20c), 3 số cupcakes (Mon 17 / Tue 21 / Wed 24 suy từ các đáp số cô đã chấm đúng 17, 3, 62), số lượng khối ở bài 1 đọc từ hình. Phiếu ngoài này cô nhận cả "centimeters/cm", "x"/"×".
- Kiểm bằng máy: `node tools/check-data.js` (293 câu khớp: số–chữ, làm tròn, thứ/ngày lịch thật, phép tính); `node tools/real-test.js` (Chrome headless: mọi accept đúng, HOA/dấu chấm, sai, **thiếu đơn vị = sai**, Next không khoá, ngọc = số câu đúng, lịch sử lượt không ghi đè, reload, không tràn ngang, không lỗi JS) — đạt.
- Chưa làm: nghe nhạc bằng tai, thử trên máy Bool/điện thoại (gõ dấu $ và ×), thêm dòng vào Sheet "Game Ôn Tập - Bool".
