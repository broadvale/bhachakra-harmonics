// गुणा-मॉडल = शास्त्रीय शिक्षक (2026-12-07). हर नियम एक गुणा है:  दशा-नियम = d(t)ᵀ · N · e ;  गोचर-नियम = g(t)ᵀ · A · R · e
//   d(t): 9 में एक-1 (दशानाथ);  N: जन्म की 9×12 तालिका (स्वामी / बैठा / दृष्टि, तीन लग्नों से);  e: 12 में एक-1 (घटना का मुख्य भाव)
//   g(t): 12 में एक-1 (गोचर ग्रह की राशि);  A: 12×12 दृष्टि-तालिका (ग्रह की);  R: 12×12 राशि→भाव (लग्न या चंद्र से)
// सिर्फ़ 0/1 पूर्णांक; कोई दशमलव नहीं। verify(): teacher.mjs के उत्तर से अक्षरशः मिलान।
import { dashaAt, sidereal, place, DRISHTI, GRAHAS, RASHI_LORD } from "../../engine/jyotish.js";
import { natal, features } from "./teacher.mjs";
export { natal };
const Z = (r, c) => Array.from({ length: r }, () => Array(c).fill(0)), gi = (g) => GRAHAS.indexOf(g);
const one = (n, i) => { const v = Array(n).fill(0); v[i] = 1; return v; };
const vMv = (a, M, b) => a.reduce((s, x, i) => s + (x ? M[i].reduce((q, y, j) => q + y * b[j], 0) : 0), 0);
const mul = (A, B) => A.map((row) => B[0].map((_, j) => row.reduce((s, x, k) => s + x * B[k][j], 0)));
const hit = (g, r) => [r, ...DRISHTI[g].map((k) => (r + k - 1) % 12)];
export function tables(n, E) {
  const Fs = n.frames(E.v), T = {};
  for (const [nm, F] of Object.entries(Fs)) {
    const own = Z(9, 12), sit = Z(9, 12), look = Z(9, 12);
    for (const g of GRAHAS) { const e = g === "ra" || g === "ke" ? [g, RASHI_LORD[F.pos[g]]] : [g];
      for (let h = 1; h <= 12; h++) { const r = (F.asc + h - 1) % 12; own[gi(g)][h - 1] = +e.includes(RASHI_LORD[r]); sit[gi(g)][h - 1] = +(F.pos[g] === r); look[gi(g)][h - 1] = +hit(g, F.pos[g]).slice(1).includes(r); } }
    T[nm] = { own, sit, look, R: Array.from({ length: 12 }, (_, r) => one(12, (r - F.asc + 12) % 12)) };
  }
  const bhavesh = RASHI_LORD[(Fs.L.asc + E.H[0] - 1) % 12], near = [...new Set([bhavesh, ...E.K])];
  T.kar = GRAHAS.map((g) => +E.K.includes(g)); T.yuti = GRAHAS.map((g) => +near.some((o) => o !== g && n.pos[o] === n.pos[g]));
  T.A = Object.fromEntries(["gu", "sa"].map((g) => [g, Array.from({ length: 12 }, (_, r) => { const v = Array(12).fill(0); for (const x of hit(g, r)) v[x] = 1; return v; })]));
  T.onR = (gs) => { const v = Array(12).fill(0); for (const g of gs) v[n.pos[g]] = 1; return v; }; T.bhavesh = bhavesh;
  return T;
}
export function multiply(n, E, t, T = tables(n, E)) {
  const D = dashaAt(n.dashas, t), e = one(12, E.H[0] - 1), f = {}, or = (...x) => +x.some(Boolean);
  for (const [X, g] of [["MD", D.maha.lord], ["AD", D.antar.lord], ["PD", D.pratyantar?.lord]]) { const d = one(9, gi(g));
    f[`${X}.स्वामी`] = vMv(d, T.L.own, e); f[`${X}.बैठा`] = vMv(d, T.L.sit, e); f[`${X}.दृष्टि`] = vMv(d, T.L.look, e);
    f[`${X}.कारक`] = d.reduce((s, x, i) => s + x * T.kar[i], 0); f[`${X}.युति`] = d.reduce((s, x, i) => s + x * T.yuti[i], 0);
    f[`${X}.गौण-भाव`] = or(...E.H.slice(1).map((h) => vMv(d, T.L.own, one(12, h - 1)) + vMv(d, T.L.sit, one(12, h - 1))));
    f[`${X}.चंद्र-से`] = or(vMv(d, T.C.own, e), vMv(d, T.C.sit, e)); f[`${X}.वर्ग-में`] = or(vMv(d, T.V.own, e), vMv(d, T.V.sit, e)); }
  const lk = (X) => or(f[`${X}.स्वामी`], f[`${X}.बैठा`], f[`${X}.दृष्टि`], f[`${X}.कारक`], f[`${X}.युति`]);
  f["MD+AD.जुड़े"] = lk("MD") * lk("AD"); f["AD+PD.जुड़े"] = lk("AD") * lk("PD");
  const tr = Object.fromEntries(["gu", "sa", "ra", "ke"].map((g) => [g, place(sidereal(g, t)).rashi]));
  for (const [g, nm] of [["gu", "गुरु"], ["sa", "शनि"]]) { const gv = one(12, tr[g]);
    f[`${nm}.भाव-लग्न`] = vMv(gv, mul(T.A[g], T.L.R), e); f[`${nm}.भाव-चंद्र`] = vMv(gv, mul(T.A[g], T.C.R), e);
    f[`${nm}.भावेश-पर`] = +(vMv(gv, T.A[g], T.onR([T.bhavesh])) > 0); f[`${nm}.कारक-पर`] = +(vMv(gv, T.A[g], T.onR(E.K)) > 0);
    f[`${nm}.अष्टक≥4`] = +(gv.reduce((s, x, r) => s + x * n.av.bav[g][r], 0) >= 4); }
  f["गुरु+शनि.भाव"] = f["गुरु.भाव-लग्न"] * f["शनि.भाव-लग्न"];
  const sv = one(12, tr.sa); f["शनि.भाव-में"] = or(vMv(sv, T.L.R, e), vMv(sv, T.C.R, e));
  const ax = one(12, tr.ra).map((x, i) => x || +(i === tr.ke));
  f["राहु-केतु.भाव"] = or(vMv(ax, T.L.R, e), vMv(ax, T.C.R, e)); f["राहु-केतु.भावेश/कारक"] = +(ax.reduce((s, x, i) => s + x * T.onR([T.bhavesh, ...E.K])[i], 0) > 0);
  return f;
}
export function verify(n, E, dates) { let cells = 0, bad = 0; const T = tables(n, E);
  for (const t of dates) { const a = features(n, E, t), b = multiply(n, E, t, T); for (const k in b) { cells++; if (a[k] !== b[k]) { bad++; if (bad < 4) console.log("अंतर", k, a[k], b[k], t.toISOString().slice(0, 7)); } } }
  return { cells, bad }; }
