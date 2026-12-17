// Đếm hình BẰNG MÁY từ toạ độ. F = { P:{tên:[x,y]}, L:[[các điểm trên một đường thẳng theo thứ tự]...] }
const cross = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
const col = (P, a, b, c) => Math.abs(cross(P[a], P[b], P[c])) < 1e-6;
const key = (a, b) => [a, b].sort().join('');
function edges(F) { const E = new Set(); F.L.forEach(ch => { for (let i = 0; i < ch.length; i++) for (let j = i + 1; j < ch.length; j++) E.add(key(ch[i], ch[j])); }); return E; }
function segOnLine(F) { return edges(F).size; }
function triCount(F) {
  const P = F.P, ks = Object.keys(P), E = edges(F); let c = 0;
  for (let a = 0; a < ks.length; a++) for (let b = a + 1; b < ks.length; b++) for (let d = b + 1; d < ks.length; d++) {
    const [x, y, z] = [ks[a], ks[b], ks[d]];
    if (E.has(key(x, y)) && E.has(key(y, z)) && E.has(key(x, z)) && !col(P, x, y, z)) c++;
  }
  return c;
}
// hai đoạn [p1,p2] và [p3,p4] cắt nhau thật sự (không tính chung đầu mút)
function crosses(P, p1, p2, p3, p4) {
  if ([p1, p2].some(x => x === p3 || x === p4)) return false;
  const d1 = cross(P[p3], P[p4], P[p1]), d2 = cross(P[p3], P[p4], P[p2]), d3 = cross(P[p1], P[p2], P[p3]), d4 = cross(P[p1], P[p2], P[p4]);
  return d1 * d2 < 0 && d3 * d4 < 0;
}
function quadCount(F) {
  const P = F.P, ks = Object.keys(P), E = edges(F); let c = 0;
  for (let a = 0; a < ks.length; a++) for (let b = a + 1; b < ks.length; b++) for (let d = b + 1; d < ks.length; d++) for (let e = d + 1; e < ks.length; e++) {
    const q = [ks[a], ks[b], ks[d], ks[e]];
    if (q.some((_, i) => col(P, q[i], q[(i + 1) % 4], q[(i + 2) % 4]) || col(P, q[i], q[(i + 1) % 4], q[(i + 3) % 4]) || col(P, q[i], q[(i + 2) % 4], q[(i + 3) % 4]))) continue;   // không có 3 điểm thẳng hàng
    let found = 0;
    [[0, 1, 2, 3], [0, 1, 3, 2], [0, 2, 1, 3]].forEach(o => {
      const v = o.map(i => q[i]);
      if (E.has(key(v[0], v[1])) && E.has(key(v[1], v[2])) && E.has(key(v[2], v[3])) && E.has(key(v[3], v[0])) && !crosses(P, v[0], v[1], v[2], v[3]) && !crosses(P, v[1], v[2], v[3], v[0])) found++;
    });
    if (found) c++;
  }
  return c;
}
const colTriples = F => { const ks = Object.keys(F.P), r = []; for (let a = 0; a < ks.length; a++) for (let b = a + 1; b < ks.length; b++) for (let c = b + 1; c < ks.length; c++) if (col(F.P, ks[a], ks[b], ks[c])) r.push(ks[a] + ks[b] + ks[c]); return r; };
module.exports = { segOnLine, triCount, quadCount, colTriples, edges };
// danh sách tên (để viết lời giải) — dùng chung cùng điều kiện với triCount/quadCount
function listFig(F, what) {
  const P = F.P, ks = Object.keys(P), E = edges(F), out = [];
  if (what === 'tri') { for (let a = 0; a < ks.length; a++) for (let b = a + 1; b < ks.length; b++) for (let d = b + 1; d < ks.length; d++) { const [x, y, z] = [ks[a], ks[b], ks[d]]; if (E.has(key(x, y)) && E.has(key(y, z)) && E.has(key(x, z)) && !col(P, x, y, z)) out.push(x + y + z); } }
  else { for (let a = 0; a < ks.length; a++) for (let b = a + 1; b < ks.length; b++) for (let d = b + 1; d < ks.length; d++) for (let e = d + 1; e < ks.length; e++) { const q = [ks[a], ks[b], ks[d], ks[e]]; if (q.some((_, i) => col(P, q[i], q[(i + 1) % 4], q[(i + 2) % 4]) || col(P, q[i], q[(i + 1) % 4], q[(i + 3) % 4]) || col(P, q[i], q[(i + 2) % 4], q[(i + 3) % 4]))) continue;
    for (const o of [[0, 1, 2, 3], [0, 1, 3, 2], [0, 2, 1, 3]]) { const v = o.map(i => q[i]); if (E.has(key(v[0], v[1])) && E.has(key(v[1], v[2])) && E.has(key(v[2], v[3])) && E.has(key(v[3], v[0])) && !crosses(P, v[0], v[1], v[2], v[3]) && !crosses(P, v[1], v[2], v[3], v[0])) { out.push(v.join('')); break; } } } }
  return out;
}
module.exports.listFig = listFig;
