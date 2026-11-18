# Phòng Nói Cambridge (game Speaking HK1 của Bit)

Dựng 19/11/2026 theo Duyên ("dựng Phòng Nói Cambridge luôn nhé"), kế hoạch ở [[bit-chien-luoc-su-dung-game-on-hk1]]. Link: https://claude.ai/artifact/4K1nJG3H5oiH1SsFLANpny (riêng tư, **cần Share**). Nguồn: `production/bit-phong-noi-cambridge.html` (+ `bit-game-kit.js`), kiểm bằng `production/bit-phong-noi-tools/real-test.js`. Nội dung thi lấy từ [[bit-cambridge-hk1-noi-dung-on-tap-va-lich-thi]] (phần Nói + từ vựng Unit 4-7 + ngữ pháp). Chiến lược: [[bit-chien-luoc-on-hk1-cambridge-17-11-9-12]]. Hub: [Bit](../bit.md).

## Là gì

Công cụ ba/mẹ (hoặc cô Cathy) cầm máy hỏi Bit; Bit không cần nhìn màn hình. Khung lấy từ Ki Meter (đồng hồ, 5 ô Ki mỗi câu, Ki Burst nói lại câu yếu nhất, 1 điều giữ + 1 điều đổi), đổi nội dung sang Speaking Cambridge. Speaking không có chấm máy: người chấm là Bit tự đếm và ba mẹ nghe ghi âm.

## 13 phòng cố định + 2 mock (không random)

| Nhóm | Phòng | Tiêu chí 5 ô Ki |
|---|---|---|
| **A. Hỏi đáp dùng cấu trúc** | 1 Past simple · 2 First conditional · 3 Second conditional · 4 Wish · 5 Past perfect | đúng cấu trúc · trọn câu · có lý do · đúng thì · nối ý |
| **B. Chủ đề Unit 4-7** | 6 Special occasions · 7 Our brains · 8 Great stories · 9 Ancient Rome and Egypt | ≥3 từ của Unit · trọn câu + lý do · ví dụ cụ thể · 1 câu ngữ pháp đã học · nói gần đủ 1 phút |
| **C. Thảo luận cặp** | 10, 11 (ba/mẹ đóng bạn thi, 90 giây/câu) | hỏi lại · cụm Unit 5 · đồng ý/không + lý do · nghe rồi mới nói · chốt chung |
| **D. Nêu ý kiến + lý do** | 12, 13 | ý kiến rõ · lý do 1 · lý do 2/ví dụ · cụm Unit 5 · kết 1 câu |
| **Mock** | Mock 1, Mock 2 (4 câu, mỗi nhóm 1 câu) | tiêu chí đổi theo nhóm từng câu |

Mỗi phòng 3 câu × 60 giây (cặp 90 giây) + khởi động 20 giây + Ki Burst 60 giây + nhận xét 30 giây ≈ 5 phút. Thang Ki theo tỉ lệ: ≥53% Super Saiyan 1, ≥80% SS2, 100% SS3. Mỗi lượt lưu riêng vào lịch sử, có nút "Sao chép kết quả" (kèm ô hay thiếu nhất).

## Nguồn và giới hạn (nói thẳng)

- **Cấu trúc đề thi Nói thật và thời lượng thật CHƯA có** (Duyên 17/11: chưa cần). Thời lượng trong game là tự đặt. Khi cô giao phiếu/đề mẫu thì chỉnh.
- **Toàn bộ câu hỏi và mẫu trả lời do vault (AI) tự soạn** theo 4 dạng của thông báo (hỏi đáp dùng cấu trúc, nói theo chủ đề, thảo luận cặp, nêu ý kiến + lý do). Mẫu chỉ để so cấu trúc; chi tiết "chuyện thật" trong mẫu là ví dụ, Bit nói chuyện thật của mình. Cụm nêu ý kiến lấy từ Unit 5 của thông báo.
- Ngữ pháp trong mẫu (if loại 1/2, wish hiện tại và quá khứ, past perfect) đã tự rà bằng đọc; chưa có người bản ngữ/cô duyệt.

## Kiểm bằng máy (19/11)

`node production/bit-phong-noi-tools/real-test.js` (headless Chrome): 13 phòng × 3 câu có mẫu, 5 tiêu chí mỗi câu, không trùng câu, câu hỏi và mẫu không lẫn tiếng Việt, mock tham chiếu hợp lệ + đủ 4 nhóm, thang Ki và Ki Burst, đồng hồ chạy/tạm dừng, chạm ô Ki, lưu lịch sử không ghi đè, chạy trọn mọi phòng không lỗi, không tràn ngang ở 400px, nền gradient + glow có thật. Lỗi bắt được lúc kiểm: `.app{display:flex}` đè thuộc tính `hidden` nên màn hình cũ hiện chồng; đã vá bằng `[hidden]{display:none!important}` và thêm kiểm `offsetHeight`.

## Giờ chơi trên lịch

T6 20/11 mock Present · T7 21/11 tối (mềm) · CN 22/11 19:30 Mock 1 · T2 23/11 10:30 · T3 24/11 9:45 Mock 2 (xem [[bit-lich-tuan-2026-11-16-v2]], [[bit-lich-tuan-2026-11-23]]).

## Chờ Duyên

- Share link cho Bit/ba mẹ; thử trên điện thoại ba/mẹ.
- Đọc 39 mẫu trả lời, đánh dấu chỗ sai/không hợp; báo ngày Bit được gọi thi Nói; phiếu/đề mẫu của cô (nếu có).
