# bhachakra-harmonics

**भचक्र के हार्मोनिक: classical jyotish rules written as exact harmonics of the 12-fold circle.**

The Parashari rules for aspect (drishti), transit (gochar), obstruction (vedha) and ashtakavarga
depend only on the *difference* between signs. Such a rule is a circulant matrix, and every
circulant matrix is diagonal in the same twelve harmonics of the circle. This repository writes
those rules in harmonic form, in integers only, and checks by computer that the harmonic form
and the classical table-reading form give the same answer every time.

## Read the paper

[![Cover and inside pages of the paper](paper/pdf/preview.png)](paper/pdf/long-english.pdf)

| | संस्कृतम् (original) | हिन्दी | English |
| --- | --- | --- | --- |
| Long illustrated version, 30 figures (start here) | [PDF](paper/pdf/long-sanskrit.pdf) · [text](paper/long-sanskrit.md) | [PDF](paper/pdf/long-hindi.pdf) · [text](paper/long-hindi.md) | [PDF](paper/pdf/long-english.pdf) · [text](paper/long-english.md) |
| Short paper (summary) | [PDF](paper/pdf/sanskrit.pdf) · [text](paper/sanskrit.md) | [PDF](paper/pdf/hindi.pdf) · [text](paper/hindi.md) | [PDF](paper/pdf/english.pdf) · [text](paper/english.md) |

## What this claims, and what it does not

- **It claims** something about the *form* of the calculation: two ways of computing the same
  classical rules give identical answers, and the harmonic form shows which rule keeps which
  symmetry (rotation, mirror, additivity) and which breaks it.
- **It does not claim** that astrological predictions are true. In our own tests, no event-timing
  rule did better than chance. The paper's "Limits" section states this.
- **It does not claim** priority for the harmonic idea. Kepler (*Harmonices Mundi*, 1619),
  John Addey (*Harmonics in Astrology*, 1976) and David Hamblin (*Harmonic Charts*, 1983) came
  first, and the Indian tradition already knows some vargas as "parivritti" (cyclic) vargas.
  Writing a table as a matrix is always possible. What is done here is the integer-only
  circulant form of the classical rules, the classification by symmetry, and the exhaustive check.

## Where things are

| Path | What it holds |
| --- | --- |
| `paper/` | The research paper: Sanskrit original, Hindi and English translations. A short version and a long illustrated version (`long-*.md`, 30 figures) to learn from. |
| `harmonics/` | The work itself. `zeta.mjs`: exact arithmetic with ω = e^(2πi/12) kept as four integers. `structure.mjs`, `rules.mjs`, `dasha.mjs`: the three checks. |
| `examples/` | Three short, commented examples to read first. |
| `engine/` | The classical calculation the checks compare against: positions (via `astronomy-engine`), Lahiri ayanamsa, vargas, aspects, Vimshottari dasha, ashtakavarga, and the rule tables from Brihat Parashara Hora Shastra and Phaladeepika. |
| `reference/` | The older "table-reading" code that the harmonic form must reproduce: the event rules (`events/`) and the transit + vedha + ashtakavarga grid (`chitta-grid/`). |
| `data/` | No data is shipped. `data/README.md` says how to rerun the paper's 262-chart check. |

## Run it

Needs Node.js 18 or newer.

```sh
npm install        # one dependency: astronomy-engine (MIT)
npm run check      # the three checks below, about 3 seconds
npm run examples   # the three examples
```

| Command | What it checks | Result (run on 7 December 2026) |
| --- | --- | --- |
| `node harmonics/structure.mjs` | Formulas for the 108 padas; which of Parashara's sixteen vargas are exactly "angle × n", at 21,600 points of the circle each | 108/108; exactly six are (D1, D7, D9, D16, D20, D27), ten are not |
| `node harmonics/rules.mjs` | Aspects, transit, vedha and ashtakavarga in harmonic form against the older code | Grid v5 20,000/20,000; grid v6 20,000/20,000; ashtakavarga bindus 20,000/20,000; 40 event rules on 300 synthetic charts: 1,008,000 answers, 0 differences |
| `node harmonics/dasha.mjs` | Vimshottari is exactly self-similar | 729 third-level pieces sum to 120³; 720 engine pieces, 0 off in proportion, 0 off in order |

The paper reports the event-rule check on 262 charts taken from the Open Gauquelin Database
(880,320 answers, 0 differences). That file holds real people's birth data and is not copied
here; `data/README.md` gives the one command that reproduces the figure. By default the check
uses made-up birth moments from a fixed seed, so it gives the same numbers on every machine.

The programs print in Hindi. The examples and this README are in English.

## Main findings

- Aspect, transit result from the Moon, and ashtakavarga bindus are circulant: they look only
  at the difference of signs.
- The special aspects of Mars, Jupiter and Saturn do **not** break rotation symmetry. Mars and
  Saturn break mirror symmetry only; Jupiter keeps it.
- Rotation symmetry is broken only by tables fixed on the zodiac: own sign, exaltation and
  debilitation, and the dasha years.
- Vedha keeps rotation symmetry but is a relation among three bodies, so it is not additive;
  it lives in 144 harmonics, not 12.
- "Position + seventh aspect" passes only even harmonics; exaltation/debilitation holds only odd ones.
- The harmonic form is not a compression: 36 of the 56 ashtakavarga tables use all seven
  independent harmonics.
- Six of the sixteen vargas are pure "angle × n"; the other ten depend on the type of sign.
- Vimshottari dasha is exactly self-similar.

## Exact arithmetic

A nakshatra is 40/3° and a pada is 10/3°. These thirds are never turned into decimals: angles
are counted in whole arc-minutes (kala) and boundaries are found with integers. The twelfth
root of unity ω is never turned into a decimal either; every number is a0 + a1·ω + a2·ω² + a3·ω³
with four integers, using ω⁴ = ω² − 1. If a result that must be an integer is not, the code
throws an error instead of rounding.

## हिंदी में, संक्षेप

यह काम भविष्यवाणी के सही होने का दावा नहीं करता। दावा केवल गणना के रूप का है: दृष्टि, गोचर, वेध और
अष्टकवर्ग के शास्त्रीय नियम राशिचक्र के बारह हार्मोनिक में लिखने पर ठीक वही उत्तर देते हैं जो
पुरानी, सारणी पढ़ने वाली गणना देती है।

- लेख (संस्कृत मूल, हिंदी और अंग्रेज़ी अनुवाद): `paper/` (छोटा लेख, और चित्रों वाला लंबा लेख `long-*.md`)
- हार्मोनिक गणित और तीनों जाँचें: `harmonics/`
- पढ़ने के लिए छोटे उदाहरण: `examples/`
- शास्त्रीय गणना का इंजन: `engine/`
- पुराना कोड, जिससे मिलान होता है: `reference/`

चलाने के लिए: `npm install`, फिर `npm run check`.

## Authors

अभिनव मिश्रा (Abhinav Mishra), सुमीत कुमार (Sumeet Kumar), Fable 5.2 (an AI model by Anthropic), Grok Bot (an AI model by xAI).

## Licence

Code: MIT, see `LICENSE`. Paper (`paper/`): Creative Commons Attribution 4.0 (CC BY 4.0).
Planet positions come from [astronomy-engine](https://github.com/cosinekitty/astronomy) (MIT).
