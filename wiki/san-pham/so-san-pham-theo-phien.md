# Sổ sản phẩm theo phiên

Tra nhanh: phiên nào làm ra gì, bằng skill nào, file ở đâu. Skill [`dong-phien-ban-giao`](../../.claude/skills/dong-phien-ban-giao/SKILL.md)
thêm hàng mỗi lần kết phiên (mới nhất trên cùng). Trước 28/11: xem `wiki/ban-giao.md`, `git log`,
[Bản Đồ Game](https://claude.ai/artifact/4XmeuQQTut6mQi1N2dCEf5) và `production/danh-sach-artifact/artifacts.json`.

## A. Skill đang có
| Skill | Chức năng |
|---|---|
| `on-tap` | Lệnh ngắn chạy 1 đợt ôn cho mọi môn: dò, lộ trình, game, Sheet |
| `up-english-ingest` | Đọc bài UP English của Bit từ Drive |
| `bit-chien-luoc-on-thi-ky` | Chiến lược ôn một kỳ thi lớn của Bit |
| `chien-luoc-on-thi-ky` | Khung chiến dịch ôn cho một học sinh: lộ trình, lịch tuần, selfcheck |
| `bit-ingest-cambridge-tuan` | Ingest phiếu các môn ở trường của Bit (5CI8), dựng game |
| `bool-ingest-tuan` | Ingest dữ liệu học tuần của Bool, dựng game 2 chặng |
| `mathspace-ingest-buoi` | Ingest buổi Toán MathSpace của Bit, dựng game |
| `game-hoa-bai-hoc` | Dựng game ôn tập + file Blooket/Gimkit |
| `dung-bo-thiet-ke-game` | Bộ màu, font, hiệu ứng dùng chung cho game từng con |
| `bit-lich-trinh` | Sinh/cập nhật thời gian biểu của Bit |
| `bit-luan-dgs` | Chấm và dựng buổi hỏi cho luận DGS |
| `drive-doc-ghi-nguon` | Đọc/ghi Google Drive an toàn, chuyển ảnh HEIC |
| `portfolio-hoc-sinh` | Hồ sơ học sinh PDF, Sheet giải thưởng, câu trả lời form |
| `dong-phien-ban-giao` | Kết phiên: rà, ghi tri thức, sổ sản phẩm, commit, push |
| `brse-tieng-nhat-nghien-cuu` | Nghiên cứu thị trường tiếng Nhật/BrSE, khung 6 level có trục AI, phân tích JD công ty |

## B. Sản phẩm và kết quả theo phiên
| Ngày | Việc / kết quả | Skill liên quan | File sản phẩm |
|---|---|---|---|
| 28/12 | Bit Up English Day 1–14: điểm thật, lộ trình 1–10/1, game 10 chặng 328 câu | `on-tap`, `game-hoa-bai-hoc`, `dong-phien-ban-giao` | [Game](https://claude.ai/artifact/EhBpQBUcmgd6uNbRTgaHfp) · [Sheet](https://docs.google.com/spreadsheets/d/1l5U3m0SdNpYYQdAH6ZYmAjegE40vYao_K9xIQt_Af2s/edit) · [trang wiki](../cong-viec/bit-up-english-day01-14-on-tap.md) · [code game](../../production/bit-english-day1-14/index.html) |
| 28/12 | Tài liệu quy trình ôn tập tự động cho mọi môn + 2 skill, script dò | `on-tap`, `up-english-ingest` (đúc trong phiên) | [Artifact](https://claude.ai/artifact/2QtznSp4xiYGeiievcbzXG) · [code](../../production/quy-trinh-on-tap/index.html) · [do-bai-moi.py](../../production/tools/do-bai-moi.py) · [mon-hoc.json](../../production/tools/mon-hoc.json) |
| 24–25/12 | Bit Up English Day 15–23: tổng hợp, lộ trình ôn 27–31/12, kiểm 3 link viết lại câu, game | `drive-doc-ghi-nguon`, `dong-phien-ban-giao` | [Sheet](https://docs.google.com/spreadsheets/d/1vJnUaQXrSgR2MYawq0DkgJjFZ-j0hXpAoDk2WbUcRVw/edit) · [Game](https://claude.ai/artifact/KeJNYVnbeT23fEZanM3dur) · [trang wiki](../cong-viec/bit-up-english-day15-23-on-tap.md) · [code game](../../production/bit-english-on5buoi/index.html) |
| 21/12 | BrSE: JD Sun*, khung 6 level có trục AI, bản rút gọn thị trường, biên bản bàn giao | `brse-tieng-nhat-nghien-cuu` (đúc trong phiên) | [Khung level](../khai-niem/brse-khung-level-nang-luc-ai.md) · [Thị trường rút gọn](../khai-niem/brse-thi-truong-tieng-nhat-2026.md) · [Biên bản](../cong-viec/brse-ban-giao-nghien-cuu-2026-12-21.md) · [Nguồn thô Sun*](../../raw/brse/2026-12-21-sun-brse-jd-va-chat-ban.md) · [hub](../brse.md) |
| 14/12 | Kết phiên; form học bổng Newton (Duyên đã điền); script xoá chữ viết tay; đúc skill portfolio; JF dừng | `dong-phien-ban-giao`, `portfolio-hoc-sinh` | [Tóm tắt thành tích (md)](../../production/bit-hoc-bong-newton-tom-tat-thanh-tich.md) · [xoa-chu-viet-tay.py](../../production/tools/xoa-chu-viet-tay.py) · [tom-tat-phien.py](../../production/tools/tom-tat-phien.py) |
| 12/12 | Portfolio PV học bổng IB, 53 giải | `portfolio-hoc-sinh` (đúc sau), `drive-doc-ghi-nguon` | [PDF v4](https://drive.google.com/file/d/124RULBrayD1kfNmGnpIgzg-NiCEdgo3o/view) · [Sheet 53 giải](https://docs.google.com/spreadsheets/d/1c9-1kZDaxwXs_KirVJAU5701PFiAlv58xL1nr4-12hs/edit) · [Folder PNG](https://drive.google.com/drive/folders/1K50eDjiKtH8nhQk2oaP60cjGKTIaBceJ) · [Ảnh có mặt Bit](https://drive.google.com/drive/folders/1bee7N8ExTPEqYCvQLYPg_-3_zxCHjy2A) · [Bài nói 3–5'](../../production/bit-ib-portfolio-chia-se-3-5-phut.md) |
| 10/12 | Bool Toán cuối kì I: đề ôn + bộ đề luyện + game 106 câu | `bool-ingest-tuan`, `game-hoa-bai-hoc` | [Game Vương Miện Cuối Kì](https://claude.ai/artifact/L3ZZN9zFo9FtKgyNpRdCKf) · 4 PDF đề trong Drive `Bool/2CI3/Toán/4. Cuối Kỳ 1/Bộ đề luyện/` · `production/bool-math-cuoi-ky-1/` |
| 8/12 | Phiếu English của Bool bản trắng để in (6 trang) | — | PDF `D:\Bool\2CI3_English_Week12_OnThiCuoiKy_PracticeTest_phieu_trang.pdf` (ngoài git) |
| 5/12 | Bộ câu hỏi trước khi ngủ, 3 chặng | — | [Artifact](https://claude.ai/artifact/UpQE9T6A7RQB3L7U9DWBjE) · [trang wiki](../cong-viec/bit-dgs-cau-hoi-truoc-khi-ngu.md) |
| 29/11 | Mốc PV DGS/IB + lịch 30/11–13/12 | `bit-lich-trinh` | [lịch 30/11](../cong-viec/bit-lich-tuan-2026-11-30.md) · [lịch 7/12](../cong-viec/bit-lich-tuan-2026-12-07.md) |
| 29/11 | Báo cáo thị trường và nhu cầu tiếng Nhật 2026 | — | `production/nhu-cau-tieng-nhat/` |
| 28/11 | Ingest JF NC2027 (đã dừng 14/12) | — | [Artifact tổng quan](https://claude.ai/artifact/B5ektcxjZtS8SgpcHj35w4) · [hub JF](../jf.md) |
