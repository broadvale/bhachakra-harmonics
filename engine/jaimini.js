/*
 * जैमिनि: chara karakas and chara dasha, basics only.
 * Source: Jaimini Upadesha Sutras 1.1 (karakas by degree; the seven-karaka scheme) and 1.3 / 2.4 (chara dasha);
 * BPHS ch. 32 (karakas). Rahu is left out of the karakas here
 * (the seven-karaka scheme); the eight-karaka scheme with Rahu is in the backlog.
 */
import { RASHI_LORD, norm } from "./jyotish.js";

export const KARAKA_IDS = ["AK", "AmK", "BK", "MK", "PK", "GK", "DK"];
export const KARAKA_NAME = { AK: "आत्मकारक", AmK: "अमात्यकारक", BK: "भ्रातृकारक", MK: "मातृकारक", PK: "पुत्रकारक",
  GK: "ज्ञातिकारक", DK: "दारकारक" };
/** What each karaka signifies, and the bhava it echoes (for the reading). */
import { KARAKA_HOUSE } from "./rules/karaka.js";
export { KARAKA_HOUSE };

/** Chara karakas: the seven grahas ordered by degrees travelled inside their rashi, highest first. */
export function charaKarakas(c) {
  const seven = ["su", "ch", "ma", "bu", "gu", "sk", "sa"];
  const order = seven.map((g) => [g, c.grahas[g].deg]).sort((a, b) => b[1] - a[1]).map((x) => x[0]);
  const out = {};
  KARAKA_IDS.forEach((k, i) => (out[k] = order[i]));
  return out;
}

/** Karakamsha: the navamsha rashi of the atmakaraka (Jaimini 1.2). */
export function karakamsha(c) {
  const ak = charaKarakas(c).AK;
  return c.grahas[ak].navamsha;
}

const SAVYA = [0, 1, 2, 6, 7, 8]; // Mesha, Vrishabha, Mithuna, Tula, Vrishchika, Dhanu: counted forward
const YEAR_MS = 365.2425 * 864e5;

/** The stronger lord of Vrishchika (Mangal or Ketu) or Kumbha (Shani or Rahu): more grahas with it, then more degrees. */
function lordOf(c, r) {
  if (r !== 7 && r !== 10) return RASHI_LORD[r];
  const [a, b] = r === 7 ? ["ma", "ke"] : ["sa", "ra"];
  const withIt = (g) => Object.values(c.grahas).filter((x) => x.rashi === c.grahas[g].rashi).length;
  if (withIt(a) !== withIt(b)) return withIt(a) > withIt(b) ? a : b;
  return c.grahas[a].deg >= c.grahas[b].deg ? a : b;
}

/**
 * Chara dasha (K. N. Rao's reading of the sutras, the common one): the rashis from the lagna, forward when the
 * 9th from the lagna is a savya rashi, else backward. A rashi's years = count from it to its lord (forward for
 * savya rashis, backward otherwise) minus one; 12 when the lord sits in it. One cycle (up to 144 years).
 */
export function charaDasha(c, birthDate, years = 100) {
  if (c.fromMoon) return null;
  const lg = c.lagna.rashi;
  const forward = SAVYA.includes((lg + 8) % 12);
  const out = [];
  let t = +birthDate;
  const end = +birthDate + years * YEAR_MS;
  for (let k = 0; k < 12 && t < end; k++) {
    const r = forward ? (lg + k) % 12 : (lg - k + 12) % 12;
    const lord = lordOf(c, r);
    const lr = c.grahas[lord].rashi;
    let n = SAVYA.includes(r) ? ((lr - r + 12) % 12) : ((r - lr + 12) % 12);
    const yrs = n === 0 ? 12 : n;
    out.push({ rashi: r, lord, years: yrs, start: new Date(t), end: new Date(t + yrs * YEAR_MS) });
    t += yrs * YEAR_MS;
  }
  return out;
}

export { norm };
