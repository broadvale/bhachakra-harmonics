/*
 * नियम (the rules engine), shared pieces: the rule shape, the source shape and the house groups.
 * Pure data, no imports, so the old engine files (jyotish.js, reading.js, forecast.js …) can take their tables from here
 * without a circular import.
 *
 * A rule:
 * {
 *   id: "yoga.gajakesari",                 // category.key, unique
 *   category: "yoga",                       // dignity | bhava | yoga | ashtaka | dasha | gochar | tara | panchang | muhurat | lalkitab | topic | karaka | maitri
 *   name: { sa, hi, en },                   // Sanskrit first
 *   houses: [1, 9, 10],                     // the bhavas it bears on ([] = none, or set when it fires)
 *   polarity: "supportive" | "needs-care" | "neutral",   // never fearful: a hard rule is "a time for care"
 *   meaning: { sa, hi, en },                // one short calm line
 *   source: { text, chapter, verse, shloka, status, note },  // see src() below
 *   ...the condition: data (tables) or a small pure predicate; how it is read is in that category's file.
 * }
 */

/** The status of a source. Shown to no one; kept so a jyotishi can check the rules one by one. */
export const STATUS = {
  verse: "verse", // the shloka is quoted, and we are sure of it
  cited: "cited", // the text and chapter (or prakarana) are named; the verse is not quoted yet
  check: "needs-jyotishi-check", // the text is known only in general, or the rule is condensed or an app choice
};
/** A source. text: the book; chapter: chapter or prakarana; verse: verse number(s); shloka: the original, only when sure. */
export const src = (text, chapter = null, o = {}) => ({ text, chapter, verse: o.verse || null, shloka: o.shloka || null,
  status: o.status || (o.shloka ? STATUS.verse : chapter ? STATUS.cited : STATUS.check), note: o.note || null });

export const KENDRA = [1, 4, 7, 10], TRIKONA = [1, 5, 9], DUSTHANA = [6, 8, 12], UPACHAYA = [3, 6, 10, 11];
export const BENEFIC = ["gu", "sk", "bu"]; // Moon is benefic when waxing
export const MALEFIC = ["su", "ma", "sa", "ra", "ke"];
export const NATURAL_BENEFIC = ["gu", "sk", "bu", "ch"]; // as the dasha rules count them
export const GRAHA_IDS = ["su", "ch", "ma", "bu", "gu", "sk", "sa", "ra", "ke"];
/** Rashi lords, 0 = Mesha (BPHS ch. 3). */
export const RASHI_LORD = ["ma", "sk", "bu", "ch", "su", "bu", "sk", "ma", "gu", "sa", "sa", "gu"];

/** Graha names for the rule names (Sanskrit, Hindi, English). */
export const GN = {
  sa: { su: "सूर्यः", ch: "चन्द्रः", ma: "मङ्गलः", bu: "बुधः", gu: "गुरुः", sk: "शुक्रः", sa: "शनिः", ra: "राहुः", ke: "केतुः" },
  hi: { su: "सूर्य", ch: "चंद्र", ma: "मंगल", bu: "बुध", gu: "गुरु", sk: "शुक्र", sa: "शनि", ra: "राहु", ke: "केतु" },
  en: { su: "Surya", ch: "Chandra", ma: "Mangal", bu: "Budh", gu: "Guru", sk: "Shukra", sa: "Shani", ra: "Rahu", ke: "Ketu" },
};
export const RN = {
  sa: ["मेषः", "वृषभः", "मिथुनम्", "कर्कटः", "सिंहः", "कन्या", "तुला", "वृश्चिकः", "धनुः", "मकरः", "कुम्भः", "मीनः"],
  hi: ["मेष", "वृषभ", "मिथुन", "कर्क", "सिंह", "कन्या", "तुला", "वृश्चिक", "धनु", "मकर", "कुंभ", "मीन"],
  en: ["Mesha", "Vrishabha", "Mithuna", "Karka", "Simha", "Kanya", "Tula", "Vrishchika", "Dhanu", "Makara", "Kumbha", "Meena"],
};
/** Fill {g}, {r}, {h}… in a three-language template. */
export const tri = (T, v = {}) => Object.fromEntries(["sa", "hi", "en"].map((l) => [l, T[l].replace(/\{(\w+)\}/g, (_, k) => {
  const x = v[k]; return x && typeof x === "object" ? x[l] : x ?? "";
})]));
export const gName = (g) => ({ sa: GN.sa[g], hi: GN.hi[g], en: GN.en[g] });
export const rName = (r) => ({ sa: RN.sa[r], hi: RN.hi[r], en: RN.en[r] });
