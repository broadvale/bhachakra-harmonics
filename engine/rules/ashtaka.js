/* अष्टकवर्ग: how many bindus a house's rashi has in the sarvashtakavarga, as a lean (ashtaka.js savLean reads this). */
import { src, STATUS } from "./common.js";
const S = src("बृहत् पाराशर होरा शास्त्र", "अष्टकवर्ग अध्याय (६६ से)", { status: STATUS.check, note: "28 is the average (337/12); the cut-offs 30, 28, 25 and 21 are the app's" });
const R = (key, min, v, s, polarity, name, meaning) => ({ id: `ashtaka.${key}`, key, category: "ashtaka", min, v, s, polarity, name, meaning, source: S, houses: [] });
export const SAV_RULES = [
  R("strong", 30, 1, 0.8, "supportive", { sa: "बहुबिन्दुः भावः", hi: "भाव में बहुत बिंदु", en: "Many bindus" },
    { sa: "३० वा अधिकाः बिन्दवः: अयं भावः सुपोषितः।", hi: "३० या अधिक बिंदु: यह भाव अच्छी तरह पोषित है।", en: "30 or more bindus: this house is well nourished." }),
  R("good", 28, 1, 0.5, "supportive", { sa: "सुबिन्दुः भावः", hi: "भाव में अच्छे बिंदु", en: "Good bindus" },
    { sa: "२८–२९ बिन्दवः: सरासरीतः अधिकम्।", hi: "२८–२९ बिंदु: औसत से ऊपर।", en: "28–29 bindus: above the average." }),
  R("mid", 25, 0, 0.4, "neutral", { sa: "मध्यबिन्दुः भावः", hi: "भाव में मध्यम बिंदु", en: "Middling bindus" },
    { sa: "२५–२७ बिन्दवः: सामान्यम्।", hi: "२५–२७ बिंदु: सामान्य।", en: "25–27 bindus: ordinary." }),
  R("low", 22, -1, 0.5, "needs-care", { sa: "अल्पबिन्दुः भावः", hi: "भाव में कम बिंदु", en: "Fewer bindus" },
    { sa: "२२–२४ बिन्दवः: भावः औसतात् न्यूनः।", hi: "२२–२४ बिंदु: भाव औसत से कम बलवान।", en: "22–24 bindus: the house is below average in strength." }),
  R("very_low", -Infinity, -1, 0.8, "needs-care", { sa: "अत्यल्पबिन्दुः भावः", hi: "भाव में बहुत कम बिंदु", en: "Few bindus" },
    { sa: "२१ वा न्यूनाः: अत्र मन्दगत्या चलतु।", hi: "२१ या कम बिंदु: यहाँ धीमे और सँभलकर चलें।", en: "21 or fewer: go slowly and gently here." }),
];
/** The level for a bindu count (first rule whose minimum is met). */
export const savRule = (b) => SAV_RULES.find((r) => b >= r.min);
