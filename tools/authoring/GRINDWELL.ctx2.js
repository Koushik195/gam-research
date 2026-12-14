// Grindwell Norton context, part 2: multiples (P/E target, EV/EBITDA cross-check), sensitivities, street summary and rating. Called by
// GRINDWELL.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, SC, D, C, OWN, OWNP, OWN5, k, sectorP, sectorP5, sectorEv, alt5, half, qmed, weekly, fyOf, stat, FROM, shares, b } = X;
  // Base = own forward P/E median since 1-Apr-2021 x the peers' five-year move, nearest half-turn; bull / bear = own 75th / 25th
  // percentile x the same move. Everything in ALT is shown as a sensitivity, never blended.
  const MULT = { base: half(OWN.med * k), bull: half(OWN.p75 * k), bear: half(OWN.p25 * k) };
  const at = m => half(OWN.med * (1 + m / 100));
  const ALT = { cumi: at(alt5.cumi), timken: at(alt5.timken), near: at(alt5.near), nearMmm: at(alt5.nearMmm), wide: at(alt5.wide), mnc: at(alt5.mnc), expo: at(alt5.expo), post24: half(OWNP.med * (1 + sectorP / 100)), post25: half(OWN5.med * (1 + sectorP5 / 100)), noMove: half(OWN.med), pl: 41, mncl: 45 };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 5) * 5;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));
  // Saint-Gobain India stake (unlisted, at the FY26 fair value): a sensitivity only; the stock's own P/E history already includes it.
  const sgi = C.sgipl.fairValue / shares, sgiTp = Math.round((MULT.base * (epsSep.base - C.sgipl.dividend * 0.748 / shares) + sgi) / 5) * 5;

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA since 1-Apr-2021 (each weekly close x shares, less the last reported year-end
  // net cash and investments; forward-year EBITDA, Screener basis) x the same peers' five-year EV/EBITDA move.
  const eb = {}, nd = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); eb[y] = A.ebitda[i]; nd[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); });
  F.years.forEach((y, i) => { eb[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const fwdEv = weekly.filter(([d]) => d >= FROM).map(([d, p]) => [d, Math.round((p * shares + nd[fyOf(d) - 2]) / eb[fyOf(d)] * 10) / 10]);
  const EVS = stat(fwdEv, FROM), kEv = 1 + sectorEv / 100;
  const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.p75 * kEv), bear: half(EVS.p25 * kEv) };

  const mv = key => V.blend.methods.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const ST = D.street.brokers, medTp = Math.round(qmed(ST.map(s => s.tp)));
  // The two full-range abrasives makers side by side (CUMI figures from the published CARBORUNIV research files)
  const cs = JSON.parse(require('fs').readFileSync(require('path').join(X.ROOT, 'data', 'raw', 'CARBORUNIV', 'research', 'segments.json'), 'utf8')).annual.find(a => a.fy === 'FY26');
  const Y = X.yr('FY26'), n0 = X.n0, n1 = X.n1, PG = X.P.GRINDWELL, PC = X.P.CARBORUNIV;
  const cumiRows = [
    ['FY26 revenue (₹ cr)', n0(Y.rev), n0(cs.rev)], ['Abrasives revenue (₹ cr)', n0(Y.abRev), `${n0(cs.abRev)} (including plants abroad)`], ['Abrasives margin', `${n1(Y.abMargin)}%`, `${n1(cs.abMargin)}%`],
    ['EBITDA margin', `${n1(Y.opm)}%`, `${n1(cs.ebitda / cs.rev * 100)}%`], ['Trailing P/E at 30-Sep-2026', `${n1(X.trailPe)}x`, `${n1(PC.pe)}x (on depressed profit)`], ['Parent', 'Saint-Gobain, 51.6%', 'Murugappa group, 38.9%'],
  ];
  return { cumiRows, MULT, ALT, epsSep, tpAt, altTp, sgi, sgiTp, fwdEv, EVS, kEv, evMULT, mv, rating, ratingFor, buyBelow, sellAbove, epsCagr, ST, medTp };
};
