---
name: bool-ingest-tuan
description: Ingest dữ liệu học tập hằng tuần của Bool (folder "Bool/2CI3" trên Drive — phiếu bài chụp ảnh, sách Cambridge PDF, ảnh bảng "Kiến thức tuần" của trường) vào vault, rồi tổng hợp kiến thức, rút lỗi thật từ bài cô chấm và dựng game 2 chặng (Chặng 1 gõ lại đúng phiếu/sách + chính tả từ vựng, Chặng 2 đề mới biến hoá). Dùng khi Duyên nói "tớ up dữ liệu Math/English/Science mới của Bool", "ingest Bool tuần N", hoặc thấy file mới trong Bool/2CI3. Đúc 2/11/2026 từ lần ingest Math tuần 6-7-8.
---

# Skill: Ingest tuần học của Bool + dựng game 2 chặng

Bool (Nhật Linh, 7 tuổi, lớp 2CI3 Nguyễn Siêu, Cambridge Stage 2). Dùng cùng khung với `mathspace-ingest-buoi` (Bit) nhưng nguồn khác hẳn: **ảnh phiếu cô chấm bằng bút đỏ + sách PDF + ảnh bảng kiến thức tuần**, không có Doc nhận xét. Skill này đóng gói lại những gì làm ở phiên 1/11/2026 để lần sau (Math tuần 9+, English, Science) không phải mò lại.

## 1. Cấu trúc nguồn kỳ vọng (đối chiếu đầu phiên, báo lệch 1-3 dòng)

`G:\My Drive\Bool\2CI3\`
- `Math\WEEK <a>+<b>+<c>\` — ảnh phiếu `IMG_xxxx.jpg` (nhiều tuần gộp một folder, **tên file không ghi tuần** → tuần nằm trong chính tờ phiếu: "GRADE 2 – WEEK 08").
- `Math\Sách Cam\` — `Maths_Stage 2_Learner_s book.pdf` (~91MB) + `Workbook.pdf` (~66MB). Dưới ngưỡng 100MB nên **đọc được** (khác Learner's Book English 240MB).
- `Nội dung, Kiến thức\Kiến Thức Tuần\Tuần N_<ngày>\` — 4 ảnh `W<N>_1..4.jpg` chụp màn hình Excel của trường (cột: Môn · Từ vựng/Ngữ pháp · Sách · Yêu cầu giáo viên · Kế hoạch tuần tiếp theo). Đây là **nguồn quyết định phạm vi ôn**, luôn ingest đầu tiên.
- `English\`, `Science\Sách Science\`, `Đạo Đức_…` — các môn khác (chưa có quy trình riêng; dùng cùng khung).

**Bắt buộc mỗi lần ingest HOẶC dựng lịch/chiến lược cho Bool (chốt 17/11/2026)**: liệt kê **mọi folder môn** dưới `Bool/2CI3` (`find "G:/My Drive/Bool/2CI3" -maxdepth 2 -type d`) và đối chiếu với `raw/bool/` + `git log --grep`. Môn/folder nào có file trên Drive mà vault chưa có snapshot thì ghi rõ "chưa ingest" và đề xuất ingest. **Không được kết luận "chưa có dữ liệu" nếu chưa mở folder.**
Lý do: Science (sách từ 1/11, phiếu W8–9 từ 8/11) bị bỏ sót qua 3 phiên. Phiên 13/11 còn hỏi Duyên xin phiếu Science trong khi phiếu đã nằm sẵn trên Drive; Duyên phải tự chỉ ra.
Verify: báo cáo đầu phiên có bảng "folder → đã ingest đến ngày nào".

Hỏi/ghi mỗi lần: file nào mới (so `modifiedTime`, quét đệ quy)? Phiếu nào chưa chấm (ô điểm trống)? Phiếu thiếu trang? Bảng tuần có mâu thuẫn với sách không (tuần 8: bảng ghi "Unit 6 Time + Unit 7 Money", sách/phiếu là Unit 6 Money, Unit 7 Time → coi là nhầm thứ tự, ghi vào wiki)?

## 2. Cách đọc (chi tiết kỹ thuật ở skill `drive-doc-ghi-nguon`)
1. Copy ảnh sang `raw/bool/assets/<ngày>-<mô-tả>/`, đọc bằng **Read** (ảnh phiếu chụp **xoay 90°** vẫn đọc được; nhãn chỗ không chắc "(?)").
2. Với mỗi phiếu ghi: tuần, ngày, điểm cô ghi, từng câu: đề + **chữ Bool viết** + **dấu cô** (✓, ✗, "−0.5 no unit", "Do it again", mực tím = cô/Bool sửa lại). Đây là dữ liệu lỗi thật.
3. PDF sách: `pdftotext -enc UTF-8 -layout` ra file `.txt` trong scratchpad (không vào vault), tìm trang bằng vòng `for p in …; pdftotext -f $p -l $p …| grep`, trang có **hình** (khối chục, thước, tranh chọn đáp án) thì `pdftoppm -f N -l N -r 60 -png` rồi Read. Số trang in ≈ số trang PDF − 1. Bản sách là "SAMPLE" của CUP: chữ lẫn watermark, ô trống — **sách không in đáp án** → mọi đáp án suy ra phải ghi nhãn "vault tự suy".
4. Ghi một file snapshot `raw/bool/<ngày>-<môn>-…-drive-snapshot.md`: nguồn → bảng kiến thức tuần nguyên văn → từng phiếu → trích sách (đề + đáp án sách/vault) → mục "Chưa ingest / lỗ hổng". Số tally/hình không đọc chắc: suy từ các đáp số cô đã chấm đúng (vd Mon 17 + Tue + Wed = 62, Wed − Tue = 3) và ghi nhãn.

## 3. Phân tích → wiki (CLAUDE.md gốc)
- Trang **khai-niem** `bool-<môn>-…-kien-thuc-tuan-N.md`: quy tắc/đáp án chuẩn theo từng mảng, mâu thuẫn nguồn.
- Trang **cong-viec** `bool-<môn>-tuan-…-tien-do-va-game.md`: bảng điểm các phiếu, **lỗi thật** (nhóm theo nguyên nhân, không theo câu), điểm mạnh, tuần cần ôn theo bảng trường, link + cấu trúc game, việc còn mở.
- Cập nhật hub `wiki/bool.md`, 2 index, `bool-ket-qua-kiem-tra.md` (danh sách game + dòng lịch sử), `log.md`, `ban-giao.md` (qua skill `dong-phien-ban-giao`).
- Mẫu: [[bool-math-tien-te-lich-lam-tron-kien-thuc-tuan-8]], [[bool-math-tuan-6-7-8-tien-do-va-game]].

## 4. Dựng game 2 chặng (Duyên chốt 1/11/2026) — mẫu `production/bool-math-tuan8/`
- **Chặng 1 "ôn lại, gõ"**: (a) chính tả từ vựng/số bằng chữ (từ bảng "Từ vựng" của trường + sách), (b) **các câu giống hệt phiếu và bài tập sách** (đề giữ nguyên, đáp án cô chấm/sách). Mọi câu là ô gõ; câu hỏi từ vựng tiếng Việt → gõ từ Anh có gợi ý chữ đầu + số chữ cái (`sp:true`).
- **Chặng 2 "củng cố & nâng cao"**: đề MỚI biến hoá cùng kiến thức (đổi số/ngày/tình huống), thêm vài câu suy luận từ phần "Let's investigate"/"Challenge" của sách. **Không thêm kiến thức ngoài chương trình** (xem memory `feedback_advanced_in_curriculum`).
- Phủ đủ mọi mảng trong bảng kiến thức tuần, không chỉ phần chắc thi (memory `feedback_learning_beyond_test`).
- **Mỗi lỗi thật của Bool phải có ≥3-5 câu nhắm trúng** và nhãn rõ trong lời giải ("cô đã sửa lỗi này của Bool"). Lý do: game ôn đúng chỗ hổng mới có giá trị hơn đọc lại phiếu.
- **Đơn vị**: câu có đơn vị đánh `unit:true`, `accept` chỉ có dạng CÓ đơn vị, hiện nhãn "Nhớ ghi đơn vị!" (cô trừ 0,5đ mỗi lần thiếu).
- Khung: copy `index.html`, `tools/`, `build-publish.py` của `bool-math-tuan8`, viết lại `data-*.js` (`chang()`, `mc/fill/sp`, hàm hình SVG `tally/ruler/rulerLines/arr/blocks`, `calPre` lịch chữ). Giao diện: nhúng `bool-game-kit.css`, lớp riêng tiền tố `m`; âm thanh/pháo hoa `BitKit.Sound/makeBurst`. Thang điểm /10 trên toàn bộ câu chặng; lịch sử lượt; nút sao chép; Châu Ngọc (5 loại) khi đúng. Theo `game-hoa-bai-hoc` bước 6 + `dung-bo-thiet-ke-game`.
- Publish: `python -I build-publish.py` rồi Artifact (`files`: data, `bit-game-kit.js`, `bool-game-kit.css`; `icon: "crown"`), xong `Artifact list` kiểm link.

## 5. Verify (bắt buộc trước khi báo xong)
1. `node tools/check-data.js` — **kiểm máy** số→chữ, làm tròn, thứ/ngày bằng `Date`, phép tính (thuộc tính `num/wnum/rnd/date/dnum/chk`): phải "khớp 100%". Lý do: 293 câu chép tay, một chữ lệch là dạy sai.
2. `node tools/real-test.js 400` — headless Chrome: mọi `accept` đúng, HOA/dấu chấm, sai, **thiếu đơn vị = sai**, Next không khoá, ngọc = số câu đúng, lịch sử không ghi đè, reload, không tràn ngang, không lỗi JS. Chạy lại sau MỌI lần sửa dữ liệu.
3. Xem ảnh chụp giao diện (home, câu có lịch/hình) bằng Read; kiểm checklist thiết kế (kit CSS, glow, nhạc, nút sao chép).
4. Báo Duyên: những gì vault tự suy, phiếu chưa chấm/chưa làm lại, mâu thuẫn nguồn, việc chưa thử trên máy Bool.

## English (đúc 2/11/2026 từ English tuần 6-8)
- Phiếu ở `Bool/2CI3/English/W<n>/` (tên file lẫn tuần: `W8_*` có thể in đầu "WEEK 7" — xếp tuần theo NGÀY ghi trên phiếu + bảng kiến thức tuần của trường). **Sách Cam English KHÔNG nằm trong folder Bool**: `G:\My Drive\Bit\Cambridge\Level 2\Global EN-Stage 2_Learner_s book.pdf` (229MB) + `Global EN_Stage 2_Workbook.pdf` — `pdftotext` qua mount `G:` vẫn đọc được (LB ~3 phút, chạy nền).
- Game English: chặng theo từng tuần (mục "giống phiếu/sách" `real:true` + mục "đề mới") rồi 1 chặng tổng hợp toàn đề mới. Mẫu: `production/bool-english-tuan678/` (khung `bool-math-tuan8`, `chang()` nhận cờ real theo mục). Kiểm máy bằng `tools/check-data.js` bản English: luật -ing/-ed + was/were theo chủ ngữ + **đếm ≥3 câu nhắm trúng mỗi lỗi thật**.
- Hình trong phiếu (nối hình, tranh Hilltown) không đưa vào game được: viết mô tả chữ, ghi nhãn "vault mô tả/suy từ đáp án cô chấm".
- Sách không in đáp án → câu suy từ hình/gợi ý ghi "vault suy" (vd bóng dài/ngắn theo giờ).

## 6. Bổ sung 2/11/2026 (ingest phiếu tiếng Việt tuần 5-8, game 5 chặng)
- **Nguồn mới**: `Bool/2CI3/Toán/W5~W7/` — phiếu tiếng Việt "Bồi dưỡng năng lực Toán" (số 1/2) + "Hướng dẫn học cuối tuần" (HDHC), cả tuần 8. Tên folder không khớp nội dung → đọc tiêu đề từng ảnh. **Dò số IMG liền nhau**: thiếu số (IMG_0739) = thiếu trang, ghi vào lỗ hổng. File trùng hệt (so hash) thì bỏ.
- **Đọc dấu cô**: ✓ là nét "đ", ✗ là nét "ʌ" nhỏ — dễ nhầm. Bool tự sửa lại sau khi cô gạch bằng **mực tím/bút chì** (khoanh 2 đáp án trên cùng câu): đáp án cuối là đáp án đúng, câu đầu là lỗi thật. Nét bút không chắc (vd số ngày giữa hai mốc) → **không đưa vào game**, ghi "không dùng" trong snapshot.
- **Layout game khi Duyên yêu cầu "mỗi chặng 1 tuần, chặng cuối tổng hợp"** (2/11): mỗi chặng = phần "y hệt phiếu" + các mục "đề mới nhắm lỗi thật" (≥3-5 câu/lỗi) + (nếu có) phiếu Cambridge cùng tuần; chặng cuối toàn đề mới nhiều bước trộn mọi tuần. Mẫu: `production/bool-math-tuan5-8/` (data = `part-reuse.txt` tái dùng dữ liệu Cambridge của game tuần 8 + `part-new.js` phiếu Việt; ghép thành `data-math-w5-8.js`).
- **Khung**: `chang(o)` nhận `secs: [tên, mảng, isNew]` và gắn `it.isNew`; badge "Giống phiếu / Đề mới" theo `it.isNew` (không theo id chặng). `real-test.js` lặp qua mọi chặng.
- **Kiểm máy ngày-thứ tiếng Việt** (tầng 2, đã trong `tools/check-data.js`): `vdow:[y,m,d,"Thứ Năm"]` (thứ của ngày), `vboth:[y,m,d]` (đáp án phải có đúng thứ + ngày), `vplus:[[y,m,d], n, [d2,m2]]` (cộng/lùi n ngày qua tháng); lịch chữ tiếng Việt `calVi(y,m)` (T2 đầu tuần) trong data. Lý do: tính ngày qua tháng và thứ bằng tay rất dễ lệch; chỉ dùng `vboth` với năm/tháng mà thứ khớp thật (vd T6 15 → chọn tháng 5/2026).
- **Verify**: `node tools/check-data.js` và `node tools/real-test.js 400` trong thư mục game, rồi xem ảnh chụp (home, lịch tiếng Việt, hình chia nhóm).

## 8. Bổ sung 7/11/2026 (Math tuần 9, game 3 chặng)
- **Trước khi dựng game, `git status` + `ls production/` xem phiên khác có đang làm cùng đợt up không.** Duyên up cùng lúc 2 folder (`Toán/3. W9` và `Toán/3. Thi Giữa Kỳ 1`); một phiên khác dựng game giữa kì song song → tớ đã dựng thừa chặng "sửa đề giữa kì" rồi phải bỏ. Chỉ làm đúng folder Duyên nêu; folder lạ khác thì ghi chú, không dựng trùng.
- **Mỗi câu `mc` chỉ được ĐÚNG MỘT đáp án** — `check-data.js` không bắt được (chỉ kiểm chỉ số hợp lệ + không trùng chữ). Tự rà các câu tiền/tờ tiền: 2 phương án cùng cộng ra đúng số (vd 500+400 và 500+2×200) là lỗi đã gặp 2 lần trong phiên.
- **Hình**: khi hình gốc đọc không chắc (lưới ô xám/trắng, phép tính trên quả dưa) → không đưa câu gốc vào game; nếu dựng lại thì ghi "dựng lại từ đáp án cô chấm" và đối chiếu số lượng với bảng cô đã chấm. Hình SVG viết thẳng trong file data (`barCmp`, `notes`, `clock`, `calSvg`…) thay vì `visuals-math.js` tự đoán từ chữ — khung tuan9 không còn dùng `visuals-math.js`.
- **`tools/real-test.js` có id chặng và câu mẫu chụp ảnh viết cứng** (`['c1'..'c5']`, `find('…7th May…')`): đổi số chặng/đề thì sửa các chỗ đó (lần này sai 3 lần mới chạy được). Tiến trình test Chrome treo thì dừng bằng PID của chính nó.
- Lịch kiểm đoán thứ: dùng năm 2022 cho tờ lịch tháng 5 của đề giữa kì (1/5/2022 là Chủ nhật), tháng 11/2026 cho đề mới (1/11 là Chủ nhật, 1/12 là Thứ Ba).
- **Đặt tên game mới khác hẳn game cũ** (Duyên 7/11): khung `bool-math-tuan5-8` đang mang tên "Kho Báu Hoàng Gia" — khi copy khung phải đổi `<title>`, `.mtitle`, 2 chuỗi "Sao chép kết quả" (`KHO BAU HOANG GIA…`) và tên chặng cuối; xem bảng tên đã dùng ở skill `game-hoa-bai-hoc` mục "Nguyên tắc quan trọng".

## 9. Bổ sung 8/11/2026 (English tuần 8-9, game 9 chặng "Cỗ Máy Thời Gian")
- **Khi Duyên yêu cầu "chia chặng từng tuần" + ôn thêm ngữ pháp**: mỗi phiếu nhiều phần → CHIA phần ra nhiều chặng ≤20 câu (phiếu Week 8 = 4 chặng A-D theo dạng bài: bảng động từ ×2, chọn đáp án, nhìn hình viết câu), rồi chặng "ôn chia thì" riêng (hiện tại đơn/-ing/was-were; chọn thì theo từ chỉ thời gian), cuối cùng chặng tổng hợp. Mẫu: `production/bool-english-tuan89/`.
- **Phiếu CHƯA chấm** (Week 9, bút chì): vẫn dựng "giống phiếu" nhưng đáp án = vault đối chiếu với đề; wiki ghi "lỗi nghi", không khẳng định. Lỗi hay gặp: chỉ viết "didn't" thiếu động từ, chép sai dạng/số nhiều khi sắp xếp câu, khoanh sai True/False.
- **Tên biến data không được trùng hàm toàn cục của index.html** (`T`, `S`, `esc`, `cmp`…): lần này `const T = "Chọn thì · "` làm cả trang chết (real-test báo "S is not defined"). Đặt tiền tố riêng (`TH`, `W8`…); **verify**: chạy `real-test.js` ngay sau khi viết data lần đầu.
- `check-data.js` bản tuan89 có luật `s3` (he/she -s/-es/-ies) và kiểm chặng 15-20 câu; luật CVC của máy ngây thơ (open → "openned") → tránh động từ trọng âm đầu (open, visit OK vì ≥5 chữ).
- Viết file nhiều dòng có `'` vvào vault: dùng công cụ Write, không heredoc Bash (heredoc lỗi "unexpected EOF" khi đường dẫn có dấu nháy).

## Việc chưa làm / ý tưởng (cập nhật khi có)
- Chưa có quy trình riêng cho Science của Bool (dùng khung này + `game-hoa-bai-hoc`).
- Chưa có kit âm thanh riêng cho Bool (đang dùng `BitKit.Sound`); khi có đợt thứ 3 cân nhắc tách module âm thanh trung tính thành `production/game-audio-kit.js`.
- Chưa có `ArtifactData`/Sheet tự động ghi điểm; điểm vẫn qua nút "Sao chép kết quả".

## 7. Bổ sung 7/11/2026 (ingest bài thi giữa kì Toán, game 7 chặng nhỏ) — QUY TẮC BẮT BUỘC
- **Mỗi chặng 15–20 câu, không hơn.** Lý do: Duyên báo đề 60 câu trước đó làm Bool rất nản. Bài nhiều câu thì CHIA thêm chặng (vd đề thật 12 câu → 2 chặng "gõ lại" + chặng nhắm lỗi theo từng nhóm lỗi + 1 chặng thi thử lần 2). Verify: `node -e` đếm `CHANGS[i].items.length` trong khoảng 15–20 trước khi báo xong.
- **Đề thi có hình → vẽ lại bằng SVG ngay trong data** (đồng hồ kim, tờ lịch có ô xám của tháng kề, sọt dưa, hình ốc sên, hình đếm đoạn/tứ giác…), không nhúng ảnh gốc (có chữ viết tay của Bool). Mẫu hàm: `clockSvg/calSvg/melonSvg/groupsSvg/figSvg` trong `production/bool-math-giua-ky-1/data-math-gk1.js`. SVG phải có `style="max-height:none"` (khung .mfig đang giới hạn 240px làm méo lịch).
- **Hình học tính BẰNG MÁY từ tọa độ**: `FIGS[id] = {P: điểm, L: các đường thẳng}`; `tools/check-data.js` đếm đoạn/tam giác/tứ giác, ba điểm thẳng hàng (`fig`, `colq`), lịch tuần sau/trước (`wk`), đổi giờ (`h24`), đếm dưa (`melon`). Lý do: đếm hình bằng tay rất dễ lệch.
- **Không lộ đáp án trước khi trả lời**: `ref` hiển thị trên câu hỏi không được ghi "Bool sai/trừ điểm" — `chang()` tự cắt đuôi " · Bool…" khỏi `ref`; chi tiết lỗi của Bool nằm ở lời giải (`why`).
- Ghi điểm bài thi: kiểm tổng điểm bị trừ ở lề trái cộng lại khớp điểm cô ghi (vd −2,75 → 7,25) trước khi đưa vào wiki.
- Mẫu hoàn chỉnh: `production/bool-math-giua-ky-1/` (7 chặng, 126 câu).
- **Đáp án gọi tên điểm/chữ cái (vd «D, E, C») phải chấm theo CÁCH VIẾT**: item có cờ `sep:true` → engine chấm sai nếu không có dấu phẩy giữa các chữ (viết liền «DEC» = một chữ, không phải 3 điểm), `accept` chỉ chứa dạng có dấu phẩy, `check-data.js` kiểm accept có dấu phẩy, `real-test.js` thử gõ liền phải sai. Lý do: ở đề giữa kì Bool viết «D, E, C» rồi gạch dấu phẩy → cô trừ 0,5đ (Duyên giải thích 7/11/2026). Khi cô trừ điểm mà lý do không rõ, HỎI Duyên trước khi cho game chấp nhận cả hai dạng.

## 10. Bổ sung 8/11/2026 (Tiếng Việt tuần 6–9 + giữa kì I, 3 game dùng chung engine `production/bool-van/`)
- **Nguồn**: `Bool/2CI3/Văn-Tiếng Việt/<n>. …/` — phiếu BDNL ("Bồi dưỡng năng lực"), HDHC (bài đọc + câu hỏi), "Luyện viết đoạn", đề giữa kì. Dò số IMG liền nhau (thiếu IMG_0946). Dấu cô: "đ" đỏ, chữ tím = Bool tự sửa, chữ đỏ thêm = cô bổ sung — phần cô bổ sung chính là LỖI THẬT (vd cô viết thêm "khóm hoa" = Bool sót từ). Điểm trừ ghi ở lề trái (−0,5): cộng các câu để chắc tổng = 10.
- **Engine chung** (khác các game Math/English: 1 `index.html` + `van-core.js` (Châu Ngọc, `M/F/W/D/LOAI/chang`) + `van-visuals.js` (hình) + `data-<game>.js` publish thành `data.js`). Dựng game mới = chỉ viết file data; `build-publish.py` sinh `publish-<game>.html` thay `@@TITLE@@`. Publish `files`: `data.js`, `van-visuals.js`, `van-core.js`, `bit-game-kit.js`, `bool-game-kit.css`.
- **Loại câu `write` (bài viết đoạn)**: Bool trả lời TỪNG câu hỏi dàn ý (mỗi bước có "Hỏi mình…" + ví dụ) → ghép đoạn → xem đoạn mẫu → tích checklist 3–5 tiêu chí; ngọc nếu ≥60%; nút sao chép gửi cả đoạn Bool viết. Lý do (Duyên 8/11): game phải dạy cách NGHĨ để tự viết văn, có hình, không chỉ chấm đúng/sai.
- **Dạy dàn ý bằng câu hỏi**: mỗi chặng "Viết" có `teach` (sơ đồ SVG `VV.mind`/`VV.burger`), các câu mc "câu này thuộc phần nào", "câu nào cụ thể hơn" (đối chiếu lời cô gợi ý thật), "sắp xếp ý", rồi 1–2 bài viết.
- **Mỗi lỗi thật có nhãn `t` + `GAME.need`**: `check-data.js` đếm số câu theo nhãn (vd `gt` = câu giới thiệu ≥5, `hoi` ≥3, `sot` ≥3). Đã gặp: nhầm câu giới thiệu/đặc điểm (−0,5 giữa kì), `?` cho "có bao giờ … đâu", sót từ khi xếp nhóm, đặc điểm sơ sài, an/ang.
- **Hàm `M(q, đúng, [sai…])` rải vị trí đáp án theo hàm băm câu hỏi** (check-data báo nếu >60% cùng một chữ cái). `q` bắt đầu bằng "Đề mới · " được cắt trong core (badge đã nói). Hai câu cùng đề phải khác chữ (check-data bắt trùng).
- **Tên biến data không trùng tên toàn cục của khung** (đã gặp lần 2: `const K` làm trang chết trắng) — `check-data.js` nay tự quét và báo (lỗi "data khai báo lại tên của khung"). Đặt `KIEU`, `TH`, `W8`… thay `K`, `T`, `S`.
- **Viết file có `\n`/heredoc Python**: heredoc làm mất xuống dòng thật trong chuỗi JS; sửa file JS bằng công cụ Edit, không dán chuỗi nhiều dòng qua `python -`.
- **Verify** như mục 5 (`node tools/check-data.js data-xxx.js`, `node tools/real-test.js data-xxx.js 400`, Read ảnh `%TEMP%\…-write.png`, `…-teach.png`). Mẫu hoàn chỉnh: 3 game `data-tuan67.js`, `data-tuan89.js`, `data-gk1.js`; wiki [[bool-tieng-viet-tuan-6-9-giua-ky-1-tien-do-va-game]].

## 11. Bổ sung 17/11/2026 (ingest Science lần đầu + chiến lược ôn HK1 Cam của Bool)
- **Science**: folder `Science/Sách Science` (Learner's Book + Workbook Stage 2, bản SAMPLE, đọc bằng `pdftotext`, **không in đáp án**, thiếu từ thi như gas/freeze/reversible/fever/thermometer → căn cứ thông báo thi + phiếu cô) và các folder ảnh phiếu `Week …`. **Tên folder không đúng tuần thật** ("Week 1 ~ 5" chứa phiếu 11/8→24/10) → lấy ngày ghi trên phiếu. Mẫu: `raw/bool/2026-11-17-science-week1-5-week8-9-sach-cam-drive-snapshot.md`, [[bool-science-tuan-1-9-tien-do]].
- **Game Science của Bool: Duyên chốt 17/11 là dựng/cập nhật KHI Duyên up phiếu mới**, không tự dựng trước. Khi có phiếu mới: ingest → cập nhật bản đồ phủ trong [[bool-science-tuan-1-9-tien-do]] → dựng/thêm chặng nhắm lỗi thật (natural/made, property, reversible, sensible/silly, Keeping healthy, Teeth là các ưu tiên đã biết).
- **Game cho kỳ thi lớn: Duyên chọn game RIÊNG cho HK1** (3 game Science / Math Cam / English, link mới), khác quy tắc "thêm cửa vào game cũ" dùng cho bổ sung trong tuần. Cách dùng theo vòng (Đo/Vá/Thi thử/Giảm tải, ôn cách quãng 2 rồi 5 ngày) ở mục "Dùng game theo vòng ôn kỳ thi" của skill `game-hoa-bai-hoc`; riêng Bool (7 tuổi): **≤45' màn hình game/ngày, không màn hình sau 21h, lên giường 22h**, học Science/Hình bằng đồ vật thật trước rồi mới game.
- **Đáp án tự soạn phải có căn cứ** (Duyên hỏi 17/11 "tự suy dựa trên căn cứ nào"): mỗi câu ghi nguồn (thông báo thi · phiếu cô chấm · trang LB/WB · máy tính lại). Câu không chỉ ra được trang căn cứ → bỏ. Science chỉ hỏi điều sách/phiếu nói thẳng.
- **Speaking**: ghi âm trong trình duyệt, nghe lại ngay, không lưu, mẹ chấm 3 ô; AI không nghe được file âm thanh nên đừng đề nghị Duyên up file ghi âm.
- Chiến lược mẫu: [[bool-chien-luoc-on-hk1-cam-17-11-9-12]] (mục tiêu TOP 1% = 0 lỗi ngớ ngẩn, Sổ lỗi, 5 pha A–E). Lịch: mỗi tuần 1 trang, đổi thì ra `-v2`, chỉ gán nội dung vào ô có sẵn trên tờ lịch dán tường của Bool.
- **Đừng hỏi lại điều thông báo đã ghi rõ** (17/11 tớ hỏi "ngày thi Nói cụ thể" trong khi thông báo ghi "tuần từ 25/11" — Duyên phản bác). Mốc không có ngày cụ thể → xếp lịch phủ cả tuần, không hỏi.

## 12. Bổ sung 18/11/2026 (Science tuần 8–9, game "Smile Clinic" 9 chặng)
- **Duyên báo "đã cập nhật phiếu" thì kiểm Drive trước khi ingest lại**: so `modifiedTime` từng file (mount cục bộ `ls -l --time-style=long-iso` + connector `search_files` với `parentId = '<id folder>'`, `orderBy modifiedTime desc`). Lần này folder `Science/Week 8 & Week 9` vẫn 9 ảnh sửa 8/11 (đã ingest 17/11) → không ingest lại, báo Duyên "chưa thấy file mới" kèm 3 hướng (chưa đồng bộ / sai folder / dựng từ dữ liệu có). *Lý do*: tránh dựng lại y hệt rồi tưởng đã có dữ liệu chấm. *Verify*: snapshot ghi rõ "kết quả đối chiếu Drive" (số file, giờ sửa, folder đã tìm).
- **Mọi game Bool cho kỳ thi lớn phải có chặng KIỂM TRA TỪ VỰNG và tham chiếu 2 nguồn trường**: (1) bảng "Nội dung kiến thức tuần" (ảnh Excel `Kiến Thức Tuần/Tuần N`, cột từ vựng + trang sách + yêu cầu giáo viên) và (2) thông báo ôn thi HK1 13/11 (danh sách từ vựng theo unit). Duyên yêu cầu thẳng 18/11. Dạng chặng: gõ từ tiếng Anh theo nghĩa tiếng Việt (hoặc câu trong sách có chỗ trống), gợi ý chữ cái đầu + số chữ cái (`sp:true`), ≤20 câu/chặng. *Verify bằng máy*: `tools/check-data.js` của `production/bool-science-tuan89/` giữ **danh sách từ vựng chép nguyên văn từ thông báo** (`VOC_HK1`, `VOC_WK8`) và báo lỗi nếu có từ nào không có câu gõ chính tả (`voc`); lần sau chép khung này cho môn khác và thay danh sách. Đã chạy: 47 từ + energy/nutrients phủ đủ.
- **Chữ r**: Bool hay bỏ chữ r khi viết (cust, cumbs, feathes ở phiếu cô chấm) → mọi từ có r trong câu chính tả kèm nhắc (hàm `VOC` tự thêm), `check-data.js` đếm ≥3 câu.
- **Lệch số trang giữa trường và sách sample**: bảng tuần 8 ghi Workbook tr.51–52 nhưng bản Workbook sample thì 4.4 ở tr.53–56. Khi trích trang, mở đúng trang bằng `pdftotext -f/-l` rồi đối chiếu tiêu đề; ghi lệch vào snapshot, game dẫn theo trang sample và nói rõ.
- **Câu có đáp án chỉ suy theo nhóm** (cam, phô mai, xà lách, donut không có hình riêng trong tháp LB tr.107) phải ghi "vault suy" trong lời giải. **Tháp thức ăn và nhóm thức ăn đối chiếu bằng bảng độc lập trong `check-data.js`** (không đọc đáp án từ chính data).
- **Phát hành**: kit nằm ở `production/` (ngoài thư mục game) nên gom `publish.html`, `data-*.js`, `bit-game-kit.js`, `bool-game-kit.css` vào một thư mục trong scratchpad rồi publish với `root` = thư mục đó và `files` map tên → tên. Xong: `Artifact list` + `read` lại kit CSS; thêm dòng vào `production/danh-sach-artifact/artifacts.json` rồi chạy `gen.py` (bước 9b `game-hoa-bai-hoc`).
- **Sửa file có tiếng Việt/dấu `\n`**: dùng Edit hoặc `sed -i` với chuỗi ASCII-an toàn; `python -` heredoc làm `\n` thành xuống dòng thật (lần này hỏng 1 lượt replace).
- **Game Science (và mọi môn học bằng tiếng Anh ở Cambridge: Science, English, Global Perspectives…) viết HOÀN TOÀN bằng tiếng Anh** (Duyên chốt 18/11/2026, sau khi bản đầu của "Smile Clinic" có gợi ý và mô tả tiếng Việt): tên game/chặng, mô tả chặng, câu hỏi, đáp án, lời giải, nhãn nút giao diện, tên Châu Ngọc, đoạn sao chép kết quả. Chỉ wiki/báo cáo cho Duyên dùng tiếng Việt. Chặng từ vựng dùng câu định nghĩa tiếng Anh có chỗ trống thay cho nghĩa tiếng Việt (câu gợi ý không được chứa chính từ đáp án). Toán Cambridge có phiếu tiếng Anh thì cũng hỏi Duyên trước khi chèn tiếng Việt. *Verify*: `tools/check-data.js` của `production/bool-science-tuan89/` có bộ chặn chữ có dấu tiếng Việt trong data + chuỗi giao diện (khung `index.html` đã dịch; khi copy khung cho game mới giữ nguyên bản tiếng Anh) và phải "Khớp 100%".

## 13. Bổ sung 18/11/2026 (Science tuần 10 + 11, 2 game riêng "Sprout Lab" và "Rocket Launch Pad")
- **Duyên nói "tách tuần X và tuần Y thành 2 game riêng" → mỗi tuần một thư mục `production/bool-science-tuan<N>/` và một Artifact riêng**, không gộp chặng vào game cũ. Khung copy từ `bool-science-tuan89` (index.html, tools/, build-publish.py), đổi: `<title>`, `.mtitle`, subtitle, `KEY` localStorage, 2 chuỗi "SPROUT LAB/…" ở nút sao chép, port + tiền tố ảnh chụp ở `real-test.js`, số chặng ở `real-test.js` (đếm `.mgate` và danh sách `c1…`), danh sách từ vựng + bảng đối chiếu + `REAL` ở `check-data.js`. *Lý do*: khung có chuỗi viết cứng và `check-data` chứa bảng riêng của tuần 8–9 (tháp, nhóm thức ăn); quên đổi thì game mới mang tên/điểm kiểm sai. *Verify*: `grep -n "Smile\|Sprout" index.html` đúng tên mới; `check-data` + `real-test` chạy ở thư mục mới.
- **Phiếu in chưa chấm (Week 11)**: Bool khoanh bằng bút chì thì đối chiếu từng đáp án với sách/phiếu đã chấm trước đó; câu Bool khoanh khác chuẩn ghi "nghi sai, cô chưa chấm" trong wiki **và** trong lời giải game, rồi dựng ≥5 câu nhắm trúng (Q29 lực ngược chiều, Q34 hướng đẩy). Hình mơ hồ (Q4) thì không đưa vào game.
- **Hình phiếu dựng lại bằng SVG** (tally, vân tay, dây thun, xe đạp, hướng bóng): `check-data` đếm lại bằng máy (tally: số nét + gạch chéo; hướng bóng: push từ trên → C, từ dưới → A). Sơ đồ vân tay chỉ là minh hoạ, ghi nhãn trong wiki.
- **Chia chặng từ vựng theo bảng tuần + thông báo HK1**: mỗi game có 2 chặng riêng; tuần 10 = 17 từ Teeth + 19 từ Unit 4/Wellbeing, tuần 11 = 18 + 15 từ Forces/speed; `VOC_HK1/VOC_WK8` trong `check-data` là danh sách chép từ nguồn.

## 14. Bổ sung 25/11/2026 (Speaking HK1 của Bool, game rút thẻ `production/bool-speaking-the/`)
- **Nguồn Speaking** = PDF slide trường soạn `English/Học kì 1/2CI3_Speaking_Kì 1.pdf` (không chữ cô, **không đáp án**): trích tranh bằng `pdfimages -j` (lọc ảnh `rgb` lớn), đọc từng tranh bằng Read, zoom (`pdftoppm -r 130 -x -y -W -H`) khi phải ĐẾM (sách trên bàn, số bạn ngoài sân). Đáp án mẫu = "vault suy từ tranh, chưa cô xác nhận" (wiki + data ghi rõ).
- **Game Speaking ≠ game gõ**: khung rút thẻ (chồng thẻ → thẻ có tranh + câu hỏi → thang gợi ý 3 bậc: khung câu / từ khoá / đáp án + đọc mẫu `speechSynthesis` en-GB → ghi âm `MediaRecorder` nghe lại, **không lưu, `revokeObjectURL` khi sang thẻ** → phụ huynh tick **3 mục tiêu cụ thể mỗi thẻ**). Lý do: AI không nghe được âm thanh (memory 17/11), nên chấm = người lớn tick; mục tiêu phải cụ thể (câu đủ khung / từ khoá đúng theo tranh / lỗi ngữ pháp hay trượt) để tick được mà không cần đoán.
- Thẻ có đáp án phụ thuộc ngày (today/yesterday) tính từ `new Date()`, không viết cứng.
- Thẻ vault thêm ngoài PDF (vd "About Me" theo thông báo thi) phải gắn nhãn `src:"tip"` + ghi trong wiki.
- **Verify**: `production/bool-speaking-the/real-test.js` (CDP + `--use-fake-device-for-media-stream`): rút đủ mọi thẻ, ảnh tải được (`naturalWidth>0`), ghi âm→audio→xoá khi sang thẻ, không tràn ngang, không lỗi JS; rồi Read ảnh chụp. Khung này dùng lại được cho Speaking của Bit/bạn mới (đổi data + ảnh).
- **Bản 2 (25/11, Duyên yêu cầu "tham khảo Speed Rounds của Bit")**: game Speaking có 4 tab — Free draw (chọn bộ) / Stage 1A+1B (**đúng thứ tự slide**, chia ≤20 thẻ) / Stage 2 (đề mới cùng dạng + **ảnh zoom cắt từ PDF gốc** bằng PIL, nút xem cả tranh). **Thẻ úp rồi lật** (rung + tiếng "charge" + lật 3D) để câu hỏi không lộ trước; đồng hồ 20s nghĩ / 60s nói như Speed Rounds của Bit (`production/bit-speed-rounds-game.html`), bật/tắt được. Bài học: **đáp án suy từ tranh phải zoom kiểm lại trước khi tin** — bản 1 ghi balo xanh lá "on the floor", zoom thấy nằm trên ghế. Khung code: `production/bool-speaking-the/` (đổi `data-speaking.js` + `img/`); đừng dán nội dung có `'` qua heredoc bash — viết file bằng Write rồi chạy python.
