---
name: mathspace-ingest-buoi
description: Ingest dữ liệu một hoặc vài buổi học Toán MathSpace của Bit từ Drive (folder "Toán_MathSpace/<số>. CHUYÊN ĐỀ …/Buổi X + Buổi Y") vào vault, KIỂM tra folder có đúng cấu trúc 2 thư mục Duyên đã chốt không, rồi cập nhật wiki và (khi Duyên yêu cầu) dựng game. Dùng mỗi khi Duyên nói "ingest MathSpace buổi N", "tớ cập nhật dữ liệu trên lớp", hoặc khi thấy thư mục buổi mới trong Toán_MathSpace. Đúc 28/10/2026 từ lần ingest CĐ3 buổi 1+2.
---

# Skill: Ingest buổi học MathSpace của Bit

Duyên chốt 28/10/2026: **từ nay mọi buổi MathSpace đều theo cấu trúc dưới đây**. Việc của skill là *kiểm tra* cấu trúc ngay đầu phiên và báo lệch, để dữ liệu không bị thiếu mà không ai biết.

## 1. Cấu trúc kỳ vọng (checklist đối chiếu đầu phiên)

`G:\My Drive\Bit\Toán_MathSpace\<n>. CHUYÊN ĐỀ <n>_<TÊN> <tháng năm>\Buổi X + Buổi Y\`
1. **NỘI DUNG DẠY VÀ BÀI CHỮA TRÊN LỚP** — (a) ảnh *bài chữa cô viết trên bảng*; (b) ảnh *bài chữa mẫu trong vở của 1 bạn* (bút khác, cô chấm đỏ — không phải bài của Bit); (c) Doc **"NỘI DUNG NHẬN XÉT BUỔI HỌC"** (nội dung buổi + nhận xét + dặn dò/BTVN của cô); thường cả PDF đáp án giáo trình + phiếu cô phát.
2. **TÀI LIỆU CHỦ ĐỀ + BÀI TẬP VỀ NHÀ** — ảnh 3 nguồn: sách *Tài liệu chủ đề* (kiến thức mới), sách *Bài tập về nhà*, *Phiếu BTVN* (phiếu khởi động/thực hành), **kèm bài làm thật của Bit** và phần Bit sửa sau khi cô chữa.

Lần ingest đầu (CĐ3 B1+B2) đã gặp lệch, nên với mỗi lần mới phải tự hỏi và ghi lại: PDF đáp án nằm ở thư mục nào? Có Doc nhận xét cho **mỗi** buổi không? Ảnh phiếu có tên sai (ảnh "B1_Phiếu BTVN" thực là Phiếu khởi động)? Có buổi nào thiếu đáp án BTVN? Sách BTVN đã được Bit làm chưa (ảnh trống)? Ghi các lệch này vào trang tiến độ, **báo Duyên bằng 1–3 dòng**, đừng im lặng bỏ qua.

## 2. Cách đọc (theo skill `drive-doc-ghi-nguon`)
- Ảnh/PDF trong mount `G:\My Drive` → **copy vào `raw/mathspace-<cđ>/assets/{lop,btvn}/` và `pdf/`**, đọc bản cục bộ bằng Read (không tải ảnh qua connector).
- PDF → `pdftotext -enc UTF-8 -layout` (**bắt buộc `-enc UTF-8`**, mặc định ra rác font). Gdoc → `download_file_content` `text/plain` rồi đọc file kết quả. Nhận xét cô chép **nguyên văn** vào `raw/` (ghi chú nguồn có mẫu).
- Ảnh bài làm Bit: quy ước dấu cô — "Đ" khoanh đỏ = đúng; "S" gạch = sai; "Viết lại" = yêu cầu sửa; ghi rõ khi nét mờ, đừng khẳng định.

## 3. Cập nhật wiki (CLAUDE.md gốc: ingest → wiki → index → log → ban-giao)
Đủ 3 thứ: trang **kiến thức** (khai-niem: công thức, mẫu bài, lỗi Bit hay gặp), trang **tiến độ** (cong-viec: dòng thời gian, bài làm thật, việc còn mở, game), và cập nhật `bit-mathspace-tien-do.md` + `bit.md` hub + index + `log.md` + `ban-giao.md`. Mẫu: [[bit-mathspace-cd3-dien-tich-tam-giac-kien-thuc]], [[bit-mathspace-cd3-buoi-1-2-tien-do]].

## 4. Dựng game (khi Duyên yêu cầu) — mẫu `production/bit-mathspace-cd3/`
Theo `game-hoa-bai-hoc` + BitKit. Yêu cầu Duyên đã chốt cho dòng MathSpace (28/10): chặng theo buổi + chặng nâng cao; **kiểm tra lý thuyết**; **tự luận có đáp án chi tiết và barem từng bước** lấy từ bài chữa của cô + sách (đó là thước chấm chính xác nhất); **commit điểm**: sau khi hiện đáp án cho nhập/nhập lại điểm; ghi **tổng điểm mỗi lượt làm**; mỗi bài hoàn thành ghi nhận **một Châu Ngọc**. Tái dùng: copy `index.html` + `tools/real-test.js` + `build-publish.py`, chỉ viết lại `data-cd3.js` (CHANGS/GEMS; helper `mc/fill/es/F`).
- Đáp án **không có trong nguồn** (BTVN chưa có đáp án, phiếu cô chưa trả) → AI tự giải, `src: "AI"` (hiện nhãn cam), kiểm bằng phép tính, đối chiếu khi cô gửi đáp án.
- Điền đáp án: **sai đơn vị = sai** (lý do: cô nhận xét «nhầm đơn vị» cả hai buổi).
- Châu Ngọc: vault tự tặng 7 huy hiệu (Duyên chốt 28/10: không cần khung Vietwise); gọi `Sound.setTrack("quest")` cho nhạc nền; phiếu khởi động/phiếu thực hành cũng đưa thành một chặng riêng "Khởi động & luyện thêm" (mẫu `b1k`).

## 5. Verify trước khi báo xong (bắt buộc)
- `node tools/real-test.js 400` trong thư mục game: phải **không FAIL**, log trống; chạy lại sau MỌI lần sửa dữ liệu (đã bắt được hình thiếu cạnh).
- Tổng barem mỗi tự luận = điểm tối đa (script kiểm trong phiên 28/10: lệnh node ở log), mọi điểm trong `L/D/S` của hình tồn tại.
- `Artifact list` scope files: đủ `index.html`, `data-cd3.js`, `bit-game-kit.js`.
- Cập nhật hash commit vào `ban-giao.md` bằng skill `dong-phien-ban-giao`.

## 6. Bổ sung 17/11/2026 (buổi 3–4 + tăng cường) — vì sao và làm gì
- **Folder có thể lệch hơn lần đầu**: 2 folder `Buổi 3_Tăng Cường_…`, `Buổi 4_…` là *phẳng*, không có Doc nhận xét cô, buổi 4 chỉ có ảnh vở iPad của Bit (không ảnh bảng). Đừng giả định "9 ảnh" = bảng cô: mở ảnh, xem tiêu đề/ngày máy rồi phân loại; ghi lệch vào raw + báo Duyên. Bài Bit chép theo cô online ≠ bài Bit tự giải — ghi «khả năng chép», đừng khẳng định.
- **[ĐÃ BỊ THAY 26/11 — xem mục 8] ~~Thêm buổi vào game cũ = module dữ liệu mới~~** (`data-cd3-b34.js` nạp sau `data-cd3.js`, `CHANGS.push` + tự gán id) — không đụng 4 chặng đã chạy. Sau đó: `tools/check-data.js` (đã gom cả 2 file), thêm id chặng vào danh sách vòng lặp + số cổng ở `tools/real-test.js`, rồi publish **cùng URL** (đọc artifact trước; `files` chỉ gửi file mới).
- **Cấu trúc chặng Duyên chốt 17/11**: chặng đầu mỗi mảng = *làm lại y hệt đề cũ* (nguồn MathX, nhãn xanh); chặng sau = *đề mới cùng dạng* (nhãn cam «AI», kiểm bằng `tools/verify-b34.js` — tính diện tích bằng tọa độ cho bài hình, không chỉ tin phép chia phân số). Mỗi chặng ≤ 20 câu.
- Đề chữ dựng lại từ lời giải (hình gốc không đọc được) → ghi rõ trong `why`/`ref` và trang tiến độ.


## 7. Bổ sung 26/11/2026 (buổi 5 hình tròn) — vì sao và làm gì
- **Kiểu câu `gd` (giải theo bước — «cô dẫn dắt»)** trong `data-cd3-b5.js`: dùng cho mọi bài tính nhiều bước khi Duyên muốn Bit học **cách làm đúng + trình bày đúng**. Mỗi bước = `say` (câu lời giải *nguyên văn kiểu cô/sách*: «Bán kính hình tròn là:») + `expr` (phép tính) + `n`/`u` (kết quả, đơn vị) + `hint` (công thức) + `trap` (lỗi thật của Bit, chỉ hiện khi gõ sai). `lvl 1` = có gợi ý, `lvl 2` = không gợi ý. **Thứ tự chặng**: «cô cầm tay» (lvl 1, đề cũ y hệt) → «tự trình bày» (lvl 2) → đề mới nhắm lỗi thật. Lấy `trap` từ **bài Bit làm thật** (ảnh sách), không bịa.
- **PDF in làm bổ là chức năng sẵn của game**: mỗi chặng có 2 nút (phiếu làm bài + đáp án cho bố mẹ). Nguồn sinh: `node tools/make-pdf.js [id…]` → `pdf/<id>-de.pdf`, `-da.pdf` (Chrome headless, chế độ `index.html?print=<id>[&ans=1]`). **Mỗi lần thêm/sửa chặng: chạy lại make-pdf + publish kèm `files: {"pdf/…": …}`**, và khai `capabilities: {downloads: true}` (nút tải dùng `claude.use("downloads")`, lùi về link thường nếu không có). **Verify**: đọc ảnh PDF thật (`pdftoppm -r 70`) — lần đầu hình SVG không hiện vì thiếu `width`.
- **Lỗi tên trường đáp số**: `fill` phải lưu đáp số ở **`v`** (không phải `n`; `n` bị gán số thứ tự câu ở dòng cuối file dữ liệu). Từng khiến game cũ chấm «điền» theo số thứ tự câu mà `real-test` không bắt được (nó tự so với chính trường đó). Lý do đúc vào đây: bước verify phải **so với nguồn độc lập** — `tools/verify-b5.js` tính lại biểu thức/đáp số bằng máy, đừng chỉ test vòng tròn.
- **In số**: đáp số/bước giải dùng `num()` (đủ chữ số), không dùng `fmt()` (làm tròn 2 chữ số: 3,7994 → 3,8).
- Hình tròn: figure hỗ trợ SVG thô `X` (token `$F` tô, `$L` nét, `$D` nét đứt; dùng `fill-rule="evenodd"` để khoét hình).

## 8. QUY TẮC (Duyên chốt 26/11/2026): mỗi đợt dữ liệu mới = GAME MỚI, không nối vào game cũ
Mục 6 và 7 ở trên từng nối buổi 3–5 vào «Tinh Vân Tam Giác» (13 cổng). Duyên phản hồi: game cũ Bit có thể đã chơi và có kết quả; nối thêm làm game **dài mãi, chơi không xong thì chán**. Hệ quả: **buổi/chủ đề mới → tạo Artifact game mới** (tên riêng, link riêng, localStorage key riêng, ≤ ~4 chặng), copy khung từ `production/bit-mathspace-cd3/` (index.html, tools, make-pdf — dùng lại được nguyên) và chỉ viết data mới; **không `publish` đè lên URL game cũ**, không sửa dữ liệu game cũ trừ sửa lỗi. Nếu thấy mình sắp thêm chặng vào game đã publish → dừng, tạo game mới. Verify: danh sách game cũ trong `artifacts.json` không đổi số chặng; game mới có dòng riêng. Ngoại lệ duy nhất: sửa lỗi nghiêm trọng của game cũ (như lỗi đáp số `v`/`n`) — nói rõ với Duyên.
