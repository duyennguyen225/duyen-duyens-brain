# Quy trình lên lịch, đặt mục tiêu & reflection (Bit)

Duyên đặt vấn đề: TKB trên Drive rất chi tiết nhưng "rối rắm mỗi khi có thay đổi lịch trình hoặc
cần bổ sung". Thay vì chỉ dọn lại 1 lần rồi lại rối tiếp, quy trình này là cách vận hành lặp lại
được: cung cấp thông tin → verify lịch trình → đặt mục tiêu ngày/tuần → reflection
ngày/tuần/tháng. Áp dụng cùng với [[bit-tkb-tuan-chuan]] (khung TKB chuẩn) và
[[bit-ke-hoach-thi-lop-6-clc]] (roadmap ôn thi theo giai đoạn, khi đã dựng).

**Từ 2026-09-14, quy trình này được tự động hoá một phần** qua skill `bit-lich-trinh`
(`.claude/skills/bit-lich-trinh/SKILL.md`): skill tự chạy các bước 2-4 bên dưới, tự sinh/cập nhật
trang sống duy nhất [[bit-thoi-gian-bieu-hien-tai]] mỗi tối Chủ nhật và mỗi khi Duyên báo việc phát
sinh — không cần Duyên tự dò 3 nguồn hay tự viết lại bảng tay. Xem [[bit-roadmap-on-luyen]] cho
phần "giai đoạn ôn thi" (chặng thi) mà bước Verify dùng làm nguồn thứ 3.

## Vòng lặp vận hành

```
Duyên cung cấp thông tin  →  Verify lịch trình  →  Đặt mục tiêu tuần/ngày  →  Sống theo lịch
        ↑                                                                          |
        └──────────────────  Reflection (ngày/tuần/tháng)  ←───────────────────────┘
```

### Bước 1 — Cung cấp thông tin

Khi có thay đổi (lịch mới của một môn, nghỉ học đột xuất, thêm/bớt lớp, kết quả thi thử mới...),
Duyên chỉ cần nói hoặc thả file vào Drive folder "Bit" — không cần tự sửa TKB tổng. AI cập nhật
vào bản chuẩn.

### Bước 2 — Verify lịch trình

Trước khi chốt mục tiêu tuần, đối chiếu 3 nguồn:
1. Khung cố định ([[bit-tkb-tuan-chuan]] mục 1) — năng khiếu, giờ ăn/ngủ, giờ ở trường.
2. Lịch mốc thi ([[bit-tkb-tuan-chuan]] mục 2) — có kỳ thi/sự kiện nào rơi vào tuần này không.
3. Chặng thi hiện tại ([[bit-roadmap-on-luyen]] — 8 chặng neo theo mốc thi thật, kèm mức dồn sức
   1-5) — môn nào đang là ưu tiên của chặng.

Phát hiện xung đột (VD: 2 hoạt động cùng giờ, lịch thi trùng buổi năng khiếu) ngay ở bước này,
trước khi đặt mục tiêu — tránh tình trạng lên mục tiêu xong mới phát hiện không có thời gian làm.

### Bước 3 — Đặt mục tiêu tuần → ngày

- **Mục tiêu tuần**: chọn tối đa 2-3 trọng tâm (VD: "hoàn thành chuyên đề X môn Toán", "luyện 2
  đề Văn cảm thụ"), gắn với giai đoạn ôn thi và các khung giờ trống còn lại sau khi trừ đi năng
  khiếu cố định.
- **Mục tiêu ngày**: chia nhỏ mục tiêu tuần thành việc cụ thể cho từng buổi tối/cuối tuần, đặt
  vào đúng khung giờ trống đã xác định ở bước 2 — không chồng lên năng khiếu cố định.

### Bước 4 — Reflection

| Nhịp độ | Khi nào | Nội dung |
|---|---|---|
| Ngày | Cuối mỗi ngày (có thể lồng vào slot "Chia sẻ" 22h-23h sẵn có trong TKB) | Hôm nay làm được gì so với mục tiêu ngày? Cái gì khiến con hào hứng/chán nản (đối chiếu thế mạnh cách học ở [[bit]])? Có cần điều chỉnh gì cho ngày mai không? |
| Tuần | Cuối tuần (Chủ nhật) | Mục tiêu tuần đạt bao nhiêu %? Môn nào đang đuối cần tuần sau ưu tiên hơn? Lịch tuần sau có sự kiện gì cần verify trước (quay lại bước 2)? |
| Tháng | Cuối mỗi tháng | So sánh với [[bit-roadmap-on-luyen]] — có đang đúng tiến độ của chặng hiện tại không? Có kết quả thi thử mới nào cần cập nhật vào hồ sơ học lực không (xem [[bit-ke-hoach-thi-lop-6-clc]] mục 2)? |

## Nguyên tắc khi áp dụng

- Không đặt mục tiêu ngày/tuần trước khi verify — đây là nguyên nhân chính gây "rối" trong TKB cũ
  (lịch mới chồng lên lịch cũ mà không kiểm tra trước).
- Mục tiêu nên bám điểm mạnh cách học của Bit (hình ảnh/âm thanh/thực hành, có target/áp lực vừa
  phải) thay vì chỉ nhồi khối lượng bài tập — xem phần "Thế mạnh" trong
  [[bit-ke-hoach-thi-lop-6-clc]].
- Reflection ngày nên ngắn (vài câu), không biến thành áp lực thêm cho con — mục đích là bắt kịp
  thay đổi sớm, không phải chấm điểm mỗi ngày.

Xem thêm: [hub Bit](../bit.md).
