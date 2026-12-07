// चित्त-ग्रिड v6 (2026-12-06): गुरु बड़ा हुआ = फलदीपिका 26 का गोचर-फल (v4/v5) + अष्टकवर्ग.
// अष्टकवर्ग की तालिकाएँ: engine/ashtaka.js BAV (BPHS अ. 66). बिंदु ग्रिड × ग्रिड का सीधा गुणा है:
//   बिंदु[ग्रह] = Σ_दाता  BW[ग्रह][दाता][ T में ग्रह की राशि, N में दाता की राशि से गिनकर ]      दाता = सात ग्रह + लग्न (N की 10वीं पंक्ति)
// जोड़ने का नियम, फलदीपिका 26.41: "यत्राष्टवर्गेऽधिकबिन्दवः स्युस्तत्र स्थितो गोचरतो ग्रहेन्द्रः । तद्वत्फलं प्राह शुभं व्ययारिरन्ध्रस्थितो वाऽपि शुभं विधत्ते ॥"
//   = जिस राशि में ग्रह के अधिक बिंदु हों वहाँ गोचर में वह शुभ देता है, 12/6/8 में बैठा हो तब भी.
//   यहाँ लागू: ग्रह अशुभ भाव में हो और उसके बिंदु अधिक हों → उसका अशुभ फल नहीं गिना जाता.
// मान्यता (Claude की पढ़त, श्लोक में अंक नहीं): "अधिक" = 5 या ज़्यादा, क्योंकि 23.11 में 5–8 बिंदु के फल शुभ गिनाए हैं (अर्थ, नारी, श्री, राज्यसिद्धि) और 1–4 के अशुभ.
// राहु-केतु का अष्टकवर्ग नहीं होता. शुभ भाव पर वेध पहले जैसा (26.3–8).
import { GRAHAS, lagna } from "../../engine/jyotish.js";
import { BAV, SEVEN, GIVERS } from "../../engine/ashtaka.js";
import { GOCHAR_GOOD, VEDHA, NO_VEDHA } from "../../engine/rules/gochar.js";
import { grid } from "./model.mjs"; import { exactPada } from "./exact.mjs"; import { AX4, PHALA } from "./model4.mjs";
export const ADHIKA = 5;
/** 10 पादों का जन्म-ग्रिड: 9 ग्रह + लग्न. */
export const grid10 = (date, lat, lon) => [...grid(date), exactPada(lagna(date, lat, lon))];
const rashi = (p) => (p - (p % 9)) / 9, GIDX = { su: 0, ch: 1, ma: 2, bu: 3, gu: 4, sk: 5, sa: 6, lg: 9 };
export const BW = SEVEN.map((g) => GIVERS.map((k) => { const w = new Int8Array(12); for (const h of BAV[g][k]) w[h - 1] = 1; return w; }));
/** सात ग्रहों के बिंदु (0–8) उस राशि में जहाँ वे अभी चल रहे हैं. */
export const bindus = (N10, T) => SEVEN.map((g, gi) => GIVERS.reduce((s, k, ki) => s + BW[gi][ki][(rashi(T[gi]) - rashi(N10[GIDX[k]]) + 12) % 12], 0));
const pair = (a, b) => NO_VEDHA.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
export function raw6(N10, T, adhika = ADHIKA) {
  const mr = rashi(N10[1]), H = T.map((p) => ((rashi(p) - mr + 12) % 12) + 1), b = bindus(N10, T), x = [0, 0, 0, 0], why = [];
  GRAHAS.forEach((g, i) => { const ph = PHALA[g][H[i]]; if (!ph) return;
    if (GOCHAR_GOOD[g].includes(H[i])) { const vh = VEDHA[g][H[i]];
      if (vh && GRAHAS.some((o, j) => o !== g && H[j] === vh && !pair(g, o))) { why.push(`${g}${H[i]} वेध`); return; } }
    else if (i < 7 && b[i] >= adhika) { why.push(`${g}${H[i]} बिंदु ${b[i]}: अशुभ फल नहीं`); return; }
    for (const [a, v] of Object.entries(ph)) { x[AX4.indexOf(a)] += v; why.push(`${g}${H[i]} ${a}${v > 0 ? "+" : "−"}`); } });
  return { x, why, H, b };
}
