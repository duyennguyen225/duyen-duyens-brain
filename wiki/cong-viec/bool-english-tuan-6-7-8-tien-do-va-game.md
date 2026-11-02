# Bool English tuần 6–8: tiến độ, lỗi thật và game Lâu Đài Tiếng Anh

Ingest 2/11/2026 (Duyên up phiếu vào `English/W7`; sách Cam English nằm ở folder Bit/Cambridge/Level 2; bảng kiến thức tuần 8). Kiến thức chuẩn: [bool-english-v-ing-was-were-past-simple-kien-thuc-tuan-6-8](../khai-niem/bool-english-v-ing-was-were-past-simple-kien-thuc-tuan-6-8.md). Nguồn thô: [snapshot](../../raw/bool/2026-11-02-english-w678-phieu-sach-cam-kien-thuc-tuan8-drive-snapshot.md). Hub: [Bool](../bool.md).

## Bảng điểm phiếu
| Ngày | Phiếu | Cô ghi |
|---|---|---|
| 19/10 | Worksheet Week 6 (V-ing) | "Well done!" (sai 2/15: study, eat) |
| 20/10 | Progression Check Unit 3 | **25/25 "Super!"** (cô sửa 2 câu chọn: feathers, are) |
| 23/10 | Worksheet Week 7 Was/Were | ★ (sai Dick; câu viết thừa "go to") |
| 27/10 | Was/Were Questions | "Checked!" (sai trees; thứ tự "Was it rainy?") |

## Lỗi thật của Bool (nhóm theo nguyên nhân)
1. **Quy tắc thêm -ing**: "Studies" thay vì studying (nhầm hiện tại đơn); "Eatting" gấp đôi thừa. Thêm "waching" thiếu t (cô không trừ).
2. **Chủ ngữ số ít/nhiều với be**: "Dick were" (đúng: was); "There **is** some oranges" (đúng: are).
3. **Từ vựng khoa học**: chọn fur thay vì feathers cho chim.
4. **Câu có was/were**: thêm động từ thừa ("were go to the park"); đặt was sau chủ ngữ khi hỏi ("It was rainy?"); trả lời Yes khi đáp án No (trees 50 năm trước).

Điểm mạnh: từ vựng chuyển động, and/but/or, can/can't, đọc hiểu (penguin T/F 4/4, museum 5/5), sắp xếp câu.

## Game "Lâu Đài Tiếng Anh" (2/11/2026)
Artifact https://claude.ai/artifact/JtiGJ83yK6TNFtCtrWrZmy (v1, riêng tư, cần Share cho Bool). Code `production/bool-english-tuan678/` (khung từ `bool-math-tuan8`, nhúng `bool-game-kit.css` + `bit-game-kit.js`).

| Chặng | Nội dung | Số câu (giống phiếu/sách + đề mới) |
|---|---|---|
| 1 Cổng Động Từ -ing (Tuần 6) | phiếu W6 + sách 3.4; đề mới -ing | 63 (29 + 34) |
| 2 Sân Khấu Can & Was/Were (Tuần 7) | Progression Check Unit 3 + phiếu Was/Were + chính tả; đề mới | 80 (51 + 29) |
| 3 Tháp Đồng Hồ Mặt Trời (Tuần 8) | phiếu 27/10 + bảng tuần 8 (vocab, Light and shadow, past -ed) + đề mới | 96 (56 + 40) |
| 4 Ngai Vàng Tổng Hợp | toàn đề mới trộn 3 tuần, đọc hiểu, suy luận nhẹ | 61 |

Tổng 300 câu. Thang /10 theo chặng, Châu Ngọc 5 loại, lịch sử lượt, nút sao chép. Mỗi lỗi thật có ≥4 câu nhắm trúng (bộ kiểm đếm tự động: studying 23, eating 15, feathers 7, There are 5, Dick/was 14, "go" 4, trees/weren't 9, Was it… 4).
Kiểm: `node tools/check-data.js` (luật -ing/-ed, was/were theo chủ ngữ, mc hợp lệ) khớp 100%; `node tools/real-test.js 400` (headless Chrome) toàn OK.

## Vault tự suy / lưu ý
- Đáp án sáng/trưa của shadow, torch cao/thấp: sách không in đáp án nên vault suy (đã gắn nhãn trong câu).
- Mô tả Hilltown / lớp học / vườn: mô tả chữ thay hình, dựa đáp án cô chấm hoặc đề mới.
- Chưa thử trên máy Bool, chưa nghe nhạc bằng tai.

## Việc còn mở
- Sau khi Bool chơi: dán kết quả vào đây để thấy câu nào còn sai.
- Tuần sau (4.3 Sun/Earth/Moon, 4.5 long i, past simple review): thêm chặng mới, không sửa game cũ.
- Hỏi Duyên: điểm 25/25 so với tổng thang 27 của phiếu Progression Check.
