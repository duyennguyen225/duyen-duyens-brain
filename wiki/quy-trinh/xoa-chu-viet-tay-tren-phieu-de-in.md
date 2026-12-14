# Xoá chữ viết tay trên ảnh phiếu bài để in làm lại

Nhu cầu (Duyên, 8/12/2026): có ảnh chụp phiếu đã làm của Bit/Bool, muốn có bản trắng ghép PDF để in.

## Chọn cách
1. **Gemini** — Duyên đã dùng và thấy ổn: đưa từng ảnh, yêu cầu xoá chữ viết tay, bút chì, dấu chấm của cô, giữ nguyên chữ in và hình; rồi ghép PDF.
2. **Script trong vault** — `python production/tools/xoa-chu-viet-tay.py ra.pdf anh1.jpg anh2.jpg`. Xoá được bút chì và mực màu; không xoá được mực đen; nền xám in sẵn bị nhạt; còn vài vệt mờ.
3. **Không cần xoá** — ghép thẳng ảnh gốc thành PDF, một bước, rẻ nhất.

Ảnh phiếu và PDF kết quả có tên con: để ngoài git (bản 8/12 ở `D:\\Bool\\`).
