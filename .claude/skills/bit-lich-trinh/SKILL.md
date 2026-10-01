---
name: bit-lich-trinh
description: Tự sinh/cập nhật thời gian biểu hiện tại của Bit (con trai Duyên, lớp 5, đang ôn thi lớp 6 CLC) — khung cố định + trọng tâm ôn thi theo chặng thi + việc phát sinh. Dùng khi Duyên yêu cầu "cập nhật lịch cho Bit", báo việc phát sinh liên quan đến lịch Bit, hoặc khi chạy định kỳ tối Chủ nhật.
---

# Skill: Lịch trình & thời gian biểu tự động cho Bit

Skill này vận hành phần "Sống theo lịch" + "Verify lịch trình" của vòng lặp đã thiết kế ở
[wiki/quy-trinh/bit-quy-trinh-len-lich-va-muc-tieu.md](../../wiki/quy-trinh/bit-quy-trinh-len-lich-va-muc-tieu.md).
Đầu ra luôn là bản cập nhật của
[wiki/cong-viec/bit-thoi-gian-bieu-hien-tai.md](../../wiki/cong-viec/bit-thoi-gian-bieu-hien-tai.md)
— trang "sống" duy nhất Duyên cần mở để biết tuần này thế nào.

Chạy skill này khi:
- Đến tối Chủ nhật hàng tuần (tác vụ định kỳ, xem mục "Tác vụ định kỳ" cuối file).
- Duyên chủ động nói "cập nhật lịch cho Bit", hoặc báo bất kỳ thay đổi nào ảnh hưởng lịch Bit
  (nghỉ học, thêm buổi ôn, đổi giờ năng khiếu, có kết quả thi mới, trường công bố lịch thi mới...).
- Có tin liên quan xuất hiện qua nguồn khác (email, Drive) mà Duyên nhờ kiểm tra.

## Các trang liên quan (đọc trước khi chạy)

0. [wiki/cong-viec/bit-chien-luoc-tong-the.md](../../wiki/cong-viec/bit-chien-luoc-tong-the.md) —
   **tầng trên cùng (từ 27/9/2026)**: giai đoạn P1-P5, tỷ trọng DGS/CLC, chỉ số từng giai đoạn, trục lõi
   "Tư duy & Giọng riêng", quy tắc ngân sách tải. Mâu thuẫn với trang khác thì trang này thắng.
   **Mỗi lần chạy, đọc mục "Lịch nhắc Duyên"**: mọi dòng có mốc rơi vào tuần sắp tới (hoặc đã quá
   mà chưa đánh dấu xong) → chép vào mục "⏰ Nhắc Duyên" của thời gian biểu.
1. [wiki/cong-viec/bit-tkb-tuan-chuan.md](../../wiki/cong-viec/bit-tkb-tuan-chuan.md) — khung cố
   định hàng tuần + lịch mốc thi gốc (nguồn sự thật cho phần "cố định").
2. [wiki/cong-viec/bit-roadmap-on-luyen.md](../../wiki/cong-viec/bit-roadmap-on-luyen.md) — 8 chặng
   thi, mức dồn sức từng chặng (nguồn sự thật cho phần "chặng hiện tại đang ở đâu").
3. [wiki/cong-viec/bit-thoi-gian-bieu-hien-tai.md](../../wiki/cong-viec/bit-thoi-gian-bieu-hien-tai.md)
   — bản hiện tại, sẽ bị ghi đè bởi lần chạy này (đọc trước để biết mục tiêu tuần trước, việc phát
   sinh chưa xử lý, lịch sử cập nhật).
4. [wiki/quy-trinh/bit-quy-trinh-len-lich-va-muc-tieu.md](../../wiki/quy-trinh/bit-quy-trinh-len-lich-va-muc-tieu.md)
   — quy trình 4 bước, nguyên tắc "không đặt mục tiêu trước khi verify".

## Các bước thực hiện

### 1. Xác định vị trí hiện tại

- Lấy ngày hôm nay (giờ Việt Nam).
- Tính tuần hiện tại (Thứ 2 → Chủ nhật chứa ngày hôm nay).
- Đối chiếu với bảng chặng ở `bit-roadmap-on-luyen.md` → xác định đang ở chặng nào, mức dồn sức.
- Tìm mốc thi gần nhất sắp tới (từ `bit-tkb-tuan-chuan.md` mục 2) → tính số ngày còn lại. Nếu mốc
  đó nằm trong 14 ngày tới, đây là tín hiệu "sắp cao điểm" — cần nhấn mạnh trong bản cập nhật.

### 2. Gom việc phát sinh

- Đọc mục "Việc phát sinh (inbox)" ở bản hiện tại — đây là các việc Duyên báo giữa 2 lần cập nhật
  định kỳ, chưa được gộp vào lịch tuần.
- Nếu Duyên vừa nhắn điều gì mới trong phiên làm việc này (nghỉ 1 buổi, đổi giờ, thêm việc...),
  thêm vào danh sách này trước khi xử lý tiếp.

### 3. Verify — phát hiện xung đột trước khi dựng lịch mới

Theo đúng nguyên tắc ở `bit-quy-trinh-len-lich-va-muc-tieu.md` bước 2 — **không dựng lịch tuần mới
nếu chưa verify xong 3 nguồn**: khung cố định, lịch mốc thi tuần này, chặng ôn thi hiện tại. Nếu
phát hiện xung đột (2 việc cùng giờ, mốc thi trùng buổi năng khiếu cố định, việc phát sinh đè lên
khung cố định), **dừng lại, nêu rõ xung đột và hỏi Duyên cách xử lý** — không tự ý quyết định thay.

### 4. Dựng bản cập nhật `bit-thoi-gian-bieu-hien-tai.md`

**4a. BẮT BUỘC trước khi viết lại — lưu trữ lịch cũ, không xoá** (chốt 1/10/2026): mọi hàng ngày
trong bảng lịch hiện tại mà **đã qua hoặc sắp bị thay** → chép **nguyên văn** (kèm header bảng, dòng
nguồn "bản lần N, ngày dựng", và dòng "Thực tế" nếu Duyên đã báo khác kế hoạch) lên **đầu**
[wiki/cong-viec/bit-lich-tuan-luu-tru.md](../../wiki/cong-viec/bit-lich-tuan-luu-tru.md), gom theo
tuần, mới nhất trên cùng. Hàng của **hôm nay giữ lại** ở trang hiện tại. *Lý do*: 2 lần liên tiếp
(27/9 và 1/10) lịch mới đè mất lịch tuần cũ, Duyên phải hỏi lại "hôm đó con được xếp làm gì" — chỉ
còn trong git. *Verify*: sau khi ghi, mở trang lưu trữ đếm đủ số hàng ngày đã chuyển, và trang hiện
tại vẫn còn hàng của hôm nay.

**4b. Viết lại trang:**

Viết lại toàn bộ trang theo đúng cấu trúc đã có (giữ nguyên các heading: "Đang ở đâu", "Lịch
tuần", "Mục tiêu tuần này", "Câu hỏi cần Duyên trả lời", "Việc phát sinh (inbox)", "Lịch sử cập
nhật"):

- **Đang ở đâu**: tuần hiện tại, chặng hiện tại (link tới đúng mục trong roadmap), mức dồn sức,
  đếm ngược mốc thi gần nhất, việc phát sinh chưa xử lý (nếu còn).
- **Lịch tuần**: khung cố định (bất biến trừ khi có việc phát sinh áp dụng đúng tuần này) + nếu
  chặng hiện tại có mức dồn sức ≥ 3, thêm cột/dòng "trọng tâm ôn thi tuần này" xếp vào các khung
  giờ trống còn lại (tối sau 19h các ngày không có năng khiếu cố định, cuối tuần) — **không bao
  giờ đè lên Karate/bóng rổ**, có thể đề xuất giãn Piano/MathSpace nếu chặng đang dồn sức 5.
  Việc phát sinh đã xử lý thì chèn thẳng vào đúng ô, xoá khỏi mục inbox.
- **Mục tiêu tuần này**: 2-3 trọng tâm bám sát chặng hiện tại + môn đang yếu (Văn, thì động từ
  tiếng Anh — xem [[bit-ke-hoach-thi-lop-6-clc]] mục 2) hoặc mốc thi sắp tới. Nếu chưa đủ thông
  tin để tự đặt (VD: chưa biết Bit muốn ôn gì tuần này), để trống và chuyển câu hỏi sang mục dưới
  thay vì tự bịa mục tiêu.
- **Câu hỏi cần Duyên trả lời**: tối đa 3-4 câu, cụ thể, chỉ hỏi cái thật sự cần để chốt tuần này
  hoặc cái đang là khoảng trống dữ liệu quan trọng (đặc biệt: lịch thi thật NTT/Cầu Giấy/Giảng Võ
  2 — xem cảnh báo trong `bit-roadmap-on-luyen.md`, hỏi định kỳ cho đến khi có tin).
- **Việc phát sinh (inbox)**: chỉ giữ lại việc mới phát sinh sau lần cập nhật này, chưa kịp xếp
  vào lịch (nếu có).
- **Lịch sử cập nhật**: thêm 1 dòng mới lên đầu (ngày + tóm tắt 1 câu thay đổi gì), giữ tối đa 8
  dòng gần nhất, xoá dòng cũ nhất nếu vượt quá.
- Cập nhật dòng "Cập nhật lần cuối" ở đầu trang.

### 5. Ghi log

Thêm 1 mục vào [wiki/log.md](../../wiki/log.md) theo format chuẩn của vault (`## [YYYY-MM-DD]
loại | mô tả ngắn`, loại `production` cho lần chạy này), tóm tắt: chặng hiện tại, thay đổi chính
so với lần trước, câu hỏi đang chờ Duyên.

### 6. Báo lại Duyên

Trả lời ngắn gọn (không lặp lại toàn bộ bảng): tuần này ở chặng nào, còn bao nhiêu ngày tới mốc
thi gần nhất, có xung đột/việc phát sinh nào cần chú ý, và các câu hỏi đang chờ trả lời. Link tới
trang đã cập nhật.

## Nguyên tắc quan trọng

- **Không tự quyết khi thiếu thông tin** — hỏi Duyên thay vì đoán, đặc biệt về giờ giấc chính xác
  và việc có nên giãn năng khiếu nào không.
- **Thể thao (Karate, bóng rổ) bất khả xâm phạm** — không bao giờ đề xuất cắt/giãn, kể cả ở chặng
  dồn sức mức 5. Đây là nguyên tắc gốc từ mục tiêu Năng khiếu-Đam mê của Duyên cho Bit.
- **DGS là ưu tiên #1 (từ 2026-09-14)** — khi 2 việc tranh cùng 1 khung giờ trống, ưu tiên hoạt
  động cộng hưởng cao với DGS (Văn, Tiếng Anh) trước — xem bảng "Đánh giá cộng hưởng với DGS" ở
  `bit-roadmap-on-luyen.md`. Không dồn thêm giờ mới cho Văn/Anh — chỉ ưu tiên khi có xung đột.
  **Không bao giờ đề xuất luyện tập phỏng vấn** kiểu drill — DGS khuyến cáo thể hiện tự nhiên, và
  Bit mới 10 tuổi.
- Chưa có roadmap ôn luyện chi tiết riêng cho DGS — đang chờ Duyên cung cấp tài nguyên/giá trị rút
  ra từ 2 buổi offline đã tham dự. Nếu Duyên cung cấp trong lúc chạy skill, ưu tiên tích hợp ngay;
  nếu chưa, hỏi lại 1 lần trong mục câu hỏi thay vì bỏ qua im lặng.
- **Nhắc định kỳ về Amsterdam (từ 2026-09-15)** — Ams tạm gác (không loại hẳn, xem
  [[bit-ke-hoach-thi-lop-6-clc]]) vì chưa có thông tin thi chính thức, nhưng Bit rất thích trường
  này. Vào lần chạy đầu tiên của mỗi tháng dương lịch (kiểm tra: ngày chạy có phải Chủ nhật đầu
  tiên rơi vào tháng mới không), thêm 1 câu hỏi ngắn vào mục "Câu hỏi cần Duyên trả lời": "Đã có
  tin gì về việc Ams mở lại tuyển sinh lớp 6 chưa?". Nếu Duyên xác nhận có tín hiệu mở lại, khôi
  phục ngay Ams vào thứ tự ưu tiên ở `bit-roadmap-on-luyen.md` và `bit-master-info-truong-clc.md`
  (bỏ nhãn "tạm gác"), rồi dựng lại phần lịch/roadmap liên quan.
- **Reflection không phải chấm điểm** — nếu mục "Mục tiêu tuần này" của tuần trước chưa đạt, ghi
  nhận trung tính trong log, không diễn giải thành thất bại.
- Nếu 1 nguồn (TKB chuẩn, roadmap) tự nó có thay đổi lớn (VD: trường công bố lịch thi mới), cập
  nhật thẳng vào trang nguồn đó (`bit-tkb-tuan-chuan.md` hoặc `bit-roadmap-on-luyen.md`) trước,
  rồi mới chạy tiếp bước 4 — không chỉ vá vào bản thời gian biểu hiện tại.

## Tác vụ định kỳ

Skill này được gọi tự động mỗi tối Chủ nhật qua scheduled task (xem cấu hình trong hệ thống lập
lịch của phiên làm việc) — không cần Duyên nhắc. Ngoài ra chạy bất cứ khi nào Duyên báo cập nhật
giữa tuần.
