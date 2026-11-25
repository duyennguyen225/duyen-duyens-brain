# Bool Math tuần 11 — Revision Unit 4 & 9 (Statistics): tiến độ (ingest 25/11/2026)

Nguồn: [snapshot](../../raw/bool/2026-11-25-math-w11-revision-unit4-9-drive-snapshot.md) · ảnh `raw/bool/assets/2026-11-25-math-w11-revision-unit4-9/`. Hub: [Bool](../bool.md). Liên quan: [Math tuần 6-7-8](bool-math-tuan-6-7-8-tien-do-va-game.md) (W6 Check Progress 3 cũng có Carroll), [chiến lược ôn HK1](bool-chien-luoc-on-hk1-cam-17-11-9-12.md) (ghi Statistics là mảng "chưa có dữ liệu" — nay đã có).

## Điểm: **25/30** (phiếu làm 17/11, cô chấm)

| Bài | Nội dung | Điểm | Kết quả |
|---|---|---|---|
| Q1 | Carroll động vật (bay/không bay × số chân) | 2/2 | đúng |
| Q2 | Xếp số vào Carroll (<50/≥50 × chẵn/lẻ) | 3/3 | đúng |
| Q3 | Tally hình + tổng/most/more | 6/6 | đúng (6, 8, 9; 23) |
| Q4 | Pictogram sách (1 hình = 1) | 2/2 | đúng |
| **Q5** | **Venn: fewer than 6 sides × even number of sides** | **3/8** | **sai a, b, c, d; hexagon đặt sai (−0.5)** |
| Q6 | Pictogram thú sở thú | 3/3 | đúng |
| Q7 | Block graph thú cưng (tô 2 ô hamster) | 6/6 | đúng |

## Lỗi thật (gom theo nguyên nhân): toàn bộ nằm ở Venn 2 vòng với điều kiện "số cạnh"
1. **Không phân loại được hình theo "số cạnh chẵn"**: hexagon (6 cạnh) đặt sai → −0.5. Số cạnh: square 4, triangle 3, rectangle 4, pentagon 5, hexagon 6, octagon 8; chẵn = square, rectangle, hexagon, octagon.
2. **Đếm theo "một vòng" thay vì theo điều kiện**: a) Bool 2 (đúng 4) · b) NOT even Bool 5 (đúng 2: triangle, pentagon) · c) giao "fewer than 6 **and** even" Bool 4 (đúng 2: square, rectangle) · d) "**or**" Bool 3 (đúng **6** = hợp, cũng bằng tổng; xem lưu ý nét cô khó đọc ở snapshot).
3. **and / or / NOT**: and = vùng giao, or = cả hai vòng (hợp), NOT = ngoài vòng đó. Chưa vững chữ **or** (đáp án 6 = tất cả 6 hình, vì hình nào cũng "ít hơn 6 cạnh" hoặc "chẵn").
Điểm mạnh: Carroll 2 điều kiện (Q1, Q2) đúng hết, tally/pictogram/block graph đọc và so sánh (more/fewer/most/total) đúng 100% → W6 từng mất 0.5 ở Carroll nay đã vá.

## Game "Sở Thú Biểu Đồ" (25/11/2026, riêng tư, cần Share) — https://claude.ai/artifact/RzZyWRJfoZm2qgczHsoRoj
Code `production/bool-math-tuan11/` (khung từ `bool-math-tuan9`). **5 chặng, 83 câu**:
- **C1 Cổng Sở Thú (15)** y hệt phiếu Q1–Q4 · **C2 Ao Venn & Chuồng Thú (17)** y hệt Q5–Q7 (Q5 đếm a–d theo đáp án cô sửa: 4, 2, 2, 6).
- **C3 Cầu Venn Số Cạnh (18, đề mới nhắm lỗi)**: số cạnh chẵn/lẻ (6 câu), đặt đúng vùng Venn (4, có hexagon), đếm and/or/NOT trên Venn đã xếp (6), nghĩa của and/or (2).
- **C4 Rừng Biểu Đồ (17)**: Carroll số + hình, tally, pictogram, block graph, đề mới. **C5 Đỉnh Thống Kê (16)**: Venn đổi điều kiện (More than 4 / Odd, có hình NGOÀI hai vòng), Venn số, pictogram nhiều bước.
- Kiểm máy: `check-data.js` (đếm theo điều kiện `cnt`, chọn số `sel`, vùng Venn `place`, đếm hình lưới `gcount`, bảng số cạnh độc lập) khớp 100%; `real-test.js` 16/16 OK; đã xem ảnh chụp hình.
**Vault tự dựng/suy**: hình lưới Q3 dựng lại từ bảng 6·8·9 (tổng 23), số cột block graph Q7 suy từ 4 đáp án cô chấm; đáp án Q5d = 6 theo phép tính; các chặng 3–5 là đề mới vault tự tính. Bool chưa chơi, chưa thử trên máy Bool.

## Việc còn mở
- Sách Cam Unit 9 chưa đối chiếu; 3 mảng HK1 chưa có dữ liệu: Hình 3D, đối xứng, phân số.
