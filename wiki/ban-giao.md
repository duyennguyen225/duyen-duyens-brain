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
| 8/10/2026 | **Rà các phiên gần đây, đúc 2 skill mới** (tầng 3): `drive-doc-ghi-nguon` (đọc nguyên văn Sheet/Doc qua `download_file_content`→base64, không tin `read_file_content` bản cắt; ghi/verify Drive — gom từ `bit.md`, `game-hoa-bai-hoc`, `bit-luan-dgs`) và `dong-phien-ban-giao` (rà git thật, 3 tầng, log/ban-giao, hash — vì ban-giao lệch thực tế ≥5 lần) | *(chưa commit)* |
| 8/10/2026 | **Sửa skill `bit-lich-trinh` bước 4 theo quy tắc "mỗi tuần một trang lịch riêng"** (tầng 3): tuần mới → trang `bit-lich-tuan-<T2>.md`, đổi lịch → bản `-v2`, đổi khung chuẩn → `bit-tkb-tuan-chuan-v<N+1>`; trang tổng quan không còn chứa bảng ngày; có bước verify bằng `git diff --stat`. Sửa `ban-giao` (điền hash, bỏ "chưa commit") | *(commit phiên 8/10)* |
| 8/10/2026 | **Luận DGS câu 2: chấm lại bộ 6 câu, đổi cách tiếp cận, đúc skill.** Bản Q2 trong Sheet là bản gói lại từ câu khác (lạc đề, trùng) → điểm chỉnh Q2 4→3, Q3 7→6, Q6 8→7 (TB ~5,3), thêm cổng "đúng đề". Q2 đi **chân dung trước, giá trị sau**: kịch bản buổi hỏi Bit chiều 8/10 ở [[bit-luan-q2-buoi-hoi-chan-dung]]; chân dung theo mẹ + độ phủ + chỗ trùng ở mục 11f [[bit-dgs-tieu-chi-chon-loc-va-luan]]. **Tầng 3 đã đúc**: skill `bit-luan-dgs` (gọi ở phiên sau để chấm/rà độ phủ/dựng buổi hỏi) | *(chưa commit)* |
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

Trạng thái Git (kiểm 8/10/2026): HEAD = `78e948d`; các commit đến đó đã push. **Còn chưa commit**: skill `bit-luan-dgs`, trang `bit-luan-q2-buoi-hoi-chan-dung`, skill mới `drive-doc-ghi-nguon` + `dong-phien-ban-giao`, và các sửa wiki phiên luận Q2.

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
| Speed Rounds #1 (thẻ lật) | [chơi](https://claude.ai/artifact/4hKYKrLyDxdZpXHvt8iacM) · bản in `production/bit-speed-rounds-ban-in.pdf` | Nhật ký chất liệu luận, nói về chủ đề luận |

- Sheet Bit (để Bit tự mở, không cần vào vault): [Game Ôn Tập - Bit](https://docs.google.com/spreadsheets/d/1raXOOMHBiuqTt5PeXNEza8pQHugASpBQxNYOPnOHpnU/edit)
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

- **Bit — chiến lược tổng thể**: 2 quyết định đang treo, nhắc lại mốc 5/10 và 10/10 — chi tiết ở
  [[bit-chien-luoc-tong-the]].
- **Bit — luận DGS (1/10)**: Q4 đã đánh giá; hạn cứng bản chép tay tối T4 7/10, nộp T5 8/10. Còn chờ: giờ chính xác 2 buổi Present 30' (lịch đang giả định T2 18h-18h30, T6 19h-19h30), chốt bỏ TIMO 10/10, Piano 17/10, cô Cathy nhận xét kịp trước 7/10 — [[bit-thoi-gian-bieu-hien-tai]] mục câu hỏi.
- **Bit — luận DGS, phiên sau (chốt 8/10)**: (1) Bit sửa nốt Q1 theo 11c rồi chấm lại lần cuối; (2) Duyên chốt phân bổ 6 câu ở 11d (Karate sang Q2, mẹ ở Q4) — chưa xác nhận rõ; (3) chấm lần lượt Q2→Q6 bằng cùng thang (Q2: Karate/Dragon Ball/bóng rổ + chọn chuyện quan hệ; Q4: Bit nói về cách mẹ chơi với em; Q5: 1 cảnh với Bool; Q6: gọt robot chiến đấu + 1 việc đã làm; Q3: bỏ câu mở, giữ "so với chính mình"); (4) **hạn: mục tiêu nộp muộn nhất T6 9/10, hạn thật 12/10** — chưa biết tiến độ chép tay thật; (5) ~~tầng 3 chưa đúc~~ **đã đúc 8/10**: skill `bit-luan-dgs` (thang chấm, cổng "đúng đề", luật 11e, chế độ hỏi chân dung, rà độ phủ).
- **Bit — luận câu 2 (8/10, chờ kết quả buổi hỏi chiều nay)**: Duyên hỏi Bit theo [[bit-luan-q2-buoi-hoi-chan-dung]], dán bảng ghi cho AI → dựng chân dung, Bit chọn 3 điều, soát độ phủ. Chờ: Bit có đồng ý đưa chuyện cảm xúc (điều 3) vào bài không; môn kể "tập từ chưa biết" (bóng rổ hay thứ khác, trừ tiếng Anh/Karate); dọn chỗ trùng ở Q4 (ba làm game, Scratch), Q3 (từ khoá trường), Q6 (độ dài, câu "fight"); chuyện "cho" thật cho Community (Q3/Q5). Bản Q1 viết lại chưa có trong Sheet — cần Duyên dán khi chấm lại.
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
