# Game Tác tạo — Đặc tả 2 game mẫu (Chặng 1)

Trạng thái: **bản nháp chờ Duyên duyệt** (28/9/2026). Khung chung: [game-tac-tao](../khai-niem/game-tac-tao.md) ·
kiến trúc: [game-tac-tao-kien-truc](../khai-niem/game-tac-tao-kien-truc.md) · lộ trình:
[game-tac-tao-lo-trinh](game-tac-tao-lo-trinh.md).

## Phần chung cho cả 2 game

- **Vòng 5 bước** trong mỗi phiên: Nhận → Luyện → Tạo → Trao → Soi → lưu Bộ sưu tập + Phiếu kết quả.
  Một phiên 15–20 phút (Bit), 10–15 phút (Bool).
- **Luyện**: bộ câu cố định (không random), mỗi câu có đáp án đúng/sai + lời giải + dẫn nguồn phiếu/buổi.
  Tầng lõi đo thành thạo: hộp ôn Leitner 1–5 theo từng câu; tỉ lệ đúng của lượt >85% thì mở khuôn Tạo
  cấp cao hơn, <70% thì lượt sau ưu tiên câu ở hộp 1.
- **Tạo**: không chấm điểm. Sau mỗi tác phẩm hiện lời ghi nhận cụ thể 3 ý (công sức — thời gian/số lần sửa;
  điểm hay cụ thể; giá trị cho người nhận). Soạn sẵn nhiều biến thể câu ghi nhận, ghép theo dữ liệu thật,
  tránh "giỏi quá" chung chung.
- **Trao**: "Thẻ Trao" (con chọn trao cho ai / cách nào / khi nào) → nút **In để Trao** (trang in theo vỏ)
  → khu vực của mẹ: bấm "Đã trao" + gõ lời người nhận → hiện ở **Dấu chân Trao đi**. Trao không cộng điểm.
- **Soi**: 2 câu hỏi mở, không bắt buộc, không chấm; câu trả lời vào Phiếu kết quả.
- **Log cho mẹ** (không hiện với con): có làm lại câu sai không, bỏ qua bao nhiêu câu, thời gian mỗi bước.
- **Phiếu kết quả**: nút sao chép (văn bản thuần + khối JSON) để Duyên dán cho Claude — đầu vào vòng tự
  nâng trình giữa các game.
- **Lưu trữ**: localStorage, key riêng mỗi game, lịch sử không ghi đè. Bộ sưu tập tác phẩm lưu kèm.
- **Kỹ thuật**: 1 file HTML, publish Artifact mới (1 link/game, mở rộng dần); game Bit dùng BitKit
  (`production/bit-game-kit.js`); game Bool tham chiếu bộ màu đã kiểm chứng của Nhật Linh — nền tím
  than sâu + hồng neon + tím lilac phát sáng kiểu đá quý (xem [hub Bool](../bool.md) mục "Hồ sơ cá
  nhân hoá", đã dùng cho "Nữ Hoàng Unit 2", Bool phản hồi thích) — chưa tách thành kit code riêng,
  để Chặng 2.

## Game 1 — Bit: "Xưởng Đề Vũ Trụ" (Toán MathSpace, vỏ Vũ trụ)

**Nguồn nội dung**: ngân hàng `raw/bit/2026-09-26-toan-mathspace-ngan-hang-cau-hoi-giuaki1-v2.js`
(102 câu trắc nghiệm, cấu trúc `mk(prompt, correct, wrongs, tip)`), đáp án chính thức MathX. Cần gắn
nhãn dạng toán cho từng câu (việc của agent code).

**Nhận** — bản đồ 3 hành tinh = 3 dạng hợp để tự đặt đề (máy kiểm được đáp án):

| Hành tinh | Dạng | Câu luyện có sẵn |
|---|---|---|
| Hành tinh Phần Trăm | Tỉ số phần trăm (3 dạng cơ bản, sau đó lãi/giảm giá) | ~15 |
| Hành tinh Thập Phân | Bốn phép tính số thập phân | ~19 |
| Hành tinh Đơn Vị | Đổi đơn vị đo (dài/khối lượng/diện tích/thời gian) | ~10 |

5 dạng còn lại (phân số, lời văn diện tích, suy luận, ẩn số…) để các phiên sau, không đưa vào game mẫu.

**Luyện** — mỗi lượt 8 câu của hành tinh đã chọn, giữ trắc nghiệm 4 lựa chọn + tip như game cũ.

**Tạo — Xưởng đặt đề** (khuôn điền số, 3 cấp mở dần theo thành thạo):
1. Cấp 1 — một bước: "Tìm [__]% của [__]" · "[__],[__] × [__] = ?" · "[__] km [__] m = ? km".
2. Cấp 2 — hai bước: ví dụ "Giá [__] đồng, giảm [__]%, rồi giảm tiếp [__]%".
3. Cấp 3 — có lời văn: Bit gõ câu chuyện vũ trụ bọc quanh khuôn số (vd nhiên liệu tên lửa).

Bit điền số, **tự giải và nhập đáp án của mình**. Máy tính đáp án đúng; nếu chưa khớp → *"Toạ độ chưa
khớp — cậu thử giải lại đề của mình trước khi phóng nhé"* (không gắn nhãn sai); sau 2 lần chưa khớp mới
gợi ý bước tính. Chặn số quá xấu (chia không hết ở cấp 1). Bit đặt tên cho đề.

**Tiến bộ (vỏ)**: hành tinh **cắm cờ** khi ≥80% câu luyện của dạng ở hộp ≥3 **và** có ≥1 đề tự đặt khớp
đáp án. "Nhiên liệu" chỉ hiển thị thông tin tiến độ, không đổi thưởng. Bộ sưu tập = **"Chòm sao đề của
Bit"** (mỗi đề là một ngôi sao, bấm xem lại).

**Trao** — người nhận gợi ý: Mẹ / Bố / Bool / bạn cùng lớp / khác. Trang in A5: "Thử thách Hành tinh X —
đề do Bit đặt", ô làm bài cho người giải, ô "Bit chấm" + lời nhắn. Cách Trao cấp 3: "giảng lại cho Bool".

**Soi**: "Đề nào con phải sửa nhiều nhất để đúng — vì sao?" · "Con muốn người giải đề học được gì?"

## Game 2 — Bool: "Vương Miện Sách Tranh" (Tiếng Anh tuần 3, vỏ đá quý/vương miện)

**Nguồn nội dung**: tuần 3 (21–25/9) — bài 2.6 "A lot of kids" + từ vựng nơi chốn; xem
[bool-tu-vung-ngu-phap-unit2-tieng-anh](../khai-niem/bool-tu-vung-ngu-phap-unit2-tieng-anh.md) mục 6b/6c.
Không thêm từ/ngữ pháp ngoài bài.

**Nhận + Luyện** — 10–12 câu chạm-chọn có hình (emoji): nơi chốn (library, café, farm, bus stop…),
thiên nhiên (river, mountain, sea, ocean…), know → unknown. Có nút loa đọc từ (giọng đọc trình duyệt).
Đúng/sai + giải thích ngắn tiếng Việt.

**Tạo — cuốn sách 4 trang, chạm/kéo thẻ từ vào khung** (khuôn cố định nên câu luôn đúng ngữ pháp,
không có chuyện "sai"):
1. "Dear unknown friend, My name is [tên]." (Bool chọn/gõ tên)
2. "I live in a [town/city]. It has a [__] and a [__]." (chọn thẻ nơi chốn)
3. "I like to [__]." (chỉ dùng động từ đã học — agent code phải lấy từ wiki Unit 1–2)
4. "We've got the [__] and the [__] in our hands." (chọn thẻ thiên nhiên — theo bài hát)

Mỗi trang: chọn sticker trang trí, bấm loa nghe câu của chính mình. Xong mỗi trang → **gắn 1 viên đá lên
vương miện** + lời ghi nhận 3 ý (ngắn, tiếng Việt, cho trẻ 7 tuổi). Bộ sưu tập = kệ sách của Bool.

**Trao** — in sách A4 gấp đôi thành cuốn 4 trang; người nhận gợi ý: anh Bit / ông bà / bạn lớp 2CI3.

**Soi** (mẹ đọc cùng): "Nếu bạn nhận được thư này, bạn ấy sẽ thấy thế nào?" · "What can we do to make our
planet a better place?" (câu hỏi gốc của bài 2.6).

## Điểm chờ Duyên chốt

1. Tên 2 game ("Xưởng Đề Vũ Trụ", "Vương Miện Sách Tranh") — giữ hay đổi.
2. Bit: có cần thêm dạng thứ 4 (phân số) ngay game mẫu không, hay giữ 3 hành tinh.
3. Bool: tự gõ tên được không, hay chọn tên có sẵn; có dùng giọng đọc máy không.
4. Bool: danh sách động từ cho "I like to…" đã học ở trường (nếu Duyên nhớ).

## Lịch sử

- 28/9/2026: tạo bản nháp đặc tả từ nguyên liệu vault (ngân hàng MathSpace v2, wiki Bool tuần 3).
- 30/9/2026: chốt game Bool tham chiếu bộ màu đã kiểm chứng của Nhật Linh (hub Bool) thay vì mô tả
  chung chung "hồng-tím".
