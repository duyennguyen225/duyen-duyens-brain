---
name: up-english-ingest
description: Đọc bài UP English của Bit (lớp 5) theo buổi từ Drive vào wiki - kiến thức, nhận xét cô, điểm, link bài. Dùng khi on-tap gọi môn "up" hoặc Duyên nói "ingest Up Day N".
---

# Skill: up-english-ingest

Nguồn: mục `up` trong `production/tools/mon-hoc.json`. Cách đọc Drive: skill `drive-doc-ghi-nguon` (mục A).

## Các bước
1. Trong thư mục môn, chỉ mở thư mục con đúng buổi, tên dạng `DAY <N>_<ngày>`. Không đọc buổi ngoài phạm vi.
2. Sheet link bài, tab trong `tab`: lấy link đúng buổi. Đọc bằng export CSV; không thấy tab thì hỏi.
3. Mỗi buổi rút: kiến thức chính; BTVN cô dặn; nhận xét chung của lớp; nhận xét riêng Ngô Nhật Minh; điểm; link bài. Thiếu mục nào ghi "không thấy trong nguồn".
4. Ghi vào trang `wiki/cong-viec/bit-up-english-*-tien-do.md` hoặc `-on-tap.md` của đợt đó (mẫu: `bit-up-english-day15-23-on-tap.md`), thêm vào `index.md`.
5. Báo lại: số file đã đọc, file không đọc được, chỗ còn thiếu (đặc biệt phiếu điểm).

## Luật
Nhận xét cô chép nguyên văn. Đáp án cô không đánh dấu thì ghi "tự giải". Không chép tên, điểm của bạn khác.
