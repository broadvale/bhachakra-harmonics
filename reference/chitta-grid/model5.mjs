// चित्त-ग्रिड v5 (2026-12-06, sumeet: "predict at least the way Vedic Jyotish would have predicted it. We just have to map it now").
// v4 का शास्त्रीय फल (फलदीपिका 26.9–24, जन्म-चंद्र से गोचर, वेध सहित) यहाँ ग्रिड × ग्रिड के रूप में लिखा है:
//   फल[अक्ष] = Σ_ग्रह  छलनी(ग्रह) · W[ग्रह][अक्ष][ T का पाद(ग्रह) , N का पाद(चंद्र) ]
// W = 9 ग्रह × 4 अक्ष × (108 × 108) वज़न. ये वज़न सीखे नहीं गए, सीधे श्लोकों की तालिका (model4 PHALA) से भरे गए हैं.
// छलनी = वेध (26.3–8): ग्रह शुभ भाव में हो और वेध-भाव में कोई दूसरा ग्रह हो (सूर्य-शनि, चंद्र-बुध को छोड़कर) तो 0, नहीं तो 1.
//   यह T की दो पंक्तियों और N की चंद्र-पंक्ति का तीन-तरफ़ा गुणा है: B[ग्रह][दूसरा][भाव][भाव].
// जो बात इससे साफ़ दिखती है: शास्त्रीय गोचर N की 9 पंक्तियों में से केवल चंद्र की पंक्ति पढ़ता है, और 108 पादों को 12 राशियों में समेटकर.
import { GRAHAS } from "../../engine/jyotish.js";
import { GOCHAR_GOOD, VEDHA, NO_VEDHA } from "../../engine/rules/gochar.js";
import { AX4, PHALA } from "./model4.mjs";
const CH = GRAHAS.indexOf("ch"), house = (pT, pN) => ((Math.floor(pT / 9) - Math.floor(pN / 9) + 12) % 12) + 1;
export const W = GRAHAS.map((g) => AX4.map((a) => { const w = new Int8Array(108 * 108);
  for (let pT = 0; pT < 108; pT++) for (let pN = 0; pN < 108; pN++) w[pT * 108 + pN] = PHALA[g][house(pT, pN)]?.[a] ?? 0;
  return w; }));
const pair = (a, b) => NO_VEDHA.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
export const B = GRAHAS.map((g) => GRAHAS.map((k) => { const b = new Uint8Array(13 * 13);
  if (k !== g && !pair(g, k)) for (const hg of GOCHAR_GOOD[g]) if (VEDHA[g][hg] && PHALA[g][hg]) b[hg * 13 + VEDHA[g][hg]] = 1;
  return b; }));
/** N, T = 9 पादों के ग्रिड (model.mjs का grid). लौटाता है x = [काम, क्रोध, मोह, मद] (+ = रिपु, − = उसका उल्टा गुण). */
export function raw5(N, T) {
  const pN = N[CH], H = T.map((p) => house(p, pN)), x = [0, 0, 0, 0];
  for (let g = 0; g < 9; g++) { let gate = 1; for (let k = 0; k < 9; k++) if (B[g][k][H[g] * 13 + H[k]]) gate = 0;
    if (gate) for (let a = 0; a < 4; a++) x[a] += W[g][a][T[g] * 108 + pN]; }
  return { x, H };
}
/** 0/1/2: रिपु और गुण अलग-अलग. लोभ और मात्सर्य पर शास्त्र के इन श्लोकों में शब्द नहीं, इसलिए null. */
export function state5(N, T) { const { x, H } = raw5(N, T), o = {};
  AX4.forEach((a, i) => { o[a] = { ripu: Math.min(2, Math.max(0, x[i])), guna: Math.min(2, Math.max(0, -x[i])), x: x[i] }; });
  o.lobha = null; o.matsarya = null; return { state: o, H }; }
