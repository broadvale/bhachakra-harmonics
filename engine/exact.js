/*
 * सटीक खंड-गणना: exact arithmetic for the divisions of the circle.
 * (sumeet, 2026-12-06: "1/3 आता है बहुत जगह… डेसिमल में कन्वर्ट कर दोगे तो फट जाएगी" → "इंजन में भी सुधार लगा दिया जाए".)
 *
 * A nakshatra is 40/3°, a pada (= a navamsha) 10/3°, a saptamsha 30/7°, a bhamsha 10/9° … none of these is a finite
 * decimal or a finite binary fraction, so "longitude / 13.333…" can land on the wrong side of a boundary.
 * Here nothing is divided by such a span. The circle is cut into n equal parts and the part a longitude falls in is
 * floor(lon · n / 360), worked out with whole numbers only:
 *   rashi n = 12 · nakshatra, yoga n = 27 · pada, navamsha n = 108 · the k parts of a rashi (varga Dk) n = 12k.
 * The longitude itself (a double) is taken as the exact fraction it is; the answer is exact for that number.
 * Fast path: when the float quotient is far from a whole number (further than 1e-9, a million times the largest
 * possible float error here) it cannot be wrong and is returned as is; otherwise the whole-number (BigInt) path decides.
 */
const dv = new DataView(new ArrayBuffer(8));
/** A finite double x ≥ 0 as the exact fraction [numerator, denominator] (BigInt). */
export function fraction(x) {
  dv.setFloat64(0, x);
  const hi = dv.getUint32(0), lo = dv.getUint32(4), e = (hi >>> 20) & 0x7ff;
  let m = (BigInt(hi & 0xfffff) << 32n) | BigInt(lo);
  if (e === 0) return [m, 1n << 1074n];
  m |= 1n << 52n;
  const sh = e - 1075;
  return sh >= 0 ? [m << BigInt(sh), 1n] : [m, 1n << BigInt(-sh)];
}
const NEAR = 1e-9;
/** Which of the n equal parts of the circle the longitude (0 ≤ lon < 360) falls in: 0 … n−1, exactly. */
export function segment(lon, n) {
  const x = (lon * n) / 360, k = Math.floor(x), f = x - k;
  if (f > NEAR && f < 1 - NEAR) return k;
  const [num, den] = fraction(lon);
  return Number((num * BigInt(n)) / (den * 360n)) % n;
}
/** How much of that part has been crossed: 0 ≤ value < 1 (0 exactly on the boundary). */
export function within(lon, n) {
  const k = segment(lon, n), f = (lon * n) / 360 - k;
  if (f > NEAR && f < 1 - NEAR) return f;
  const [num, den] = fraction(lon), top = num * BigInt(n) - BigInt(k) * den * 360n, bot = den * 360n; // 0 ≤ top < bot
  return Math.min(Number((top * (1n << 60n)) / bot) / 2 ** 60, 1 - Number.EPSILON / 2);
}

/* ---------- इकाइयाँ: कला (कोण) और त्रुटि (समय) (sumeet, 2026-12-06: "त्रुटि के हिसाब से बना दो और कोण की कला रखवा दो") ---------- */

/**
 * कोण की इकाई कला (1° = 60 कला). In kala every boundary of the sky's grid is a whole number:
 * pada (= navamsha) 200, nakshatra 800, rashi 1,800, the circle 21,600. segment() above is the same cut:
 * floor(lon · n / 360) = floor(kala · n / 21,600).
 */
export const KALA = Object.freeze({ degree: 60, pada: 200, nakshatra: 800, rashi: 1800, circle: 21600 });

/**
 * समय की इकाई त्रुटि. 100 त्रुटि = 1 तत्पर, 30 तत्पर = 1 निमेष, 18 निमेष = 1 काष्ठा, 30 काष्ठा = 1 कला, 30 कला = 1 घटी,
 * 2 घटी = 1 मुहूर्त, 60 घटी = 1 दिन. So a day is 2,916,000,000 truti = 2^8 · 3^6 · 5^6 (it can be cut into 27, 108, 60, 120,
 * 360 … whole parts) and 1 truti = 1/33,750 s. The chain is the one the siddhanta texts give (to be cited by verse when we have it).
 */
export const TRUTI = Object.freeze({ tatpara: 100, nimesha: 3000, kashtha: 54000, kala: 1620000, ghati: 48600000, muhurta: 97200000, day: 2916000000 });
/** Milliseconds (a moment or a span) → whole truti. 1 ms = 135/4 truti = 33.75, an exact binary fraction. */
export const truti = (ms) => Math.round(ms * 33.75);
/** Whole truti → milliseconds, to the nearest one (for a Date). */
export const msOf = (t) => Math.round(t / 33.75);
/** The k-th of n equal cuts of a span given in whole truti: floor(span · k / n). Multiplied first, divided once, whole numbers only. */
export function cut(span, k, n) {
  const p = span * k;
  if (!Number.isFinite(p) || !Number.isInteger(p)) return Math.floor(p / n); // not whole numbers (or NaN): the plain quotient, as before
  return Number.isSafeInteger(p) ? Math.floor(p / n) : Number((BigInt(span) * BigInt(k)) / BigInt(n));
}
/** Which of the n equal parts of a span the offset (0 ≤ offset < span, whole truti) falls in: floor(offset · n / span). */
export function partOf(offset, span, n) {
  const p = offset * n;
  if (!Number.isFinite(p) || !Number.isInteger(p)) return Math.floor(p / span);
  return Number.isSafeInteger(p) ? Math.floor(p / span) : Number((BigInt(offset) * BigInt(n)) / BigInt(span));
}
