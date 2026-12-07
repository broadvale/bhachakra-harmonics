// चित्त-ग्रिड v0 (investigation, 2026-12-06). Not part of the app.
// Natal grid N and current grid T are each 9 grahas × 108 nakshatra-padas (one pada per graha).
// State of mind = T ⊗ N through a pada-to-pada kernel, read on 6 axes (षड्रिपु and their opposites), each 0/1/2.
// WORKING ASSUMPTIONS, not shastra: the graha signatures (SIG), the receptivity weights and the kernel numbers.
// Classical parts: the 108 padas (= navamshas), the nine taras counted nakshatra to nakshatra.
import { sidereal, lahiri, GRAHAS, NAKSHATRAS } from "../../engine/jyotish.js";

import { exactPada } from "./exact.mjs"; // पाद की सीमा (10/3°) पूर्णांक भिन्न में, दशमलव में नहीं (2026-12-06)
export const AXES = ["kama", "krodha", "lobha", "moha", "mada", "matsarya"];
export const RIPU = { kama: "काम", krodha: "क्रोध", lobha: "लोभ", moha: "मोह", mada: "मद", matsarya: "मात्सर्य" };
export const GUNA = { kama: "संयम", krodha: "क्षमा", lobha: "संतोष", moha: "विवेक", mada: "विनय", matsarya: "स्नेह" };

// +: the graha provokes the ripu. −: it calms it (feeds the opposite).
export const SIG = {
  su: { krodha: 0.5, mada: 1, moha: -0.5 },
  ch: { krodha: -1, moha: 0.5, matsarya: -0.5 },
  ma: { krodha: 1, mada: 0.5, kama: 0.5 },
  bu: { moha: -1, lobha: 0.5 },
  gu: { lobha: -1, moha: -0.5, krodha: -0.5, matsarya: -0.5 },
  sk: { kama: 1, matsarya: -1, lobha: 0.5 },
  sa: { kama: -1, mada: -1, matsarya: 0.5 },
  ra: { lobha: 1, moha: 1, kama: 0.5, matsarya: 0.5 },
  ke: { kama: -0.5, lobha: -0.5, krodha: 0.5 },
};
const RECEPT = { ch: 1.0, su: 0.6, bu: 0.6, ma: 0.4, gu: 0.4, sk: 0.4, sa: 0.4, ra: 0.4, ke: 0.4 };
export const TARA = ["janma", "sampat", "vipat", "kshema", "pratyari", "sadhaka", "vadha", "mitra", "parama-mitra"];
const TARA_Q = [0, 1, -1, 1, -1, 1, -1, 1, 1];
const LAMBDA = 0.5; // weight of the birth temperament (N ⊗ N) next to the time (T ⊗ N)

/** 9 pada indices (0–107), in GRAHAS order. This IS the 9×108 grid: row g has its single 1 at column grid[g]. */
export function grid(date) {
  const ay = lahiri(date);
  return GRAHAS.map((g) => exactPada(sidereal(g, date, ay)));
}
export const padaName = (p) => `${NAKSHATRAS[p >> 2]}-${(p & 3) + 1}`;

/** Kernel: how a pada (of a moving graha) stands to a pada (of a birth graha). */
export function contact(pT, pN) {
  const tara = ((((pT >> 2) - (pN >> 2)) % 27 + 27) % 27) % 9;
  const d = ((pT - pN) % 12 + 12) % 12; // navamsha-rashi distance
  const I = pT === pN ? 1 : (pT >> 2) === (pN >> 2) ? 0.8 : d === 0 ? 0.6 : d === 4 || d === 8 || d === 6 ? 0.5 : d === 3 || d === 9 ? 0.4 : 0.2;
  return { tara, Q: TARA_Q[tara], I };
}

function pressure(A, N, skipSame) {
  const x = Object.fromEntries(AXES.map((a) => [a, 0]));
  const why = [];
  A.forEach((pT, i) => N.forEach((pN, j) => {
    if (skipSame && i === j) return;
    const gi = GRAHAS[i], gj = GRAHAS[j], c = contact(pT, pN);
    for (const a of AXES) {
      const s = SIG[gi][a]; if (!s) continue;
      const e = c.Q === 0 ? 1 : (s > 0) === (c.Q < 0) ? 1 : 0.25;
      const v = s * c.I * e * (RECEPT[gj] + 0.6 * Math.abs(SIG[gj][a] || 0));
      x[a] += v; why.push({ a, v, gi, gj, tara: TARA[c.tara], I: c.I });
    }
  }));
  return { x, why };
}

/** Raw signed pressures per axis: + is the ripu, − is its opposite. */
export function raw(N, T) {
  const b = pressure(N, N, true), t = pressure(T, N, false);
  const x = Object.fromEntries(AXES.map((a) => [a, LAMBDA * b.x[a] + t.x[a]]));
  return { x, birth: b.x, time: t.x, why: t.why };
}

/** 12 scores, each 0/1/2 (0 नहीं, 1 थोड़ा, 2 ज़्यादा), using thresholds {axis: [p10, p30, p70, p90]}. */
export function state(N, T, TH) {
  const r = raw(N, T), out = {};
  for (const a of AXES) {
    const [a1, a2, a3, a4] = TH[a], v = r.x[a];
    out[a] = { ripu: v > a4 ? 2 : v > a3 ? 1 : 0, guna: v < a1 ? 2 : v < a2 ? 1 : 0, x: +v.toFixed(2) };
  }
  return { scores: out, ...r };
}
