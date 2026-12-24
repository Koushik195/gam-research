// Siemens Energy India context, part 2: multiples (P/E target, EV/EBITDA cross-check), window and peer-subset sensitivities,
// street summary and rating. Called by ENRIN.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, OWN, OWNL, OWN12, OWNG, k, kEv, sector, sectorL, sector12, sector5, subsets, half, medOf, weekly, fyOf, stat, FROM, LISTED, ASOF, shares } = X;
  // 4) Multiples (derived, nearest half-turn). Base = own forward median since 1-Jul-2025 x the peers' move over the same window.
  //    Bull = own median with no sector move; bear = own 25th percentile x the move (GVT&D / POWERINDIA / SIEMENS precedent).
  const MULT = { base: half(OWN.med * k), bull: half(OWN.med), bear: half(OWN.p25 * k) };
  const ALT = {
    listing: half(OWNL.med * (1 + sectorL / 100)), r12: half(OWN12.med * (1 + sector12 / 100)), grid: half(OWNG.med * k), five: half(OWN.med * (1 + sector5 / 100)),
    electrical: half(OWN.med * (1 + subsets.electrical / 100)), capgoods: half(OWN.med * (1 + subsets.capgoods / 100)), withExcl: half(OWN.med * (1 + subsets.withExcl / 100)), td: half(OWN.med * (1 + subsets.td / 100)), noMove: half(OWN.med),
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsT = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) }; // FY28E EPS (= Sep-28E)
  const tpAt = m => Math.round(m * epsT.base / 5) * 5;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA over the same window. EV at each weekly close = price x 35.61 cr shares
  // less net cash; net cash = Rs3,314 cr (Sep-2025: cash and deposits Rs3,462 cr less Rs148 cr leases) for dates to Mar-2026 and
  // Rs3,079 cr (Mar-2026: Rs3,295 cr less Rs216 cr leases, H1FY26 results) after the H1 results (mid-May 2026). Forward EBITDA:
  // FY26E for Jul-Sep 2025 dates, FY27E from Oct-2025 (Screener basis, ours). x the peers' EV/EBITDA move over the same window.
  const ebBy = {}; F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const ncAt = d => (d >= '2026-05-15' ? 3079 : 3314);
  const fwdEv = weekly.filter(([d]) => d >= LISTED && d <= ASOF).map(([d, p]) => [d, Math.round((p * shares - ncAt(d)) / ebBy[fyOf(d)] * 10) / 10]);
  const EVS = stat(fwdEv, FROM);
  const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.med), bear: half(EVS.p25 * kEv) };

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp);
  const medTp = medOf(latest.map(s => s.tp)), withEps = ST.filter(s => s.eps && s.eps.FY28E);
  const firm = latest.filter(s => !s.weak), medTpFirm = medOf(firm.map(s => s.tp));
  const recent = latest.filter(s => s.date >= '2026-05-01'), medTpRecent = medOf(recent.map(s => s.tp));
  const stMults = ST.filter(s => /P\/E/.test(s.method || '') && s.multiple && s.date >= '2026-05-01').map(s => parseFloat(s.multiple)), stMult = medOf(stMults);
  const isPos = s => /Buy|Add|Overweight|Outperform|Accumulate|Positive/i.test(s.rating), isNeg = s => /Sell|Reduce|Underweight|Underperform/i.test(s.rating);
  const nBuy = latest.filter(isPos).length, nSell = latest.filter(isNeg).length, nHold = latest.length - nBuy - nSell;
  return { MULT, ALT, epsT, tpAt, altTp, fwdEv, EVS, evMULT, BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, latest, medTp, firm, medTpFirm, recent, medTpRecent, withEps, stMults, stMult, nBuy, nSell, nHold };
};
