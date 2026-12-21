// NBCC context, part 2: multiples (P/E target, EV/EBITDA cross-check), EPS-basis, window, grid and peer-set sensitivities,
// the value of interest kept on client money (which the engine's DCF leaves out), street summary and rating.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, AS, OWN, OWNR, OWNRPOST, OWNW, OWNPOST, OWNPRE, OWN12, OWN26, GRIDS, k5, kEv, subsets, half, medOf, weekly, fyOf, stat, FROM, BREAK, shares, peerPeMin, peerPeMed, psuPeMed, peerEvMed, TRE0 } = X;
  // Multiples (derived, nearest half-turn). Base = own forward median since Apr-2021 on EPS before exceptional items x the
  // construction set's five-year move. Bull = the same median with no sector move. Bear = the median trailing P/E of the five
  // construction peers today (the market pays for NBCC only what it pays contractors); the lowest of the five is shown as a row.
  const MULT = { base: half(OWN.med * k5), bull: half(OWN.med), bear: half(peerPeMed) };
  if (!(MULT.bear < MULT.base && MULT.base < MULT.bull)) throw new Error(`NBCC multiples out of order ${JSON.stringify(MULT)}`);
  const kx = v => 1 + v / 100;
  const ALT = {
    reported: half(OWNR.med * k5), psu: half(OWN.med * kx(subsets.psu)), fee: half(OWN.med * kx(subsets.fee)), rail: half(OWN.med * kx(subsets.rail)), all: half(OWN.med * kx(subsets.all)),
    consNoNcc: half(OWN.med * kx(subsets.consNoNcc)), noMove: half(OWN.med), weekly: half(OWNW.med * k5), gridLo: half(Math.min(...GRIDS) * k5), gridHi: half(Math.max(...GRIDS) * k5),
    post: half(OWNPOST.med * kx(subsets.post)), postFive: half(OWNPOST.med * k5), postReported: half(OWNRPOST.med * kx(subsets.post)), pre: half(OWNPRE.med * k5),
    r12: half(OWN12.med * kx(subsets.r12)), w26: half(OWN26.med * kx(subsets.w26)), peerMin: half(peerPeMin), psuPeers: half(psuPeMed), p25: half(OWN.p25 * k5), p75: half(OWN.p75 * k5),
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 5) * 5;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));

  // EV/EBITDA cross-check. EV at each grid close = market value with nothing taken off: the cash on past balance sheets was
  // mostly client money and the company's own cash was not disclosed for past years (own cash plus seed money is about 7%
  // of market value today). EBITDA = next fiscal year's, before other income. Rule as for P/E: median since Apr-2021 x the
  // construction set's five-year EV/EBITDA move; bull = no move; bear = the construction peers' median EV/EBITDA today.
  const ebBy = {}, shBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; shBy[y] = A.eps[i] ? A.pat[i] / A.eps[i] : null; });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const grid = weekly.filter((_, i) => i % 5 === 0);
  const fwdEv = grid.filter(([d]) => d >= FROM).map(([d, p]) => { const fy = fyOf(d); return [d, Math.round(p * shares / ebBy[fy] * 10) / 10]; });
  const EVS = stat(fwdEv, FROM), EVSPOST = stat(fwdEv, BREAK);
  const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.med), bear: half(peerEvMed) };
  if (!(evMULT.bear < evMULT.base && evMULT.base < evMULT.bull)) console.warn('NBCC EV multiples order', JSON.stringify(evMULT));
  const evNow = (X.mcap - TRE0) / F.ebitda[1], evNowGross = X.mcap / F.ebitda[1];

  // What the DCF leaves out: the engine's free cash flow is operating profit after tax, so the interest NBCC keeps on client
  // money and contractor advances (the non-treasury other income) is not in it. Our arithmetic: that income after tax,
  // capitalised as a growing perpetuity at the DCF's own rates, in Rs per share.
  const tx = AS.taxRate[0] / 100, floatAfterTax = AS.otherIncome[0] * (1 - tx);
  const floatPerShare = floatAfterTax / ((V.ke - AS.dcf.terminalGrowth) / 100) / shares;
  const dcfM = V.blend.methods.find(m => m.key === 'dcf').value;

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
  const ratingAt = t => ratingFor((t / X.price - 1) * 100);
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const epsCagrX = (Math.pow(F.eps[2] / X.A26.epsBefore, 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp && s.latest), medTp = medOf(latest.map(s => s.tp));
  const withMethod = latest.filter(s => /P\/E/.test(s.method));
  const isPos = s => /Buy|Add|Overweight|Outperform|Accumulate/i.test(s.rating), isNeg = s => /Sell|Reduce|Underweight|Underperform/i.test(s.rating);
  const nBuy = latest.filter(isPos).length, nSell = latest.filter(isNeg).length, nHold = latest.length - nBuy - nSell;
  const nuvama = ST.find(s => s.broker === 'Nuvama'), nuvamaEps = nuvama.tp / 45; // implied EPS for the year to Dec-2027
  const ourDec27 = F.eps[0] * 0.25 + F.eps[1] * 0.75; // our EPS for the same twelve months
  return { MULT, ALT, epsSep, tpAt, altTp, fwdEv, EVS, EVSPOST, evMULT, evNow, evNowGross, floatAfterTax, floatPerShare, dcfM, BM, mv, rating, ratingAt, buyBelow, sellAbove, epsCagr, epsCagrX,
    ST, latest, withMethod, medTp, nBuy, nSell, nHold, nuvama, nuvamaEps, ourDec27 };
};
