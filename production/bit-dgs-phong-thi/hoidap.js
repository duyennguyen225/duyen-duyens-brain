// Khung "Cổng Chinh Phục - Hỏi đáp làm sâu" cho game Phòng Thi DGS (LEVEL 2).
// Module độc lập: tự vẽ vào #hdApp, tự lưu ở localStorage key "dgs-hoidap-v1" (KHÔNG đụng key của game chính).
// index.html chỉ gọi HoiDap.stationHtml() (thẻ trạm ở màn chính) và HoiDap.handle(act, el) (click data-act="hd-*").
(function () {
"use strict";
var K = window.BitKit, P = K && K.PALETTE;
var DATA = (window.DGS_DATA && window.DGS_DATA.hoidap) || { noiVong: [], groups: [], cards: [], moRong: [] };
if (!K || !DATA.cards.length) { window.HoiDap = { stationHtml: function () { return ""; }, handle: function () {} }; return; }
var KEY = "dgs-hoidap-v1";
var AC = P.purple;
var SNAME = { anh: "English", van: "Tiếng Việt" };
var PASS = 0.8;
var LEAD_GROUPS = ["anh-10", "anh-11", "van-9", "van-10"];
var LEVELS = [
  { id: "l1", n: 1, short: "Trước ngày thi", name: "Trước ngày thi", sub: "Các câu ★ (trước 18/10)", color: P.gold },
  { id: "l2", n: 2, short: "Dẫn đầu & We are one", name: "Người dẫn đầu & We are one", sub: "Leadership · We are one · Chim đầu đàn · Chung một giàn (cả câu không ★)", color: P.blue },
  { id: "l3", n: 3, short: "Chặng phỏng vấn", name: "Chặng phỏng vấn", sub: "Chặng sau (T11 → phỏng vấn T12) — tuỳ Bit", color: P.green }
];
var CK = ["Trả lời thẳng câu hỏi", "Có ví dụ thật của con", "Bước ra ngoài vòng của mình (người khác, nơi khác, thời gian khác)"];

// ---------- helpers ----------
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
function pad(n) { return (n < 10 ? "0" : "") + n; }
function fmtDate(ts) { var d = new Date(ts); return pad(d.getDate()) + "/" + pad(d.getMonth() + 1) + " " + pad(d.getHours()) + ":" + pad(d.getMinutes()); }
function $(s) { return document.querySelector(s); }
function snd(n) { try { K.Sound.play(n); } catch (e) {} }
function btnStyle(c) { return ' style="box-shadow:' + K.btnLedge(c) + '"'; }
var burst = null;
function doBurst(x, y, cols, n) { try { if (!burst) burst = K.makeBurst("fx"); burst(x, y, cols, n); } catch (e) {} }
function toast(msg, ms) {
  var box = $("#toast"); if (!box) return;
  var d = document.createElement("div"); d.textContent = msg; box.appendChild(d);
  setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, ms || 2600);
}

// ---------- state ----------
function blank() { return { v: 1, active: false, tab: "qa", mode: "l1", f: { k: "star", v: "" }, cur: "", flip: false, cards: {}, mr: {}, won: {} }; }
function load() {
  try { var r = localStorage.getItem(KEY); if (r) { var o = JSON.parse(r); if (o && typeof o === "object") { var b = Object.assign(blank(), o); b.f = b.f && b.f.k ? b.f : { k: "star", v: "" }; b.cards = b.cards || {}; b.mr = b.mr || {}; b.won = b.won || {}; return b; } } } catch (e) {}
  return blank();
}
var S = load();
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
var flash = null;   // thông báo thăng cấp của lượt hiện tại (không lưu)

// ---------- data ----------
var BYID = {}; DATA.cards.forEach(function (c, i) { c._i = i; BYID[c.id] = c; });
var GBYID = {}; DATA.groups.forEach(function (g) { GBYID[g.id] = g; });
function inLevel(c, lv) {
  if (lv === "l1") return c.star;
  if (lv === "l2") return LEAD_GROUPS.indexOf(c.groupId) >= 0;
  return !c.star && LEAD_GROUPS.indexOf(c.groupId) < 0;
}
function levelCards(lv) { return DATA.cards.filter(function (c) { return inLevel(c, lv); }); }
function cs(id) { return S.cards[id] || null; }
function answered(c) { var s = cs(c.id); return !!(s && s.n > 0); }
function lvStat(lv) {
  var arr = levelCards(lv), done = arr.filter(answered).length, need = Math.ceil(arr.length * PASS);
  return { total: arr.length, done: done, need: need, pct: arr.length ? Math.round(done * 100 / arr.length) : 0, won: !!S.won[lv] };
}
function listFor() {
  if (S.mode === "l1" || S.mode === "l2" || S.mode === "l3") return levelCards(S.mode);
  var f = S.f || {}, all = DATA.cards;
  if (f.k === "star") return all.filter(function (c) { return c.star; });
  if (f.k === "subj") return all.filter(function (c) { return c.subject === f.v; });
  if (f.k === "group") return all.filter(function (c) { return c.groupId === f.v; });
  if (f.k === "later") return all.filter(function (c) { var s = cs(c.id); return s && s.later; });
  return all.slice();
}
function curCard(list) {
  var c = BYID[S.cur];
  if (c && list.indexOf(c) >= 0) return c;
  for (var i = 0; i < list.length; i++) if (!answered(list[i])) return list[i];
  return list[0] || null;
}

// ---------- talk timer (60 giây, không lưu) ----------
var talk = { id: "", left: 0, iv: null };
function stopTalk() { if (talk.iv) { clearInterval(talk.iv); talk.iv = null; } talk.id = ""; talk.left = 0; }
function talkLabel() { return talk.iv ? "Đang nói... còn " + talk.left + " giây (bấm để dừng)" : "Nói 60 giây"; }
function startTalk(id) {
  if (talk.iv) { stopTalk(); render(); return; }
  talk.id = id; talk.left = 60; snd("go");
  talk.iv = setInterval(function () {
    talk.left--;
    var b = $("#hdTalk"); if (b) b.textContent = talkLabel();
    if (talk.left <= 5 && talk.left > 0) snd("tick");
    if (talk.left <= 0) { stopTalk(); snd("done"); toast("Hết 60 giây. Con nói thêm được thì cứ nói tiếp."); render(); }
  }, 1000);
  render();
}

// ---------- styles ----------
var css = [
  ".hd-gate{grid-column:1/-1;border-width:2px;margin-top:26px;position:relative}",
  ".hd-gate .lv{display:inline-block;font-family:var(--disp);font-size:13px;color:#1a1230;background:var(--ac);border-radius:8px;padding:2px 10px;letter-spacing:.5px;margin-bottom:8px}",
  ".hd-segs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}",
  ".hd-seg{background:var(--ground);border:1px solid var(--line);border-radius:12px;padding:8px 10px;font-size:13px;color:var(--muted)}",
  ".hd-seg b{display:block;color:var(--ink);font-size:14px}",
  ".hd-seg.won{border-color:var(--green)}",
  ".hd-badge{display:inline-block;font-size:12px;font-weight:800;border-radius:8px;padding:1px 8px;margin-top:3px}",
  ".hd-badge.won{background:var(--green);color:#082a1c}",
  ".hd-badge.not{border:1px dashed var(--line);color:var(--muted)}",
  ".hd-tiles{display:grid;gap:6px;grid-template-columns:repeat(3,1fr);margin:8px 0}",
  ".hd-tile{text-align:left;background:var(--ground);border:2px solid var(--line);border-radius:14px;padding:8px;display:block;width:100%;color:var(--ink);min-width:0}",
  ".hd-tile.sel{border-color:var(--tc);box-shadow:0 0 18px -4px var(--tc)}",
  ".hd-tile h3{font-size:13px;line-height:1.2;color:var(--tc);margin:2px 0 4px}",
  ".hd-tile small{color:var(--muted);display:block;font-size:12px;line-height:1.3}",
  ".hd-tile .hd-badge{font-size:11px;padding:1px 5px}",
  ".hd-tabs{display:flex;gap:8px;margin:12px 0 4px;flex-wrap:wrap}",
  ".hd-tabs .tog{flex:1 1 140px;min-height:44px;font-weight:700}",
  ".hd-chips{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}",
  ".hd-chips .tog{padding:6px 10px;min-height:36px;font-size:13px}",
  ".hd-sel{background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:10px;padding:6px 8px;min-height:36px;font:inherit;font-size:13px;max-width:100%}",
  ".hd-q{font-size:clamp(22px,6vw,30px);font-weight:700;line-height:1.35;text-align:center;padding:18px 6px;white-space:pre-line}",
  ".hd-face{border:2px solid var(--ac);border-radius:22px;background:linear-gradient(160deg,var(--surface),var(--ground2));padding:16px;margin:12px 0}",
  ".hd-face.back{background:linear-gradient(160deg,color-mix(in srgb,var(--ac) 20%,var(--surface)),var(--ground2))}",
  ".hd-later{background:rgba(255,145,71,.12);border:1px solid var(--orange);color:var(--orange);border-radius:10px;padding:6px 10px;font-size:14px;margin:6px 0}",
  ".hd-nv{background:rgba(255,201,64,.1);border:1px solid rgba(255,201,64,.4);border-radius:12px;padding:8px 12px;margin:10px 0;font-size:15px}",
  ".hd-up{text-align:center;border:2px solid var(--green);background:rgba(65,217,155,.14);border-radius:18px;padding:14px;margin:10px 0;box-shadow:0 0 28px -6px var(--green)}",
  ".hd-up b{font-family:var(--disp);font-size:22px;color:var(--green);display:block}",
  ".hd-mr{background:var(--ground);border:1px solid var(--line);border-radius:14px;padding:12px;margin:10px 0}",
  ".hd-mr.ok{border-color:var(--green)}.hd-mr.no{border-color:var(--red)}.hd-mr.later{border-color:var(--orange)}",
  ".hd-mr .row>.btn{flex:1 1 90px;font-size:14px;padding:8px 10px;min-height:40px}",
  ".hd-mr .btn.on{outline:3px solid #fff}"
].join("\n");
function ensureDom() {
  if (!$("#hdStyle")) { var st = document.createElement("style"); st.id = "hdStyle"; st.textContent = css; document.head.appendChild(st); }
  var app = $("#hdApp");
  if (!app) {
    app = document.createElement("div"); app.id = "hdApp"; app.style.display = "none";
    var main = $("#app"); if (main && main.parentNode) main.parentNode.insertBefore(app, main.nextSibling); else document.body.appendChild(app);
    app.addEventListener("change", function (e) {
      var t = e.target;
      if (t && t.id === "hdGroupSel") { S.mode = "free"; S.f = { k: "group", v: t.value }; S.cur = ""; S.flip = false; stopTalk(); save(); render(true); }
    });
  }
  return app;
}

// ---------- station card (màn chính) ----------
function stationHtml() {
  var h = '<div class="panel station hd-gate" style="--ac:' + AC + ';box-shadow:' + K.glowShadow(AC, .75, 44, -4) + ',inset 0 0 28px -14px ' + AC + '">' +
    '<span class="lv">LEVEL 2 — CỔNG CHINH PHỤC</span>' +
    '<div class="st-head"><div class="st-ic">' + K.icon("galaxy") + '</div><div><div class="st-name">Hỏi đáp làm sâu</div><div class="meta" style="margin:0">Trả lời BẰNG LỜI, không gõ. Chinh phục mỗi cấp khi trả lời được ' + Math.round(PASS * 100) + '% số câu.</div></div></div>' +
    '<div class="hd-segs">';
  LEVELS.forEach(function (lv) {
    var s = lvStat(lv.id);
    h += '<div class="hd-seg' + (s.won ? " won" : "") + '"><b>Cấp ' + lv.n + '</b>' + s.done + '/' + s.total + ' câu<br><span class="hd-badge ' + (s.won ? "won" : "not") + '">' + (s.won ? "Đã chinh phục" : "chưa chinh phục") + '</span>' +
      '<div class="bar" style="margin-top:6px"><i style="width:' + s.pct + '%;background:' + lv.color + '"></i></div></div>';
  });
  return h + '</div><button class="btn big" data-act="hd-open"' + btnStyle(AC) + '>Vào Cổng Chinh Phục</button></div>';
}

// ---------- views ----------
function headerHtml() {
  var S2 = K.Sound;
  return '<div class="top"><div><div class="title">Cổng Chinh Phục</div><div class="sub">LEVEL 2 · Hỏi đáp làm sâu — con trả lời bằng lời</div></div>' +
    '<div class="tools"><button class="tog' + (S2.musicOn ? " on" : "") + '" data-act="hd-music">Nhạc nền: ' + (S2.musicOn ? "Bật" : "Tắt") + '</button>' +
    '<button class="tog' + (S2.sfxOn ? " on" : "") + '" data-act="hd-sfx">Âm thanh: ' + (S2.sfxOn ? "Bật" : "Tắt") + '</button></div></div>';
}
function tilesHtml() {
  var h = '<div class="hd-tiles">', cur = null;
  LEVELS.forEach(function (lv) {
    var s = lvStat(lv.id), sel = S.mode === lv.id; if (sel) cur = { lv: lv, s: s };
    h += '<button class="hd-tile' + (sel ? " sel" : "") + '" style="--tc:' + lv.color + '" data-act="hd-mode" data-m="' + lv.id + '"><small>CẤP ' + lv.n + '</small><h3>' + esc(lv.short) + '</h3>' +
      '<div class="bar"><i style="width:' + s.pct + '%;background:' + lv.color + '"></i></div>' +
      '<small>' + s.done + '/' + s.total + '</small>' +
      '<span class="hd-badge ' + (s.won ? "won" : "not") + '">' + (s.won ? "Đã chinh phục" : "chưa chinh phục") + '</span></button>';
  });
  h += '</div>';
  if (cur) h += '<div class="meta" style="margin:0 0 6px"><b>Cấp ' + cur.lv.n + ' — ' + esc(cur.lv.name) + '</b>: ' + esc(cur.lv.sub) + ' · cần ≥ ' + cur.s.need + '/' + cur.s.total + ' câu (' + Math.round(PASS * 100) + '%) để chinh phục</div>';
  return h;
}
function chip(label, on, act, extra) { return '<button class="tog' + (on ? " on" : "") + '" data-act="' + act + '"' + (extra || "") + '>' + esc(label) + '</button>'; }
function filterHtml() {
  var free = S.mode === "free", f = S.f || {};
  var h = '<div class="hd-chips"><span class="meta" style="margin:0;align-self:center">Tự chọn:</span>' +
    chip("Câu ★ (trước 18/10)", free && f.k === "star", "hd-f", ' data-k="star"') +
    chip("Tất cả", free && f.k === "all", "hd-f", ' data-k="all"') +
    chip("English", free && f.k === "subj" && f.v === "anh", "hd-f", ' data-k="subj" data-v="anh"') +
    chip("Tiếng Việt", free && f.k === "subj" && f.v === "van", "hd-f", ' data-k="subj" data-v="van"') +
    chip("Danh sách để sau", free && f.k === "later", "hd-f", ' data-k="later"') + '</div>' +
    '<div class="hd-chips"><select class="hd-sel" id="hdGroupSel" aria-label="Chọn nhóm"><option value=""' + (free && f.k === "group" ? "" : " selected") + '>Theo nhóm...</option>';
  DATA.groups.forEach(function (g) { h += '<option value="' + esc(g.id) + '"' + (free && f.k === "group" && f.v === g.id ? " selected" : "") + '>' + esc((g.subject === "anh" ? "EN" : "VN") + " " + g.id.split("-")[1] + ". " + g.name) + '</option>'; });
  return h + '</select></div>';
}
function modeLabel() {
  if (S.mode !== "free") { var lv = LEVELS.filter(function (l) { return l.id === S.mode; })[0]; return "Cấp " + lv.n + " — " + lv.name; }
  var f = S.f;
  if (f.k === "star") return "Tự chọn: câu ★";
  if (f.k === "all") return "Tự chọn: tất cả";
  if (f.k === "subj") return "Tự chọn: " + SNAME[f.v];
  if (f.k === "later") return "Tự chọn: danh sách để sau";
  return "Tự chọn: nhóm " + (GBYID[f.v] ? GBYID[f.v].name : "");
}
function viewQA() {
  var list = listFor(), c = curCard(list), h = "";
  var starAll = DATA.cards.filter(function (x) { return x.star; }), starDone = starAll.filter(answered).length;
  h += '<div class="meta">Đã trả lời <b>' + starDone + '/' + starAll.length + '</b> câu ★ · đang xem: ' + esc(modeLabel()) + ' (' + list.length + ' câu)</div>';
  if (!c) { return h + '<div class="panel">' + (S.mode === "free" && S.f.k === "later" ? "Danh sách để sau đang trống." : "Không có câu nào trong bộ lọc này.") + '</div>' + filterHtml(); }
  S.cur = c.id;
  var pos = list.indexOf(c), st = cs(c.id) || {}, g = GBYID[c.groupId] || { name: "", words: "" };
  h += '<div class="hd-face' + (S.flip ? " back" : "") + '" style="box-shadow:' + K.glowShadow(AC, .45) + '">' +
    '<div class="mtag" style="color:var(--ac);font-size:13px;font-weight:700">Câu ' + (pos + 1) + '/' + list.length + ' · ' + esc(SNAME[c.subject]) + ' · ' + esc(g.name) + (c.star ? " · ★" : "") + '</div>';
  if (!c.star) h += '<div class="hd-later">Chặng sau (T11 → phỏng vấn T12) — tuỳ Bit: làm luôn hoặc để sau</div>';
  // Lưu ý của nhóm (vd "cần chuyện THẬT của nhà mình") hiện ngay mặt trước, trước khi Bit trả lời.
  var noteM = /^(LƯU Ý[^.]*?;[^.]*?\.|LƯU Ý[^.]*\.)/.exec(g.words || "");
  if (noteM) h += '<div class="hd-later" style="border-color:' + P.gold + ';color:' + P.gold + '">' + esc(noteM[1]) + '</div>';
  h += '<div class="hd-q">' + esc(c.q) + '</div>';
  if (!S.flip) {
    h += '<div class="row"><button class="btn" id="hdTalk"' + btnStyle(AC) + ' data-act="hd-talk">' + esc(talk.id === c.id ? talkLabel() : "Nói 60 giây") + '</button>' +
      '<button class="btn ghost" data-act="hd-flip">Xem gợi ý</button></div>' +
      '<div class="meta" style="text-align:center;margin-top:10px">Con trả lời bằng lời, ba mẹ nghe. Không cần gõ.</div>';
  } else {
    var nv = DATA.noiVong[c._i % 3] || { vi: "", en: "" };
    h += '<div class="kp"><b>Từ khoá của nhóm</b><div>' + esc(g.words) + '</div></div>' +
      '<div class="hd-nv"><b>Câu nối vòng:</b> ' + esc(nv.vi) + '<br><i>' + esc(nv.en) + '</i></div>' +
      '<div class="meta"><b>Không có đáp án mẫu</b> — con trả lời bằng chuyện và suy nghĩ của chính con.</div>';
    var ck = st.ck || [null, null, null];
    CK.forEach(function (t, i) {
      h += '<div class="ck"><div class="ck-t">' + esc(t) + '</div><div class="yn"><button class="y' + (ck[i] === 1 ? " on" : "") + '" data-act="hd-tick" data-i="' + i + '" data-v="1">Đạt</button><button class="n' + (ck[i] === 0 ? " on" : "") + '" data-act="hd-tick" data-i="' + i + '" data-v="0">Chưa</button></div></div>';
    });
    h += '<div class="row" style="margin-top:12px"><button class="btn" style="background:' + P.green + ';box-shadow:' + K.btnLedge(P.green) + '" data-act="hd-done">Xong câu này</button><button class="btn ghost" data-act="hd-later">Để sau (chặng sau)</button></div>' +
      '<div class="row" style="margin-top:8px"><button class="btn sm ghost" data-act="hd-flip">Lật lại mặt câu hỏi</button></div>';
  }
  h += '<div class="meta" style="margin-top:10px">' + (st.n ? "Đã trả lời " + st.n + " lần · lần cuối " + fmtDate(st.last) : "Chưa trả lời lần nào") + (st.later ? " · đang trong danh sách để sau" : "") + '</div></div>';
  h += '<div class="row"><button class="btn ghost" data-act="hd-prev"' + (pos <= 0 ? " disabled" : "") + '>Câu trước</button><button class="btn ghost" data-act="hd-next"' + (pos >= list.length - 1 ? " disabled" : "") + '>Câu sau</button></div>';
  return h + filterHtml();
}
function viewMR() {
  var h = '<div class="panel" style="margin-top:10px"><div class="st-name" style="font-size:19px">Nhiệm vụ phụ: Mở rộng bài viết (chặng sau)</div>' +
    '<p style="margin:8px 0 0">Sau khi làm đề trong game, con có thể thử thêm 1 bước: viết thêm 1 câu bước ra ngoài vòng của mình — nghĩ tới người ở nơi khác, loài khác hoặc những người sau này, bằng 1 ví dụ cụ thể, không viết khẩu hiệu. Tuỳ con: làm luôn hoặc để sau.</p></div>';
  h += '<div class="hd-nv"><b>Ba câu nối vòng (gợi ý chung)</b>';
  DATA.noiVong.forEach(function (n, i) { h += '<div style="margin-top:6px">' + (i + 1) + '. ' + esc(n.vi) + '<br><i>' + esc(n.en) + '</i></div>'; });
  h += '</div>';
  var ok = 0; DATA.moRong.forEach(function (m) { if (S.mr[m.id] === "ok") ok++; });
  h += '<div class="meta">Đã thêm — Đạt: <b>' + ok + '/' + DATA.moRong.length + '</b> câu</div>';
  DATA.moRong.forEach(function (m, i) {
    var v = S.mr[m.id] || "";
    h += '<div class="hd-mr ' + v + '"><div class="meta" style="margin:0">Câu ' + (i + 1) + ' · ' + esc(SNAME[m.subject]) + ' · ' + esc(m.deName) + '</div><div style="font-weight:600;margin:6px 0 8px;white-space:pre-line">' + esc(m.q) + '</div>' +
      '<div class="row">' +
      '<button class="btn' + (v === "ok" ? " on" : "") + '" style="background:' + P.green + '" data-act="hd-mr" data-id="' + esc(m.id) + '" data-v="ok">Đã thêm — Đạt</button>' +
      '<button class="btn' + (v === "no" ? " on" : "") + '" style="background:' + P.red + ';color:#fff" data-act="hd-mr" data-id="' + esc(m.id) + '" data-v="no">Chưa đạt</button>' +
      '<button class="btn ghost' + (v === "later" ? " on" : "") + '" data-act="hd-mr" data-id="' + esc(m.id) + '" data-v="later">Để sau</button></div></div>';
  });
  return h;
}
function view() {
  var h = '<div class="wrap" style="--ac:' + AC + '">' + headerHtml() +
    '<div class="row" style="margin-bottom:6px"><button class="btn sm ghost" data-act="hd-home">Về màn chính</button><button class="btn sm ghost" data-act="hd-copy">Sao chép kết quả</button></div>';
  if (flash) h += '<div class="hd-up"><b>THĂNG CẤP!</b>Con đã chinh phục Cấp ' + flash.n + ' — ' + esc(flash.name) + '</div>';
  h += tilesHtml();
  h += '<div class="hd-tabs">' + chip("Hỏi đáp", S.tab === "qa", "hd-tab", ' data-t="qa"') + chip("Nhiệm vụ phụ: Mở rộng bài viết", S.tab === "mr", "hd-tab", ' data-t="mr"') + '</div>';
  h += S.tab === "mr" ? viewMR() : viewQA();
  return h + '</div>';
}

// ---------- render ----------
function render(top) {
  var app = ensureDom(), y = window.scrollY;
  if (!S.active) { app.style.display = "none"; return; }
  if (talk.id && (!BYID[S.cur] || talk.id !== S.cur || S.tab !== "qa" || S.flip)) stopTalk();
  var h;
  try { h = view(); } catch (e) { console.error(e); h = '<div class="wrap"><div class="panel">Lỗi hiển thị: ' + esc(e.message) + '</div><button class="btn" data-act="hd-home">Về màn chính</button></div>'; }
  app.innerHTML = h;
  document.documentElement.style.setProperty("--ac", AC);
  document.body.style.background = K.spaceGlowBg([AC, P.gold]);
  document.body.style.backgroundAttachment = "fixed";
  window.scrollTo(0, top ? 0 : y);
}
function show() {
  var app = ensureDom(), main = $("#app");
  if (S.active) { if (main) main.style.display = "none"; app.style.display = "block"; render(); }
  else { app.style.display = "none"; if (main) main.style.display = ""; }
}

// ---------- actions ----------
function stepTo(list, c, dir) {
  var i = list.indexOf(c) + dir; if (i < 0 || i >= list.length) return false;
  S.cur = list[i].id; S.flip = false; stopTalk(); return true;
}
function checkWin() {
  var up = null;
  LEVELS.forEach(function (lv) { var s = lvStat(lv.id); if (!S.won[lv.id] && s.total && s.done >= s.need) { S.won[lv.id] = Date.now(); up = lv; } });
  if (up) {
    flash = up; snd("level"); setTimeout(function () { snd("done"); }, 450);
    doBurst(innerWidth / 2, innerHeight / 3, [up.color, P.gold, "#fff"], 110);
    toast("THĂNG CẤP! Đã chinh phục Cấp " + up.n, 4500);
  }
}
function resultText() {
  var L = ["PHÒNG THI DGS - CỔNG CHINH PHỤC (HỎI ĐÁP LÀM SÂU) (" + fmtDate(Date.now()) + ")"];
  var star = DATA.cards.filter(function (c) { return c.star; });
  L.push("Đã trả lời câu ★: " + star.filter(answered).length + "/" + star.length);
  L.push("Tổng số câu đã trả lời: " + DATA.cards.filter(answered).length + "/" + DATA.cards.length);
  LEVELS.forEach(function (lv) { var s = lvStat(lv.id); L.push("Cấp " + lv.n + " (" + lv.name + "): " + s.done + "/" + s.total + " câu · " + (s.won ? "ĐÃ CHINH PHỤC (" + fmtDate(S.won[lv.id]) + ")" : "chưa chinh phục, cần " + s.need)); });
  var tot = [0, 0, 0], cnt = 0;
  DATA.cards.forEach(function (c) { var s = cs(c.id); if (s && s.n > 0 && s.ck) { cnt++; for (var i = 0; i < 3; i++) if (s.ck[i] === 1) tot[i]++; } });
  L.push(""); L.push("Điểm 3 mục (ba mẹ tick, trên " + cnt + " câu đã trả lời):");
  CK.forEach(function (t, i) { L.push("- " + t + ": " + tot[i] + "/" + cnt); });
  var later = DATA.cards.filter(function (c) { var s = cs(c.id); return s && s.later; });
  L.push(""); L.push("Danh sách để sau (" + later.length + "):");
  later.forEach(function (c) { L.push("- [" + c.id + "] " + c.q); });
  if (!later.length) L.push("- không có");
  L.push(""); L.push("Mở rộng bài viết (nhiệm vụ phụ, chặng sau):");
  var lab = { ok: "Đã thêm - Đạt", no: "Chưa đạt", later: "Để sau" };
  DATA.moRong.forEach(function (m, i) { L.push((i + 1) + ". [" + SNAME[m.subject] + " / " + m.deName + "] " + (lab[S.mr[m.id]] || "chưa làm") + " - " + m.q); });
  return L.join("\n");
}
function fbCopy(t) {
  try { var ta = document.createElement("textarea"); ta.value = t; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;top:0;left:0;opacity:0"; document.body.appendChild(ta); ta.focus(); ta.select(); var ok = document.execCommand("copy"); document.body.removeChild(ta); return !!ok; } catch (e) { return false; }
}
function showSheet(t) {
  var s = $("#sheet"); if (!s) return;
  s.innerHTML = '<p>Không tự sao chép được. Chọn hết văn bản bên dưới rồi sao chép tay.</p><textarea readonly id="sheetTa">' + esc(t) + '</textarea><div style="margin-top:10px"><button class="btn" data-act="hd-sheetclose">Đóng</button></div>';
  s.className = "on"; var ta = $("#sheetTa"); if (ta) { ta.focus(); ta.select(); }
}
function copyText(t) {
  function done(ok) { if (ok) toast("Đã sao chép kết quả"); else showSheet(t); }
  try { if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(t).then(function () { done(true); }, function () { done(fbCopy(t)); }); return; } } catch (e) {}
  done(fbCopy(t));
}

function handle(act, el) {
  var list, c, st;
  switch (act) {
    case "hd-open": S.active = true; flash = null; save(); show(); render(true); window.scrollTo(0, 0); break;
    case "hd-home":
      stopTalk(); flash = null; S.active = false; save(); show();
      try { if (window.DGS && window.DGS.render) window.DGS.render(true); } catch (e) { console.error(e); }
      break;
    case "hd-music": try { K.Sound.toggleMusic(); } catch (e) {} render(); break;
    case "hd-sfx": try { K.Sound.toggleSfx(); } catch (e) {} render(); break;
    case "hd-sheetclose": { var sh = $("#sheet"); if (sh) sh.className = ""; break; }
    case "hd-copy": copyText(resultText()); break;
    case "hd-tab": S.tab = el.dataset.t === "mr" ? "mr" : "qa"; flash = null; stopTalk(); save(); snd("flip"); render(true); break;
    case "hd-mode": S.mode = el.dataset.m; S.cur = ""; S.flip = false; flash = null; stopTalk(); S.tab = "qa"; save(); snd("pick"); render(true); break;
    case "hd-f": S.mode = "free"; S.f = { k: el.dataset.k, v: el.dataset.v || "" }; S.cur = ""; S.flip = false; flash = null; stopTalk(); S.tab = "qa"; save(); snd("pick"); render(true); break;
    case "hd-flip": S.flip = !S.flip; stopTalk(); save(); snd("flip"); render(); break;
    case "hd-talk": c = BYID[S.cur]; if (c) startTalk(c.id); break;
    case "hd-tick":
      c = BYID[S.cur]; if (!c) break;
      st = S.cards[c.id] = S.cards[c.id] || { n: 0, last: 0, later: false, ck: [null, null, null] };
      st.ck = st.ck || [null, null, null]; st.ck[+el.dataset.i] = +el.dataset.v; save(); snd("pick");
      var row = el.closest(".ck"); if (row) row.querySelectorAll("button").forEach(function (b) { b.classList.toggle("on", b.dataset.v === el.dataset.v); });
      break;
    case "hd-done":
    case "hd-later":
      list = listFor(); c = curCard(list); if (!c) break;
      var nextId = null, i0 = list.indexOf(c);
      if (i0 + 1 < list.length) nextId = list[i0 + 1].id;
      else for (var j = 0; j < list.length; j++) if (list[j] !== c && !answered(list[j])) { nextId = list[j].id; break; }
      st = S.cards[c.id] = S.cards[c.id] || { n: 0, last: 0, later: false, ck: [null, null, null] };
      flash = null;
      if (act === "hd-done") { st.n = (st.n || 0) + 1; st.last = Date.now(); st.later = false; snd("right"); }
      else { st.later = true; snd("pick"); toast("Đã cho vào danh sách để sau"); }
      S.cur = nextId || c.id; S.flip = false; stopTalk();
      if (act === "hd-done") checkWin();
      save(); render(true);
      break;
    case "hd-prev":
    case "hd-next":
      list = listFor(); c = curCard(list); if (c && stepTo(list, c, act === "hd-next" ? 1 : -1)) { flash = null; save(); snd("flip"); render(true); }
      break;
    case "hd-mr":
      S.mr[el.dataset.id] = el.dataset.v; save(); snd(el.dataset.v === "ok" ? "right" : "pick"); render(); break;
  }
}

window.HoiDap = { stationHtml: stationHtml, handle: handle, S: function () { return S; }, resultText: resultText, KEY: KEY };

// Khôi phục sau khi script chính của game đã vẽ xong (window load).
function restore() { ensureDom(); if (S.active) show(); }
if (document.readyState === "complete") restore(); else window.addEventListener("load", restore);
})();
