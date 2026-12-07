// Example 3: ashtakavarga bindus as a sum of harmonic filters.
// Run: node examples/03-ashtakavarga-bindus.mjs
//
// Classical form: a graha gets one bindu in a sign for every giver (seven grahas + lagna)
// from which that sign is in one of the listed houses (BPHS ashtakavarga chapter).
// Harmonic form: each (graha, giver) list is a 0/1 table over the difference of signs,
// stored by its 12 harmonics; bindus = Σ over givers of table(sign − giver's sign).
// The chart below is a made-up moment and place, not a real person's birth.
import { chart, GRAHAS } from "../engine/jyotish.js";
import { ashtakavarga, BAV, SEVEN, GIVERS } from "../engine/ashtaka.js";
import { kernel } from "../harmonics/zeta.mjs";

const c = chart(new Date("1975-03-21T06:30:00Z"), 25.0, 80.0);
const pos = Object.fromEntries(GRAHAS.map((g) => [g, c.grahas[g].rashi])); pos.lg = c.lagna.rashi;

const K = Object.fromEntries(SEVEN.map((g) => [g, Object.fromEntries(GIVERS.map((k) =>
  [k, kernel(Array.from({ length: 12 }, (_, d) => +BAV[g][k].includes(d + 1)))]))]));

const classical = ashtakavarga(c).bav;
let differences = 0;
console.log("graha | bindus in the 12 signs, Mesha … Meena (harmonic form) | same as classical?");
for (const g of SEVEN) {
  const row = Array.from({ length: 12 }, (_, r) => GIVERS.reduce((s, k) => s + K[g][k](r - pos[k]), 0));
  const same = row.every((v, r) => v === classical[g][r]); if (!same) differences++;
  console.log(`${g.padEnd(5)} | ${row.join(" ")} | ${same ? "yes" : "NO"}`);
}
console.log(differences ? `\n${differences} rows differ` : "\nAll seven rows identical.");
