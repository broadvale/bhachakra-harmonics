// सटीक सीमा-गणना (2026-12-06, sumeet: "1/3 आता है बहुत जगह… डेसिमल में कन्वर्ट कर दोगे तो फट जाएगी").
// नक्षत्र = 40/3°, पाद = नवांश = 10/3°. इन्हें दशमलव (13.333…, 3.333…) में नहीं बदलते: देशांतर को ठीक-ठीक भिन्न n/d मानकर
// पूर्णांक (BigInt) में भाग देते हैं. पाद = floor(3·lon / 10), नक्षत्र = floor(3·lon / 40), राशि = floor(lon / 30). तीनों हमेशा एक-दूसरे से मेल खाते हैं.
const dv = new DataView(new ArrayBuffer(8));
/** x ≥ 0 का ठीक-ठीक भिन्न [n, d] (BigInt), x = n / d. */
export function frac(x) { dv.setFloat64(0, x); const hi = dv.getUint32(0), lo = dv.getUint32(4), e = (hi >>> 20) & 0x7ff;
  let m = (BigInt(hi & 0xfffff) << 32n) | BigInt(lo); if (e === 0) return [m, 1n << 1074n]; m |= 1n << 52n; const sh = e - 1075;
  return sh >= 0 ? [m << BigInt(sh), 1n] : [m, 1n << BigInt(-sh)]; }
const fl = (lon, num, den) => { const [n, d] = frac(lon); return Number((n * num) / (d * den)); };
export const exactPada = (lon) => fl(lon, 3n, 10n) % 108;      // 0–107
export const exactNak = (lon) => fl(lon, 3n, 40n) % 27;        // 0–26
export const exactRashi = (lon) => fl(lon, 1n, 30n) % 12;      // 0–11
