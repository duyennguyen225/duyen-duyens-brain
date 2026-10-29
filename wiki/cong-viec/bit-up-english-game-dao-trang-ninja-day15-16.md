# Game "Đạo Tràng Ninja" — ôn Up English Day 15 + Day 16 (Bit)

Game ôn tập dựng 29/10/2026 theo yêu cầu của Duyên: ôn lại **BTVN Day 15 (với đáp án cô gửi ở Day 16)**, **notes Day 16** và **lý thuyết Day 16**. Dựng theo skill [`game-hoa-bai-hoc`](../../.claude/skills/game-hoa-bai-hoc/SKILL.md). Link riêng tư (cần Share nếu mở ở thiết bị khác): **https://claude.ai/artifact/8oEBhWSUZQucMRnysycKc6** (v1). Code: `production/bit-english-day16/` (khung `index.html`, dữ liệu `data-en-d16.js`, `tools/check-data.js`, `tools/real-test.js`, `build-publish.py`; publish kèm `production/bit-game-kit.js`).

Quyết định: **game riêng, link riêng** (không chèn vào "Trạm Chinh Phục Day 10-11") — cùng lý do Duyên chốt 21/9: không phải đọc/ghi lại artifact cũ, không đụng tiến độ đã lưu; khung lấy từ game Tinh Vân Tam Giác ([[bit-mathspace-cd3-buoi-1-2-tien-do]]). Nếu muốn gộp về một link duy nhất sau này thì dữ liệu tách sẵn (`CHANGS` chèn thêm được).

## 4 chặng — 193 câu, đề cố định, không random
| Chặng | Màu | Số câu | Nội dung | Nguồn |
|---|---|---|---|---|
| **1 · BTVN Day 15** | xanh lá | 50 | Test 1 UMS (câu 31-60) + Test 2 NKSP (câu 21-40), đề và đáp án chính thức. Bài đọc hiển thị trong khung cuộn; câu 24 là hình ma trận (vault vẽ lại), câu 25 mô tả tranh bằng chữ | [[bit-up-english-day15-btvn-2-de-thi-thu-dap-an]] |
| **2 · Notes Day 16** | vàng | 56 | 23 câu chọn nghĩa · 23 câu **gõ** cụm vào câu ví dụ của cô (đúng chính tả, nhận cả viết hoa và dấu chấm cuối) · 10 câu trọng âm theo phiên âm | [[bit-up-english-day16-notes-23-muc]] |
| **3 · Lý thuyết Day 16** | xanh dương | 52 | 21 câu hòa hợp chủ–vị (R1–R11) · 14 câu danh từ đếm được/không, đơn vị đếm, noun + noun · 17 câu "chọn câu ĐÚNG" lấy từ đáp án sách WSC trang 88 | [[bit-hoa-hop-chu-ngu-dong-tu]], [[bit-danh-tu-dem-duoc-khong-dem-duoc]] |
| **Chặng phụ · Mini test Day 15** | đỏ | 35 | Mini test giới từ nguyên văn (12 chọn, 7 gõ, 6 chọn từ trong khung, 6 chọn, 4 gõ) có đáp án + giải thích — thêm vì Bit ở nhóm 6.6-7.7 ở bài này | [[bit-gioi-tu-cum-dong-tu-day15]] |

## Nguồn đáp án — ghi rõ trên từng câu (nhãn trong game)
- **"Đề & đáp án: cô"** — nguyên văn đề + đáp án chính thức (chặng 1, mini test; ví dụ của cô ở chặng 2).
- **"Câu vault tự soạn theo quy tắc của cô"** (`src: own`, 7 câu): 3 câu hòa hợp chủ–vị ngoài ví dụ của cô (Mathematics, staff, Each of the students), 1 câu danh từ (a little + advice), và 3 câu cloze ở chặng 2 cho mục 1, 5, 6 notes (cô không cho ví dụ). Chỉ dùng đúng quy tắc trong bài lý thuyết (không ngữ pháp ngoài bài).
- **"Đáp án đúng: sách cô · phương án sai: vault soạn"** (`src: mix`, 19 câu): 17 câu chọn câu đúng từ bài C/D trang 88 + 2 câu danh từ (a pair of binoculars; A noise woke me up) — câu đúng là câu cô chữa, câu sai vault soạn theo lỗi điển hình của quy tắc.
- **Bài A, B, E trang 88**: chỉ có đáp án rời (không có đề) → **không dựng được**, nằm ở trang kiến thức.
- **Không làm**: phần Listening của BTVN Day 14/16 (cần file mp3, không có bản chữ) và phiếu mock test Day 16 (chưa có đáp án cô) — xem [[bit-up-english-day16-mock-test-btvn]].

## Tính năng (theo skill)
Mỗi câu hiện ngay lý do + dòng tham chiếu nguồn (vd. "Test 1 UMS · câu 33 (đáp án cô: C)") · Next không bao giờ khoá · bài đọc hiện kèm câu · lưu lịch sử mọi lượt từng chặng (`localStorage` key `bit.english.day16.v1`, không ghi đè khi làm lại) · nút "Sao chép kết quả" (nêu câu sai kèm đáp án đúng) ở màn kết quả và trang chủ · 5 Châu Ngọc (Tỉnh Táo, Cẩn Thận, Kiên Nhẫn, Sáng Tạo, Bền Chí) — nhận khi **trả lời đúng** · nhạc nền track `quest` + hiệu ứng, bật/tắt riêng · theme Ninja xanh lá + vàng của hồ sơ [[bit-ho-so-ca-nhan-hoa]] (nền gradient `spaceGlowBg`, glow `glowShadow`, nút bệ 3D `btnLedge`).

## Kiểm chứng đã làm (29/10/2026)
- `tools/check-data.js`: đối chiếu **khoá chính thức của cô** với từng câu — Test 1 (30), Test 2 (20), Mini test A/B/C/D/E (35) khớp 100%; mọi câu ví dụ ở chặng 2 điền lại ra đúng câu gốc trong notes.
- `tools/real-test.js` (headless Chrome, 400px): home 4 cổng + 5 Châu Ngọc, không tràn ngang; cả 4 chặng làm trọn (đúng/sai xen kẽ), ngọc = số câu đúng, Next không khoá, đáp án không đổi sau khi đã trả lời, chốt lượt 2 lần → lịch sử 2 lượt không ghi đè, reload giữ dữ liệu, câu hình SVG hiện đúng, nhạc chạy, **không lỗi JS**.
- Đã đọc lại chính Artifact vừa publish (Artifact `read`): có `K.glowShadow`, `K.btnLedge`, `K.spaceGlowBg`, `setTrack("quest")`, `makeBurst` — checklist thiết kế bước 6.
- **Chưa kiểm**: nghe nhạc bằng tai · thử trên điện thoại thật của Bit (gõ tiếng Anh, bàn phím gợi ý tự sửa từ — input đã tắt autocapitalize/autocorrect) · mức độ khó với Bit.

## Còn chờ
- Bit chơi thử và gửi kết quả (nút "Sao chép kết quả" → dán vào chat) → ghi vào [[bit-ket-qua-kiem-tra]].
- Link game riêng tư: Duyên Share cho Bit; Sheet "Game Ôn Tập - Bit" **chưa thêm dòng game này** (Sheet đổi ID mỗi lần ghi — Duyên quyết có thêm không).
- Khi cô gửi đáp án BTVN Day 16 → thêm chặng "BTVN Day 16" (+ bài nghe nếu có chữ) vào `CHANGS`.
