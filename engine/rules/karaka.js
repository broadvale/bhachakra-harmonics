/* कारक: the natural significator of each house (sthira karaka) and the Jaimini chara karakas' houses. */
import { src } from "./common.js";
export const HOUSE_KARAKA = { 1: "su", 2: "gu", 3: "ma", 4: "ch", 5: "gu", 6: "ma", 7: "sk", 8: "sa", 9: "gu", 10: "bu", 11: "gu", 12: "sa" };
export const KARAKA_HOUSE = { AK: 1, AmK: 10, BK: 3, MK: 4, PK: 5, GK: 6, DK: 7 };
export const KARAKA_RULES = [
  ...Object.entries(HOUSE_KARAKA).map(([h, g]) => ({ id: `karaka.house.${h}`, category: "karaka", house: +h, graha: g, houses: [+h], polarity: "neutral",
    source: src("बृहत् पाराशर होरा शास्त्र", "स्थिर कारक (संक्षिप्त)"),
    name: { sa: `${h} भावस्य कारकः`, hi: `भाव ${h} का कारक`, en: `Karaka of house ${h}` }, meaning: { sa: `कारकः: ${g}`, hi: `कारक ग्रह: ${g}`, en: `Its karaka: ${g}` } })),
  ...Object.entries(KARAKA_HOUSE).map(([k, h]) => ({ id: `karaka.jaimini.${k}`, category: "karaka", karaka: k, house: h, houses: [h], polarity: "neutral",
    source: src("जैमिनि उपदेश सूत्र", "अध्याय १ (चर कारक)"),
    name: { sa: `चरकारकः ${k}`, hi: `चर कारक ${k}`, en: `Chara karaka ${k}` }, meaning: { sa: `भावः ${h}`, hi: `भाव ${h} से जुड़ा`, en: `Linked to house ${h}` } })),
];
