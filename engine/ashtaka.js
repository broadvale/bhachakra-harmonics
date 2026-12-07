import { savRule } from "./rules/ashtaka.js";
/*
 * अष्टकवर्ग: bhinnashtakavarga (each graha's own table), prastharashtakavarga (who gave each bindu) and
 * sarvashtakavarga (all seven together). Source: BPHS ch. 66 (अष्टकवर्गाध्याय); the transit rule (a graha gives
 * good results walking through a rashi where it has 4 or more bindus) from BPHS ch. 66–67 and Phaladeepika ch. 23.
 * Totals are fixed by the tables: 48, 49, 39, 54, 56, 52, 39 = 337.
 */
import { GRAHAS } from "./jyotish.js";

export const SEVEN = ["su", "ch", "ma", "bu", "gu", "sk", "sa"];
export const GIVERS = [...SEVEN, "lg"]; // the seven grahas and the lagna give bindus

/** BAV[graha][giver] = houses, counted from the giver, where the giver puts a bindu in the graha's table (BPHS 66). */
export const BAV = {
  su: { su: [1, 2, 4, 7, 8, 9, 10, 11], ch: [3, 6, 10, 11], ma: [1, 2, 4, 7, 8, 9, 10, 11], bu: [3, 5, 6, 9, 10, 11, 12],
    gu: [5, 6, 9, 11], sk: [6, 7, 12], sa: [1, 2, 4, 7, 8, 9, 10, 11], lg: [3, 4, 6, 10, 11, 12] },
  ch: { su: [3, 6, 7, 8, 10, 11], ch: [1, 3, 6, 7, 10, 11], ma: [2, 3, 5, 6, 9, 10, 11], bu: [1, 3, 4, 5, 7, 8, 10, 11],
    gu: [1, 4, 7, 8, 10, 11, 12], sk: [3, 4, 5, 7, 9, 10, 11], sa: [3, 5, 6, 11], lg: [3, 6, 10, 11] },
  ma: { su: [3, 5, 6, 10, 11], ch: [3, 6, 11], ma: [1, 2, 4, 7, 8, 10, 11], bu: [3, 5, 6, 11], gu: [6, 10, 11, 12],
    sk: [6, 8, 11, 12], sa: [1, 4, 7, 8, 9, 10, 11], lg: [1, 3, 6, 10, 11] },
  bu: { su: [5, 6, 9, 11, 12], ch: [2, 4, 6, 8, 10, 11], ma: [1, 2, 4, 7, 8, 9, 10, 11], bu: [1, 3, 5, 6, 9, 10, 11, 12],
    gu: [6, 8, 11, 12], sk: [1, 2, 3, 4, 5, 8, 9, 11], sa: [1, 2, 4, 7, 8, 9, 10, 11], lg: [1, 2, 4, 6, 8, 10, 11] },
  gu: { su: [1, 2, 3, 4, 7, 8, 9, 10, 11], ch: [2, 5, 7, 9, 11], ma: [1, 2, 4, 7, 8, 10, 11], bu: [1, 2, 4, 5, 6, 9, 10, 11],
    gu: [1, 2, 3, 4, 7, 8, 10, 11], sk: [2, 5, 6, 9, 10, 11], sa: [3, 5, 6, 12], lg: [1, 2, 4, 5, 6, 7, 9, 10, 11] },
  sk: { su: [8, 11, 12], ch: [1, 2, 3, 4, 5, 8, 9, 11, 12], ma: [3, 5, 6, 9, 11, 12], bu: [3, 5, 6, 9, 11],
    gu: [5, 8, 9, 10, 11], sk: [1, 2, 3, 4, 5, 8, 9, 10, 11], sa: [3, 4, 5, 8, 9, 10, 11], lg: [1, 2, 3, 4, 5, 8, 9, 11] },
  sa: { su: [1, 2, 4, 7, 8, 10, 11], ch: [3, 6, 11], ma: [3, 5, 6, 10, 11, 12], bu: [6, 8, 9, 10, 11, 12], gu: [5, 6, 11, 12],
    sk: [6, 11, 12], sa: [3, 5, 6, 11], lg: [1, 3, 4, 6, 10, 11] },
};
export const BAV_TOTAL = { su: 48, ch: 49, ma: 39, bu: 54, gu: 56, sk: 52, sa: 39 };

/**
 * The whole ashtakavarga of a chart.
 * prastara[g][giver][rashi] = 1 if the giver put a bindu there; bav[g][rashi] = bindus (0–8); sav[rashi] = total.
 * Without a birth time the lagna's row is counted from the Moon's rashi (and marked).
 */
export function ashtakavarga(c) {
  const pos = Object.fromEntries(SEVEN.map((g) => [g, c.grahas[g].rashi]));
  pos.lg = c.lagna.rashi;
  const prastara = {}, bav = {};
  for (const g of SEVEN) {
    prastara[g] = {};
    bav[g] = new Array(12).fill(0);
    for (const giver of GIVERS) {
      const row = new Array(12).fill(0);
      for (const h of BAV[g][giver]) row[(pos[giver] + h - 1) % 12] = 1;
      prastara[g][giver] = row;
      row.forEach((v, r) => (bav[g][r] += v));
    }
  }
  const sav = new Array(12).fill(0);
  for (const g of SEVEN) bav[g].forEach((v, r) => (sav[r] += v));
  // SAV per house from the lagna (house 1 = the lagna's rashi).
  const savByHouse = sav.map((_, i) => sav[(c.lagna.rashi + i) % 12]);
  return { prastara, bav, sav, savByHouse, lagnaFromMoon: !!c.fromMoon };
}

/** A house's sarvashtakavarga lean: 28 is the average (337 / 12). BPHS 66 (condensed): more bindus, freer results. */
/** The lean of a bindu count: rules/ashtaka.js (2026-12-05). */
export function savLean(bindus) { const r = savRule(bindus); return { v: r.v, s: r.s }; }

/** Transit through a rashi: good when the graha's own table has 4 or more bindus there. Rahu and Ketu have no table. */
export function transitBindus(av, g, rashi) {
  if (!av.bav[g]) return null;
  const b = av.bav[g][rashi];
  return { bindus: b, good: b >= 4 };
}

export { GRAHAS };
