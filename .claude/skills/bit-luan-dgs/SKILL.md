---
name: bit-luan-dgs
description: Chấm, rà độ phủ và dựng buổi hỏi để viết 6 câu luận form DGS Adventure của Bit (lớp 5, tiếng Anh, 1-2 đoạn/câu). Dùng khi Duyên nói "chấm câu luận X", "đánh giá bộ luận", "rà độ phủ 6 câu", "làm chi tiết câu N", "chuẩn bị buổi hỏi Bit để viết luận", hoặc dán bản luận mới của Bit. Bắt buộc đối chiếu với ĐỀ FORM (không phải đề lớp cô Cathy), đi từ chân dung Bit trước rồi mới soát giá trị, không viết hộ Bit. Đúc từ phiên 8/10/2026 (bản Q2 lạc đề, gói lại từ câu khác).
---

# Skill: Luận DGS của Bit — chấm, rà độ phủ, buổi hỏi chân dung

Đúc từ phiên **8/10/2026**, sau khi phát hiện bản Q2 trong Sheet là bản gói lại 3 mảnh từ câu khác (lạc đề, trùng chất liệu), và bảng chấm trước đó của AI cũng chấm theo chất liệu thay vì theo đề. Mục đích skill: lần sau gọi ra là làm đúng ngay, không phải khám phá lại.

**Hạn**: mục tiêu nộp muộn nhất T6 9/10/2026, hạn thật 12/10 (chép tay). Nếu đã qua, đọc `wiki/ban-giao.md` xem mốc mới trước.

## Đọc trước (theo thứ tự)

0. [wiki/khai-niem/bit-dgs-tim-gi-o-mot-dua-tre.md](../../../wiki/khai-niem/bit-dgs-tim-gi-o-mot-dua-tre.md) — **tóm tắt 1 trang** DGS tìm gì ở một đứa trẻ (Δ, 3C, 7 phẩm chất, cách đọc luận, bẫy, 5 phép thử). Đọc trang này **trước** khi mở hai trang chi tiết.
1. [wiki/ban-giao.md](../../../wiki/ban-giao.md) — mục "Đang chờ Duyên quyết" (luận DGS) để biết việc dở.
2. [wiki/khai-niem/bit-dgs-tieu-chi-chon-loc-va-luan.md](../../../wiki/khai-niem/bit-dgs-tieu-chi-chon-loc-va-luan.md) — **mục 6b** (mạch), **mục 10d** (số liệu tiếng Anh đã xác nhận), **mục 11** (thang chấm, luật 11e, độ phủ 11f).
3. [wiki/quy-trinh/bit-luan-q2-buoi-hoi-chan-dung.md](../../../wiki/quy-trinh/bit-luan-q2-buoi-hoi-chan-dung.md) — kịch bản buổi hỏi (dùng lại cho câu khác bằng cách đổi bước 3).
4. [wiki/khai-niem/bit-dgs-goc-re-truong.md](../../../wiki/khai-niem/bit-dgs-goc-re-truong.md) mục 4-5 nếu cần (7 phẩm chất Riverdale–KIPP, "delta").

## Sáu câu của FORM (đề gốc — chấm theo đây, KHÔNG theo đề lớp cô Cathy)

| Câu | Đề form | Vai trò trong mạch |
|---|---|---|
| 1 | *How much of your current school day is in English? How long have you been learning English, and where have you been learning it?* | Nền thật thà, số liệu thật |
| 2 | *Please tell us three things about you that you think would help us to get to know you.* | **Chân dung**: "con là người thế nào" |
| 3 | *Please tell us one or two reasons that you think you would be very well-suited to attend the DGS Adventure program.* | Hợp DGS ở đâu, nhận và cho |
| 4 | *Please tell us a little bit about your family.* | Gốc rễ gia đình |
| 5 | *Have you or your family faced any difficulties that we should know about? If yes, please explain.* | Khó khăn, cách vượt |
| 6 | *Is there anything else you would like us to know about you or your family?* | Mặt mềm: đam mê, ước mơ |

**Cảnh báo lẫn số**: số Q trong lớp cô Cathy ≠ số câu form (xem mục 7f của trang luận). Tab "NEW_Bài luận" trong Sheet đã gắn theo số câu form, nhưng **nội dung nhiều câu vẫn mang ý của đề cô** (Q2 = "Tell us a story", Q3 = "Family's story"…). Luôn hỏi: *bài này trả lời đề form hay đề cô?*

## Lấy nguyên văn bài mới

Sheet "Tổng hợp viết luận_Bit", id `1tTZ59W-sSrY9SHtkJC6Xz0nM1s26b-t_omNoZ1UZIBI` (tài khoản `ngohoangthanhp2@gmail.com`, đúng connector Google Drive đang gắn).

- `read_file_content` **chỉ trả mẫu rút gọn** (từng ô bị cắt) — không đủ để chấm. Đừng chấm từ bản này.
- Dùng `download_file_content` với `exportMimeType: "text/csv"` → trả **base64 của tab đầu** ("NEW_Bài luận UPDATE theo đề chuẩn", cột C = bài của Bit, cột B = đề). Giải mã bằng Python trong scratchpad (`base64.b64decode(...).decode("utf-8")`), đọc CSV bằng module `csv`.
- Bản đã viết lại trong chat nhưng chưa vào Sheet (vd Q1 sau 3 vòng) **không lấy được** từ Sheet → hỏi Duyên dán bản mới nhất, đừng chấm bản Sheet cũ rồi báo như bản mới.
- Lưu nguyên văn vào `raw/bit/<ngày>-dgs-...-drive-snapshot.md` nếu là nguồn mới (raw chỉ thêm, không sửa).

## Chế độ A — Chấm một câu hoặc cả bộ

1. Lấy nguyên văn (mục trên). Ghi rõ **bản nào, giờ sửa nào**.
2. Với mỗi câu, viết ra **"hội đồng muốn biết gì"** từ đề form (bảng trên) *trước khi đọc bài*.
3. Chấm /10 = 5 tiêu chí × 0-2 (thang ở mục 11a): (1) đúng đề, hình thức · (2) chân thật, cụ thể · (3) tư duy, chuyển hoá · (4) phủ giá trị · (5) sẵn sàng phỏng vấn.
4. **Cổng "đúng đề"**: tiêu chí 1 = 0 → tổng tối đa 5/10. *Lý do*: thang cũ để bài lạc đề vẫn được 4/10 vì tiêu chí 1 chỉ chiếm 2/10.
5. Đếm 3C + 7 phẩm chất bằng ● (có cảnh/hành vi cụ thể) · ◐ (tuyên bố/thoáng) · ○ (không có). Không chấm số.
6. Liệt kê **mảnh vàng** (giữ), **rủi ro phỏng vấn**, **lỗi hình thức** (độ dài, từ khoá trường, số liệu). Ngữ pháp để cô Cathy chữa — không nâng văn, không thay từ của Bit.
7. Báo kết quả dạng bảng, kèm "so với lần chấm trước" nếu có.

## Chế độ B — Buổi hỏi chân dung (cho Q2 hoặc Q6; chỉnh cho câu khác)

Quy tắc xương sống: **chân dung trước, giá trị sau** (luật 11e-6). *Lý do*: đi từ giá trị DGS rồi tìm chuyện cho vừa tạo ra bài template, trùng chất liệu, mơ hồ; đề hỏi "about you", không hỏi "con có giá trị nào".

1. Dùng nguyên kịch bản [bit-luan-q2-buoi-hoi-chan-dung](../../../wiki/quy-trinh/bit-luan-q2-buoi-hoi-chan-dung.md). Hai câu lõi: *"Nếu một người chưa biết con, con muốn họ biết 3 điều gì về con?"* và *"Nếu bạn thân tả con cho người lạ, bạn sẽ nói gì?"*.
2. **Quan sát của mẹ/người lớn là giả thuyết**, chỉ nói với Bit ở bước đối chiếu cuối buổi, sau khi Bit đã tự nói (luật 11e-7).
3. Luật người hỏi: không cho xem bài cũ, ghi đúng lời Bit, không gợi đáp án (không nêu trước "bền chí/nóng tính/châu ngọc/tò mò"), im 5 giây, không nhắc deadline sau buổi, Bit có quyền "con chưa muốn kể".
4. Sau buổi, Duyên dán bảng ghi → dựng **chân dung 1 câu bằng từ của Bit** → Bit chọn 3 điều **khác loại** (ít nhất một điều về con người, không phải năng lực), mỗi điều kể lại được 2 phút → mới soát độ phủ.

5. **Bản gọn dùng ngay** (~25-30 phút, chỉ câu ★) nằm ở **mục 0** của trang kịch bản — đưa bản này cho Duyên khi cô cần "các câu hỏi cần khơi gợi cho Bit"; mục 1+ là bản đầy đủ.

### Chân dung Bit đã biết trước buổi hỏi (Duyên, 8/10/2026 — là GIẢ THUYẾT, Bit phải tự xác nhận)

| # | Quan sát của mẹ | Hướng chuyện trong Q2 | Rào |
|---|---|---|---|
| 1 | Bền chí, rèn đều mỗi ngày, **không phải năng khiếu bẩm sinh** | **Đã nhường cho Q1** (tiếng Anh, Kids A-Z). Q2 chỉ một cụm ("từ 3 tuổi đến giờ") | Không liệt kê 5 lĩnh vực (thành danh sách thành tích); không dùng chữ "châu ngọc" |
| 2 | Tò mò, thích quan sát cái có logic (Toán, Science, Robotics/Scratch); nhớ và giải thích được cả vòng tuần hoàn máu | Điều **tò mò**: *vận hành thế nào* (Q6 là *để làm gì*) | Phỏng vấn thử được ngay ("giải thích thử") — Bit phải làm được |
| 3 | Tư duy nhanh, chưa lý giải được thì dễ bực, khó gọi tên cảm xúc, xung đột với mẹ và em; đang học nói cảm xúc, kết nối với mẹ và em | Điều **hiểu mình, gọi tên cảm xúc, kết nối với "đội" gia đình** | Phần *nguyên nhân* là cách đọc của người lớn — Bit chỉ viết cảm nhận và việc đang làm thật; không drama, không đổ lỗi; Bool đã ở Q1, Q5 nên nghiêng về mẹ; Bit đồng ý mới đưa vào |
| 4 | **Bóng rổ từ 3 tuổi** (~7 năm, không viết "8 years"), đều đặn, **vừa vào đội tuyển trường**; mẹ hay nói "bóng rổ khác Karate: môn tập thể, hiểu mình và hiểu đồng đội, cả đội tốt mới có kết quả" | Điều **đồng đội** (Community thật, không lấp slot) | **Lời mẹ ≠ cảnh của Bit**: Bit có thể lặp nguyên văn → luôn hỏi nối "kể một lần cho thấy điều đó" |

**Cách chia chốt (Duyên 8/10):** Q1 = bền chí (tiếng Anh) · Q2 bóng rổ = đồng đội (bền chí chỉ một cụm) · Q2 điều 3 = hiểu mình + kết nối "đội" gia đình · Q2 tò mò. Karate (cá nhân) ở Q4, bóng rổ (tập thể) ở Q2 → hai môn kể hai điều khác nhau nên **không trùng**.
*Lý do*: tránh bóng rổ gánh hai việc trong ~55-65 từ; tránh bền chí lặp ba lần (Q1, Q2, Q4).

**Mối nối "hiểu mình, hiểu người" (sân bóng ↔ nhà):** chỉ viết nếu **chính Bit** nói; **không viết câu "gia đình cũng là một đội"** (khung của mẹ) — để hai cảnh đứng cạnh nhau. Hai điều "đội" (sân bóng, nhà) không được cùng kết bằng "hiểu người khác" (lặp ý). Thứ tự gợi ý: tò mò → bóng rổ → chuyện bực ở nhà (nếu Bit thấy mối nối), hoặc tò mò → bực → bóng rổ (nếu Bit muốn tách); Bit chọn.

**Phỏng vấn dễ hỏi** (Bit phải kể từng cảnh): vị trí chơi, một trận nhớ nhất, đội thua hoặc bạn mắc lỗi thì làm gì, vào đội tuyển thế nào; "bây giờ khi bực với mẹ/em con làm gì?"; "giải thích thử vòng tuần hoàn máu".

## Chế độ C — Rà độ phủ & trùng 6 câu

1. Lập bảng 6 câu × (Character · Cognition · Community) × ●/◐/○, và 7 phẩm chất (kiên trì, tự chủ, nhiệt huyết, trí tuệ xã hội, biết ơn, lạc quan, tò mò).
2. Lập **bảng chất liệu đã dùng** (mỗi chuyện chỉ ở một câu): Kids A-Z + số tiết → Q1; Karate (cá nhân) → Q4; bóng rổ (môn đồng đội, tập từ 3 tuổi, vừa vào đội tuyển trường; Duyên 8/10) → ứng viên Q2; Covid + Bool cách ly → Q5; ba trên tháp + ước mơ → Q6; "so với chính mình", CLB → Q3; Goku/Dragon Ball → chỉ vào lại nếu chính Bit nêu.
3. Quy tắc trùng: **cùng kiểu hành vi được lặp ở nhiều câu, cùng một chuyện thì không** (mục 6b). Một nhân vật (Bool, mẹ…) được xuất hiện ở nhiều câu nếu mỗi lần là một khía cạnh khác của quan hệ; không đặt giới hạn số câu.
4. Chỗ yếu thường gặp của bộ này: **Community** (cả bộ ít câu "cho" thật), nhiệt huyết/lạc quan/biết ơn. Chỗ trống → hỏi thêm một câu riêng cho câu phù hợp (Q3/Q5/Q6), **không nhét vào Q2**.
5. Độ phủ là bước **kiểm tra sau cùng**, không dùng để chọn chuyện trước.

## Luật bất biến (từ mục 11e và phiên 8/10)

1. Giá trị của mẹ ("châu ngọc", "phụng sự", "tác tạo", "thủ khoa") chỉ làm gợi mở; **sự việc Bit nhớ/quan sát được** mới vào bài. Lời đoán phải ghi là đoán.
2. Không nhồi nhãn 3C, "grit", "growth mindset", "leadership and project management mindset", "full potential"… Để hành vi nói thay. Test: xoá hết từ khoá mà bài vẫn thể hiện giá trị.
3. Q1 chỉ có trung thực + số liệu; không ép Community vào Q1 (cụm "dạy em" thoáng qua thì được).
4. Mốc Kids A-Z (7/10/30/100/180 ngày) là thử thách mẹ và Bit tự đặt — không đòi chứng cứ từ app.
5. Không viết hộ Bit. Không thay từ của Bit bằng từ "hay hơn". Giữ giọng 10 tuổi. Chỉ hỏi "vì sao", chỉ chỉ ra rủi ro.
6. Điều chưa kiểm chứng (vd "DGS có CLB đọc truyện") phải gắn nhãn, không viết như sự thật.
7. Dữ kiện gia đình do Duyên cung cấp là nguồn sự thật — chỉ nêu mâu thuẫn nội tại hoặc lỗi tính toán, không đòi chứng cứ.
8. Mọi câu trả lời cho Duyên bằng tiếng Việt, xưng "tớ/cậu".
9. **Câu khẩu hiệu cần một cảnh đi kèm.** Câu nghe như tuyên bố ("hiểu mình, hiểu đồng đội") dù từ mẹ hay từ Bit đều nên có một cảnh cụ thể để người đọc thấy Bit. Đây là yêu cầu viết cho sống động, **không phải nghi ngờ nguồn lời** — Duyên là nguồn sự thật về Bit và về những gì Duyên ghi lại; không hỏi "ai nói câu này", chỉ hỏi "kể một lần cho thấy điều đó".
10. **Không chọn chuyện để lấp slot 3C hoặc slot giá trị.** Phát hiện chỗ trống ở bước rà độ phủ → hỏi thêm Bit, không bịa, không nhét vào câu chưa hợp.
11. **Một điều chỉ gánh một điểm nhấn** (bóng rổ = đồng đội, không kiêm bền chí); điểm kia chỉ một cụm. **Độ dài**: form chỉ quy định ≤ 1-2 đoạn mỗi câu, tiếng Anh, *thoughtfully and candidly* — **không giới hạn từ hay câu**. Mọi con số từ trong wiki (55-65/điều, 70-100 hoặc ~200/câu) chỉ là ước tính, chưa kiểm. **Duyên (8/10): bản giấy in thêm được nên chỗ viết tay không phải ràng buộc** — không đề nghị rút vì độ dài. Chỉ đề nghị bỏ/chuyển vì trùng câu khác hoặc chung chung. Số liệu phụ (vd số năm tập bóng rổ) lấy theo Bit nhớ, không đòi khớp từng năm; chỉ cần nhất quán giữa các câu.
12. Ý kiến người khác về Bit (bạn, mẹ, thầy cô) chỉ để sinh ứng viên; vào bài khi có chuyện Bit tự nhớ và kể được trong 2 phút.
13. **Câu hỏi "hợp ở đâu" (Q3): mỗi lý do đủ 3 mảnh** — A DGS có gì (điều Bit nghe/ghi ấn tượng) · B Bit có gì khớp (chuyện thật, lời Bit) · C Bit sẽ làm gì; hai lý do khác loại (mang đến vs lớn lên). Cảnh ở B/C phải khép (kết quả hoặc điều rút ra). *Lý do*: bản Q3 đầu chỉ tả trường (~20% là phần Bit), 5 → 9/10 sau khi đủ 3 mảnh (phiên 9/10).
14. **Câu chủ đề và câu kết bài là khẳng định hợp lệ**, không gắn nhãn "chung chung/tuyên bố" khi ví dụ đã nằm ở trên; chỉ nêu câu thiếu cảnh mà phỏng vấn sẽ hỏi vặn. *Lý do*: Duyên phản biện đúng, AI đã chấm khắt khe.
15. **Độ dài không là lý do trừ điểm** (viết tay không giới hạn từ, chỉ ≤ 1-2 đoạn); gọt bài chỉ vì câu lặp hoặc tuyên bố chưa có cảnh. Đếm lặp từ bằng cách đếm thật trên bản mới nhất.
16. **Cộng tổng điểm bằng phép tính trước khi báo** (phiên Q3 từng ghi 7 cho 1+2+2+2+1 = 8).

## Bước verify bắt buộc trước khi báo xong

- [ ] Đã **đọc nguyên văn** bản bài (không chấm từ tóm tắt hoặc mẫu rút gọn) và nói rõ bản nào, giờ sửa nào.
- [ ] Mỗi điểm số có một dòng lý do **trích từ bài**, đã đối chiếu **đề form** (không phải đề cô).
- [ ] Cổng "đúng đề" đã áp dụng cho từng câu.
- [ ] Bảng độ phủ có cột **chất liệu trùng** đã dọn hoặc đã nêu.
- [ ] Không có chữ nào trong gợi ý đọc như viết hộ Bit.
- [ ] Chỗ nào bài có câu nghe như khẩu hiệu, đã có một cảnh cụ thể đi kèm ("kể một lần cho thấy điều đó").
- [ ] Mỗi điều chỉ một điểm nhấn; hai điều "đội" không cùng kết một ý.
- [ ] Nếu có dữ kiện số tuổi/năm: đối chiếu Bit sinh 28/11/2016 (từ 3 tuổi ≈ 7 năm) và giữa các câu không mâu thuẫn.
- [ ] Mọi **giới hạn của form** nêu với Duyên (số từ, số đoạn, số câu) đã đối chiếu nguyên văn form ([raw 23/9](../../../raw/bit/2026-09-23-dgs-drive-quet-lai-chia-se-k6-k8-va-ban-nhap-cau-3.md): chỉ "no more than one or two paragraphs for each answer") — không nêu số ước tính như quy định. *Lý do: 8/10 AI báo nhầm "3 đoạn, 440 từ, quá dài" khi bài chỉ có 2 đoạn và form không giới hạn từ.*
- [ ] Tổng điểm đã cộng lại bằng phép tính; không dùng độ dài làm lý do trừ điểm; câu chủ đề/kết không bị gắn nhãn "chung chung" (luật 13-16).
- [ ] Nếu có phát hiện mới: ghi vào `bit-dgs-tieu-chi-chon-loc-va-luan.md` mục 11, thêm dòng `wiki/log.md` và `wiki/ban-giao.md`.

## Trạng thái dở dang tại 9/10/2026 (xoá khi xong)

- **Q1 và Q2 đã chốt nội dung** (Q2: bản lần 5 chấm 9/10, `raw/bit/2026-10-09-bit-q2-ban-chot-tieng-anh-lan-5.md`, mục 11h). Q4, Q5, Q6 có kịch bản buổi hỏi, chờ Duyên chạy với Bit; Q3 chưa có kịch bản hay bản chốt. Hạn thật 12/10.
- **Chờ Duyên gật đầu tách skill này thành 2 skill ngắn** (`bit-luan-dgs-lam-ro` và `bit-luan-dgs-cham`, bỏ skill lớn) vì skill đang gộp ba việc và chứa cả dữ kiện về Bit; chưa làm.
- Các mục dưới đây là trạng thái cũ 8/10, giữ để tham khảo:

- Buổi hỏi Bit chiều 8/10 **đã có kết quả**: Bit chọn Bền chí (bóng rổ) · Hiếu kỳ (Robotics) · EQ (em dậy muộn) — raw `raw/bit/2026-10-08-bit-tra-loi-buoi-hoi-chan-dung-cau-2-luan-dgs.md`, đánh giá ở mục 11g của trang luận. **Việc kế**: lấy cảnh cụ thể từng điều từ Bit → Bit viết nháp tiếng Anh → chấm (chế độ A, đề form).
- Dọn chỗ trùng: Q4 (ba làm game, Scratch), Q3 (từ khoá trường), Q6 (độ dài, câu "fight", ước mơ Robotics không lặp ở Q2). **Q1 đã chốt (Duyên 8/10), không sửa nữa.**
- Cần Duyên dán bản **Q1 viết lại** (chưa có trong Sheet) trước khi chấm lại.

## Cập nhật wiki sau mỗi lần chạy

1. Mục 11 của [trang luận](../../../wiki/khai-niem/bit-dgs-tieu-chi-chon-loc-va-luan.md): điểm mới, độ phủ mới, luật mới (nếu có).
2. `wiki/log.md` thêm `## [YYYY-MM-DD] production | ...`.
3. `wiki/ban-giao.md`: dòng "Cập nhật gần nhất" + "Đang chờ Duyên quyết".
4. Tri thức mới phát sinh trong phiên → phân 3 tầng theo CLAUDE.md "Đóng gói tri thức mới" và đúc ngay vào skill này nếu là tầng 3.
