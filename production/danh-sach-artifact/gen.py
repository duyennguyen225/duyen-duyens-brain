"""Sinh CSV (dán lên Sheet Drive) + bảng markdown (dán vào wiki) từ artifacts.json.
Chạy:  python -I production/danh-sach-artifact/gen.py <thư-mục-xuất>
Xuất: bit.csv, bool.csv, bit.md, bool.md. Xếp mới nhất (sort) lên trên.
Kiểm: in ra số dòng + cảnh báo id trùng."""
import csv, io, json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
A = "https://claude.ai/artifact/"
HDR = ["STT", "Phân loại", "Tên", "Môn", "Tuần / Phạm vi", "Nội dung chính", "Ngày tạo", "Kết quả / Trạng thái (cập nhật)", "Ghi chú", "Link"]
data = json.load(io.open(os.path.join(HERE, "artifacts.json"), encoding="utf8"))
out = sys.argv[1] if len(sys.argv) > 1 else HERE
os.makedirs(out, exist_ok=True)
for kid in ("bit", "bool"):
    L = sorted(data[kid], key=lambda r: r["sort"], reverse=True)
    ids = [r["id"] for r in L]
    dup = {i for i in ids if ids.count(i) > 1}
    if dup: print("CẢNH BÁO id trùng:", dup)
    s = io.StringIO(); w = csv.writer(s, lineterminator="\r\n"); w.writerow(HDR)
    for n, r in enumerate(L, 1):
        w.writerow([n, r["loai"], r["ten"], r["mon"], r["tuan"], r["noidung"], r["ngay"], r["ketqua"], r["ghichu"], A + r["id"]])
    io.open(os.path.join(out, kid + ".csv"), "w", encoding="utf8", newline="").write(s.getvalue())
    md = ["| Phân loại | Tên | Môn | Tuần / Phạm vi | Nội dung chính | Ngày tạo | Kết quả / Trạng thái | Link |", "|---|---|---|---|---|---|---|---|"]
    for r in L:
        note = f" *({r['ghichu']})*" if r["ghichu"] else ""
        md.append(f"| {r['loai']} | **{r['ten']}**{note} | {r['mon']} | {r['tuan']} | {r['noidung']} | {r['ngay']} | {r['ketqua']} | [Mở]({A}{r['id']}) |")
    io.open(os.path.join(out, kid + ".md"), "w", encoding="utf8", newline="").write("\n".join(md) + "\n")
    print(kid, len(L), "dòng")
