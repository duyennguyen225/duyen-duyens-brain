"""Sinh CSV 'Ma tran game Bit - Bool' (mon x tuan) de dan len Sheet Drive.
Chay:  python -I production/danh-sach-artifact/ma-tran.py <thu-muc-xuat>
Nguon su that: bang MA TRAN ben duoi (sua tay khi co game moi / du lieu moi) + artifacts.json.
Quy uoc o:  CÓ <ten game> = da co game | THIẾU = vault co du lieu nhung chua co game
            CHƯA UP = chua co du lieu tren Drive/vault (khong dung duoc game) | ? = chua xac dinh | - = khong ap dung
Tuan: T1 = 7/9/2026 (thu Hai). T8 = 26/10, T9 = 2/11, T12 = 23/11. Cot cuoi = game theo ky/thi."""
import csv, io, os, sys

W = ["T1", "T2", "T3", "T4", "T5", "T6", "T7", "T8", "T9", "T10", "T11", "T12", "Ôn HK1 / thi"]
CO = lambda s: "CÓ " + s
TH, CU, Q, N = "THIẾU", "CHƯA UP", "?", "-"

def row(label, cells, note=""):
    cells = (cells + [N] * 13)[:13]
    return [label] + cells + [note]

BIT = [
    row("Tiếng Anh 5CI8 (trường)", [CU, CU, CU, CU, CU, CO("Sao Băng Ước Nguyện"), CO("Sao Băng Ước Nguyện"),
        CO("Boss Cuối W8"), CU, CU, CU, CU,
        CO("Pháp Sư Ngữ Pháp + Thợ Săn Từ Vựng")], "T9-12: Duyên nhắc up. Chưa dựng: Xưởng Viết Cam"),
    row("Speaking Cambridge HK1", [N] * 10 + [CO("Phòng Nói Cambridge"), CO("Phòng Nói Cambridge"), CO("Phòng Nói Cambridge")], "Thi Nói từ 25/11"),
    row("Tiếng Anh Up English (trung tâm, T7)", [CO("Trạm Kiểm Soát Anh Ngữ (Day 1-10)"), CO("Trạm Chinh Phục (Day 10-11)"),
        TH, TH, TH, CO("Đạo Tràng Ninja + Giới từ (Day 15)"), CO("Đạo Tràng Ninja + Bài bổ trợ (Day 16)"), CU, CU, CU, CU, CU],
        "T3-5 = Day 12-14 chưa ingest; Day 17+ chưa up"),
    row("Toán MathSpace (CLC)", [Q, CO("Trạm Vũ Trụ Toán / Ngân Hàng Vũ Trụ (CĐ2)"), CO("Ngân Hàng Vũ Trụ (CĐ2)"), CO("Ngân Hàng Vũ Trụ (CĐ2)"), Q,
        CO("Tinh Vân Tam Giác (CĐ3 B1-2)"), CO("Tinh Vân Tam Giác (CĐ3 B1-2)"), TH, CO("Tinh Vân Tam Giác (B3-4 + tăng cường)"),
        CO("Tinh Vân Tam Giác (B3-4 + tăng cường)"), CU, CU], "T8 = Buổi 3 (29/10) chưa ingest. Mốc cuối T11-12 chưa up"),
    row("Văn Next Nobel", [TH, TH, TH, TH, TH, CO("Phòng Thi Văn (B15)"), CO("Phòng Thi Văn (B16 + tăng cường)"), CU, CU, CU, CU, CU],
        "Buổi 1-14 đã ingest nhưng chưa có game (chưa đối chiếu từng chữ). Buổi 17+ chưa up"),
    row("Science 5CI8", [CU] * 11 + [CO("Trạm Thí Nghiệm Quark (Unit 1-2)")], "Chưa up: Science Week 11 + Enquery -> Quark mảng 3-4 chưa dựng"),
    row("Math Cambridge 5CI8 (trường)", [CU] * 12 + [CU], "Chưa up folder Math 5CI8 -> Math Cam chưa dựng"),
    row("ĐGNL DGS (Anh/Toán/Văn)", [N, N, N, CO("Speed Rounds #1"), N, CO("Phòng Thi DGS"), N, N, N, N, N, N], "Thi 18/10 đã qua"),
    row("Tin học / Scratch", [N] * 7 + [CO("Scratch cùng Bit A+B")], "Thi Scratch chưa có ngày"),
    row("PET B1 (thi 14/11)", [N] * 8 + [CO("Ki Meter (mini Speak)")], "Đã thi 14/11"),
    row("Thi thử tổng hợp HK1", [N] * 12 + [TH], "Phòng Thi Cambridge (Toán + Science + LRW) chưa dựng, dự kiến 1/12"),
]

BOOL = [
    row("Tiếng Anh 2CI3", [CO("Nữ Hoàng Unit 2"), CO("Nữ Hoàng Unit 2"), CO("Người Bạn Bí Ẩn"), CU, CU, CO("Lâu Đài Tiếng Anh"),
        CO("Lâu Đài Tiếng Anh"), CO("Lâu Đài + Cỗ Máy Thời Gian"), CO("Cỗ Máy Thời Gian"), CO("Phi Thuyền Mặt Trăng"),
        CO("Thị Trấn Hàng Xóm"), CU, TH], "T4-5 chưa có dữ liệu. T12 chưa up. Ôn tổng HK1 (đề xuất 17/11, chờ Duyên duyệt)"),
    row("Speaking HK1", [N] * 10 + [N, CO("Speaking Star Cards")], "Thi Nói từ 25/11"),
    row("Toán 2CI3", [Q, Q, Q, Q, CO("Kho Báu Hoàng Gia Toán"), CO("Kho Báu Hoàng Gia (Toán VN + Cam)"), CO("Kho Báu Hoàng Gia (Toán VN + Cam)"),
        CO("Kho Báu Hoàng Gia (Toán VN + Cam)"), CO("Đảo Ngọc Thuyền Giấy"), CU, CU, CU, CO("Vương Miện Giữa Kì (giữa kì)") ],
        "T1-4: chỉ có phiếu W1 10/10, chưa rõ có game chưa. T10-12 chưa up. Thi Toán 7/12 -> cần game ôn HK1"),
    row("Tiếng Việt 2CI3", [CU, CU, CU, CU, CU, CO("Thư Viện Bút Màu"), CO("Thư Viện Bút Màu"), CO("Tiệm Chữ Ngọt Ngào"), CO("Tiệm Chữ Ngọt Ngào"),
        CU, CU, CU, CO("Giỏ Than Kỳ Diệu (giữa kì)")], "T10-12 chưa up. Thi Toán-Văn 4/1/2027 (giả định)"),
    row("Science 2CI3 (Cambridge)", [TH, TH, TH, TH, TH, TH, TH, CO("Smile Clinic"), CO("Smile Clinic"), CO("Sprout Lab"),
        CO("Rocket Launch Pad (ôn Forces)"), CU], "T1-7 (Forces, Materials) có dữ liệu, chưa game riêng; Rocket Launch Pad phủ một phần Forces. T9 chưa chấm. Thi 8/12"),
    row("Thi thử tổng hợp HK1", [N] * 12 + [TH], "Chờ Duyên duyệt (mục 10b chiến lược HK1)"),
]

LEGEND = [
    ["CÁCH ĐỌC"],
    ["CÓ <tên game>", "Đã có game ôn cho môn - tuần này"],
    ["THIẾU", "Vault ĐÃ có dữ liệu (hoặc cần có game) nhưng CHƯA có game -> việc cần dựng"],
    ["CHƯA UP", "Chưa có dữ liệu trên Drive/vault -> cần Duyên up thì mới dựng được"],
    ["?", "Chưa xác định được (chưa rõ có dữ liệu hay game)"],
    ["-", "Không áp dụng"],
    ["Mốc tuần", "T1 = 7/9/2026, T8 = 26/10, T9 = 2/11, T10 = 9/11, T11 = 16/11, T12 = 23/11. Cập nhật 25/11/2026"],
]

TODO_BIT = [
    ["VIỆC CẦN LÀM - BIT", "Loại", "Ghi chú"],
    ["Phòng Thi Cambridge (Toán + Science + LRW)", "THIẾU", "Dự kiến T3 1/12; cần cấu trúc đề thật"],
    ["Xưởng Viết Cam", "THIẾU", "Đề xuất T5 26/11"],
    ["Math Cambridge 5CI8", "CHƯA UP", "Duyên up folder Math 5CI8 trước"],
    ["Science Quark mảng 3-4", "CHƯA UP", "Science Week 11 + Enquery"],
    ["English 5CI8 tuần 9-12", "CHƯA UP", "Duyên báo sẽ up"],
    ["Up English Day 12-14", "THIẾU", "Khoảng trống dữ liệu, chưa ingest"],
    ["MathSpace Buổi 3 (29/10)", "THIẾU", "Folder chưa ingest"],
    ["Văn Next Nobel buổi 1-14", "THIẾU", "Đã ingest, chưa game; mới có game buổi 15-16"],
]
TODO_BOOL = [
    ["VIỆC CẦN LÀM - BOOL", "Loại", "Ghi chú"],
    ["Game ôn HK1 Toán (thi 7/12)", "THIẾU", "Pha ôn tổng; chờ Duyên duyệt"],
    ["Game ôn HK1 Science (thi 8/12)", "THIẾU", "Duyên chốt dựng khi up phiếu mới"],
    ["Game ôn HK1 English (thi 9/12)", "THIẾU", "Chờ Duyên duyệt"],
    ["Toán tuần 10-12", "CHƯA UP", "Chưa thấy folder"],
    ["Tiếng Việt tuần 10-12", "CHƯA UP", ""],
    ["Science Week 12 + Week 9 đã chấm", "CHƯA UP", ""],
    ["Science tuần 1-7 (Forces, Materials)", "THIẾU", "Có dữ liệu, chưa game riêng"],
    ["English tuần 12", "CHƯA UP", "Phiếu 20/11 chưa ghi điểm"],
]

def main(out):
    os.makedirs(out, exist_ok=True)
    s = io.StringIO(); w = csv.writer(s, lineterminator="\r\n")
    hdr = ["Môn"] + W + ["Ghi chú"]
    w.writerow(["MA TRẬN GAME ÔN TẬP: MÔN x TUẦN (Bit và Bool) - cập nhật 25/11/2026"])
    w.writerow([])
    for r in LEGEND: w.writerow(r)
    w.writerow([])
    w.writerow(["BIT (lớp 5CI8)"]); w.writerow(hdr)
    for r in BIT: w.writerow(r)
    w.writerow([])
    w.writerow(["BOOL (lớp 2CI3)"]); w.writerow(hdr)
    for r in BOOL: w.writerow(r)
    w.writerow([])
    for r in TODO_BIT: w.writerow(r)
    w.writerow([])
    for r in TODO_BOOL: w.writerow(r)
    p = os.path.join(out, "ma-tran.csv")
    io.open(p, "w", encoding="utf8", newline="").write(s.getvalue())
    allc = [c for r in BIT + BOOL for c in r[1:14]]
    print("co", sum(c.startswith("CÓ") for c in allc), "thieu", allc.count(TH), "chua_up", allc.count(CU), "?", allc.count(Q))

main(sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.abspath(__file__)))
