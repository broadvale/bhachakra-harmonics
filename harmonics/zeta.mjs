// सटीक हार्मोनिक गणित (2026-12-07). 12 के वृत्त का हर हार्मोनिक ω = e^(2πi/12) की घात है.
// ω को दशमलव में कभी नहीं बदला जाता: हर संख्या a0 + a1·ω + a2·ω² + a3·ω³ (चार पूर्णांक) है, नियम ω⁴ = ω² − 1.
export const Z0 = [0, 0, 0, 0];
const mulw = ([a, b, c, d]) => [-d, a, b + d, c];                      // × ω
export const POW = (() => { const P = []; let v = [1, 0, 0, 0]; for (let k = 0; k < 12; k++) { P.push(v); v = mulw(v); } return P; })();
export const add = (x, y) => x.map((v, i) => v + y[i]);
export const scale = (x, s) => x.map((v) => v * s);
export const mul = (x, y) => { let o = Z0, s = y; for (let i = 0; i < 4; i++) { if (x[i]) o = add(o, scale(s, x[i])); s = mulw(s); } return o; };
export const mulPow = (x, k) => mul(x, POW[((k % 12) + 12) % 12]);
export const conj = (x) => x.reduce((o, v, i) => add(o, scale(POW[(12 - i) % 12], v)), Z0);
export const isZero = (x) => x.every((v) => v === 0);
export const isReal = (x) => x[2] === 0 && x[1] === -2 * x[3];        // a + b√3 = [a, 2b, 0, −b]
/** 12 पूर्णांकों की तालिका c[d] → उसके 12 हार्मोनिक ĉ[m] = Σ c[d]·ω^(−m·d). */
export const dft = (c) => Array.from({ length: 12 }, (_, m) => c.reduce((o, v, d) => (v ? add(o, scale(POW[(((-m * d) % 12) + 12) % 12], v)) : o), Z0));
/** हार्मोनिक से वापस: c[d] = (1/12) Σ ĉ[m]·ω^(m·d). उत्तर पूर्णांक ही आना चाहिए, नहीं तो त्रुटि. */
export function at(ch, d) { let o = Z0; for (let m = 0; m < 12; m++) o = add(o, mulPow(ch[m], m * d));
  if (o[1] || o[2] || o[3] || o[0] % 12) throw new Error("पूर्णांक नहीं: " + o); return o[0] / 12; }
/** एक तालिका को हार्मोनिक रूप में रखता है; मान हमेशा हार्मोनिक जोड़ से निकलता है (याद रखकर). */
export function kernel(c) { const h = dft(c), memo = new Map(); const f = (d) => { d = ((d % 12) + 12) % 12; if (!memo.has(d)) memo.set(d, at(h, d)); return memo.get(d); }; f.h = h; f.c = c; return f; }
/** कितने हार्मोनिक (m = 0…6; 7…11 उन्हीं के जोड़ीदार हैं) शून्य नहीं. */
export const used = (h) => [0, 1, 2, 3, 4, 5, 6].filter((m) => !isZero(h[m]));
const sgn = (a, b) => (a >= 0 && b >= 0 ? (a || b ? 1 : 0) : a <= 0 && b <= 0 ? -1 : (a * a > 3 * b * b ? Math.sign(a) : Math.sign(b))); // a + b√3 का चिह्न, सटीक
/** सबसे छोटा M जिस तक के हार्मोनिक (0…M) रखकर, पास के पूर्णांक पर गोल करने से पूरी तालिका वही निकलती है. */
export function minM(c) { const h = dft(c);
  for (let M = 0; M <= 6; M++) { let ok = true;
    for (let d = 0; d < 12 && ok; d++) { let o = Z0; for (let m = 0; m < 12; m++) if (Math.min(m, 12 - m) <= M) o = add(o, mulPow(h[m], m * d));
      const A = o[0] - 12 * c[d], B = -o[3]; ok = isReal(o) && sgn(A + 6, B) > 0 && sgn(A - 6, B) < 0; }
    if (ok) return M; }
  return 6; }
/** 12×12 की तालिका (दो अंतर) के 144 हार्मोनिक, और उनसे वापस मान. */
export function kernel2(b) { const h = Array.from({ length: 144 }, (_, i) => { const m1 = (i / 12) | 0, m2 = i % 12; let o = Z0;
    for (let d1 = 0; d1 < 12; d1++) for (let d2 = 0; d2 < 12; d2++) if (b[d1 * 12 + d2]) o = add(o, scale(POW[(((-m1 * d1 - m2 * d2) % 12) + 12) % 12], b[d1 * 12 + d2])); return o; });
  const memo = new Map(); const f = (d1, d2) => { const k = d1 * 12 + d2; if (!memo.has(k)) { let o = Z0; for (let i = 0; i < 144; i++) if (!isZero(h[i])) o = add(o, mulPow(h[i], ((i / 12) | 0) * d1 + (i % 12) * d2));
      if (o[1] || o[2] || o[3] || o[0] % 144) throw new Error("पूर्णांक नहीं"); memo.set(k, o[0] / 144); } return memo.get(k); };
  f.n = h.filter((x) => !isZero(x)).length; return f; }
