# Bool Science tuần 10 (Unit 4 Check Your Progress 29/34): tiến độ và game "Sprout Lab"

Tuần 10 (9–13/11/2026): bảng trường ghi Science = **Teeth** (LB tr.115–122, WB tr.57–58), Wellbeing = Keeping fit is fun (heart, heartbeat, exercise); phiếu cô phát là **Check your progress Unit 4 Humans and Animals Grow** (13/11). Thi Science HK1 **8/12/2026**. Nguồn thô: [snapshot 18/11 tối](../../raw/bool/2026-11-18-science-w10-w11-khht11-drive-snapshot.md). Kiến thức: [bool-science-cam-stage2-kien-thuc-hk1](../khai-niem/bool-science-cam-stage2-kien-thuc-hk1.md), [bool-science-keeping-healthy-teeth-kien-thuc-tuan-8-9](../khai-niem/bool-science-keeping-healthy-teeth-kien-thuc-tuan-8-9.md). Tiến độ cả kỳ: [bool-science-tuan-1-9-tien-do](bool-science-tuan-1-9-tien-do.md).

## 1. Điểm phiếu Week 10: **29/34** ("Well done!", cô Thảo)
| Câu | Nội dung | Điểm |
|---|---|---|
| 1 | Nhãn 4 tầng tháp thức ăn | 4/4 |
| 2 | eat lots / some / a little (6 món) | 6/6 |
| 3 | Dấu hiệu ốm (ho, sốt, đau đầu, xì mũi) | 4/4 |
| 4 | True/False 6 câu | **5/6** — "Young animals are fully grown animals": Bool viết True rồi gạch bỏ |
| 5 | Ai thừa hưởng gì từ bố mẹ (Liza, Jim, Aron) | **3/4** — phần (d) mouth từ Mum: đáp án **Aron, Liza** (cô viết đỏ), Bool thiếu một tên |
| 6 | Nối răng ↔ hình ↔ chức năng | **3/6** — cô vẽ đường đỏ sửa; không đọc rõ đường nào sai |
| 7 | Vân tay arch + tally (arch 8, loop 4, whorl 6) | 4/4 |

## 2. Lỗi thật (nhóm theo nguyên nhân)
1. **Đọc đề lướt qua chữ khoá**: "fully grown" (young ≠ fully grown), cùng họ với "only" ở Q4.4 tuần 8 ("You only need to wash…").
2. **Chưa đủ "một đặc điểm có thể nhiều con thừa hưởng"** (Q5d): trả lời một tên thay vì đủ các bạn.
3. **Ghép răng ↔ chức năng**: incisors = biting (thẳng, sắc ở mép), canines = gripping and tearing (nhọn), molars = chewing and grinding (rộng, gồ). Mất 3/6. Tuần 9 (Teeth) cũng chưa chấm — vùng yếu có thể kéo dài.
Điểm mạnh: tháp thức ăn 10/10, vân tay + tally 4/4, dấu hiệu ốm.

## 3. Game **Sprout Lab** (dựng 18/11/2026)
Link: https://claude.ai/artifact/HZQF1T5wwNQPYT2cAyBURL (riêng tư, cần Share). Nguồn: `production/bool-science-tuan10/` (khung từ `bool-science-tuan89`, kit `bool-game-kit.css`). **8 chặng, 140 câu, mỗi chặng 15–20.** Toàn bộ tiếng Anh. Duyên yêu cầu tách tuần 10 và tuần 11 thành 2 game riêng (nguyên văn: "Tách Game tuần 10 và tuần 11 thành 2 game riêng").

| Chặng | Nội dung | Câu |
|---|---|---|
| 1 Tooth Word Vault | **Kiểm tra từ vựng** 17 từ bảng tuần 10 | 17 |
| 2 Growing Word Vault | **Kiểm tra từ vựng** baby…adult, young, calf/chick/cub, inherit, freckles, fingerprint, arch/loop/whorl, tally, heart, heartbeat, exercise | 19 |
| 3 Pyramid Kitchen | Q1 4 tầng + Q2 6 món y phiếu + 7 món mới | 17 |
| 4 Doctor's True-False Room | Q3 + Q4 y phiếu + câu mới (young/fully grown ×4, only ×2, germs) | 17 |
| 5 Family Features Lab | Q5 (a)–(d) + gia đình mới; nhiều con cùng thừa hưởng | 18 |
| 6 Tooth Match Studio | Q6 ghép hình dạng + chức năng + 12 câu mới (20/32 răng, đánh răng…) | 18 |
| 7 Fingerprint Detective Desk | Q7 + hình vân tay arch/loop/whorl vẽ lại SVG + tally chart mới | 16 |
| 8 Unit 4 Champion Greenhouse | Đề tổng hợp Unit 4 | 18 |
Căn cứ từng câu ghi ở `ref`/`why` (phiếu cô chấm 29/34, LB tr.107–115 theo ghi chú vault, bảng tuần 10). Hình tháp, tally, vân tay vẽ lại bằng SVG (vân tay chỉ là sơ đồ minh hoạ, không phải ảnh thật).

## 4. Kiểm máy / kiểm thật
- `check-data.js`: **khớp 100%** — 20 từ bảng tuần 10 + 16 từ Unit 4 đều có câu gõ chính tả; tháp 13 món + 4 tầng đối chiếu bảng độc lập; tally (8/4/6, 3/9/5, 7/10/2) đếm lại bằng nét trong SVG; điểm nhắm trúng ≥3 câu (chữ r 19, young/fully 16, nhiều con thừa hưởng 4, ghép răng 7, tally 10, chữ ONLY 4); chặn tiếng Việt trong data + giao diện.
- `real-test.js`: đạt mọi mục (accept đúng, HOA/dấu chấm, sai, Next không khoá, ngọc = số đúng, lịch sử, reload, không tràn ngang, không lỗi JS). Đã xem ảnh chụp tally và vân tay.
- **Chưa thử trên máy Bool.**

## 5. Việc còn mở
- Share link cho Bool; Bool chơi và dán "Copy result".
- Q6 Week 10: Bool sai đường nào? (cô vẽ đỏ không đọc được) — hỏi Duyên/Bool nếu cần nhắm sát.
- Q3: 5 dấu ✓ nhưng điểm [4] — không rõ cô tính thế nào.
- Phiếu Week 9 chưa chấm.
