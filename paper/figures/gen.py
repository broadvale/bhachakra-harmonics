#!/usr/bin/env python3
"""Figures for the long version of the bhachakra-harmonics paper.
Usage: python3 gen.py <lang: dev|en> <outdir>   (writes NN-name.svg; render.sh makes PNG)"""
import math, sys, cmath

LANG = sys.argv[1] if len(sys.argv) > 1 else "dev"
OUT = sys.argv[2] if len(sys.argv) > 2 else "."
def T(dev, en): return dev if LANG == "dev" else en

INK, MUTE, LINE = "#1f2937", "#6b7280", "#9ca3af"
BLUE, ORANGE, GREEN, RED, PURPLE, TEAL, YELLOW = "#2563eb", "#ea580c", "#16a34a", "#dc2626", "#7c3aed", "#0d9488", "#ca8a04"
LB, LO, LG, LR, LGREY, LY = "#dbeafe", "#ffedd5", "#dcfce7", "#fee2e2", "#f3f4f6", "#fef9c3"

SIGNS = T("मेष वृषभ मिथुन कर्क सिंह कन्या तुला वृश्चिक धनु मकर कुम्भ मीन", "Aries Taurus Gemini Cancer Leo Virgo Libra Scorpio Sagitt. Capric. Aquarius Pisces").split()
PL = dict(zip("su ch ma bu gu sk sa ra ke lg".split(),
              T("सूर्य चन्द्र मङ्गल बुध गुरु शुक्र शनि राहु केतु लग्न", "Sun Moon Mars Mercury Jupiter Venus Saturn Rahu Ketu Lagna").split()))
PCOL = dict(su="#ea580c", ch="#64748b", ma="#dc2626", bu="#16a34a", gu="#ca8a04", sk="#db2777", sa="#1e3a8a", ra="#57534e", ke="#a16207", lg="#7c3aed")
NAK = T("अश्विनी भरणी कृत्तिका रोहिणी मृगशिरा आर्द्रा पुनर्वसु पुष्य आश्लेषा मघा पू.फाल्गुनी उ.फाल्गुनी हस्त चित्रा स्वाती विशाखा अनुराधा ज्येष्ठा मूल पूर्वाषाढा उत्तराषाढा श्रवण धनिष्ठा शतभिषा पू.भाद्रपदा उ.भाद्रपदा रेवती",
        "Ashwini Bharani Krittika Rohini Mrigashira Ardra Punarvasu Pushya Ashlesha Magha P.Phalguni U.Phalguni Hasta Chitra Swati Vishakha Anuradha Jyeshtha Mula P.Ashadha U.Ashadha Shravana Dhanishtha Shatabhisha P.Bhadrapada U.Bhadrapada Revati").split()

def esc(s): return str(s).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
def txt(x, y, s, size=14, anchor="middle", fill=INK, weight="400", rot=None, extra=""):
    if rot is None:
        est = len(str(s)) * size * (0.60 if weight == "700" else 0.56)
        avail = (2 * min(x, 760 - x) - 12) if anchor == "middle" else (760 - x - 6) if anchor == "start" else (x - 6)
        if est > avail > 0: size = max(8.5, round(size * avail / est, 1))
    tr = f' transform="rotate({rot:.1f} {x:.1f} {y:.1f})"' if rot is not None else ""
    return f'<text x="{x:.1f}" y="{y:.1f}" font-size="{size}" text-anchor="{anchor}" fill="{fill}" font-weight="{weight}"{tr} {extra}>{esc(s)}</text>'
def line(x1, y1, x2, y2, col=LINE, w=1, dash=None, arrow=False):
    d = f' stroke-dasharray="{dash}"' if dash else ""
    a = f' marker-end="url(#arr{col[1:]})"' if arrow else ""
    return f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{col}" stroke-width="{w}"{d}{a}/>'
def rect(x, y, w, h, fill="white", stroke=LINE, sw=1, rx=0):
    return f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" rx="{rx}"/>'
def circ(x, y, r, fill="white", stroke=LINE, sw=1):
    return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'
def P(cx, cy, r, a):
    t = math.radians(a); return cx + r * math.sin(t), cy - r * math.cos(t)
def sector(cx, cy, r1, r2, a1, a2, fill=LGREY, stroke="white", sw=1.5):
    x1, y1 = P(cx, cy, r2, a1); x2, y2 = P(cx, cy, r2, a2); x3, y3 = P(cx, cy, r1, a2); x4, y4 = P(cx, cy, r1, a1)
    lg = 1 if (a2 - a1) > 180 else 0
    return (f'<path d="M{x1:.2f},{y1:.2f} A{r2},{r2} 0 {lg} 1 {x2:.2f},{y2:.2f} L{x3:.2f},{y3:.2f} A{r1},{r1} 0 {lg} 0 {x4:.2f},{y4:.2f} Z" '
            f'fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>')
def ring(cx, cy, r1, r2, n, fill=lambda i: LGREY, label=None, size=12, lfill=lambda i: INK, stroke="white", weight="400"):
    o = []
    for i in range(n):
        o.append(sector(cx, cy, r1, r2, i * 360 / n, (i + 1) * 360 / n, fill(i), stroke))
        if label:
            s = label(i)
            if s != "":
                x, y = P(cx, cy, (r1 + r2) / 2, (i + .5) * 360 / n)
                o.append(txt(x, y + size * .35, s, size, fill=lfill(i), weight=weight))
    return "".join(o)
def arc_arrow(cx, cy, r, a1, a2, col=BLUE, w=2):
    """straight arrow between two points of the circle"""
    x1, y1 = P(cx, cy, r, a1); x2, y2 = P(cx, cy, r, a2)
    return line(x1, y1, x2, y2, col, w, arrow=True)
def curve(cx, cy, r, a1, a2, col=BLUE, w=2, arrow=True, dash=None):
    x1, y1 = P(cx, cy, r, a1); x2, y2 = P(cx, cy, r, a2)
    lg = 1 if abs(a2 - a1) > 180 else 0; sw = 1 if a2 > a1 else 0
    a = f' marker-end="url(#arr{col[1:]})"' if arrow else ""
    d = f' stroke-dasharray="{dash}"' if dash else ""
    return f'<path d="M{x1:.2f},{y1:.2f} A{r},{r} 0 {lg} {sw} {x2:.2f},{y2:.2f}" fill="none" stroke="{col}" stroke-width="{w}"{a}{d}/>'
def defs():
    o = "<defs>"
    for c in (INK, MUTE, LINE, BLUE, ORANGE, GREEN, RED, PURPLE, TEAL, YELLOW):
        o += f'<marker id="arr{c[1:]}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="{c}"/></marker>'
    return o + "</defs>"
FIGS = []
def fig(name, w, h, body):
    s = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{w}" height="{h}" viewBox="0 0 {w} {h}" '
         f'font-family="\'Noto Sans Devanagari\',\'Noto Sans\',\'Noto Sans Math\',sans-serif">'
         f'<rect width="{w}" height="{h}" fill="white"/>{defs()}{body}</svg>')
    open(f"{OUT}/{name}.svg", "w", encoding="utf-8").write(s)
    FIGS.append((name, w, h))
def bars(x0, y0, w, h, vals, vmax=None, pos=BLUE, neg=ORANGE, labels=None, size=10, gap=.25, numbers=False, numfmt=str):
    """bars around a middle baseline if any negative, else from the bottom"""
    n = len(vals); vmax = vmax or max(abs(v) for v in vals) or 1
    anyneg = any(v < -1e-9 for v in vals)
    base = y0 + h / 2 if anyneg else y0 + h
    scale = (h / 2 if anyneg else h) / vmax
    bw = w / n; o = [line(x0, base, x0 + w, base, LINE, 1)]
    for i, v in enumerate(vals):
        bh = abs(v) * scale
        if bh > .3:
            o.append(rect(x0 + i * bw + bw * gap / 2, base - bh if v > 0 else base, bw * (1 - gap), bh, pos if v > 0 else neg, "none", 0))
        if numbers:
            o.append(txt(x0 + i * bw + bw / 2, (base - bh - 4) if v >= 0 else (base + bh + size + 2), numfmt(v), size, fill=INK))
        if labels:
            o.append(txt(x0 + i * bw + bw / 2, y0 + h + size + 4, labels[i], size, fill=MUTE))
    return "".join(o)
AB = dict(zip("su ch ma bu gu sk sa ra ke lg".split(), T("सू चं मं बु गु शु श रा के ल", "Su Mo Ma Me Ju Ve Sa Ra Ke La").split()))
def planet(x, y, key, r=13, size=11):
    return circ(x, y, r, PCOL[key], "white", 2) + txt(x, y + size * .36, AB[key], size, fill="white", weight="700")
def tag(x, y, key, size=12, r=7):
    return circ(x, y, r, PCOL[key], "white", 1.5)

# ---------------------------------------------------------------- 01 zodiac circle
def f01():
    cx, cy = 380, 250; o = []
    o.append(ring(cx, cy, 120, 200, 12, lambda i: [LR, LG, LY, LB][i % 4], lambda i: SIGNS[i], 14))
    o.append(ring(cx, cy, 85, 120, 12, lambda i: "white", lambda i: str(i), 15, lambda i: BLUE, LINE, "700"))
    for i in range(12):
        x, y = P(cx, cy, 216, i * 30); o.append(txt(x, y + 5, f"{i*30}°", 12, fill=MUTE))
    o.append(curve(cx, cy, 236, 8, 52, INK, 2))
    x, y = P(cx, cy, 252, 30); o.append(txt(x + 46, y, T("गिनती की दिशा", "direction of counting"), 13, fill=INK))
    o.append(txt(cx, cy - 8, T("भचक्र", "zodiac"), 20, weight="700")); o.append(txt(cx, cy + 16, "360° = 12 × 30°", 14, fill=MUTE))
    o.append(txt(cx, 492, T("भीतर नीले अंक: राशि की संख्या r, 0 से 11 तक", "inner blue numbers: sign number r, from 0 to 11"), 13, fill=BLUE))
    fig("01-zodiac", 760, 510, "".join(o))

# ---------------------------------------------------------------- 02 house counting
def f02():
    cx, cy = 250, 235; o = []
    moon, sat = 1, 6
    def fl(i): return LB if i == moon else LO if i == sat else LGREY
    o.append(ring(cx, cy, 120, 190, 12, fl, lambda i: SIGNS[i], 13))
    for k in range(6):
        i = moon + k; x, y = P(cx, cy, 100, (i + .5) * 30)
        o.append(circ(x, y, 13, "white", ORANGE if k else BLUE, 2)); o.append(txt(x, y + 5, str(k + 1), 13, fill=ORANGE if k else BLUE, weight="700"))
    x, y = P(cx, cy, 207, (moon + .5) * 30); o.append(planet(x, y, "ch"))
    x, y = P(cx, cy, 207, (sat + .5) * 30); o.append(planet(x, y, "sa"))
    o.append(txt(cx, cy - 6, T("भाव-गिनती", "house count"), 16, weight="700")); o.append(txt(cx, cy + 14, T("(दोनों सिरे गिने)", "(both ends counted)"), 12, fill=MUTE))
    X = 462
    o.append(txt(X, 110, T("ज्योतिषी कहता है:", "The astrologer says:"), 15, "start", weight="700"))
    o.append(txt(X, 138, T("“शनि चन्द्र से छठे भाव में है”", "“Saturn is in the 6th house from the Moon”"), 15, "start", ORANGE))
    o.append(txt(X, 200, T("गणितज्ञ लिखता है:", "The mathematician writes:"), 15, "start", weight="700"))
    o.append(txt(X, 228, T("अन्तर d = 6 − 1 = 5", "difference d = 6 − 1 = 5"), 15, "start", BLUE))
    o.append(txt(X, 252, "d = (r_" + T("शनि", "Saturn") + " − r_" + T("चन्द्र", "Moon") + ") mod 12", 14, "start", BLUE))
    o.append(txt(X, 276, "  = (6 − 1) mod 12 = 5", 14, "start", BLUE))
    o.append(rect(X - 10, 310, 250, 64, LY, YELLOW, 1, 8))
    o.append(txt(X + 115, 337, T("भाव h  ↔  अन्तर d = h − 1", "house h  ↔  difference d = h − 1"), 15, weight="700"))
    o.append(txt(X + 115, 360, T("पहला भाव = वही राशि = अन्तर 0", "1st house = same sign = difference 0"), 12, fill=MUTE))
    fig("02-house-count", 760, 470, "".join(o))

# ---------------------------------------------------------------- 03 three rings
def f03():
    cx, cy = 380, 300; o = []
    lords = "ke sk su ch ma ra gu sa bu".split()
    o.append(ring(cx, cy, 250, 280, 108, lambda i: [LB, "#bfdbfe"][i % 2] if (i // 4) % 2 == 0 else [LO, "#fed7aa"][i % 2]))
    o.append(ring(cx, cy, 190, 250, 27, lambda i: LB if i % 2 == 0 else LO, lambda i: str(i + 1), 12))
    o.append(ring(cx, cy, 110, 190, 12, lambda i: [LR, LG, LY, LB][i % 4], lambda i: SIGNS[i], 13))
    for i in range(12):
        x1, y1 = P(cx, cy, 110, i * 30); x2, y2 = P(cx, cy, 190, i * 30); o.append(line(x1, y1, x2, y2, INK, 1.5))
        x1, y1 = P(cx, cy, 280, i * 30); x2, y2 = P(cx, cy, 292, i * 30); o.append(line(x1, y1, x2, y2, INK, 1.5))
    for a in (0, 120, 240):
        x1, y1 = P(cx, cy, 60, a); x2, y2 = P(cx, cy, 296, a); o.append(line(x1, y1, x2, y2, RED, 2.5))
        x, y = P(cx, cy, 44, a); o.append(txt(x, y + 5, f"{a}°", 13, fill=RED, weight="700"))
    o.append(txt(cx, cy + 5, "108 = 12×9 = 27×4", 13, weight="700"))
    lx = 30
    o.append(txt(lx, 30, T("बाहर: 108 पाद (हर एक 200 कला)", "outer: 108 padas (200 arc-minutes each)"), 13, "start"))
    o.append(txt(lx, 50, T("बीच: 27 नक्षत्र (हर एक 800 कला)", "middle: 27 nakshatras (800 arc-minutes each)"), 13, "start"))
    o.append(txt(lx, 70, T("भीतर: 12 राशि (हर एक 1800 कला)", "inner: 12 signs (1800 arc-minutes each)"), 13, "start"))
    o.append(txt(730, 30, T("लाल रेखाएँ: केवल यहीं राशि और", "red lines: only here do a sign boundary"), 13, "end", RED))
    o.append(txt(730, 50, T("नक्षत्र की सीमा एक साथ पड़ती है", "and a nakshatra boundary coincide"), 13, "end", RED))
    fig("03-three-rings", 760, 600, "".join(o))

# ---------------------------------------------------------------- 04 strip: thirds are integers in kala
def f04():
    o = []; x0, w = 40, 680; y = 70
    def X(k): return x0 + w * k / 3600
    o.append(txt(380, 28, T("पहली दो राशियाँ (0° से 60°), कला में", "the first two signs (0° to 60°), in arc-minutes (kala)"), 15, weight="700"))
    # signs
    for i in range(2):
        o.append(rect(X(i * 1800), y, X(1800) - X(0), 34, [LR, LG][i], "white", 2)); o.append(txt(X(i * 1800 + 900), y + 22, f"{SIGNS[i]}  (r = {i})", 14))
    # nakshatras
    y2 = y + 44
    for i in range(5):
        a, b = i * 800, min((i + 1) * 800, 3600)
        o.append(rect(X(a), y2, X(b) - X(a), 34, LB if i % 2 == 0 else LO, "white", 2)); o.append(txt(X((a + b) / 2), y2 + 22, NAK[i], 13))
    # padas
    y3 = y2 + 44
    for p in range(18):
        o.append(rect(X(p * 200), y3, X(200) - X(0), 30, "#bfdbfe" if (p // 4) % 2 == 0 else "#fed7aa", "white", 1.5)); o.append(txt(X(p * 200 + 100), y3 + 20, str(p), 12))
    y4 = y3 + 50
    for k in (0, 800, 1600, 1800, 2400, 3200, 3600):
        col = INK if k % 1800 == 0 else BLUE
        o.append(line(X(k), y - 6, X(k), y4 - 14, col, 1, "3 3")); o.append(txt(X(k), y4, str(k) + "′", 13, fill=col, weight="700"))
    dd = {0: "0°", 800: "13°20′ = 40/3°", 1600: "26°40′", 1800: "30°", 2400: "40°", 3200: "53°20′", 3600: "60°"}
    for k, s in dd.items(): o.append(txt(X(k), y4 + 18, s, 11, fill=MUTE))
    o.append(txt(22, y + 22, "", 12));
    o.append(rect(120, y4 + 40, 520, 54, LY, YELLOW, 1, 8))
    o.append(txt(380, y4 + 62, T("अंश में सीमा 40/3 है (भिन्न); कला में वही सीमा 800 है (पूर्णांक)", "in degrees the boundary is 40/3 (a fraction); in kala it is 800 (a whole number)"), 14, weight="700"))
    o.append(txt(380, y4 + 82, T("पाद = 200 कला, नक्षत्र = 800 कला, राशि = 1800 कला, चक्र = 21,600 कला", "pada = 200, nakshatra = 800, sign = 1800, circle = 21,600 kala"), 12, fill=MUTE))
    fig("04-kala-strip", 760, 320, "".join(o))

# ---------------------------------------------------------------- 05 clock arithmetic
def f05():
    o = []
    def clock(cx, cy, title, a, b):
        s = [circ(cx, cy, 120, "white", INK, 2)]
        for i in range(12):
            x, y = P(cx, cy, 100, i * 30); s.append(txt(x, y + 6, str(i), 16, fill=INK, weight="700" if i in (a, (a + b) % 12) else "400"))
            x1, y1 = P(cx, cy, 114, i * 30); x2, y2 = P(cx, cy, 120, i * 30); s.append(line(x1, y1, x2, y2, INK, 2))
        x, y = P(cx, cy, 78, a * 30); s.append(line(cx, cy, x, y, MUTE, 3, "5 4", True))
        x, y = P(cx, cy, 78, (a + b) * 30); s.append(line(cx, cy, x, y, BLUE, 4, None, True))
        s.append(curve(cx, cy, 132, a * 30 + 4, (a + b) * 30 - 4, ORANGE, 3))
        s.append(circ(cx, cy, 5, INK, INK)); s.append(txt(cx, cy + 165, title, 16, weight="700"))
        return "".join(s)
    o.append(clock(200, 170, "10 + 5 = 15 → 3", 10, 5))
    o.append(clock(560, 170, "7 + 9 = 16 → 4", 7, 9))
    o.append(txt(380, 380, T("12 पूरे होते ही गिनती फिर 0 से चलती है:  15 mod 12 = 3,  16 mod 12 = 4", "after 12 the count starts again from 0:  15 mod 12 = 3,  16 mod 12 = 4"), 15))
    o.append(txt(380, 404, T("“mod 12” = 12 से भाग देकर बचा हुआ शेष", "“mod 12” = the remainder after dividing by 12"), 13, fill=MUTE))
    fig("05-clock", 760, 420, "".join(o))

# ---------------------------------------------------------------- 06 rotation keeps differences
def f06():
    o = []
    def chart(cx, cy, pos, title):
        s = [ring(cx, cy, 80, 125, 12, lambda i: LGREY, lambda i: str(i), 12, lambda i: MUTE)]
        for k, r in pos.items():
            x, y = P(cx, cy, 146, (r + .5) * 30); s.append(planet(x, y, k))
        s.append(txt(cx, cy + 190, title, 14, weight="700"))
        m = pos["ch"]
        for k, col in (("su", ORANGE), ("sa", BLUE)):
            x1, y1 = P(cx, cy, 70, (m + .5) * 30); x2, y2 = P(cx, cy, 70, (pos[k] + .5) * 30); s.append(line(x1, y1, x2, y2, PCOL[k], 2, None, True))
        return "".join(s)
    a = dict(ch=1, su=3, sa=6); b = {k: (v + 4) % 12 for k, v in a.items()}
    o.append(chart(190, 180, a, T("पहले", "before")))
    o.append(chart(570, 180, b, T("सबको 4 राशि घुमाने के बाद", "after turning everything by 4 signs")))
    o.append(line(330, 180, 425, 180, INK, 2.5, None, True)); o.append(txt(378, 168, "+4", 18, weight="700"))
    y = 410
    o.append(txt(190, y, T("चन्द्र 1, सूर्य 3, शनि 6", "Moon 1, Sun 3, Saturn 6"), 13, fill=MUTE))
    o.append(txt(570, y, T("चन्द्र 5, सूर्य 7, शनि 10", "Moon 5, Sun 7, Saturn 10"), 13, fill=MUTE))
    o.append(txt(190, y + 22, T("सूर्य − चन्द्र = 2,  शनि − चन्द्र = 5", "Sun − Moon = 2,  Saturn − Moon = 5"), 14, weight="700"))
    o.append(txt(570, y + 22, T("सूर्य − चन्द्र = 2,  शनि − चन्द्र = 5", "Sun − Moon = 2,  Saturn − Moon = 5"), 14, weight="700"))
    o.append(txt(380, y + 56, T("स्थान बदले, अन्तर नहीं बदले। जो नियम केवल अन्तर देखता है, उसका उत्तर भी नहीं बदलता।", "Positions changed, differences did not. A rule that looks only at differences gives the same answer."), 14, fill=GREEN, weight="700"))
    fig("06-rotation", 760, 485, "".join(o))

# ---------------------------------------------------------------- 07 wrapping: angle x 9
def f07():
    o = []; x0, w = 40, 680
    def X(d): return x0 + w * d / 360
    o.append(txt(380, 26, T("ग्रह 101° पर (कर्क 11°)।  नवांश = कोण × 9, फिर चक्र पर लपेटना", "planet at 101° (Cancer 11°).  navamsha = angle × 9, then wrap round the circle"), 15, weight="700"))
    y = 50
    for i in range(12):
        o.append(rect(X(i * 30), y, w / 12, 30, [LR, LG, LY, LB][i % 4], "white", 1.5)); o.append(txt(X(i * 30 + 15), y + 20, SIGNS[i], 11))
    o.append(line(X(101), y - 8, X(101), y + 38, RED, 3)); o.append(txt(X(101), y + 54, "101°", 13, fill=RED, weight="700"))
    # stretched line 0..909 in three rows of 360
    yy = 150
    o.append(txt(x0, yy - 12, T("9 × 101° = 909°: यह रेखा चक्र से ढाई गुना लंबी है, इसलिए चक्र पर ढाई फेरे लपेटती है", "9 × 101° = 909°: this line is two and a half circles long, so it wraps round two and a half times"), 13, "start"))
    for row in range(3):
        yr = yy + row * 46
        for i in range(12):
            o.append(rect(X(i * 30), yr, w / 12, 26, "white", LINE, 1)); o.append(txt(X(i * 30 + 15), yr + 18, SIGNS[i], 10, fill=LINE))
        end = min(909 - row * 360, 360)
        o.append(rect(X(0), yr + 5, X(end) - X(0), 16, [BLUE, TEAL, PURPLE][row], "none", 0, 3) .replace('fill="', 'opacity="0.55" fill="'))
        o.append(txt(x0 - 6, yr + 18, T(f"फेरा {row+1}", f"turn {row+1}"), 11, "end", MUTE))
        o.append(txt(X(end) + 6 if end < 360 else X(360) + 4, yr + 18, f"{row*360+end}°" if end < 360 else "", 12, "start", INK, "700"))
    yr = yy + 2 * 46
    o.append(line(X(189), yr - 4, X(189), yr + 34, RED, 3))
    o.append(txt(X(189), yr + 50, T("909° − 2×360° = 189°  →  तुला 9°", "909° − 2×360° = 189°  →  Libra 9°"), 14, fill=RED, weight="700"))
    o.append(rect(150, yr + 68, 460, 50, LY, YELLOW, 1, 8))
    o.append(txt(380, yr + 89, T("नवांश-राशि = तुला।  सूत्र: ⌊9 × 6060 / 1800⌋ mod 12 = 30 mod 12 = 6", "navamsha sign = Libra.  Formula: ⌊9 × 6060 / 1800⌋ mod 12 = 30 mod 12 = 6"), 14, weight="700"))
    o.append(txt(380, yr + 108, T("(101° = 6060 कला;  6 = तुला)", "(101° = 6060 kala;  6 = Libra)"), 12, fill=MUTE))
    fig("07-wrap-navamsha", 760, 380, "".join(o))

# ---------------------------------------------------------------- 08 one sign cut in 9: navamsha of Cancer
def f08():
    o = []; x0, w = 60, 640
    o.append(txt(380, 26, T("एक राशि के नौ भाग: कर्क (r = 3) के नवांश", "one sign cut into nine: the navamshas of Cancer (r = 3)"), 15, weight="700"))
    y = 50
    o.append(rect(x0, y, w, 30, LB, "white")); o.append(txt(380, y + 20, T("कर्क  90° … 120°", "Cancer  90° … 120°"), 13))
    start = (9 * 3) % 12
    for k in range(9):
        s = (start + k) % 12
        o.append(rect(x0 + k * w / 9, y + 40, w / 9, 44, [LR, LG, LY, LB][s % 4], "white", 2))
        o.append(txt(x0 + (k + .5) * w / 9, y + 59, SIGNS[s], 12)); o.append(txt(x0 + (k + .5) * w / 9, y + 76, str(s), 12, fill=BLUE, weight="700"))
    for k in range(10):
        m = k * 200; o.append(txt(x0 + k * w / 9, y + 100, f"{m//60}°{m%60:02d}′", 10, fill=MUTE))
    xx = x0 + w * 11 / 30
    o.append(line(xx, y - 6, xx, y + 86, RED, 3)); o.append(txt(xx + 4, y + 118, T("ग्रह: कर्क 11° → चौथा भाग → तुला", "planet: Cancer 11° → fourth part → Libra"), 13, "start", RED, "700"))
    y2 = y + 150
    o.append(txt(380, y2, T("हर राशि का पहला नवांश कहाँ से शुरू होता है?  9 × r mod 12", "Where does the first navamsha of each sign start?  9 × r mod 12"), 15, weight="700"))
    cw = 52; xs = 380 - 6 * cw
    elem = T("अग्नि पृथ्वी वायु जल", "fire earth air water").split()
    for r in range(12):
        s = (9 * r) % 12
        o.append(rect(xs + r * cw, y2 + 14, cw, 26, [LR, LG, LY, LB][r % 4], "white", 2)); o.append(txt(xs + (r + .5) * cw, y2 + 32, SIGNS[r], 10))
        o.append(txt(xs + (r + .5) * cw, y2 + 56, elem[r % 4], 10, fill=MUTE))
        o.append(txt(xs + (r + .5) * cw, y2 + 76, f"9×{r}={9*r}", 10, fill=MUTE))
        o.append(line(xs + (r + .5) * cw, y2 + 80, xs + (r + .5) * cw, y2 + 96, INK, 1.2, None, True))
        o.append(rect(xs + r * cw, y2 + 98, cw, 30, [LR, LG, LY, LB][s % 4], "white", 2)); o.append(txt(xs + (r + .5) * cw, y2 + 117, SIGNS[s], 10, weight="700"))
    o.append(txt(380, y2 + 150, T("अग्नि-राशि → मेष,  पृथ्वी → मकर,  वायु → तुला,  जल → कर्क: शास्त्र का नियम और गुणा एक ही बात है", "fire signs → Aries,  earth → Capricorn,  air → Libra,  water → Cancer: the textbook rule and the multiplication are the same thing"), 13, fill=GREEN, weight="700"))
    fig("08-navamsha-start", 760, 370, "".join(o))

# ---------------------------------------------------------------- 09 sixteen vargas
def f09():
    o = []
    V = [(1, T("राशि", "rashi"), 1), (2, T("होरा", "hora"), 0), (3, T("द्रेष्काण", "drekkana"), 0), (4, T("चतुर्थांश", "chaturthamsha"), 0),
         (7, T("सप्तांश", "saptamsha"), 1), (9, T("नवांश", "navamsha"), 1), (10, T("दशांश", "dashamsha"), 0), (12, T("द्वादशांश", "dvadashamsha"), 0),
         (16, T("षोडशांश", "shodashamsha"), 1), (20, T("विंशांश", "vimshamsha"), 1), (24, T("चतुर्विंशांश", "chaturvimsh."), 0), (27, T("भांश", "bhamsha"), 1),
         (30, T("त्रिंशांश", "trimshamsha"), 0), (40, T("खवेदांश", "khavedamsha"), 0), (45, T("अक्षवेदांश", "akshavedamsha"), 0), (60, T("षष्ट्यंश", "shashtyamsha"), 0)]
    o.append(txt(380, 28, T("पराशर के सोलह वर्ग: कौन-से शुद्ध “कोण × n” हैं?", "Parashara's sixteen vargas: which are the pure “angle × n”?"), 16, weight="700"))
    cw, ch = 165, 74; x0 = 380 - 2 * cw
    for i, (n, nm, ok) in enumerate(V):
        x = x0 + (i % 4) * cw; y = 50 + (i // 4) * (ch + 8)
        o.append(rect(x + 4, y, cw - 8, ch, LG if ok else LGREY, GREEN if ok else LINE, 2 if ok else 1, 8))
        o.append(txt(x + cw / 2, y + 28, f"D{n}", 20, fill=GREEN if ok else MUTE, weight="700"))
        o.append(txt(x + cw / 2, y + 48, nm, 13)); o.append(txt(x + cw / 2, y + 65, (T("हाँ: कोण × ", "yes: angle × ") + str(n)) if ok else T("नहीं", "no"), 11, fill=GREEN if ok else MUTE))
    o.append(txt(380, 400, T("छह हरे: 21,600 में से 21,600 बिंदुओं पर गणना-यंत्र से मेल।  दस धूसर: मेल नहीं।", "six green: agree with the engine on 21,600 of 21,600 points.  ten grey: do not."), 13, fill=INK))
    fig("09-sixteen-vargas", 760, 420, "".join(o))

# ---------------------------------------------------------------- 10 drekkana vs x3
def f10():
    o = []; x0, w = 150, 560
    o.append(txt(380, 26, T("द्रेष्काण (D3) शुद्ध गुणा क्यों नहीं है: वृषभ (r = 1) का उदाहरण", "why drekkana (D3) is not the pure multiplication: Taurus (r = 1) as an example"), 15, weight="700"))
    y = 54
    o.append(rect(x0, y, w, 28, LG, "white")); o.append(txt(x0 + w / 2, y + 19, T("वृषभ  30° … 60°", "Taurus  30° … 60°"), 13))
    for k in range(4): o.append(txt(x0 + k * w / 3, y + 46, f"{30+k*10}°", 11, fill=MUTE))
    rows = [(T("शास्त्र (स्वराशि, पाँचवीं, नवीं)", "text (own sign, 5th, 9th)"), [1, 5, 9], ORANGE), (T("कोण × 3", "angle × 3"), [3, 4, 5], BLUE)]
    for j, (lab, ss, col) in enumerate(rows):
        yy = y + 66 + j * 62
        o.append(txt(x0 - 10, yy + 24, lab, 12, "end", col, "700"))
        for k, s in enumerate(ss):
            o.append(rect(x0 + k * w / 3, yy, w / 3, 38, [LR, LG, LY, LB][s % 4], col, 2)); o.append(txt(x0 + (k + .5) * w / 3, yy + 24, f"{SIGNS[s]}  ({s})", 14))
    yy = y + 66 + 2 * 62
    o.append(txt(380, yy + 14, T("शास्त्र में कदम 4 राशि का है (1 → 5 → 9); गुणा में कदम 1 राशि का होता (3 → 4 → 5)।", "the text steps by 4 signs (1 → 5 → 9); the multiplication would step by 1 sign (3 → 4 → 5)."), 13))
    o.append(txt(380, yy + 36, T("यहाँ तीनों भागों पर दोनों के उत्तर अलग हैं, इसलिए D3 “कोण × 3” नहीं है।", "they differ on all three parts here, so D3 is not “angle × 3”."), 13, fill=RED, weight="700"))
    fig("10-drekkana", 760, 300, "".join(o))

# ---------------------------------------------------------------- 11 aspect as rotation
ASP = dict(ma=[3, 6, 7], gu=[4, 6, 8], sa=[2, 6, 9], su=[6])
def aspect_chart(cx, cy, g, at, title, R=120, lab=True):
    s = [ring(cx, cy, R - 42, R, 12, lambda i: LO if (i - at) % 12 in ASP[g] else (LB if i == at else LGREY), (lambda i: SIGNS[i]) if lab else (lambda i: str(i)), 10 if lab else 12)]
    x0, y0 = P(cx, cy, R - 50, (at + .5) * 30)
    for d in ASP[g]:
        x, y = P(cx, cy, R - 50, (at + d + .5) * 30); s.append(line(x0, y0, x, y, PCOL[g], 2.2, None, True))
    x, y = P(cx, cy, R + 18, (at + .5) * 30); s.append(planet(x, y, g))
    s.append(txt(cx, cy + R + 50, title, 13, weight="700"))
    return "".join(s)
def f11():
    o = [txt(380, 26, T("मङ्गल की दृष्टि: चौथी, सातवीं, आठवीं राशि पर (अन्तर d = 3, 6, 7)", "Mars's aspects: on the 4th, 7th and 8th sign (difference d = 3, 6, 7)"), 15, weight="700")]
    o.append(aspect_chart(190, 200, "ma", 0, T("मङ्गल मेष में", "Mars in Aries")))
    o.append(aspect_chart(570, 200, "ma", 4, T("मङ्गल सिंह में", "Mars in Leo")))
    o.append(line(335, 200, 425, 200, INK, 2.5, None, True)); o.append(txt(380, 188, "+4", 18, weight="700"))
    o.append(txt(380, 408, T("तीरों का आकार वही है; बस पूरा चित्र 4 राशि घूम गया। दृष्टि का नियम स्थान नहीं, केवल अन्तर देखता है।", "The shape of the arrows is the same; the whole picture has only turned by 4 signs. The rule looks at the difference, not at the place."), 13, fill=GREEN, weight="700"))
    fig("11-aspect-rotation", 760, 425, "".join(o))

# ---------------------------------------------------------------- 12 circulant matrix
def f12():
    o = []; x0, y0, c = 110, 70, 27
    o.append(txt(380, 26, T("वही नियम 12 × 12 सारणी के रूप में: मङ्गल किस राशि से किस राशि को देखता है", "the same rule as a 12 × 12 table: from which sign Mars aspects which sign"), 15, weight="700"))
    for i in range(12):
        o.append(txt(x0 + (i + .5) * c, y0 - 8, str(i), 12, fill=BLUE, weight="700")); o.append(txt(x0 - 10, y0 + (i + .5) * c + 4, str(i), 12, fill=ORANGE, weight="700"))
        for j in range(12):
            on = (i - j) % 12 in ASP["ma"]
            o.append(rect(x0 + j * c, y0 + i * c, c, c, PCOL["ma"] if on else "white", LINE, .8))
            if on: o.append(txt(x0 + (j + .5) * c, y0 + (i + .5) * c + 4, "1", 11, fill="white", weight="700"))
    o.append(txt(x0 + 6 * c, y0 - 26, T("मङ्गल की राशि j →", "sign of Mars j →"), 13, fill=BLUE))
    o.append(txt(x0 - 34, y0 + 6 * c, T("देखी गई राशि i ↓", "aspected sign i ↓"), 13, fill=ORANGE, rot=-90))
    X = x0 + 12 * c + 30
    o.append(txt(X, y0 + 40, T("हर स्तंभ पिछले स्तंभ जैसा ही है,", "Each column is the same as the"), 13, "start"))
    o.append(txt(X, y0 + 60, T("बस एक खाना नीचे खिसका हुआ।", "one before, moved down one cell."), 13, "start"))
    o.append(txt(X, y0 + 100, T("इसलिए पूरी सारणी में जानकारी", "So the whole table holds only"), 13, "start"))
    o.append(txt(X, y0 + 120, T("केवल 12 अंकों की है:", "12 numbers of information:"), 13, "start"))
    for d in range(12):
        on = d in ASP["ma"]; o.append(rect(X + d * 17, y0 + 134, 17, 20, PCOL["ma"] if on else "white", LINE, .8)); o.append(txt(X + d * 17 + 8.5, y0 + 172, str(d), 10, fill=MUTE))
    o.append(txt(X, y0 + 200, "c[d],  d = (i − j) mod 12", 13, "start", weight="700"))
    o.append(txt(X, y0 + 240, T("ऐसी सारणी को गणित में", "Mathematics calls such a table"), 13, "start"))
    o.append(txt(X, y0 + 260, T("“चक्रीय मातृका” कहते हैं।", "a “circulant matrix”."), 13, "start", weight="700"))
    fig("12-circulant", 760, 420, "".join(o))

# ---------------------------------------------------------------- 13 gochar tables
GOOD = dict(su=[3, 6, 10, 11], ch=[1, 3, 6, 7, 10, 11], ma=[3, 6, 11], bu=[2, 4, 6, 8, 10, 11], gu=[2, 5, 7, 9, 11], sk=[1, 2, 3, 4, 5, 8, 9, 11, 12], sa=[3, 6, 11])
VEDHA = dict(su={3: 9, 6: 12, 10: 4, 11: 5}, ch={1: 5, 3: 9, 6: 12, 7: 2, 10: 4, 11: 8}, ma={3: 12, 6: 9, 11: 5}, bu={2: 5, 4: 3, 6: 9, 8: 1, 10: 8, 11: 12},
             gu={2: 12, 5: 4, 7: 3, 9: 10, 11: 8}, sk={1: 8, 2: 7, 3: 1, 4: 10, 5: 9, 8: 5, 9: 11, 11: 6, 12: 3}, sa={3: 12, 6: 9, 11: 5})
SEVEN = "su ch ma bu gu sk sa".split()
def f13():
    o = []; x0, y0, cw, ch = 170, 80, 44, 36
    o.append(txt(380, 26, T("गोचर: जन्म-चन्द्र से किस भाव में कौन-सा ग्रह शुभ है (फलदीपिका, अध्याय 26)", "transit: in which house from the natal Moon each planet is favourable (Phaladeepika, ch. 26)"), 15, weight="700"))
    o.append(txt(x0 - 14, y0 - 28, T("भाव h", "house h"), 12, "end", ORANGE)); o.append(txt(x0 - 14, y0 - 10, T("अन्तर d", "difference d"), 12, "end", BLUE))
    for h in range(1, 13):
        o.append(txt(x0 + (h - .5) * cw, y0 - 28, str(h), 13, fill=ORANGE, weight="700")); o.append(txt(x0 + (h - .5) * cw, y0 - 10, str(h - 1), 13, fill=BLUE, weight="700"))
    for i, g in enumerate(SEVEN):
        o.append(tag(x0 - 90, y0 + (i + .5) * ch, g)); o.append(txt(x0 - 76, y0 + (i + .5) * ch + 5, PL[g], 14, "start"))
        for h in range(1, 13):
            on = h in GOOD[g]
            o.append(rect(x0 + (h - 1) * cw, y0 + i * ch, cw, ch, GREEN if on else "white", LINE, .8))
            if on: o.append(txt(x0 + (h - .5) * cw, y0 + (i + .5) * ch + 5, "1", 14, fill="white", weight="700"))
        o.append(txt(x0 + 12 * cw + 12, y0 + (i + .5) * ch + 5, str(len(GOOD[g])), 13, "start", MUTE))
    o.append(txt(380, y0 + 7 * ch + 30, T("हर पंक्ति 12 अंकों (0 या 1) की सारणी Φ है; फल = Φ(ग्रह की राशि − चन्द्र की राशि)", "each row is a table Φ of 12 numbers (0 or 1); result = Φ(sign of planet − sign of Moon)"), 13))
    fig("13-gochar-table", 760, 385, "".join(o))

# ---------------------------------------------------------------- 14 ashtakavarga worked example
BAV_SU = dict(su=[1, 2, 4, 7, 8, 9, 10, 11], ch=[3, 6, 10, 11], ma=[1, 2, 4, 7, 8, 9, 10, 11], bu=[3, 5, 6, 9, 10, 11, 12], gu=[5, 6, 9, 11], sk=[6, 7, 12], sa=[1, 2, 4, 7, 8, 9, 10, 11], lg=[3, 4, 6, 10, 11, 12])
POS14 = dict(su=0, ch=4, ma=7, bu=11, gu=2, sk=1, sa=9, lg=5)
def f14():
    o = []; x0, y0, cw, ch = 200, 78, 40, 30
    o.append(txt(380, 26, T("सूर्य का अष्टकवर्ग: आठ दाता, हर एक अपनी जगह से गिनकर बिंदु देता है", "the Sun's ashtakavarga: eight givers, each counting from its own place"), 15, weight="700"))
    for r in range(12): o.append(txt(x0 + (r + .5) * cw, y0 - 22, SIGNS[r], 9, fill=MUTE)); o.append(txt(x0 + (r + .5) * cw, y0 - 8, str(r), 12, fill=BLUE, weight="700"))
    tot = [0] * 12
    for i, k in enumerate("su ch ma bu gu sk sa lg".split()):
        y = y0 + i * ch
        o.append(tag(x0 - 150, y + ch / 2, k)); o.append(txt(x0 - 138, y + ch / 2 + 5, f"{PL[k]}  ({T('राशि','sign')} {POS14[k]})", 12, "start"))
        for r in range(12):
            on = ((r - POS14[k]) % 12 + 1) in BAV_SU[k]; tot[r] += on
            o.append(rect(x0 + r * cw, y, cw, ch, PCOL[k] if on else "white", LINE, .8))
            if r == POS14[k]: o.append(rect(x0 + r * cw + 2, y + 2, cw - 4, ch - 4, "none", INK, 2))
            if on: o.append(txt(x0 + (r + .5) * cw, y + ch / 2 + 4, "1", 12, fill="white", weight="700"))
    y = y0 + 8 * ch + 10
    o.append(txt(x0 - 138, y + 20, T("जोड़ = बिंदु", "sum = bindus"), 13, "start", weight="700"))
    for r in range(12):
        o.append(rect(x0 + r * cw, y, cw, 30, LY, INK, 1.2)); o.append(txt(x0 + (r + .5) * cw, y + 21, str(tot[r]), 15, weight="700"))
    o.append(txt(x0 + 12 * cw + 10, y + 21, f"= {sum(tot)}", 14, "start", weight="700"))
    o.append(txt(380, y + 56, T("काला घेरा = दाता की अपनी राशि। हर पंक्ति वही नियत सारणी है, बस दाता की राशि जितनी खिसकी हुई।", "black frame = the giver's own sign. Each row is the same fixed table, shifted by the giver's sign."), 13))
    o.append(txt(380, y + 76, T("(स्थितियाँ बनावटी हैं, केवल उदाहरण के लिए)", "(positions are made up, for illustration only)"), 11, fill=MUTE))
    assert sum(tot) == 48
    fig("14-ashtakavarga", 760, 430, "".join(o))

# ---------------------------------------------------------------- 15 the seven basic patterns
def pat(m): return [math.cos(2 * math.pi * m * d / 12) for d in range(12)]
def f15():
    o = [txt(380, 26, T("सात मूल लहरें: चक्र की 12 राशियों पर m बार ऊपर-नीचे", "the seven basic waves: m ups and downs round the 12 signs"), 15, weight="700")]
    pw, ph = 200, 70
    for m in range(7):
        col = m % 3; row = m // 3
        x = 50 + col * 235; y = 60 + row * 135
        if m == 6: x = 50 + 235
        o.append(rect(x - 8, y - 22, pw + 16, ph + 62, "white", LGREY, 1, 8))
        o.append(txt(x, y - 4, f"m = {m}", 14, "start", weight="700"))
        o.append(txt(x + pw, y - 4, T("सम", "level") if m == 0 else T(f"{m} बार", f"{m} time" + ("s" if m > 1 else "")), 12, "end", MUTE))
        o.append(bars(x, y + 4, pw, ph, pat(m), 1, labels=[str(d) for d in range(12)], size=9))
    o.append(txt(380, 472, T("नीला = ऊपर (धन), नारंगी = नीचे (ऋण)। नीचे के अंक: अन्तर d = 0 … 11", "blue = up (plus), orange = down (minus). numbers below: difference d = 0 … 11"), 13, fill=MUTE))
    fig("15-seven-waves", 760, 490, "".join(o))

# ---------------------------------------------------------------- 16 building a table out of waves
def f16():
    o = [txt(380, 26, T("“स्थान + सातवीं दृष्टि” की सारणी चार लहरों के जोड़ से बनती है", "the table “position + seventh aspect” is the sum of four waves"), 15, weight="700")]
    parts = [(0, 1 / 6, "1/6 × (m = 0)"), (2, 2 / 6, "2/6 × (m = 2)"), (4, 2 / 6, "2/6 × (m = 4)"), (6, 1 / 6, "1/6 × (m = 6)")]
    pw, ph = 300, 50; x = 60; run = [0] * 12
    for i, (m, wgt, lab) in enumerate(parts):
        y = 56 + i * 92; v = [wgt * p for p in pat(m)]; run = [a + b for a, b in zip(run, v)]
        o.append(txt(x, y - 6, lab, 13, "start", weight="700")); o.append(bars(x, y, pw, ph, v, .4))
        o.append(txt(x + pw + 30, y + ph / 2 + 6, "+" if i else "", 22, weight="700"))
        o.append(txt(430, y - 6, T("अब तक का जोड़", "sum so far"), 12, "start", MUTE)); o.append(bars(430, y, 270, ph, run, 1.05, pos=GREEN, neg=RED))
    y = 56 + 4 * 92 + 6
    o.append(rect(410, y - 24, 320, 96, LY, YELLOW, 1, 8))
    o.append(txt(430, y - 6, T("पूरा जोड़ = सारणी", "full sum = the table"), 13, "start", weight="700"))
    o.append(bars(430, y, 270, 44, [round(v, 9) for v in run], 1.05, pos=GREEN, labels=[str(d) for d in range(12)], size=10))
    o.append(txt(60, y + 14, T("d = 0 और d = 6 पर ठीक 1,", "exactly 1 at d = 0 and d = 6,"), 14, "start")); o.append(txt(60, y + 36, T("बाकी दस जगह ठीक 0।", "exactly 0 at the other ten places."), 14, "start"))
    assert all(abs(run[d] - (1 if d in (0, 6) else 0)) < 1e-9 for d in range(12))
    fig("16-build-table", 760, 520, "".join(o))

# ---------------------------------------------------------------- 17 recipe of the seven gochar tables
def hat(tab): return [sum(tab[d] * cmath.exp(-2j * math.pi * m * d / 12) for d in range(12)) for m in range(7)]
def f17():
    o = [txt(380, 26, T("सात गोचर-सारणियों का “नुस्खा”: किस लहर की कितनी मात्रा", "the “recipe” of the seven transit tables: how much of each wave"), 15, weight="700")]
    x0, y0, cw, ch = 190, 70, 70, 40
    for m in range(7): o.append(txt(x0 + (m + .5) * cw, y0 - 10, f"m = {m}", 13, fill=BLUE, weight="700"))
    for i, g in enumerate(SEVEN):
        tab = [1 if (d + 1) in GOOD[g] else 0 for d in range(12)]; hh = [abs(z) for z in hat(tab)]
        o.append(tag(x0 - 90, y0 + (i + .5) * ch, g)); o.append(txt(x0 - 76, y0 + (i + .5) * ch + 5, PL[g], 14, "start"))
        for m in range(7):
            v = hh[m]; o.append(rect(x0 + m * cw, y0 + i * ch, cw, ch, "white", LGREY, 1))
            if v > 1e-9:
                r = 4 + 14 * math.sqrt(v / 9); o.append(circ(x0 + (m + .5) * cw, y0 + (i + .5) * ch, r, BLUE if m else MUTE, "none", 0))
            else:
                o.append(txt(x0 + (m + .5) * cw, y0 + (i + .5) * ch + 5, "0", 13, fill=RED, weight="700"))
    y = y0 + 7 * ch + 28
    o.append(txt(380, y, T("गोले का आकार = उस लहर की मात्रा (m = 0 का गोला = सारणी में 1 की कुल गिनती)", "size of a dot = amount of that wave (the m = 0 dot = how many 1s the table has)"), 13))
    o.append(txt(380, y + 22, T("लगभग हर खाने में कुछ है: लहरों में लिखने से सारणी छोटी नहीं होती, उसकी बनावट दिखती है।", "almost every cell holds something: writing in waves does not shorten a table, it shows its structure."), 13, fill=GREEN, weight="700"))
    fig("17-recipes", 760, 420, "".join(o))

# ---------------------------------------------------------------- 18 Jupiter: table and recipe, all integers
def f18():
    o = [txt(380, 26, T("गुरु: “स्थान + दृष्टियाँ” (d = 0, 4, 6, 8) और उसका नुस्खा, सब पूर्णांक", "Jupiter: “position + aspects” (d = 0, 4, 6, 8) and its recipe, all whole numbers"), 15, weight="700")]
    cx, cy = 190, 215
    o.append(ring(cx, cy, 85, 130, 12, lambda i: PCOL["gu"] if i in (0, 4, 6, 8) else LGREY, lambda i: str(i), 14, lambda i: "white" if i in (0, 4, 6, 8) else MUTE, weight="700"))
    o.append(txt(cx, cy + 5, "c[d]", 16, weight="700")); o.append(txt(cx, cy + 170, T("सारणी: 12 में से 4 जगह 1", "table: 1 at 4 of 12 places"), 13))
    tab = [1 if d in (0, 4, 6, 8) else 0 for d in range(12)]; hh = [round(z.real) for z in hat(tab)]
    assert hh == [4, -1, 1, 2, 1, -1, 4] and all(abs(z.imag) < 1e-9 for z in hat(tab))
    o.append(line(345, 215, 400, 215, INK, 2.5, None, True))
    o.append(bars(430, 120, 290, 170, hh, 4.6, labels=[f"m={m}" for m in range(7)], size=12, numbers=True, numfmt=lambda v: str(v).replace("-", "−")))
    o.append(txt(575, 340, "ĉ[m] = 4, −1, 1, 2, 1, −1, 4", 15, weight="700")); o.append(txt(575, 385, T("नुस्खा: सात अंक", "recipe: seven numbers"), 13))
    fig("18-jupiter", 760, 410, "".join(o))

# ---------------------------------------------------------------- 19 omega: one step of the hand
def f19():
    o = [txt(380, 26, T("ω = घड़ी की सुई का एक कदम (30°)।  लहर m = हर राशि पर सुई m कदम चलती है", "ω = one step of a clock hand (30°).  wave m = the hand moves m steps per sign"), 15, weight="700")]
    sup = "⁰¹²³⁴⁵⁶⁷⁸⁹"
    def s(k): return "ω" + "".join(sup[int(c)] for c in str(k))
    def dial(cx, cy, m, title):
        q = [circ(cx, cy, 80, "white", INK, 1.5)]
        for k in range(12):
            x, y = P(cx, cy, 80, k * 30); q.append(circ(x, y, 3.5, INK, INK)); x, y = P(cx, cy, 99, k * 30); q.append(txt(x, y + 5, s(k) if m == 1 else str(k), 12, fill=MUTE))
        seen = []
        for d in range(12 if m == 1 else 12 // math.gcd(12, m) + 1):
            k = (m * d) % 12
            if d > 0:
                x1, y1 = P(cx, cy, 80, kprev * 30); x2, y2 = P(cx, cy, 80, k * 30)
                if m == 1: q.append(curve(cx, cy, 80, kprev * 30, kprev * 30 + 30, BLUE, 2.5, d < 12))
                else: q.append(line(x1, y1, x2, y2, BLUE, 2.5, None, True))
            kprev = k
        x, y = P(cx, cy, 64, 0); q.append(line(cx, cy, x, y, ORANGE, 3.5, None, True)); q.append(circ(cx, cy, 4, INK, INK))
        q.append(txt(cx, cy + 140, title, 12, weight="700"))
        return "".join(q)
    o.append(dial(130, 180, 1, T("m = 1: एक-एक कदम, 12 में चक्र पूरा", "m = 1: one step at a time, round in 12")))
    o.append(dial(380, 180, 3, T("m = 3: तीन-तीन कदम, 4 में चक्र पूरा", "m = 3: three steps at a time, round in 4")))
    o.append(dial(630, 180, 4, T("m = 4: चार-चार कदम, 3 में चक्र पूरा", "m = 4: four steps at a time, round in 3")))
    o.append(txt(380, 368, T("12 कदम के बाद सुई वहीं लौट आती है: ω¹² = 1।  छह कदम = उलटी दिशा: ω⁶ = −1", "after 12 steps the hand is back where it began: ω¹² = 1.  six steps = the opposite direction: ω⁶ = −1"), 14))
    fig("19-omega", 760, 385, "".join(o))

# ---------------------------------------------------------------- 20 mirror symmetry
def f20():
    o = [txt(380, 26, T("दर्पण-समता: आगे और पीछे एक जैसा?", "mirror symmetry: the same forwards and backwards?"), 15, weight="700")]
    def one(cx, g, ok, note):
        cy = 190; R = 105; q = []
        q.append(ring(cx, cy, R - 34, R, 12, lambda i: LO if i in ASP[g] else (LB if i == 0 else LGREY), lambda i: str(i), 12))
        x1, y1 = P(cx, cy, R + 40, 15); x2, y2 = P(cx, cy, R + 14, 195); q.append(line(x1, y1 + 0, x2, y2, PURPLE, 1.5, "6 4"))
        x0, y0 = P(cx, cy, R - 42, 15)
        for d in ASP[g]:
            x, y = P(cx, cy, R - 42, (d + .5) * 30); q.append(line(x0, y0, x, y, PCOL[g], 2.2, None, True))
            md = (-d) % 12
            if md not in ASP[g]:
                x, y = P(cx, cy, R + 15, (md + .5) * 30); q.append(circ(x, y, 11, "white", RED, 2)); q.append(txt(x, y + 5, "?", 14, fill=RED, weight="700"))
        x, y = P(cx, cy, R + 18, 15); q.append(planet(x, y, g))
        q.append(txt(cx, cy + R + 48, f"{PL[g]}: d = " + ", ".join(map(str, ASP[g])), 14, weight="700"))
        q.append(txt(cx, cy + R + 70, note, 12, fill=GREEN if ok else RED, weight="700"))
        return "".join(q)
    o.append(one(135, "gu", True, T("4 ↔ 8 जोड़ी है: समता बनी", "4 ↔ 8 is a pair: kept")))
    o.append(one(380, "ma", False, T("3 है, 9 नहीं; 7 है, 5 नहीं: टूटी", "3 but no 9; 7 but no 5: broken")))
    o.append(one(625, "sa", False, T("2 है, 10 नहीं; 9 है, 3 नहीं: टूटी", "2 but no 10; 9 but no 3: broken")))
    o.append(txt(380, 400, T("बैंगनी रेखा = दर्पण। d का प्रतिबिंब 12 − d है। घुमाव-समता तीनों में बनी रहती है।", "purple line = the mirror. The image of d is 12 − d. Rotation symmetry holds in all three."), 13))
    fig("20-mirror", 760, 420, "".join(o))

# ---------------------------------------------------------------- 21 fixed tables: own sign and exaltation
LORD = "ma sk bu ch su bu sk ma gu sa sa gu".split()
EX = dict(su=0, ch=1, ma=9, bu=5, gu=3, sk=11, sa=6)
def f21():
    o = [txt(380, 26, T("राशिचक्र पर जड़ी हुई सारणियाँ: स्वराशि और उच्च-नीच", "tables fixed on the zodiac: own sign, and exaltation and debilitation"), 15, weight="700")]
    cx, cy = 200, 225
    o.append(ring(cx, cy, 105, 150, 12, lambda i: PCOL[LORD[i]], lambda i: PL[LORD[i]], 11, lambda i: "white", weight="700"))
    o.append(ring(cx, cy, 62, 105, 12, lambda i: "white", lambda i: SIGNS[i], 9, lambda i: MUTE, LGREY))
    x1, y1 = P(cx, cy, 168, 120); x2, y2 = P(cx, cy, 168, 300); o.append(line(x1, y1, x2, y2, PURPLE, 2, "6 4"))
    o.append(txt(x1 + 4, y1 + 16, T("दर्पण", "mirror"), 12, "start", PURPLE))
    o.append(txt(cx, cy + 4, T("स्वामी", "lords"), 14, weight="700"))
    o.append(txt(cx, 410, T("रेखा के दोनों ओर वही स्वामी", "the same lords on both sides of the line"), 12))
    o.append(txt(cx, 428, T("(रेखा से सटी जोड़ी: चन्द्र और सूर्य)", "(the pair next to the line: Moon and Sun)"), 11, fill=MUTE))
    x0, y0, cw, ch = 440, 90, 24, 30
    for r in range(12): o.append(txt(x0 + (r + .5) * cw, y0 - 8, str(r), 11, fill=BLUE, weight="700"))
    for i, g in enumerate(SEVEN):
        o.append(txt(x0 - 8, y0 + (i + .5) * ch + 5, PL[g], 12, "end"))
        for r in range(12):
            v = 1 if r == EX[g] else -1 if r == (EX[g] + 6) % 12 else 0
            o.append(rect(x0 + r * cw, y0 + i * ch, cw, ch, GREEN if v > 0 else RED if v < 0 else "white", LGREY, 1))
            if v: o.append(txt(x0 + (r + .5) * cw, y0 + (i + .5) * ch + 5, "+1" if v > 0 else "−1", 10, fill="white", weight="700"))
    o.append(txt(x0 + 6 * cw, y0 + 7 * ch + 24, T("उच्च (+1) और नीच (−1) सदा 6 राशि दूर", "exaltation (+1) and debilitation (−1), always 6 signs apart"), 12))
    o.append(txt(x0 + 6 * cw, y0 + 7 * ch + 44, T("ये सारणियाँ राशि का नाम देखती हैं, अन्तर नहीं", "these tables look at the name of the sign, not at a difference"), 12, fill=RED, weight="700"))
    fig("21-fixed-tables", 760, 445, "".join(o))

# ---------------------------------------------------------------- 22 vedha
def f22():
    o = [txt(380, 26, T("वेध: तीन पिंडों का संबंध (चन्द्र, सूर्य, कोई तीसरा ग्रह)", "vedha: a relation among three bodies (Moon, Sun, some third planet)"), 15, weight="700")]
    cx, cy = 190, 215; R = 125
    def fl(i): return LB if i == 0 else LG if i == 2 else LR if i == 8 else LGREY
    o.append(ring(cx, cy, R - 40, R, 12, fl, lambda i: str(i + 1), 13))
    for i, k in ((0, "ch"), (2, "su"), (8, "ma")):
        x, y = P(cx, cy, R + 18, (i + .5) * 30); o.append(planet(x, y, k))
    x1, y1 = P(cx, cy, R - 48, 8.5 * 30); x2, y2 = P(cx, cy, R - 48, 2.5 * 30); o.append(line(x1, y1, x2, y2, RED, 2.5, None, True))
    o.append(txt(cx, cy - 4, T("भाव", "houses"), 13, fill=MUTE)); o.append(txt(cx, cy + 14, T("चन्द्र से", "from Moon"), 12, fill=MUTE))
    o.append(txt(cx, cy + R + 56, T("सूर्य तीसरे भाव में: शुभ।", "Sun in the 3rd house: favourable."), 13, fill=GREEN, weight="700"))
    o.append(txt(cx, cy + R + 76, T("पर मङ्गल नौवें में है: शुभ फल रुक गया।", "But Mars is in the 9th: the result is blocked."), 13, fill=RED, weight="700"))
    x0, y0, c = 440, 90, 22
    for i in range(12):
        o.append(txt(x0 + (i + .5) * c, y0 - 6, str(i + 1), 10, fill=RED, weight="700")); o.append(txt(x0 - 8, y0 + (i + .5) * c + 4, str(i + 1), 10, fill=GREEN, weight="700"))
        for j in range(12):
            good = (i + 1) in GOOD["su"]; on = good and VEDHA["su"][i + 1] == j + 1
            o.append(rect(x0 + j * c, y0 + i * c, c, c, RED if on else (LG if good else "white"), LGREY, .8))
    o.append(txt(x0 + 6 * c, y0 - 24, T("दूसरे ग्रह का भाव →", "house of the other planet →"), 12, fill=RED))
    o.append(txt(x0 - 42, y0 + 6 * c, T("सूर्य का भाव ↓", "house of the Sun ↓"), 12, fill=GREEN, rot=-90))
    o.append(txt(x0 + 6 * c, y0 + 12 * c + 22, T("हरी पंक्ति = सूर्य का शुभ भाव; लाल खाना = वहाँ कोई ग्रह हो तो वेध", "green row = a good house of the Sun; red cell = a planet there blocks it"), 11))
    o.append(txt(x0 + 6 * c, y0 + 12 * c + 42, T("सारणी के दो सूचक हैं (दो अन्तर): 12 × 12 = 144 खाने", "the table has two indices (two differences): 12 × 12 = 144 cells"), 12, weight="700"))
    fig("22-vedha", 760, 430, "".join(o))

# ---------------------------------------------------------------- 23 dasha self-similar
DAS = [("ke", 7), ("sk", 20), ("su", 6), ("ch", 10), ("ma", 7), ("ra", 18), ("gu", 16), ("sa", 19), ("bu", 17)]
def f23():
    o = [txt(380, 26, T("विंशोत्तरी दशा: हर टुकड़े के भीतर वही नौ अनुपात", "Vimshottari dasha: the same nine proportions inside every piece"), 15, weight="700")]
    x0, w = 40, 680
    def bar(y, h, start, total_label, sub=None):
        x = x0; q = []; spans = []
        for i in range(9):
            k, yr = DAS[(start + i) % 9]; ww = w * yr / 120
            q.append(rect(x, y, ww, h, PCOL[k], "white", 1.5)); q.append(txt(x + ww / 2, y + h / 2 + 4, PL[k], 11 if ww > 40 else 9, fill="white", weight="700"))
            if sub: q.append(txt(x + ww / 2, y + h + 14, sub(yr), 10, fill=MUTE))
            spans.append((x, x + ww)); x += ww
        q.append(txt(x0 + w / 2, y - 8, total_label, 13, "middle", INK, "700"))
        return "".join(q), spans
    b1, s1 = bar(64, 34, 0, T("महादशा: कुल 120 वर्ष", "mahadasha: 120 years in all"), lambda yr: str(yr)); o.append(b1)
    xa, xb = s1[1]
    o.append(line(xa, 118, x0, 162, MUTE, 1, "4 3")); o.append(line(xb, 118, x0 + w, 162, MUTE, 1, "4 3"))
    b2, s2 = bar(190, 34, 1, T("शुक्र की महादशा (20 वर्ष) के भीतर अन्तर्दशाएँ", "antardashas inside Venus's mahadasha (20 years)"), lambda yr: T(f"{yr*20//12 // 1}व {yr*20 % 12 * 0 + (yr*20*12//120) % 12}मा", f"{yr*20//120}y {(yr*20*12//120) % 12}m") if False else f"{yr*20*12//120} " + T("मास", "mo")); o.append(b2)
    xa, xb = s2[1]
    o.append(line(xa, 244, x0, 288, MUTE, 1, "4 3")); o.append(line(xb, 244, x0 + w, 288, MUTE, 1, "4 3"))
    b3, s3 = bar(316, 34, 2, T("शुक्र–सूर्य अन्तर्दशा (12 मास) के भीतर प्रत्यन्तर", "pratyantars inside the Venus–Sun antardasha (12 months)"), lambda yr: f"{yr*3} " + T("दिन", "d")); o.append(b3)
    o.append(txt(380, 396, T("हर स्तर अपने स्वामी से शुरू होता है और उसी क्रम में चलता है; लंबाइयों का अनुपात सदा 7 : 20 : 6 : 10 : 7 : 18 : 16 : 19 : 17", "each level starts from its own lord and runs in the same order; the lengths are always in the ratio 7 : 20 : 6 : 10 : 7 : 18 : 16 : 19 : 17"), 12))
    o.append(txt(380, 418, T("(मास = 30 दिन, वर्ष = 360 दिन मानकर दिखाया है)", "(shown with months of 30 days and years of 360 days)"), 11, fill=MUTE))
    fig("23-dasha", 760, 435, "".join(o))

# ---------------------------------------------------------------- 24 nakshatra lords repeat three times
def f24():
    cx, cy = 380, 295; o = [txt(380, 26, T("27 नक्षत्रों के नौ स्वामी: 120° पर वही क्रम फिर", "nine lords over 27 nakshatras: the same order again every 120°"), 15, weight="700")]
    o.append(ring(cx, cy, 150, 205, 27, lambda i: PCOL[DAS[i % 9][0]], lambda i: PL[DAS[i % 9][0]], 10, lambda i: "white", weight="700"))
    o.append(ring(cx, cy, 120, 150, 27, lambda i: "white", lambda i: str(i + 1), 10, lambda i: MUTE, LGREY))
    o.append(ring(cx, cy, 70, 120, 12, lambda i: LGREY, lambda i: SIGNS[i], 9, lambda i: MUTE))
    for a in (0, 120, 240):
        x1, y1 = P(cx, cy, 40, a); x2, y2 = P(cx, cy, 222, a); o.append(line(x1, y1, x2, y2, RED, 2.5)); x, y = P(cx, cy, 236, a); o.append(txt(x, y + 5, f"{a}°", 13, fill=RED, weight="700"))
    o.append(txt(cx, cy + 5, "27 = 9 × 3", 14, weight="700"))
    o.append(txt(380, 545, T("दशा का स्वामी = नक्षत्र की संख्या mod 9", "lord of the dasha = nakshatra number mod 9"), 13))
    fig("24-nakshatra-lords", 760, 560, "".join(o))

# ---------------------------------------------------------------- 25 verification flow
def f25():
    o = [txt(380, 26, T("जाँच कैसे हुई: दो रास्ते, एक ही प्रश्न, उत्तरों की तुलना", "how the check was done: two routes, one question, answers compared"), 15, weight="700")]
    def box(x, y, w, h, l1, l2, fill, st):
        return rect(x, y, w, h, fill, st, 1.5, 10) + txt(x + w / 2, y + h / 2 - 2, l1, 13, weight="700") + txt(x + w / 2, y + h / 2 + 16, l2, 11, fill=MUTE)
    o.append(box(30, 130, 170, 70, T("ग्रहों की स्थिति", "planet positions"), T("कुंडली + कोई क्षण", "a chart + a moment"), LGREY, LINE))
    o.append(box(280, 60, 200, 70, T("पुराना रास्ता", "old route"), T("सारणी में देखो", "look it up in the table"), LO, ORANGE))
    o.append(box(280, 200, 200, 70, T("नया रास्ता", "new route"), T("लहरों का जोड़, पूर्णांकों में", "sum of waves, in whole numbers"), LB, BLUE))
    o.append(box(560, 130, 170, 70, T("तुलना", "compare"), T("भेद = 0 ?", "differences = 0 ?"), LG, GREEN))
    o.append(line(200, 150, 276, 100, INK, 2, None, True)); o.append(line(200, 180, 276, 230, INK, 2, None, True))
    o.append(line(480, 95, 556, 150, INK, 2, None, True)); o.append(line(480, 235, 556, 180, INK, 2, None, True))
    rows = [(T("घटना-नियम: 262 कुंडली × 7 विषय × 12 क्षण × 40 नियम", "event rules: 262 charts × 7 topics × 12 moments × 40 rules"), "880,320", "880,320"),
            (T("मन-जाल, संस्करण 5 और 6; अष्टकवर्ग के बिंदु", "mind grid, versions 5 and 6; ashtakavarga bindus"), "3 × 20,000", "3 × 20,000"),
            (T("छह शुद्ध वर्ग, हर एक चक्र के हर कला पर", "six pure vargas, each at every arc-minute"), "6 × 21,600", "6 × 21,600"),
            (T("विंशोत्तरी के टुकड़े", "Vimshottari pieces"), "720", "720")]
    y = 310; o.append(txt(60, y, T("क्या जाँचा", "what was checked"), 12, "start", MUTE)); o.append(txt(560, y, T("कितने उत्तर", "answers"), 12, "end", MUTE)); o.append(txt(700, y, T("समान", "equal"), 12, "end", MUTE))
    for i, (a, b, c) in enumerate(rows):
        yy = y + 24 + i * 26; o.append(line(50, yy - 17, 710, yy - 17, LGREY, 1))
        o.append(txt(60, yy, a, 13, "start")); o.append(txt(560, yy, b, 13, "end", weight="700")); o.append(txt(700, yy, c, 13, "end", GREEN, "700"))
    fig("25-verification", 760, 440, "".join(o))

# ---------------------------------------------------------------- 26 shadbala
def f26():
    o = [txt(380, 26, T("षड्बल का कितना भाग सरल लहरों के जोड़ से निकल आता है (R²)", "how much of shadbala a simple sum of waves reproduces (R²)"), 15, weight="700")]
    rows = [(T("दिग्बल", "digbala"), 99), (T("दृग्बल", "drigbala"), 80), (T("चेष्टाबल", "cheshtabala"), 79), (T("स्थानबल", "sthanabala"), 60), (T("कालबल", "kalabala"), 50), (T("कुल षड्बल", "total shadbala"), 60)]
    x0, w = 200, 460
    for i, (n, v) in enumerate(rows):
        y = 60 + i * 44 + (14 if i == 5 else 0)
        o.append(txt(x0 - 12, y + 20, n, 14, "end", weight="700" if i == 5 else "400"))
        o.append(rect(x0, y, w, 28, LGREY, "none", 0, 4)); o.append(rect(x0, y, w * v / 100, 28, GREEN if v >= 79 else YELLOW if i < 5 else BLUE, "none", 0, 4))
        o.append(txt(x0 + w * v / 100 + 8, y + 20, f"{v}%", 14, "start", weight="700"))
    o.append(txt(380, 362, T("कोण पर टिके भाग (दिक्, दृक्, चेष्टा) लहरें हैं; काल और स्थान के भाग सारणियाँ हैं, लहरें नहीं।", "the parts that rest on angles (dig, drik, cheshta) are waves; the kala and sthana parts are tables, not waves."), 13))
    fig("26-shadbala", 760, 380, "".join(o))

# ---------------------------------------------------------------- 27 two readers map
def f27():
    o = [txt(380, 26, T("यह ग्रंथ दो पाठकों के लिए है", "this text is for two readers"), 16, weight="700")]
    def col(x, title, fill, st, items):
        q = [rect(x, 50, 320, 200, fill, st, 1.5, 12), txt(x + 160, 80, title, 15, weight="700")]
        for i, s in enumerate(items): q.append(txt(x + 22, 114 + i * 28, "•  " + s, 13, "start"))
        return "".join(q)
    o.append(col(40, T("ज्योतिषी, जिसे गणित नहीं आता", "the astrologer who knows no mathematics"), LO, ORANGE,
                 T("अध्याय 3: घड़ी की गिनती (mod 12)|अध्याय 3: घुमाना और अन्तर|अध्याय 7: लहरें, धीरे-धीरे|राशि, भाव, दशा पहले से ज्ञात|सूत्र छोड़कर चित्र पढ़ सकते हैं", "chapter 3: clock counting (mod 12)|chapter 3: turning, and differences|chapter 7: waves, slowly|signs, houses, dasha already known|may skip formulas and read the figures").split("|")))
    o.append(col(400, T("गणितज्ञ, जिसे ज्योतिष नहीं आता", "the mathematician who knows no jyotish"), LB, BLUE,
                 T("अध्याय 2: राशि, ग्रह, भाव|अध्याय 2: नक्षत्र, पाद, वर्ग|अध्याय 2: दृष्टि, गोचर, वेध, दशा|mod 12 और DFT पहले से ज्ञात|अध्याय 3 और 7 जल्दी पढ़ सकते हैं", "chapter 2: signs, planets, houses|chapter 2: nakshatra, pada, varga|chapter 2: aspect, transit, vedha, dasha|mod 12 and the DFT already known|may skim chapters 3 and 7").split("|")))
    o.append(txt(380, 282, T("अध्याय 4 से दोनों साथ चलते हैं", "from chapter 4 on, both walk together"), 14, fill=GREEN, weight="700"))
    fig("27-two-readers", 760, 300, "".join(o))

# ---------------------------------------------------------------- 28 pada formulas worked
def f28():
    o = [txt(380, 26, T("एक ही अंक p से तीनों उत्तर: ग्रह 101° पर", "three answers from one number p: planet at 101°"), 15, weight="700")]
    def box(x, y, w, h, l1, l2, fill, st, s1=15):
        return rect(x, y, w, h, fill, st, 1.5, 10) + txt(x + w / 2, y + h / 2 - 3, l1, s1, weight="700") + txt(x + w / 2, y + h / 2 + 17, l2, 12, fill=MUTE)
    o.append(box(40, 120, 150, 64, "101°", T("= 6060 कला", "= 6060 kala"), LGREY, LINE))
    o.append(box(250, 120, 190, 64, "p = ⌊6060 / 200⌋ = 30", T("पाद की संख्या", "the pada number"), LY, YELLOW))
    o.append(line(190, 152, 246, 152, INK, 2, None, True))
    ys = [50, 120, 190]
    labs = [("⌊30 / 9⌋ = 3", T("राशि: कर्क", "sign: Cancer"), LR, RED), ("⌊30 / 4⌋ = 7", T("नक्षत्र: पुष्य (आठवाँ)", "nakshatra: Pushya (the eighth)"), LB, BLUE), ("30 mod 12 = 6", T("नवांश-राशि: तुला", "navamsha sign: Libra"), LG, GREEN)]
    for y, (a, b, f, s) in zip(ys, labs):
        o.append(box(520, y, 210, 64, a, b, f, s)); o.append(line(440, 152, 516, y + 32, INK, 2, None, True))
    o.append(txt(380, 290, T("गिनती 0 से है: राशि 3 = चौथी राशि, नक्षत्र 7 = आठवाँ नक्षत्र।  ⌊x⌋ = x का पूर्णांक भाग", "counting starts at 0: sign 3 = the fourth sign, nakshatra 7 = the eighth.  ⌊x⌋ = the whole-number part of x"), 13, fill=MUTE))
    fig("28-pada-formulas", 760, 310, "".join(o))

# ---------------------------------------------------------------- 29 saptamsha odd/even
def f29():
    o = [txt(380, 26, T("सप्तांश: विषम राशि में स्वराशि से, सम राशि में सातवीं से।  7 × r mod 12", "saptamsha: from the sign itself in odd signs, from the seventh in even signs.  7 × r mod 12"), 15, weight="700")]
    cw = 54; xs = 380 - 6 * cw; y = 56
    for r in range(12):
        s = (7 * r) % 12; odd = r % 2 == 0
        o.append(rect(xs + r * cw, y, cw, 28, LO if odd else LB, "white", 2)); o.append(txt(xs + (r + .5) * cw, y + 19, SIGNS[r], 10))
        o.append(txt(xs + (r + .5) * cw, y + 46, T("विषम", "odd") if odd else T("सम", "even"), 10, fill=ORANGE if odd else BLUE))
        o.append(txt(xs + (r + .5) * cw, y + 64, f"7×{r}={7*r}", 10, fill=MUTE))
        o.append(line(xs + (r + .5) * cw, y + 68, xs + (r + .5) * cw, y + 86, INK, 1.2, None, True))
        o.append(rect(xs + r * cw, y + 88, cw, 28, LO if odd else LB, "white", 2)); o.append(txt(xs + (r + .5) * cw, y + 107, SIGNS[s], 10, weight="700"))
        o.append(txt(xs + (r + .5) * cw, y + 132, "+0" if odd else "+6", 12, fill=ORANGE if odd else BLUE, weight="700"))
    o.append(txt(380, y + 162, T("7r − r = 6r.  r सम अंक हो तो 6r ≡ 0 (वही राशि); विषम अंक हो तो 6r ≡ 6 (सातवीं राशि)।", "7r − r = 6r.  If r is an even number 6r ≡ 0 (the same sign); if odd, 6r ≡ 6 (the seventh sign)."), 13))
    o.append(txt(380, y + 184, T("ध्यान दें: पहली राशि (मेष) की संख्या r = 0 है, इसलिए “विषम राशि” की संख्या सम अंक होती है।", "Note: the first sign (Aries) has number r = 0, so an “odd sign” has an even number."), 12, fill=MUTE))
    fig("29-saptamsha", 760, 260, "".join(o))

# ---------------------------------------------------------------- 30 additive vs product
def f30():
    o = [txt(380, 26, T("जोड़ और गुणा का भेद: अष्टकवर्ग बनाम वेध", "the difference between a sum and a product: ashtakavarga versus vedha"), 15, weight="700")]
    o.append(rect(30, 50, 340, 230, LG, GREEN, 1.5, 12)); o.append(txt(200, 78, T("अष्टकवर्ग: जोड़", "ashtakavarga: a sum"), 15, weight="700"))
    for i, k in enumerate("su ch ma bu".split()):
        o.append(tag(70 + i * 76, 120, k, r=14)); o.append(txt(70 + i * 76, 150, "0 / 1", 12));
        if i < 3: o.append(txt(108 + i * 76, 125, "+", 20, weight="700"))
    o.append(txt(320, 125, "+ …", 16)); o.append(txt(200, 195, T("हर दाता का भाग अलग-अलग जुड़ता है।", "each giver's share is added on its own."), 13))
    o.append(txt(200, 217, T("एक दाता को हटाओ तो बस उसका", "take one giver away and only its"), 13)); o.append(txt(200, 237, T("भाग घटता है; बाकी जस के तस।", "share goes; the rest stay as they were."), 13))
    o.append(rect(390, 50, 340, 230, LR, RED, 1.5, 12)); o.append(txt(560, 78, T("वेध: गुणा", "vedha: a product"), 15, weight="700"))
    o.append(txt(560, 128, "Φ × (1 − V) × (1 − V) × …", 17, weight="700"))
    o.append(txt(560, 195, T("किसी एक ग्रह का V = 1 हुआ तो", "if V = 1 for any one planet,"), 13)); o.append(txt(560, 217, T("पूरा गुणनफल 0: सारा शुभ फल रुक गया।", "the whole product is 0: all the good result is blocked."), 13))
    o.append(txt(560, 237, T("एक ग्रह का भाग दूसरे की स्थिति पर टिका है।", "one planet's share depends on where another stands."), 13))
    fig("30-sum-vs-product", 760, 300, "".join(o))

for f in (f01, f02, f03, f04, f05, f06, f07, f08, f09, f10, f11, f12, f13, f14, f15, f16, f17, f18, f19, f20, f21, f22, f23, f24, f25, f26, f27, f28, f29, f30):
    f()
open(f"{OUT}/_list.txt", "w").write("\n".join(f"{n} {w} {h}" for n, w, h in FIGS))
print(len(FIGS), "figures")
