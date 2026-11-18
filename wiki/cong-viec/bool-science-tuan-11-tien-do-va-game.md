# Bool Science tuần 11 (Unit 2 Forces and Movement — Review): tiến độ và game "Rocket Launch Pad"

Tuần 11 (16–20/11/2026): phiếu **Unit 2 Forces and Movement — Review** (16/11, 35 câu in, Bool khoanh, **cô chưa chấm**). KHHT tuần 11 chỉ có thời khoá biểu (Science T2, T4, T5, T6; không ghi bài). Thi Science HK1 **8/12/2026**, mảng Forces là một trong 3 chủ đề thi (thông báo 13/11). Nguồn thô: [snapshot 18/11 tối](../../raw/bool/2026-11-18-science-w10-w11-khht11-drive-snapshot.md). Kiến thức: [bool-science-cam-stage2-kien-thuc-hk1](../khai-niem/bool-science-cam-stage2-kien-thuc-hk1.md) mục 1. Tiến độ cả kỳ: [bool-science-tuan-1-9-tien-do](bool-science-tuan-1-9-tien-do.md) (Check Your Progress Unit 2 ngày 28/8 đạt **20/20**).

## 1. Bool làm gì trên phiếu (chưa chấm, vault đối chiếu)
- 33/35 đáp án Bool khoanh trùng đáp án chuẩn theo sách (push/pull, away/towards, squash/stretch, rubber band 0→1 … 3→4 sticky notes, pattern, bàn đạp/phanh, hướng thay đổi cần lực).
- **2 câu nghi sai (suy luận của vault, cô chưa chấm):**
  - **Q29** Marcus đẩy bóng về phía Sofia, Sofia thổi ngược về phía bóng: Bool khoanh *"It goes faster"*; vault: lực thổi ngược chiều → bóng **chậm lại**.
  - **Q34** Bóng lăn sang phải, bị đẩy từ trên xuống, ba đường A/B/C: Bool khoanh **B** (đi thẳng); vault: đẩy từ trên xuống → bóng lệch **xuống = C** (cùng quy tắc phiếu 18/8, nơi Bool từng vẽ sai hướng bóng khi bị đẩy từ bên).
- **Q4 phần I** (bé gái đặt tay lên hộp, mũi tên chỉ về phía bé): hình mơ hồ, Bool khoanh PULL — không đưa vào game.

## 2. Game **Rocket Launch Pad** (dựng 18/11/2026)
Link: https://claude.ai/artifact/838dKSEm8rndT3ur6mqfzz (riêng tư, cần Share). Nguồn: `production/bool-science-tuan11/`. **8 chặng, 133 câu, mỗi chặng 15–20.** Toàn bộ tiếng Anh. Tách riêng khỏi game tuần 10 theo yêu cầu Duyên.

| Chặng | Nội dung | Câu |
|---|---|---|
| 1 Force Word Vault | **Kiểm tra từ vựng** 18 từ Forces (force, push, pull, away, towards, stretch, squash, bend, twist, compress, squeeze, elastic, shape, launch, rocket, height, measure, pattern) | 18 |
| 2 Speed and Direction Word Vault | **Kiểm tra từ vựng** 15 từ (faster, slower, speed, pedals, brakes, direction, turn, diagram, label, explain, results, fast, slow, speed up, slow down) | 15 |
| 3 Push and Pull Playground | Phiếu Part I (hộp, xe kéo, đá bóng) + Q5–10 + tình huống mới | 17 |
| 4 Squash and Stretch Workshop | Q11–13 (mô tả bằng lời) + hình mới + vật đàn hồi | 16 |
| 5 Rubber Band Lab | Thí nghiệm dây thun (SVG), Lola xếp kết quả không theo thứ tự, word bank, tìm quy luật | 16 |
| 6 Bike Speed Track | Hình xe đạp A/B/C (SVG), nhanh/chậm, word bank | 16 |
| 7 Ball Direction Arena | Marcus–Sofia (SVG), hướng bóng khi đẩy từ trên/dưới (SVG); **nhắm Q29 và Q34** (≥5–6 câu mỗi điểm) | 17 |
| 8 Unit 2 Champion Launch Tower | Đề tổng hợp Unit 2 | 18 |
**Căn cứ**: phiếu Week 11 + phiếu 28/8 20/20 + ghi chú vault về LB Unit 2. Q29/Q34 ghi rõ trong lời giải: "cô chưa chấm, nhìn mũi tên…". Không dựng câu từ Q4 phần I.

## 3. Kiểm máy / kiểm thật
- `check-data.js`: **khớp 100%** — 33 từ vựng Forces/speed phủ đủ; sticky notes 0..3 sách → 1..4 đối chiếu bảng độc lập; hướng bóng (từ trên → C, từ dưới → A) đối chiếu bằng SVG; điểm nhắm trúng ≥3 câu (chữ r 15, push/pull 16, squash/stretch 23, xe đạp 21, hướng bóng 5, lực ngược chiều 6, quy luật 8); không có tiếng Việt.
- `real-test.js`: đạt mọi mục; đã xem ảnh dây thun, xe đạp, hướng bóng.
- **Chưa thử trên máy Bool.**

## 4. Việc còn mở
- Share link; Bool chơi và dán kết quả.
- Duyên/cô xác nhận đáp án Q29 và Q34 (nếu cô chấm xong).
- Q4 phần I (hình mơ hồ): hỏi Duyên nếu cô chấm.
- Mảng Materials (Getting materials right) và Science 4.1–4.3 vẫn chưa có game HK1 riêng.
