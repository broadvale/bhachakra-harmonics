// Example 1: one classical rule as a filter on the 12 harmonics of the circle.
// Run: node examples/01-drishti-as-harmonics.mjs
//
// Mars aspects the 4th, 7th and 8th sign from itself (BPHS). As a table over the
// difference d = (target sign − Mars's sign) mod 12 that is a row of twelve 0/1 numbers.
// Its discrete Fourier transform gives 12 harmonic coefficients; each is an exact number
// a0 + a1·ω + a2·ω² + a3·ω³ with ω = e^(2πi/12), kept as four integers (no decimals).
import { DRISHTI } from "../engine/jyotish.js";
import { dft, at, used, isReal } from "../harmonics/zeta.mjs";

const table = Array.from({ length: 12 }, (_, d) => +DRISHTI.ma.includes(d + 1));
console.log("Mars aspect table over d = 0…11:", table.join(" "));

const h = dft(table);
console.log("\nHarmonic m | coefficient [a0, a1, a2, a3]  (value = a0 + a1·ω + a2·ω² + a3·ω³)");
h.forEach((c, m) => console.log(String(m).padStart(10), "|", JSON.stringify(c)));
console.log("\nNon-zero harmonics among m = 0…6:", used(h).join(", "));
console.log("Mirror-symmetric (all coefficients real)?", h.every(isReal) ? "yes" : "no, Mars's aspects are one-sided");

// Going back from the harmonics returns the same integers, exactly.
const back = Array.from({ length: 12 }, (_, d) => at(h, d));
console.log("\nRebuilt from harmonics:         ", back.join(" "));
console.log("Identical to the classical table?", back.join() === table.join() ? "yes" : "NO");
