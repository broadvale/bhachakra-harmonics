// भाग 2: हर "संबंध वाला" नियम = 12 के वृत्त पर एक तालिका जो केवल अंतर (कौन-सा भाव) देखती है = हार्मोनिक पर एक छलनी.
// यहाँ वे तालिकाएँ हार्मोनिक रूप में रखी हैं (zeta.mjs, सटीक) और पुराने कोड (reference/) के उत्तरों से मिलाई गई हैं.  चलाएँ: node harmonics/rules.mjs
import { readFileSync } from "node:fs";
import { GRAHAS, DRISHTI, RASHI_LORD, UCCHA, dashaAt, sidereal, place } from "../engine/jyotish.js";
import { BAV, SEVEN, GIVERS } from "../engine/ashtaka.js";
import { GOCHAR_GOOD, VEDHA, NO_VEDHA } from "../engine/rules/gochar.js";
import { AX4, PHALA } from "../reference/chitta-grid/model4.mjs";
import { raw5 } from "../reference/chitta-grid/model5.mjs";
import { raw6, bindus, ADHIKA } from "../reference/chitta-grid/model6.mjs";
import { natal, multiply } from "../reference/events/mult.mjs";
import { kernel, kernel2, used, minM, isReal, isZero } from "./zeta.mjs";
const tab = (f) => Array.from({ length: 12 }, (_, d) => f(d)), m12 = (x) => ((x % 12) + 12) % 12;
// ---- तालिकाएँ (kernel): d = अंतर (0 = वही राशि, 6 = सातवीं) ----
const DELTA = kernel(tab((d) => +(d === 0)));
const ASP = Object.fromEntries(GRAHAS.map((g) => [g, kernel(tab((d) => +DRISHTI[g].includes(d + 1)))]));          // केवल दृष्टि
const HIT = Object.fromEntries(GRAHAS.map((g) => [g, kernel(tab((d) => +(d === 0 || DRISHTI[g].includes(d + 1))))])); // बैठा + दृष्टि
const BW = Object.fromEntries(SEVEN.map((g) => [g, Object.fromEntries(GIVERS.map((k) => [k, kernel(tab((d) => +BAV[g][k].includes(d + 1)))]))]));
const PH = GRAHAS.map((g) => AX4.map((a) => kernel(tab((d) => PHALA[g][d + 1]?.[a] ?? 0))));
const GOOD = GRAHAS.map((g) => kernel(tab((d) => +GOCHAR_GOOD[g].includes(d + 1))));
const pair = (a, b) => NO_VEDHA.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
const VB = GRAHAS.map((g) => { const b = Array(144).fill(0); for (const hg of GOCHAR_GOOD[g]) if (VEDHA[g][hg] && PHALA[g][hg]) b[(hg - 1) * 12 + VEDHA[g][hg] - 1] = 1; return kernel2(b); });
// ये दो घूमने पर नहीं टिकते: राशि-चक्र की अपनी, जड़ी हुई तालिकाएँ
const LORD = Object.fromEntries(GRAHAS.map((g) => [g, kernel(tab((r) => +(RASHI_LORD[r] === g)))]));
const UN = Object.fromEntries(SEVEN.map((g) => [g, kernel(tab((r) => (r === UCCHA[g][0] ? 1 : r === (UCCHA[g][0] + 6) % 12 ? -1 : 0)))]));

// ---- (क) कितने हार्मोनिक ----
const row = (nm, K) => console.log(`${nm} | काम में आए हार्मोनिक m = ${used(K.h).join(",")} | शीशे जैसा (आगे-पीछे एक) ${K.h.every(isReal) ? "हाँ" : "नहीं"} | गोल करके पूरा लौटाने को चाहिए 0…${minM(K.c)}`);
console.log("(क) दृष्टि"); row("बैठा + सातवीं दृष्टि", HIT.su); row("बैठा + मंगल", HIT.ma); row("बैठा + गुरु", HIT.gu); row("बैठा + शनि", HIT.sa); row("सातवीं दृष्टि (सू चं बु शु रा के)", ASP.su); row("मंगल 4,7,8", ASP.ma); row("गुरु 5,7,9", ASP.gu); row("शनि 3,7,10", ASP.sa);
const dist = (Ks) => { const u = {}, mm = {}; for (const K of Ks) { const a = used(K.h).length, b = minM(K.c); u[a] = (u[a] || 0) + 1; mm[b] = (mm[b] || 0) + 1; } return `शून्य-नहीं हार्मोनिक की गिनती (7 में से) ${JSON.stringify(u)} | गोल करके लौटाने को M ${JSON.stringify(mm)}`; };
console.log("अष्टकवर्ग की 56 तालिकाएँ:", dist(SEVEN.flatMap((g) => GIVERS.map((k) => BW[g][k]))));
console.log("गोचर-फल (मन) की तालिकाएँ, जो ख़ाली नहीं:", dist(PH.flat().filter((K) => K.c.some(Boolean))));
console.log("गोचर के शुभ भाव, 9 ग्रह:", dist(GOOD));
console.log("वेध (दो अंतर की तालिका, 144 हार्मोनिक में से शून्य-नहीं):", GRAHAS.map((g, i) => `${g} ${VB[i].n}`).join(", "));
console.log("स्वराशि की तालिका (घूमने पर नहीं टिकती):", dist(SEVEN.map((g) => LORD[g])));
console.log("उच्च(+1)/नीच(−1): काम में आए हार्मोनिक", SEVEN.map((g) => g + " " + used(UN[g].h).join("")).join(" | "));
let mir = 0; for (let k = 1; k <= 5; k++) mir += RASHI_LORD[m12(3 - k)] === RASHI_LORD[4 + k];
console.log("स्वराशि का शीशा (कर्क|सिंह की संधि के आर-पार 5 जोड़े बराबर):", mir, "/ 5");

// ---- (ख) चित्त-ग्रिड v5, v6 हार्मोनिक रूप में ----
let seed = 7; const rnd = (n) => (seed = (seed * 1103515245 + 12345) % 2147483648) % n, rashi = (p) => (p - (p % 9)) / 9, CH = 1, GIDX = { su: 0, ch: 1, ma: 2, bu: 3, gu: 4, sk: 5, sa: 6, lg: 9 };
const gate = (g, d) => GRAHAS.every((o, k) => k === g || pair(GRAHAS[g], o) || !VB[g](d[g], d[k]));
function h5(N, T) { const d = T.map((p) => m12(rashi(p) - rashi(N[CH]))); return AX4.map((_, a) => GRAHAS.reduce((s, _g, g) => s + (gate(g, d) ? PH[g][a](d[g]) : 0), 0)); }
const hb = (N10, T) => SEVEN.map((g, i) => GIVERS.reduce((s, k) => s + BW[g][k](rashi(T[i]) - rashi(N10[GIDX[k]])), 0));
function h6(N10, T) { const d = T.map((p) => m12(rashi(p) - rashi(N10[CH]))), b = hb(N10, T);
  return AX4.map((_, a) => GRAHAS.reduce((s, _g, g) => s + (GOOD[g](d[g]) ? gate(g, d) : !(g < 7 && b[g] >= ADHIKA)) * PH[g][a](d[g]), 0)); }
let n5 = 0, b5 = 0, n6 = 0, b6 = 0, nb = 0, bb = 0;
for (let i = 0; i < 20000; i++) { const N = Array.from({ length: 10 }, () => rnd(108)), T = Array.from({ length: 9 }, () => rnd(108));
  n5++; if (h5(N, T).join() !== raw5(N.slice(0, 9), T).x.join()) b5++;
  n6++; if (h6(N, T).join() !== raw6(N, T).x.join()) b6++;
  nb++; if (hb(N, T).join() !== bindus(N, T).join()) bb++; }
console.log(`\n(ख) चित्त-ग्रिड: v5 ${n5 - b5}/${n5} | v6 ${n6 - b6}/${n6} | अष्टकवर्ग बिंदु ${nb - bb}/${nb} बराबर`);

// ---- (ग) घटना वाले 0/1 नियम (reference/events/mult.mjs) हार्मोनिक रूप में ----
const or = (...x) => +x.some(Boolean);
function hmult(n, E, t) { const Fs = n.frames(E.v), D = dashaAt(n.dashas, t), f = {}, H0 = E.H[0];
  const eff = (F, g) => (g === "ra" || g === "ke" ? [g, RASHI_LORD[F.pos[g]]] : [g]);
  const own = (F, g, h) => or(...eff(F, g).map((e) => LORD[e](F.asc + h - 1))), sit = (F, g, h) => DELTA(F.pos[g] - F.asc - h + 1), look = (F, g, h) => ASP[g](F.asc + h - 1 - F.pos[g]);
  const bhavesh = RASHI_LORD[m12(Fs.L.asc + H0 - 1)], near = [...new Set([bhavesh, ...E.K])];
  for (const [X, g] of [["MD", D.maha.lord], ["AD", D.antar.lord], ["PD", D.pratyantar?.lord]]) { const z = !g;
    f[`${X}.स्वामी`] = z ? 0 : own(Fs.L, g, H0); f[`${X}.बैठा`] = z ? 0 : sit(Fs.L, g, H0); f[`${X}.दृष्टि`] = z ? 0 : look(Fs.L, g, H0);
    f[`${X}.कारक`] = z ? 0 : +E.K.includes(g); f[`${X}.युति`] = z ? 0 : or(...near.filter((o) => o !== g).map((o) => DELTA(n.pos[o] - n.pos[g])));
    f[`${X}.गौण-भाव`] = z ? 0 : or(...E.H.slice(1).map((h) => own(Fs.L, g, h) + sit(Fs.L, g, h)));
    f[`${X}.चंद्र-से`] = z ? 0 : or(own(Fs.C, g, H0), sit(Fs.C, g, H0)); f[`${X}.वर्ग-में`] = z ? 0 : or(own(Fs.V, g, H0), sit(Fs.V, g, H0)); }
  const lk = (X) => or(f[`${X}.स्वामी`], f[`${X}.बैठा`], f[`${X}.दृष्टि`], f[`${X}.कारक`], f[`${X}.युति`]);
  f["MD+AD.जुड़े"] = lk("MD") * lk("AD"); f["AD+PD.जुड़े"] = lk("AD") * lk("PD");
  const tr = Object.fromEntries(["gu", "sa", "ra", "ke"].map((g) => [g, place(sidereal(g, t)).rashi])), pk = { ...n.pos, lg: n.c.lagna.rashi };
  for (const [g, nm] of [["gu", "गुरु"], ["sa", "शनि"]]) {
    f[`${nm}.भाव-लग्न`] = HIT[g](Fs.L.asc + H0 - 1 - tr[g]); f[`${nm}.भाव-चंद्र`] = HIT[g](Fs.C.asc + H0 - 1 - tr[g]);
    f[`${nm}.भावेश-पर`] = HIT[g](n.pos[bhavesh] - tr[g]); f[`${nm}.कारक-पर`] = or(...E.K.map((o) => HIT[g](n.pos[o] - tr[g])));
    f[`${nm}.अष्टक≥4`] = +(GIVERS.reduce((s, k) => s + BW[g][k](tr[g] - pk[k]), 0) >= 4); }
  f["गुरु+शनि.भाव"] = f["गुरु.भाव-लग्न"] * f["शनि.भाव-लग्न"];
  f["शनि.भाव-में"] = or(DELTA(tr.sa - Fs.L.asc - H0 + 1), DELTA(tr.sa - Fs.C.asc - H0 + 1));
  f["राहु-केतु.भाव"] = or(...["ra", "ke"].flatMap((x) => [DELTA(tr[x] - Fs.L.asc - H0 + 1), DELTA(tr[x] - Fs.C.asc - H0 + 1)]));
  f["राहु-केतु.भावेश/कारक"] = or(...["ra", "ke"].flatMap((x) => [bhavesh, ...E.K].map((o) => DELTA(tr[x] - n.pos[o]))));
  return f; }
const SPECS = [{ H: [7, 2, 11], K: ["sk", "gu"], v: 9 }, { H: [5, 9], K: ["gu"], v: 7 }, { H: [10, 6, 11], K: ["sa", "su", "bu"], v: 10 }, { H: [9, 10, 3], K: ["su"], v: 12 }, { H: [12, 9, 3], K: ["ra"], v: 4 }, { H: [4, 2], K: ["ch"], v: 4 }, { H: [8, 2, 7], K: ["sa"], v: 30 }];
// कुंडलियाँ: बिना किसी तर्क के चलाएँ तो बनावटी (synthetic) जन्म-क्षण, बीज से तय, हर बार वही (किसी असली व्यक्ति के नहीं).
//   node rules.mjs --charts 500            कितनी बनावटी कुंडलियाँ (पहले से तय: 300)
//   node rules.mjs --ogdb ../data/ogdb-time.csv   Open Gauquelin Database की फ़ाइल से हर 40वीं पंक्ति (लेख की 262 कुंडलियाँ; data/README.md देखें)
const arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const r01 = () => rnd(1 << 20) / (1 << 20), births = [];
if (arg("--ogdb")) { const og = readFileSync(arg("--ogdb"), "utf8").trim().split("\n"), hd = og[0].split(";"), ix = (k) => hd.indexOf(k);
  for (let i = 1; i < og.length; i += 40) { const c = og[i].split(";"); if (!c[ix("DATE-UT")]) continue; const b = new Date(c[ix("DATE-UT")].replace(" ", "T") + ":00Z"); if (isNaN(b)) continue; births.push([b, +c[ix("LAT")], -c[ix("LG")]]); } }
else { const N = +(arg("--charts") || 300), t0 = Date.UTC(1900, 0, 1), span = Date.UTC(2000, 0, 1) - t0;
  for (let i = 0; i < N; i++) births.push([new Date(t0 + Math.floor(r01() * span / 6e4) * 6e4), +(r01() * 120 - 60).toFixed(2), +(r01() * 360 - 180).toFixed(2)]); }
let charts = 0, cells = 0, bad = 0; const keys = new Set();
for (const [b, lat, lon] of births) { let n; try { n = natal(b, lat, lon); } catch { continue; } charts++;
  for (const E of SPECS) for (let j = 0; j < 12; j++) { const t = new Date(+b + (16 + r01() * 60) * 365.2425 * 864e5), A = multiply(n, E, t), B = hmult(n, E, t);
    for (const k in A) { keys.add(k); cells++; if (A[k] !== B[k]) { bad++; if (bad < 5) console.log("अंतर", k, A[k], B[k]); } } } }
console.log(`(ग) घटना-नियम (${arg("--ogdb") ? "OGDB" : "बनावटी कुंडलियाँ"}): कुंडलियाँ ${charts} | नियम ${keys.size} | जाँचे गए उत्तर ${cells} | अंतर ${bad}`);
