// Example 2: a divisional chart as "angle × n" on the same circle.
// Run: node examples/02-varga-as-angle-times-n.mjs
//
// For D1, D7, D9, D16, D20 and D27 the varga sign of a longitude is simply the sign of
// (longitude × n) mod 360°. The other classical vargas are NOT of this form (see
// harmonics/structure.mjs for the full list and the reason for each).
import { varga } from "../engine/varga.js";

const RASHI = ["Mesha", "Vrishabha", "Mithuna", "Karka", "Simha", "Kanya", "Tula", "Vrishchika", "Dhanu", "Makara", "Kumbha", "Meena"];
// Longitudes are given in whole arc-minutes (kala) so that the arithmetic stays in integers.
const examples = [["12°20′ Mesha", 12 * 60 + 20], ["3°45′ Simha", (120 + 3) * 60 + 45], ["27°10′ Makara", (270 + 27) * 60 + 10]];

for (const n of [9, 7, 3]) {
  console.log(`\nD${n}`);
  for (const [name, kala] of examples) {
    const classical = varga(n, kala / 60);                    // engine: the rule as the texts state it
    const harmonic = Math.floor((kala * n) / 1800) % 12;      // sign of (angle × n): 1800 kala = one sign
    console.log(`  ${name.padEnd(14)} classical: ${RASHI[classical].padEnd(11)} angle×${n}: ${RASHI[harmonic].padEnd(11)} ${classical === harmonic ? "same" : "different"}`);
  }
}
console.log("\nD9 and D7 agree everywhere; D3 does not, because the drekkana jumps by the 5th sign instead of the next one.");
