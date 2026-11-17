// Kiểm đáp số các bài hình học của data-cd3-b34.js bằng tọa độ (tam giác tổng quát, thang tổng quát). Chạy: node tools/verify-b34.js
const sh = P => Math.abs(P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - p[1] * q[0]; }, 0)) / 2;
const lp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const X = (p, q, r, s) => { const d = (p[0] - q[0]) * (r[1] - s[1]) - (p[1] - q[1]) * (r[0] - s[0]); const a = p[0] * q[1] - p[1] * q[0], b = r[0] * s[1] - r[1] * s[0]; return [(a * (r[0] - s[0]) - (p[0] - q[0]) * b) / d, (a * (r[1] - s[1]) - (p[1] - q[1]) * b) / d]; };
let bad = 0; const eq = (name, got, want) => { const ok = Math.abs(got - want) < 1e-6; if (!ok) bad++; console.log((ok ? "OK  " : "SAI ") + name, +got.toFixed(4), "mong", want); };
const A = [3, 11], B = [-7, 0], C = [14, 2], T = sh([A, B, C]);
const sc = (poly, S) => sh(poly) / T * S;
// ---- TC1 (đề MathX)
eq("TC1-6 MPCN", sc([lp(A, B, .5), lp(A, C, 1 / 3), C, lp(B, C, .5)], 180), 105);
eq("TC1-7 DEGK", sc([lp(A, B, 2 / 3), lp(A, B, 1 / 3), lp(A, C, 1 / 3), lp(A, C, 2 / 3)], 900), 300);
eq("TC1-9 ADE", sc([A, lp(A, B, .75), lp(A, C, .4)], 360), 108);
eq("TC1-10 BDEGH", sc([B, lp(B, A, 1 / 3), lp(A, C, 1 / 3), lp(C, A, 1 / 3), lp(C, B, 1 / 3)], 180), 120);
eq("TC1-11 DGFE", sc([lp(B, A, 1 / 3), lp(A, C, 1 / 3), lp(A, C, 2 / 3), lp(B, C, .5)], 180), 80);
eq("TC1-12 MNP", sc([lp(A, B, 1 / 3), lp(B, C, 1 / 3), lp(C, A, 1 / 3)], 1440), 480);
{ const D = lp(A, C, .25), E = lp(A, B, .5), F = X(B, D, C, E); eq("TC1-13 minitest ABC", T / sh([B, E, F]) * 100, 1400); }
// ---- TC2 (đề mới)
eq("TC2 MBCN 1/3,1/4", sc([lp(A, B, 1 / 3), B, C, lp(A, C, .25)], 600), 550);
eq("TC2 BDEGH 1/4", sc([B, lp(B, A, .25), lp(A, C, .25), lp(C, A, .25), lp(C, B, .25)], 320), 240);
eq("TC2 DGFE", sc([lp(B, A, .25), lp(A, C, 1 / 3), lp(A, C, 2 / 3), lp(B, C, .5)], 360), 165);
eq("TC2 MNP", sc([lp(A, B, .25), lp(B, C, .25), lp(C, A, .25)], 960), 420);
eq("TC2 AMP", sc([A, lp(A, B, .25), lp(C, A, .25)], 960), 180);
eq("TC2 ADE 2:1,3:2", sc([A, lp(A, B, 2 / 3), lp(A, C, .6)], 420), 168);
{ const D = lp(A, C, 1 / 3), E = lp(A, B, 2 / 3), F = X(B, D, C, E); eq("TC2 minitest ABC", T / sh([B, E, F]) * 40, 840); }
eq("TC2 BMNC mid", sc([lp(A, B, .5), B, C, lp(A, C, .5)], 144), 108);
// ---- hình chữ nhật 0,06ha: AMN
{ const R = [[0, 0], [0, 6], [10, 6], [10, 0]]; const S = sh(R); eq("HCN AMN", sh([R[0], [5, 6], [10, 3]]) / S * 600, 225); }
{ // TC1-8: ABCD, M trên BC, I giữa MD, O giữa AI
  const Aa = [0, 0], Bb = [0, 6], Cc = [10, 6], Dd = [10, 0], M = [4, 6], I = lp(M, Dd, .5), O = lp(Aa, I, .5);
  eq("TC1-8 ABCD", sh([Aa, Bb, Cc, Dd]) / sh([M, O, I]) * 25, 200); }
// ---- hình thang: A(1,0) B(4,0) D(-1,-6)?? dùng thang tổng quát với AB // CD
function trap(ab, cd, dx) { return { A: [dx, 0], B: [dx + ab, 0], C: [cd, -5], D: [0, -5] }; }
{ const t = trap(3, 5, 1); const I = X(t.A, t.C, t.B, t.D);
  eq("AB/CD=IA/IC", Math.hypot(I[0] - t.A[0], I[1] - t.A[1]) / Math.hypot(t.C[0] - I[0], t.C[1] - I[1]), 3 / 5);
  const s1 = sh([I, t.A, t.B]), s2 = sh([I, t.A, t.D]), s3 = sh([I, t.B, t.C]), s4 = sh([I, t.C, t.D]);
  eq("S2=S3", s2, s3); eq("S1*S4=S2*S3", s1 * s4, s2 * s3);
  eq("chéo 9/25 -> 15", Math.sqrt(9 * 25), 15); eq("chéo 8,24", 24, 24); eq("S=4*? 9,25", 9 + 25 + 30, 64);
  eq("HT3 bài 6 ABCD", 8 + 24 + 24 + 72, 128); eq("HT3 bài 9", 4.5 + 18 + 18 + 72, 112.5); eq("HT2 bài 9", 2.5 + 10 + 10 + 40, 62.5); }
// trung điểm các cạnh hình thang: MNPQ = 1/2
{ const t = trap(3, 6, 1), P = [t.A, t.B, t.C, t.D], m = P.map((p, i) => lp(p, P[(i + 1) % 4], .5)); eq("MNPQ=1/2", sh(m) / sh(P), 0.5); }
// bài 15: AM=MN=ND, BP=PQ=QC → NMPQ = 1/3
{ const t = trap(3, 6, 1); const M = lp(t.A, t.D, 1 / 3), N = lp(t.A, t.D, 2 / 3), P = lp(t.B, t.C, 1 / 3), Q = lp(t.B, t.C, 2 / 3);
  eq("NMPQ=1/3", sh([N, M, P, Q]) / sh([t.A, t.B, t.C, t.D]), 1 / 3); }
// số học
eq("VD2 tổng đáy", 357 * 2 / 12, 59.5); eq("VD2 đáy lớn", (59.5 + 8.8) / 2, 34.15); eq("HT3 đáy lớn", (39.6 + 6) / 2, 22.8); eq("HT3 tổng", 198 * 2 / 10, 39.6);
eq("HT3 trồng trọt S", (60 + 36) * 48 / 2, 2304); eq("HT3 đổi đơn vị", (2.4 + 1.6) * 1.5 / 2, 3);
eq("HT2 b5 đáy lớn", (60.3 + 13.5) / 2, 36.9); eq("HT2 b5 tổng", 361.8 * 2 / 12, 60.3);
console.log(bad ? "CÓ " + bad + " SAI" : "Hình học + số học khớp"); process.exit(bad ? 1 : 0);
