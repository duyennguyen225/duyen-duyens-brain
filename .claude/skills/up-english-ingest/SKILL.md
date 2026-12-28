---
name: up-english-ingest
description: Đọc bài một hoặc vài Day của lớp UP English (Bit, lớp 5) từ Drive vào vault - phiếu, đáp án cô, notes, ảnh nhận xét, link bài luyện. Skill on-tap gọi khi môn là up; dùng riêng khi Duyên nói "ingest UP Day N".
---

# Đọc bài UP English

Nguồn: `G:\My Drive\Bit\UP English_Lớp 5\DAY NN_ddmmyyyy\` và Sheet "Up_Tổng Hợp", tab "Pratice Test" (link bài luyện cô gửi). Lấy danh sách và chữ PDF bằng `do-bai-moi.py up NN --chu <thư mục>`.

## Đọc gì, theo thứ tự
1. **Ảnh .jpg tên số dài**: xem trước (thường là tin nhắn, nhận xét hoặc notes của cô). Tách rõ nhận xét **chung cả lớp** và nhận xét **riêng Bit**; không gán nhận xét chung cho Bit.
2. **Notes, Phiếu ôn tập**: kiến thức chính của buổi.
3. **Đáp án**: thước chấm. PDF không đánh dấu đáp án rõ thì xem trang ảnh.
4. **Phiếu BTVN, đề thi thử**: dạng bài, số câu. mp3 chỉ ghi tên file ứng với đề nào.
5. **Sheet link**: chỉ dòng mới so với wiki. Kiểm đáp án từng link trước khi giao Bit. Không thấy tab thì hỏi.

## Bẫy đã gặp
- **Lớp có 1 bạn khác trùng tên với Bit, khác họ**: chỉ gán nhận xét cho Bit khi đúng cả họ (họ của bố). Ảnh chỉ ghi tên không họ thì để «chưa rõ bạn nào». Không chép tên các bạn khác vào vault.
- Thư mục Day N chứa cả file của Day N-1 (đáp án BTVN buổi trước, "Day 21 Chữa BTVN" nằm trong Day 22): xếp theo **tên trong file**, không theo thư mục.
- File trùng "(1)" do tải 2 lần: script đã bỏ.
- Link cô gửi có thể sai đáp án: Rewrite 3 câu 20 chấm đúng "hardly anybody" cho câu gốc "Nobody". Gõ thiếu dấu nháy (dont) bị chấm sai.
- "Day" của lớp khác "buổi ôn ở nhà": trong lộ trình gọi là **Buổi 1, 2…** kèm ngày thật.
- Kết quả trên link của cô chỉ lưu ở máy làm bài: phải xin Duyên điểm.

## Ghi vào vault
- `raw/bit/<ngày>-up-english-day<NN>-drive-snapshot.md`: tên file, nhận xét cô (bỏ tên các bạn khác), đáp án cần dùng.
- Trang `wiki/cong-viec/bit-up-english-day…`: điểm đã biết, lỗi thật, việc còn mở; thêm vào `wiki/bit.md` và index. Trang gần nhất: `bit-up-english-day15-23-on-tap.md`.

## Verify
Mục nào thiếu (điểm, nhận xét, BTVN) ghi «không thấy trong nguồn»; đáp án cô không đánh dấu thì ghi «tự giải». Số câu trong đáp án = số câu trong phiếu. Mỗi lỗi ghi cho Bit chỉ ra được nguồn (ảnh, file nào). Thấy dấu tiếng Việt trong file chữ.
