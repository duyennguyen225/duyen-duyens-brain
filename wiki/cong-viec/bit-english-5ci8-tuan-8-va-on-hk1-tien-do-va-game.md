# English 5CI8 tuần 8 + ôn HK1 — tiến độ và 3 game (Bit)

Ingest 19/11/2026 theo yêu cầu Duyên: `5CI8_Eng/2. Week 8` (6 ảnh phiếu, **cô chấm 46/50 "Good!"**), `5CI8_Eng/3. Ôn tập cuối kỳ 1` (14 ảnh Vocabulary Reviewer Unit 4–8 + Grammar Review), `5CI8_chung/Bit_Kiến Thức Tuần_~tuần 10` (xlsx 14 tab) và đọc lại PDF thông báo HK1. Raw: [snapshot](../../raw/bit/2026-11-19-eng-5ci8-tuan8-va-on-hk1-drive-snapshot.md). Ma trận phủ: [[bit-english-hk1-ma-tran-phu-kien-thuc]]. Thi: [[bit-cambridge-hk1-noi-dung-on-tap-va-lich-thi]].

**3 game riêng** (riêng tư, cần Share): **Pháp Sư Ngữ Pháp** https://claude.ai/artifact/5DtTFmZdFZUU263kcNqW1D (11 chặng 198 câu) · **Boss Cuối Week 8** https://claude.ai/artifact/XJjz4FhB6QpEL6eyt8a1dV (3 chặng 50 câu) · **Thợ Săn Từ Vựng** https://claude.ai/artifact/RDcaC1zsyZYXzWty4SCeBU (13 chặng 224 câu). Tổng 27 chặng, 472 câu, đề cố định (ban đầu dựng 1 game gộp "Hành Trình Ngân Hà"; Duyên thấy quá dài nên tách 3 ngay cùng ngày; link cũ giữ làm Pháp Sư Ngữ Pháp). Code `production/bit-english-hk1-vong/` (**`build-games.py` tách 3 game từ cùng khung + cùng data**, lọc theo vùng `zone`, ra `games/<mã>/`; khung từ Sao Băng Ước Nguyện + thêm tiêu đề vùng; `data-hk1.js` ngữ pháp + phiếu W8; `data-vocab.js` **sinh tự động** từ chính file raw bằng `tools/build-vocab.py`; `tools/check-data.js`, `tools/real-test.js`, `tools/notice-words.txt`). Theme vũ trụ như các game Bit khác ([[bit-ho-so-ca-nhan-hoa]]).

## Phiếu Week 8 — kết quả (46/50)
- Phần I (10 từ nhìn hình) và II (15 nghĩa → từ): **đúng hết**. IV sửa lỗi 5/5. III khoanh đáp án: sai **câu 4** (chọn *had / would have helped*; đúng *had / would help* vì "this weekend" chưa đến → loại 2). V viết lại: **V.3 `could played` −0,5; V.4 `wouldn't talked` −0,5** (lỗi lặp lại từ WISH tuần 6–7: động từ sau could/wouldn't phải nguyên mẫu). VI đọc hiểu: câu 5 *engineering and buildings* Bit viết thiếu **s** → cô ghi 0; câu 7 viết *relaxation* rồi sửa *culture*.
- Một chỗ cần lưu ý: V.1 Bit viết *If she had checked the weather, she would have worn the wrong clothes* — cô vẫn ✓ nhưng **nghĩa ngược** (đáp án đúng nghĩa: *wouldn't have worn the wrong clothes*). Game lưu đáp án đúng nghĩa; nếu cô muốn chấm theo cách khác thì sửa ở `W8-V-1`.
- Điểm từng ý không in rõ trên phiếu → vault không chia điểm chi tiết (tổng 46/50 mới chắc).

## Cấu trúc game (theo yêu cầu "từng chặng, từng thì động từ")
- **Game 1 · Pháp Sư Ngữ Pháp — Vùng A — Ngữ pháp theo từng thì/cấu trúc (11 chặng, 198 câu)**: G1 quá khứ đơn · G2 đọc -ed · G3 past perfect · G4 điều kiện 1 · G5 điều kiện 2 · G6 điều kiện 3 · G7 wish hiện tại/could/would · G8 wish quá khứ/chúc · G9 mẫu câu ý kiến · G10 tổng hợp nhận diện thì · **G11 bổ sung** (present perfect, past continuous, điều kiện 0, quan hệ, question tags — đã dạy nhưng ngoài TB). Câu "gr" lấy đúng ví dụ của cô (máy tìm lại nguyên câu trong raw); câu "own" vault soạn cùng cấu trúc (không thêm ngữ pháp ngoài bài trừ G11).
- **Game 2 · Boss Cuối Week 8 — Vùng B — Phiếu Week 8 giống hệt (3 chặng, 50 câu)**: P1 (I + II 1–8) · P2 (II 9–15 + III) · P3 (IV sửa lỗi + V viết lại + VI đọc hiểu "Ancient Roman baths" có bài đọc trong khung). Câu Bit từng sai đánh ★ trong lời giải.
- **Game 3 · Thợ Săn Từ Vựng — Vùng C — Từ vựng Unit 4–8 (13 chặng, 224 câu)**: nghĩa → gõ từ (chính tả, có gợi ý chữ đầu + số chữ) xen chọn nghĩa; mọi từ trong danh sách TB đều là câu **gõ**. Unit 8 là bổ sung (TB không liệt kê).

## Kiểm bằng máy (đã chạy 19/11)
- `node tools/check-data.js` → **khớp 100%**: 103 câu `gr` có nguyên câu đúng trong raw và đáp án nằm trong câu đó; 50 câu `w8` khớp khoá phiếu chép từ raw (kể cả nguyên văn bài đọc và đề sửa lỗi); 170 dòng Rv khớp từng dòng ảnh; **145 từ TB → thiếu câu gõ: không**; Rv sót từ: không; không chặng nào >20 câu; vị trí đáp án mc 38/38/37 (A/B/C); soát mẫu lỗi ngữ pháp (didn't+V2, could+V2, wish+will, if+would, had+V nguyên mẫu…) trong mọi đáp án — không lỗi.
- `node tools/real-test.js 400 games/<mã>` (headless Chrome, chạy riêng cả 3 game: 11 + 3 + 13 chặng): mọi câu gõ nhận đúng / HOA+dấu chấm / sai; Next không khoá; ngọc = số câu đúng; chốt lượt 2 lần không ghi đè; reload giữ dữ liệu; nhạc quest; không tràn ngang; không lỗi JS. Đã xem ảnh chụp trang chủ + câu sửa lỗi.
- Verify Artifact: link có trong `Artifact list` của Duyên; `publish.html` có glow/gradient/`BitKit`.

## Điểm cần Duyên xác nhận
1. **Share 3 link** cho Bit; Bit chơi theo vòng (Đo → Vá) rồi **Sao chép kết quả** gửi vào chat để biết chặng nào hổng.
2. **Nghĩa 54 từ "vault soạn"** (từ có trong TB nhưng cô không phát bảng nghĩa) — cô/Duyên đối chiếu nếu thấy lệch.
3. **IMG_1402 và IMG_1406** trong folder Ôn tập không có file → có thể thiếu 1 trang Reviewer (Unit 4 trang 2?). Game phủ đủ 100% danh sách TB nên không ảnh hưởng thi, nhưng nên hỏi cô còn trang nào không.
4. **Giữ hay bỏ G11 và Unit 8** (ngoài TB): mặc định giữ vì cô đã dạy.
5. Bit chưa có phiếu riêng cho Past perfect, điều kiện 1–2, Unit 4–6 → khi up phiếu tuần 9–12 sẽ rút lỗi thật và thêm câu nhắm đúng chỗ.
6. Chưa dựng: Nghe, Viết (Xưởng Viết), Đọc Unit 4–6 — xem [[bit-chien-luoc-su-dung-game-on-hk1]].

## Cách dùng gợi ý (theo vòng ôn HK1)
Vòng Đo: mỗi chặng ngữ pháp 1 lượt, Chế độ ôn (chấm từng câu) — chặng <65% thêm 1 khối vá; từ vựng chơi theo Unit, mỗi ngày 1–2 chặng ≤20', sai ghi sổ lỗi, chơi lại sau 2 ngày rồi 6 ngày ([[bit-chien-luoc-on-hk1-cambridge-17-11-9-12]]). Phiếu W8 chơi sau cùng như "thi thử" bài của cô.
