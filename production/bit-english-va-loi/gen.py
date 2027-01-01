# Sinh data-va.js cho game "Phòng Vá". Nội dung, đáp án, giải thích lấy từ kho wiki (wiki/khai-niem/bit-anh-*.md)
# theo MÃ câu; file này chỉ chọn mã và kiểu hiển thị. Chạy: python3 -I gen.py
import json, subprocess, pathlib, sys
here = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(here.parent / "bit-on-clc-2027"))
from kho import kho
K = kho()
GEMS = json.loads(subprocess.check_output(["node", "-e",
    "const s=require('fs').readFileSync(process.argv[1],'utf8');process.stdout.write(JSON.stringify(new Function(s+';return GEMS')()))",
    str(here.parent / "bit-english-on5buoi" / "data-en5.js")]))
PHONG = [
 ({'id': 'v1', 'name': 'Phòng 1 — Bị động, nhờ và sai khiến', 'short': 'Phòng 1', 'date': 'Vá lỗi · 45 phút làm, 15 phút chữa', 'color': '#41d99b', 'icon': 'book', 'blurb': 'Làm lại 8 câu đã sai, rồi 15 câu mới cùng dạng.'}, [
   ('Câu đã sai', [('ANH-VL-001', {'g': 'canthan', 'hint': 'Viết lại câu: chỉ gõ phần còn thiếu ở chỗ ____'}), ('ANH-VL-002', {'g': 'canthan', 'hint': 'Viết lại câu: chỉ gõ phần còn thiếu ở chỗ ____'}), ('ANH-BD-001', {'g': 'canthan', 'hint': 'Viết lại câu: chỉ gõ phần còn thiếu ở chỗ ____'}), ('ANH-BD-002', {'g': 'canthan', 'hint': 'Viết lại câu: chỉ gõ phần còn thiếu ở chỗ ____'}), ('ANH-BD-003', {'g': 'canthan', 'hint': 'Viết lại câu: chỉ gõ phần còn thiếu ở chỗ ____'}), ('ANH-BD-004', {'g': 'canthan', 'hint': 'Viết lại câu: chỉ gõ phần còn thiếu ở chỗ ____'}), ('ANH-BD-005', {'g': 'canthan', 'hint': 'Viết lại câu: chỉ gõ phần còn thiếu ở chỗ ____'}), ('ANH-BD-006', {'g': 'canthan', 'hint': 'Viết lại câu: chỉ gõ phần còn thiếu ở chỗ ____'}),]),
   ('15 câu mới', [('ANH-VL-003', {'g': 'canthan', 'hint': 'Viết lại câu: chỉ gõ phần còn thiếu ở chỗ ____', 'src': 'own'}), ('ANH-VL-004', {'g': 'canthan', 'hint': 'Viết lại câu: chỉ gõ phần còn thiếu ở chỗ ____', 'src': 'own'}), ('ANH-BD-007', {'g': 'canthan', 'hint': 'Viết lại câu: chỉ gõ phần còn thiếu ở chỗ ____', 'src': 'own'}), ('ANH-BD-008', {'g': 'canthan', 'hint': 'Viết lại câu: chỉ gõ phần còn thiếu ở chỗ ____', 'src': 'own'}), ('ANH-BD-009', {'g': 'canthan', 'hint': 'Viết lại câu: chỉ gõ phần còn thiếu ở chỗ ____', 'src': 'own'}), ('ANH-BD-010', {'g': 'canthan', 'hint': 'Viết lại câu: chỉ gõ phần còn thiếu ở chỗ ____', 'src': 'own'}), ('ANH-BD-011', {'g': 'canthan', 'hint': 'Viết lại câu: chỉ gõ phần còn thiếu ở chỗ ____', 'src': 'own'}), ('ANH-BD-012', {'g': 'canthan', 'hint': 'Viết lại câu: chỉ gõ phần còn thiếu ở chỗ ____', 'src': 'own'}), ('ANH-BD-013', {'g': 'canthan', 'hint': 'Viết lại câu: chỉ gõ phần còn thiếu ở chỗ ____', 'src': 'own'}), ('ANH-BD-014', {'g': 'canthan', 'hint': 'Viết lại câu: chỉ gõ phần còn thiếu ở chỗ ____', 'src': 'own'}), ('ANH-VL-005', {'g': 'canthan', 'hint': 'Viết lại câu: chỉ gõ phần còn thiếu ở chỗ ____', 'src': 'own'}), ('ANH-BD-015', {'g': 'canthan', 'hint': 'Viết lại câu: chỉ gõ phần còn thiếu ở chỗ ____', 'src': 'own'}), ('ANH-BD-016', {'g': 'canthan', 'hint': 'Viết lại câu: chỉ gõ phần còn thiếu ở chỗ ____', 'src': 'own'}), ('ANH-VL-006', {'g': 'canthan', 'hint': 'Viết lại câu: chỉ gõ phần còn thiếu ở chỗ ____', 'src': 'own'}), ('ANH-BD-017', {'g': 'canthan', 'hint': 'Viết lại câu: chỉ gõ phần còn thiếu ở chỗ ____', 'src': 'own'}),]),
 ]),
 ({'id': 'v2', 'name': 'Phòng 2 — Từ vựng', 'short': 'Phòng 2', 'date': 'Vá lỗi · 45 phút làm, 15 phút chữa', 'color': '#f5c542', 'icon': 'clock', 'blurb': '14 từ còn quên.'}, [
   ('Từ đã sai', [('ANH-TV-001', {'g': 'kiennhan', 'src': 'mix'}), ('ANH-TV-002', {'g': 'kiennhan', 'src': 'mix'}), ('ANH-TV-003', {'g': 'kiennhan', 'src': 'mix'}), ('ANH-TV-004', {'g': 'kiennhan', 'src': 'mix'}), ('ANH-TV-005', {'g': 'kiennhan', 'src': 'mix'}), ('ANH-TV-006', {'g': 'kiennhan', 'src': 'mix'}), ('ANH-TV-007', {'g': 'kiennhan', 'src': 'mix'}), ('ANH-TV-008', {'g': 'kiennhan', 'hint': 'Bắt đầu bằng chữ “s”, 1 từ'}), ('ANH-TV-009', {'g': 'kiennhan', 'hint': 'Bắt đầu bằng chữ “f”, 2 từ'}), ('ANH-TV-010', {'g': 'kiennhan', 'hint': 'Bắt đầu bằng chữ “b”, 1 từ'}), ('ANH-TV-011', {'g': 'kiennhan', 'hint': 'Bắt đầu bằng chữ “o”, 1 từ'}), ('ANH-TV-012', {'g': 'kiennhan', 'hint': 'Bắt đầu bằng chữ “i”, 3 từ'}), ('ANH-TV-013', {'g': 'kiennhan', 'hint': 'Bắt đầu bằng chữ “t”, 3 từ'}), ('ANH-TV-014', {'g': 'kiennhan', 'hint': 'Bắt đầu bằng chữ “t”, 3 từ'}),]),
 ]),
 ({'id': 'v3', 'name': 'Phòng 3 — Ngữ pháp và đề Day 22', 'short': 'Phòng 3', 'date': 'Vá lỗi · 45 phút làm, 15 phút chữa', 'color': '#3fa7f5', 'icon': 'compass', 'blurb': 'Các câu ngữ pháp, đọc hiểu và viết đoạn còn sai.'}, [
   ('Ngữ pháp', [('ANH-KH-001', {'g': 'canthan', 'hint': 'Chia động từ / điền từ vào ____'}), ('ANH-KH-002', {'g': 'canthan', 'hint': 'Chia động từ / điền từ vào ____'}), ('ANH-KH-003', {'g': 'tinhtao'}), ('ANH-KH-004', {'g': 'tinhtao'}),]),
   ('Đề Day 22', [('ANH-KH-005', {'g': 'tinhtao'}), ('ANH-GV-001', {'g': 'tinhtao'}), ('ANH-KH-006', {'g': 'tinhtao'}), ('ANH-KH-007', {'g': 'canthan', 'hint': 'Điền vào ____'}), ('ANH-KH-008', {'g': 'canthan', 'hint': 'Điền vào ____'}), ('ANH-KH-009', {'g': 'benchi', 'src': 'ai'}), ('ANH-KH-010', {'g': 'benchi', 'src': 'ai'}),]),
   ('Viết câu, viết đoạn', [('ANH-VL-007', {'g': 'canthan', 'hint': 'Viết lại câu: chỉ gõ phần còn thiếu ở chỗ ____'}), ('ANH-BD-018', {'g': 'canthan', 'hint': 'Viết lại câu: chỉ gõ phần còn thiếu ở chỗ ____'}), ('ANH-VL-008', {'g': 'canthan', 'hint': 'Viết lại câu: chỉ gõ phần còn thiếu ở chỗ ____'}),]),
 ]),
]
def cau(code, style):
    w = K[code]; it = dict(k="mc" if w["k"] == "mc" else "fill", max=1, q=w["q"], why=w["why"], ref=w["ref"], ma=code, **style)
    for k in ("o", "c", "accept"):
        if k in w: it[k] = w[k]
    return it
CHANGS = [dict(meta, parts=[dict(name=n, items=[cau(c, s) for c, s in l]) for n, l in parts]) for meta, parts in PHONG]
ids = set()
js = "// Sinh bởi gen.py, đừng sửa tay.\nconst GEMS=" + json.dumps(GEMS, ensure_ascii=False) + ";\nconst CHANGS=" + json.dumps(CHANGS, ensure_ascii=False) + ";\n"
js += "CHANGS.forEach(ch=>{ch.items=[];ch.sections=[];ch.parts.forEach(p=>{const a=ch.items.length;p.items.forEach(it=>ch.items.push(it));ch.sections.push([p.name,a,ch.items.length]);});ch.items.forEach((it,i)=>{it.n=i+1;it.id=ch.id+'-'+(i+1);});});\n"
(here / "data-va.js").write_text(js, encoding="utf-8")
print([sum(len(p["items"]) for p in c["parts"]) for c in CHANGS])
