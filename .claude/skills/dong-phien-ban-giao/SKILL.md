---
name: dong-phien-ban-giao
description: Quy trình đóng một phiên làm việc trong DUYÊN'S BRAIN — rà git thật, phân loại tri thức mới theo 3 tầng, cập nhật log.md/ban-giao.md/index, commit, điền hash. Dùng cuối mỗi phiên có thay đổi đáng kể, khi Duyên nói "đóng phiên", "bàn giao", "lưu lại", "commit đi", hoặc khi được yêu cầu kiểm tra/đúc skill sau nhiều phiên. Đúc 8/10/2026 vì ban-giao liên tục lệch thực tế (hash điền bù 5 commit riêng, "chưa commit"/"working tree sạch" cũ kỹ).
---

# Skill: Đóng phiên & bàn giao

Lý do: git log cho thấy ≥5 commit chỉ để "điền hash thật vào ban-giao", và `ban-giao.md` nhiều lần ghi sai trạng thái git ("working tree sạch", "chưa commit"). Bàn giao sai còn hại hơn không có — phiên sau tin nó.

## Các bước (theo thứ tự)

1. **Đọc trạng thái git thật**: `git status --short`, `git log --oneline -5`, `git rev-parse --short HEAD origin/master`. Không viết trạng thái git từ trí nhớ.
2. **Phân loại tri thức mới theo 3 tầng** ([CLAUDE.md](../../../CLAUDE.md) "Đóng gói tri thức mới"). Mỗi thứ mới phát sinh trong phiên: là *giá trị/dữ liệu* (→ trang wiki), *kỹ thuật tái dùng* (→ code kit trong `production/`), hay *quy tắc bắt buộc* (→ checklist skill, kèm lý do + bước verify)? Cái nào chưa kịp đúc → ghi vào "Đang chờ Duyên quyết" của ban-giao, không để im. Một quy trình lặp ≥3 lần ở nhiều phiên → cân nhắc skill riêng (như skill này).
3. **Wiki**: trang mới đã có trong `index.md` của thư mục + hub chủ đề (`bit.md`…)? Có trang mồ côi / link tương đối gãy không (`grep` tên file mới trong `wiki/`)?
4. **`wiki/log.md`**: thêm mục `## [YYYY-MM-DD] loại | mô tả` (append-only; loại: ingest/query/production/lint). Ghi cả quyết định của Duyên và chỗ AI từng sai.
5. **`wiki/ban-giao.md`** — chỉ 3 mục: *Cập nhật gần nhất* (hàng mới trên cùng, tóm tắt), *Sản phẩm đang dùng ngay* (nếu có link mới), *Đang chờ Duyên quyết* (gạch ~~việc đã xong~~, gộp trùng). Đồng thời sửa **dòng "Trạng thái Git"** theo bước 1; không để cột Commit ghi "chưa commit" sau khi đã commit.
6. **Commit** (chỉ khi Duyên đồng ý/đã yêu cầu; gồm cả file untracked như skill/trang mới — `git add` theo tên, không `-A` bừa). Thông điệp không dấu, kiểu của repo.
7. **Điền hash — ngay trong cùng commit nếu được**: dùng *commit-then-amend* chỉ khi chưa push; nếu không, ghi hàng ban-giao là `*(commit phiên <ngày>)*` rồi để phiên sau điền khi đã có hash — **không** tạo commit riêng chỉ để điền hash trừ khi Duyên muốn. Push chỉ khi được yêu cầu.
8. **Verify cuối**: đọc lại `ban-giao.md` đầu trang — mọi mốc/hạn trong "Đang chờ" còn đúng với ngày hôm nay không? Hạn đã qua thì đánh dấu, đừng để nguyên.

## Không làm
- Không sửa `raw/`; không xoá `config/`, `.env`, `requirements.txt`; không bỏ qua hook.
- Không tự push/commit khi Duyên chưa nói (phiên song song dùng chung repo).
