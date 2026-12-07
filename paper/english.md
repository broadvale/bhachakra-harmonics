# Chart calculation as harmonics of the zodiac circle

**Authors:** Abhinav Mishra, Sumeet Kumar, Fable 5.2, Grok Bot

**Date:** Vikram Samvat 2083, Margashirsha Krishna Chaturdashi (7 December 2026)

This is the English translation of the Sanskrit original.

## Abstract

The Parashari rules for aspect (drishti), transit (gochar), obstruction (vedha) and ashtakavarga, written in the twelve harmonics of the zodiac circle, give exactly the same answers as the classical calculation. We checked 880,320 answers of 40 rules on 262 birth charts; the number of differences is zero. Ashtakavarga bindus and two versions of our mind-state grid agree on 20,000 of 20,000 random configurations each.

This agreement is not surprising in itself, because any fixed rule table can always be written as a matrix. The subject of the paper is the structure. Relation rules depend only on the difference between signs, so they are circulant matrices and are diagonal in the twelve harmonics. The special aspects of Mars, Jupiter and Saturn do not break rotation symmetry. Only own sign, exaltation and debilitation, and the dasha years break it. Of Parashara's sixteen vargas exactly six (D1, D7, D9, D16, D20, D27) are the pure multiplication "angle × n"; ten are not. Vedha is a relation among three bodies and so is not additive. The Vimshottari dasha is exactly self-similar.

The claim is about the form of the calculation, not about whether predictions are true. Our own results on prediction tests are stated as they are in the Limits section.

## 1. Introduction

Predictive jyotish gives many of its rules as tables: which planet is favourable in which house from the Moon, which planet aspects which, which planet gives a bindu to which. In computation these tables are usually used one by one. This paper asks whether one mathematical form lies under all of them.

It does, and it is simple. The zodiac is a circle of twelve parts. A rule that looks only at the difference "how many signs from here to there" does not change when the circle is rotated. Such a rule is a circulant matrix. All circulant matrices are diagonalised by the same twelve harmonics. So aspect, transit result and ashtakavarga can all be written in one language.

What is new here and what is not has to be said plainly.

- The harmonic idea is not new. Kepler, Addey and Hamblin did it before us; Addey called the navamsha the ninth harmonic. That some vargas are "parivritti" (cyclic) vargas is also known in the Indian tradition.

- Writing a table as a matrix is not new; it is always possible.

- Our work is: (a) writing the circulant form of the classical rules in integers only, with no decimals; (b) classifying which rule keeps which symmetry and which breaks it; (c) checking every answer against the older calculation by computer.

## 2. Prior work

We build on five streams. We make no claim of priority.

| Stream | What it says | How we saw it |
|----|----|----|
| Kepler, *Harmonices Mundi*, 1619 | Aspects are harmonic divisions of the circle | From memory; book not read |
| [John Addey](https://en.wikipedia.org/wiki/John_Addey_(astrologer)), *Harmonics in Astrology*, 1976 | All astrological effects can be understood through harmonics of cosmic periods; [the navamsha is a 9th harmonic chart](https://www.augurine.com/blog/book-reviews/harmonics-in-astrology-review) | Encyclopedia page and one review read; book not read |
| David Hamblin, *Harmonic Charts*, 1983 | Practical use of harmonic charts | From memory |
| Parivritti vargas (Indian tradition) | [Saptamsha and navamsha are "parivritti or harmonic" vargas; drekkana, chaturthamsha, dvadashamsha and trimshamsha are not](https://rokkoritnikastrologer.com/the-secret-meeting-of-east-and-west-understanding-divisional-and-or-harmonic-charts-part-1/) | One article read; primary texts still to be traced |
| Circulant matrices, finite Fourier transform | A circulant matrix is diagonal in the harmonics | Standard theorem (Davis, *Circulant Matrices*, 1979) |

The classical tables come from two texts: Brihat Parashara Hora Shastra (sixteen vargas in chapter 6, ashtakavarga in chapter 66) and Phaladeepika (transit and vedha, chapter 26).

We did not find an earlier publication that writes gochar, vedha and ashtakavarga as circulant matrices. Our search was small: a few web searches in English only; Hindi and Sanskrit journals and printed books were not checked. So we do not say "nobody has done this before".

## 3. Definitions

All calculation is done in integers or fractions; no decimal number is used anywhere.

**Circle.** The zodiac is 360 degrees = 21,600 arc-minutes (kala). A sign is 1,800 kala. A nakshatra is 800 kala (40/3 degrees). A pada is 200 kala (10/3 degrees). In kala every boundary is an integer, so the thirds never need rounding.

**Padas.** The 108 padas are counted p = 0, 1, …, 107. 108 is the least common multiple of 12 and 27. Then:

```latex
\text{rashi} = \lfloor p/9 \rfloor, \qquad \text{nakshatra} = \lfloor p/4 \rfloor, \qquad \text{navamsha-rashi} = p \bmod 12
```

The nakshatra lord and the element depend only on p mod 36, so they repeat every 120 degrees. These formulas agreed with the calculation engine on 108 of 108 padas.

**Harmonic.** Take a table c\[d\] on the twelve signs, d = 0…11 (d is the sign difference; 0 = the same sign, 6 = the seventh). ω = e^(2πi/12) is a twelfth root of unity. The m-th harmonic of the table, and the way back:

```latex
\hat c[m] = \sum_{d=0}^{11} c[d]\,\omega^{-md}, \qquad c[d] = \frac{1}{12}\sum_{m=0}^{11} \hat c[m]\,\omega^{md}
```

Harmonics m and 12 − m are conjugates of each other, so only the seven with m = 0…6 are independent.

**Circulant matrix.** The matrix C\[i\]\[j\] = c\[(i − j) mod 12\] is circulant. Its eigenvectors are always those same twelve harmonics, and its eigenvalues are ĉ\[m\]. So multiplying two circulant rules is, in harmonics, just multiplying numbers.

**Integer arithmetic.** ω is never turned into a decimal. By the rule ω⁴ = ω² − 1 every number is written as a₀ + a₁ω + a₂ω² + a₃ω³ with four integers. The way back must give an integer; otherwise the calculation reports an error.

## 4. The sixteen vargas: six are pure multiplication, ten are not

Of Parashara's sixteen vargas exactly six have the form "angle × n": D1, D7, D9, D16, D20, D27. In a pure-multiplication varga the varga sign of a planet, with K = the planet's longitude in kala, is:

```latex
D_n(K) = \left\lfloor \frac{nK}{1800} \right\rfloor \bmod 12
```

Why these six? In sign r (r = 0 is Aries) the first part of the varga must fall in sign n·r mod 12, and the parts must then go forward in order. Two examples:

- Saptamsha: starts from the sign itself in odd signs and from the seventh in even signs. 7r − r = 6r; if r is an even number 6r ≡ 0, if odd 6r ≡ 6 (mod 12). The rule and the multiplication are the same thing.

- Navamsha: starts from Aries in fire signs, Capricorn in earth, Libra in air, Cancer in water. 9r mod 12 = 0, 9, 6, 3 (r = 0, 1, 2, 3). The same.

| Varga | Pure multiplication? | Form |
|----|----|----|
| D1 rashi | Yes | The angle itself |
| D2 hora | No | Only two signs |
| D3 drekkana | No | Own sign, fifth, ninth (step of 4 signs) |
| D4 chaturthamsha | No | Own sign, 4th, 7th, 10th (step of 3 signs) |
| D7 saptamsha | Yes | Angle × 7 |
| D9 navamsha | Yes | Angle × 9 |
| D10 dashamsha | No | From own sign in odd signs, from the ninth in even |
| D12 dvadashamsha | No | Starts from own sign (multiplication + a rotation by the sign) |
| D16 shodashamsha | Yes | Angle × 16 |
| D20 vimshamsha | Yes | Angle × 20 |
| D24 chaturvimshamsha | No | From Leo in odd signs, from Cancer in even |
| D27 bhamsha | Yes | Angle × 27 |
| D30 trimshamsha | No | Unequal parts |
| D40 khavedamsha | No | From Aries in odd signs, from Libra in even |
| D45 akshavedamsha | No | From Aries in movable, Leo in fixed, Sagittarius in dual signs |
| D60 shashtyamsha | No | Starts from own sign |

Check: every varga was compared with the engine's answer at 21,600 points of the circle (the middle of each arc-minute). The six agree on 21,600 of 21,600; the other ten do not.

Limit: this count follows the varga rules of chapter 6 of Brihat Parashara Hora Shastra. Other traditions build some vargas differently (for example the parivritti drekkana); there the count "six and ten" would change.

## 5. Aspect, transit and ashtakavarga are circulant matrices

Aspect, the transit result from the Moon, and ashtakavarga bindus all depend only on the sign difference; so all three are circulant matrices, diagonal in the same twelve harmonics.

**Aspect.** Whether planet g in sign a aspects sign b is decided by d = (b − a) mod 12 alone. The seventh aspect of every planet is d = 6. Mars has d = 3, 6, 7 (fourth, seventh, eighth); Jupiter d = 4, 6, 8; Saturn d = 2, 6, 9.

Two examples, in integers only:

- "Position + seventh aspect" (d = 0, 6): harmonic values ĉ\[m\] = 1 + (−1)^m. That is 2 on even harmonics and 0 on odd ones. This rule does not see the odd harmonics at all.

- "Position + Jupiter's aspects" (d = 0, 4, 6, 8): ĉ\[m\] = 4, −1, 1, 2, 1, −1, 4 (m = 0…6). All integers.

**Transit.** Phaladeepika gives a planet's transit result by its house from the natal Moon. So result = Φ_g(r_g − r_Moon); Φ_g is a table of twelve numbers, circulant.

**Ashtakavarga.** The bindus of planet g in sign r are a sum over eight givers (seven planets and the lagna):

```latex
\text{bindu}_g(r) = \sum_{k=1}^{8} B_{g,k}\big(r - r_k\big)
```

Here r_k is the natal sign of giver k and B\_{g,k} is a 0/1 table. That makes 7 × 8 = 56 circulant tables, holding 337 bindus in all. Ashtakavarga is therefore additive: each giver adds its share independently.

**Harmonics are not a compression.** This form does not make the calculation shorter. Of the 56 ashtakavarga tables, 36 use all seven harmonics (m = 0…6). The harmonic form shows the structure of a rule; it does not shrink it.

## 6. Symmetry and how it breaks

Only three things break rotation symmetry: own sign, exaltation and debilitation, and the dasha years. The special aspects and vedha do not.

Three symmetries have to be kept apart. Rotation symmetry: the answer does not change when all planets are rotated by the same number of signs. Mirror symmetry: forward and backward are alike (c\[d\] = c\[−d\]). Additivity: the result is a sum of separate shares, one per planet.

| Rule | Rotation symmetry | Mirror symmetry | Note |
|----|----|----|----|
| Seventh aspect | Keeps | Keeps |  |
| Jupiter's aspects (5, 7, 9) | Keeps | Keeps | 5 and 9 mirror each other |
| Mars's aspects (4, 7, 8) | Keeps | Breaks | 4 is there, 10 is not |
| Saturn's aspects (3, 7, 10) | Keeps | Breaks | 3 and 10 are not mirror images |
| Transit result, ashtakavarga | Keep | Depends on the table | Additive |
| Vedha | Keeps |  | Breaks additivity (section 7) |
| Own sign | Breaks | Kept on both sides of the Cancer-Leo boundary (5 of 5 pairs) | A table fixed on the zodiac |
| Exaltation and debilitation | Breaks |  | Odd harmonics only (m = 1, 3, 5) |
| Dasha years | Break |  | A table fixed on the nine lords |

At first sight the special aspects seem to break the symmetry. They do not. Wherever Mars sits, it aspects the fourth sign from itself; the rule looks only at the difference. Mars and Saturn break mirror symmetry only.

Own sign and exaltation are different. The sentence "Leo belongs to the Sun" names a sign, not a difference. These tables are like the zodiac's own chart: fixed, and changed by a rotation.

The exaltation table (+1 at the exaltation sign, −1 at the debilitation sign seven signs away) holds only odd harmonics, because ĉ\[m\] ∝ 1 − (−1)^m. "Position + seventh aspect" holds only even ones. The two are complementary.

## 7. Vedha: a relation among three bodies

Vedha keeps rotation symmetry but is not additive; it is a table of two differences and lives in 144 harmonics, not 12.

The rule (Phaladeepika, chapter 26): planet g is moving through a favourable house h from the Moon. If some other planet k stands in its vedha place v_g(h) from the Moon, the good result of g is blocked. Father and son (Sun and Saturn, Moon and Mercury) do not block each other.

Three bodies are involved: the Moon, g and k. With d_g = r_g − r_Moon and d_k = r_k − r_Moon:

```latex
\text{phala}_g = \Phi_g(d_g)\,\prod_{k \ne g}\big(1 - V_g(d_g, d_k)\big)
```

V_g is a 0/1 table of two differences (12 × 12). When everything is rotated together, d_g and d_k do not change, so rotation symmetry holds. But the result is a product, not a sum: one planet's share depends on where another stands.

Non-zero harmonics out of 144: Sun 132, Moon 144, Mars 108, Mercury 144, Jupiter 140, Venus 144, Saturn 132. Vedha is not sparse in harmonics either.

## 8. The Vimshottari dasha is self-similar

In Vimshottari every period repeats the same nine proportions inside itself; this self-similarity is exact, not approximate.

The dasha years in order: Ketu 7, Venus 20, Sun 6, Moon 10, Mars 7, Rahu 18, Jupiter 16, Saturn 19, Mercury 17. The sum is 120. For antardasha b inside mahadasha a, and pratyantar c inside that:

```latex
T_{ab} = \frac{Y_a Y_b}{120}, \qquad T_{abc} = \frac{Y_a Y_b Y_c}{120^2}, \qquad \sum_{a,b,c} Y_a Y_b Y_c = 120^3
```

So the 9³ = 729 pratyantar pieces again add up to 120 years. The order is also the same at every level: each level starts from its own lord and runs in the same cyclic order.

The dasha lord is the nakshatra index modulo 9. So across the 27 nakshatras the nine lords come three times, repeating every 120 degrees. The balance at birth is the ratio of kala elapsed in the nakshatra to 800 kala; there too the thirds stay in integers.

Check: in 720 dasha pieces from the engine, 0 depart from the proportion and 0 from the order.

## 9. Verification

The rules written in harmonic form agree with the older calculation on every answer checked; there is no difference anywhere.

| Check | Checked | Equal |
|----|----|----|
| Formulas for the 108 padas | 108 | 108 |
| Six pure-multiplication vargas, each | 21,600 points | 21,600 |
| Event rules: 262 charts × 7 topics × 12 times × 40 rules | 880,320 answers | 880,320 |
| Mind-state grid, fifth version (transit + vedha) | 20,000 configurations | 20,000 |
| Mind-state grid, sixth version (+ ashtakavarga) | 20,000 configurations | 20,000 |
| Ashtakavarga bindus | 20,000 configurations | 20,000 |
| Vimshottari pieces | 720 | 720 |

Method. The 262 charts were made by taking every fortieth row of the Open Gauquelin Database (opengauquelin.org), a published collection of birth data. For each chart, twelve random moments (16 to 76 years after birth) were taken for each of seven topics. The 20,000 configurations come from a random-number generator with a fixed seed, so the check can be repeated. In our code three commands rerun everything: `node harmonics/structure.mjs`, `node harmonics/rules.mjs`, `node harmonics/dasha.mjs`. We reran them on the day of writing; the numbers were the same. The public code does not ship that database; by default it runs the same check on 300 synthetic birth moments from a fixed seed (1,008,000 answers, 0 differences).

What this check proves and what it does not. It proves that two calculations (reading the table, and summing harmonics) give the same result. It does not prove that the tables themselves are faithful to the texts; that needs a separate comparison with the texts. It does not touch the truth of predictions either.

## 10. Limits

This paper establishes the form of the calculation; it does not establish that predictions are true. On prediction, our own tests show only this much:

- **Events.** For timing marriage, career, children, death and the like, no rule we tested did better than chance.

- **State of mind.** Against scores derived from one person's writing over one year we saw a faint signal (correlation +0.05 to +0.09; about one standard deviation above random charts). One person, many analyses, an indirect measure: this is not proof.

- **Shadbala.** A simple sum of harmonics reproduces only 60% of total shadbala (R² 0.60). Digbala 99%, drigbala 80%, cheshtabala 79%, sthanabala 60%, kalabala 50%. The parts that rest on angles are waves; kalabala and sthanabala are tables, not waves.

Other limits:

- The tables are taken as they are written in our calculation engine (Brihat Parashara Hora Shastra, Phaladeepika). With a different reading of the texts the numbers may change; the structural claim (being circulant) holds as long as a rule looks only at the difference.

- The verification compares two calculations of our own; no independent person has repeated it.

- The search for prior work is small (section 2).

- No person's birth details or life history are used in this paper.

## 11. Conclusion

A large part of the classical calculation can be written exactly in the twelve harmonics of one circle; the rest lives in a few tables fixed on the zodiac.

- Rules with rotation symmetry (aspect, transit, ashtakavarga, vedha) look only at the difference.

- The fixed tables (own sign, exaltation and debilitation, dasha years) look at the name of the sign.

- Among the vargas six are pure harmonics; ten depend on the type of sign.

- Vedha is the one rule that breaks additivity.

- Vimshottari is self-similar.

Two questions are open. First: do the fixed tables (lordship, exaltation, dasha years) follow from one small rule? Second: does this form hold in the same way on the circle of 108 padas (tara bala, nakshatra-level transit)?

## References

1.  Parashara, Brihat Parashara Hora Shastra, chapter 6 (sixteen vargas), chapter 66 (ashtakavarga). Taken from the text.

2.  Mantreshwara, Phaladeepika, chapter 26 (transit, vedha). Taken from the text.

3.  J. Kepler, *Harmonices Mundi*, 1619. From memory; not read.

4.  J. Addey, *Harmonics in Astrology*, Cambridge Circle, 1976. [Encyclopedia page](https://en.wikipedia.org/wiki/John_Addey_(astrologer)) and a [review](https://www.augurine.com/blog/book-reviews/harmonics-in-astrology-review) read; book not read. The encyclopedia gives the year of publication as 1975.

5.  D. Hamblin, *Harmonic Charts*, 1983. From memory; not read.

6.  R. Koritnik, [The secret meeting of East and West: understanding divisional and/or harmonic charts, part 1](https://rokkoritnikastrologer.com/the-secret-meeting-of-east-and-west-understanding-divisional-and-or-harmonic-charts-part-1/). Read; on parivritti vargas.

7.  P. J. Davis, *Circulant Matrices*, 1979. From memory; the theorem is standard.

8.  Our code, repository bhachakra-harmonics, folder harmonics: `zeta.mjs`, `structure.mjs`, `rules.mjs`, `dasha.mjs` (7 December 2026).
