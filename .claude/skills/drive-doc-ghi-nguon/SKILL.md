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

Chi tiết 3 đường: [wiki/bit.md](../../../wiki/bit.md) mục "Nguồn Drive".

### Snapshot vào `raw/`
- Tên `raw/<chủ-đề>/<YYYY-MM-DD>-<mô-tả>-drive-snapshot.md`; đầu file ghi: id file, tên, tab, giờ sửa cuối (nếu biết), đường đọc đã dùng. `raw/` chỉ thêm, **không sửa/xoá**; nguồn sai → ghi chú ở wiki.
- Bài mới nhất Duyên/Bit viết trong chat mà **chưa lên Sheet** thì không lấy được từ Sheet → hỏi Duyên dán, và ghi rõ khi chấm "bản Sheet X giờ Y" vs "bản dán".
- Sau ingest: cập nhật trang wiki liên quan → `index.md` → `log.md` (CLAUDE.md gốc).

### Quét folder & giao agent đọc (bổ sung 15/10/2026)
- **Quét folder phải đệ quy vào mọi folder con** và so `modifiedTime` với lần ingest trước. Lý do: 15/10 agent liệt kê folder "1.DGS" nhưng bỏ qua folder con "Tổng hợp Note đề năm 2025" (6 ảnh Duyên tải lên 13/10, chưa từng ingest). Query đúng: `parentId = '<id folder con>'`, có phân trang `pageToken`.
- **Ảnh/file nằm trong `G:\My Drive` thì đọc bản cục bộ** (copy vào `raw/<chủ-đề>/assets/` rồi Read ảnh) — không tải qua connector, vì base64 của ảnh vài trăm KB làm nổ context.
- **Agent tải nguyên văn thì được, nhưng trích dẫn đưa vào wiki phải do phiên chính tự đọc từ file nguyên văn** (vd `sed -n` đúng các dòng). Lý do: 15/10 bản trích của agent Haiku có chỗ diễn giải thành "nguyên văn" và suy luận quá đà ("không khó nhưng không làm được" → "yêu cầu tư duy cao"). **Verify**: mỗi trích dẫn trong wiki có số dòng trong file `raw/` và khớp chữ khi grep.

## B. Ghi lên Drive (chỉ khi thật sự cần)

- Không có tool sửa nội dung Sheet đã tồn tại → "cập nhật" = tạo mới + trash cũ (ID đổi, mất chỉnh tay của Duyên). Vì vậy Sheet chỉ cho dữ liệu ít đổi (danh sách link); dữ liệu hay thêm dòng đặt trong vault.
- Bảng: `textContent` + `contentMimeType: text/csv` (Drive tự convert; `=HYPERLINK()` vẫn thành công thức). Không dùng `base64Content` .xlsx gõ tay. **Không emoji** trong nội dung.
- Mất dấu tiếng Việt sau `create_file` (đã gặp 27/9): trash và tạo lại y hệt, đừng đoán sửa từng ký tự.
- Không đụng mật khẩu/token của Duyên.

## C. Verify (bắt buộc — lý do: `read_file_content` từng báo link "hỏng" khi đúng, và ngược lại)

Sau mỗi lần ghi, `download_file_content` lại (`text/csv` cho Sheet: ô công thức phải ra **giá trị đã tính**; `text/html` cho Doc: soi `<a href`), giải mã, đọc. Chỉ báo "xong" sau bước này. Sau mỗi lần đọc để chấm: tự hỏi "đây là nguyên văn hay bản cắt?" — nếu bản cắt, làm lại bằng đường download.
