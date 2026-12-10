// Emmvee context, part 2: multiples (EV/EBITDA target, P/E cross-check), window and peer-subset sensitivities, street summary and
// rating. Called by EMMVEE.ctx.js with its exports.
// PRIMARY: EV/EBITDA on Sep-28E, as four of the five brokers that disclose a method do (Jefferies ~9x forward at initiation, Anand Rathi
// 8.4x FY28E, JM 7.5x FY28E, HDFC Securities 8x FY28E; Ambit uses a DCF). Valued as a sum-of-the-parts line set (ULTRACEMCO/WAAREEENER
// precedent): Sep-28E EBITDA x multiple + net cash (here net debt) at Sep-27E. No minorities (all subsidiaries 100% owned).
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, IPO, OWN, OWNJ, OWNA, k, sectorW, sectorEv, evSec, peSec, half, medOf, weekly, fyOf, stat, LISTED, JAN26, APR26, shares, price, sep } = X;
  // 4) P/E (cross-check): own forward P/E median since listing x the eight peers' P/E move over the same window
  const MULT = { base: half(OWN.med * k), bull: half(OWN.p75 * k), bear: half(OWN.p25 * k) };
  const ALT = {
    jan26: half(OWNJ.med * (1 + peSec.J / 100)), apr26: half(OWNA.med * (1 + peSec.A / 100)), noMove: half(OWN.med),
    solarOnly: half(OWN.med * (1 + peSec.solar / 100)), solar4: half(OWN.med * (1 + peSec.solar4 / 100)), capGoodsOnly: half(OWN.med * (1 + peSec.cap / 100)),
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 10) * 10;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));

  // 5) EV/EBITDA (PRIMARY): own one-year-forward EV/EBITDA on every close since listing. EV = price x post-IPO shares + the last
  // reported year-end borrowings (incl. leases) less cash, bank balances and investments; for dates before Apr-2026 (last year end
  // Mar-2025) the net debt is pro forma for the IPO's Rs2,060 cr net fresh issue. Forward-year operating EBITDA (our FY27-28E).
  const ebBy = {}, ndBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const ndAt = fy => (fy - 2 <= 2025 ? ndBy[2025] - IPO.netProceedsCr : ndBy[fy - 2]);
  const fwdEv = weekly.map(([d, p]) => { const fy = fyOf(d); return [d, Math.round((p * shares + ndAt(fy)) / ebBy[fy] * 10) / 10]; });
  const EVS = stat(fwdEv, LISTED), EVJ = stat(fwdEv, JAN26), EVA = stat(fwdEv, APR26);
  const kEv = 1 + sectorEv / 100;
  const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.med), bear: half(EVS.p25 * kEv) }; // WAAREEENER: bull = own median, no move
  const evNow = (price * shares + ndBy[2026]) / F.ebitda[0], evNow28 = (price * shares + ndBy[2026]) / F.ebitda[1];

  const parts = V.sotp?.parts || [], ebSep = sep(F.ebitda), ncSep27 = parts.find(p => /net cash/i.test(p.name))?.value;
  const evTpAt = m => Math.round((ebSep * m + ncSep27) / shares / 10) * 10;
  const ALTEV = {
    jan26: half(EVJ.med * (1 + evSec.J / 100)), apr26: half(EVA.med * (1 + evSec.A / 100)),
    solarOnly: half(EVS.med * (1 + evSec.solar / 100)), solar4: half(EVS.med * (1 + evSec.solar4 / 100)), capGoodsOnly: half(EVS.med * (1 + evSec.cap / 100)),
    noMove: evMULT.bull, jm75: 7.5, hdfc8: 8, ar84: 8.4, jef9: 9,
  };
  const altEvTp = Object.fromEntries(Object.entries(ALTEV).map(([key, m]) => [key, evTpAt(m)]));

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp);
  const medTp = medOf(latest.map(s => s.tp));
  const nBuy = ST.filter(s => /Buy|Add|Overweight|Outperform|Accumulate/i.test(s.rating)).length, nHold = ST.filter(s => /Hold|Neutral/i.test(s.rating)).length, nSell = ST.filter(s => /Sell|Reduce|Underweight|Underperform/i.test(s.rating)).length;
  const streetEps = y => ST.filter(s => s.eps?.[y]).map(s => s.eps[y]);
  return { MULT, ALT, epsSep, tpAt, altTp, fwdEv, EVS, EVJ, EVA, kEv, evMULT, evNow, evNow28, ndBy, ebSep, ncSep27, evTpAt, ALTEV, altEvTp, BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, latest, medTp, nBuy, nHold, nSell, streetEps };
};
