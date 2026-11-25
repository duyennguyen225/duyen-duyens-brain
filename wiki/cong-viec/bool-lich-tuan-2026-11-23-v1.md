# Bool: lịch tuần 23/11 ~ 29/11/2026 (bản 1 của tuần), pha B "Tuần thi Nói"

Dựng 23/11/2026 theo yêu cầu Duyên. Nối tiếp [[bool-lich-tuan-2026-11-16-v3]] (tuần A, giữ nguyên, không sửa). Chiến lược: [[bool-chien-luoc-on-hk1-cam-17-11-9-12]] (pha B). Hub: [Bool](../bool.md). **Trạng thái: bản nháp chờ Duyên duyệt.** Duyên chốt 23/11 (làm cả 3 hạng mục, mỗi tuần một Artifact lịch riêng, in được A4), rồi **phản hồi bản đầu quá nhiều chữ, giao diện bị thu hẹp theo khổ in** → dựng lại 24/11 theo luật thiết kế ở skill [`chien-luoc-on-thi-ky`](../../.claude/skills/chien-luoc-on-thi-ky/SKILL.md). Bộ sản phẩm hiện tại (nguồn ở `production/`):
- **Lịch tuần 23–29/11** "Rainbow Xinh": khuôn bảng dán tường Time × 7 ngày như các tuần trước, ô chỉ có giờ + ký hiệu + ≤4 chữ; bảng ký hiệu, target, Sổ lỗi, chi tiết từng ngày, game, chờ xác nhận nằm **ngoài bảng** (tờ ghi chú = trang 2 khi in); nút tải bản in A4 ngang. https://claude.ai/artifact/5NYXTUsd9CLaEWG9go45Ww — `bool-lich-tuan-2026-11-23.html`.
- **Rainbow Selfcheck (game)**: 7 dải cầu vồng = 7 ngày, ngày chưa tới **khoá**, 6 bước (môn · 5 mục tiêu tự soát · điểm · lỗi ngớ ngẩn · năng lượng · tự hào), âm thanh Web Audio, pháo giấy, góc của mẹ (tóm tắt tuần, Sổ lỗi, nút sao chép). Lưu `db` collection `reviews`. https://claude.ai/artifact/2qMiLtQP5pQD76frcZg3xD — `bool-review-cuoi-ngay.html`.
- **Thẻ Selfcheck giấy**: A4 dọc 8 thẻ cắt rời, màu cầu vồng theo thứ, cùng nội dung với game. https://claude.ai/artifact/CA9JPoa6a9jVAdMLBzaRdX — `bool-selfcheck-giay-cat-roi.html`.
- **Lộ trình HK1**: đếm ngược, 5 pha, target B–E, **bảng 15 game có tick "Đã chơi" + kết quả + ngày** (db `games`, đã seed 1 kết quả thật: Cỗ Máy Thời Gian chặng 1 10/10). https://claude.ai/artifact/AM4cJuEv5gBbq3PHABfiQt — `bool-lo-trinh-hk1.html`.
Chưa kiểm hiển thị bản in thật trên máy in. Chưa dựng Picnic Quest.

## Dữ kiện Duyên chốt 23/11

- **T2 23/11 và T3 24/11 hai anh em nghỉ học**: 23/11 theo lịch cập nhật của trường, 24/11 là ngày Văn hoá theo quy định mới.
- **T2 23/11**: hai anh em ở nhà học và ôn tập.
- **T3 24/11**: cả nhà **picnic từ sáng sớm đến tối**. Nội dung ôn: ôn lại bài đã học, hoặc một game tương tác vui để chơi cùng bạn.
- **Toán – Văn (tiếng Việt) của Bool**: giả định thi giống Bit, ngày sau nghỉ Tết Dương lịch, tức **T2 4/1/2027**. Đây là **giả định, chưa có thông báo chính thức**.
- Phiên này làm cho **Bool**; phần Bit chạy ở phiên khác.

Hệ quả: lịch v3 xếp 23/11 như ngày đi học (Võ T2, ô BTVN 16h–17h...) nay phải đổi. Thi Nói bắt đầu **25/11**, ngay sau picnic, nên T2 23/11 là ngày Speaking lên đỉnh và T3 24/11 chỉ nhẹ.

## Target cần đạt mỗi tuần (đề xuất, chờ Duyên duyệt)

Số liệu "≥90%" lấy từ chỉ số dẫn đường ở mục 2 trang chiến lược. Các con số còn lại là đề xuất của vault.

| Tuần | Speaking | Science (thi 8/12) | Math Cam (thi 7/12) | English (thi 9/12) | TIMO | Toán–Văn VN |
|---|---|---|---|---|---|---|
| **B: 23–29/11** | Hết lượt thi Nói của Bool trôi chảy, 5 mẩu 10' trước 25/11, sau đó 5–10'/ngày | Rocket Launch Pad **chế độ Thi ≥90% lượt đầu**; Sprout Lab chặng 4 và 6 sai ≤1 câu | Vá Money/Time: đề ngắn **≥90%**; làm quen Hình 3D, đối xứng, ½ ¼ ¾, Statistics bằng đồ vật | Cỗ Máy Thời Gian v2 chặng sửa 2 lỗi **đúng hết**; Sổ lỗi không lặp lỗi cũ; phát âm long i | **CN 29/11 thi thử 90'**: làm đủ 25 câu, 0 câu mất điểm vì chép sai đáp án | 1 chặng game/tuần |
| C: 30/11–6/12 | giữ 2 mẩu | thi thử T5 3/12 ≥95% | thi thử T3 1/12 ≥95% | thi thử T6 4/12 ≥95% | thi thật CN 6/12 | không |
| D: 7–9/12 | | thi 8/12 | thi 7/12 | thi 9/12 | | |

Quy tắc điều chỉnh (đã có ở trang chiến lược mục 8): một môn dưới 90% thì thêm 1 khối vá, rút từ môn đạt ≥95%.

## Lịch chi tiết

Khung cố định giữ như v3 (Võ T2/T4/T7, Bóng rổ T3/T5, T6 tự tập, Piano/Hát/Ukulele cuối tuần, 22h lên giường). **Giả định chờ Duyên xác nhận**: T2 23/11 và T3 24/11 có giữ Võ và Bóng rổ hay không. Mặc định ở dưới là T2 có Võ buổi chiều theo khung, T3 bỏ Bóng rổ vì picnic.

### T2 23/11 (nghỉ, ở nhà) — Speaking lên đỉnh
| Giờ | Việc |
|---|---|
| Sáng | **Speaking 1** 10': giới thiệu bản thân, mẹ chấm 3 ô. **Speaking 2** 10': "What did you do yesterday?" (-ed) |
| Sáng | **Science Forces** 20' đồ thật: thổi bóng ngược chiều, đẩy từ trên/dưới, dây chun |
| Trưa/Chiều | **Game ≤45' cả ngày**: [Rocket Launch Pad](https://claude.ai/artifact/838dKSEm8rndT3ur6mqfzz) chặng 3 và 7 (20') + [Cỗ Máy Thời Gian](https://claude.ai/artifact/1LiVtmzh3csHYMA3yXzQW2) chặng sửa 2 lỗi mới (15') |
| Chiều | **Math Cam** 15': Statistics bằng đồ vật (2 vòng dây Venn, pictogram) |
| Chiều | Võ theo khung (chờ Duyên xác nhận) |
| 21h30 · 21h45 · 22h | Memo hack · truyện + review cuối ngày · **lên giường** (ngủ sớm vì mai picnic dậy sớm) |

### T3 24/11 (picnic cả ngày)
Không xếp khối bắt buộc. Hai phương án nội dung ôn (Duyên cho chọn), xem mục dưới. Tối về: truyện + **review cuối ngày 3 phút** (chỉ ghi 1 việc Bool tự hào + mệt hay không), **ngủ sớm** vì thi Nói từ mai.

### T4 25/11 (thi Nói bắt đầu)
| Giờ | Việc |
|---|---|
| Sáng/trường | Thi Nói nếu cô gọi tên Bool |
| 16h–17h · 17h–19h | BTVN · Võ |
| 20h00–20h10 | **Speaking** 10': mẹ hỏi ngẫu nhiên 10 câu thông tin cá nhân |
| 20h10–20h40 | **Math Cam**: Hình 3D (cầm hộp/lon/bóng đếm faces, edges, vertices) |
| 21h00–21h20 | **Phát âm** long i ôn lại |
| 21h30 · 21h45 · 22h | Memo hack · truyện + review · lên giường |

### T5 26/11
| Giờ | Việc |
|---|---|
| 16h–17h · 17h–19h | BTVN · Bóng rổ |
| 20h00–20h25 | **Science**: [Sprout Lab](https://claude.ai/artifact/HZQF1T5wwNQPYT2cAyBURL) chặng 4 và 6 (young animals, ai thừa hưởng gì, răng) |
| 20h25–20h35 | **Speaking** 10' |
| 21h00–21h20 | **English Writing**: 3 câu compound nouns + 2 câu past simple -ed |
| 21h30 · 21h45 · 22h | Memo hack · truyện + review · lên giường |

### T6 27/11 (hạn nộp phiếu Đọc mở rộng tuần 12)
| Giờ | Việc |
|---|---|
| 16h–17h | BTVN, **nộp phiếu Đọc mở rộng tuần 12** |
| 17h–18h | Bóng rổ tự tập |
| 18h–18h25 | **Math Cam vá Money/Time**: đề ngắn 10 câu, đọc Sổ lỗi trước, chấm đo target ≥90% |
| 20h00–20h20 | **Toán VN giữ nhịp**: [Vương Miện Giữa Kì](https://claude.ai/artifact/RGDPaqwNyFB7g256R643Z3) 1 chặng |
| 20h20–20h30 | **Speaking** 10' |
| 21h30 · 21h45 · 22h | Memo hack · truyện + review · lên giường |

### T7 28/11
| Giờ | Việc |
|---|---|
| 8h · 9h · 10h | Piano · Hát · Văn/Đọc sách |
| 11h–11h30 | **Science Materials**: [Smile Clinic](https://claude.ai/artifact/4N5gpV3i8mu4qN1gWxDQkv) chặng 9 hoặc đồ thật natural/made |
| 14h–14h30 | **English**: Unit 1–2 [Nữ Hoàng Unit 2](https://claude.ai/artifact/Dw51xe3UaPkKG84YBfnkkd) + ôn Reading |
| 15h–16h | **KTCT** Science/Math (mảng hụt theo kết quả tuần) |
| 17h–19h · 19h–20h | Võ · Tắm/Ăn |
| 20h00–20h20 | **TIMO** 10 câu luyện cuối, đọc Sổ lỗi |
| 21h30 · 21h45 · 22h | Memo hack · truyện + review · lên giường |

### CN 29/11 — thi thử TIMO + tổng kết tuần B
| Giờ | Việc |
|---|---|
| Sáng | **Thi thử TIMO 90'** đúng giờ, không nhắc, 25 câu điền đáp án |
| Chiều | Piano/Ukulele · **chữa TIMO** + ghi lỗi mới vào Sổ lỗi |
| Tối | Science ôn tổng: Rocket Launch Pad chặng 8 · Sprout Lab chặng 8 |
| 21h30 | **Tổng kết tuần 10'**: đối chiếu target tuần B, gửi 7 phiếu review cuối ngày cho AI để dựng tuần C |

## Bổ sung English từ phiên ingest 23/11 (phiên khác)

Cùng ngày có phiên ingest English Week 10 (cô chấm **25/25 "Super!"**) và Week 11, kèm 2 game riêng, chưa chơi: [Phi Thuyền Mặt Trăng](https://claude.ai/artifact/KjWkWem99KbXgGZzcw9WbP) (Unit 4 tuần 10, 7 chặng 128 câu) và [Thị Trấn Hàng Xóm](https://claude.ai/artifact/WFNKC3biTqzVDSfNNGsT73) (tuần 11, 8 chặng 149 câu). Xem [[bool-english-tuan-10-11-tien-do-va-game]]. Gợi ý xếp: Phi Thuyền Mặt Trăng chặng ngắn vào ô English T5 26/11 thay Writing nếu Bool đã ổn ngữ pháp; Thị Trấn Hàng Xóm vào ô English T7 28/11. Vẫn giữ trần ≤45' game/ngày.

**Việc còn mở ảnh hưởng thi Nói**: file `English/Học kì 1/2CI3_Speaking_Kì 1.pdf` chưa ingest. Nên ingest trước 25/11 để Speaking luyện đúng đề cô giao, thay cho khung 10 câu thông tin cá nhân vault tự dựng.

## Review cuối ngày (3 phút, ô 21h45–22h)

Mẫu 5 dòng, điền vào tờ giấy hoặc trang review; cuối tuần gửi AI để đối chiếu target:

1. Hôm nay làm gì? (đánh dấu: Speaking · Science · Math · English · TIMO · Văn)
2. Điểm game/đề (nếu có) và chặng nào.
3. Lỗi mới (đưa vào Sổ lỗi): viết 1 dòng, hoặc "không có".
4. Năng lượng 1–5 (hai tối liên tiếp ≤2 thì bỏ khối 21h).
5. Một việc Bool tự hào hôm nay.

**Chờ Duyên chọn**: ai điền (Bool tự điền, hay mẹ điền), và lưu bằng giấy hay Artifact có lưu dữ liệu.

## T3 24/11: hai phương án ôn khi picnic

- **A. Ôn lại bài đã học (nhẹ)**: không dựng gì, chỉ chơi lại game cũ chế độ Thi tối về nếu còn sức; mặc định bỏ nếu cả ngày đi chơi.
- **B. Game vui "Picnic Quest" (đề xuất ưu tiên)**: 12–15 thẻ nhiệm vụ ngoài trời, người lớn làm quản trò, ít dùng màn hình. Mỗi thẻ ôn ngầm một mảng: nói tiếng Anh với bạn (What did you do yesterday?), tìm vật natural/made, đẩy/kéo, đếm và phân loại (Statistics). Có bảng điểm đội. Gắn với Game Tác Tạo.
  Chờ Duyên: có bạn nào đi cùng, mấy bạn, tuổi nào, và cả Bit lẫn Bool cùng chơi hay chỉ một người.

## Còn chờ

- Duyên xác nhận Võ T2 23/11 có học không; Bóng rổ T3 24/11 bỏ.
- Chọn A hay B cho picnic; thông tin bạn đi cùng.
- Ai điền review cuối ngày.
- Ngày thi Nói của Bool (nếu cô báo).
- Thông báo Toán–Văn HK1 chính thức (đang giả định 4/1/2027).

## Lịch sử
- 23/11/2026: tạo bản nháp tuần 23–29/11.


## Cập nhật 25/11/2026 (bản 2 của tuần, file `production/bool-lich-tuan-2026-11-23-v2.html`, cùng link Artifact)

- **T3 24/11 picnic đã diễn ra.** Duyên báo: cả nhóm vui; Bool gần trưa nổi ban (không sốt), buồn ngủ, nằm lều nhưng vẫn tham gia hoạt động cùng đội. Picnic Quest **không dựng** vì ngày đã qua (yêu cầu viết trước picnic).
- **T4 25/11 Bool nghỉ ở nhà** để cơ thể khoẻ hẳn, tránh gió lạnh (còn ít nốt ban). Lịch hôm nay: nghỉ Võ; 16h BTVN + bài bù; 20h **Speaking bù 2 mẩu**; Hình 3D 25'; long i bỏ nếu mệt; Selfcheck; 22h ngủ. Thi Nói bắt đầu hôm nay: **cần hỏi cô lịch bù**. T5 26/11 Bóng rổ nghỉ nếu còn ban hoặc trời lạnh. Bản v1 của tuần giữ nguyên trong file cũ.
- Thẻ Selfcheck giấy: thêm hình tự vẽ (cầu vồng, bé thỏ mũ hồng, bé quỷ nhỏ mũ tím, bé gái nơ hồng, ngôi sao) vào chỗ trống mỗi dòng ô vuông; có **PDF** `production/bool-selfcheck-the-cat-roi-2026-11-23.pdf` (xuất bằng Edge headless, 1 tờ A4 dọc, 8 thẻ).
- Lộ trình HK1: cột trạng thái pha đổi từ "Xong" thành "Theo lịch: Đã qua ngày" và thêm cột "Vẫn duy trì" (Speaking mỗi ngày, TIMO vẫn tiếp tục; mốc "bảng mảng hụt" của pha A chưa đạt vì chưa có kết quả game).
