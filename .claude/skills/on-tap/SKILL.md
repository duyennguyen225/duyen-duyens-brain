---
name: on-tap
description: Lệnh ôn tập chung cho Bit, Bool. Dùng khi Duyên gõ "/on-tap <môn> <phạm vi>" hoặc nói "ôn <môn> buổi/tuần N cho Bit/Bool" (ví dụ "/on-tap up 23", "/on-tap mathx 5-6 thi 10/1 game", "/on-tap up 23 gấp", "/on-tap up dò"). Ra lộ trình ôn, Google Sheet, game khi được yêu cầu.
---

# Skill: on-tap

`/on-tap <môn> <phạm vi> [thi <ngày>] [game | gấp | dò] [link nguồn thêm]`

Mã môn và nguồn nằm ở `production/tools/mon-hoc.json`. Đọc file đó trước, không lục Drive.

## Tiết kiệm token
- Chỉ đọc: `mon-hoc.json`, skill ingest của môn đó, trang wiki tiến độ mới nhất của môn (tìm bằng tên file).
- Không đọc cả `ban-giao.md`, `log.md`, hay skill `game-hoa-bai-hoc` (chỉ mở khi khung game có sẵn không đủ).
- Chỉ mở file Drive thuộc đúng phạm vi. Buổi đã có trong wiki thì dùng wiki, không đọc lại Drive.

## Các bước
1. Báo 1 dòng: môn, phạm vi, thư mục, số file sắp đọc. Thiếu mã môn hoặc phạm vi, môn `da_xac_nhan: false`, hay không thấy file: dừng và hỏi.
2. Ingest bằng skill ghi ở `ingest`. `ingest: null` (chưa có skill): đọc theo `drive-doc-ghi-nguon`, rồi đề xuất tạo skill.
3. Gửi lộ trình nháp ngắn: số ngày, mỗi ngày học gì, làm bài nào (kèm link), bao nhiêu phút, cách đo tiến bộ. **Chờ Duyên duyệt.**
4. Duyệt xong: tạo Google Sheet trong thư mục môn (Drive `create_file`, `textContent` CSV tiếng Việt, không emoji), đọc lại kiểm dấu và link.
5. Chỉ làm game khi có chữ `game` hoặc Duyên yêu cầu: game MỚI, copy khung `production/bit-english-on5buoi/` (Bool: theo `bool-ingest-tuan`), viết dữ liệu mới, đổi tên game, ngày và `KEY`, chạy test rồi publish.
6. Ghi 1 mục `wiki/log.md`, cập nhật trang tiến độ, commit, gộp `master`, push.

## Chế độ
- Không có cờ: chạy bước 1-4, 6.
- `gấp`: không chờ duyệt ở bước 3; 1-2 buổi ôn; game 1 chặng. Vẫn kiểm nguồn.
- `dò`: chỉ liệt kê file mới so với wiki, không đọc nội dung, không tạo gì. Hỏi Duyên muốn làm môn nào.

## Luật
- Không bịa đáp án, điểm, nhận xét. Đáp án tự giải phải ghi nhãn "tự giải".
- Không sửa file gốc của cô hay `raw/`. Không chép tên bạn cùng lớp. Không gửi tin, không chia sẻ file.
