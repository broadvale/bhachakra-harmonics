// भाग 3: विंशोत्तरी अपने भीतर अपने ही अनुपात दोहराती है.  चलाएँ: node harmonics/dasha.mjs
import { DASHA_ORDER, DASHA_YEARS, vimshottari } from "../engine/jyotish.js";
const Y = DASHA_ORDER.map((g) => DASHA_YEARS[g]), sum = Y.reduce((a, b) => a + b);
// (1) शुद्ध अनुपात, पूर्णांक में: तीन स्तर के 729 टुकड़ों का जोड़ = 120³
let tot = 0n; for (const a of Y) for (const b of Y) for (const c of Y) tot += BigInt(a * b * c);
console.log("वर्षों का जोड़", sum, "| 729 प्रत्यंतर-टुकड़ों का जोड़ = 120³ ?", tot === 120n ** 3n);
// (2) इंजन की दशा: हर अंतर्दशा / महादशा = वर्ष/120, हर प्रत्यंतर / अंतर = वर्ष/120 (इंजन समय को मिलीसेकंड पर गोल करता है, इसलिए ±1 ms तक)
const ds = vimshottari(new Date("2000-01-01T00:00:00Z"), 123.456, 120); let n = 0, bad = 0, order = 0;
for (const m of ds.slice(1, -1)) { const L = m.end - m.start;
  m.antar.forEach((a, i) => { n++; if (Math.abs((a.end - a.start) * 120 - L * DASHA_YEARS[a.lord]) > 240) bad++;
    if (a.lord !== DASHA_ORDER[(DASHA_ORDER.indexOf(m.lord) + i) % 9]) order++;
    (a.pratyantar || []).forEach((p, j) => { n++; if (Math.abs((p.end - p.start) * 120 - (a.end - a.start) * DASHA_YEARS[p.lord]) > 240) bad++;
      if (p.lord !== DASHA_ORDER[(DASHA_ORDER.indexOf(a.lord) + j) % 9]) order++; }); }); }
console.log("इंजन की दशा में जाँचे टुकड़े", n, "| अनुपात से हटे", bad, "| क्रम से हटे", order);
// (3) दशा-स्वामी = नक्षत्र mod 9: 27 नक्षत्रों में 9 स्वामी तीन बार, यानी 120° पर दोहराव
console.log("नक्षत्र-स्वामी 120° पर दोहराता है:", Array.from({ length: 27 }, (_, k) => DASHA_ORDER[k % 9]).every((g, k, a) => g === a[(k + 9) % 27]));
