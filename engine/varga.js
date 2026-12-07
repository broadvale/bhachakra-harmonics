/*
 * षोडशवर्ग: the sixteen divisional charts and vimshopaka strength.
 * Source: BPHS ch. 6 (षोडशवर्गाध्याय) for how each varga is cut, ch. 7 (विंशोपक बल) for the weights.
 * Verses and chapters are cited as we have them; `verse` is the shloka or verse id when we have it, otherwise null.
 * Written from the text; no third-party library. Pure functions.
 */
import { norm, RASHI_LORD, GRAHAS, panchadha, UCCHA, MOOLATRIKONA } from "./jyotish.js";
import { segment } from "./exact.js";

const odd = (r) => r % 2 === 0; // Mesha (0) is an odd rashi
const movable = (r) => r % 3 === 0, fixed = (r) => r % 3 === 1; // else dual

/** The rashi (0–11) a sidereal longitude falls in, in the varga Dn. */
export function varga(n, lon) {
  lon = norm(lon);
  const r = segment(lon, 12), d = lon - r * 30;
  // Which of the k equal parts of the rashi: the circle has 12k such parts. Exact; 30/7, 30/9, 30/11 … are never divided by (2026-12-06).
  const part = (k) => segment(lon, 12 * k) % k;
  switch (n) {
    case 1: return r;
    case 2: { // Hora: odd rashi, first half Surya (Simha), second Chandra (Karka); even rashi the other way (BPHS 6.5–6.6)
      const first = d < 15;
      return odd(r) === first ? 4 : 3;
    }
    case 3: return (r + 4 * part(3)) % 12; // Drekkana: the rashi itself, its 5th, its 9th (BPHS 6.7–6.8)
    case 4: return (r + 3 * part(4)) % 12; // Chaturthamsha: the rashi, its 4th, 7th, 10th (BPHS 6.9)
    case 7: return ((odd(r) ? r : r + 6) + part(7)) % 12; // Saptamsha: odd from itself, even from the 7th (BPHS 6.10)
    case 9: { // Navamsha: movable from itself, fixed from the 9th, dual from the 5th (BPHS 6.11)
      const s = movable(r) ? r : fixed(r) ? r + 8 : r + 4;
      return (s + part(9)) % 12;
    }
    case 10: return ((odd(r) ? r : r + 8) + part(10)) % 12; // Dashamsha: odd from itself, even from the 9th (BPHS 6.12)
    case 12: return (r + part(12)) % 12; // Dvadashamsha: from the rashi itself (BPHS 6.13)
    case 16: return ((movable(r) ? 0 : fixed(r) ? 4 : 8) + part(16)) % 12; // Shodashamsha: Mesha, Simha, Dhanu (BPHS 6.14)
    case 20: return ((movable(r) ? 0 : fixed(r) ? 8 : 4) + part(20)) % 12; // Vimshamsha: Mesha, Dhanu, Simha (BPHS 6.15)
    case 24: return ((odd(r) ? 4 : 3) + part(24)) % 12; // Chaturvimshamsha: odd from Simha, even from Karka (BPHS 6.16)
    case 27: return ((r % 4 === 0 ? 0 : r % 4 === 1 ? 3 : r % 4 === 2 ? 6 : 9) + part(27)) % 12; // Bhamsha: by element (BPHS 6.17)
    case 30: { // Trimshamsha (BPHS 6.18–6.19): unequal parts, ruled by Mangal, Shani, Guru, Budha, Shukra
      if (odd(r)) return d < 5 ? 0 : d < 10 ? 10 : d < 18 ? 8 : d < 25 ? 2 : 6;
      return d < 5 ? 1 : d < 12 ? 5 : d < 20 ? 11 : d < 25 ? 9 : 7;
    }
    case 40: return ((odd(r) ? 0 : 6) + part(40)) % 12; // Khavedamsha: odd from Mesha, even from Tula (BPHS 6.20)
    case 45: return ((movable(r) ? 0 : fixed(r) ? 4 : 8) + part(45)) % 12; // Akshavedamsha: Mesha, Simha, Dhanu (BPHS 6.21)
    case 60: return (r + part(60)) % 12; // Shashtyamsha: from the rashi itself (BPHS 6.22–6.23)
    default: throw new Error("unknown varga D" + n);
  }
}

/** The sixteen vargas, what each is read for (BPHS 6.24–6.28, condensed), and their vimshopaka weights (BPHS 7). */
export const SHODASHA = [
  { n: 1, name: "राशि", for: "शरीर, सब कुछ", w: 3.5 },
  { n: 2, name: "होरा", for: "धन", w: 1 },
  { n: 3, name: "द्रेष्काण", for: "भाई-बहन, पराक्रम", w: 1 },
  { n: 4, name: "चतुर्थांश", for: "भाग्य, घर-संपत्ति", w: 0.5 },
  { n: 7, name: "सप्तांश", for: "संतान", w: 0.5 },
  { n: 9, name: "नवांश", for: "जीवनसाथी, धर्म, ग्रह का भीतरी बल", w: 3 },
  { n: 10, name: "दशांश", for: "काम, पद", w: 0.5 },
  { n: 12, name: "द्वादशांश", for: "माता-पिता", w: 0.5 },
  { n: 16, name: "षोडशांश", for: "वाहन, सुख", w: 2 },
  { n: 20, name: "विंशांश", for: "उपासना, साधना", w: 0.5 },
  { n: 24, name: "चतुर्विंशांश", for: "विद्या", w: 0.5 },
  { n: 27, name: "भांश", for: "बल और दुर्बलता", w: 0.5 },
  { n: 30, name: "त्रिंशांश", for: "कठिन समय की प्रकृति", w: 1 },
  { n: 40, name: "खवेदांश", for: "शुभ-अशुभ प्रभाव (मातृ पक्ष)", w: 0.5 },
  { n: 45, name: "अक्षवेदांश", for: "चरित्र, सब बातें (पितृ पक्ष)", w: 0.5 },
  { n: 60, name: "षष्ट्यंश", for: "सब बातें, पूर्व कर्म", w: 4 },
];
export const VARGA_NUMS = SHODASHA.map((v) => v.n);

/**
 * How a graha sits in a rashi of a varga: own/exalted/moolatrikona, or its five-fold relation with the rashi's lord.
 * `rashis` is the D1 rashi of every graha (the five-fold friendship is read from the birth chart, BPHS 3.58).
 */
export function vargaDignity(id, r, rashis) {
  const u = UCCHA[id];
  if (u && r === u[0]) return "uccha";
  if (u && r === (u[0] + 6) % 12) return "neecha";
  if (id === "ra" || id === "ke") return "sama";
  const m = MOOLATRIKONA[id];
  if (m && r === m[0]) return "moolatrikona";
  const lord = RASHI_LORD[r];
  if (lord === id) return "swa";
  return panchadha(id, lord, rashis);
}

/** Points out of 20 for each state in a varga (BPHS 7, vimshopaka: own 20, adhimitra 18, mitra 15, sama 10, shatru 7, adhishatru 5). */
const VIMSHOPAKA_POINTS = { uccha: 20, moolatrikona: 20, swa: 20, adhimitra: 18, mitra: 15, sama: 10, shatru: 7, adhishatru: 5, neecha: 5 };

/** Every graha in every one of the sixteen vargas, with its dignity there, plus vimshopaka strength (out of 20). */
export function shodashavarga(c) {
  const rashis = Object.fromEntries(GRAHAS.map((g) => [g, c.grahas[g].rashi]));
  const out = { lagna: {}, grahas: {}, vimshopaka: {} };
  for (const v of SHODASHA) out.lagna[v.n] = c.fromMoon ? null : varga(v.n, c.lagna.lon);
  for (const g of GRAHAS) {
    out.grahas[g] = {};
    let vim = 0;
    for (const v of SHODASHA) {
      const r = varga(v.n, c.grahas[g].lon);
      const dig = vargaDignity(g, r, rashis);
      out.grahas[g][v.n] = { rashi: r, dignity: dig };
      vim += (v.w * VIMSHOPAKA_POINTS[dig]) / 20;
    }
    if (g !== "ra" && g !== "ke") out.vimshopaka[g] = Math.round(vim * 100) / 100; // BPHS 7 counts the seven grahas
  }
  return out;
}

/** Is the graha well placed in a varga (own, exalted, moolatrikona or a friend's rashi)? +1, 0 or -1. */
export function vargaLean(dignity) {
  if (["uccha", "moolatrikona", "swa", "adhimitra"].includes(dignity)) return 1;
  if (["mitra", "sama"].includes(dignity)) return 0;
  return -1;
}
