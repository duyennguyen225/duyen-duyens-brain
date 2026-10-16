# Bàn giao — trạm xuất phát cho phiên mới

Đọc trang này **đầu tiên** khi mở một phiên làm việc mới trong vault (dù là Duyên hỏi tiếp, hay
một phiên/agent AI khác tiếp quản). Mục đích: khỏi phải lục lại `wiki/log.md` (dài, theo thời gian)
hay đi tìm link game rải rác trong Drive/production/ mỗi lần. Trang này **không** thay thế log.md
hay các hub — chỉ là bảng điều khiển tổng hợp, luôn trỏ tới nguồn chi tiết.

**Quy ước cập nhật**: cuối mỗi phiên có thay đổi đáng kể (ingest lớn, sản phẩm mới, quyết định của
Duyên), **trước tiên tự hỏi** (chốt 30/9, xem [CLAUDE.md](../CLAUDE.md) mục "Đóng gói tri thức
mới"): phiên này có kỹ thuật/quy tắc mới nào mới chỉ nằm trong mô tả wiki, chưa được đúc vào code
dùng chung hoặc checklist của skill chưa? Nếu có — xử lý luôn (thêm vào kit/skill tương ứng), hoặc
nếu chưa kịp thì ghi rõ vào mục "Đang chờ Duyên quyết" bên dưới để không bị quên. Sau đó mới cập
nhật 3 mục: Cập nhật gần nhất, Sản phẩm đang dùng ngay (nếu có game/sheet mới), Đang chờ Duyên
quyết. Không cần làm bước này cho việc vặt/nhỏ.

## 🕒 Cập nhật gần nhất (mới nhất trên cùng)

| Ngày | Việc chính | Commit |
|---|---|---|
| 16/10/2026 | **Chốt phiên 15-16/10**: Duyên xác nhận In đề chạy; xoá link Artifact thừa; tạo lại Sheet "Game Ôn Tập - Bit" (ID mới, thêm Phòng Thi DGS); lưu ý "chuyện thật của nhà mình" cho Văn chủ đề 2 (ông bà), 5 (làng–phố) hiện ngay mặt trước thẻ Cổng Chinh Phục (game version 6). Push theo yêu cầu Duyên | `d53e563` + commit bàn giao bổ sung |
| 15-16/10/2026 | **Bổ sung game Phòng Thi DGS** ([link](https://claude.ai/artifact/8fQWEFvgotzHyGE5ZBKZ96), version 5): sửa nút In đề (iframe chặn `window.print()` → tải file .html dàn trang, capability `downloads`) · đề **Toán Bẫy dấu phẩy** 20' (Duyên quan sát Bit hay sai vị trí dấu phẩy — dữ liệu lỗi thật đầu tiên) + thẻ M13-M16 · đề **Anh Leader** 30' + **Văn Đầu đàn** 15' · kho câu hỏi thêm **lăng kính người lãnh đạo** (Anh C2, D10; Văn 9) và **"We are one" — nhân loại chung không biên giới** (Anh C3, D11; Văn 10; 3 câu nối vòng) · **cửa LEVEL 2 "Cổng Chinh Phục"** 109 câu hỏi làm sâu, 3 cấp, nhiệm vụ phụ mở rộng bài viết (module riêng, không sửa game cũ). Tầng 3 đã đúc: skill `game-hoa-bai-hoc` (in qua downloads; khung Phòng Thi; thêm phần mới = module riêng), `drive-doc-ghi-nguon` (quét folder con; tự đọc nguyên văn trước khi trích) | `8af2556` |
| 15/10/2026 | **Game "Phòng Thi DGS"** [link](https://claude.ai/artifact/8fQWEFvgotzHyGE5ZBKZ96) (4 agent Sonnet: 3 soạn đề + 1 dựng engine; điều phối viên ghép, tính lại đáp án Toán, rà trắc nghiệm, chạy headless 6 đề trọn luồng). Ingest nguyên văn K6/K8 + 6 ảnh Note đề 2025; tích hợp bổ sung vào thân kho 3 môn; mục E2 Anh (cách lập ý 2' + quét lỗi 5', có ví dụ). **Chưa cập nhật Sheet "Game Ôn Tập - Bit" trên Drive** — chờ Duyên | `8af2556` |
| 15/10/2026 | **Phân tích 3 môn ĐGNL (điều phối agent Opus/Sonnet/Haiku)**: [[bit-dgnl-anh-phan-tich-va-kho-cau-hoi]], [[bit-dgnl-van-tieu-chi-va-kho-cau-hoi]], [[bit-dgnl-toan-tieu-chi-va-kho-cau-hoi]]; lịch thẻ memo gộp + "một trang vào phòng thi" ở [[bit-dgnl-focus-3-mon-va-ke-hoach-thi-thu]] mục 9-10. Tra web: DGS không công bố gì về Văn/Toán → tiêu chí là suy luận. Kho câu hỏi dùng từ T11 cho phỏng vấn | `8af2556` |
| 15/10/2026 | **Lịch tuần 12/10 v2 + ĐGNL 18/10**: Duyên báo thực tế T2-T4, đề thi thử chưa làm, ra khỏi nhà 7h/có mặt 7h30. Dựng [[bit-lich-tuan-2026-10-12-v2]], [[bit-dgnl-focus-3-mon-va-ke-hoach-thi-thu]] (focus Anh/Văn/Toán, thi thử 2 đợt: Toán+Văn T5 15/10, Anh 90' T7 17/10), bộ 16 thẻ `production/bit-dgnl-radar-nhanh-the-de.md`. Chờ Duyên chọn: đợt 2 Anh đủ 90'/35'/bỏ; bóng rổ + Toán BG2 T6 16/10 | `8af2556` |
| 13/10/2026 | **Tổng hợp việc còn mở + câu hỏi làm sâu cả 6 câu luận** (Bit đã nộp luận T6 9/10, Duyên xác nhận 13/10) → trang mới [[bit-luan-6-cau-cau-hoi-lam-sau-tuan-12-10]] (bảng việc còn mở theo câu + câu hỏi nối ★ cho Q1-Q6 + câu hỏi chéo; câu Q1 là AI đề xuất, chưa chạy). Duyên sẽ cập nhật các bản final tối 13/10. **Bàn giao sáng 14/10: dựng lịch chi tiết tuần 12/10 (v2)** — xem mục "Đang chờ" | *(commit phiên 13/10, hàng 2)* |
| 9/10/2026 | **Q4 và Q5 luận DGS: đã có bản nháp tiếng Anh của Bit, chưa chốt.** Q4 (Karate + gia đình): lần 3 chấm 8/10, **bản cuối chấm 8/10** (bỏ câu mẹ cắt từ → Q5); đoạn 2 còn 4 câu khẩu hiệu (game logic / mindset ×2, Scratch, "family helped" ×3), lên 9 nếu đoạn 2 có một chi tiết thật hoặc bỏ — Duyên/Bit quyết. Q5 (Covid): lần 2 **5/10** → lần 3 **6/10** → lần 4 **6/10 (sát 7)**; cảnh dỗ Bool đã có thời điểm, lời, cử chỉ; còn thiếu: lời hứa "how I helped others… avoid getting sick" chưa thực hiện, đoạn bài học phòng dịch, danh sách "family helped me" chung chung, mới một cảnh. Raw: 5 file `raw/bit/2026-10-09-bit-q4-*`, `bit-q5-*`. Chưa ghi vào trang luận (mục 11i chỉ có điểm Sheet) | *(commit phiên 13/10)* |
| 9/10/2026 | **Q3 luận DGS chốt nội dung (chấm 6 → 5 → 7 → 8 → 9/10).** Khung 3 mảnh cho mỗi lý do: A DGS có gì (memo ấn tượng do chính Bit ghi) – B Bit có gì khớp (chuyện thật, lời Bit) – C Bit sẽ làm gì; hai lý do khác loại (tự dựng CLB / tôn trọng khác biệt). Bit tự chọn **CLB khoa học**, thêm cảnh lớp trưởng (Thái Dương) và cảnh đồng phục lúc 6 tuổi (sợ khác biệt → bây giờ sẽ vào lớp), cả hai cảnh đã khép. Bối cảnh Duyên: đồng phục chỉ là một khoảnh khắc trong giai đoạn Bit áp lực khi học võ, không phải nguyên nhân muốn bỏ võ. AI tự đính chính 3 chỗ (cộng sai điểm, gắn nhãn "chung chung" cho câu chủ đề/kết, lấy độ dài làm lý do trừ điểm). Trang mới [[bit-luan-q3-buoi-hoi-va-luyen-ke]] (câu hỏi nối + bảng luyện kể phỏng vấn 3 cảnh); mục 11k trang luận; raw `raw/bit/2026-10-09-bit-q3-ban-sheet-va-ban-chot-tieng-anh.md` | *(commit phiên 9/10, Q3)* |
| 9/10/2026 | **Q2 luận DGS chốt nội dung.** Từ bản Sheet lạc đề 3/10 → buổi hỏi chân dung (Bit chọn Bền chí · Hiếu kỳ · EQ) → 5 bản nháp tiếng Anh → **bản lần 5 chấm 9/10**. Quyết định của Duyên: ước mơ Robotics thoáng qua ở Q2, ô tô bay → Q6; số năm bóng rổ theo Bit nhớ; form không giới hạn từ/câu (chỉ ≤ 1-2 đoạn), in thêm bản giấy được; Bit không muốn mô tả phần mẹ đồng hành → bỏ. **Trang mới** [[bit-dgs-tim-gi-o-mot-dua-tre]] (tóm tắt 1 trang DGS tìm gì ở một đứa trẻ); mục 11f-11h trang luận; skill `bit-luan-dgs` thêm luật 9-12 + bước verify giới hạn form. Raw: các file `raw/bit/2026-10-08/09-bit-q2-*` + buổi hỏi | *(commit phiên 9/10)* |
| 9/10/2026 | **Q1 luận DGS chốt** (2 → 6 → 8 → chốt, 10/10 theo thang nếu sửa số): sửa còn lại "Since I was 7", bỏ "8 years", "for example 10 days" (Bit nhớ 10), động từ về dạng gốc; Duyên giữ vài lỗi ngữ pháp nhỏ có chủ đích. Ghi ở mục 11c. Không sửa Q1 nữa | *(commit phiên 9/10)* |
| 9/10/2026 | **Triển khai luận câu 6 (ước mơ).** Chấm bản Sheet ~6/10; nhận bàn giao Q4 (tháp/"curiosity from dad", Scratch) + Q2 (ước mơ Robotics, ô tô bay). Kịch bản buổi hỏi: [[bit-luan-q6-buoi-hoi-uoc-mo]]; mục 11j trang luận. **Chưa có lời Bit** — chờ Duyên chạy buổi hỏi (ước mơ chính, việc đã làm, câu "fight" Bit giải thích sao, tháp) | `8424888` |
| 9/10/2026 | **Triển khai luận câu 4 (gia đình).** Chấm bản Sheet 4/10, bản Duyên dán 6/10. Chốt: Q4 giữ mạch Karate + gia đình đồng hành (luyện tập, thi đấu, thua; lý do muốn bỏ cụ thể thay vì "khó"); chuyện cả nhà cùng làm lúc Covid và cảnh mẹ cắt từ chuyển sang Q5. Kịch bản buổi hỏi: [[bit-luan-q4-buoi-hoi-gia-dinh]]; mục 11i trang luận. **Chưa có lời Bit** — chờ Duyên chạy buổi hỏi (cảnh thua Karate, lý do muốn bỏ, một việc cả nhà làm lúc Covid cho Q5) | `8424888` |
| 8/10/2026 | **Rà các phiên gần đây, đúc 2 skill mới** (tầng 3): `drive-doc-ghi-nguon` (đọc nguyên văn Sheet/Doc qua `download_file_content`→base64, không tin `read_file_content` bản cắt; ghi/verify Drive — gom từ `bit.md`, `game-hoa-bai-hoc`, `bit-luan-dgs`) và `dong-phien-ban-giao` (rà git thật, 3 tầng, log/ban-giao, hash — vì ban-giao lệch thực tế ≥5 lần) | `58cc247` |
| 8/10/2026 | **Sửa skill `bit-lich-trinh` bước 4 theo quy tắc "mỗi tuần một trang lịch riêng"** (tầng 3): tuần mới → trang `bit-lich-tuan-<T2>.md`, đổi lịch → bản `-v2`, đổi khung chuẩn → `bit-tkb-tuan-chuan-v<N+1>`; trang tổng quan không còn chứa bảng ngày; có bước verify bằng `git diff --stat`. Sửa `ban-giao` (điền hash, bỏ "chưa commit") | *(commit phiên 8/10)* |
| 8/10/2026 | **Luận DGS câu 2: chấm lại bộ 6 câu, đổi cách tiếp cận, đúc skill.** Bản Q2 trong Sheet là bản gói lại từ câu khác (lạc đề, trùng) → điểm chỉnh Q2 4→3, Q3 7→6, Q6 8→7 (TB ~5,3), thêm cổng "đúng đề". Q2 đi **chân dung trước, giá trị sau**: kịch bản buổi hỏi Bit chiều 8/10 ở [[bit-luan-q2-buoi-hoi-chan-dung]]; chân dung theo mẹ + độ phủ + chỗ trùng ở mục 11f [[bit-dgs-tieu-chi-chon-loc-va-luan]]. **Tầng 3 đã đúc**: skill `bit-luan-dgs` (gọi ở phiên sau để chấm/rà độ phủ/dựng buổi hỏi) | `58cc247` |
| 8/10/2026 | **Vá lỗi "không có Next" ở câu tự luận — game Ngân Hàng Vũ Trụ.** Hai nguyên nhân: Next chỉ sáng sau khi bấm cả "Xem đáp án" lẫn nút tự chấm; và câu đã chấm từ lần trước bị kẹt (guard chặn nút, Next khoá). Bản vá: `production/bit-ngan-hang-vu-tru-ti-so-phan-tram.html` (mở cùng thư mục với `bit-game-kit.js`), verify bằng headless Chrome. **Link Artifact cũ chưa được vá** (không ghi đè được). Tầng 3 đã đúc vào skill `game-hoa-bai-hoc` bước 6 | `ed8bcbb` |
| 7-8/10/2026 | **Chấm bộ 6 bài luận mới của Bit + dựng thang chấm.** Thang 5 tiêu chí × 0-2 (đúng đề · chân thật cụ thể · tư duy/chuyển hoá · phủ giá trị · sẵn sàng phỏng vấn), 3C + 7 phẩm chất Riverdale–KIPP đếm bằng chứng ●/◐/○ → [[bit-dgs-tieu-chi-chon-loc-va-luan]] **mục 11**. Bộ 6 bài trung bình ~4,8/10 (Q1 2 · Q2 4 · Q3 7 · Q4 4 · Q5 4 · Q6 8); yếu nhất Community + tự chủ. **Q1 viết lại 3 vòng: 2 → 6 → 8/10** nhờ chất liệu mới **Kids A-Z** (tự học ~4 năm, thử thách tự đặt 7 → 180 ngày; mục 10d). Đề xuất phân bổ lại 6 câu (Karate→Q2, mẹ đồng hành→Q4, Covid chỉ Q5, Kids A-Z chỉ Q1). Sửa số mầm non 30'→~1h/ngày, Speaking = lớp cô Cathy từ giữa lớp 2 | `ed8bcbb` |
| 7/10/2026 | **Giai đoạn "tương tác tạo giá trị thật" — phần 1: trò chuyện bố mẹ–Bit.** Trang mới [[bit-tuong-tac-gia-tri-that-tro-chuyen-bo-me]]: bố mẹ mở bằng bài học/cảm xúc (khung C-C-H-Ú), gợi Bit chia sẻ; 8 cổng chủ đề (delta, vấp thật, tự quyết, cho–nhận, thế giới, gốc rễ gia đình, tưởng tượng, cảm xúc) dựng từ gốc rễ DGS/founder + chia sẻ phụ huynh–học sinh K6/K8 + đề 3 năm; xếp vào các tối 8-18/10 trên slot Chia sẻ sẵn có (không thêm giờ). Bản đề xuất chờ Duyên | `ed8bcbb` |
| 7/10/2026 | **Chốt lịch Bit theo tuần (lần 12).** Present 45' (T2 18h-18h45, T6 19h-19h45), Piano nghỉ đến 12/2026, tranh bỏ, bóng rổ đội tuyển T3/T4/T6 đến hết T10, TIMO 90' tối T7 10/10, ĐGNL CN 18/10 8h-11h30. **Quy tắc mới: mỗi tuần 1 trang lịch riêng, lịch chuẩn đổi → ra version mới** → [[bit-lich-tuan-2026-10-05]], [[bit-lich-tuan-2026-10-12]], [[bit-tkb-tuan-chuan-v2]]. Luận chép tay: tối 7/10 Bit chưa chép câu nào → xếp phương án A (4 câu tối nay, 2 câu T5) | `eab38d5`, `af1473e` |
| 1/10/2026 | **Tiếp nhận vai chiến lược DGS (Opus điều phối, Sonnet/Haiku làm).** Ingest "Tổng hợp viết luận_Bit" + "DGS_Tổng hợp review đề thi" → đánh giá Q1-Q5 + bảng 6 câu form 2026 ([[bit-dgs-tieu-chi-chon-loc-va-luan]] mục 10), trang mới [[bit-dgs-dgnl-phan-tich-de-3-nam-va-ren-viet]], lịch 2-18/10 ([[bit-thoi-gian-bieu-hien-tai]]) | *(xem git log 1/10)* |
| 1/10/2026 | Game mới "Ngân Hàng Vũ Trụ" (Bit, Tỉ số % Chuyên đề 2, 8 đề/72 câu, engine v5 thêm `mkFill`/`mkEssay`) + 3 vòng sửa liên tiếp cùng ngày: (1) thiếu glow, (2) bố cục lưới phẳng → bản đồ cổng/huy hiệu (tham khảo Bool), (3) "đã dùng BitKit vẫn mờ" → phát hiện BitKit tự nó thiếu 3 kỹ thuật của Speed Rounds #1, thêm `BitKit.btnLedge()` | `dccc65c` |
| 30/9/2026 | Đúc skill mới `dung-bo-thiet-ke-game` (quy trình dựng bộ màu/phát sáng cho 1 người chơi), phản ánh vào `game-hoa-bai-hoc` + hồ sơ Bit/Bool + kiến trúc Game Tác Tạo + CLAUDE.md | `d820010` |
| 30/9/2026 | Phát hiện Bool cũng thiếu "tầng 2" (2 game đẹp do chép tay CSS, không phải kit) — đúc `production/bool-game-kit.css`, đồng bộ với BitKit | `481d398` |
| 30/9/2026 | Vá lỗ hổng "giá trị màu có, kỹ thuật phát sáng thiếu" ở game Bit (thêm `BitKit.glowShadow/spaceGlowBg`, checklist bước 6 skill `game-hoa-bai-hoc`); đúc cơ chế chung **"Đóng gói tri thức mới"** (3 tầng: giá trị/kỹ thuật/quy tắc bắt buộc) vào [CLAUDE.md](../CLAUDE.md) + câu tự hỏi ở đầu trang này | `3d0775e` |
| 30/9/2026 | Đóng phiên bàn giao chiến lược DGS cho Bit: đồng bộ 5 trang Bit (chiến lược, luận DGS, roadmap, TKB) | `cf410c1` |
| 28/9/2026 | Khởi động dòng game mới **"Game Tác tạo"**: kiến trúc, lộ trình, tài liệu chiến lược v1, đặc tả 2 game mẫu (chờ Duyên chốt) | `22ef768` |
| 28/9/2026 | Đúc kết skill `game-hoa-bai-hoc` từ phiên dựng game Tuần 3 Bool (PDF >100MB, ngoại lệ artifact riêng, lỗi mất dấu khi ghi Drive) | `5276041` |
| 28/9/2026 | Gốc rễ trường DGS: người sáng lập, ý nghĩa "Delta", mô hình Riverdale, học bổng | `267d5c0` |
| 28/9/2026 | Sửa link chết game Toán Bit + áp bộ thiết kế chung (BitKit); **ingest Gen** — hồ sơ giải mã gen 11 thành viên gia đình; ingest Bool tuần 3 Tiếng Anh | `6c0ed0a` |
| 27/9/2026 | Lịch tuần Bit 28/9-4/10; game thẻ Speed Rounds #1 + bản in; đề thi thử ĐGNL; bộ thiết kế game chung đầu tiên | `1c1b91c` |
| 27/9/2026 | Chiến lược tổng thể Bit 2026-2027 (bản 2.1): 5 giai đoạn + 5 cổng quyết định | `a2df834` |
| 27/9/2026 | Thiết lập Composio (ghi Google Sheet khi connector MCP lỗi) | `37c4c53` |
| 27/9/2026 | Ingest Toán MathSpace Bit + dựng game "Trạm Vũ Trụ Toán" | `614f0c4` |

Trạng thái Git (kiểm 16/10/2026): phiên 15-16/10 = `8af2556` (nội dung) + `d53e563` (Sheet mới, lưu ý Văn) + commit bàn giao bổ sung; **đã push lên origin/master** theo yêu cầu Duyên (kèm 3 commit 13/10 chưa push trước đó).

## 🎮 Sản phẩm đang dùng ngay (game / sheet / production)

Mọi game tương tác đều publish dạng Claude Artifact (link mở trực tiếp trên trình duyệt/điện thoại,
không cần cài gì). Danh sách đầy đủ + lịch sử điểm số nằm ở trang "kết quả kiểm tra" của từng con —
đây chỉ là bản tóm tắt để bấm nhanh.

### Bit — xem đầy đủ ở [[bit-ket-qua-kiem-tra]]
| Game | Link | Dùng cho |
|---|---|---|
| Trạm Kiểm Soát Anh Ngữ | [chơi](https://claude.ai/artifact/J3JnJHT7Y5ETr1MvY4JFxD) | Up English Day 1-9 |
| Trạm Chinh Phục Day 10-11 | [chơi](https://claude.ai/artifact/7gqbvnNphWaGkKVCWhHeAw) | Up English Day 10-11 |
| Trạm Vũ Trụ Toán | [chơi](https://claude.ai/artifact/NDPeeJqpsyJK1ktbJEsAy4) | MathSpace (số thập phân/%, đề cương + 5 đề giữa kì I) |
| Ngân Hàng Vũ Trụ | [chơi](https://claude.ai/artifact/DbggautjS6sWvN4L4ifFMz) | MathSpace Chuyên đề 2 — Tỉ số % (có câu tự điền + tự luận). ⚠️ **Link này còn lỗi kẹt Next ở tự luận** (8/10); bản đã vá là file `production/bit-ngan-hang-vu-tru-ti-so-phan-tram.html` (chỉ chơi được trên máy Duyên, nếu muốn Bit dùng thì cần đăng link mới) |
| **Phòng Thi DGS** (15-16/10) — 9 đề + Thẻ Memo + **cửa Level 2 Cổng Chinh Phục** | [chơi](https://claude.ai/artifact/8fQWEFvgotzHyGE5ZBKZ96) | ĐGNL 18/10: đề Full + Vắn tắt Anh/Toán/Văn, checklist điểm mấu chốt (Bit tự tick, ba mẹ duyệt), trạm Thẻ Memo theo khung giờ |
| Speed Rounds #1 (thẻ lật) | [chơi](https://claude.ai/artifact/4hKYKrLyDxdZpXHvt8iacM) · bản in `production/bit-speed-rounds-ban-in.pdf` | Nhật ký chất liệu luận, nói về chủ đề luận |

- Sheet Bit (để Bit tự mở, không cần vào vault): [Game Ôn Tập - Bit](https://docs.google.com/spreadsheets/d/1oddtC1ZIgyfqghl_S1YnEneIHsrq8GerzYEV4YQgO5E/edit)
- [Bit - Master Schedule](https://docs.google.com/spreadsheets/d/1t5tWUC8j7j8cEy5NEBs1KoYMAgoi9FN-4ZNtiQ0weUg/edit) (Sheet) ↔ bản md `production/bit-master-schedule.md`
- Đề thi thử ĐGNL #1: `production/bit-dgnl-thi-thu-1-de.md` + `production/bit-dgnl-thi-thu-1-dap-an.md`
- ⚠️ Link cũ `https://claude.ai/artifact/9jHLEJoPb8oC6Hsd8iYnJT` (Trạm Vũ Trụ Toán bản đầu) **đã chết/không dùng nữa** — mọi nơi phải trỏ về `NDPeeJqpsyJK1ktbJEsAy4` ở trên.

### Bool — xem đầy đủ ở [[bool-ket-qua-kiem-tra]]
| Game | Link | Dùng cho |
|---|---|---|
| Nữ Hoàng Unit 2 | [chơi](https://claude.ai/artifact/Dw51xe3UaPkKG84YBfnkkd) | Tiếng Anh Unit 2 (Cambridge) |
| Người Bạn Bí Ẩn — Tuần 3 | [chơi](https://claude.ai/artifact/KNUpjaJ6ADrpjo9vn3BBUy) | Tiếng Anh tuần 3 (từ vựng nơi chốn, đọc hiểu, viết thư) |

- Sheet Bool (để Bool tự mở): tên **"Game Ôn Tập - Bool"**, folder gốc "Bool" trên Drive — ⚠️ ID
  file **đổi mỗi lần cập nhật** (giới hạn Drive API: chỉ tạo mới + trash file cũ, xem
  `.claude/skills/game-hoa-bai-hoc/SKILL.md`), nên **không cache ID cố định ở đây** — mở trực tiếp
  từ Drive hoặc xem ID mới nhất trong [[bool-ket-qua-kiem-tra]] khi cần.

### Gen (giải mã gen)
Chưa có sản phẩm tương tác (game/sheet) — 11 trang hồ sơ tĩnh, xem hub [[gen]].

### Game Tác tạo
Chưa có game mẫu hoàn thiện (2 đặc tả đang chờ Duyên chốt, xem mục dưới). Tài liệu chiến lược v1
cho phụ huynh/Minewise: `production/game-tac-tao-chien-luoc-v1.md`.

## ❓ Đang chờ Duyên quyết (gộp từ mọi chủ đề)

- **🎯 ĐGNL DGS CN 18/10 (ra khỏi nhà 7h, có mặt 7h30)** — việc mở (cập nhật 16/10): (1) **kết quả thi thử giấy #1 Toán+Văn (15/10) — Duyên hẹn gửi sau**; sau mỗi đề trong game bấm "Sao chép kết quả" gửi tớ; (2) T6 16/10: thi thử Anh 90' (đề Full trong game hoặc giấy #1), T7: Anh Vắn tắt 35' hoặc đề Leader; (3) ~~thử nút In đề~~ **Duyên xác nhận in được (16/10)**; ~~link thừa T83ph…~~ **đã xoá (Duyên đồng ý 16/10)**; ~~Sheet Drive~~ **đã tạo lại 16/10** (ID mới `1oddtC1ZIgyfqghl_S1YnEneIHsrq8GerzYEV4YQgO5E`, thêm dòng Phòng Thi DGS, bản cũ vào thùng rác); ~~Văn chủ đề 2, 5 chờ chuyện thật~~ **Duyên chốt: ghi lưu ý vào đề** — kho Văn + thẻ Cổng Chinh Phục hiện "LƯU Ý cho Bit và mẹ: cần chuyện THẬT của nhà mình" ngay mặt trước; (4) kho câu hỏi Cấp 2-3 dùng từ T11 cho phỏng vấn T12 — lọc lại theo chất liệu thật Bit kể.
- **Bit — chiến lược tổng thể**: 2 quyết định đang treo, nhắc lại mốc 5/10 và 10/10 — chi tiết ở
  [[bit-chien-luoc-tong-the]].
- ~~**Bit — luận DGS (1/10)**~~ *(lỗi thời)*: hạn tối T4 7/10 và T5 8/10 đã qua. Mốc hiện hành: **mục tiêu muộn nhất T6 9/10 (hôm nay), hạn thật 12/10**. Còn chờ từ mục cũ: giờ chính xác 2 buổi Present, chốt TIMO 10/10, Piano 17/10 — [[bit-thoi-gian-bieu-hien-tai]] mục câu hỏi.
- ~~**🌅 BÀN GIAO SÁNG 14/10 — dựng lịch chi tiết tuần 12/10 (bản v2)**~~ **ĐÃ DỰNG 15/10**: [[bit-lich-tuan-2026-10-12-v2]]; việc còn chờ Duyên ghi ở cuối trang đó. Nội dung bàn giao cũ:: [[bit-lich-tuan-2026-10-12]] vẫn là **nháp v1 dựng từ 7/10**, chưa cập nhật. Theo quy tắc "mỗi tuần một trang", tạo `bit-lich-tuan-2026-10-12-v2` (skill `bit-lich-trinh`), không sửa đè v1, verify bằng `git diff --stat`. Việc cần xử lý khi dựng: (1) **luận đã nộp 9/10** → gỡ mọi chỗ coi luận còn dang dở (G1 "Duyên xác nhận luận + ảnh + hồ sơ đã nộp đủ" ở T2 12/10 — hỏi lại riêng ảnh/hồ sơ đã đủ chưa); (2) T2 12/10 và T3 13/10 đã qua → hỏi Duyên thực tế đã làm gì (Anh #1, Present T2, Toán BG1 T3) rồi mới xếp phần còn lại; (3) **thêm slot luyện kể miệng phỏng vấn** (đề xuất, chưa được Duyên duyệt: ~10'/tối, mỗi lần một cảnh ★ ở [[bit-luan-6-cau-cau-hoi-lam-sau-tuan-12-10]], tránh T4 chật nhất tuần và T6 taper, nghỉ hẳn T7 17/10 trước ngày thi); (4) các câu **còn chờ Duyên** ở cuối trang lịch v1: địa điểm/giờ/ai đưa Bit đi ĐGNL 18/10, bóng rổ T6 16/10 có tập không, xin nghỉ nhẹ Toán BG2 T6 16/10, slot "tương tác tạo giá trị thật", gán 4 bài rèn viết (Radar / Phóng thẳng / Câu đuôi / Quét lỗi thì) cho T2→T5; (5) tuần taper: sau T6 không nội dung mới. ĐGNL CN 18/10 8h-11h30 (Anh 90' · Toán 40' · Văn 30').
- **Bit — luận DGS, tiến độ (kiểm 9/10)**: **Q1, Q2 và Q3 đã chốt nội dung** (Q1 không sửa nữa; Q3 9/10, mục 11k, Bit còn luyện kể miệng 3 cảnh cho phỏng vấn sau khi nộp luận; Duyên và Bit còn quyết có giữ tên bạn "Thai Duong" trong bài không). Q4, Q5, Q6 đã có kịch bản buổi hỏi, **chờ Duyên chạy với Bit**. Phân bổ: ước mơ Robotics thoáng qua ở Q2, ô tô bay → Q6; Karate + gia đình đồng hành ở Q4; Covid ở Q5. **✅ Duyên xác nhận (13/10): Bit đã chép tay và nộp luận vào T6 9/10 — việc luận DGS xong, hạn 12/10 không còn treo.** Chưa rõ Q4-Q6 nộp bản nào (vault chỉ có Q4 bản cuối 8/10, Q5 lần 4 6/10, Q6 chưa có lời Bit); nếu cần đối chiếu thì hỏi Duyên, còn lại coi là đã đóng. Tầng 3: skill `bit-luan-dgs` đã đúc 8/10; **chờ Duyên gật đầu tách thành 2 skill ngắn** (`bit-luan-dgs-lam-ro`, `bit-luan-dgs-cham`) và bỏ skill lớn.
- ~~**Bit — luận câu 3: tầng 3 chờ đúc vào skill**~~ **ĐÃ ĐÚC (9/10, Duyên đồng ý)** vào skill `bit-luan-dgs` luật 13-16 + mục verify: 4 điểm rút từ phiên Q3, chưa đưa vào `bit-luan-dgs` vì phiên khác đang cân nhắc tách skill thành 2 — (a) mỗi lý do trong câu "hợp ở đâu" cần đủ 3 mảnh A DGS có gì / B Bit có gì khớp (chuyện thật, lời Bit) / C Bit sẽ làm gì, và hai lý do khác loại; (b) câu chủ đề và câu kết bài là khẳng định hợp lệ, không gắn nhãn "chung chung" khi ví dụ đã nằm ở trên; (c) độ dài không là lý do trừ điểm khi viết tay không giới hạn từ; (d) cộng lại tổng điểm bằng phép tính trước khi báo (phiên này ghi 7, đúng 8). Khi tách skill thì đúc luôn 4 điểm này kèm bước verify. Chi tiết mục 11k [[bit-dgs-tieu-chi-chon-loc-va-luan]].
- ~~**Bit — luận câu 2**~~ **XONG nội dung (9/10)**: bản lần 5 chấm **9/10**, nguyên văn ở `raw/bit/2026-10-09-bit-q2-ban-chot-tieng-anh-lan-5.md`, chi tiết mục 11h [[bit-dgs-tieu-chi-chon-loc-va-luan]]. Bit chọn 3 điều: Bền chí (bóng rổ: ghen tị → tập → chỉ bạn) · Hiếu kỳ (Robotics: ngoại khóa, năm đầu vào nhóm thi lớp) · EQ (em dậy muộn). Không bắt buộc: gộp hoặc bỏ câu "another feeling" trùng ý; nói rõ robot nào của Bit. Ngữ pháp chờ cô Cathy. **Việc kéo theo**: Q6 kể ước mơ Robotics + ô tô bay/bánh xe biến hình đầy đủ, không lặp nguyên câu ước mơ đã có ở Q2.
- **Bit — luận câu 5 (9/10: đã soạn kịch bản; Bit đã nộp 3 bản nháp, lần 4 = 6/10)**: bản Sheet Q5 (Covid) chấm lại 4/10 — chưa có cảnh nào Bit nói/làm gì. Kịch bản ~30' + khối "nhà mình hiện giờ" (đo mức Bit hiểu về tài chính) ở [[bit-luan-q5-buoi-hoi-kho-khan]]. **Duyên đã nói (9/10)**: có khó khăn tài chính (mẹ chuyển làm tự do, thu nhập chưa ổn định; học phí cấp 2 chi trả được ~7-8tr/tháng); không có form phụ huynh, khai tài chính chỉ sau khi qua phỏng vấn + thi tuyển; nghề ba mẹ mô tả ở Q4. **Bàn giao từ phiên Q4**: Q5 nhận thêm mặt "cả nhà ở bên nhau" lúc Covid (học, chơi, thí nghiệm, làm bánh, cảnh mẹ cắt từ), giữ cả mặt xa nhà/chăm em — mục 3.0 trang Q5; đề xuất chạy Q4 trước, Q5 sau. **Chờ Duyên**: chọn slot hỏi Bit (hạn thật 12/10); hỏi khối tài chính cùng buổi Covid hay tách; ba có ngồi cùng không (mặc định không); "ba làm game" ở Q4 hay Q5; **Duyên chốt 9/10: bỏ phần tài chính ở Q5, chỉ làm Covid** (khối 3.3 giữ lại; Duyên định đưa khó khăn tài chính hiện tại vào **đợt luyện tập làm sâu cảm xúc của Bit ở giai đoạn sau**, không phải để viết luận).
- **Bit — luận câu 6 (9/10: đã soạn kịch bản, chưa chạy)**: bản Sheet chấm ~6/10; chi tiết ở [[bit-luan-q6-buoi-hoi-uoc-mo]]. **Chờ Duyên**: chốt ước mơ chính (Robotics hay giữ cả vũ trụ); ô tô bay là chuyện Bit tự nghĩ?; chọn slot hỏi Bit (hạn thật 12/10; thứ tự gợi ý Q4 → Q5 → Q6); Bit giải thích câu "Viet Nam is fighting, I will use the robot to fight" ra sao (không giải thích được thì bỏ); tháp là chuyện gì, ở đâu.
- **Bit — đối chiếu giá trị cho luận/phỏng vấn DGS**: chờ Duyên gửi khung giá trị Vietwise / "châu ngọc" để đặt cạnh "delta" của DGS (sự chuyển hoá của mỗi đứa trẻ) và con người thật của Bit — [[bit-dgs-goc-re-truong]] mục 5. Cùng chờ: ngày Bit làm đề thi thử ĐGNL (gợi ý CN 11/10).
- **Bit — điểm số thật**: 3 kết quả kiểm tra còn thiếu điểm/đánh giá thật (KTTĐ1 Up English,
  Day 10-11 chơi thử, minitest MathSpace B5) — xem bảng "Lịch sử kết quả" ở [[bit-ket-qua-kiem-tra]].
- **Game Tác tạo — lộ trình**: chờ Duyên gửi tài liệu giá trị Vietwise, giải thích Minewise là gì,
  sở thích thêm của Bool, và chốt 4 điểm trong 2 đặc tả game mẫu — [[game-tac-tao-lo-trinh]],
  [[game-tac-tao-dac-ta-game-mau]].
- **Gen — 5 câu hỏi mở** phát sinh khi ingest (danh tính "Mỡ", nhầm lẫn tên giữa 2 nhánh gia đình,
  quan hệ thật giữa các nhánh, genotype sai lệch ở 1 báo cáo của Đan Anh, hồ sơ Thành gần trống) —
  xem mục "Ghi chú / câu hỏi mở" ở [[gen]].
- **Bit — game "Trạm Vũ Trụ Toán" chưa được retrofit kỹ thuật glow mới** (cập nhật 1/10: lỗi này vừa
  lặp lại 1 lần nữa — game "Ngân Hàng Vũ Trụ" mới dựng thừa hưởng CSS phẳng từ chính game này rồi bị
  Duyên phát hiện, đã vá riêng cho game mới + skeleton v5): hỏi Duyên có muốn retrofit luôn "Trạm Vũ
  Trụ Toán" (áp `BitKit.spaceGlowBg`/`glowShadow`, đã có công thức sẵn, khá nhanh) hay để tự nhiên
  khi có đợt mở rộng tiếp theo.

- **Lịch Bit — chờ Duyên (chốt 7/10, chi tiết ở phiên sau)**: T6 9/10 có tập bóng rổ không; chốt thi TIMO 90' tối T7 10/10; slot "tương tác tạo giá trị thật" từ 8/10 (game cho bố mẹ + game Bit tự chơi); địa điểm/ai đưa Bit đi ĐGNL 18/10 (8h-11h30). **Luận DGS: hạn nộp thật 12/10, mục tiêu nộp muộn nhất T6 9/10** (lịch xếp phương án A: 4 câu chép tối 7/10, 2 câu T5 8/10). **Nhận xét + tổng hợp bài cô Cathy: để phiên sau.** Danh sách đầy đủ ở [[bit-thoi-gian-bieu-hien-tai]] mục câu hỏi.
- **Bit — trò chuyện bố mẹ–Bit từ 8/10 (đề xuất 7/10)**: chờ Duyên duyệt mô hình (lồng vào slot sẵn có vs thêm buổi), gán cổng từng tối, chọn trước chuyện thật của bố mẹ cho cổng A/B/D/F, gửi khung Vietwise, ba có tham gia không — 6 câu ở mục 8 [[bit-tuong-tac-gia-tri-that-tro-chuyen-bo-me]]. Phần **game cho bố mẹ + game Bit tự chơi**: chưa làm.
- **Game Ngân Hàng Vũ Trụ — lỗi Next (8/10)**: Duyên đã xác nhận bản vá ổn. Còn chờ: (1) có đăng link mới cho Bit dùng trên thiết bị của bé không (link cũ do tài khoản khác tạo, không ghi đè được; nếu đăng thì phải đăng kèm `bit-game-kit.js` và sửa link ở bảng trên + [[bit-ket-qua-kiem-tra]]); (2) tạo skeleton v6 trong `raw/bit/` có sửa lỗi này (v5 còn lỗi — game mới dựng từ v5 phải áp lại quy tắc ở skill `game-hoa-bai-hoc` bước 6).

## ⚠️ Lưu ý vận hành cho phiên mới (dễ vấp nếu không biết trước)

- **DGS = Delta Global School** (dgs.org.vn), không phải "Dewey Global School"; "DGS Adventure" là chương trình của DGS đặt tại cơ sở The Dewey Schools. Các phiên cũ từng loại dgs.org.vn khỏi nguồn — sai. Nghiên cứu trường: đào người sáng lập + mô hình gốc trước, xem [[bit-dgs-goc-re-truong]].

- `config/`, `.env`, `requirements.txt` ở gốc vault **không phải rác** — phục vụ Composio (ghi
  Google Sheet khi connector MCP lỗi). Đừng xoá khi dọn dẹp.
- Drive của Bit/Bool có **3 cách đọc/ghi** (connector MCP / mount `G:\My Drive` cục bộ / Composio) —
  chi tiết + khi nào dùng cách nào ở [[bit]] mục "Nguồn Drive".
- Drive của **Gen** nằm trên tài khoản Google khác (`ngohoangthanhp2@gmail.com`, không phải Drive
  công ty), qua Composio entity riêng `duyen-personal-drive` — **không** cài thêm Composio/`.env`
  riêng trong vault này cho việc này, dùng lại script của repo "AI agent"/Vietwise — xem [[gen]].
- Sheet "Game Ôn Tập - Bool" đổi ID mỗi lần ghi (Drive API giới hạn) — xem ghi chú ở mục sản phẩm
  Bool phía trên, đừng hard-code ID cũ.

## 🗂️ Điều hướng nhanh

- [Mục lục wiki gốc](index.md) · [Nhật ký đầy đủ](log.md) (chronological, chi tiết)
- Hub theo chủ đề: [Bit](bit.md) · [Bool](bool.md) · [Gen](gen.md) · [Game Tác tạo](game-tac-tao.md)
