// Premier Energies context, part 2: multiples (EV/EBITDA target, P/E cross-check), window and peer-subset sensitivities, the
// Transcon minority, street summary and rating. Called by PREMIERENE.ctx.js with its exports.
// PRIMARY: EV/EBITDA on Sep-28E, as every broker that discloses a method does (PL 12x Mar-28E, MOSL SOTP 14x/10x FY28E,
// Anand Rathi 11x FY28E). Valued as a sum-of-the-parts line set (ULTRACEMCO/WAAREEENER precedent): Sep-28E EBITDA x multiple
// + net cash at Sep-27E - minorities (Transcon's 49% at estimated book).
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, S, AS, OWN, OWNL, OWNJ, OWN12, k, sectorW, sectorL, sectorJ, sector12, sector5, sectorEv, evSec, solarW, capW, half, medOf, weekly, fyOf, stat, FROM, LISTED, JAN25, R12, shares, price, C, sep } = X;
  // 4) P/E (cross-check): own forward P/E median since 1-Mar-2025 x the seven peers' P/E move over the same window
  const MULT = { base: half(OWN.med * k), bull: half(OWN.p75 * k), bear: half(OWN.p25 * k) };
  const ALT = {
    listing: half(OWNL.med * (1 + sectorL / 100)), jan25: half(OWNJ.med * (1 + sectorJ / 100)), last12: half(OWN12.med * (1 + sector12 / 100)),
    noMove: half(OWN.med), solarOnly: half(OWN.med * (1 + solarW / 100)), capGoodsOnly: half(OWN.med * (1 + capW / 100)),
    fiveYrMove: half(OWN.med * (1 + sector5 / 100)), pl22: 22,
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 10) * 10;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));

  // 5) EV/EBITDA (PRIMARY): own one-year-forward EV/EBITDA on every weekly close since 1-Mar-2025. EV = price x shares + the last
  // reported year-end borrowings (incl. leases) less cash and investments + minorities at book (Screener schedule); Mar-2024 pro
  // forma for the Rs1,239 cr net IPO fresh issue for dates before Apr-2025. Forward-year operating EBITDA (FY26 actual, our FY27-28E).
  const NCI = S.schedules['balance-sheet']['Other Liabilities']['Non controlling int'];
  const ebBy = {}, ndBy = {}, shBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0) + (NCI[`Mar ${y}`] || 0); shBy[y] = A.shares[i]; });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const IPO_FRESH = 1239; // net fresh-issue proceeds (AR FY26 note 44)
  const ndAt = fy => (fy - 2 <= 2024 ? ndBy[2024] - IPO_FRESH : ndBy[fy - 2]);
  const fwdEv = weekly.filter(([d]) => d >= LISTED).map(([d, p]) => { const fy = fyOf(d), sh = Math.max(shBy[fy - 2] || 0, shBy[2025]); return [d, Math.round((p * sh + ndAt(fy)) / ebBy[fy] * 10) / 10]; });
  const EVS = stat(fwdEv, FROM), EVL = stat(fwdEv, LISTED), EVJ = stat(fwdEv, JAN25), EV12 = stat(fwdEv, R12);
  const kEv = 1 + sectorEv / 100;
  const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.med), bear: half(EVS.p25 * kEv) }; // WAAREEENER: bull = own median, no move
  const evNow = (price * shares - A.cash[b] - A.investments[b] + A.borrowings[b] + (NCI['Mar 2026'] || 0)) / F.ebitda[0];

  // Minorities: Rs3 cr at Mar-26 book + Transcon's 49% (estimated book); deal value is a sensitivity
  const TR = { nw26: C.fy26.transcon.fy26NetWorth, sub2: 250.3, outside: 49, perSharePaid: 48069, sharesHeld: 104084, stake: 51 };
  TR.bookNci = Math.round((TR.nw26 + TR.sub2) * TR.outside / 100); TR.postMoney = TR.perSharePaid * TR.sharesHeld / (TR.stake / 100) / 1e7; TR.dealNci = Math.round(TR.postMoney * TR.outside / 100);
  const MIN_BOOK = -AS.valuation.parts.find(p => p.adj).adj.base;
  if (Math.abs(MIN_BOOK - (TR.bookNci + (NCI['Mar 2026'] || 0))) > 3) throw new Error(`PREMIERENE minorities ${MIN_BOOK} vs ${TR.bookNci} + Mar-26 book`);

  const parts = V.sotp?.parts || [], ebSep = sep(F.ebitda), ncSep27 = parts.find(p => /net cash/i.test(p.name))?.value;
  const evTpAt = (m, minority = MIN_BOOK) => Math.round((ebSep * m + ncSep27 - minority) / shares / 10) * 10;
  const ALTEV = {
    listing: half(EVL.med * (1 + evSec.L / 100)), jan25: half(EVJ.med * (1 + evSec.J / 100)), last12: half(EV12.med * (1 + evSec.R12 / 100)),
    solarOnly: half(EVS.med * (1 + evSec.solar / 100)), capGoodsOnly: half(EVS.med * (1 + evSec.cap / 100)), fiveYrMove: half(EVS.med * (1 + evSec.five / 100)),
    noMove: evMULT.bull, ar11: 11, pl12: 12, mosl14: 14,
  };
  const altEvTp = Object.fromEntries(Object.entries(ALTEV).map(([key, m]) => [key, evTpAt(m)]));
  altEvTp.dealNci = evTpAt(evMULT.base, TR.dealNci + (NCI['Mar 2026'] || 0));

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp);
  const medTp = medOf(latest.map(s => s.tp));
  const postQ1 = latest.filter(s => s.date >= '2026-08-06'), medTpPost = medOf(postQ1.map(s => s.tp));
  const nBuy = ST.filter(s => /Buy|Add|Overweight|Outperform|Accumulate/i.test(s.rating)).length, nHold = ST.filter(s => /Hold|Neutral/i.test(s.rating)).length, nSell = ST.filter(s => /Sell|Reduce|Underweight|Underperform/i.test(s.rating)).length;
  const streetEps = y => ST.filter(s => s.eps?.[y]).map(s => s.eps[y]);
  return { MULT, ALT, epsSep, tpAt, altTp, NCI, MIN_BOOK, TR, fwdEv, EVS, EVL, EVJ, EV12, kEv, evMULT, evNow, ebSep, ncSep27, evTpAt, ALTEV, altEvTp, BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, latest, medTp, postQ1, medTpPost, nBuy, nHold, nSell, streetEps };
};
