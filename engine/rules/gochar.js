/* गोचर from the birth Moon, with vedha: Phaladeepika ch. 26 (forecast.js gochar() reads these tables). */
import { src, tri, gName, GRAHA_IDS } from "./common.js";
export const GOCHAR_GOOD = {
  su: [3, 6, 10, 11], ch: [1, 3, 6, 7, 10, 11], ma: [3, 6, 11], bu: [2, 4, 6, 8, 10, 11],
  gu: [2, 5, 7, 9, 11], sk: [1, 2, 3, 4, 5, 8, 9, 11, 12], sa: [3, 6, 11], ra: [3, 6, 11], ke: [3, 6, 11],
};
/** Vedha: for each good house of a graha, the house (from the Moon) where another graha blocks it. */
export const VEDHA = {
  su: { 3: 9, 6: 12, 10: 4, 11: 5 }, ch: { 1: 5, 3: 9, 6: 12, 7: 2, 10: 4, 11: 8 }, ma: { 3: 12, 6: 9, 11: 5 },
  bu: { 2: 5, 4: 3, 6: 9, 8: 1, 10: 8, 11: 12 }, gu: { 2: 12, 5: 4, 7: 3, 9: 10, 11: 8 },
  sk: { 1: 8, 2: 7, 3: 1, 4: 10, 5: 9, 8: 5, 9: 11, 11: 6, 12: 3 }, sa: { 3: 12, 6: 9, 11: 5 }, ra: { 3: 12, 6: 9, 11: 5 }, ke: { 3: 12, 6: 9, 11: 5 },
};
export const NO_VEDHA = [["su", "sa"], ["ch", "bu"]]; // father and son: they do not block each other
const S = src("फलदीपिका", "अध्याय २६ (गोचर)");
export const GOCHAR_RULES = [
  ...GRAHA_IDS.map((g) => ({ id: `gochar.${g}`, category: "gochar", graha: g, good: GOCHAR_GOOD[g], vedha: VEDHA[g], polarity: "supportive", houses: [], source: S,
    name: tri({ sa: "{g}-गोचरः", hi: "{g} का गोचर", en: "{g}'s transit" }, { g: gName(g) }),
    meaning: tri({ sa: "{g} चन्द्रात् शुभस्थाने ({h}) गच्छति: तस्य विषयेषु साहाय्यम्।", hi: "{g} चंद्र से अच्छे भाव ({h}) में चल रहा है: इसके विषयों में साथ।", en: "{g} is moving through a good house from the Moon ({h}): support in its matters." }, { g: gName(g), h: GOCHAR_GOOD[g].join(", ") }) })),
  ...GRAHA_IDS.map((g) => ({ id: `gochar.vedha.${g}`, category: "gochar", graha: g, polarity: "neutral", houses: [], source: S,
    name: tri({ sa: "{g}-वेधः", hi: "{g} पर वेध", en: "Vedha on {g}" }, { g: gName(g) }),
    meaning: tri({ sa: "{g} शुभस्थाने, किन्तु अन्यग्रहेण वेधः: फलं मन्दम्।", hi: "{g} अच्छे भाव में है, पर दूसरा ग्रह वेध करता है: फल धीमा।", en: "{g} is in a good house, but another graha blocks it (vedha): its help is quieter." }, { g: gName(g) }) })),
  { id: "gochar.no_vedha", category: "gochar", pairs: NO_VEDHA, polarity: "neutral", houses: [], source: S,
    name: { sa: "पितापुत्रयोः वेधो नास्ति", hi: "पिता-पुत्र में वेध नहीं", en: "No vedha between father and son" },
    meaning: { sa: "सूर्यशन्योः चन्द्रबुधयोः च परस्परं वेधो नास्ति।", hi: "सूर्य-शनि और चंद्र-बुध एक-दूसरे पर वेध नहीं करते।", en: "Surya and Shani, Chandra and Budh do not block each other." } },
];
