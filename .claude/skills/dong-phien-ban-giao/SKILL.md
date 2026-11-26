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
5b. **Xác nhận đã publish Artifact — kiểm bằng bằng chứng, không tự trả lời từ trí nhớ** (Duyên yêu cầu 26/11/2026). *Lý do*: mỗi game/trang có 2 bản, code trong vault và bản đang chạy trên link claude.ai. Hai bản chỉ khớp khi AI publish; hook git không nhìn thấy claude.ai. Ngày 26/11, phiên MathSpace thêm Hành Tinh Tròn vào code Bản Đồ Game nhưng không publish, Duyên mở link vẫn thấy bảng cũ, mà phiên đó vẫn tưởng đã xong. Các bước:
   1. Liệt kê file Artifact bị sửa trong phiên **từ git**: `git diff --name-only <hash đầu phiên> HEAD` + `git status --short`, lọc `production/` (html, data*.js, build*.py, kit). Đối chiếu link qua `production/danh-sach-artifact/artifacts.json`. Script sinh trang (`build-ma-tran-game.py`, `build-publish.py`…) cũng tính.
   2. Với mỗi Artifact: tìm trong phiên kết quả publish ("Published … Version N") **sau lần sửa cuối** của file đó. Không có thì publish ngay (cùng `url`/cùng file_path).
   3. Không chắc (việc của phiên khác, hoặc ngữ cảnh đã bị tóm tắt): `Artifact action:"read"` với link đó, so 1 dấu hiệu cụ thể (tên chặng/câu mới, ngày "Cập nhật", số câu) với code trong vault. Khác nhau thì publish lại.
   4. Ghi vào dòng ban-giao: "đã publish: <link> vN" cho từng Artifact. Có Artifact chưa publish được (ví dụ Duyên đang xem bản cũ, cần hỏi) thì ghi vào "Đang chờ Duyên quyết".
   *Verify*: số Artifact ở bước 1 = số dòng "đã publish"/"đang chờ" ở bước 4.
6. **Commit + push tự động khi không có gì cần xác nhận** (Duyên chốt 29/10/2026, thay cho "chỉ commit khi Duyên đồng ý"). Gồm cả file untracked như skill/trang mới — `git add` theo tên thư mục/file, không `-A` bừa. Thông điệp không dấu, kiểu của repo, liệt kê các nhóm việc. **Vẫn dừng lại hỏi Duyên** nếu có một trong: file lạ/không rõ nguồn (có thể của phiên song song), nghi lộ bí mật (`.env`, token, mật khẩu), `git status` có thay đổi không phải của phiên này mà không biết vì sao, HEAD/origin lệch bất thường (cần pull/rebase, xung đột), hoặc Duyên đang chờ trả lời một câu hỏi liên quan nội dung sắp commit.
7. **Ghi bàn giao rõ ràng + điền hash**: trong `ban-giao.md`, cột Commit và dòng "Trạng thái Git" phải ghi **hash thật + liệt kê từng nhóm việc đã commit** (vd "1. MathSpace CĐ3: … 2. Văn Next Nobel: … 3. Lịch tuần …") — **cấm** ghi chung chung kiểu "commit phiên <ngày>" (Duyên nhắc 29/10). Vì hash chỉ có sau khi commit: commit nội dung → điền hash vào ban-giao → commit bổ sung nhỏ (lần này được phép, vì Duyên yêu cầu ghi hash rõ) hoặc `--amend` nếu chưa push → rồi `git push`. Sau push, sửa dòng git thành "đã push, `origin/master` = <hash>" và kiểm bằng `git rev-parse --short HEAD origin/master` (hai hash phải giống nhau).
8. **Verify cuối**: đọc lại `ban-giao.md` đầu trang — mọi mốc/hạn trong "Đang chờ" còn đúng với ngày hôm nay không? Hạn đã qua thì đánh dấu, đừng để nguyên.

**Hook pre-commit** (từ 26/11/2026): commit có thể bị `production/check-vault.py` chặn (⛔ B1/B2/B3). Sửa đúng mục nó báo rồi commit lại, **không** `--no-verify` khi chưa hỏi Duyên. Dòng giữ chỗ hash (`COMMIT_HASH`, "chưa commit") được phép tồn tại đúng 1 commit, tức là commit nội dung rồi commit điền hash ngay sau. Nếu hook báo sai, ghi vào `wiki/log.md` để phục vụ đợt đánh giá 29/11 và 3/12.

## Không làm
- Không sửa `raw/`; không xoá `config/`, `.env`, `requirements.txt`; không bỏ qua hook.
- Không commit/push khi còn điều cần Duyên xác nhận (xem bước 6); không `push --force`, không bỏ qua hook; không push lên nhánh khác `master` nếu chưa được nói.
