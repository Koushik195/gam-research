// Siemens context, part 2: multiples (P/E target, EV/EBITDA cross-check), window and peer-subset sensitivities, Screener's
// (distorted) trailing P/E history, street summary and rating. Called by SIEMENS.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, S, OWN, OWNL, OWN12, OWNG, k, sector, sector5, sectorL, sector12, sectorEv, subsets, half, medOf, qmed, weekly, fyOf, stat, DEMERGER, FIVE, FROM, ASOF, shares, price } = X;
  // 4) Multiples (nearest half-turn): base = own forward P/E median since the 7-Apr-2025 demerger x the peers' move over the same
  //    window; bull / bear = own 75th / 25th percentile x the same move. Sensitivities are shown, never blended.
  const MULT = { base: half(OWN.med * k), bull: half(OWN.p75 * k), bear: half(OWN.p25 * k) };
  // Screener's own trailing P/E series (demerger-adjusted price / unadjusted Sep-year EPS incl. Energy, then the 18-month and
  // Q1FY27 one-offs): five-year median, shown to explain why it is not used.
  const scrPe = (S.charts.pe['Price to Earning'] || []).filter(([d, x]) => d <= ASOF && x > 0);
  const SCRPE = { med5: qmed(scrPe.filter(([d]) => d >= FIVE).map(x => x[1])), pre: qmed(scrPe.filter(([d]) => d >= FROM && d < DEMERGER).map(x => x[1])), post: qmed(scrPe.filter(([d]) => d >= DEMERGER).map(x => x[1])), jul26: scrPe.filter(([d]) => d <= '2026-07-31').at(-1), sep26: scrPe.at(-1) };
  const ALT = {
    listing: half(OWNL.med * (1 + sectorL / 100)), r12: half(OWN12.med * (1 + sector12 / 100)), grid: half(OWNG.med * k),
    noMove: half(OWN.med), fiveYearMove: half(OWN.med * (1 + sector5 / 100)),
    electrical: half(OWN.med * (1 + subsets.electrical / 100)), capgoods: half(OWN.med * (1 + subsets.capgoods / 100)), withExcl: half(OWN.med * (1 + subsets.withExcl / 100)),
    screener5: half(SCRPE.med5 * (1 + sector5 / 100)),
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 5) * 5;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA since the demerger. EV at each weekly close = price x shares less net
  // treasury from the nearest post-demerger balance sheet (Sep-2025: cash Rs6,675 cr + loans/ICDs Rs803 cr - leases Rs145 cr =
  // Rs7,333 cr, Screener; Mar-2026: Rs6,143 cr, AR), / forward-year EBITDA (FY27E for dates to Mar-2026, FY28E after), x the
  // peers' EV/EBITDA move over the same window.
  const NT = { sep25: 6675 + 803 - 145, mar26: 6143 }, EB = { 2027: F.ebitda[0], 2028: F.ebitda[1] };
  const fwdEv = weekly.filter(([d]) => d >= DEMERGER).map(([d, p]) => [d, Math.round((p * shares - (d < '2026-04-01' ? NT.sep25 : NT.mar26)) / EB[fyOf(d)] * 10) / 10]);
  const EVS = stat(fwdEv, DEMERGER);
  const kEv = 1 + sectorEv / 100;
  const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.p75 * kEv), bear: half(EVS.p25 * kEv) };

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp);
  const medTp = medOf(latest.map(s => s.tp)), postQ1 = latest.filter(s => s.date >= '2026-08-11'), medTpPost = medOf(postQ1.map(s => s.tp));
  const withEps = ST.filter(s => s.eps && s.eps.FY28E);
  const stMults = ST.filter(s => s.method === 'P/E' && s.multiple).map(s => parseFloat(s.multiple)), stMult = medOf(stMults);
  const isPos = s => /Buy|Add|Overweight|Outperform|Accumulate/i.test(s.rating), isNeg = s => /Sell|Reduce|Underweight|Underperform/i.test(s.rating);
  const nBuy = latest.filter(isPos).length, nSell = latest.filter(isNeg).length, nHold = latest.length - nBuy - nSell;
  const streetEps28 = medOf(withEps.map(s => s.eps.FY28E)), streetEps27 = medOf(withEps.map(s => s.eps.FY27E));
  return { MULT, SCRPE, ALT, epsSep, tpAt, altTp, NT, fwdEv, EVS, kEv, evMULT, BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, latest, medTp, postQ1, medTpPost, withEps, stMults, stMult, nBuy, nSell, nHold, streetEps28, streetEps27 };
};
