#!/usr/bin/env python3
"""Xuất file Excel lịch đăng Facebook 3 bài/ngày.

Dùng: python tao-lich-dang-fb.py <bai-dang.json> <khung.json> <file-ra.xlsx>
- bai-dang.json: nội dung 21 bài của một tuần (skill lich-dang-facebook-3-bai soạn).
- khung.json: phần tĩnh (hướng dẫn, khung 30 ngày, phân tích tự động hoá, skill & lịch chạy).
"""
import json
import sys
from datetime import date

from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation

THU = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"]
MAU_VAI = {"Nhân hiệu": "FDE9D9", "Sản phẩm": "E2EFDA", "Mẹ Bit Bool": "DDEBF7"}
HEAD = PatternFill("solid", fgColor="7B3F61")
HFONT = Font(bold=True, color="FFFFFF")
WRAP = Alignment(wrap_text=True, vertical="top")
THIN = Side(style="thin", color="BFBFBF")
BOX = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)


def bang(ws, header, rows, widths):
    ws.append(header)
    for c in ws[1]:
        c.fill, c.font, c.alignment, c.border = HEAD, HFONT, WRAP, BOX
    for r in rows:
        ws.append(r)
    for i, w in enumerate(widths, 1):
        ws.column_dimensions[ws.cell(1, i).column_letter].width = w
    for row in ws.iter_rows(min_row=2):
        for c in row:
            c.alignment, c.border = WRAP, BOX
    ws.freeze_panes = "A2"


def main(bai_path, khung_path, out_path):
    bai = json.load(open(bai_path, encoding="utf-8"))
    k = json.load(open(khung_path, encoding="utf-8"))
    wb = Workbook()

    ws = wb.active
    ws.title = "Hướng dẫn"
    bang(ws, ["Mục", "Nội dung"], k["huong_dan"], [22, 120])

    ws = wb.create_sheet("Lịch & nội dung")
    header = ["#", "Ngày", "Thứ", "Giờ", "Vai", "Trụ nội dung", "Format", "Chủ đề", "Hook (câu mở)",
              "Nội dung nháp (đầy đủ)", "Sản phẩm / giá", "CTA", "Hashtag", "Ảnh/video gợi ý",
              "Cần Duyên kiểm", "Trạng thái", "Duyên ghi chú", "Link bài đã đăng"]
    rows = []
    for i, b in enumerate(bai["bai"], 1):
        d = date.fromisoformat(b["ngay"])
        rows.append([i, d.strftime("%d/%m/%Y"), THU[d.weekday()], b["gio"], b["vai"], b["tru"], b["format"],
                     b["chu_de"], b["hook"], b["noi_dung"], b["san_pham"], b["cta"], b["hashtag"], b["anh"],
                     b["ghi_chu_kiem"], "Nháp", "", ""])
    bang(ws, header, rows, [4, 11, 5, 7, 12, 16, 9, 26, 30, 80, 26, 24, 24, 28, 30, 13, 24, 20])
    for r in range(2, len(rows) + 2):
        mau = MAU_VAI.get(ws.cell(r, 5).value)
        if mau:
            for c in (5, 8):
                ws.cell(r, c).fill = PatternFill("solid", fgColor=mau)
        ws.row_dimensions[r].height = 300
    dv = DataValidation(type="list", formula1='"Nháp,Duyên sửa,Đã duyệt,Đã hẹn giờ,Đã đăng"', allow_blank=True)
    ws.add_data_validation(dv)
    dv.add(f"P2:P{len(rows) + 1}")
    ws.auto_filter.ref = f"A1:R{len(rows) + 1}"

    ws = wb.create_sheet("Lịch tuần (xem nhanh)")
    ngays = sorted({b["ngay"] for b in bai["bai"]})
    gios = sorted({b["gio"] for b in bai["bai"]})
    hdr = ["Giờ"] + [f"{THU[date.fromisoformat(n).weekday()]} {date.fromisoformat(n).strftime('%d/%m')}" for n in ngays]
    grid = []
    for g in gios:
        row = [g]
        for n in ngays:
            m = [b for b in bai["bai"] if b["ngay"] == n and b["gio"] == g]
            row.append(f"{m[0]['vai']}\n{m[0]['chu_de']}" if m else "")
        grid.append(row)
    bang(ws, hdr, grid, [8] + [24] * len(ngays))
    for r in range(2, len(grid) + 2):
        ws.row_dimensions[r].height = 75
        for c in range(2, len(ngays) + 2):
            v = ws.cell(r, c).value or ""
            mau = MAU_VAI.get(v.split("\n")[0])
            if mau:
                ws.cell(r, c).fill = PatternFill("solid", fgColor=mau)

    ws = wb.create_sheet("Khung 30 ngày")
    bang(ws, ["Tuần", "06:30 Nhân hiệu", "12:15 Sản phẩm", "20:30 Mẹ Bit Bool"], k["khung_30_ngay"], [20, 55, 45, 55])

    sp = {}
    for b in bai["bai"]:
        if b["san_pham"]:
            sp.setdefault(b["san_pham"], []).append((b["ngay"], b["ghi_chu_kiem"]))
    ws = wb.create_sheet("Sản phẩm dùng")
    bang(ws, ["Sản phẩm / giá (trang CTV 18/12/2026)", "Ngày đăng", "Nguồn & điều cấm nói"],
         [[s, ", ".join(date.fromisoformat(x[0]).strftime("%d/%m") for x in v), v[0][1]] for s, v in sp.items()],
         [50, 14, 80])

    ws = wb.create_sheet("Phân tích tự động hoá")
    bang(ws, k["tu_dong_hoa_tieu_chi"], k["tu_dong_hoa"], [26, 40, 22, 26, 9, 12, 18, 34, 14, 20, 20])
    for r in range(2, len(k["tu_dong_hoa"]) + 2):
        ws.row_dimensions[r].height = 120
        if "KHUYẾN NGHỊ" in str(ws.cell(r, 11).value):
            for c in range(1, 12):
                ws.cell(r, c).fill = PatternFill("solid", fgColor="E2EFDA")
        if "KHÔNG" in str(ws.cell(r, 11).value):
            for c in range(1, 12):
                ws.cell(r, c).fill = PatternFill("solid", fgColor="FCE4D6")
    start = len(k["tu_dong_hoa"]) + 3
    ws.cell(start, 1, "Ghi chú & nguồn").font = Font(bold=True)
    for i, t in enumerate(k["tu_dong_hoa_ghi_chu"], 1):
        ws.cell(start + i, 1, t)

    ws = wb.create_sheet("Skill & lịch chạy")
    bang(ws, ["Loại", "Tên", "Nằm ở đâu", "Làm gì / cách dùng"], k["skill_lich"], [22, 30, 55, 90])

    wb.save(out_path)
    print("Đã xuất", out_path, "-", len(rows), "bài")


if __name__ == "__main__":
    main(*sys.argv[1:4])
