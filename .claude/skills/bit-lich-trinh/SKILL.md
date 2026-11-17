---
name: bit-lich-trinh
description: Tự sinh/cập nhật thời gian biểu hiện tại của Bit (con trai Duyên, lớp 5, đang ôn thi lớp 6 CLC) — khung cố định + trọng tâm ôn thi theo chặng thi + việc phát sinh. Dùng khi Duyên yêu cầu "cập nhật lịch cho Bit", báo việc phát sinh liên quan đến lịch Bit, hoặc khi chạy định kỳ tối Chủ nhật.
---

# Skill: Lịch trình & thời gian biểu tự động cho Bit

Skill này vận hành phần "Sống theo lịch" + "Verify lịch trình" của vòng lặp đã thiết kế ở
[wiki/quy-trinh/bit-quy-trinh-len-lich-va-muc-tieu.md](../../wiki/quy-trinh/bit-quy-trinh-len-lich-va-muc-tieu.md).
Đầu ra gồm **2 phần** (quy tắc Duyên chốt 7/10/2026 — *mỗi tuần một trang lịch riêng*):
1. **Trang lịch của tuần** `wiki/cong-viec/bit-lich-tuan-<ngày T2>.md` (vd `bit-lich-tuan-2026-10-12.md`)
   — bảng ngày-theo-ngày của đúng tuần đó. Tuần đã qua thì **giữ nguyên, không sửa**.
2. [wiki/cong-viec/bit-thoi-gian-bieu-hien-tai.md](../../wiki/cong-viec/bit-thoi-gian-bieu-hien-tai.md)
   — trang tổng quan "sống": đang ở đâu, nhắc Duyên, mục tiêu, câu hỏi, inbox, và link tới các trang
   tuần. **Không** chứa bảng lịch từng ngày của tuần nào.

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
1. **Khung cố định bản mới nhất** — hiện là [bit-tkb-tuan-chuan-v2](../../wiki/cong-viec/bit-tkb-tuan-chuan-v2.md)
   (v1 [bit-tkb-tuan-chuan](../../wiki/cong-viec/bit-tkb-tuan-chuan.md) giữ nguyên làm lịch sử; mục 2 mốc
   thi gốc vẫn ở v1). Hub tổng quan luôn ghi phiên bản đang dùng — kiểm tra ở đó trước.
2. [wiki/cong-viec/bit-roadmap-on-luyen.md](../../wiki/cong-viec/bit-roadmap-on-luyen.md) — 8 chặng
   thi, mức dồn sức từng chặng (nguồn sự thật cho phần "chặng hiện tại đang ở đâu").
3. [wiki/cong-viec/bit-thoi-gian-bieu-hien-tai.md](../../wiki/cong-viec/bit-thoi-gian-bieu-hien-tai.md)
   — trang tổng quan, sẽ được cập nhật bởi lần chạy này (đọc trước để biết mục tiêu tuần trước, việc
   phát sinh chưa xử lý, lịch sử cập nhật, và **danh sách trang tuần đã có**).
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

### 4. Dựng trang tuần + cập nhật trang tổng quan

**Nguyên tắc bất biến** (Duyên chốt 7/10/2026 — *lý do*: lịch mới đã 3 lần đè mất lịch cũ — 27/9,
1/10, 7/10 — và Duyên phải hỏi lại "hôm đó con được xếp làm gì"; riêng 7/10 một phiên còn edit thẳng
khung chuẩn): **không bao giờ ghi đè lịch của tuần đã qua, và không edit đè khung chuẩn đã dùng.**
Thay đổi nào cũng ra **bản mới**, bản cũ còn nguyên để tra lại.

**4a. Trang lịch tuần** — xác định T2 của tuần cần dựng (vd 12/10/2026):
- Chưa có `bit-lich-tuan-<T2>.md` → **tạo mới** theo cấu trúc của [bit-lich-tuan-2026-10-12](../../wiki/cong-viec/bit-lich-tuan-2026-10-12.md):
  tiêu đề + dòng "bản mới theo tuần" kèm link khung chuẩn / tuần trước / tổng quan, "Mọi ngày", "Khung
  tuần này", bảng 7 ngày (Sáng-trưa · Chiều · Lớp/năng khiếu · Tối · Chia sẻ), "Việc còn mở", "Lịch
  sử bản này".
- Đã có trang của tuần đó (nháp hoặc chốt) mà Duyên báo đổi → **tạo `bit-lich-tuan-<T2>-v2.md`** (v3...
  nếu tiếp), ghi ở đầu trang mới "thay v1 vì <lý do>", và cập nhật link ở trang tổng quan sang bản mới
  nhất (giữ link bản cũ trong dòng lịch sử). **Không sửa trang v1.**
- Duyên báo "hôm đó thực tế khác kế hoạch" cho tuần đã qua → ghi vào **trang tuần của tuần đó** dưới
  dạng dòng "Thực tế:" thêm vào (chỉ thêm, không sửa kế hoạch gốc) — đây là ngoại lệ duy nhất được
  chạm vào trang tuần đã qua.
- Nếu khung cố định (giờ lớp, năng khiếu, tiết thể thao) đổi: tạo **`bit-tkb-tuan-chuan-v<N+1>.md`**
  mới từ bản mới nhất, không edit bản cũ; trang tuần mới trỏ về version mới; cập nhật hub
  `wiki/cong-viec/index.md` và `wiki/bit.md`.
- Nội dung bảng tuần: khung cố định + nếu chặng hiện tại có mức dồn sức ≥ 3, thêm trọng tâm ôn thi vào
  các khung trống (tối sau 19h ngày không có năng khiếu, cuối tuần) — **không bao giờ đè lên
  Karate/bóng rổ**, có thể đề xuất giãn Piano/MathSpace nếu chặng đang dồn sức 5. Việc phát sinh đã
  xử lý thì chèn thẳng vào đúng ô, xoá khỏi inbox ở tổng quan.

*Verify*: (1) `git diff --stat` — **không có dòng nào** của trang tuần cũ hay `bit-tkb-tuan-chuan*.md`
cũ bị sửa/xoá (trừ dòng "Thực tế:" thêm vào); (2) mở trang tuần mới, đếm đủ 7 hàng ngày; (3) trang
tổng quan có link tới trang tuần mới.

**4b. Trang tổng quan `bit-thoi-gian-bieu-hien-tai.md`** — giữ các heading hiện có (xem trang), chỉ
cập nhật nội dung:

- **Dòng "Cập nhật lần cuối"** ở đầu trang + **Đang ở đâu**: tuần hiện tại, chặng hiện tại (link đúng
  mục trong roadmap), mức dồn sức, đếm ngược mốc thi gần nhất, việc phát sinh chưa xử lý.
- **⏰ Nhắc Duyên**: chép các dòng "Lịch nhắc Duyên" của chiến lược tổng thể có mốc trong tuần sắp
  tới; xoá nhắc đã qua.
- **Lịch từng tuần**: mục link tới các trang tuần (thêm tuần mới, ghi rõ bản nào đang dùng). Không
  dán bảng ngày vào đây.
- **Mục tiêu giai đoạn/tuần**: 2-3 trọng tâm bám sát chặng hiện tại + môn đang yếu (Văn, thì động từ
  tiếng Anh — xem [[bit-ke-hoach-thi-lop-6-clc]] mục 2) hoặc mốc thi sắp tới. Chưa đủ thông tin thì
  để trống và chuyển thành câu hỏi, đừng bịa.
- **Câu hỏi cần Duyên trả lời**: tối đa 3-4 câu mới, cụ thể (trang có thể đang dài hơn — dọn câu đã
  được trả lời). Giữ câu về lịch thi thật NTT/Cầu Giấy/Giảng Võ 2 cho đến khi có tin.
- **Việc phát sinh (inbox)**: chỉ giữ việc chưa kịp xếp vào lịch tuần nào.
- **Lịch sử cập nhật**: thêm 1 dòng lên đầu (ngày + 1 câu thay đổi gì, có link trang tuần mới), giữ
  tối đa 8 dòng gần nhất.

*Legacy*: [bit-lich-tuan-luu-tru](../../wiki/cong-viec/bit-lich-tuan-luu-tru.md) chỉ chứa lịch trước
7/10/2026 (từ thời lịch còn nằm chung một trang). Từ nay không thêm vào đó; nếu thấy trang tổng quan
còn sót bảng ngày kiểu cũ thì chuyển nguyên văn sang trang tuần tương ứng.

### 5. Ghi log

Thêm 1 mục vào [wiki/log.md](../../wiki/log.md) theo format chuẩn của vault (`## [YYYY-MM-DD]
loại | mô tả ngắn`, loại `production` cho lần chạy này), tóm tắt: chặng hiện tại, thay đổi chính
so với lần trước, câu hỏi đang chờ Duyên.

### 6. Báo lại Duyên

Trả lời ngắn gọn (không lặp lại toàn bộ bảng): tuần này ở chặng nào, còn bao nhiêu ngày tới mốc
thi gần nhất, có xung đột/việc phát sinh nào cần chú ý, và các câu hỏi đang chờ trả lời. Link tới
trang đã cập nhật.

## Nguyên tắc quan trọng

- **Mỗi ngày trong giai đoạn thi kỳ có 3 khối cố định (Duyên chốt 17/11/2026, bắt buộc trong mọi trang lịch tuần):** 30' chơi game/xem hoạt hình cùng bố mẹ (giải trí, không dùng để ôn; có thể kiêm Chia sẻ nếu Duyên xác nhận) · 15' Memohack · nhìn nến vài phút trước ngủ. *Lý do*: Duyên muốn não thư giãn trước ngủ và có thời gian chung cả nhà dù lịch ôn dày. Cách xếp: đóng mọi khối học **trước 21:00**; 21:00–21:30 game/hoạt hình, 21:30 Memohack, 21:45 nến, 22:00 giường; ngày Toán Bà T6 kết thúc 21:30 thì dời 30' game/hoạt hình lên buổi chiều, **không bỏ Memohack**. *Verify*: mở trang tuần, đếm đủ 7 ngày có dòng "Đóng ngày" với 3 khối này.
- **Khi thi Nói (Speaking) rơi trong tuần sắp tới và thứ tự gọi chưa biết**: coi như phải ôn xong từ tuần trước; xếp ≥5 lần Speaking (có ghi âm) và 1–2 mock đúng giờ trong tuần đó (17/11/2026: Duyên chốt). Present với cô Cathy có thể đóng vai mock Speaking Cam. Chiến lược trọn kỳ: skill `bit-chien-luoc-on-thi-ky`.
- **Mỗi ngày học có khối "Xem lại & tự kiểm tra" 15–20' (Duyên chốt 8/11/2026, bắt buộc trong mọi
  trang lịch tuần).** *Lý do*: các môn trên lớp (Cambridge Eng/Sci/Math, Toán VN, Tiếng Việt) rất dễ
  trôi khi tuần dồn PET/phỏng vấn/thi — giữ nhịp hằng ngày rẻ hơn học bù cuối tuần. Cách xếp: sau BTVN
  (16h–18h), mở vở/phiếu **của đúng ngày hôm đó**, Bit tự nói lại 3 ý chính + tự kiểm 3–5 câu, câu sai
  ghi sổ lỗi; CN ba mẹ rà sổ lỗi. Ngày taper/thi thì rút còn 10'. *Verify*: mở trang tuần vừa dựng,
  đếm đủ ngày học (T2–T6 + CN) có chữ "A" / "Xem lại" ở ô chiều hoặc tối; thiếu ngày nào thì bổ sung.
  Mẫu: [[bit-lich-tuan-2026-11-09]]. Khối này **không thay** cho game ôn tuần (game vẫn theo quy tắc
  24/9), mà là phần kiểm tra ngắn hằng ngày.
- **Khi Duyên đặt phỏng vấn DGS làm mục tiêu cao**: vẫn không drill/đọc thuộc — xếp mỗi ngày một cảnh
  trong kho chuyện thật (slot Chia sẻ + Present), Bit kể bằng lời mình, ba mẹ hỏi nối và ghi đúng lời.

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
- Nếu 1 nguồn tự nó có thay đổi lớn (VD: trường công bố lịch thi mới): với `bit-roadmap-on-luyen.md`
  thì cập nhật thẳng trước rồi chạy tiếp bước 4; với khung chuẩn thì **ra version mới** (4a), không
  edit bản cũ. Đừng chỉ vá vào trang tổng quan.

## Tác vụ định kỳ

Skill này được gọi tự động mỗi tối Chủ nhật qua scheduled task (xem cấu hình trong hệ thống lập
lịch của phiên làm việc) — không cần Duyên nhắc. Ngoài ra chạy bất cứ khi nào Duyên báo cập nhật
giữa tuần.
