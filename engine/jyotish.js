/*
 * ज्योतिष गणित: the deterministic half of jyotish.
 * Pure functions, no network, no storage. Runs in the browser and in Node.
 *
 * Positions come from astronomy-engine (MIT licence, about 1′ for the Moon and planets).
 * On top of it, our own small layer: Lahiri ayanamsa, mean Rahu and Ketu, lagna, whole-sign houses,
 * nakshatra and pada, navamsha (D9), dignity, aspects, Vimshottari dasha.
 * Every number here was checked against Swiss Ephemeris in the tests of the app this engine comes from (not included in this repository).
 *
 * Names are ids in Latin letters ("su", "mesha"); every word a person reads comes from i18n/.
 */
import * as A from "astronomy-engine";
import { segment, within, truti, msOf, cut } from "./exact.js";

export const DEG = Math.PI / 180;
/**
 * An angle brought into 0 ≤ x < 360. A value already in range comes back unchanged, bit for bit: the old form
 * ((x % 360) + 360) % 360 added 360 and took it away again, which shaved the last digits off small angles (10/3 came back
 * as 3.333333333333314) and could carry a longitude across a boundary it was sitting next to (2026-12-06).
 */
export const norm = (x) => { const r = x % 360; if (r >= 0) return r + 0; const y = r + 360; return y === 360 ? 0 : y; };

/* ---------- The grid of the sky: 12 rashis, 27 nakshatras, 108 padas ---------- */

export const RASHIS = ["mesha", "vrishabha", "mithuna", "karka", "simha", "kanya",
  "tula", "vrishchika", "dhanu", "makara", "kumbha", "meena"];

export const NAKSHATRAS = ["ashvini", "bharani", "krittika", "rohini", "mrigashira", "ardra",
  "punarvasu", "pushya", "ashlesha", "magha", "purvaphalguni", "uttaraphalguni", "hasta", "chitra",
  "svati", "vishakha", "anuradha", "jyeshtha", "mula", "purvashadha", "uttarashadha", "shravana",
  "dhanishtha", "shatabhisha", "purvabhadrapada", "uttarabhadrapada", "revati"];

/** The nine grahas, in the weekday order (Surya, Chandra, ...) then Rahu, Ketu. */
export const GRAHAS = ["su", "ch", "ma", "bu", "gu", "sk", "sa", "ra", "ke"];

const BODY = { su: A.Body.Sun, ch: A.Body.Moon, ma: A.Body.Mars, bu: A.Body.Mercury,
  gu: A.Body.Jupiter, sk: A.Body.Venus, sa: A.Body.Saturn };

/** Lord of each rashi (Mesha → Mangal ...). */
export const RASHI_LORD = ["ma", "sk", "bu", "ch", "su", "bu", "sk", "ma", "gu", "sa", "sa", "gu"];

// A nakshatra is 13°20′ (40/3°) and a pada 3°20′ (10/3°). Nothing is divided by these spans as decimals any more:
// the part a longitude falls in is found with whole numbers in exact.js (sumeet, 2026-12-06).

/* ---------- Time ---------- */

/** A JavaScript Date for a local wall-clock time at a UTC offset in hours (India: 5.5). */
export function localToDate(y, m, d, hh = 0, mm = 0, tz = 5.5) {
  return new Date(Date.UTC(y, m - 1, d, hh, mm) - tz * 3600e3);
}

/** Julian centuries from J2000.0 (TT ≈ UT here; the 70 s gap does not matter at this level). */
function centuries(date) {
  return A.MakeTime(date).tt / 36525;
}

/* ---------- Ayanamsa ---------- */

/**
 * Lahiri (Chitrapaksha) ayanamsa in degrees: the one the Indian government's panchang uses.
 * Fitted to Swiss Ephemeris SE_SIDM_LAHIRI (true, with nutation) over 1800–2200; error under 2″.
 * (The test that checks this is not included in this repository.)
 */
export function lahiri(date) {
  const T = centuries(date);
  const mean = 23.85709 + 1.396971 * T + 0.0003086 * T * T;
  return mean + nutationLongitude(T);
}

/** Nutation in longitude (degrees), the two largest terms (IAU 1980); good to about 0.5″. */
function nutationLongitude(T) {
  const om = (125.04452 - 1934.136261 * T) * DEG;
  const ls = (280.4665 + 36000.7698 * T) * DEG;
  const lm = (218.3165 + 481267.8813 * T) * DEG;
  return (-17.2 * Math.sin(om) - 1.32 * Math.sin(2 * ls) - 0.23 * Math.sin(2 * lm) + 0.21 * Math.sin(2 * om)) / 3600;
}

/* ---------- Where each graha is ---------- */

/** Tropical (sayana) apparent ecliptic longitude of date, in degrees. */
function tropical(id, date) {
  if (id === "ra") return meanNode(date);
  if (id === "ke") return norm(meanNode(date) + 180);
  const v = A.GeoVector(BODY[id], date, true);
  return norm(A.Ecliptic(v).elon);
}

/** Mean lunar node (Rahu), Meeus 47.7; the usual choice of Indian panchangs. */
function meanNode(date) {
  const T = centuries(date);
  return norm(125.0445479 - 1934.1362891 * T + 0.0020754 * T * T + (T * T * T) / 467441);
}

/** Sidereal (nirayana) longitude of a graha, degrees 0–360. */
export function sidereal(id, date, ayan = lahiri(date)) {
  return norm(tropical(id, date) - ayan);
}

/** Degrees per day; negative means vakri (retrograde). Rahu and Ketu are always vakri (mean node). */
export function speed(id, date) {
  const h = 0.5; // days
  const a = tropical(id, new Date(+date - h * 864e5));
  const b = tropical(id, new Date(+date + h * 864e5));
  let d = b - a;
  if (d > 180) d -= 360;
  if (d < -180) d += 360;
  return d / (2 * h);
}

/** Everything about one sidereal longitude: rashi, degree in rashi, nakshatra, pada, navamsha. */
export function place(lon) {
  lon = norm(lon);
  const p = segment(lon, 108); // the pada, 0–107, exact; rashi, nakshatra, pada and navamsha all follow from this one number
  const rashi = Math.floor(p / 9);
  const nak = Math.floor(p / 4);
  const pada = (p % 4) + 1;
  return {
    lon,
    rashi, // 0 = Mesha
    deg: lon - rashi * 30, // degrees inside the rashi
    nakshatra: nak, // 0 = Ashvini
    pada, // 1–4
    nakLord: DASHA_ORDER[nak % 9],
    navamsha: p % 12, // D9 rashi: one pada is one navamsha
  };
}

/* ---------- Lagna ---------- */

/**
 * The lagna (ascendant): the sidereal longitude rising on the eastern horizon.
 * lat, lon in degrees (east positive).
 */
export function lagna(date, lat, lon, ayan = lahiri(date)) {
  const gast = A.SiderealTime(date); // hours
  const ramc = norm(gast * 15 + lon) * DEG;
  const eps = A.e_tilt(A.MakeTime(date)).tobl * DEG; // true obliquity
  const phi = lat * DEG;
  const asc = Math.atan2(Math.cos(ramc), -(Math.sin(ramc) * Math.cos(eps) + Math.tan(phi) * Math.sin(eps)));
  return norm(asc / DEG - ayan);
}

/**
 * The meridian (madhya lagna, MC): the sidereal longitude culminating overhead (the 10th bhava madhya).
 * Spherical astronomy: tan(MC) = tan(RAMC) / cos(ε).
 */
export function meridian(date, lon, ayan = lahiri(date)) {
  const ramc = norm(A.SiderealTime(date) * 15 + lon) * DEG;
  const eps = A.e_tilt(A.MakeTime(date)).tobl * DEG;
  const mc = Math.atan2(Math.sin(ramc), Math.cos(ramc) * Math.cos(eps));
  return norm(mc / DEG - ayan);
}

/**
 * Bhava spashta (BPHS ch. 7, "भावस्पष्टाध्याय"; the method later known as Shripati's).
 * The lagna is the middle (madhya) of the 1st bhava and the meridian the middle of the 10th. Each quarter between
 * them is cut into three equal parts for the madhyas of the bhavas inside it; the opposite bhavas are 180° away.
 * A bhava's start (sandhi) is halfway between its madhya and the one before.
 * Returns madhya[0..11] and sandhi[0..11] (sandhi[i] is where bhava i+1 begins).
 */
export function bhavas(asc, mc) {
  const madhya = new Array(12);
  madhya[0] = norm(asc);
  madhya[9] = norm(mc);
  madhya[6] = norm(asc + 180);
  madhya[3] = norm(mc + 180);
  const fill = (from, to, i0) => { // the two madhyas between quarter points `from` (i0) and `to` (i0 + 3)
    const span = norm(to - from);
    madhya[(i0 + 1) % 12] = norm(from + span / 3);
    madhya[(i0 + 2) % 12] = norm(from + (2 * span) / 3);
  };
  fill(madhya[0], madhya[3], 0);
  fill(madhya[3], madhya[6], 3);
  fill(madhya[6], madhya[9], 6);
  fill(madhya[9], madhya[0], 9);
  const sandhi = madhya.map((m, i) => { const prev = madhya[(i + 11) % 12]; return norm(prev + norm(m - prev) / 2); });
  return { madhya, sandhi };
}

/** Which bhava (1–12) a longitude falls in, by the sandhis (the bhava chalit). */
export function bhavaOf(lon, sandhi) {
  for (let i = 0; i < 12; i++) {
    const a = sandhi[i], b = sandhi[(i + 1) % 12];
    if (norm(lon - a) < norm(b - a)) return i + 1;
  }
  return 1;
}

/* ---------- Dignity, friendship, aspects (BPHS, chapter on graha nature; checked by a jyotishi) ---------- */

// The tables live in the rules engine (rules/dignity.js, 2026-12-05); re-exported here so nothing else changes.
import { UCCHA, MOOLATRIKONA, MAITRI } from "./rules/dignity.js";
export { UCCHA, MOOLATRIKONA, MAITRI };

/** "uccha" | "moolatrikona" | "swa" | "mitra" | "sama" | "shatru" | "neecha" */
export function dignity(id, lon) {
  const p = place(lon);
  const u = UCCHA[id];
  const m0 = MOOLATRIKONA[id];
  // Where the exaltation rashi is also the moolatrikona rashi (Chandra, Budha), exaltation holds only below the
  // moolatrikona's first degree (BPHS 3.49–3.54).
  if (u && p.rashi === u[0] && !(m0 && m0[0] === u[0] && p.deg >= m0[1])) return "uccha";
  if (u && p.rashi === (u[0] + 6) % 12) return "neecha";
  if (id === "ra" || id === "ke") return "sama";
  const m = MOOLATRIKONA[id];
  if (m && p.rashi === m[0] && p.deg >= m[1] && p.deg < m[2]) return "moolatrikona";
  const lord = RASHI_LORD[p.rashi];
  if (lord === id) return "swa";
  const r = MAITRI[id];
  if (r.f.includes(lord)) return "mitra";
  if (r.e.includes(lord)) return "shatru";
  return "sama";
}

/**
 * Tatkalika (temporary) friendship, BPHS 3.56–3.57: grahas in the 2nd, 3rd, 4th, 10th, 11th and 12th from a graha
 * are its friends for this chart; the rest are its enemies. `rashis` maps graha id to rashi index.
 */
export function tatkalika(id, other, rashis) {
  const n = ((rashis[other] - rashis[id] + 12) % 12) + 1;
  return [2, 3, 4, 10, 11, 12].includes(n) ? "f" : "e";
}

/** Naisargika relation as "f" | "s" | "e". Rahu and Ketu are not in the BPHS table; they are treated as neutral. */
export function naisargika(id, other) {
  const r = MAITRI[id];
  if (!r) return "s";
  return r.f.includes(other) ? "f" : r.e.includes(other) ? "e" : "s";
}

/**
 * Panchadha (five-fold) friendship, BPHS 3.58–3.59: natural and temporary together.
 * friend+friend = adhimitra, neutral+friend = mitra, friend+enemy or enemy+friend = sama,
 * neutral+enemy = shatru, enemy+enemy = adhishatru.
 */
export function panchadha(id, other, rashis) {
  const n = naisargika(id, other), t = tatkalika(id, other, rashis);
  if (n === "f" && t === "f") return "adhimitra";
  if (n === "s" && t === "f") return "mitra";
  if (n === "e" && t === "e") return "adhishatru";
  if (n === "s" && t === "e") return "shatru";
  return "sama";
}

/** The whole five-fold table for a chart: table[a][b] is how a sees b. */
export function friendshipTable(c) {
  const rashis = Object.fromEntries(GRAHAS.map((g) => [g, c.grahas[g].rashi]));
  const seven = ["su", "ch", "ma", "bu", "gu", "sk", "sa"];
  const t = {};
  for (const a of seven) {
    t[a] = {};
    for (const b of seven) if (a !== b) t[a][b] = { naisargika: naisargika(a, b), tatkalika: tatkalika(a, b, rashis), panchadha: panchadha(a, b, rashis) };
  }
  return t;
}

/** Degrees from the Sun within which a graha is asta (combust); [direct, retrograde]. */
const ASTA = { ch: [12, 12], ma: [17, 17], bu: [14, 12], gu: [11, 11], sk: [10, 8], sa: [15, 15] };

/**
 * Houses a graha aspects in full, counted from its own house (1 = itself). BPHS 26.2–26.5: every graha looks at
 * the 7th; Shani also at the 3rd and 10th, Guru at the 5th and 9th, Mangal at the 4th and 8th.
 * Rahu and Ketu: BPHS 26 gives them no special aspect, so only the 7th (fixed 2026-12-04: they had 5/7/9 before).
 */
export const DRISHTI = { su: [7], ch: [7], bu: [7], sk: [7], ma: [4, 7, 8], gu: [5, 7, 9], sa: [3, 7, 10],
  ra: [7], ke: [7] };

/* ---------- The birth chart ---------- */

/**
 * The whole chart for a moment and a place.
 * Returns lagna, every graha (place, house from lagna and from the Moon, dignity, vakri, asta),
 * the houses (rashi, lord, occupants, aspects) and the D9 chart.
 */
export function chart(date, lat, lon, opts = {}) {
  const ayan = lahiri(date);
  // Without a birth time there is no lagna: the houses are then counted from the Moon (opts.fromMoon).
  const lg = place(opts.fromMoon ? sidereal("ch", date, ayan) : lagna(date, lat, lon, ayan));
  const sunLon = sidereal("su", date, ayan);
  const grahas = {};
  for (const id of GRAHAS) {
    const L = sidereal(id, date, ayan);
    const p = place(L);
    const sp = speed(id, date);
    const vakri = id === "ra" || id === "ke" ? true : sp < 0;
    let asta = false;
    if (ASTA[id]) {
      let d = Math.abs(L - sunLon);
      if (d > 180) d = 360 - d;
      asta = d < ASTA[id][vakri ? 1 : 0];
    }
    grahas[id] = { ...p, speed: sp, vakri, asta, dignity: dignity(id, L) };
  }
  const moonRashi = grahas.ch.rashi;
  for (const id of GRAHAS) {
    grahas[id].house = ((grahas[id].rashi - lg.rashi + 12) % 12) + 1; // whole-sign, from lagna
    grahas[id].houseFromMoon = ((grahas[id].rashi - moonRashi + 12) % 12) + 1;
  }
  const houses = [];
  for (let h = 1; h <= 12; h++) {
    const rashi = (lg.rashi + h - 1) % 12;
    houses.push({ house: h, rashi, lord: RASHI_LORD[rashi], occupants: [], aspectedBy: [] });
  }
  for (const id of GRAHAS) {
    houses[grahas[id].house - 1].occupants.push(id);
    for (const n of DRISHTI[id]) {
      if (n === 1) continue;
      houses[(grahas[id].house - 1 + n - 1) % 12].aspectedBy.push(id);
    }
  }
  for (const h of houses) h.lordHouse = grahas[h.lord].house;
  // Bhava chalit: only with a birth time. Without it the houses stay whole rashis counted from the Moon.
  let bhava = null;
  if (!opts.fromMoon) {
    const mc = meridian(date, lon, ayan);
    bhava = { mc, ...bhavas(lg.lon, mc) };
    for (const id of GRAHAS) grahas[id].chalit = bhavaOf(grahas[id].lon, bhava.sandhi);
  } else for (const id of GRAHAS) grahas[id].chalit = grahas[id].house;
  return { date: new Date(+date), lat, lon, ayanamsa: ayan, lagna: lg, fromMoon: !!opts.fromMoon, grahas, houses, bhava };
}

/* ---------- Vimshottari dasha ---------- */

export const DASHA_ORDER = ["ke", "sk", "su", "ch", "ma", "ra", "gu", "sa", "bu"];
export const DASHA_YEARS = { ke: 7, sk: 20, su: 6, ch: 10, ma: 7, ra: 18, gu: 16, sa: 19, bu: 17 };
const YEAR_MS = 365.2425 * 864e5; // the civil year; some use 365.25 or 360 (see design/tradeoffs.md)
/** The same civil year in whole truti: 365.2425 × 2,916,000,000 (= 3,652,425 × 291,600). */
export const YEAR_TRUTI = 1065047130000;

/**
 * Vimshottari maha dashas (and their antar dashas) from birth, for `years` years.
 * Starts from the lord of the Moon's nakshatra, minus the part of it the Moon had already crossed.
 */
export function vimshottari(birthDate, moonLon, years = 120) {
  const nak = segment(norm(moonLon), 27); // exact (exact.js)
  const crossed = within(norm(moonLon), 27); // the part of the nakshatra already crossed, 0 ≤ crossed < 1
  let i = nak % 9;
  const first = DASHA_ORDER[i];
  // The first dasha began before birth, at (crossed × its length) earlier.
  // Time is counted in whole truti (exact.js, 2026-12-06). Every boundary is start + floor(length × years so far / 120),
  // so the nine antars fill their maha and the nine pratyantars fill their antar exactly, with nothing carried over.
  const at = (t) => new Date(msOf(t));
  const birth = truti(+birthDate);
  let start = birth - Math.round(crossed * DASHA_YEARS[first] * YEAR_TRUTI);
  const end = birth + Math.round(years * YEAR_TRUTI);
  const out = [];
  while (start < end) {
    const lord = DASHA_ORDER[i % 9];
    const len = DASHA_YEARS[lord] * YEAR_TRUTI;
    const maha = { lord, start: at(start), end: at(start + len), antar: [] };
    let ca = 0; // years of the 120 already given to the earlier antars
    for (let k = 0; k < 9; k++) {
      const al = DASHA_ORDER[(i + k) % 9];
      const s = start + cut(len, ca, 120), e = start + cut(len, ca + DASHA_YEARS[al], 120);
      // Pratyantar dasha (BPHS 53): the antar cut again in the same order, from the antar's own lord.
      const pratyantar = [];
      const ai = DASHA_ORDER.indexOf(al);
      let cp = 0;
      for (let j = 0; j < 9; j++) {
        const pl = DASHA_ORDER[(ai + j) % 9];
        pratyantar.push({ lord: pl, start: at(s + cut(e - s, cp, 120)), end: at(s + cut(e - s, cp + DASHA_YEARS[pl], 120)) });
        cp += DASHA_YEARS[pl];
      }
      maha.antar.push({ lord: al, start: at(s), end: at(e), pratyantar });
      ca += DASHA_YEARS[al];
    }
    out.push(maha);
    start += len;
    i++;
  }
  return out;
}

/** The maha and antar dasha running at a date. */
export function dashaAt(dashas, date) {
  const t = +date;
  const maha = dashas.find((d) => t >= +d.start && t < +d.end);
  if (!maha) return null;
  const antar = maha.antar.find((d) => t >= +d.start && t < +d.end);
  const pratyantar = antar && antar.pratyantar ? antar.pratyantar.find((d) => t >= +d.start && t < +d.end) : null;
  return { maha, antar, pratyantar };
}
