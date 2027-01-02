

## [2026-11-17] lint | Đóng phiên Cambridge HK1: đúc skill + cập nhật skill

Tầng 3: skill mới `bit-chien-luoc-on-thi-ky` (quy trình ôn kỳ thi đã chạy 2 lần: PET, HK1 Cam); `bit-lich-trinh` thêm quy tắc 3 khối đóng ngày (30' game/hoạt hình + Memohack + nến) và Speaking xong trước tuần thi Nói; `game-hoa-bai-hoc` thêm mục dùng game theo vòng. Ban-giao: hàng mới, hàng Artifact, dòng Trạng thái Git, mục chờ Duyên HK1. Chỗ AI từng vặt: một script cập nhật dòng Git bị thất bại thầm (biểu thức điều kiện), phát hiện nhờ đọc lại; phiên song song để file lạ (v5/v6, danh-sach-artifact) nên không đưa vào commit.

## [2026-11-17] production | Đóng phiên Bool HK1: chốt game Science theo phiếu mới, cập nhật skill
Duyên chốt: game Science của Bool dựng/cập nhật khi up phiếu mới; game kỳ thi = game riêng HK1; hỏi căn cứ đáp án tự suy → quy tắc mỗi câu ghi nguồn. Tầng 3: skill `bool-ingest-tuan` mục 11 (Science, game riêng HK1, căn cứ đáp án, Speaking ghi âm, không hỏi lại điều thông báo đã ghi). Không đúc skill mới: phiên Bit song song vừa đúc `bit-chien-luoc-on-thi-ky` + mục "Dùng game theo vòng ôn kỳ thi" trong `game-hoa-bai-hoc` (commit `cc2f676`) — cùng quy trình, nên hợp nhất thành 1 skill chung cho Bit + Bool sau khi phiên đó commit (đã lặp 2 lần cùng ngày).

## [2026-11-18] lint | Kết phiên rà các phiên gần đây: gom file tồn đọng + đúc bước 9b skill game

Rà git: 3 file tồn từ 13/11 chưa commit (lịch Bit v6 đã được index + v5 trỏ tới; ghi chú "Thực tế" ở v5; công cụ `production/danh-sach-artifact/`). Tầng 2→3: công cụ sinh danh sách Artifact đã có nhưng chưa có trong checklist skill (gen.py tự trỏ "bước 9b" không tồn tại) → thêm bước 9b vào `game-hoa-bai-hoc` kèm lý do + verify. Không đúc skill mới: `bit-chien-luoc-on-thi-ky` + `bool-ingest-tuan` đã phủ; còn chờ Duyên duyệt hợp nhất chiến lược kỳ thi Bit+Bool thành 1 skill (đã ghi 17/11).

## [2026-11-18] ingest | Bool Science tuần 8–9: đối chiếu Drive + dựng game "Smile Clinic" (tiếng Anh)

Duyên báo đã cập nhật phiếu Science Week 8 & 9 → kiểm Drive (mount + API): folder vẫn 9 ảnh sửa 8/11, **chưa có phiếu mới** (Week 8 trống, Week 9 chưa chấm). Duyên yêu cầu dựng game, tham chiếu "Nội dung ôn tập tuần" + nội dung thi HK1 Cam, có chặng kiểm tra từ vựng → raw [2026-11-18-science-tuan8-9-doi-chieu-bang-tuan-va-noi-dung-hk1-snapshot](../raw/bool/2026-11-18-science-tuan8-9-doi-chieu-bang-tuan-va-noi-dung-hk1-snapshot.md) (bảng tuần 8 Science: LB tr.106–109, WB tr.51–52 lệch bản sample; nội dung kiến thức cuối kì; Excel chỉ tới tuần 2/9). Wiki mới: [[bool-science-keeping-healthy-teeth-kien-thuc-tuan-8-9]], [[bool-science-tuan-8-9-tien-do-va-game]]; cập nhật [[bool-science-tuan-1-9-tien-do]], hub Bool, 2 index, [[bool-ket-qua-kiem-tra]]. Game **Smile Clinic** https://claude.ai/artifact/4N5gpV3i8mu4qN1gWxDQkv (`production/bool-science-tuan89/`): 9 chặng 158 câu, 3 chặng từ vựng phủ đủ 47 từ HK1 + energy/nutrients. Duyên sửa giữa phiên: **game Science phải hoàn toàn bằng tiếng Anh** → viết lại toàn bộ data + dịch giao diện, republish version 2 cùng link; check-data có bộ chặn chữ tiếng Việt. Tầng 3: skill `bool-ingest-tuan` mục 12 (kiểm Drive trước khi ingest lại, chặng từ vựng + 2 nguồn trường, game Science tiếng Anh, lệch trang WB, cách publish kit ngoài thư mục); `game-hoa-bai-hoc` bảng tên game; memory `feedback_science_game_english_only`; `production/danh-sach-artifact/artifacts.json` thêm dòng (bước 9b).

## [2026-11-18] ingest | Bool Science Week 8 đã chấm (30/31) + Sheet "Game Ôn Tập - Bool" cập nhật

Duyên up bài làm Week 8: 3 ảnh `IMG_1384–1386` trong `Science/Week 8 & Week 9`, cô chấm **30/31** theo phần (Q1 6/6, Q2 13/14 mất butter, Q3 6/6, Q4 5/5; ô điểm góc đọc chưa chắc) → phụ lục trong [raw snapshot 18/11](../raw/bool/2026-11-18-science-tuan8-9-doi-chieu-bang-tuan-va-noi-dung-hk1-snapshot.md), ảnh ở `raw/bool/assets/2026-11-18-science-w8/`. Bố cục tháp trên phiếu: đỉnh Sugar, tầng 2 Dairy + Protein, tầng 3 Vegetable + Fruit, đáy Carbohydrate. Mọi đáp án game từng ghi "vault suy" được cô xác nhận → game **Smile Clinic bản 3** bỏ nhãn "inferred", thêm cảnh báo ở câu butter. Cùng đợt up có `Science/Week 10`, `Science/Week 11`, `Bool_KHHT_Tuần 11.pdf` (chưa ingest). **Sheet Drive "Game Ôn Tập - Bool"** tạo lại từ `artifacts.json` (12 game, ID mới `1XA8y4jtQvy1hCNtt31Txub-9YzulSiSUps-adW00FJY`), Sheet cũ `1bgjCNbN…` đã vào thùng rác; xuất lại CSV kiểm 13 dòng × 10 cột có dấu đủ.

## [2026-11-18] ingest | Bool Science Week 10 (29/34) + Week 11 (ôn Unit 2) + KHHT tuần 11, 2 game riêng

Duyên up `Science/Week 10` (4 ảnh, cô chấm **29/34**), `Science/Week 11` (4 ảnh, phiếu in, chưa chấm), bảng Kiến Thức Tuần 10, `Bool_KHHT_Tuần 11.pdf` (chỉ thời khoá biểu). Đối chiếu folder trước, ingest → raw `2026-11-18-science-w10-w11-khht11-drive-snapshot.md` + trang [[bool-science-tuan-10-tien-do-va-game]] + [[bool-science-tuan-11-tien-do-va-game]]. Duyên yêu cầu **tách tuần 10 và tuần 11 thành 2 game riêng**: **Sprout Lab** (tuần 10, 8 chặng 140 câu) https://claude.ai/artifact/HZQF1T5wwNQPYT2cAyBURL và **Rocket Launch Pad** (tuần 11, 8 chặng 133 câu) https://claude.ai/artifact/838dKSEm8rndT3ur6mqfzz — mỗi game có 2 chặng kiểm tra từ vựng theo bảng tuần/thông báo HK1, toàn bộ tiếng Anh, check-data khớp 100% + real-test đạt. Lỗi Week 10: young animals ≠ fully grown, Q5d (nhiều bạn cùng thừa hưởng), ghép răng 3/6. Week 11: 33/35 đáp án Bool trùng chuẩn; 2 câu vault nghi sai (Q29 thổi ngược bóng → chậm hơn, Q34 đẩy từ trên → xuống) là suy luận, cô chưa chấm. artifacts.json + gen.py đã cập nhật.

## [2026-11-19] production | Bool: lịch tuần 16/11 bản 3 (đối chiếu KHHT tuần 11)

Duyên yêu cầu đối chiếu KHHT tuần 11 với bản 2 rồi ra bản 3. Tạo [[bool-lich-tuan-2026-11-16-v3]] (áp từ T5 19/11; bản 1, 2 giữ nguyên) + `production/bool-lich-tuan-2026-11-16-v3.html`, đã cập nhật Artifact cùng link https://claude.ai/artifact/EUp5JQsc6jFz52gJT9RJM6. Đổi: BTVN T5/T6 ghi đúng theo KHHT (hạn phiếu Đọc mở rộng tuần 12 là T6 27/11), gán 3 game Science mới (Rocket Launch Pad T5, Sprout Lab T7, ôn tổng CN), long /i/ theo bảng tuần 10, Statistics Math Cam, Reading/Writing theo Unit 4 (bài Moon, compound nouns), giữ trần 45' game/ngày.

## [2026-11-19] production | Bit: lịch tuần 16/11 v2 + tuần 23/11 nháp (T7 ông bà, T2–T3 nghỉ trường)

Duyên báo: T7 21/11 Bit + Bool qua ông bà nội, chiều nghỉ Karate; T2 23/11 + T3 24/11 trường nghỉ Văn hoá Việt Nam; Present cô Cathy kết hợp Speaking Cam và thi DGS. Tạo [[bit-lich-tuan-2026-11-16-v2]] (v1 giữ nguyên) + [[bit-lich-tuan-2026-11-23]] (nháp); thêm mục 12 vào [[bit-chien-luoc-on-hk1-cambridge-17-11-9-12]]; cập nhật [[bit-thoi-gian-bieu-hien-tai]]. Giả định chờ Duyên: UP-ENG sáng T7 vẫn đi, Present T2 vẫn học. Chưa cập nhật Artifact lịch tổng quan; chưa dựng game Phòng Nói.

## [2026-11-19] production | Bit: game Phòng Nói Cambridge + cập nhật Artifact lịch tổng quan

Duyên duyệt dựng Phòng Nói và cập nhật Artifact lịch. Game mới [[bit-phong-noi-cambridge-game]]: 13 phòng cố định (5 cấu trúc ngữ pháp, 4 chủ đề Unit 4-7, 2 thảo luận cặp, 2 nêu ý kiến) + 2 mock, https://claude.ai/artifact/4K1nJG3H5oiH1SsFLANpny (riêng tư, cần Share); check bằng `production/bit-phong-noi-tools/real-test.js` đạt (bắt lỗi `.app{display:flex}` đè `hidden`). Artifact lịch tổng quan https://claude.ai/artifact/BgyGVQeF6w6o7ujMJP5xiL cập nhật v3 cùng link (T7 21/11 ông bà + nghỉ Karate, T2-T3 23-24/11 nghỉ trường, bảng game, giờ chơi). artifacts.json + CSV/md đã sinh lại. Duyên báo sẽ up Math 5CI8, English tuần 8-12, Science Week 11/Enquery.

## [2026-11-19] production | Bit: bảng lịch dán tường tuần 16/11 v2 + tuần 23/11

Duyên yêu cầu dựng bản dán tường cho cả 2 tuần. Sinh từ `production/bit-lich-tuan-tools/build-wall.py` (khung bản 9/11, 9 loại màu, bấm chú giải làm nổi, ngày đã qua mờ): tuần 16–22/11 v2 https://claude.ai/artifact/UgEkgCJJMgrPNpfwSkGxzB · tuần 23–29/11 (nháp) https://claude.ai/artifact/5Q77Vg2gpcVjLpFr5doNvB (riêng tư, cần Share). Dữ liệu bám [[bit-lich-tuan-2026-11-16-v2]] và [[bit-lich-tuan-2026-11-23]]; T2–T4 tuần 16/11 là kế hoạch gốc, chưa có 'thực tế'. Sửa lịch thì sửa data trong build-wall.py rồi publish lại cùng URL.

## [2026-11-19] ingest | Bit English 5CI8: Week 8 (46/50) + Ôn tập cuối kỳ 1 + Kiến thức tuần → ma trận phủ + game Hành Trình Ngân Hà

Duyên up `5CI8_Eng/2. Week 8` (6 ảnh), `3. Ôn tập cuối kỳ 1` (14 ảnh Vocabulary Reviewer U4–8 + Grammar Review; thiếu IMG_1402 và 1406) và `5CI8_chung/Bit_Kiến Thức Tuần_~tuần 10` + PDF thông báo. Raw: `raw/bit/2026-11-19-eng-5ci8-tuan8-va-on-hk1-drive-snapshot.md` (chép từ ảnh; phiếu W8 từng câu + nguyên văn bài đọc; bảng Rv từng dòng; câu ví dụ Grammar Review nguyên văn; tóm tắt English 14 tab). Wiki: [[bit-english-hk1-ma-tran-phu-kien-thuc]] (ma trận ngữ pháp/từ vựng/kỹ năng × tuần × sách × phiếu × chặng) + [[bit-english-5ci8-tuan-8-va-on-hk1-tien-do-va-game]]. Phiếu W8 cô chấm 46/50; lỗi thật: III.4 loại 2↔3, `could played`, `wouldn't talked`, thiếu s *buildings*. Cập nhật hub bit.md, index cong-viec + khai-niem, [[bit-ket-qua-kiem-tra]], artifacts.json.

## [2026-11-19] production | Game "Hành Trình Ngân Hà" — ôn HK1 English (27 chặng, 472 câu)

https://claude.ai/artifact/5DtTFmZdFZUU263kcNqW1D (riêng tư, cần Share). Vùng A ngữ pháp từng thì (G1–G11), vùng B phiếu W8 giống hệt (P1–P3), vùng C từ vựng Unit 4–8 (V1–V13, sinh tự động từ raw bằng `tools/build-vocab.py`). `production/bit-english-hk1-vong/`. check-data khớp 100% (103 câu `gr` tìm lại nguyên câu trong raw, 50 câu `w8` khớp khoá phiếu, 170 dòng Rv khớp, 145 từ TB đều có câu gõ, soát mẫu lỗi ngữ pháp); real-test headless đạt cả 27 chặng; verify Artifact list + CSS glow. Câu `own` (95) và nghĩa 54 từ `vs` do vault soạn, gắn nhãn. Tầng 3: skill `game-hoa-bai-hoc` thêm quy tắc từ vựng theo danh sách thi.

## [2026-11-19] production | Tách bộ ôn HK1 thành 3 game + cập nhật Artifact lịch tổng quan

Duyên thấy 1 game 27 chặng quá dài → tách 3 game từ cùng khung/data bằng `production/bit-english-hk1-vong/build-games.py` (lọc `zone`, khoá localStorage riêng, real-test chạy riêng từng game, đạt cả 3): **Pháp Sư Ngữ Pháp** https://claude.ai/artifact/5DtTFmZdFZUU263kcNqW1D (link cũ, v2) · **Boss Cuối Week 8** https://claude.ai/artifact/XJjz4FhB6QpEL6eyt8a1dV · **Thợ Săn Từ Vựng** https://claude.ai/artifact/RDcaC1zsyZYXzWty4SCeBU. Artifact lịch tổng quan BgyGVQeF6w6o7ujMJP5xiL (v4) cập nhật: thay 2 dòng "Đề xuất dựng" bằng 3 game có link, sửa thứ tự dựng, giờ chơi, mục "Ai dựng, khi nào". artifacts.json + wiki + bàn giao đã đồng bộ.

## [2026-11-23] ingest | Bool English Week 9 đã chữa (2 ảnh IMG_1661/1662) → cập nhật wiki + game Cỗ Máy Thời Gian v2

Duyên cập nhật `Bool/2CI3/English/Week 8 & Week 9`: phiếu Week 9 cô chấm "Very good ★"; sai thật 2 chỗ (III.4 brush→brushed, IV.3 khoanh cả True/False). Raw: `raw/bool/2026-11-23-english-w9-da-chua-drive-snapshot.md` (snapshot 8/11 giữ nguyên, bất biến). Sửa: [[bool-english-tuan-8-9-tien-do-va-game]], [[bool-english-past-simple-didnt-did-va-on-chia-thi-tuan-8-9]], hub `bool.md`, `cong-viec/index.md`. Loại nghi vấn cũ "didn't thiếu động từ". Game v2 (cùng URL https://claude.ai/artifact/1LiVtmzh3csHYMA3yXzQW2): chặng 6 thêm 2 câu nhắm 2 lỗi → 178 câu; check-data 100%, real-test OK. Chưa cập nhật Sheet "Game Ôn Tập - Bool" (số câu chặng 6 đổi 18→20).

## [2026-11-23] ingest | Bool English Week 10 + Week 11 → wiki + 2 game (Phi Thuyền Mặt Trăng, Thị Trấn Hàng Xóm)

Duyên up `Bool/2CI3/English/Week 10` (4 ảnh) và `Week 11` (8 ảnh). Raw: `raw/bool/2026-11-23-english-w10-w11-drive-snapshot.md`. Week 10 cô chấm **25/25 "Super!"** (không sai câu nào; Ex4 Bool gạch thừa often/Don't forget). Week 11: phiếu 14/11 "−3, Well done!" (sai T/F Huge, odd-one-out hand — chọn teeth); phiếu 20/11 chưa ghi điểm, cô sửa thirteen, bỏ "to" ở teaches, sings, people. Wiki: [[bool-english-tuan-10-11-tien-do-va-game]], [[bool-english-unit4-big-sky-va-on-thi-hk1-unit-1-3-tuan-10-11]]; cập nhật hub `bool.md`, 2 index, `bool-ket-qua-kiem-tra`, `artifacts.json` + `gen.py`. 2 game riêng (khung `bool-english-tuan89`): **Phi Thuyền Mặt Trăng** https://claude.ai/artifact/KjWkWem99KbXgGZzcw9WbP (7 chặng 128 câu) và **Thị Trấn Hàng Xóm** https://claude.ai/artifact/WFNKC3biTqzVDSfNNGsT73 (8 chặng 149 câu); check-data khớp 100% + real-test đạt. Chưa ingest: `English/Học kì 1/2CI3_Speaking_Kì 1.pdf`.

## [2026-11-23] production | Bool: lịch tuần 23–29/11 (nháp) + target tuần + mẫu review cuối ngày

Duyên chốt: T2 23/11 và T3 24/11 hai anh em nghỉ học (T2 theo lịch trường cập nhật, T3 ngày Văn hoá); T2 ở nhà ôn, T3 picnic cả ngày; Toán–Văn của Bool giả định thi giống Bit, ngày sau nghỉ Tết Dương lịch (T2 4/1/2027, chưa có thông báo chính thức); phiên này chỉ làm cho Bool. Tạo [[bool-lich-tuan-2026-11-23-v1]] (bản nháp chờ duyệt: lịch từng ngày, bảng target mỗi tuần B/C/D, mẫu review cuối ngày 5 dòng, 2 phương án ôn khi picnic). Cập nhật hub `bool.md`. Chưa dựng Artifact dán tường, chưa dựng Picnic Quest. Chờ Duyên: Võ T2, A/B picnic + bạn đi cùng, ai điền review, ingest `2CI3_Speaking_Kì 1.pdf`.

## [2026-11-23] production | Bool HK1: 3 Artifact (lộ trình, lịch tuần 23–29/11 in A4, review cuối ngày)

Duyên duyệt làm cả 3 hạng mục, lịch mỗi tuần là một Artifact riêng, có bản in A4. Dựng `production/bool-lich-tuan-2026-11-23.html` (https://claude.ai/artifact/5NYXTUsd9CLaEWG9go45Ww; 2 tờ A4 ngang, nút tải bản in bằng `downloads`), `production/bool-review-cuoi-ngay.html` (https://claude.ai/artifact/2qMiLtQP5pQD76frcZg3xD; lưu `db` collection `reviews`, kiểm đọc được, đang trống) và `production/bool-lo-trinh-hk1.html` (https://claude.ai/artifact/AM4cJuEv5gBbq3PHABfiQt). Cập nhật [[bool-lich-tuan-2026-11-23-v1]], `bool.md`, `artifacts.json` + gen.py, `ban-giao.md`. Chưa kiểm hiển thị bản in thật trên máy in/trình duyệt. Chưa dựng Picnic Quest.

## [2026-11-24] production | Bool HK1: dựng lại lịch ít chữ, Selfcheck game + thẻ giấy, bảng game có tick; đúc skill `chien-luoc-on-thi-ky`

Duyên phản hồi bản 23/11 quá nhiều chữ, giao diện bị thu hẹp theo A4. Dựng lại [[bool-lich-tuan-2026-11-23-v1]] theo khuôn bảng dán tường v3 (ô = giờ + ký hiệu + ≤4 chữ; ghi chú, target, Sổ lỗi, chi tiết ra tờ riêng; `@media print` A4 ngang). Mới: `production/bool-selfcheck-giay-cat-roi.html` (8 thẻ A4 cắt rời, https://claude.ai/artifact/CA9JPoa6a9jVAdMLBzaRdX), game Rainbow Selfcheck (viết lại `bool-review-cuoi-ngay.html`, cùng link, khoá ngày chưa tới, WebAudio, pháo giấy), Lộ trình HK1 v2 (bảng 15 game + tick đã chơi + kết quả, db `games`, seed Cỗ Máy Thời Gian c1 10/10 bằng ArtifactData). Cập nhật `artifacts.json` + gen.py. Tầng 3: skill mới `.claude/skills/chien-luoc-on-thi-ky/SKILL.md` (form 11 nhóm câu hỏi + bộ 4 sản phẩm + luật thiết kế + verify) để chạy Bit ở phiên khác. Kiểm: `node --check` 4 file, `ArtifactData` list `games` ở `as_level: view`. Chưa kiểm: in A4 thật, chơi thử Selfcheck trên điện thoại.

## [2026-11-25] production | Bool: lịch v2 (nghỉ ốm 25/11), thẻ Selfcheck có hình + PDF A4, sửa nhãn pha lộ trình

Duyên phản hồi: lịch tuần đã dễ nhìn; thẻ giấy thiếu hình ở chỗ trống bên phải ô vuông, cần PDF để in; picnic 24/11 đã qua (Bool nổi ban nhẹ, nghỉ ở nhà 25/11, cần bài bù + Speaking bù); hỏi "Xong" ở pha A nghĩa là gì. Làm: [[bool-lich-tuan-2026-11-23-v1]] mục cập nhật 25/11; `production/bool-lich-tuan-2026-11-23-v2.html` (đăng cùng link); `bool-selfcheck-giay-cat-roi.html` thêm 5 hình SVG tự vẽ + file `bool-selfcheck-the-cat-roi-2026-11-23.pdf` (Edge headless, `production/build-pdf.py`, đã xem ảnh PDF: đúng 1 tờ 8 thẻ); lộ trình đổi "Xong" → "Đã qua ngày" + cột "Vẫn duy trì". Picnic Quest bỏ. Skill `chien-luoc-on-thi-ky` thêm mục 8–11. Chưa kiểm: in giấy thật, cầu vồng/hình ở các cỡ máy in khác.

## [2026-11-25] ingest | Bool English Speaking HK1: ingest PDF 19 slide + game rút thẻ "Speaking Star Cards"

Duyên yêu cầu ingest `English/Học kì 1/2CI3_Speaking_Kì 1.pdf` và tạo phiên chơi rút thẻ có gợi ý đáp án + nội dung cần đạt. Đọc 19 slide, trích 12 tranh, zoom đếm chi tiết (2 sách trên bàn, 3 bạn ngoài sân). Snapshot [raw/bool/2026-11-25-english-speaking-hk1-drive-snapshot.md](../raw/bool/2026-11-25-english-speaking-hk1-drive-snapshot.md); wiki [[bool-english-speaking-hk1-kien-thuc-va-dap-an-mau]] (khung câu, đáp án mẫu, nguyên tắc 3 mục tiêu/thẻ) + [[bool-english-speaking-hk1-tien-do-va-game]]; game `production/bool-speaking-the/` (40 thẻ, 9 bộ, gợi ý 3 bậc, ghi âm nghe lại, mẹ tick 3 mục tiêu) https://claude.ai/artifact/MaLmNocUn29zxJQiq8NjDh; `real-test.js` toàn OK. Đáp án mẫu là vault suy từ tranh (PDF không in đáp án); 5 thẻ "About Me" vault thêm theo thông báo thi. Đúc skill `bool-ingest-tuan` mục 14 (tầng 3). Cập nhật hub bool.md, 2 index, bool-ket-qua-kiem-tra, artifacts.json + bool.csv/md.

## [2026-11-25] production | Bool Speaking Star Cards bản 2: tab Free/Stage 1A-1B/Stage 2, thẻ lật hồi hộp, đồng hồ 20s/60s, đề mới có ảnh zoom

Duyên khen bản 1 và yêu cầu tham khảo Speed Rounds của Bit: chọn nội dung/chặng, thẻ lật hồi hộp, chặng đúng slide ôn tập, chặng đề tương tự có ảnh chi tiết. Làm: 4 chế độ (Free draw chọn bộ; Stage 1A 17 + 1B 18 thẻ đúng thứ tự slide; Stage 2 = 18 thẻ đề mới + 12 ảnh zoom cắt từ PDF gốc), thẻ úp → rung → lật 3D, đồng hồ THINK 20s / SPEAK 60s (tắt được). Zoom kiểm lại tranh phát hiện lỗi bản 1: balo xanh lá tranh 3 nằm trên ghế (không phải sàn) → sửa data + wiki. `real-test.js` + `check-data.js` toàn OK (58 thẻ = 35 pdf + 18 new + 5 tip). Cùng URL, version 2. Wiki [[bool-english-speaking-hk1-tien-do-va-game]], [[bool-english-speaking-hk1-kien-thuc-va-dap-an-mau]]; skill `bool-ingest-tuan` §14 bổ sung.

## [2026-11-25] production | Bản đồ game Bit/Bool môn × tuần (Artifact); Sheet ma trận Drive đã hủy

Duyên nhờ bảng thấy ngay game nào còn thiếu cho Bit/Bool. AI dựng Sheet Drive trước (sai kiểu), Duyên bảo hủy, làm Artifact theo mẫu "Bản đồ game theo môn" của Lộ Trình Bool. Đã trash Sheet, revert commit, publish Artifact `4XmeuQQTut6mQi1N2dCEf5`; script `production/build-ma-tran-game.py`; artifacts.json thêm Quark + Ki Meter. Ô T1–T5 chưa kiểm với Drive.

## [2026-11-25] ingest | Bool Math Week 11 — Revision Unit 4 & 9 (Statistics), phiếu 25/30

Duyên báo cập nhật folder `Math/Week 11_Revision Unit 4&9` (4 ảnh IMG_1773–1776, mới, đủ trang). Đọc từng câu: đúng hết Carroll (Q1–2), tally, pictogram, block graph; **Q5 Venn (fewer than 6 sides × even number of sides) 3/8** — sai a, b, c, d và đặt hexagon sai vùng. Tạo snapshot `raw/bool/2026-11-25-math-w11-revision-unit4-9-drive-snapshot.md` và trang `wiki/cong-viec/bool-math-tuan-11-thong-ke-tien-do.md`; cập nhật hub Bool, index công việc, bảng kết quả. Chưa dựng game (chờ Duyên). Lưu ý: nét đỏ của cô ở Q5d khó đọc (4 hay 6), vault dùng phép tính 6.

## [2026-11-25] production | Bool Math tuần 11: game "Sở Thú Biểu Đồ" (5 chặng, 83 câu)

Duyên yêu cầu dựng game sau ingest phiếu Statistics 25/30. Khung `bool-math-tuan9` → `production/bool-math-tuan11/`: C1–C2 y hệt phiếu, C3 Venn số cạnh + and/or/NOT (nhắm lỗi Q5), C4 biểu đồ đề mới, C5 tổng hợp (Venn đổi điều kiện có vùng ngoài). Kiểm máy mới trong `check-data.js` (cnt/sel/place/gcount); `real-test.js` 16/16; sửa lỗi hiển thị 2 SVG đặt cạnh nhau (hàm `stack`) và tiêu đề hàng Carroll bị cắt. Artifact `RzZyWRJfoZm2qgczHsoRoj`, thêm `artifacts.json`. Chưa thử trên máy Bool.

## [2026-11-25] ingest | Bit Science 5CI8: Week 9 (Revision Unit 3) + Week 11 Booklet + First Term Test Reviewer

Duyên báo cập nhật 3 folder trong `Bit/5CI8_Science`. Đọc 27 ảnh (6 + 13 + 8), copy vào `raw/bit/assets/2026-11-25-science-w9-w11/`, chép phiếu vào snapshot `raw/bit/2026-11-25-science-w9-w11-booklet-reviewer-drive-snapshot.md`, trang `wiki/cong-viec/bit-science-5ci8-tuan-9-11-on-chac-tien-do-va-game.md`. Điểm: Week 9 ô góc 45,5/56 nhưng điểm trừ ra 49,5 (chưa khớp); Booklet bìa 69,5/80; **Reviewer 22,5/30 chưa tới mốc 24**. `Week 12/Revision Unit 2` còn trống → chưa ingest.

## [2026-11-25] production | 3 game Science "ôn chắc": Mỏ Đá Thiên Thạch · Tàu Cẩm Nang Tinh Vân · Trạm Y Tế Vũ Trụ

Mỗi bài một game (91 + 160 + 62 câu). Khung mới `production/bit-science-mastery/`: thẻ ôn nhanh, Đã thông ≥8/10, Vòng Vá câu sai, sổ lỗi, hẹn ôn lại 2 ngày → ⭐ Vững, Boss tổng hợp. check-data khớp 100% khoá chép riêng từ ảnh; real-test 32/32 mỗi game; sửa lỗi phân bố đáp án dồn một vị trí. Tầng 3: skill `game-hoa-bai-hoc` thêm mục khung ôn chắc. artifacts.json +3 dòng. Link ở wiki trang trên và `ban-giao.md`.

## [2026-11-26] ingest | Bit Math 5CI8 Week 11: Revision Term Test 1 + Term Test 2

Duyên up 6 ảnh phiếu (`5CI8_Math/Week 11/Revision term test 1, 2`). Đọc trực tiếp ảnh → snapshot `raw/bit/2026-11-26-math-5ci8-week11-revision-term-test-1-2-drive-snapshot.md` + wiki [[bit-math-5ci8-tuan-11-revision-test-1-2-tien-do-va-game]]. Test 1 (Unit 14+16) 15/15; Test 2 (Unit 5) 30/30 do Bit tự chấm; vault giải lại 45/45 khớp, không có lỗi thật. Folder Practice test 1 còn rỗng.

## [2026-11-26] production | Game Cổng Không-Thời Gian (Math Cambridge, 3 chặng)

https://claude.ai/artifact/2Xu61WLdD7QCdh3ZSwfG3o (riêng tư). Chặng 1 = Term Test 1 (2 cổng), Chặng 2 = Term Test 2 (3 cổng), Chặng 3 = Tổng hợp thử thách; 104 câu (46 từ phiếu, 58 câu mới vault soạn), 47 hình SVG. Khung Trạm Thí Nghiệm Quark + gom 3 khu; thiếu đơn vị = sai; đồng hồ tắt mặc định (chưa có giờ thi Toán). check-data tính lại đáp án bằng máy khớp 100%, real-test đạt, đã xem ảnh các hình (sửa nhãn bị cắt, số ①–④ quá nhỏ). Code `production/bit-math-hk1-revision/`; artifacts.json đã thêm dòng.


## [2026-11-26] ingest | MathSpace CĐ3 buổi 5 (hình tròn) + đáp án BTVN buổi 4

Folder `Buổi 5_20112026` (phẳng, không Doc nhận xét): 2 PDF MathX (giáo trình B5 hình tròn, đáp án BTVN B4) + 8 ảnh (5 bảng cô + 3 trang sách Bit làm). Raw `raw/mathspace-cd3/2026-11-26-nguon-buoi-5-hinh-tron.md`, wiki [[bit-mathspace-cd3-hinh-tron-kien-thuc]] + [[bit-mathspace-cd3-buoi-5-hinh-tron-tien-do]]. Bit sai bài 2 (đổi cm²→m² chia 100 thay vì 10 000) và bài 6 (45×38,5); đúng bài 3,4,5,7.

## [2026-11-26] production | Tinh Vân Tam Giác v4: 4 chặng + bài giải theo bước + PDF in làm bổ

Cùng link https://claude.ai/artifact/CW8xVVYXhFwUoPTN9Yaajm: chặng `hn1` (cô cầm tay), `hn2` (tự trình bày), `hn3` (đề mới nhắm lỗi Bit), `ht4` (BTVN buổi 4). Kiểu câu mới `gd` (từng bước theo cách cô viết) + nút tải PDF (26 file A4, `tools/make-pdf.js`). **Tìm & sửa lỗi cũ**: đáp số câu «điền» bị `it.n = i+1` ghi đè (game cũ chấm theo số thứ tự câu) → trường `v`; hiển thị làm tròn 3,7994→3,8 → `num()`. Tầng 3: skill `mathspace-ingest-buoi` mục 7.

## [2026-11-26] production | Tách buổi 5 thành game mới «Hành Tinh Tròn» (level 2); game cũ về 9 chặng

Duyên phản đối việc nối vào game cũ (game dài mãi → Bit chán; game cũ có thể đã có kết quả). Game mới https://claude.ai/artifact/7yszdTikFcNpy1xxPqmGmv (4 chặng 59 câu, khung «Lên trình: LEVEL 2»); game cũ v5 = 9 chặng + sửa lỗi + PDF. Skill `mathspace-ingest-buoi` mục 8, memory `feedback-add-not-modify-game`.

## [2026-11-26] lint | Kết phiên: rà phiên 25–26/11, đúc skill `bit-ingest-cambridge-tuan`, Bản Đồ Game v2

Rà git: mọi việc 25–26/11 đã commit + push (HEAD = origin/master `71601e6`). Lỗ hổng tìm thấy: (1) ingest 5CI8 của Bit lặp 5 lần mà không có skill → đúc `bit-ingest-cambridge-tuan`; (2) Bản Đồ Game sót 5 game (3 Science + Cổng Không-Thời Gian của Bit, Sở Thú Biểu Đồ của Bool) và chưa publish lại từ 25/11, đúng loại "quy tắc chỉ nằm trong mô tả" → thêm bước 9c vào skill `game-hoa-bai-hoc`, sửa dict, publish v2 cùng link; (3) trên Drive có `5CI8_Toán Văn/Tuần 10–12` + `Science/Enquery` chưa ingest → ghi vào Chờ Duyên. Theo dõi quyết định bỏ git hook: lần (2) là thêm 1 ca tri thức rơi rớt (đã ghi lý do "chưa đúc vì SKILL.md đang có thay đổi của phiên khác") — báo Duyên.

## [2026-11-26] lint | Bật git pre-commit hook kiểm tra nhất quán (thay quyết định 30/9)

Duyên duyệt xem lại việc bỏ hook sau lần tri thức rơi rớt thứ 2 (Bản Đồ Game). Thiết kế khác đề xuất 30/9: chỉ kiểm chính xác 2 file lệch nhau, không đoán theo đường dẫn. `production/check-vault.py` qua `.githooks/pre-commit` (`core.hooksPath`). Chạy lần đầu bắt đúng 3 lệch có thật, không báo sai; 6 ca thử (sạch, game giả, giữ chỗ hash 1 commit, game thiếu kit…) đúng hết. Duyên rút ngắn mốc đánh giá từ 2 tuần đề xuất xuống **29/11 và 3/12**, để nếu hook có lỗi thì tri thức không rơi rớt suốt mùa thi. Cập nhật CLAUDE.md, skill `dong-phien-ban-giao`, memory.

## [2026-11-26] lint | Skill dong-phien-ban-giao bước 5b: xác nhận đã publish Artifact

Duyên đề xuất thêm bước "hỏi lại AI đã publish chưa" vào quy trình kết phiên, để bịt điểm mù của hook (hook không thấy claude.ai). Chốt dạng phép kiểm có bằng chứng thay cho câu tự hỏi: lấy danh sách file sửa từ git, tìm kết quả publish sau lần sửa cuối, không chắc thì `read` bản trên link để so, ghi "đã publish: link vN" vào ban-giao.

## [2026-11-28] ingest | JF NC2027 — tập huấn giáo viên tiếng Nhật tại Nhật (chủ đề gom nhóm mới `jf-`)

Duyên up bộ hồ sơ NC2027 bản tiếng Nhật (12 file: hướng dẫn chung + 5 hướng dẫn riêng BT/JT/MT/FN-M/FN-J, đơn PDF, 4 mẫu Word, bài tự kiểm tra trình độ) từ `D:/DuyenNT/JP/NC-2027_j/NC-2027_ja`, nhờ tổng hợp input–output. Chép nguyên bản vào `raw/jf/nc2027/` + text trích ở `_text/` (PyMuPDF; `pdftotext` thiếu CMap tiếng Nhật). Tạo hub [jf.md](jf.md), [san-pham/jf-nc2027-5-chuong-trinh.md](san-pham/jf-nc2027-5-chuong-trinh.md) (input–output, bảng so sánh 5 chương trình), [quy-trinh/jf-nc2027-bo-ho-so-ung-tuyen.md](quy-trinh/jf-nc2027-bo-ho-so-ung-tuyen.md) (checklist 6 thành phần). Điểm then chốt: cơ sở giáo dục nộp (không nhận cá nhân); hạn 1/12/2026 13:00 JST; Việt Nam được JF chi vé máy bay; nhánh FN chỉ cho cơ sở dạy người sang Nhật theo Kỹ năng đặc định/Ikusei Shūrō. Chưa biết cơ sở/ứng viên nào nộp — chờ Duyên.

## [2026-11-29] production | Báo cáo thị trường & nhu cầu tiếng Nhật 2026 (VN, Nhật, Trung Quốc, IT/BrSE, tác động AI) — production/nhu-cau-tieng-nhat/ (reports + research_notes); tổng hợp từ nghiên cứu web, chưa đúc thành trang wiki; mục † chưa kiểm nguồn gốc

## [2026-11-29] production | Bit qua vòng 1 DGS: mốc PV + lịch 30/11–13/12

PV DGS 7/12 19:30 (trực tiếp, đã xác nhận); PV IB 12/12 14:30 phòng 2; TIMO 6/12 không đăng ký; chưa thi Nói Cam. Tạo raw 29/11, bit-dgs-phong-van-vong-2, lịch tuần 30/11 và 7/12 (nháp). Chặng: Cambridge HK1 + phỏng vấn. Chờ Duyên: Next Nobel 6/12, các ô đề xuất tuần 7/12, giờ thi Cam.

## [2026-12-05] ingest + production | Bộ câu hỏi trước khi ngủ, 3 chặng theo giá trị DGS

Duyên yêu cầu làm đủ (không rút gọn) bộ câu hỏi gợi mở hằng ngày, chỉnh lại ngày sai trong trang gốc (8 cổng 7-8/10 chưa từng chạy, không phải "bản sau khi nộp luận" như Duyên nhớ — kiểm git log xác nhận chỉ 1 commit, chưa sửa lại từ đó). Raw mới: ví dụ kỹ thuật hỏi của một phụ huynh khác (quá trình học TA, môi trường sống, làng bị tàn phá trong game, liên tưởng cặp từ wind-rumor) — `raw/bit/2026-12-05-duyen-chia-se-vi-du-cau-hoi-tu-duy-tu-phu-huynh-khac.md`. Gộp 8 cổng (bit-tuong-tac-gia-tri-that-tro-chuyen-bo-me) + câu hỏi làm sâu 6 câu luận (13/10) + ví dụ mới + câu Duyên đề xuất (đảo hoang 3 thứ, mang đồ tới tương lai, điều muốn nghiên cứu cả đời) + 3 cặp từ liên tưởng AI nghĩ thêm (chưa kiểm) thành trang mới [[bit-dgs-cau-hoi-truoc-khi-ngu]], chia 3 chặng: Bài luận · Gia đình/người thân · Tưởng tượng-nhìn ra thế giới. Mỗi câu kèm gợi mở theo đúng cách giám khảo DGS thật làm (raw 15/10: cho gợi ý, cho thời gian suy nghĩ). Dựng Artifact dùng mỗi tối: [Trước Khi Ngủ, Hỏi Bit](https://claude.ai/artifact/UpQE9T6A7RQB3L7U9DWBjE) (3 tab chặng, nút chọn ngẫu nhiên 1 câu, bấm mở gợi mở). Không tìm thấy nguyên văn 2 câu Duyên nhớ AI từng đưa ("trái đất bị huỷ diệt", "mang 3 thứ hiện tại→tương lai") trong vault — gần nhất là "đảo hoang 5 thứ" (raw 23/9, 10/15) và "làng bị tàn phá" (ví dụ phụ huynh khác 5/12); đã ghi rõ là mới/chưa kiểm, không nhận vơ là đã có sẵn.

## [2026-12-10] ingest + production | Bool Toán cuối kì I: đề ôn số 1 + bộ đề luyện + game Vương Miện Cuối Kì

Duyên báo `Bool/2CI3/Toán/4. Cuối Kỳ 1` có file mới: chỉ 1 file `Toán_Đề 1.pdf` (đề ôn cuối HK1 của trường, 12 câu, chưa làm/chưa chấm; PDF lỗi font nên đọc bằng ảnh). Duyên yêu cầu: ingest, tạo bộ đề tương tự, tạo game + file tải về in làm tay. Làm: snapshot `raw/bool/2026-12-10-math-cuoi-ky-1-de1-drive-snapshot.md`, trang `wiki/cong-viec/bool-math-cuoi-ky-1-de-on-va-game.md`, game `production/bool-math-cuoi-ky-1/` (EXAMS = nguồn duy nhất cho game + `print-kit.js` bản in; 8 chặng, 106 câu; check-data khớp 100%, real-test 25/25), Artifact https://claude.ai/artifact/L3ZZN9zFo9FtKgyNpRdCKf (+ khai báo capability `downloads`), 4 PDF để trong Drive `Bộ đề luyện/`, thêm dòng artifacts.json + sinh lại Bản Đồ Game.

## [2026-12-12] ingest + production | Bit: chứng chỉ bổ sung + Sheet 53 giải + portfolio PV học bổng IB

Ingest folder Drive `Bit_Chứng Chỉ_Giải Thưởng/Bổ sung 12122026` (48 HEIC, 47 khác nhau, + PET result B1 145) và các giấy cũ (KET, TOEFL Primary, IKMC, MYC, báo cáo Cambridge lớp 4) → [raw bổ sung](../raw/bit/2026-12-12-chung-chi-bo-sung-12122026-drive-snapshot.md), [raw chứng chỉ](../raw/bit/2026-12-12-chung-chi-giai-thuong-drive-snapshot.md). Đọc qua G: lỗi ENOSPC (ổ C: đầy) → đọc qua connector + chép về ổ D:. Sản phẩm: Google Sheet 53 giải/7 danh mục, folder PNG 47 ảnh trên Drive, portfolio PDF 10 trang A4 (tiếng Anh, bộ màu Bit), hướng dẫn nói 3–5'. Artifact bị chặn (thông tin cá nhân trẻ). Tri thức tầng 3: quy tắc HEIC→PNG lưu folder Drive dùng lại → skill `drive-doc-ghi-nguon`. Trang: [[bit-profile-hoc-bong-nguyen-lieu]].

## [2026-12-14] production | Form học bổng Newton: tóm tắt thành tích của Bit

Duyên hỏi một câu trong form đăng ký học bổng Newton. Bản trả lời lấy từ kho 53 giải → `production/bit-hoc-bong-newton-tom-tat-thanh-tich.md`, ghi vào [[bit-profile-hoc-bong-nguyen-lieu]] cùng quy tắc sửa hồ sơ rút từ 4 bản portfolio (tên thật trong văn bản gửi ngoài, số tổng quan ở trang 1, cân đối sáng tối, ảnh có mặt con).

## [2026-12-14] lint | Kết phiên: rà phiên 5–14/12 + đánh giá chốt git hook (trễ hạn 3/12)

Bổ sung việc chưa vào vault: script xoá chữ viết tay (phiên 8/12, trước đó chỉ nằm trong thư mục tạm) → `production/tools/` + [[xoa-chu-viet-tay-tren-phieu-de-in]]. Skill: không tạo skill mới (portfolio và xoá chữ mới làm một lần). Git hook (`.git/check-vault.log`, 26/11 → 12/12, 18 lần chạy): lần chạy đầu 26/11 bắt đúng 3 lệch + 2 trang mồ côi (ghi trong ban-giao); log sau đó 0 lần chặn, cảnh báo C2 xuất hiện 4 lần ngày 12/12 (chưa xác định đúng hay sai vì log không ghi file); `--no-verify`: không thấy trong các phiên đã rà; lọt lưới: chưa rà có hệ thống. Đề xuất giữ hook như hiện tại, chờ Duyên chốt.

## [2026-12-14] ingest | Thủ khoa đai của Bit (5 lần); JF NC2027 dừng

Duyên bổ sung 5 lần Thủ khoa đai (raw mới, trang hồ sơ, bản tóm tắt thành tích). Chưa đưa vào PDF v4/Sheet. JF: Duyên không nộp vì không phải giáo viên đang dạy tại trung tâm nào, nhờ trung tâm khác đứng tên là không trung thực.

## [2026-12-14] lint | Đúc skill `portfolio-hoc-sinh`, sổ sản phẩm theo phiên, sửa skill kết phiên

Duyên yêu cầu. Lỗi tìm thấy ở skill kết phiên: lệnh `git rev-parse --short` hai tham số không chạy; không có bước rà phiên khác; không lưu danh sách sản phẩm. AI trước đó đánh giá portfolio chưa cần skill; Duyên chốt cần.

## [2026-12-14] ingest | Kiến thức tài chính: dòng tiền khi thu nhập không đều (kt-quyen)

Chép gói `dtkd` từ `AI agent/output/ban-giao/` (trừ `nguon/`) → [[tai-chinh]] + 3 trang `tai-chinh-kt-quyen-*` + poster vào `raw/tai-chinh/`. Giữ nguyên thông tin đầu file và lưu ý chưa kiểm chứng. Số liệu cá nhân để ở `tai-chinh-rieng/` (git bỏ qua).

## [2026-12-14] ingest | Tài chính: phương pháp chi tiêu gia đình (kt-quyen 20/9) + dữ liệu cá nhân

Trang mới [[tai-chinh-kt-quyen-chi-tieu-gia-dinh]] (chỉ phương pháp). Số liệu và bài tập cá nhân ghi ở `tai-chinh-rieng/` (git bỏ qua, không chép số vào wiki).

## [2026-12-17] ingest | Bool Toán cuối kì I: 12 ảnh bài làm (Đề 1, 7, 8, 10 + 2 trang lẻ) + game Đài Quan Sát Mười Điểm

Duyên up folder `2CI3` (thực chất nằm trong `Bộ đề luyện/`). Ingest → [snapshot](../raw/bool/2026-12-17-math-cuoi-ky-1-bai-lam-drive-snapshot.md) + [[bool-math-cuoi-ky-1-bai-lam-tien-do-va-game]]. Điểm 8 · 9,25 · 8,25 · 9,5; lỗi: đếm thiếu (tứ giác/đoạn thẳng/loại/hoa), «mua nhiều nhất» và «cần cho để bằng nhau», thiếu «sáng»/phép tính; 2 lần nghi đổi đáp án đúng→sai. Game mới https://claude.ai/artifact/2ueyKqVQ78HjXzKp4WgATZ (8 chặng 116 câu: Đề 7, Đề 8, Đề 10 ×2, 2 phiếu lẻ, 2 LEVEL UP) + 6 PDF in (cùng nguồn `EXAMS`; PDF cũng trong Drive `Bộ đề luyện`). Mã `production/bool-math-ck1-bai-lam/` (thêm `tools/figcount.js` đếm tứ giác bằng máy). artifacts.json + Bản Đồ Game publish lại (cùng link).

## [2026-12-18] ingest | Nhân hiệu của Duyên (thư mục Drive "Nhân hiệu") + gộp hiến chương lớp Học chắc vào CLAUDE.md gốc

Duyên yêu cầu (lớp Học chắc, buổi 2). Nạp 4 tài liệu (Tầm nhìn–Sứ mệnh–Giá trị; Brand Voice DNA; Doanh nghiệp–Sản phẩm; Trụ cột nội dung + 20 câu hỏi) thành snapshot trong `raw/nhan-hieu/`, cộng bản ghi kênh mạng xã hội; **tài liệu "Hành trình cuộc đời" chỉ lưu con trỏ** (nhiều chuyện riêng tư, không chép vào vault vì vault có remote GitHub). Tạo hub [[nhan-hieu]] + 5 trang `nhan-hieu-*`. Ghi mâu thuẫn "Thông Thái"/"Hợp Nhất" và ô ngân sách "500M/tháng" chưa kiểm chứng, chờ Duyên chốt. Gộp hiến chương cá nhân (bản lớp Học chắc, PR #3 repo tro-ly-family-wellness) vào đầu CLAUDE.md gốc, thêm luật số 1: mọi việc tham chiếu 2nd brain. Chưa đọc nội dung Facebook/YouTube (Duyên sẽ yêu cầu khi cần).

## [2026-12-18] lint | Chuyển dữ liệu gen vào rieng-tu/ (chỉ ở máy) + chốt giá trị cốt lõi

Duyên chốt phương án chuyển. Chuyển `raw/giai-ma-gen/`, `wiki/gen.md` và 11 trang `wiki/khai-niem/gen-*.md` vào `rieng-tu/` (cùng cấu trúc), thêm `rieng-tu/` vào `.gitignore`, bỏ khỏi chỉ mục git, sửa link ở bit/bool/ban-giao/index/CLAUDE.md. Không chuyển `raw/tai-chinh/` (kiến thức đã học) và ảnh bài làm của Bit, Bool. Duyên chốt giá trị cốt lõi thứ 5 là **Tĩnh Lặng** (thay Thông Thái/Hợp Nhất) và ngân sách nội dung "500M/tháng" là mục tiêu; cập nhật các trang `nhan-hieu-*`. Lịch sử git cũ vẫn chứa các tệp gen (repo private theo Duyên).


## [2026-12-18] ingest | Nhân hiệu bổ sung: bộ màu, font, ảnh nhận diện, định vị, khách hàng, Ikigai

5 link Drive → 5 snapshot `raw/nhan-hieu/`, 2 ảnh `raw/assets/`, 2 trang wiki mới. Không chép chi tiết đời tư. Chưa có bài viết mẫu thật. Chờ chốt: tuổi khách, câu định vị chính, màu game Bit/Bool.

## [2026-12-21] production | BrSE: JD Sun*, khung 6 level có trục AI, hub brse, skill brse-tieng-nhat-nghien-cuu

Duyên gửi 2 link tuyển dụng Sun* + chat của bạn (6 level: level 2 tự lo cho mình, level 3+ output cho người khác, lên cấp công ty, ảnh hưởng khách). Fetch JD → snapshot `raw/brse/2026-12-21-sun-brse-jd-va-chat-ban.md` (BrSE Middle+ = Grade 5+, N2, ≥3 năm, tối đa 75 tr gross, AIDD). Sun* không công bố khung grade. Bảng đầu chỉ dựa ITSS 2011; Duyên hỏi đã tham chiếu yêu cầu AI của thị trường Nhật/khách chưa → AI trả lời chưa, tra DSS 1.2/2.0, METI 2024, checklist hợp đồng AI METI 2025, hướng dẫn AI Digital Agency 2.0 → thêm 2 trục AI. Gộp thành bảng hoàn thiện 10 cột [[brse-khung-level-nang-luc-ai]]; báo cáo 29/11 rút gọn thành [[brse-thi-truong-tieng-nhat-2026]]; biên bản [[brse-ban-giao-nghien-cuu-2026-12-21]]; hub mới `brse.md`; skill mới `brse-tieng-nhat-nghien-cuu`. Khung là AI tự dựng, chưa đối chiếu 6 level thật của bạn Duyên.

## [2026-12-24] ingest | Up English Day 15–23 + 3 link viết lại câu

Trang [[bit-up-english-day15-23-on-tap]], raw snapshot 24/12. Kiểm đáp án: 59/60 đúng, lỗi ở Rewrite 3 câu 20. Chờ Duyên gửi phiếu điểm chính xác.

## [2026-12-25] production | Kết phiên Up English: lưu Google Sheet + game

Duyên yêu cầu lưu bản Excel thành [Google Sheet](https://docs.google.com/spreadsheets/d/1vJnUaQXrSgR2MYawq0DkgJjFZ-j0hXpAoDk2WbUcRVw/edit) trong folder UP (đã đọc lại đủ 3 tab, chưa bấm thử link). Game [Đấu Trường 5 Ngày](https://claude.ai/artifact/KeJNYVnbeT23fEZanM3dur). Chờ phiếu điểm chính xác của Bit. Sheet "Up_Tổng Hợp" gốc không sửa.

## [2026-12-25] lint | Luat tu gop master + hook tu git pull

Duyen duyet "lam ca 2": them `.claude/settings.json` (SessionStart: git pull --ff-only) va muc dong bo trong CLAUDE.md.

## [2026-12-28] production | Tài liệu quy trình ôn tập tự động (bản thiết kế)

Duyên yêu cầu đóng gói bằng artifact: [9 bước, thao tác, output, chế độ gấp](https://claude.ai/artifact/2QtznSp4xiYGeiievcbzXG). Hướng đề xuất: máy dò bài mới, Duyên duyệt, rồi mới làm; 1 skill chung + skill đọc bài từng môn. Đo thư mục UP: ngày sửa file không tin được (53 file báo mới trong 7 ngày) nên dò theo tên và dung lượng. Chưa dựng skill, script, lịch.

## [2026-12-28] production | Dựng skill on-tap + up-english-ingest + script dò bài mới

Duyên muốn gọi ngay trong Project. Script dò theo tên + dung lượng, thử đúng với 5 môn (UP Day 23: 8 file, bỏ 2 bản trùng); mốc dò đầu tiên lưu 28/12 cho cả 5 môn, nằm ở `.git/on-tap/` (chỉ ở máy): file có trước ngày này không báo là mới dù có thể chưa ingest. Chưa chạy trọn vòng lộ trình/game.
## [2026-12-28] production | Dựng skill `on-tap`, `up-english-ingest`, `production/tools/mon-hoc.json`
Duyên đồng ý chạy thử lệnh 1 dòng. Chưa chạy thử `on-tap up 23` thật; chưa có lịch dò Chủ nhật. Nguồn các môn ngoài UP chưa xác nhận.

## [2026-12-28] lint | Gộp 2 bản skill on-tap dựng song song

Phiên Project (`d42541a`) và phiên trên máy cùng dựng `on-tap`, `up-english-ingest`. Giữ bản trên máy (script dò cần cấu trúc `mon-hoc.json` này), thêm từ bản Project: `da_xac_nhan`, `tab`, đổi `KEY` game, đọc lại Sheet, không chép tên bạn cùng lớp.

## [2026-12-28] lint | on-tap: hiểu cách gõ tự nhiên, luật cho phạm vi rộng

Duyên gõ «on-tap up day 01~day 14», script không hiểu và dừng. Sửa: nhận 23, 22-23, day 01~day 14, buổi 5 đến 6; trên 30 file chỉ đếm theo thư mục; phạm vi trên 3 buổi thì dùng wiki, chỉ đọc nguồn buổi thiếu. Phát hiện: Day 12, 13, 14 (19 file) nay đã có trên Drive, wiki [[bit-up-english-tien-do]] còn ghi «không có file»; chưa ingest.

## [2026-12-28] production | Up English Day 1–14: lộ trình, Sheet, game Hành Trình 14 Trạm

Duyên duyệt lộ trình và chốt: game mới Day 1–14 nhiều chặng, có nâng cao, tổng hợp, về đích; đáp án ghi rõ kiến thức buổi nào; 2 game cũ làm bổ trợ. Đã dựng [game](https://claude.ai/artifact/EhBpQBUcmgd6uNbRTgaHfp) 10 chặng 313 câu và [Sheet](https://docs.google.com/spreadsheets/d/1l5U3m0SdNpYYQdAH6ZYmAjegE40vYao_K9xIQt_Af2s/edit); trang: [[bit-up-english-day01-14-on-tap]]. So với bản duyệt: thêm buổi 6 (T7 9/1, 35 phút) cho chặng Tổng hợp, buổi 2 thêm 10 phút. Sửa thông tin cũ sai: Day 12–14 đã có file, Day 1 học 20/6, tiến độ 1 được 6,40. Kỹ thuật dùng lại: trường `kt` (Day tham chiếu) và bảng đúng/sai theo Day trong khung `production/bit-english-day1-14/`; đáp án sinh từ khoá của cô thay vì gõ tay.

## [2026-12-28] lint | Danh sách game thiếu 4 mục

Duyên hỏi game mới đã vào danh sách chưa. Thiếu Đấu Trường 5 Ngày, Đảo Hình Học, Xưởng hình hộp, Ôn Tin HK1: đã thêm vào `artifacts.json`, bảng wiki; 2 game Up English lên Bản Đồ Game (mục ôn tổng). Sửa trạng thái Share theo `list_artifacts`. Hook không bắt được vì chỉ so `artifacts.json` với bản đồ, không thấy game chưa ghi vào `artifacts.json`. Trang Bản Đồ Game public và Sheet Drive chưa cập nhật.

## [2026-12-28] production | Lịch sử – Địa lí 5 HK1: game Hành Trình Đất Việt, 2 đề PDF

Thi 29/12 nên bỏ bước lộ trình, làm game ngay. Đối chiếu 15 câu đề cương với SGK bản 2026 trên trang NXB Giáo dục; trang: [[bit-su-dia-hk1-on-tap]]. Xếp ngoài Bản Đồ Game (KHONG_XEP) vì môn chưa có hàng theo tuần.

## [2026-12-28] production | Khoa học 5 HK1: game Trạm Năng Lượng Xanh, 3 đề PDF

Đối chiếu 15 câu đề cương với SGK và sách giáo viên bản 2026 trên trang NXB Giáo dục. Phát hiện câu 12 Bit trả lời chưa đúng (đáp án: nước chảy, SGV tr. 68). PDF tạo trong trang bằng pdfmake + quyền `downloads`, vì artifact không cho nhúng PDF. Trang: [[bit-khoa-hoc-hk1-on-tap]].

## [2026-12-29] query | Trường THCS Hà Nội có Cambridge cho Bit

Tra web 28 trường, chia 4 cụm, chấm 6 tiêu chí; làm Sheet trong folder Bit và artifact. Không tìm được danh sách đủ 57 trường Atlantic và Cambridge, mới có tên 6 trường có cấp THCS. Trang: [[bit-truong-thcs-cambridge-ha-noi]].

## [2026-12-29] query | Bổ sung nhóm 57 trường Cambridge

Duyên gửi ảnh Cầu Giấy B, hỏi thêm Cầu Giấy A và các trường khác. Cụm 1 từ 6 lên 18 trường THCS, tổng 39; Sheet bản 2, cập nhật artifact. Trang: [[bit-truong-thcs-cambridge-ha-noi]].

## [2026-12-29] lint | Game Hành Trình 14 Trạm: bổ sung 15 chỗ trống bị thiếu

Duyên báo đoạn điền bị nhảy số, thiếu ô. Nguyên nhân (Claude sai): bản đầu chỉ tạo câu cho một phần chỗ trống, có chỗ điền sẵn đáp án vào đoạn thư, dù file cô có đủ khoá. Nay 328 câu; thêm kiểm tự động trong `tools/check-data.js`.

## [2026-12-30] lint | Kết phiên Up English Day 1–14

Duyên chốt kết phiên. Ghi luật «đoạn điền phải đủ ô» vào skill `game-hoa-bai-hoc` mục 6; cập nhật bàn giao.

## [2026-12-30] production | Sheet gom link lộ trình và game Up English

Duyên chốt: lộ trình và game đã có riêng thì chỉ cần 1 sheet lưu link. [Sheet](https://docs.google.com/spreadsheets/d/1RR-SUuP46Bv-DZnDmbyLbJExhatzjQFUPhROPvwq2sY/edit) trong thư mục UP, cột kết quả để trống (điểm game nằm trên máy Bit chơi).

## [2026-12-30] production | Gom toàn bộ link game Bit vào 1 Sheet
Thêm 25 game vào Sheet "Game Ôn Tập - Bit_NEW" (tổng 35), đã đối chiếu từng ô. Duyên chốt đây là danh sách chính; thêm luật vào skill `on-tap` và `game-hoa-bai-hoc`. Lịch, chiến lược, bảng nhiệm vụ không tính là game.

## [2026-12-30] production | Bổ sung 6 game cô Up English gửi vào Sheet danh sách
Thiếu vì chỉ rà `artifacts.json` (game tự làm). Thêm Rewrite 1-3, Practice Test 10, 11, 14; tổng 41. Đã đối chiếu, dòng cũ không đổi.

## [2026-12-30] ingest | Bit thi thử 3 môn CLC tại MathExpress
Toán 7,25, Tiếng Việt 6, Anh 8, hạng 270/1514. Trang `bit-thi-thu-mathexpress-2026-12`, snapshot trong `raw/bit/`. Chiến lược ôn 3 tháng đã đề xuất, chờ Duyên duyệt.

## [2026-12-31] production | Bit: kế hoạch ôn CLC (Sheet), trang xem cùng Bit, đề thử Anh số 1 PDF, game Phòng Vá Lỗi 51 câu; tổng quan 3 môn, chi tiết môn Anh

## [2027-01-01] lint | Tự kiểm đề thử Anh, game Phòng Vá, Sheet CLC: sửa câu 22, 25 của đề, đáp án nhiễu từ vựng, link tài liệu Day 11/15-22; tạo Sheet bản đã kiểm. Chờ Duyên duyệt lập kho đề chung.

## [2027-01-01] lint | Thêm bước 0 "đối chiếu CLAUDE.md" vào hiến chương và hook UserPromptSubmit (Duyên yêu cầu)

## [2027-01-01] ingest | Wiki hoá CLC: trang chiến lược, trang tài liệu trung tâm, 9 trang kho câu Anh; đề thử, game, Sheet đọc từ wiki (đối chiếu: nội dung không đổi); check-vault thêm luật B4

## [2027-01-01] production | Toán CLC CĐ1 buổi 1 (Hỗn số): wiki kho câu, phiếu + đáp án PDF, game Xưởng Hỗn Số; điểm CĐ3 = 18/20

## [2027-01-02] production | Ghép Toán (22 buổi, 5/1-12/3) vào chiến lược CLC 3 môn; Toán đều 3 buổi/tuần từ 12/1, chờ Duyên duyệt
