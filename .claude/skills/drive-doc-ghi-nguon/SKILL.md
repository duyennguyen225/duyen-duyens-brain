---
name: drive-doc-ghi-nguon
description: Đọc nguyên văn nguồn từ Google Drive (Sheet/Doc) vào vault và ghi/kiểm tra file lên Drive mà không bị cắt chữ, mất dấu, hỏng link. Dùng mỗi khi ingest nguồn từ Drive (Sheet luận DGS, Sheet tổng hợp, Doc của Bit/Bool/Gen), khi cần chấm/trích dẫn nguyên văn, hoặc khi tạo/sửa Sheet-Doc cho Bit/Bool. Gom từ 5+ phiên (26/9–8/10/2026) từng vấp riêng lẻ.
---

# Skill: Đọc & ghi Drive an toàn (nguồn → `raw/`)

Lý do tồn tại: các mẹo này trước đây nằm rải ở `bit.md`, skill `game-hoa-bai-hoc`, `bit-luan-dgs` và log — mỗi phiên lại phải dò lại, và đã có phiên **chấm bài từ bản đọc bị cắt**. Skill này là bản gom một chỗ.

## A. Đọc (ingest) — chọn đường theo thứ tự

1. **Mount cục bộ `G:\My Drive`** (chỉ cho tài khoản công ty; `G:\My Drive\Bit\` = folder "Bit"). Ổn định nhất, nhưng Sheet/Doc native chỉ là file trỏ → không đọc được nội dung. Dùng cho PDF, docx, ảnh, md.
2. **Connector MCP Google Drive** (`mcp__claude_ai_Google_Drive__*`, cần ToolSearch tải schema trước). Với Sheet/Doc:
   - `read_file_content` **chỉ trả bản rút gọn, từng ô bị cắt** → KHÔNG dùng để chấm, trích dẫn hay snapshot.
   - Dùng `download_file_content` + `exportMimeType`: `text/csv` (Sheet — chỉ **tab đầu**), `text/html` (Doc, soi được thẻ `<a href`), → kết quả là **base64**; lưu ra file trong scratchpad rồi giải mã bằng Python (`base64.b64decode(...)`, đọc CSV bằng module `csv`). Đừng gõ lại chuỗi base64 bằng tay.
   - Sheet nhiều tab: CSV chỉ ra tab đầu → nếu cần tab khác, hỏi Duyên đưa tab đó lên đầu/tách file, hoặc dùng Composio (đường 3).
3. **Composio** (`config/composio.py`, `execute_tool(...)`) khi connector lỗi "session expired" (đừng reconnect lặp), hoặc cần ghi vào Sheet gốc. **Gen** dùng entity riêng `duyen-personal-drive` (tài khoản `ngohoangthanhp2@gmail.com`) — xem [wiki/gen.md](../../../wiki/gen.md). Không xoá `config/`, `.env`, `requirements.txt`.

**PDF đọc qua mount cục bộ (bổ sung 29/10/2026, ingest Up English Day 15-16)** — lý do: lần đầu chạy `pdftotext -layout` mặc định trên Windows ra chữ **mất dấu tiếng Việt** (Read báo "not valid UTF-8", toàn "�"), suýt chép nguồn hỏng vào raw:
- Luôn thêm **`-enc UTF-8`** (`pdftotext -enc UTF-8 -layout file.pdf out.txt`), rồi đọc `out.txt` bằng Read. Kiểm bằng cách thấy dấu (ví dụ "Lý thuyết", "bị đuổi việc") trước khi dùng.
- PDF **scan/ảnh** (ít chữ so với số trang: vài trăm byte cho 12 trang): `pdfimages -list` rồi `pdfimages -png file.pdf <thư-mục>/i` để lấy ảnh nhúng nguyên độ phân giải, **Read từng ảnh** (đọc đáp án bảng/chữ viết) — rõ hơn nhiều so với `pdftoppm` hạ độ phân giải. Ảnh JPG nhận xét của cô: Read trực tiếp.
- Mọi phần chép từ ảnh vào raw phải ghi nhãn "chép từ ảnh" ở raw và đối chiếu lại số lượng (vd 35 câu, 12 trang) trước khi coi là đủ.
- Bản trích text có thể mất **hình** (ma trận, tranh chọn đáp án): `pdfimages -f <trang> -l <trang>` lấy ảnh rồi mô tả bằng chữ trong raw.

**PPTX và ghi file có dấu nháy (bổ sung 1/11/2026, ingest Văn Next Nobel buổi 16)** — lý do: lần đầu bóc pptx bằng `python -I -c` in thẳng ra Windows bị `UnicodeEncodeError` (cp1252), và một heredoc bash ghi file chứa chữ `'` lẫn tiếng Việt báo "unexpected EOF" nên **không file nào được ghi mà không báo lỗi rõ**:
- pptx = zip: `zipfile` đọc `ppt/slides/slideN.xml`, gom `<a:t>` theo `<a:p>`, **ghi ra file UTF-8** (`io.open(..., encoding='utf8')`) rồi Read, đừng `print` ra console; ảnh nhúng ở `ppt/media/`, đối chiếu `ppt/slides/_rels/slideN.xml.rels` để biết ảnh thuộc slide nào (slide ảnh SGK không có chữ trong XML).
- PDF bảng 2 cột (Hồ Gươm/Hồ Tây): `pdftotext -layout` **xáo thứ tự ô** → luôn `pdftoppm -r 80 -png` rồi Read ảnh để đối chiếu trước khi chép vào raw.
- Ghi file raw/wiki dài có dấu nháy: dùng công cụ **Write**, đừng heredoc trong Bash. **Verify**: `ls` thư mục đích thấy file mới trước khi coi là đã ghi.

**Ảnh phiếu chụp tay có chấm đỏ + PDF sách Cambridge (bổ sung 2/11/2026, ingest Bool Math tuần 6-7-8; quy trình đầy đủ ở skill `bool-ingest-tuan`)** — lý do: phiếu chụp xoay 90°, nhiều tuần lẫn một folder, sách PDF 66-91MB, và bản text sách lẫn watermark "SAMPLE":
- Ảnh phiếu Read thẳng được dù xoay; ghi riêng **chữ học sinh viết** và **dấu cô** (✓/✗/"−0.5 no unit"/"Do it again"/mực tím sửa); số điểm ở ô góc. Tuần lấy từ tiêu đề trong phiếu, không từ tên file.
- PDF **dưới 100MB** đọc được bằng `pdftotext -enc UTF-8 -layout` ra file trong scratchpad; tìm trang: vòng `for p in $(seq A B); do pdftotext -f $p -l $p file.pdf - | grep -c "<tiêu đề mục>"`; trang có hình → `pdftoppm -f N -l N -r 60 -png` rồi Read (hình khối chục/thước/tranh chọn đáp án bị mất khi trích text). Sách mẫu **không in đáp án**: đáp án vault suy ra phải ghi nhãn.
- Chép số liệu vault suy (vd số vạch tally không rõ) từ các đáp số cô đã chấm đúng, ghi nhãn "suy", không tự khẳng định.
- Sửa file raw dài có dấu nháy: `python -I - <<'EOF'` đọc/ghi UTF-8 chạy tốt trong Bash (khác heredoc ghi file trực tiếp); verify bằng `grep -n`.

Chi tiết 3 đường: [wiki/bit.md](../../../wiki/bit.md) mục "Nguồn Drive".

### Snapshot vào `raw/`
- Tên `raw/<chủ-đề>/<YYYY-MM-DD>-<mô-tả>-drive-snapshot.md`; đầu file ghi: id file, tên, tab, giờ sửa cuối (nếu biết), đường đọc đã dùng. `raw/` chỉ thêm, **không sửa/xoá**; nguồn sai → ghi chú ở wiki.
- Bài mới nhất Duyên/Bit viết trong chat mà **chưa lên Sheet** thì không lấy được từ Sheet → hỏi Duyên dán, và ghi rõ khi chấm "bản Sheet X giờ Y" vs "bản dán".
- Sau ingest: cập nhật trang wiki liên quan → `index.md` → `log.md` (CLAUDE.md gốc).

### Quét folder & giao agent đọc (bổ sung 15/10/2026)
- **Quét folder phải đệ quy vào mọi folder con** và so `modifiedTime` với lần ingest trước. Lý do: 15/10 agent liệt kê folder "1.DGS" nhưng bỏ qua folder con "Tổng hợp Note đề năm 2025" (6 ảnh Duyên tải lên 13/10, chưa từng ingest). Query đúng: `parentId = '<id folder con>'`, có phân trang `pageToken`.
- **Ảnh/file nằm trong `G:\My Drive` thì đọc bản cục bộ** (copy vào `raw/<chủ-đề>/assets/` rồi Read ảnh) — không tải qua connector, vì base64 của ảnh vài trăm KB làm nổ context.
- **Agent tải nguyên văn thì được, nhưng trích dẫn đưa vào wiki phải do phiên chính tự đọc từ file nguyên văn** (vd `sed -n` đúng các dòng). Lý do: 15/10 bản trích của agent Haiku có chỗ diễn giải thành "nguyên văn" và suy luận quá đà ("không khó nhưng không làm được" → "yêu cầu tư duy cao"). **Verify**: mỗi trích dẫn trong wiki có số dòng trong file `raw/` và khớp chữ khi grep.

### Ảnh HEIC từ iPhone (bổ sung 12/12/2026, Duyên chốt)
- **Trước khi chuyển đổi, tìm folder PNG có sẵn** cạnh folder gốc (tên dạng `PNG - <tên folder gốc> (đã chuyển từ HEIC)`). Có rồi thì dùng luôn, không chuyển lại. Lý do: Duyên yêu cầu "lưu PNG thành folder trên Drive để lần sau không cần convert nữa".
- Chưa có thì: chép HEIC từ `G:\My Drive` về một folder làm việc trên **ổ D:** (đọc qua G: cần cache ổ C:, mà ổ C: từng đầy chỉ còn 0,19 GB, gây lỗi ENOSPC); chuyển bằng `pillow_heif` + `ImageOps.exif_transpose`, PNG cạnh dài tối đa 2000px; đặt tên `IMG_xxxx - <thành tích> - <tên giải không dấu>.png`; tải lên folder PNG mới bằng `create_file` với tham chiếu `sha256:<hash>:<đường dẫn>` (không dán base64).
- Folder tải lên Drive thường có ảnh trùng (cùng tên + cùng dung lượng): lọc trùng trước khi chuyển. **Verify**: số file PNG trên Drive = số ảnh khác nhau.

## B. Ghi lên Drive (chỉ khi thật sự cần)

- Không có tool sửa nội dung Sheet đã tồn tại → "cập nhật" = tạo mới + trash cũ (ID đổi, mất chỉnh tay của Duyên). Vì vậy Sheet chỉ cho dữ liệu ít đổi (danh sách link); dữ liệu hay thêm dòng đặt trong vault.
- Bảng: `textContent` + `contentMimeType: text/csv` (Drive tự convert; `=HYPERLINK()` vẫn thành công thức). Không dùng `base64Content` .xlsx gõ tay. **Không emoji** trong nội dung.
- Mất dấu tiếng Việt sau `create_file` (đã gặp 27/9): trash và tạo lại y hệt, đừng đoán sửa từng ký tự.
- Không đụng mật khẩu/token của Duyên.

## C. Verify (bắt buộc — lý do: `read_file_content` từng báo link "hỏng" khi đúng, và ngược lại)

Sau mỗi lần ghi, `download_file_content` lại (`text/csv` cho Sheet: ô công thức phải ra **giá trị đã tính**; `text/html` cho Doc: soi `<a href`), giải mã, đọc. Chỉ báo "xong" sau bước này. Sau mỗi lần đọc để chấm: tự hỏi "đây là nguyên văn hay bản cắt?" — nếu bản cắt, làm lại bằng đường download.
