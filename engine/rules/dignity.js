/*
 * उच्च, नीच, मूलत्रिकोण, स्वराशि, मैत्री: the dignity tables (moved here from jyotish.js on 2026-12-05; jyotish.js
 * re-exports them, and its dignity() reads them, so every output stays the same).
 */
import { src, STATUS, RASHI_LORD, tri, gName, rName } from "./common.js";

/** Exaltation rashi and deepest degree. Rahu/Ketu: the common Parashari view (Vrishabha/Vrishchika). */
export const UCCHA = { su: [0, 10], ch: [1, 3], ma: [9, 28], bu: [5, 15], gu: [3, 5], sk: [11, 27], sa: [6, 20],
  ra: [1, 20], ke: [7, 20] };
/**
 * Moolatrikona rashi and degree range (BPHS 3.49–3.54).
 * Chandra: exalted up to 3° of Vrishabha, moolatrikona after 3° (fixed 2026-12-04: it started at 4° before).
 * Budha: exalted up to 15° of Kanya, moolatrikona 15°–20°, own after that.
 */
export const MOOLATRIKONA = { su: [4, 0, 20], ch: [1, 3, 30], ma: [0, 0, 12], bu: [5, 15, 20], gu: [8, 0, 10],
  sk: [6, 0, 15], sa: [10, 0, 20] };
/** Natural friends (f), neutrals (s), enemies (e) of each graha (naisargika maitri, BPHS ch. 3). */
export const MAITRI = {
  su: { f: ["ch", "ma", "gu"], s: ["bu"], e: ["sk", "sa"] },
  ch: { f: ["su", "bu"], s: ["ma", "gu", "sk", "sa"], e: [] },
  ma: { f: ["su", "ch", "gu"], s: ["sk", "sa"], e: ["bu"] },
  bu: { f: ["su", "sk"], s: ["ma", "gu", "sa"], e: ["ch"] },
  gu: { f: ["su", "ch", "ma"], s: ["sa"], e: ["bu", "sk"] },
  sk: { f: ["bu", "sa"], s: ["ma", "gu"], e: ["su", "ch"] },
  sa: { f: ["bu", "sk"], s: ["gu"], e: ["su", "ch", "ma"] },
};

// Brihat Jataka 1.13 (Varahamihira): the exaltation rashis of the Sun and the others, their deepest degrees, and that
// the seventh rashi from each is its debilitation.
const BJ_1_13 = "अजवृषभमृगाङ्गनाकुलीरा झषवणिजौ च दिवाकरादितुङ्गाः। दशशिखिमनुयुक्तिथीन्द्रियांशैस्त्रिनवकविंशतिभिश्च तेऽस्तनीचाः॥";
const ucchaSrc = (g) => (g === "ra" || g === "ke"
  ? src("बृहत् पाराशर होरा शास्त्र", null, { status: STATUS.check, note: "Rahu/Ketu exaltation differs between texts; the app uses Vrishabha/Vrishchika." })
  : src("बृहज्जातक (वराहमिहिर)", "अध्याय १", { verse: "1.13", shloka: BJ_1_13 }));

const T = {
  uccha: { name: { sa: "{g} उच्चः", hi: "{g} उच्च", en: "{g} exalted" }, polarity: "supportive",
    meaning: { sa: "{g} उच्चस्थः: तस्य गुणाः बलवन्तः स्थिराः च।", hi: "{g} उच्च का है: इसके गुण बलवान और स्थिर माने जाते हैं।", en: "{g} is exalted: its gifts come easily and steadily." } },
  neecha: { name: { sa: "{g} नीचः", hi: "{g} नीच", en: "{g} in neecha" }, polarity: "needs-care",
    meaning: { sa: "{g} नीचराशौ: तस्य बलं न्यूनम्।", hi: "{g} नीच राशि में है: इसका बल कम माना जाता है।", en: "{g} is in its neecha sign: its strength is held to be low." } },
  moolatrikona: { name: { sa: "{g} मूलत्रिकोणे", hi: "{g} मूलत्रिकोण में", en: "{g} in moolatrikona" }, polarity: "supportive",
    meaning: { sa: "{g} मूलत्रिकोणे: स्वकार्ये सुस्थिरः।", hi: "{g} मूलत्रिकोण में है: अपने काम में सधा रहता है।", en: "{g} is in its moolatrikona: it works with purpose." } },
  swa: { name: { sa: "{g} स्वराशौ", hi: "{g} स्वराशि में", en: "{g} in its own sign" }, polarity: "supportive",
    meaning: { sa: "{g} स्वराशौ: स्वगृहे स्वफलं मुक्तं ददाति।", hi: "{g} स्वराशि में है: अपने घर में अपने फल खुलकर देता है।", en: "{g} is in its own sign: at home, it gives its results freely." } },
};
const make = (g, state, data, source) => ({ id: `dignity.${state}.${g}`, category: "dignity", graha: g, state, ...data,
  name: tri(T[state].name, { g: gName(g) }), meaning: tri(T[state].meaning, { g: gName(g) }), polarity: T[state].polarity, houses: [], source });

export const DIGNITY_RULES = [
  ...Object.entries(UCCHA).map(([g, [r, deg]]) => make(g, "uccha", { rashi: r, deg }, ucchaSrc(g))),
  ...Object.entries(UCCHA).map(([g, [r]]) => make(g, "neecha", { rashi: (r + 6) % 12 }, ucchaSrc(g))),
  ...Object.entries(MOOLATRIKONA).map(([g, [r, a, b]]) => make(g, "moolatrikona", { rashi: r, from: a, to: b },
    src("बृहत् पाराशर होरा शास्त्र", "अध्याय ३", { verse: "3.49–3.54" }))),
  ...["su", "ch", "ma", "bu", "gu", "sk", "sa"].map((g) => make(g, "swa", { rashis: RASHI_LORD.map((l, i) => (l === g ? i : -1)).filter((i) => i >= 0) },
    src("बृहत् पाराशर होरा शास्त्र", "अध्याय ३ (राशि-स्वामी)"))),
];
/** Natural friendship as rules (reference data; dignity() reads MAITRI). */
export const MAITRI_RULES = Object.entries(MAITRI).map(([g, m]) => ({ id: `maitri.${g}`, category: "maitri", graha: g, ...m, houses: [], polarity: "neutral",
  name: tri({ sa: "{g}: नैसर्गिकमैत्री", hi: "{g}: नैसर्गिक मैत्री", en: "{g}: natural friendships" }, { g: gName(g) }),
  meaning: tri({ sa: "मित्राणि, समाः, शत्रवः च।", hi: "किसके साथ मित्र, सम और शत्रु भाव।", en: "Which grahas are its friends, neutrals and enemies." }),
  source: src("बृहत् पाराशर होरा शास्त्र", "अध्याय ३ (नैसर्गिक मैत्री)") }));
export { rName };
