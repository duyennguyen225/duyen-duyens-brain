# Sinh 2 trang lịch dán tường (tuần 16-22/11 v2 và tuần 23-29/11) từ 1 khung chung.
# Chạy: python -I production/bit-lich-tuan-tools/build-wall.py   (ghi production/bit-lich-tuan-2026-11-16-v2.html và ...-11-23.html)
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.dirname(HERE)

CSS = r"""
:root{
  --bg:#dce4f1; --paper:#f5f7fc; --cell:#fdfdff; --ink:#262b42; --muted:#5b627e; --line:#bfcae0;
  --h-time:#3d5a9b; --h-mon:#a3623f; --h-tue:#3f7a58; --h-wed:#a5473a; --h-thu:#3d5a9b; --h-fri:#a3623f; --h-sat:#3f7a58; --h-sun:#a5473a;
  --c-speak:#e6c9f5; --c-cam:#bcd5ff; --c-class:#fff09a; --c-sport:#bfe8a6; --c-hw:#f8d4c8; --c-review:#bdeee4;
  --c-game:#ffd3e8; --c-event:#ffcf94; --c-rest:#e9edf4; --c-school:#d5dbe8;
  --today:#e0502d;
  --f-hand:'Patrick Hand','Comic Sans MS','Segoe Print',cursive; --f-type:'Special Elite','Courier New',monospace;
}
@media (prefers-color-scheme: dark){ :root:not([data-theme="light"]){
  --bg:#171c2b; --paper:#1f2638; --cell:#262e45; --ink:#e9edf8; --muted:#a2abc6; --line:#3a4565;
  --h-time:#4c6cb5; --h-mon:#b8734f; --h-tue:#4f9068; --h-wed:#bb5a4b; --h-thu:#4c6cb5; --h-fri:#b8734f; --h-sat:#4f9068; --h-sun:#bb5a4b;
  --c-speak:#5b3a73; --c-cam:#2c4a82; --c-class:#6b5f12; --c-sport:#2f5f25; --c-hw:#74392b; --c-review:#1f5f57;
  --c-game:#7a2f55; --c-event:#7d4a1c; --c-rest:#2f3852; --c-school:#38425e; --today:#ff7a55; color-scheme:dark } }
:root[data-theme="dark"]{
  --bg:#171c2b; --paper:#1f2638; --cell:#262e45; --ink:#e9edf8; --muted:#a2abc6; --line:#3a4565;
  --h-time:#4c6cb5; --h-mon:#b8734f; --h-tue:#4f9068; --h-wed:#bb5a4b; --h-thu:#4c6cb5; --h-fri:#b8734f; --h-sat:#4f9068; --h-sun:#bb5a4b;
  --c-speak:#5b3a73; --c-cam:#2c4a82; --c-class:#6b5f12; --c-sport:#2f5f25; --c-hw:#74392b; --c-review:#1f5f57;
  --c-game:#7a2f55; --c-event:#7d4a1c; --c-rest:#2f3852; --c-school:#38425e; --today:#ff7a55; color-scheme:dark }
*{box-sizing:border-box}
body{background:var(--bg);color:var(--ink);font-family:var(--f-hand);font-size:15px;line-height:1.25;
  padding-block:20px 40px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}
.wrap{max-width:1240px;margin:0 auto;display:flex;flex-direction:column;gap:16px}
.title{background:var(--paper);border-radius:12px;padding:12px 18px;display:flex;flex-wrap:wrap;align-items:baseline;gap:6px 18px}
.title h1{font-family:var(--f-type);font-weight:400;font-size:30px;margin:0;text-wrap:balance}
.title .range{font-family:var(--f-type);font-size:20px;color:var(--muted)}
.title .deadlines{margin-left:auto;display:flex;flex-wrap:wrap;gap:6px 14px;font-size:16px}
.title .deadlines b{font-family:var(--f-type);font-weight:400}
.legend{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.legend span.l{color:var(--muted);margin-right:4px}
.legend button{font:inherit;color:var(--ink);border:2px solid transparent;border-radius:999px;padding:2px 12px;cursor:pointer}
.legend button[aria-pressed="true"]{border-color:var(--ink)}
.scroller{overflow-x:auto;border-radius:12px;background:var(--paper);padding:10px}
.grid{display:grid;grid-template-columns:86px repeat(7,minmax(150px,1fr));gap:6px;min-width:1190px}
.hd{border-radius:8px;color:#fff;text-align:center;padding:6px 4px;font-family:var(--f-type);font-size:15px;position:relative}
.hd small{display:block;font-family:var(--f-hand);font-size:14px;opacity:.95}
.hd.today::after{content:"hôm nay";position:absolute;top:-9px;right:6px;background:var(--today);color:#fff;font-family:var(--f-hand);font-size:13px;padding:0 8px;border-radius:999px}
.hd .bd{display:block;margin-top:2px;background:rgba(255,255,255,.88);color:#222;border-radius:999px;font-family:var(--f-hand);font-size:13px;padding:0 6px}
.hd.past{opacity:.6}
.rl{background:var(--cell);border:1px solid var(--line);border-radius:8px;display:flex;align-items:center;justify-content:center;text-align:center;padding:4px;font-size:16px;color:var(--muted)}
.cell{background:var(--cell);border:1px solid var(--line);border-radius:8px;padding:4px;display:flex;flex-direction:column;gap:4px;min-width:0}
.cell.empty{background:transparent;border-style:dashed;opacity:.55}
.cell.past{opacity:.6}
.col-today{outline:2px solid var(--today);outline-offset:-2px}
.it{border-radius:6px;padding:3px 7px 4px;overflow-wrap:anywhere}
.it .t{display:block;font-family:var(--f-type);font-size:12px;color:var(--muted);letter-spacing:.02em}
.it .x{font-size:15px;font-weight:400}
.it.strike .x{text-decoration:line-through}
.dim{opacity:.22}
.speak{background:var(--c-speak)} .cam{background:var(--c-cam)} .class{background:var(--c-class)} .sport{background:var(--c-sport)}
.hw{background:var(--c-hw)} .review{background:var(--c-review)} .game{background:var(--c-game)} .event{background:var(--c-event)}
.rest{background:var(--c-rest)} .school{background:var(--c-school)}
.notes{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px}
.card{background:var(--paper);border-radius:12px;padding:12px 16px}
.card h2{font-family:var(--f-type);font-weight:400;font-size:19px;margin:0 0 6px}
.card ul,.card ol{margin:0;padding-left:20px;display:flex;flex-direction:column;gap:3px}
.card p{margin:0 0 6px}
@media (prefers-reduced-motion:no-preference){.legend button{transition:border-color .15s}}
"""

JS = r"""
var TYPES=[["speak","Speaking"],["cam","Cam: Sci/Math/Eng"],["class","Lớp / Present"],["sport","Karate"],["hw","BTVN"],["review","A: xem lại"],["game","Game / hoạt hình"],["event","Sự kiện"],["rest","Nghỉ / ăn"]];
var ROWS=[["luyen",2,"6h–7h"],["sang",3,"Sáng 7h–12h"],["trua",4,"Trưa 12h–16h"],["h16",5,"16h–17h"],["h17",6,"17h–18h"],["h18",7,"18h–19h"],["h19",8,"19h–20h"],["h20",9,"20h–21h"],["h21",10,"21h–22h"]];
var RI={};ROWS.forEach(function(r){RI[r[0]]=r[1]});
function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}
var grid=document.getElementById("grid");
var now=new Date();now.setHours(0,0,0,0);var todayIdx=-1;
DAYS.forEach(function(d,i){var t=new Date(d.date[0],d.date[1]-1,d.date[2]);d.past=t.getTime()<now.getTime();if(t.getTime()===now.getTime())todayIdx=i});
var th=el("div","hd","Time");th.style.background="var(--h-time)";th.style.gridColumn=1;th.style.gridRow=1;grid.appendChild(th);
DAYS.forEach(function(d,i){
  var h=el("div","hd"+(i===todayIdx?" today":"")+(d.past?" past":""),d.n);h.style.background="var(--h-"+d.k+")";h.style.gridColumn=i+2;h.style.gridRow=1;
  h.appendChild(el("small",null,d.d));if(d.badge)h.appendChild(el("span","bd",d.badge));grid.appendChild(h);
});
ROWS.forEach(function(r){var l=el("div","rl",r[2]);l.style.gridColumn=1;l.style.gridRow=r[1];grid.appendChild(l)});
DAYS.forEach(function(d,ci){
  var covered={},pc=d.past?" past":"";
  DATA[d.k].forEach(function(c){
    var row=RI[c.r],span=c.span||1;
    for(var s=0;s<span;s++)covered[row+s]=1;
    var cell=el("div","cell"+(ci===todayIdx?" col-today":"")+pc);cell.style.gridColumn=ci+2;cell.style.gridRow=row+" / span "+span;
    c.i.forEach(function(it){
      var cls=it[2].split(" ");var n=el("div","it "+it[2]);n.setAttribute("data-type",cls[0]);
      n.appendChild(el("span","t",it[0]));n.appendChild(el("span","x",it[1]));cell.appendChild(n);
    });
    grid.appendChild(cell);
  });
  ROWS.forEach(function(r){if(!covered[r[1]]){var e=el("div","cell empty"+(ci===todayIdx?" col-today":"")+pc);e.style.gridColumn=ci+2;e.style.gridRow=r[1];grid.appendChild(e)}});
});
var legend=document.getElementById("legend"),active=null;
TYPES.forEach(function(t){
  var b=el("button",t[0],t[1]);b.type="button";b.setAttribute("aria-pressed","false");
  b.addEventListener("click",function(){
    active=(active===t[0])?null:t[0];
    legend.querySelectorAll("button").forEach(function(x){x.setAttribute("aria-pressed",String(x===b&&active!==null))});
    grid.querySelectorAll(".it").forEach(function(n){n.classList.toggle("dim",active!==null&&n.getAttribute("data-type")!==active)});
  });
  legend.appendChild(b);
});
"""

SCH = ["7:30–16:00", "Trường", "school"]
LUYEN = ["6:00–7:00", "Tắm nắng + luyện não", "rest"]
CLOSE = ["21:00–22:00", "Game/hoạt hình cùng bố mẹ 30' → Memohack 15' → nến → 22:00 giường", "game"]


def day(k, n, d, date, badge=None):
    o = {"k": k, "n": n, "d": d, "date": date}
    if badge:
        o["badge"] = badge
    return o


# ---------------- TUẦN 16-22/11 (v2) ----------------
DAYS_A = [
    day("mon", "Monday", "T2 · 16/11", [2026, 11, 16]),
    day("tue", "Tuesday", "T3 · 17/11", [2026, 11, 17]),
    day("wed", "Wednesday", "T4 · 18/11", [2026, 11, 18]),
    day("thu", "Thursday", "T5 · 19/11", [2026, 11, 19]),
    day("fri", "Friday", "T6 · 20/11", [2026, 11, 20], "mock Speaking Cam"),
    day("sat", "Saturday", "T7 · 21/11", [2026, 11, 21], "ông bà nội"),
    day("sun", "Sunday", "CN · 22/11", [2026, 11, 22]),
]
DATA_A = {
    "mon": [{"r": "luyen", "i": [LUYEN]}, {"r": "sang", "span": 2, "i": [SCH]},
            {"r": "h18", "i": [["18:00–18:45", "Present (cô Cathy). Chưa có báo thực tế", "class"]]},
            {"r": "h21", "i": [CLOSE]}],
    "tue": [{"r": "luyen", "i": [LUYEN]}, {"r": "sang", "span": 2, "i": [SCH]},
            {"r": "h16", "i": [["16:15–17:15", "BTVN + A (xem lại 15')", "hw"]]},
            {"r": "h17", "i": [["17:15–17:45", "Nghỉ, ăn nhẹ", "rest"], ["17:45–18:30", "Science: Quark Chế độ Thi chặng Unit 1 (15') + xem lỗi (15') + đọc 10 từ vựng đề", "cam"]]},
            {"r": "h18", "i": [["18:30–19:30", "Ăn tối, nghỉ", "rest"]]},
            {"r": "h19", "i": [["19:30–19:50", "Speaking #1: hỏi đáp có cấu trúc, ghi âm", "speak"]]},
            {"r": "h20", "i": [["20:00–21:00", "Toán Bà 1", "class"]]},
            {"r": "h21", "i": [CLOSE]}],
    "wed": [{"r": "luyen", "i": [LUYEN]}, {"r": "sang", "span": 2, "i": [SCH]},
            {"r": "h16", "i": [["16:00–17:00", "BTVN + A (15')", "hw"]]},
            {"r": "h17", "span": 2, "i": [["17:15–19:15", "Karate", "sport"]]},
            {"r": "h19", "i": [["19:15–19:45", "Ăn", "rest"], ["19:45–20:10", "English: từ vựng Unit 4–5 + 3 cụm nêu ý kiến", "cam"]]},
            {"r": "h20", "i": [["20:10–20:30", "Speaking #2: nêu ý kiến + lý do", "speak"]]},
            {"r": "h21", "i": [CLOSE]}],
    "thu": [{"r": "luyen", "i": [LUYEN]}, {"r": "sang", "span": 2, "i": [SCH]},
            {"r": "h16", "i": [["16:15–16:45", "BTVN + A (15')", "hw"], ["16:45–17:30", "Math: Tinh Vân Tam Giác, Hình thang đề cũ (chặng 3–4 tăng cường). Lỗi lặp ghi sổ", "cam"]]},
            {"r": "h17", "span": 4, "i": [["17:30–20:45", "MathSpace trên lớp (nghỉ 15' giữa)", "class"], ["20:45–21:00", "Ăn nhẹ, không thêm bài", "rest"]]},
            {"r": "h21", "i": [CLOSE]}],
    "fri": [{"r": "luyen", "i": [LUYEN]}, {"r": "sang", "span": 2, "i": [SCH]},
            {"r": "h16", "i": [["16:00–17:00", "BTVN + A (15')", "hw"]]},
            {"r": "h17", "i": [["17:15–17:50", "UP-ENG: Đạo Tràng Ninja chặng Lý thuyết Day 16", "cam"], ["17:50–18:20", "Game/hoạt hình cùng bố mẹ (dời lên chiều)", "game"]]},
            {"r": "h18", "i": [["18:20–19:00", "Ăn", "rest"]]},
            {"r": "h19", "i": [["19:00–19:45", "Present = Speaking Cam mock với cô Cathy, ghi âm; nghe lại 1 điều tốt + 1 điều đổi", "speak"]]},
            {"r": "h20", "span": 2, "i": [["20:00–21:30", "Toán Bà 2", "class"], ["21:30–22:00", "Memohack 15' → nến → 22:00 giường", "game"]]}],
    "sat": [{"r": "luyen", "i": [LUYEN]},
            {"r": "sang", "i": [["7:45–9:45", "UP-ENG trên lớp (giả định vẫn đi, chờ Duyên xác nhận)", "class"]]},
            {"r": "trua", "span": 4, "i": [["sau lớp", "Qua ông bà nội cùng Bool, nghỉ thật. Không khối Cam. Giờ về chờ Duyên", "event"], ["17:00–18:30", "Karate chiều: NGHỈ", "sport strike"]]},
            {"r": "h20", "i": [["tối, nếu còn sức", "Speaking #4 20': thảo luận cặp (Phòng Nói, ba mẹ làm bạn), ghi âm. Bỏ được", "speak"]]},
            {"r": "h21", "i": [CLOSE]}],
    "sun": [{"r": "luyen", "i": [LUYEN]},
            {"r": "sang", "i": [["10:00–11:30", "GMA / luyện não", "class"]]},
            {"r": "trua", "i": [["13:00–14:30", "Nghỉ thật", "rest"], ["14:30–15:00", "BTVN UP-ENG Day mới (dời từ T7)", "hw"], ["15:00–15:30", "A: rà sổ lỗi cả tuần", "review"], ["15:30–16:00", "Math: Tinh Vân chặng đề mới (hình thang)", "cam"]]},
            {"r": "h16", "span": 3, "i": [["16:45–19:15", "Văn (Next Nobel)", "class"]]},
            {"r": "h19", "i": [["19:15–19:30", "Nghỉ", "rest"], ["19:30–20:00", "Speaking mock trọn: Mock 1 trong Phòng Nói, giờ chuẩn, ghi âm", "speak"]]},
            {"r": "h20", "i": [["20:00–20:15", "Chuẩn bị tuần 23/11, chốt ngày thi Nói", "event"]]},
            {"r": "h21", "i": [CLOSE]}],
}
NOTES_A = """
<section class="card"><h2>Tuần này: 3 khối chạy xuyên tuần</h2><ul>
<li><b>Speaking Cam (ưu tiên số 1)</b>: thi Nói trải cả tuần từ T4 25/11, thứ tự cô gọi chưa biết, nên phải xong trong tuần này. T3 #1 · T4 #2 · T6 mock Present · T7 #4 (mềm) · CN mock trọn. Dùng game Phòng Nói Cambridge</li>
<li><b>MathSpace</b>: Tinh Vân Tam Giác, hình thang đề cũ rồi đề mới. Hay sai: đơn vị, quên chia 2, dấu phẩy</li>
<li><b>UP-ENG</b>: Đạo Tràng Ninja chặng Lý thuyết/Notes + phiếu BTVN Day 16</li>
<li>Cam nền chỉ đo: Quark Chế độ Thi T3, từ vựng Unit 4–5 T4</li></ul></section>
<section class="card"><h2>Thay đổi 19/11 (lịch v2)</h2><ul>
<li>T7 21/11 Bit + Bool qua ông bà nội, nghỉ Karate chiều</li>
<li>Khối Cam ôn tuần T7 dời sang T2 23/11; BTVN UP-ENG dời sang trưa CN</li>
<li>T2–T4 là kế hoạch gốc, chưa ghi "thực tế"</li></ul></section>
<section class="card"><h2>Chờ Duyên</h2><ul>
<li>UP-ENG sáng T7 còn đi không?</li>
<li>Giờ về từ ông bà T7 (để quyết định Speaking #4)</li>
<li>Cô Cathy đồng ý làm giám khảo mock T6 không (không thì ba mẹ đóng)</li>
<li>Up Math 5CI8, English tuần 8–12, Science Week 11 + Enquery</li>
<li>Ngày thi Nói của Bit khi cô gọi tên</li></ul></section>
"""
DEADLINES_A = '<span>Nói Cambridge từ <b>T4 25/11</b></span><span>TIMO <b>CN 6/12</b></span><span>Toán <b>7/12</b></span><span>Science <b>8/12</b></span><span>Anh <b>9/12</b></span>'

# ---------------- TUẦN 23-29/11 ----------------
DAYS_B = [
    day("mon", "Monday", "T2 · 23/11", [2026, 11, 23], "trường nghỉ"),
    day("tue", "Tuesday", "T3 · 24/11", [2026, 11, 24], "trường nghỉ"),
    day("wed", "Wednesday", "T4 · 25/11", [2026, 11, 25], "có thể thi Nói"),
    day("thu", "Thursday", "T5 · 26/11", [2026, 11, 26]),
    day("fri", "Friday", "T6 · 27/11", [2026, 11, 27]),
    day("sat", "Saturday", "T7 · 28/11", [2026, 11, 28]),
    day("sun", "Sunday", "CN · 29/11", [2026, 11, 29]),
]
DATA_B = {
    "mon": [{"r": "luyen", "i": [LUYEN]},
            {"r": "sang", "i": [["9:00–9:40", "Science mảng 3: đá, đất (đọc SGK LB6)", "cam"], ["9:45–10:25", "Math Cam: đo mảng hụt (game thuật ngữ nếu chưa có phiếu)", "cam"], ["10:30–11:00", "Speaking #5: 1 phòng cấu trúc + 1 phòng Unit (Phòng Nói), ghi âm", "speak"]]},
            {"r": "trua", "i": [["12:00–14:30", "Ăn trưa + nghỉ thật / ra ngoài", "rest"], ["15:00–15:40", "English: từ vựng Unit 4–5 + 3 cụm nêu ý kiến", "cam"], ["15:40–16:00", "A: rà sổ lỗi", "review"]]},
            {"r": "h18", "i": [["18:00–18:45", "Present (cô Cathy): Speaking Cam đúng thể thức + 1 cảnh chuyện thật cho DGS, Bit kể bằng lời mình", "speak"], ["18:45–19:30", "Ăn", "rest"]]},
            {"r": "h19", "i": [["19:30–19:50", "Nhẹ: nghe lại bản ghi Present, chọn 1 điều đổi", "speak"]]},
            {"r": "h20", "i": [["20:00", "Đóng học", "rest"]]},
            {"r": "h21", "i": [CLOSE]}],
    "tue": [{"r": "luyen", "i": [LUYEN]},
            {"r": "sang", "i": [["9:00–9:40", "Science mảng 4: chuỗi thức ăn + Quark chặng liên quan", "cam"], ["9:45–10:15", "Speaking mock cuối: Mock 2 trong Phòng Nói, giờ chuẩn, ghi âm", "speak"]]},
            {"r": "trua", "i": [["11:00–15:00", "Nghỉ thật / vui", "rest"], ["15:00–15:30", "English: viết 1 đoạn Celebration (20') + A", "cam"]]},
            {"r": "h20", "i": [["20:00–21:00", "Toán Bà 1", "class"]]},
            {"r": "h21", "i": [["21:00–22:00", "Game/hoạt hình → Memohack → nến → NGỦ ĐÚNG 22:00. Tối trước ngày có thể thi Nói: không ôn thêm", "game"]]}],
    "wed": [{"r": "luyen", "i": [LUYEN]}, {"r": "sang", "span": 2, "i": [["7:30–16:00", "Trường. Có thể thi Nói (chờ cô gọi tên)", "school"]]},
            {"r": "h16", "i": [["16:00–16:45", "BTVN + A; Speaking giữ nhẹ 5'", "hw"]]},
            {"r": "h17", "span": 2, "i": [["17:15–19:15", "Karate", "sport"]]},
            {"r": "h19", "i": [["19:15–19:45", "Ăn", "rest"], ["19:45–20:15", "English: từ vựng Unit 6 (Great stories)", "cam"]]},
            {"r": "h21", "i": [CLOSE]}],
    "thu": [{"r": "luyen", "i": [LUYEN]}, {"r": "sang", "span": 2, "i": [SCH]},
            {"r": "h16", "i": [["16:15–16:45", "BTVN + A", "hw"], ["16:45–17:15", "Math Cam ngắn trước MathSpace (phần trăm, diện tích, tứ giác giao với CLC)", "cam"]]},
            {"r": "h17", "span": 4, "i": [["17:30–20:45", "MathSpace trên lớp", "class"], ["20:45–21:00", "Ăn nhẹ, không thêm bài", "rest"]]},
            {"r": "h21", "i": [CLOSE]}],
    "fri": [{"r": "luyen", "i": [LUYEN]}, {"r": "sang", "span": 2, "i": [SCH]},
            {"r": "h16", "i": [["16:00–17:00", "BTVN + A", "hw"]]},
            {"r": "h17", "i": [["17:15–17:55", "Science mảng 3–4: game ôn (Quark)", "cam"], ["17:55–18:25", "Game/hoạt hình cùng bố mẹ (dời lên chiều)", "game"]]},
            {"r": "h18", "i": [["18:25–19:00", "Ăn", "rest"]]},
            {"r": "h19", "i": [["19:00–19:45", "Present: Speaking nhẹ nếu Nói chưa xong; nếu đã xong, 1 cảnh chuyện thật DGS", "speak"]]},
            {"r": "h20", "span": 2, "i": [["20:00–21:30", "Toán Bà 2", "class"], ["21:30–22:00", "Memohack 15' → nến → 22:00 giường", "game"]]}],
    "sat": [{"r": "luyen", "i": [LUYEN]},
            {"r": "sang", "i": [["7:45–9:45", "UP-ENG trên lớp", "class"]]},
            {"r": "trua", "i": [["14:00–15:30", "Cam ôn tuần: Math Cam vá mảng hụt + Science", "cam"]]},
            {"r": "h17", "span": 2, "i": [["17:00–18:30", "Karate", "sport"]]},
            {"r": "h19", "i": [["19:30–20:00", "BTVN UP-ENG ngay hôm nay", "hw"]]},
            {"r": "h21", "i": [CLOSE]}],
    "sun": [{"r": "luyen", "i": [LUYEN]},
            {"r": "sang", "i": [["10:00–11:30", "GMA / luyện não", "class"]]},
            {"r": "trua", "i": [["13:00–15:30", "Nghỉ thật", "rest"], ["15:30–16:00", "A: rà sổ lỗi cả tuần", "review"]]},
            {"r": "h16", "span": 3, "i": [["16:00–16:30", "Khối nhẹ: vá điểm hụt (Math hoặc Science)", "cam"], ["16:45–19:15", "Văn (Next Nobel)", "class"]]},
            {"r": "h19", "i": [["19:30–20:00", "Chuẩn bị tuần 30/11: vòng 3 thi thử đúng giờ", "event"]]},
            {"r": "h21", "i": [CLOSE]}],
}
NOTES_B = """
<section class="card"><h2>Hai ngày nghỉ trường (T2, T3)</h2><ul>
<li>Mỗi ngày tối đa 3 khối Cam × 40' + nghỉ 5', còn lại nghỉ thật, ra ngoài</li>
<li>T2: Science mảng 3 · Math Cam đo · Speaking #5 · từ vựng Unit 4–5 · Present 18:00</li>
<li>T3: Science mảng 4 · Mock Speaking cuối · viết Celebration · Toán Bà 1 · <b>ngủ đúng 22:00</b>, không nội dung mới</li></ul></section>
<section class="card"><h2>Thi Nói từ T4 25/11</h2><ul>
<li>Cô gọi theo danh sách, ngày của Bit chưa biết: từ T4 Speaking chỉ giữ nhẹ (5'/ngày)</li>
<li>Bị gọi sớm → Speaking từ T2 là giữ nhịp; bị gọi cuối tuần → thêm 10' T5/T6</li>
<li>Present = Speaking Cam + 1 cảnh chuyện thật cho DGS (không drill, Bit kể bằng lời mình)</li></ul></section>
<section class="card"><h2>Nháp, chờ Duyên</h2><ul>
<li>Present T2 18:00 có học khi trường nghỉ không?</li>
<li>T2–T3 có đi chơi/về quê không (nếu có, giảm còn 2 khối Cam/ngày)</li>
<li>Ngày thi Nói của Bit</li>
<li>Math 5CI8, English tuần 8–12, Science Week 11/Enquery đã up chưa (để Math Cam đo có dữ liệu)</li>
<li>T4–CN là khung theo lớp cố định, chỉnh sau khi biết ngày thi Nói</li></ul></section>
"""
DEADLINES_B = '<span>Nói Cambridge từ <b>T4 25/11</b></span><span>Toán <b>7/12</b></span><span>Science <b>8/12</b></span><span>Anh <b>9/12</b></span>'

PAGE = """<title>__TITLE__</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Patrick+Hand&family=Special+Elite&display=swap">
<style>
/* Layout: bảng lịch dán tường (cột Time + 7 ngày, mỗi khối 1 giờ), cùng kiểu bản 9/11; 9 loại màu theo việc, bấm chú giải để làm nổi. */
__CSS__</style>

<div class="wrap">
  <header class="title">
    <h1>Weekly Calendar</h1>
    <span class="range">__RANGE__</span>
    <div class="deadlines">__DEAD__</div>
  </header>
  <div class="legend" id="legend"><span class="l">Bấm để làm nổi:</span></div>
  <div class="scroller"><div class="grid" id="grid"></div></div>
  <div class="notes">__NOTES__</div>
</div>

<script>
var DAYS=__DAYS__;
var DATA=__DATA__;
__JS__
</script>
"""


def build(fn, title, rng, dead, days, data, notes):
    s = (PAGE.replace("__TITLE__", title).replace("__CSS__", CSS).replace("__RANGE__", rng)
         .replace("__DEAD__", dead).replace("__NOTES__", notes)
         .replace("__DAYS__", json.dumps(days, ensure_ascii=False)).replace("__DATA__", json.dumps(data, ensure_ascii=False))
         .replace("__JS__", JS))
    with open(os.path.join(OUT, fn), "w", encoding="utf-8", newline="\n") as f:
        f.write(s)
    print(fn, len(s))


build("bit-lich-tuan-2026-11-16-v2.html", "Lịch Tuần Bit 16/11 v2", "16/11 ~ 22/11 (bản 2, từ 19/11)", DEADLINES_A, DAYS_A, DATA_A, NOTES_A)
build("bit-lich-tuan-2026-11-23.html", "Lịch Tuần Bit 23/11", "23/11 ~ 29/11 (nháp)", DEADLINES_B, DAYS_B, DATA_B, NOTES_B)
