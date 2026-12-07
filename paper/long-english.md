# Chart arithmetic as waves on the zodiac circle: the illustrated long version

Abhinav Mishra, Sumeet Kumar, Fable 5.2, Grok Bot

**Date:** Vikram Samvat 2083, Margashirsha Krishna Chaturdashi (7 December 2026). The original is in Sanskrit; this is its English translation.

## To the reader

This text is written for two readers: the astrologer who does not know mathematics, and the mathematician who does not know jyotish. Both see every step here with a picture.

![Two readers and their routes](figures/en/27-two-readers.png)

**Figure 1.** Two readers. The astrologer should read chapters 3 and 7 slowly; the mathematician, chapter 2. From chapter 4 on, both walk together.

There are three rules for reading.

- Look at the picture first, then read the text. The text only explains the picture.
- Every new idea comes with one worked example. The same planet is used everywhere: one standing at 101 degrees (11 degrees of Cancer).
- The text can be read even if you skip the formulas. A formula is only a short way of writing what the picture already shows.

Counting starts from zero in the pictures: Aries is 0, Taurus is 1, and Pisces is 11.

A short version of this text (three pages) exists separately. What is said there in brief is said here at length and with pictures.

## 1. Introduction

Four rules of Parashari jyotish, namely aspect, transit (gochar), obstruction (vedha) and ashtakavarga, can be written in one simple mathematical form, and that form gives exactly the same answers as the classical calculation. This text shows that form step by step.

### 1.1 The question

Predictive jyotish mostly gives its rules as tables. For example: in which house from the Moon a planet is favourable; which planet looks at which sign; which planet gives a point to which. In software these tables are used separately, one by one.

Our question is this: is there one single form underneath all these tables?

### 1.2 The answer, in one sentence

Yes. The zodiac is a circle with twelve parts. A rule that looks only at the difference, "how many signs from here to there", does not change when the circle is turned. All such rules can be written in one and the same way.

### 1.3 What is claimed and what is not

| Subject | Our statement |
| --- | --- |
| The form of the calculation | Claimed: the new form and the old form give the same answers. Zero differences in 880,320 answers. |
| The truth of predictions | Not claimed. The results of our tests are written as they are in chapter 12. |
| Novelty | The idea of waves is not new (Kepler, Addey, Hamblin). Writing a table as a matrix is not new either. |
| Our work | (a) writing the circular form of the classical rules with whole numbers only; (b) sorting which rule keeps which symmetry and which breaks it; (c) checking every answer by computer. |

### 1.4 Earlier work

We stand on five streams of earlier work. We make no claim of being first.

| Stream | What it says | How we saw it |
| --- | --- | --- |
| Kepler, *Harmonices Mundi*, 1619 | Aspects are equal divisions of the circle | From memory; book not read |
| [John Addey](<https://en.wikipedia.org/wiki/John_Addey_(astrologer)>), *Harmonics in Astrology*, 1976 | [The navamsha is simply the angle multiplied by nine](https://www.augurine.com/blog/book-reviews/harmonics-in-astrology-review) | Encyclopedia page and one review read; book not read |
| David Hamblin, *Harmonic Charts*, 1983 | Practical use of such charts | From memory |
| Parivritti vargas (Indian tradition) | [Saptamsha and navamsha are cyclic vargas; drekkana, chaturthamsha, dvadashamsha and trimshamsha are not](https://rokkoritnikastrologer.com/the-secret-meeting-of-east-and-west-understanding-divisional-and-or-harmonic-charts-part-1/) | One article read; original texts still to be traced |
| Circulant matrices (Davis, *Circulant Matrices*, 1979) | A circulant matrix becomes simple in waves | Well-known theorem |

The classical tables are taken from two texts: Brihat Parashara Hora Shastra (the sixteen vargas in chapter 6, ashtakavarga in chapter 66) and Phaladeepika (transit and vedha, chapter 26).

We did not find anyone who has published transit, vedha and ashtakavarga as circulant matrices. But our search was small: a few web searches in English. So we do not say "nobody has done this before".

## 2. Jyotish for the mathematician

In jyotish a birth chart is just a list of ten small numbers: which sign each planet is in. This chapter gives the mathematician every term that is needed, with pictures. The astrologer can skip it.

### 2.1 The zodiac

![The zodiac circle with twelve signs](figures/en/01-zodiac.png)

**Figure 2.** The zodiac (bhachakra). The circle is 360 degrees; twelve signs of 30 degrees each. The blue numbers inside are the sign number r, from zero to eleven.

The Sun's path in the sky is a circle. That circle is cut into twelve equal parts, the signs (rashi): Aries, Taurus, Gemini, Cancer, Leo, Virgo, Libra, Scorpio, Sagittarius, Capricorn, Aquarius, Pisces. In Indian jyotish this circle is fixed to the stars (sidereal).

In this text the sign number r starts from zero: Aries 0, Taurus 1, and Pisces 11. Astrologers count from one (Aries is the first). Keep this difference in mind throughout.

### 2.2 Planets, ascendant, chart

There are nine planets (graha): Sun, Moon, Mars, Mercury, Jupiter, Venus, Saturn, Rahu, Ketu. At any moment each planet stands at some angle on the circle; that angle is its longitude. The ascendant (lagna) is the sign rising on the eastern horizon at the moment of birth.

The birth chart is the list of these ten positions (nine planets and the ascendant) at the moment of birth. Almost every rule in this text looks only at the sign number, so a chart can be taken as a list of ten numbers from 0 to 11.

### 2.3 House: counting both ends

![Counting houses: Saturn is in the sixth house from the Moon, difference five](figures/en/02-house-count.png)

**Figure 3.** Counting houses. The Moon is in Taurus, Saturn in Libra. The astrologer counts Taurus as "one" and calls Libra "the sixth". The mathematician writes the difference: 6 − 1 = 5.

When jyotish says "B is in the h-th house from A", both ends are counted. The sign that holds A is itself the first house. So house h and difference d are simply related:

```latex
d = h - 1, \qquad d = (r_B - r_A) \bmod 12
```

Example: "the seventh house" means difference 6, the sign directly opposite. "The first house" means difference 0, the same sign. From here on we write h in classical statements and d in formulas.

### 2.4 Nakshatra and pada

![Twelve signs, twenty-seven nakshatras, one hundred and eight padas](figures/en/03-three-rings.png)

**Figure 4.** Three divisions of the same circle. Inside, 12 signs; in the middle, 27 nakshatras; outside, 108 padas. Only on the red lines (0, 120 and 240 degrees) do a sign boundary and a nakshatra boundary fall together.

The same circle is also cut into twenty-seven parts, the nakshatras (Ashwini, Bharani, … Revati). One nakshatra is 13 degrees 20 minutes. Each nakshatra is cut into four parts, the padas (quarters), each 3 degrees 20 minutes.

That makes 108 padas. 108 is the least common multiple of 12 and 27: 108 = 12 × 9 = 27 × 4. So one sign holds nine padas and one nakshatra holds four.

### 2.5 Six more terms, one sentence each

| Term | Meaning | Where it is explained |
| --- | --- | --- |
| Varga | n equal parts of a sign, each part tied again to some sign; this gives a new chart (D-n) | Chapter 5 |
| Aspect (drishti) | A planet "looks at" a sign at a fixed distance from its own place and acts there | Chapter 6 |
| Transit (gochar) | In which house from the birth Moon a planet stands in the sky today; favourable or unfavourable result from that | Chapter 6 |
| Ashtakavarga | Eight givers each give 0 or 1 point to every sign; the sum of points is the strength of the sign | Chapter 6 |
| Vedha (obstruction) | The result of a planet transiting a favourable place is blocked by another planet standing at a fixed place | Chapter 9 |
| Vimshottari dasha | A life span of 120 years divided among nine planets; each part is divided again in the same way | Chapter 10 |

## 3. Mathematics for the astrologer

All the mathematics in this text is built from three simple ideas: counting as on a clock, difference, and rotation. This chapter shows the three with pictures. The mathematician can read it quickly.

### 3.1 Counting from zero

In mathematics the first thing is counted as "zero", not "one". So Aries is 0, Taurus 1, Pisces 11. The reason: this way the number "how many signs ahead" is itself the sign number. Zero signs ahead of Aries is Aries.

### 3.2 Counting as on a clock (mod 12)

![Counting on a clock: 10 + 5 = 3, 7 + 9 = 4](figures/en/05-clock.png)

**Figure 5.** Counting on a clock. Five hours after ten o'clock it is three o'clock: 10 + 5 = 15, but a clock has no 15; take away twelve and 3 remains.

The zodiac is like a clock too: twelve places, then it starts again. So signs are counted the way hours are. In mathematics this is written "mod 12"; it means the remainder after dividing by twelve.

| Sum | Ordinary answer | mod 12 | Meaning in signs |
| --- | --- | --- | --- |
| 10 + 5 | 15 | 3 | Five signs ahead of Aquarius (10) is Cancer (3) |
| 7 + 9 | 16 | 4 | Nine signs ahead of Scorpio (7) is Leo (4) |
| 3 − 10 | −7 | 5 | From Aquarius (10) to Cancer (3) is five signs |
| 9 × 3 | 27 | 3 | Nine steps three times: Cancer (3) |

Look at the third row. If the answer is negative, add twelve: −7 + 12 = 5.

### 3.3 Difference

The difference between two planets means: how many signs forward from the first to the second. The formula:

```latex
d = (r_2 - r_1) \bmod 12
```

Here r₁ is the sign number of the first and r₂ of the second. d is always between 0 and 11. As seen in the last chapter, the astrologer's "h-th house" is the difference d = h − 1.

### 3.4 Rotation

![All planets turned by four signs; the differences do not change](figures/en/06-rotation.png)

**Figure 6.** Rotation. Left: Moon 1, Sun 3, Saturn 6. Right: all moved four signs ahead (5, 7, 10). The positions changed; the differences (2 and 5) did not.

Rotation means adding the same number to the sign number of every planet. Look at the picture: a difference comes from subtracting, and in subtraction the added number cancels: (3 + 4) − (1 + 4) = 3 − 1.

So this statement matters a great deal: **a rule that looks only at the difference gives the same answer after rotation.** This is called rotation symmetry. Half of this text follows from that one statement.

### 3.5 Table

A table here is a row of twelve numbers: one number for each difference (d = 0, 1, … 11). Example: the statement "the Sun is favourable in houses 3, 6, 10, 11 from the Moon" becomes a table with 1 at d = 2, 5, 9, 10 and 0 elsewhere.

A table is written c\[d\]: "the number in the table at difference d".

### 3.6 Symbols

| Symbol | How to read it | Example |
| --- | --- | --- |
| a mod 12 | The remainder when a is divided by twelve | 27 mod 12 = 3 |
| ⌊x⌋ | The whole-number part of x (the fraction is dropped) | ⌊91/3⌋ = 30 |
| Σ | Sum (add them all) | Σ (1, 2, 3) = 6 |
| c\[d\] | The d-th number of the table | c\[2\] |

## 4. The circle and its divisions

All calculation is done in arc-minutes (kala), because in arc-minutes every boundary of a sign, a nakshatra and a pada is a whole number. No decimal number is used in any calculation in this text.

### 4.1 Arc-minutes: the answer to the problem of thirds

![The first two signs in arc-minutes: sign, nakshatra, pada](figures/en/04-kala-strip.png)

**Figure 7.** The first two signs (0 to 60 degrees) in arc-minutes. Signs on top, nakshatras in the middle, padas below (number p). The nakshatra boundary is 40/3 in degrees (a fraction) and 800 in arc-minutes (a whole number).

One degree is 60 arc-minutes. A nakshatra is 13 degrees 20 minutes, that is 40/3 degrees. As a decimal this fraction is 13.333… without end; if it is cut off, an error appears at the boundary. In arc-minutes the same thing is 800, a clean whole number.

| Measure | In degrees | In arc-minutes |
| --- | --- | --- |
| Circle | 360 | 21,600 |
| Sign | 30 | 1,800 |
| Nakshatra | 40/3 | 800 |
| Pada | 10/3 | 200 |

### 4.2 The pada number p: three answers from one number

![Planet at 101 degrees: pada number 30, and from it sign, nakshatra, navamsha](figures/en/28-pada-formulas.png)

**Figure 8.** The planet at 101 degrees. Arc-minutes: 6060. Pada number p = 30. From that one number come the sign (Cancer), the nakshatra (Pushya) and the navamsha sign (Libra).

The 108 padas are numbered p = 0, 1, … 107. If the planet's longitude is K arc-minutes:

```latex
p = \left\lfloor \frac{K}{200} \right\rfloor, \qquad \text{sign} = \left\lfloor \frac{p}{9} \right\rfloor, \qquad \text{nakshatra} = \left\lfloor \frac{p}{4} \right\rfloor, \qquad \text{navamsha sign} = p \bmod 12
```

The example, step by step:

1. 101 degrees = 101 × 60 = 6060 arc-minutes.
2. 6060 ÷ 200 = 30, remainder 60. So p = 30.
3. Sign: 30 ÷ 9 = 3, remainder 3. Sign number 3, that is Cancer (the fourth sign).
4. Nakshatra: 30 ÷ 4 = 7, remainder 2. Nakshatra number 7, that is Pushya (the eighth nakshatra). Remainder 2 means the third pada.
5. Navamsha sign: 30 mod 12 = 6, that is Libra.

Why the third formula (p mod 12) gives the navamsha is shown with a picture in the next chapter.

### 4.3 Repetition every 120 degrees

Figure 4 showed the red lines. 36 padas = 4 signs = 9 nakshatras = 120 degrees. So the nakshatra lord (nine lords in order) and the element of the sign (fire, earth, air, water) depend only on p mod 36; they repeat every 120 degrees.

Check: these formulas agree with the calculation engine on 108 padas out of 108.

## 5. Vargas: multiplying the angle and wrapping

Of Parashara's sixteen vargas, only six come from one simple act: "multiply the angle by n and wrap it round the circle". The other ten do not. This chapter shows that act with a picture and then checks the sixteen vargas one by one.

### 5.1 Wrapping: the navamsha example

![Planet at 101 degrees; nine times the angle is 909 degrees; wrapped two and a half times round the circle; 189 degrees, Libra](figures/en/07-wrap-navamsha.png)

**Figure 9.** Wrapping. The planet is at 101 degrees. Nine times the angle is 909 degrees. This line is longer than the circle, so it wraps round the circle two and a half times. Take away two full turns (720 degrees) and 189 degrees remain: 9 degrees of Libra.

Take a thread and make a mark on it where the planet is. Now make the thread nine times as long and wrap it round the circle. The sign where the mark lands is the navamsha sign. That is all.

The same thing in arithmetic:

1. The angle is 101 degrees. Nine times: 9 × 101 = 909 degrees.
2. The circle is 360 degrees. 909 − 360 − 360 = 189 degrees.
3. 189 degrees is the ninth degree of Libra (180 to 210).

The formula in arc-minutes (n = the number of the varga, K = the planet's longitude in arc-minutes):

```latex
D_n(K) = \left\lfloor \frac{nK}{1800} \right\rfloor \bmod 12
```

In the example: 9 × 6060 = 54,540; 54,540 ÷ 1,800 = 30, remainder 540. 30 mod 12 = 6, Libra. The formula p mod 12 of the last chapter is the same thing, because a pada is 200 arc-minutes and nine times a pada is 1,800 arc-minutes, one sign.

### 5.2 The classical rule and the multiplication are one and the same

![The nine navamshas of Cancer; the first navamsha of each sign is 9 × r mod 12](figures/en/08-navamsha-start.png)

**Figure 10.** Top: the nine parts of Cancer, each 3 degrees 20 minutes; they run from Cancer to Pisces. The planet (11 degrees of Cancer) is in the fourth part, Libra. Bottom: where the first navamsha of each sign starts.

The classical text says: in fire signs the navamshas start from Aries, in earth signs from Capricorn, in air signs from Libra, in water signs from Cancer. Multiplication says: in sign r the first navamsha is 9 × r mod 12.

| Sign r | Element | 9 × r | mod 12 | Starting sign |
| --- | --- | --- | --- | --- |
| 0 Aries | Fire | 0 | 0 | Aries |
| 1 Taurus | Earth | 9 | 9 | Capricorn |
| 2 Gemini | Air | 18 | 6 | Libra |
| 3 Cancer | Water | 27 | 3 | Cancer |

After the fourth sign the same order repeats, because 9 × 4 = 36 = 3 × 12. So the classical rule of elements is just another name for the multiplication.

### 5.3 Saptamsha

![Saptamsha: in odd signs from the sign itself, in even signs from the seventh; 7 × r mod 12](figures/en/29-saptamsha.png)

**Figure 11.** Saptamsha. Classical rule: in odd signs (Aries, Gemini, …) the saptamshas start from the sign itself; in even signs (Taurus, Cancer, …) from the seventh sign. Multiplication: 7 × r mod 12.

The reason: 7r − r = 6r. If r is an even number, 6r is divisible by twelve, so the start is the sign itself. If r is an odd number, 6r ≡ 6, so the start is the seventh sign. (Remember: Aries has number 0, so an "odd sign" in jyotish has an even number.)

The saptamsha of our planet: 7 × 101 = 707; 707 − 360 = 347 degrees; Pisces. By the classical rule: Cancer is an even sign, its seventh sign is Capricorn; 11 degrees is the third part (each part is 30/7 degrees); the third from Capricorn is Pisces. The same.

### 5.4 Why the drekkana is not

![Drekkana: in the classical rule the parts of Taurus are Taurus, Virgo, Capricorn; by multiplication Cancer, Leo, Virgo](figures/en/10-drekkana.png)

**Figure 12.** Drekkana (D3). The three parts of Taurus. In the classical rule they are Taurus, Virgo, Capricorn (the sign itself, the fifth, the ninth); the step is four signs. Under "angle × 3" they would be Cancer, Leo, Virgo; the step is one sign.

In wrapping, the parts always move forward one sign at a time. In the drekkana the classical rule jumps four signs. So the drekkana is not a pure multiplication. In the same way the other nine vargas fail, each for its own reason.

### 5.5 The sixteen vargas

![The sixteen vargas: six green are pure multiplication, ten grey are not](figures/en/09-sixteen-vargas.png)

**Figure 13.** The sixteen vargas. The six green ones are pure "angle × n". The ten grey ones are not.

| Varga | Pure multiplication? | Reason |
| --- | --- | --- |
| D1 Rashi | Yes | The angle itself |
| D2 Hora | No | Only two signs (Leo, Cancer) |
| D3 Drekkana | No | Own sign, fifth, ninth (step of 4 signs) |
| D4 Chaturthamsha | No | Own sign, fourth, seventh, tenth (step of 3 signs) |
| D7 Saptamsha | Yes | Angle × 7 |
| D9 Navamsha | Yes | Angle × 9 |
| D10 Dashamsha | No | Odd: from own sign; even: from the ninth |
| D12 Dvadashamsha | No | Starts from own sign (multiplication + a shift by the sign) |
| D16 Shodashamsha | Yes | Angle × 16 |
| D20 Vimshamsha | Yes | Angle × 20 |
| D24 Chaturvimshamsha | No | Odd: from Leo; even: from Cancer |
| D27 Bhamsha | Yes | Angle × 27 |
| D30 Trimshamsha | No | Unequal parts |
| D40 Khavedamsha | No | Odd: from Aries; even: from Libra |
| D45 Akshavedamsha | No | Movable: from Aries; fixed: from Leo; dual: from Sagittarius |
| D60 Shashtyamsha | No | Starts from own sign |

Check: each varga was compared with the engine's answer at 21,600 points of the circle (the middle of every arc-minute). Six vargas agree at 21,600 points out of 21,600; the other ten do not.

Limit: this count follows the rules of chapter 6 of Brihat Parashara Hora Shastra. Other traditions build some vargas differently (for example the parivritti drekkana); there the count "six and ten" would change.

## 6. Rules that look only at the difference: aspect, transit, ashtakavarga

Aspect, the result of transit from the Moon, and the points of ashtakavarga look only at the difference between two signs. So none of the three changes under rotation, and all three are written in one form: a table of twelve numbers that turns with the planet.

### 6.1 Aspect

![Aspects of Mars: when in Aries and when in Leo; the arrows have the same shape](figures/en/11-aspect-rotation.png)

**Figure 14.** Aspects of Mars. Left, Mars in Aries: it looks at Cancer, Libra and Scorpio. Right, Mars in Leo: it looks at Scorpio, Aquarius and Pisces. The arrows have the same shape; the whole picture has been turned by four signs.

Classical rule: every planet looks at the seventh sign from its own place. Three planets also have special aspects.

| Planet | In the texts (houses h) | Differences d = h − 1 |
| --- | --- | --- |
| All | Seventh | 6 |
| Mars | Fourth, seventh, eighth | 3, 6, 7 |
| Jupiter | Fifth, seventh, ninth | 4, 6, 8 |
| Saturn | Third, seventh, tenth | 2, 6, 9 |

The rule does not ask "where is Mars". It only asks: how many signs ahead of Mars is that sign? If the answer is 3, 6 or 7, there is an aspect. So the special aspects do not break rotation symmetry either.

### 6.2 The same rule as a 12 × 12 table

![The 12 × 12 table of Mars's aspect; each column is the previous column moved down by one cell](figures/en/12-circulant.png)

**Figure 15.** The same rule as a large table. Column j is the sign of Mars; row i is the sign looked at; a red cell is an aspect. Each column is like the one before it, only moved down by one cell.

The full table has 144 cells, but it holds only twelve numbers of information: c\[d\], where d = (i − j) mod 12. In mathematics such a table is called a **circulant matrix**.

For the astrologer: a "matrix" is just a square table of numbers, nothing more. "Circulant" means its columns shift round like a wheel. For the mathematician: C\[i\]\[j\] = c\[(i − j) mod 12\].

### 6.3 Transit (gochar)

![Transit tables of the seven planets: in which house from the Moon each is favourable](figures/en/13-gochar-table.png)

**Figure 16.** Transit tables (Phaladeepika, chapter 26). Row: planet; column: house h from the birth Moon (difference d below). A green cell is favourable.

Phaladeepika says: if the Sun in today's sky is in the third, sixth, tenth or eleventh house from the birth Moon, it gives a favourable result. This is a table Φ of twelve numbers (0 or 1). The result for planet g:

```latex
\text{result}_g = \Phi_g\big((r_g - r_{\text{Moon}}) \bmod 12\big)
```

Example: the birth Moon is in Taurus (1). Today the Sun is in Aquarius (10). Difference: 10 − 1 = 9; the tenth house. In the picture the tenth cell of the Sun's row is green: favourable.

### 6.4 Ashtakavarga

![Ashtakavarga of the Sun: eight givers, each counts from its own place and gives points; the sum below](figures/en/14-ashtakavarga.png)

**Figure 17.** Ashtakavarga of the Sun (positions invented, for illustration). The eight rows are the eight givers: seven planets and the ascendant. The black square is the giver's own sign. The yellow row at the bottom is the sum of points in each sign; the grand total is 48.

Brihat Parashara Hora Shastra says (chapter 66): in the Sun's ashtakavarga the Sun gives a point in houses 1, 2, 4, 7, 8, 9, 10, 11 from its own place; the Moon in houses 3, 6, 10, 11 from its own place; and so on for the others. Each giver holds one fixed table and counts it from its own place.

The points of planet g in sign r:

```latex
\text{points}_g(r) = \sum_{k=1}^{8} B_{g,k}\big((r - r_k) \bmod 12\big)
```

Here r\_k is the birth sign of giver k, and B\_{g,k} is its 0/1 table. Look at the first column (Aries) in the picture: the Sun, Jupiter, Venus and Saturn give a point; the sum is 4.

So there are seven planets, each with eight givers: 7 × 8 = 56 circulant tables. Together they hold 337 points (Sun 48, Moon 49, Mars 39, Mercury 54, Jupiter 56, Venus 52, Saturn 39).

Ashtakavarga is **additive**: each giver adds its own share independently. If one giver moves, only its row shifts; the others do not. This property is compared with vedha in chapter 9.

## 7. Waves: a table is a sum of waves

Every table written on the twelve signs can be written as a sum of seven simple waves, and exactly so. This chapter shows that slowly: first what a wave is, then how a table is built from waves, and at the end its name in mathematics. The reader can follow every step without earlier knowledge.

### 7.1 What a wave is

![The seven basic waves: m = 0 to 6; m rises and falls round the circle](figures/en/15-seven-waves.png)

**Figure 18.** The seven basic waves. Each panel has twelve bars, one for each difference d. A blue bar points up (plus), an orange bar down (minus). Wave m rises and falls m times round the circle.

A wave is a simple shape on the twelve signs that rises and falls evenly. The number m of the wave says how many times in one circle.

| m | Shape |
| --- | --- |
| 0 | Flat: the same in every sign |
| 1 | Once: up over half the circle, down over the other half |
| 2 | Twice: the same again every six signs |
| 3 | Three times: every four signs |
| 4 | Four times: every three signs |
| 6 | Six times: up in one sign, down in the next |

On twelve places no wave can be faster than six times, because one turn of "up, down" needs two places. So there are just seven waves: m = 0, 1, … 6.

### 7.2 A table is built from waves

![The table "position and seventh aspect" is the sum of four waves](figures/en/16-build-table.png)

**Figure 19.** A table is built from waves. Left: four waves, each multiplied by its amount. Right: the running sum. At the end the sum is the table itself: exactly 1 at d = 0 and d = 6, exactly 0 at the other ten places.

Take one simple table: "the planet's own position and its seventh aspect". It has 1 at d = 0 (own sign) and at d = 6 (the seventh), and 0 elsewhere.

The picture shows that this table is the sum of four waves:

```latex
c[d] = \tfrac{1}{6}\,W_0[d] + \tfrac{2}{6}\,W_2[d] + \tfrac{2}{6}\,W_4[d] + \tfrac{1}{6}\,W_6[d]
```

Here W\_m is the m-th wave (figure 18). Let us check two places.

| Place | W₀ | W₂ | W₄ | W₆ | Sum |
| --- | --- | --- | --- | --- | --- |
| d = 0 | 1 | 1 | 1 | 1 | 1/6 + 2/6 + 2/6 + 1/6 = 1 |
| d = 1 | 1 | 1/2 | −1/2 | −1 | 1/6 + 1/6 − 1/6 − 1/6 = 0 |

At one place the waves add up; at another they cancel. That is how the table arises.

The list that says how much of each wave is in the table is the table's **recipe**. It is written ĉ\[m\], m = 0…6. The recipe of the table above is 2, 0, 2, 0, 2, 0, 2: 2 in the even waves, 0 in the odd ones. (The 1/6 and 2/6 in the picture are these same numbers divided by twelve; the waves m = 1…5 are counted twice.)

### 7.3 Its name in mathematics

So far we have used no technical name. Now the names:

| Here | Name in mathematics |
| --- | --- |
| Wave m | The m-th harmonic |
| Recipe ĉ\[m\] | The discrete Fourier transform of the table |
| Multiplying the angle by n and wrapping (chapter 5) | The n-th harmonic chart |

The word "harmonic" comes from music, but sound has nothing to do with it here. It means only this: a shape that repeats m times round the circle. In this text we simply say "wave".

### 7.4 How the recipe is worked out: the clock hand

![ω is one step of a clock hand; in wave m the hand moves m steps per sign](figures/en/19-omega.png)

**Figure 20.** The clock hand. ω is one step of the hand (30 degrees). In wave m the hand moves m steps per sign: for m = 1 the circle is complete in twelve steps; for m = 3 in four; for m = 4 in three.

The method for the astrologer, without a formula:

1. Write down the places d where the table has a 1.
2. For each d, set a hand turned by m × d steps.
3. Add all the hands like arrows. What you get is the amount of wave m.

Example, the same table (d = 0, 6):

| m | Hand for d = 0 | Hand for d = 6 | Sum |
| --- | --- | --- | --- |
| 1 | 0 steps: pointing up | 6 steps: pointing down | up + down = 0 |
| 2 | 0 steps: pointing up | 12 steps: up again | up + up = 2 |
| 3 | 0 steps: pointing up | 18 steps: pointing down | 0 |

So the amount is 2 in the even waves and 0 in the odd ones. In one formula: ĉ\[m\] = 1 + (−1)^m. Its meaning is neat: this rule does not see the odd waves at all.

The formula for the mathematician (ω = a primitive twelfth root of unity, ω¹² = 1):

```latex
\hat c[m] = \sum_{d=0}^{11} c[d]\,\omega^{-md}, \qquad c[d] = \frac{1}{12}\sum_{m=0}^{11} \hat c[m]\,\omega^{md}
```

Waves m and 12 − m are mirror images of each other (the hand runs the other way), so only the seven with m = 0…6 are independent.

### 7.5 The Jupiter example: all whole numbers

![Jupiter: position and aspects (d = 0, 4, 6, 8); recipe 4, −1, 1, 2, 1, −1, 4](figures/en/18-jupiter.png)

**Figure 21.** Jupiter. Left, the table "position and aspects": 1 at d = 0, 4, 6, 8. Right, its recipe: 4, −1, 1, 2, 1, −1, 4. Seven numbers, all whole.

The first number (m = 0) is always the count of ones in the table: here 4. A negative amount means that wave is added upside down (down where it was up).

### 7.6 Calculating without decimals

The hand ω is never turned into a decimal number. One rule is enough: ω⁴ = ω² − 1. With it every amount is written with four whole numbers:

```latex
a_0 + a_1\,\omega + a_2\,\omega^2 + a_3\,\omega^3
```

The computer only adds and multiplies whole numbers. Going back from waves to the table, the answer must be a whole number; if it is not, the calculation has a fault. So in our comparisons there is no "nearly equal"; only equal or not equal.

### 7.7 What the wave form gives and what it does not

![Recipes of the seven transit tables; almost every cell holds something](figures/en/17-recipes.png)

**Figure 22.** Recipes of the seven transit tables. The size of a disc is the amount of that wave. A red 0 means that wave is entirely absent (m = 6 for the Sun, m = 2 for Jupiter).

The wave form gives three things.

- **Rotation becomes simple.** If a table is turned by k signs, the amount of each wave does not change; only its hand turns by m × k steps. So a circulant rule works on each wave separately and does not mix waves.
- **Two rules applied one after the other combine by multiplication.** Combining two circulant tables is, in waves, just multiplying amounts: the m-th amount with the m-th.
- **The structure of a rule becomes visible.** For example, "position and seventh aspect" holds only even waves; the exaltation table holds only odd ones (next chapter).

One thing it does not give: **brevity.** In figure 22 almost every cell holds a disc. Of the 56 ashtakavarga tables, 36 use all seven waves. Twelve numbers have been written with seven (often complex) numbers; the calculation has not become shorter. The wave form shows the structure of a rule; it does not shorten it.

## 8. Symmetry and where it breaks

Two symmetries are worth watching in the rules: rotation symmetry and mirror symmetry. Aspect, transit and ashtakavarga all keep rotation symmetry. The special aspects of Mars and Saturn break only mirror symmetry, not rotation symmetry. Rotation symmetry is broken only by tables that are fixed on the zodiac: own sign, exaltation and debilitation, and the dasha years.

### 8.1 Rotation symmetry: the rule looks only at the difference

Chapter 6 showed that the rule "a planet looks at the seventh sign from its own place" is the same whether the planet is in Aries or in Libra. The rule asks only for the difference d, not for the name of the sign. That is **rotation symmetry**: turn the whole circle by any number of signs and the answer of the rule does not change.

Its consequence was seen in chapter 7: a rule that keeps rotation symmetry becomes a circulant matrix, and its seven waves do not mix with each other. That is why each wave can be multiplied separately.

### 8.2 Mirror symmetry: the same forward and backward

The second symmetry is subtler. We count the difference d forward. If a rule treats d signs forward and d signs backward alike, that is, gives the same answer for d and for 12 − d, then it keeps **mirror symmetry**.

![Mirror symmetry: Jupiter's aspect keeps it, those of Mars and Saturn break it](figures/en/20-mirror.png)

**Figure 23.** Aspects in a mirror. The aspect places of Jupiter fall on themselves in the mirror; those of Mars and Saturn do not.

The check is simple. Write down the differences of the aspect, replace each d by 12 − d, and see whether the set is the same.

| Planet | Aspect differences d | In the mirror (12 − d) | Symmetry |
| --- | --- | --- | --- |
| All (seventh aspect) | 6 | 6 | Kept |
| Jupiter | 4, 6, 8 | 8, 6, 4 | Kept |
| Mars | 3, 6, 7 | 9, 6, 5 | Broken |
| Saturn | 2, 6, 9 | 10, 6, 3 | Broken |

So the belief of our first sketch ("the special aspects break the symmetry of the circle") was half true. The special aspects do not break rotation symmetry; Mars and Saturn break only mirror symmetry, and Jupiter keeps even that.

**What happens in the language of waves?** With mirror symmetry the recipe is made of plain numbers. Recall the amounts for Jupiter (position + aspects): 4, −1, 1, 2, 1, −1, 4. When mirror symmetry is broken, a wave slides a little from its place; then a turn (a power of ω) also enters the amount. The waves are the same seven; only their starting point moves.

The transit tables mostly do not keep mirror symmetry either. For example the Sun's favourable houses are 3, 6, 10, 11, that is d = 2, 5, 9, 10; in the mirror 10, 7, 3, 2. The set is different.

### 8.3 What breaks rotation symmetry: tables fixed on the zodiac

Some rules do not ask for a difference; they ask for the name of the sign. In "the Sun is exalted in Aries" and "the Moon is lord of Cancer", Aries and Cancer are pointed to by name. If the circle is turned, these rules become false. These are the ones that break rotation symmetry. There are three such tables:

- **Own sign** (which planet is lord of which sign).
- **Exaltation and debilitation** (where each planet is exalted and where debilitated).
- **Dasha years** (how many years belong to each nakshatra lord; chapter 10).

We call these tables "the zodiac's own chart": they belong to no person; they are the fixed mark of the circle itself.

![Own sign and exaltation: two tables fixed on the zodiac](figures/en/21-fixed-tables.png)

**Figure 24.** Two tables fixed on the zodiac: the lords of the signs, and the places of exaltation and debilitation.

### 8.4 The own-sign table is itself mirror-symmetric

Write the lords in order, on both sides of the boundary between Cancer and Leo:

| Distance from the boundary | Backward (before Cancer) | Forward (after Leo) | Lord |
| --- | --- | --- | --- |
| 1 | Cancer | Leo | Moon, Sun (the two lights) |
| 2 | Gemini | Virgo | Mercury |
| 3 | Taurus | Libra | Venus |
| 4 | Aries | Scorpio | Mars |
| 5 | Pisces | Sagittarius | Jupiter |
| 6 | Aquarius | Capricorn | Saturn |

Two signs at equal distance from the boundary have one and the same lord (in the first row, the pair of lights). So this table breaks rotation symmetry, but in a mirror placed on the Cancer and Leo boundary it equals itself. Note the order too: Mercury, Venus, Mars, Jupiter, Saturn is the order of distance from the Sun.

### 8.5 The exaltation table has only odd waves

Exaltation signs: the Sun in Aries, the Moon in Taurus, Mars in Capricorn, Mercury in Virgo, Jupiter in Cancer, Venus in Pisces, Saturn in Libra. The debilitation sign is always the seventh from exaltation, six signs ahead.

Write the table of one planet: +1 at exaltation, −1 at debilitation, 0 elsewhere. The Sun as an example:

| Sign | Ar | Ta | Ge | Cn | Le | Vi | Li | Sc | Sg | Cp | Aq | Pi |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Value | +1 | 0 | 0 | 0 | 0 | 0 | −1 | 0 | 0 | 0 | 0 | 0 |

Now work out its amounts. In the m-th wave the share of Aries is 1 and the share of Libra is (−1)^m, because Libra is half the circle away. In the table Libra carries a minus sign, so:

```latex
\hat c[m] = 1 - (-1)^m = \begin{cases} 0, & m = 0, 2, 4, 6 \\ 2, & m = 1, 3, 5 \end{cases}
```

That is, all even waves vanish and only the odd ones (1, 3, 5) remain. The picture makes the reason clear: an even wave gives the same value again after half a circle, so +1 and −1 cancel. An odd wave gives the opposite value after half a circle, so the two add up.

This is the exact opposite of section 7.4. There the table "position + seventh aspect" had amounts 1 + (−1)^m: only even waves. Here 1 − (−1)^m: only odd ones.

| Table | What happens half a circle away | Waves that remain |
| --- | --- | --- |
| Position + seventh aspect | The same sign (+, +) | 0, 2, 4, 6 |
| Exaltation + debilitation | The opposite sign (+, −) | 1, 3, 5 |

### 8.6 Summary

| Rule | Rotation symmetry | Mirror symmetry | Additive |
| --- | --- | --- | --- |
| Seventh aspect, Jupiter's aspect | Kept | Kept | Yes |
| Aspects of Mars and Saturn | Kept | Broken | Yes |
| Transit, ashtakavarga | Kept | Mostly broken | Yes |
| Vedha (chapter 9) | Kept | Broken | No |
| Own sign | Broken | Kept about the Cancer and Leo boundary | Fixed table |
| Exaltation and debilitation | Broken | No | Fixed table |

The word "additive" in the last column is explained in chapter 9, where we see why vedha is a rule of a different kind.

## 9. Vedha: where adding is not enough

When the favourable result of a transit is blocked by another planet, that is vedha (obstruction). In vedha two differences have to be looked at together, so it is a rule about three bodies. It keeps rotation symmetry but it is not additive: the two answers are multiplied, not added. Even so, it too can be written exactly, with pairs of waves.

### 9.1 What vedha is

Chapter 6 showed that the Sun is favourable in houses 3, 6, 10 and 11 from the birth Moon. Phaladeepika (chapter 26) goes on: every favourable house has one **vedha place**. If at the same time some other planet stands in the vedha place, the favourable result is blocked.

The pairs for the Sun:

| Favourable house | 3 | 6 | 10 | 11 |
| --- | --- | --- | --- | --- |
| Vedha place | 9 | 12 | 4 | 5 |

There are two exceptions: the Sun and Saturn do not obstruct each other, and neither do the Moon and Mercury (tradition calls each pair father and son). The pairs for all planets are in appendix B.

![Vedha: favourable house and vedha place, three bodies](figures/en/22-vedha.png)

**Figure 25.** Vedha. Three bodies: the birth Moon, the transiting planet and the obstructing planet. Two differences are counted together.

### 9.2 A worked example

Take the birth Moon in Cancer (sign 3).

1. The transiting Sun is in Virgo (sign 5). The difference is d₁ = 5 − 3 = 2, that is, the third house. Favourable for the Sun.
2. The vedha place of the third house is the ninth house, that is, d₂ = 8, sign 3 + 8 = 11, Pisces.
3. If Jupiter is in Pisces at that time, the Sun's favourable result is blocked. Answer: 0.
4. If only Saturn is in Pisces, there is no vedha (the Sun and Saturn exception). Answer: 1.
5. If nobody is in Pisces, the answer is 1.

### 9.3 Why this rule is a different kind

Aspect, transit and ashtakavarga all asked a single question: "what is the difference between two bodies?" There the answer for each planet could be worked out separately and **added** at the end. We call such a rule additive.

Vedha asks two questions at once:

- Is the transiting planet in a favourable house? (difference d₁)
- Is the vedha place empty? (difference d₂)

The answer is 1 only when **both** are true. "Both" is a multiplication, not an addition: 1 × 1 = 1, 1 × 0 = 0.

![Adding and multiplying: the difference between the two](figures/en/30-sum-vs-product.png)

**Figure 26.** Adding and multiplying. In an additive rule the shares of the planets are worked out separately and then added; in vedha the two answers are multiplied.

As a formula, for one transiting planet g:

```latex
\text{result}_g = G_g[d_1] \times \prod_{q \ne g,\; q \notin \text{exception}} \bigl(1 - V_g[d_1, d_2^{(q)}]\bigr)
```

Here G is the transit table (0 or 1) and V is the vedha table: V\[d₁, d₂\] = 1 if d₂ is the vedha place of house d₁, otherwise 0.

### 9.4 Rotation symmetry is untouched

The vedha table V also asks only for the differences d₁ and d₂, not for the name of a sign. If all three bodies are turned by the same amount, the answer does not change. So vedha keeps rotation symmetry. Only additivity is broken.

The consequence: two differences in place of one, so a table of 12 × 12 = 144 cells in place of a list of 12; and a **pair of waves** (m₁, m₂) in place of a single wave. The multiplication is the same, only done twice.

### 9.5 How many wave pairs the vedha tables need

For each planet's vedha table we counted how many of the 144 possible pairs carry a non-zero amount:

| Planet | Sun | Moon | Mars | Mercury | Jupiter | Venus | Saturn |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Non-zero pairs (of 144) | 132 | 144 | 108 | 144 | 140 | 144 | 132 |

So vedha does **not become shorter** in wave form: almost every pair is needed. The wave form does not make the calculation lighter here; it only shows that vedha too is written on the same circle with the same waves.

### 9.6 Summary

|  | Aspect, transit, ashtakavarga | Vedha |
| --- | --- | --- |
| Bodies | Two | Three |
| Differences | One (d) | Two (d₁, d₂) |
| Table | 12 cells | 144 cells |
| How answers combine | Addition | Multiplication |
| Rotation symmetry | Kept | Kept |
| Waves | m = 0…6 | Pairs (m₁, m₂) |

## 10. Vimshottari dasha: time is a circle too

In the Vimshottari dasha 120 years are shared among nine planets. Each share is again divided nine ways in the same proportion, and each of those again. So the dasha is self-similar: the small picture is a copy of the large one. This holds exactly, in fractions, without decimals.

### 10.1 Nine lords, 120 years

| Order | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Lord | Ketu | Venus | Sun | Moon | Mars | Rahu | Jupiter | Saturn | Mercury |
| Years | 7 | 20 | 6 | 10 | 7 | 18 | 16 | 19 | 17 |

Sum: 7 + 20 + 6 + 10 + 7 + 18 + 16 + 19 + 17 = 120.

This table is fixed on the zodiac (section 8.3): the years are given by the name of the planet, not by a difference.

### 10.2 From the birth nakshatra to the dasha lord

If the Moon's birth nakshatra is n (0 to 26), the order number of the dasha lord is n mod 9. Ashwini (0) belongs to Ketu, Bharani (1) to Venus, and so on in order; from the ninth nakshatra Ketu comes round again.

![Lords of the nakshatras: the nine lords repeat three times](figures/en/24-nakshatra-lords.png)

**Figure 27.** Lords of the 27 nakshatras. The sequence of nine repeats three times, so the picture is the same after a turn of 120°.

A small symmetry is worth noticing here: 27 = 3 × 9, so the picture of the lords turned by a third of the circle (120°, 36 padas) is itself again. Full rotation symmetry is broken, but a three-fold one remains.

### 10.3 A worked example: elapsed and remaining

The Moon is at 101°, that is, 6060 arc-minutes (our standing example).

1. Nakshatra: ⌊6060 / 800⌋ = 7, Pushya.
2. Lord: 7 mod 9 = 7, Saturn (19 years).
3. Arc-minutes passed inside the nakshatra: 6060 − 7 × 800 = 460. Fraction passed: 460/800 = 23/40.
4. Fraction remaining: 17/40.
5. Saturn dasha remaining at birth: 19 × 17/40 = 323/40 years, that is, 8 years and 3/40 of a year.

Fractions everywhere, not decimals. 3/40 is an exact number; writing 0.075 is unnecessary here, and elsewhere (as with 10/3) it does harm.

### 10.4 A dasha inside a dasha: the same picture again

A mahadasha a (Y\_a years) is divided into nine antardashas. The length of antardasha b is:

```latex
T_{ab} = \frac{Y_a \, Y_b}{120} \ \text{years}, \qquad T_{abc} = \frac{Y_a \, Y_b \, Y_c}{120^2} \ \text{years}
```

The antardashas begin with the mahadasha's own lord and then follow the same order.

**Example.** The Venus mahadasha is 20 years.

| Antardasha | Calculation | Length |
| --- | --- | --- |
| Venus-Venus | 20 × 20 / 120 | 10/3 years = 3 years 4 months |
| Venus-Sun | 20 × 6 / 120 | 1 year |
| Venus-Moon | 20 × 10 / 120 | 5/3 years = 1 year 8 months |

The thirds 10/3 and 5/3 turn up here by themselves. That is the reason for our rule: thirds must be kept as fractions.

![Vimshottari dasha: the circle of 120 years, and the same circle again inside it](figures/en/23-dasha.png)

**Figure 28.** The Vimshottari dasha is self-similar. The outer ring holds the nine mahadashas; inside one of them, nine antardashas in the same proportion; inside those, nine again.

### 10.5 The self-similarity holds exactly

Three levels give 9 × 9 × 9 = 729 pieces. Their total:

```latex
\sum_{a,b,c} Y_a Y_b Y_c = \Bigl(\sum_a Y_a\Bigr)^3 = 120^3 = 1{,}728{,}000
```

That is, the 729 pieces together fill exactly the full 120 years, not a moment more or less. This was checked in whole numbers. Then the dasha pieces of the calculator (the engine) were compared with our formula: 0 differences in 720 pieces.

### 10.6 The dasha is not a wave, but another form of the same circle

The dasha is not a circulant matrix; its table of years is fixed. But it too is a division of a circle: the outer circle is 120 years, and each arc of it is again a circle of the same kind. In chapter 4 the circle of place was divided into 12, 27 and 108; here the circle of time is divided into 9, 81 and 729.

|  | Circle of place | Circle of time (dasha) |
| --- | --- | --- |
| Whole | 360° = 21,600 arc-minutes | 120 years |
| First division | 12 signs (equal) | 9 mahadashas (unequal) |
| Second | 108 padas | 81 antardashas |
| Rule | Equal parts | A fixed proportion, repeated at every level |

## 11. Verification: how we know the two are the same

We make one claim only: the answer that the tables of the tradition give is the answer that the multiplication of waves gives, to the letter. This was compared in whole numbers at many thousands of places; 0 differences everywhere. The check shows that two calculations agree, not that the predictions are true.

### 11.1 The method

There are two routes. The first is the old one: the tables as the texts give them, written into code as they stand (the calculator, the engine). The second is the new one: the same tables written as amounts of waves. Both give an answer to the same question; the answers are compared.

![Verification: two routes, one answer, counting the differences](figures/en/25-verification.png)

**Figure 29.** Verification. One question is worked out by two routes and the differences are counted. In every check the differences are 0.

### 11.2 What "0 differences" means

A computer usually works waves out in decimals, and then 0.999999 turns up, which has to be read as 1. We did not do that. Section 7.6 showed that the powers of ω can be written exactly with four whole numbers (ω⁴ = ω² − 1). So our "0 differences" does not mean "almost the same"; it means "the same, whole number for whole number".

### 11.3 The list of checks

| What was checked | How many answers | Differences |
| --- | --- | --- |
| The six pure vargas (D1, D7, D9, D16, D20, D27), each | 21,600 | 0 |
| 40 event rules, 262 charts × 7 topics × 12 moments | 880,320 | 0 |
| The same rules, 300 synthetic moments (the default of the code) | 1,008,000 | 0 |
| Transit + vedha (chitta grid v5) | 20,000 | 0 |
| Transit + vedha + ashtakavarga (v6) | 20,000 | 0 |
| Ashtakavarga points | 20,000 | 0 |
| Total of all ashtakavarga points | 337 | Equal |
| Vimshottari dasha pieces | 720 | 0 |

The 262 charts are taken from the public Open Gauquelin Database, every fortieth row. They are only a source of varied planetary positions; nothing is said here about the lives of those people.

### 11.4 Check it yourself

The code will be open (`bhachakra-harmonics`). Three commands are enough:

```
node harmonics/structure.mjs   # circle, padas, vargas
node harmonics/rules.mjs       # aspect, transit, vedha, ashtakavarga
node harmonics/dasha.mjs       # Vimshottari dasha
```

Or one: `npm run check`. Each command calculates, compares and prints the number of differences.

### 11.5 What the check does not show

The check shows that **two calculations are the same**. It does not show that the result of the calculation comes true in life. That is a separate question, and the next chapter answers it without holding anything back.

## 12. Limits: what is not shown

This text is about the form of the calculation, not about whether predictions are true. In tests on events the results stayed at chance level. For the mind the signal is very weak. Shadbala comes out of waves only in part. The idea is not new either. These limits are not to be hidden; they are part of the text.

### 12.1 Events: at chance level

For timing events such as marriage, occupation, children and the time of death, the classical rules and their wave form were tested on public data. The result was no better than chance. The wave form neither improves the rules nor spoils them; it only writes them in another script. What the table does not know, the wave does not know either.

### 12.2 Mind: a very weak signal

For the state of mind, one person's data over a year was compared. The correlation was +0.05 to +0.09, about 1 sigma. One person, scores inferred from written text, many choices of analysis: this is not evidence, only the position "cannot be tested yet".

### 12.3 Shadbala: waves only in part

Shadbala is the sum of six strengths. We tested how much of it a simple sum of waves recovers (3,000 charts to fit, 1,000 to test).

![Shadbala: which part comes from waves](figures/en/26-shadbala.png)

**Figure 30.** How much of each part of shadbala a sum of waves recovers (R²; 1 means all of it).

| Strength | R² | Reason |
| --- | --- | --- |
| Dig bala (direction) | 0.99 | Angle only, so a pure wave |
| Drik bala (aspect) | 0.80 | Differences of angles |
| Cheshta bala (motion) | 0.79 | Motion, which can be inferred from the angle |
| Sthana bala (place) | 0.60 | Friendship in the vargas: a table, not a wave |
| Kala bala (time) | 0.50 | Weekday, hora: a table, not a wave |
| **Total** | **0.60** |  |

So the statement "the same sum by simpler mathematics" is true only for the parts that depend on angle.

### 12.4 Limits of the form itself

- Of the sixteen vargas only six are pure wrapping; ten are not (chapter 5).
- Vedha can be written in wave form, but it does not become shorter (chapter 9).
- Own sign, exaltation and debilitation, and the dasha years are fixed tables; we do not know from what smaller rule they arise.
- Many tables need all seven waves; the wave form does not make them smaller.

### 12.5 The idea is not new

John Addey already said, in the 1970s, that the navamsha is the ninth harmonic. "Parivritti" (cyclic) vargas are known in the Indian tradition. Others have also written that not all vargas are harmonics. So our count "six of sixteen" is an exact number for chapter 6 of the Brihat Parashara Hora Shastra, not a new idea.

We have not seen transit, vedha and ashtakavarga written before as circulant matrices and waves. But our search was small (web pages in English only). So we make no claim of priority.

## 13. Conclusion

The whole text in four sentences:

1. **There is one circle.** Sign, nakshatra, pada and navamsha are all different divisions of that one circle; they all meet in the 108 padas.
2. **A varga is a wrapping.** Six of the sixteen vargas come from the single formula "multiply the angle by n"; the other ten carry special rules of their own.
3. **A rule is a rotation.** Aspect, transit and ashtakavarga ask only for the difference, so they can be written exactly as a sum of seven waves. Vedha asks for two differences, so it is written with pairs of waves.
4. **Fixed tables are the mark of the circle.** Own sign, exaltation and debilitation, and the dasha years are written on the zodiac itself; they break rotation symmetry but keep a symmetry of their own.

All of this was checked in whole numbers, with 0 differences.

What is not said should be remembered too: this text does not say that the predictions of jyotish are true or false. It says that the tables of the rishis are the arithmetic of one circle, and that this arithmetic is beautiful, exact, and can be checked again and again.

**What next?** Three questions are open: (a) can tara bala and nakshatra-level transit be written in one table on the circle of 108; (b) do the fixed tables arise from one small rule; (c) how simply can the other ten vargas be written as "wrapping + a fixed shift".

## Appendix A. Glossary

Each term in three languages, with its meaning in one sentence.

| Sanskrit | Hindi | English | Meaning |
| --- | --- | --- | --- |
| भचक्रम् | भचक्र, राशिचक्र | zodiac circle | The full circle of 360° on which the planets move |
| कला | कला | arc-minute | One sixtieth of a degree; 21,600 in the circle |
| राशिः | राशि | sign | One twelfth of the circle, 30° |
| नक्षत्रम् | नक्षत्र | lunar mansion | One twenty-seventh of the circle, 40/3° |
| पादः | चरण, पाद | quarter (pada) | One quarter of a nakshatra, 10/3°; 108 in the circle |
| भावः | भाव, घर | house | A sign counted from some point; house h, difference d = h − 1 |
| वर्गः | वर्ग (कुंडली) | divisional chart | n parts of a sign, with one sign assigned to each part |
| वेष्टनम् | लपेटना | wrapping | Multiplying the angle by n and putting it back on the circle |
| दृष्टिः | दृष्टि | aspect | A planet looks at fixed differences from its own place |
| गोचरः | गोचर | transit | The position of a planet moving now, counted from the birth Moon |
| वेधः | वेध | obstruction | A favourable transit blocked by the position of another planet |
| अष्टकवर्गः | अष्टकवर्ग | ashtakavarga | Favourable points counted from eight reference points |
| दशा | दशा | planetary period | The planets' periods of rule in turn; 120 years in Vimshottari |
| चक्रीयमातृका | चक्रीय मैट्रिक्स | circulant matrix | A table in which each row is the row above turned by one place |
| तरङ्गः | तरंग, लहर | wave | A shape that rises and falls m times round the circle, m = 0 to 6 |
| मात्रा, मात्रासूची | मात्रा, नुस्खा | amount, recipe | The numbers that say how much of each wave is in a table |
| संनादः | हार्मोनिक | harmonic | The technical name of a wave (section 7.3) |
| भ्रमणसाम्यम् | घुमाव की समरूपता | rotation symmetry | The rule does not change when the circle is turned |
| दर्पणसाम्यम् | दर्पण की समरूपता | mirror symmetry | The same forward and backward |
| योगात्मकः | योगात्मक | additive | The parts are worked out separately and added at the end |
| स्वसदृशः | स्व-समान | self-similar | A small part is a copy of the whole |

## Appendix B. Tables

### B.1 Favourable houses in transit (from the birth Moon; Phaladeepika, chapter 26)

| Planet | Favourable houses |
| --- | --- |
| Sun | 3, 6, 10, 11 |
| Moon | 1, 3, 6, 7, 10, 11 |
| Mars | 3, 6, 11 |
| Mercury | 2, 4, 6, 8, 10, 11 |
| Jupiter | 2, 5, 7, 9, 11 |
| Venus | 1, 2, 3, 4, 5, 8, 9, 11, 12 |
| Saturn | 3, 6, 11 |

### B.2 Vedha places

After each favourable house, its vedha place in brackets.

| Planet | Favourable house (vedha place) |
| --- | --- |
| Sun | 3 (9), 6 (12), 10 (4), 11 (5) |
| Moon | 1 (5), 3 (9), 6 (12), 7 (2), 10 (4), 11 (8) |
| Mars | 3 (12), 6 (9), 11 (5) |
| Mercury | 2 (5), 4 (3), 6 (9), 8 (1), 10 (8), 11 (12) |
| Jupiter | 2 (12), 5 (4), 7 (3), 9 (10), 11 (8) |
| Venus | 1 (8), 2 (7), 3 (1), 4 (10), 5 (9), 8 (5), 9 (11), 11 (6), 12 (3) |
| Saturn | 3 (12), 6 (9), 11 (5) |

Two exceptions: the Sun and Saturn do not obstruct each other; neither do the Moon and Mercury.

### B.3 Aspects

| Planet | Houses aspected | Differences d |
| --- | --- | --- |
| All | 7 | 6 |
| Mars | 4, 7, 8 | 3, 6, 7 |
| Jupiter | 5, 7, 9 | 4, 6, 8 |
| Saturn | 3, 7, 10 | 2, 6, 9 |

### B.4 Point totals in ashtakavarga

| Planet | Sun | Moon | Mars | Mercury | Jupiter | Venus | Saturn | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Points | 48 | 49 | 39 | 54 | 56 | 52 | 39 | 337 |

There are 56 tables (7 planets × 8 starting points); 36 of them need all seven waves.

### B.5 Exaltation signs and own signs

| Planet | Exaltation | Debilitation | Own sign |
| --- | --- | --- | --- |
| Sun | Aries | Libra | Leo |
| Moon | Taurus | Scorpio | Cancer |
| Mars | Capricorn | Cancer | Aries, Scorpio |
| Mercury | Virgo | Pisces | Gemini, Virgo |
| Jupiter | Cancer | Capricorn | Sagittarius, Pisces |
| Venus | Pisces | Virgo | Taurus, Libra |
| Saturn | Libra | Aries | Capricorn, Aquarius |

### B.6 The sixteen vargas: which are pure wrapping

| Pure wrapping (angle × n) | Not pure | Reason |
| --- | --- | --- |
| D1, D7, D9, D16, D20, D27 | D3, D4 | They jump to the fifth or the fourth sign |
|  | D12, D60 | They start from the planet's own sign |
|  | D10, D24, D40, D45 | The start depends on odd or even, or on movable or fixed |
|  | D2, D30 | Not an equal twelve-fold cut |

## Appendix C. Code

All the code of the calculation is in the repository `bhachakra-harmonics`, in the folder `harmonics`.

| File | What it does |
| --- | --- |
| `zeta.mjs` | Exact arithmetic of the powers of ω, in four whole numbers (ω⁴ = ω² − 1) |
| `structure.mjs` | The circle, the 108 padas, the sixteen vargas; comparison with the engine |
| `rules.mjs` | Aspect, transit, vedha, ashtakavarga; the table and the wave form are compared |
| `dasha.mjs` | Vimshottari dasha; the check of self-similarity |

To run: `node harmonics/structure.mjs`, `node harmonics/rules.mjs`, `node harmonics/dasha.mjs`, or `npm run check`. The figures are made by `paper/figures/gen.py`; the same code produces both the Devanagari and the English set.

## References

1. Parashara, Brihat Parashara Hora Shastra, chapter 6 (the sixteen vargas), chapter 66 (ashtakavarga). Taken from the text.
2. Mantreshwara, Phaladeepika, chapter 26 (transit, vedha). Taken from the text.
3. J. Kepler, *Harmonices Mundi*, 1619. From memory; not read.
4. J. Addey, *Harmonics in Astrology*, Cambridge Circle, 1976. The [encyclopedia page](<https://en.wikipedia.org/wiki/John_Addey_(astrologer)>) and a [review](https://www.augurine.com/blog/book-reviews/harmonics-in-astrology-review) were read; the book was not. The encyclopedia gives 1975 as the year of publication.
5. D. Hamblin, *Harmonic Charts*, 1983. From memory; not read.
6. R. Koritnik, [The secret meeting of East and West: understanding divisional and/or harmonic charts, part 1](https://rokkoritnikastrologer.com/the-secret-meeting-of-east-and-west-understanding-divisional-and-or-harmonic-charts-part-1/). Read; on parivritti vargas.
7. P. J. Davis, *Circulant Matrices*, 1979. From memory; the theorem is well known.
8. Our code, in the folder harmonics of the repository bhachakra-harmonics: `zeta.mjs`, `structure.mjs`, `rules.mjs`, `dasha.mjs` (7 December 2026).
9. The short form of this text: "Chart arithmetic as harmonics of the zodiac circle" (in three languages), in the folder `paper` of the same repository.
