// शास्त्रीय "शिक्षक" (2026-12-07): हर शास्त्रीय विधि एक अलग हाँ/ना नियम। कोई वज़न नहीं, कोई गुणा नहीं।
// घटना = { H: भाव (पहला मुख्य), K: कारक, v: वर्ग }  (BPHS भावाध्याय, स्थिर कारक, अध्याय 6)
// दशा-नियम (BPHS दशाफल; लघु पाराशरी "संबंधी"): दशानाथ मुख्य भाव का स्वामी / उसमें बैठा / उसे देखता / कारक / भावेश-कारक से युत,
//   तीन लग्नों से: लग्न (L), चंद्र (C), वर्ग (V). गोचर-नियम (फलदीपिका 26; अष्टकवर्ग BPHS 66+): गुरु, शनि, राहु-केतु का मुख्य भाव,
//   भावेश और कारक पर आना। चर दशा (जैमिनी, के.एन. राव पाठ): दशा-राशि मुख्य भाव की राशि या उसकी सप्तम, या चर कारक की राशि।
import { chart, vimshottari, dashaAt, sidereal, place, DRISHTI, GRAHAS, RASHI_LORD } from "../../engine/jyotish.js";
import { varga } from "../../engine/varga.js";
import { ashtakavarga } from "../../engine/ashtaka.js";
import { charaKarakas, charaDasha } from "../../engine/jaimini.js";

const hOf = (asc, r) => ((r - asc + 12) % 12) + 1, rOf = (asc, h) => (asc + h - 1) % 12;
const touches = (g, r) => [r, ...DRISHTI[g].map((k) => (r + k - 1) % 12)];
const CK = { 7: "DK", 5: "PK", 10: "AmK", 4: "MK", 3: "BK", 9: "BK", 1: "AK", 6: "GK" }; // भाव → चर कारक (9 पिता के लिए BK एक मत है: अनुमान)

export function natal(birth, lat, lon) {
  const c = chart(birth, lat, lon), pos = Object.fromEntries(GRAHAS.map((g) => [g, c.grahas[g].rashi]));
  const frames = (v) => ({ L: { asc: c.lagna.rashi, pos }, C: { asc: pos.ch, pos }, V: { asc: varga(v, c.lagna.lon), pos: Object.fromEntries(GRAHAS.map((g) => [g, varga(v, c.grahas[g].lon)])) } });
  return { c, pos, frames, av: ashtakavarga(c), ck: charaKarakas(c), cd: charaDasha(c, birth, 120), dashas: vimshottari(birth, c.grahas.ch.lon, 120) };
}
const own = (F, g, h) => RASHI_LORD[rOf(F.asc, h)] === g, sits = (F, g, h) => hOf(F.asc, F.pos[g]) === h, looks = (F, g, h) => touches(g, F.pos[g]).slice(1).includes(rOf(F.asc, h));
// राहु-केतु अपने राशिपति की तरह (BPHS: शनिवत् राहु, कुजवत् केतु एक मत; यहाँ राशिपति-मत)
const eff = (F, g) => (g === "ra" || g === "ke" ? [g, RASHI_LORD[F.pos[g]]] : [g]);

export function features(n, E, t) {
  const Fs = n.frames(E.v), L = Fs.L, h0 = E.H[0], f = {}, D = dashaAt(n.dashas, n.dmap ? n.dmap(t) : t);
  const bhavesh = RASHI_LORD[rOf(L.asc, h0)], near = new Set([bhavesh, ...E.K]);
  const levels = { MD: D.maha.lord, AD: D.antar.lord, PD: D.pratyantar?.lord };
  const linkL = {};
  for (const [X, g] of Object.entries(levels)) {
    const e = eff(L, g);
    f[`${X}.स्वामी`] = +e.some((x) => own(L, x, h0)); f[`${X}.बैठा`] = +sits(L, g, h0); f[`${X}.दृष्टि`] = +looks(L, g, h0);
    f[`${X}.कारक`] = +E.K.includes(g); f[`${X}.युति`] = +[...near].some((o) => o !== g && n.pos[o] === n.pos[g]);
    f[`${X}.गौण-भाव`] = +E.H.slice(1).some((h) => e.some((x) => own(L, x, h)) || sits(L, g, h));
    f[`${X}.चंद्र-से`] = +(eff(Fs.C, g).some((x) => own(Fs.C, x, h0)) || sits(Fs.C, g, h0));
    f[`${X}.वर्ग-में`] = +(eff(Fs.V, g).some((x) => own(Fs.V, x, h0)) || sits(Fs.V, g, h0));
    linkL[X] = f[`${X}.स्वामी`] || f[`${X}.बैठा`] || f[`${X}.दृष्टि`] || f[`${X}.कारक`] || f[`${X}.युति`];
  }
  f["MD+AD.जुड़े"] = +(linkL.MD && linkL.AD); f["AD+PD.जुड़े"] = +(linkL.AD && linkL.PD);
  const tr = Object.fromEntries(["gu", "sa", "ra", "ke"].map((g) => [g, place(sidereal(g, t)).rashi]));
  for (const [g, nm] of [["gu", "गुरु"], ["sa", "शनि"]]) {
    const T = touches(g, tr[g]);
    f[`${nm}.भाव-लग्न`] = +T.includes(rOf(L.asc, h0)); f[`${nm}.भाव-चंद्र`] = +T.includes(rOf(Fs.C.asc, h0));
    f[`${nm}.भावेश-पर`] = +T.includes(n.pos[bhavesh]); f[`${nm}.कारक-पर`] = +E.K.some((k) => T.includes(n.pos[k]));
    f[`${nm}.अष्टक≥4`] = +(n.av.bav[g][tr[g]] >= 4);
  }
  f["गुरु+शनि.भाव"] = +(f["गुरु.भाव-लग्न"] && f["शनि.भाव-लग्न"]);
  f["शनि.भाव-में"] = +(tr.sa === rOf(L.asc, h0) || tr.sa === rOf(Fs.C.asc, h0));
  const ax = [tr.ra, tr.ke];
  f["राहु-केतु.भाव"] = +(ax.includes(rOf(L.asc, h0)) || ax.includes(rOf(Fs.C.asc, h0)));
  f["राहु-केतु.भावेश/कारक"] = +[bhavesh, ...E.K].some((k) => ax.includes(n.pos[k]));
  const cd = n.cd?.find((d) => +d.start <= +t && +t < +d.end);
  if (cd) { const hr = rOf(L.asc, h0); f["चर.भाव-राशि"] = +(cd.rashi === hr || cd.rashi === (hr + 6) % 12); const k = CK[h0]; f["चर.कारक-राशि"] = +(k ? n.pos[n.ck[k]] === cd.rashi : 0); }
  return f;
}
