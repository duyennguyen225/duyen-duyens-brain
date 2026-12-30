---
name: on-tap
description: Chạy một đợt ôn tập cho Bit hoặc Bool theo lệnh ngắn "on-tap <môn> [phạm vi] [thi ngày] [game|gấp|dò] [nguồn link]". Dùng khi Duyên gõ /on-tap, nhắn "on-tap up 23", "ôn UP Day 23", "dò bài mới", "GẤP: UP, thi mai, Day 22-23". Môn - up, mathx, van, bit-truong, bool.
---

# on-tap: 1 lệnh, 1 đợt ôn

Lệnh: `on-tap <môn> [phạm vi] [thi <ngày>] [kiểu] [nguồn <link>]`. Chỉ môn bắt buộc; thiếu hoặc mơ hồ thì hỏi 1 câu. `on-tap dò` = mọi môn.

| Kiểu | Làm | Dừng ở |
|---|---|---|
| `dò` | Bước 1 | Báo số file mới |
| (trống) | Bước 1–3 | **Lộ trình nháp, chờ Duyên duyệt**; duyệt rồi mới làm bước 4–5 |
| `game` | Bước 1, 2, 4 (1 chặng 15–20 câu), ghi wiki | Gửi link game |
| `gấp` | Bước 1–4: lộ trình 1–2 buổi, game 1 chặng; không chờ duyệt | Gửi bài cho con trước, bước 5 làm bù |

## Bước
1. **Dò**: `python -I production/tools/do-bai-moi.py <môn|tatca> [22-23] [--chu <scratchpad>/chu]`. Báo 1 dòng: thư mục nào, bao nhiêu file. Script báo `DỪNG` thì hỏi Duyên, không tìm chỗ khác. Nguồn từng môn ở `production/tools/mon-hoc.json`; môn `da_xac_nhan: false` thì hỏi Duyên nguồn đúng chưa trước khi đọc, đúng thì đổi thành `true`. Máy không có `G:` (chạy trên mây): dùng connector Drive với `drive_id`; môn chưa có `drive_id` thì nói cần mở máy.
2. **Đọc**: mở skill ở trường `skill` của môn, chỉ phần đọc nguồn. Đọc file `.txt` đã tách; chỉ xem ảnh khi script ghi SCAN hoặc là ảnh nhận xét, bài làm. Bài các buổi trước lấy từ trang wiki của môn (tìm bằng `grep`), không đọc lại nguồn.
   **Phạm vi trên 3 buổi**: xem wiki và `raw/` đã có buổi nào trước (script thêm `--chu` chỉ cho buổi thiếu); buổi đã có thì chỉ dùng wiki, buổi thiếu mới đọc nguồn. Lý do: `up 1-14` là 84 file, trong khi vault đã có Day 1–11.
3. **Lộ trình nháp** (trong chat): bảng `Buổi | Ngày thật | Phút | Nội dung và cách ôn | Tài liệu, link | Mốc đạt`. Kèm: lỗi thật của con và nguồn của từng lỗi; điểm chưa có thì ghi "chưa có". Có ngày thi thì buổi cuối trước ngày thi, nhẹ. Đối chiếu lộ trình đang chạy trong wiki, trùng ngày thì nêu cho Duyên chọn. Ghi rõ đợt này **có hay không có game**, Duyên duyệt thế nào làm thế đó.
4. **Game**: skill `game-hoa-bai-hoc`, đọc riêng mục 6 và 8 (tìm bằng `grep -n "^### "`), dùng lại `khung_game` của môn, chỉ viết dữ liệu mới, đổi tên game, ngày và khoá lưu (`KEY`). Game mới, link mới, không sửa game cũ. Kiểm từng đáp án với đáp án cô; câu tự giải thì gắn nhãn. Mỗi đáp án ghi rõ kiến thức của buổi nào (Day, ngày, điểm ngữ pháp; Duyên yêu cầu 28/12/2026), chốt lượt có bảng đúng/sai theo buổi: dùng trường `kt` trong `production/bit-english-day1-14/gen.py`; kiểm bằng `tools/check-data.js`. Chạy bộ test của khung.
5. **Sheet và ghi lại**: Google Sheet mới trong thư mục môn (không sửa Sheet gốc, không emoji; tạo xong đọc lại kiểm dấu và link), trang wiki, rồi `do-bai-moi.py <môn> [phạm vi] --luu`, kết phiên bằng `dong-phien-ban-giao`.

## Không bỏ, kể cả khi gấp
Kiểm đáp án · đúng thư mục môn · không đoán điểm · không sửa `raw/` cũ, game cũ, Sheet gốc · không chép tên bạn cùng lớp · không gửi tin, không chia sẻ file.

## Nút tải PDF trong game
Artifact không cho nhúng PDF. Dùng lại `production/bit-khoa-hoc-ck1/print-pdf.js` và hàm `savePdf` trong `index.html`: PDF tạo trong trang từ cùng dữ liệu câu hỏi, đăng game xong phải khai báo quyền `downloads`. Người không đăng nhập Claude không tải được nên cần link Drive dự phòng (hỏi Duyên trước khi lưu). Kiểm: chạy `tools/pdf.js`, xem ảnh từng trang. Lý do: 28/12/2026 lần đầu ra trang trắng, mất ô Đ/S vì dùng chung một đối tượng.

## Chia sẻ game
Duyên muốn mọi **game** ở chế độ public (28/12/2026). Công cụ không đổi được quyền: gửi link kèm câu nhắc Duyên bấm Share, rồi kiểm bằng `list_artifacts` (`link_fails_for`). Vì ai có link cũng mở được, game không ghi họ tên thật, trường, lớp, điểm số của con. Lịch, lộ trình, tài liệu riêng không tính là game.

## Ghi game vào danh sách
Tạo game xong, làm ngay trong lượt đó: thêm dòng vào `production/danh-sach-artifact/artifacts.json`, chạy `gen.py`, xếp vào `production/build-ma-tran-game.py` rồi chạy (đợt ôn nhiều buổi: mục 13, ôn tổng), và hỏi Duyên trước khi cập nhật trang Bản Đồ Game vì trang đó public. Kiểm: mọi game trong `list_artifacts` đều có id trong `artifacts.json`. Lý do: 28/12/2026 sót 4 mục, hook không bắt được game chưa ghi vào `artifacts.json`.

## Bắt buộc: ghi vào Sheet danh sách game của Bit
Sau **mỗi đợt ôn tập hoặc game** của Bit (kể cả `gấp`, sửa game, có kết quả mới), làm ngay trong lượt đó: ghi vào Sheet [Game Ôn Tập - Bit_NEW](https://docs.google.com/spreadsheets/d/19LzAJ03FBiEzv5tzsyO_d9IbK9GaHECWckzfwKLydmU/edit), tab `Untitled`. Đây là danh sách chính duy nhất, **không tạo file danh sách mới**. Lý do: Duyên 30/12/2026, mỗi lần làm game lại sinh 1 file khác nhau.
- Tính cả **link bài luyện cô/trung tâm gửi** (artifact do người ngoài tạo, ví dụ tab `Pratice Test` của Sheet `Up_Tổng Hợp`): khi đọc nguồn thấy link mới thì thêm dòng, ghi `(link cô gửi)`. Lý do: 30/12/2026 sót 6 bài vì chỉ rà `artifacts.json`.
- Cột: STT | Tên Game | Môn | Tuần / Phạm vi | Nội dung chính (mô tả) | Ngày tạo | Kết quả | Ghi chú | Link. Game mới: thêm dòng cuối, STT kế tiếp. Game đã có (tra theo link): chỉ sửa dòng đó. Kết quả chỉ lấy số Duyên đưa (tab `Kết quả Game`), không đoán.
- Cách ghi: connector Drive không sửa được ô. Dùng connector Google Sheets nếu có, không thì Claude in Chrome. Không có cả hai thì nói rõ là chưa ghi và đưa sẵn dòng để dán.
- Gõ bằng Chrome: ký tự Tab không tự sang ô. Gõ mỗi ô cách nhau bằng phím Tab thật, hoặc gõ cả dòng với dấu `~` rồi Data > Split text to columns (Separator: Custom `~`).
- **Verify**: tải Sheet dạng xlsx, đối chiếu từng ô của dòng vừa ghi và xác nhận các dòng cũ không đổi.

## Giữ token thấp (lý do: `ban-giao.md` 112 KB, `game-hoa-bai-hoc` 52 KB, đo 28/12/2026)
- Không đọc cả 2 file trên; `grep` mã môn rồi đọc đúng đoạn. Không mở mp3/mp4, chỉ ghi tên.
- Không đọc ngoài phạm vi. Dưới 3 trang ảnh thì xem hết; nhiều hơn thì xem phần bài làm và nhận xét trước.
- Chạy trong Project: trả lời ngắn, lộ trình nằm trọn 1 tin.

## Thêm môn
Thêm 1 mục vào `mon-hoc.json` (tên, thư mục, `mau_buoi`, skill), chạy thử script với 1 buổi cũ, rồi mới viết skill đọc bài. `van` chưa có skill đọc bài: đọc `wiki/van-next-nobel.md`.

*Đúc 28/12/2026 từ lần ôn UP English Day 15–23. Quy trình cho người đọc: https://claude.ai/artifact/2QtznSp4xiYGeiievcbzXG*
