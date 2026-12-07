// भाग 1: एक वृत्त, कई बँटवारे. सब जाँच इंजन (engine/) के उत्तरों से.  चलाएँ: node harmonics/structure.mjs
import { varga, VARGA_NUMS } from "../engine/varga.js";
import { segment } from "../engine/exact.js";
let bad = 0; const ok = (c, msg) => { if (!c) { bad++; console.log("✗", msg); } };
// 1. 108 पाद: राशि = ⌊p/9⌋, नक्षत्र = ⌊p/4⌋, नवांश-राशि = p mod 12, नक्षत्र-स्वामी = ⌊(p mod 36)/4⌋, तत्त्व = ⌊(p mod 36)/9⌋
for (let p = 0; p < 108; p++) { const lon = ((2 * p + 1) * 5) / 3; // पाद का मध्य
  ok(segment(lon, 12) === Math.floor(p / 9), "राशि " + p); ok(segment(lon, 27) === Math.floor(p / 4), "नक्षत्र " + p); ok(varga(9, lon) === p % 12, "नवांश " + p);
  ok(Math.floor(p / 4) % 9 === Math.floor((p % 36) / 4), "स्वामी " + p); ok(Math.floor(p / 9) % 4 === Math.floor((p % 36) / 9), "तत्त्व " + p); }
const pairs = new Set(); for (let p = 0; p < 108; p++) pairs.add((p % 4) + "," + (p % 27));
console.log("108 पाद: राशि, नक्षत्र, नवांश, स्वामी, तत्त्व के सूत्र", bad ? "ग़लत" : "सही (108/108)", "| (p mod 4, p mod 27) के अलग जोड़े:", pairs.size);
// 2. सोलह वर्ग: क्या D-n = कोण × n ?  हर आधी कला पर (21,600 बिंदु) इंजन से मिलान; पूर्णांक कला में: सादा = ⌊(2K+1)·n/3600⌋ mod 12
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
console.log("\nवर्ग | सादा गुणा (कोण×n)? | वृत्त का कितना भाग सादे गुणे से मिलता है | रूप");
for (const n of VARGA_NUMS) { let same = 0; const v = Array.from({ length: 12 }, () => []);
  for (let K = 0; K < 21600; K++) { const e = varga(n, (2 * K + 1) / 120); if (e === Math.floor(((2 * K + 1) * n) / 3600) % 12) same++; }
  for (let r = 0; r < 12; r++) for (let k = 0; k < n; k++) v[r][k] = varga(n, r * 30 + ((2 * k + 1) * 15) / n);
  const start = v.map((row) => row[0]), stride = n > 1 ? (v[0][1] - v[0][0] + 12) % 12 : 0;
  const lin = v.every((row, r) => row.every((x, k) => x === (start[r] + stride * k) % 12));
  const defect = start.map((s, r) => (s - n * r + 1200) % 12); // आरंभ-राशि − (n·r): सादे गुणे से कितनी राशि हटकर शुरू होता है
  const form = same === 21600 ? "सादा" : !lin ? "असमान भाग / केवल दो राशियाँ" : stride !== 1 ? `राशि से ${stride + 1}वीं-${stride + 1}वीं राशि (कदम ${stride})` : defect.every((d, r) => d === (((1 - n) * r) % 12 + 12) % 12) ? "अपनी राशि से शुरू (कोण×n + राशि का घुमाव)" : `आरंभ राशि के प्रकार से; सादे से हटाव ${defect.join(",")}`;
  console.log(`D${n} | ${same === 21600 ? "हाँ" : "नहीं"} | ${same}/21600 | ${form}`); }
console.log(bad ? `\n${bad} जाँच ग़लत` : "\nसब जाँच सही");
