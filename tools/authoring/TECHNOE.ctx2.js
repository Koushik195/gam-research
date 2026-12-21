// TECHNOE context, part 2: multiples (P/E target, EV/EBITDA cross-check), window and peer-subset sensitivities, the street's
// sum-of-the-parts form as a cross-check (core EPC on our multiple + data centres at cost + treasury), street summary, rating.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, AS, OWN, OWNREP, OWNC, OWNW, OWN24, OWNPRE, OWN12, OWN26, k5, kEv, subsets, half, medOf, grid, fyOf, stat, FROM, shares, epsRep, sep, T0, FY26, price, mcap } = X;
  // 4) Multiples (nearest half-turn). Base = own forward median since Apr-2021 on EPS before one-offs x the capital-goods set's
  //    five-year move. Bull = the post-re-rating window (from Apr-2024, all weekly closes) x the peers' move over that window.
  //    Bear = the pre-re-rating window (Apr-2021 to Mar-2024) x the five-year move: the market goes back to valuing Techno as
  //    it did before the data-centre and transmission story.
  const k24 = 1 + subsets.w24 / 100;
  const MULT = { base: half(OWN.med * k5), bull: half(OWN24.med * k24), bear: half(OWNPRE.med * k5) };
  const ALT = {
    rep: half(OWNREP.med * k5), cont: half(OWNC.med * k5), weekly: half(OWNW.med * k5), w24: MULT.bull, pre: MULT.bear,
    r12: half(OWN12.med * (1 + subsets.r12 / 100)), w26: half(OWN26.med * (1 + subsets.w26 / 100)), cons: half(OWN.med * (1 + subsets.cons / 100)),
    exTop: half(OWN.med * (1 + subsets.exTop / 100)), noMove: half(OWN.med),
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 5) * 5;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA since Apr-2021. EV at each grid close = price x shares at the last
  // year end LESS net treasury (cash, bank balances and investments less borrowings) at that year end; EBITDA = the forward
  // fiscal year's (our estimates for FY27-28E). Same trough treatment as P/E (none left out).
  const ebBy = {}, ntBy = {}, shBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; shBy[y] = A.eps[i] ? A.pat[i] / A.eps[i] : null; ntBy[y] = (A.cashAndInvestments[i] || 0) - (A.borrowings[i] || 0); });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const fwdEv = grid.filter(([d]) => d >= FROM && ntBy[fyOf(d) - 2] != null && ebBy[fyOf(d)]).map(([d, p]) => { const fy = fyOf(d); return [d, Math.round((p * shBy[fy - 2] - ntBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
  const EVS = stat(fwdEv, FROM), EVS24 = stat(fwdEv, X.W24);
  const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.med), bear: half(EVS.p25 * kEv) };
  const evNow = (mcap - T0) / F.ebitda[1];

  // Street form (JM, Nuvama): core business on a P/E + data centres at invested cost + net treasury, all at Mar-2026 values
  // (the treasury later spent on data centres moves from one line to the other, so the Mar-2026 snapshot does not double count).
  const t = AS.taxRate[1] / 100, dcCost = FY26.dcCapexCumulative, epcDep = 10;
  const dcEbitda = AS.businessLines.FY28E.dc * 0.35 / 2 + AS.businessLines.FY29E.dc * 0.35 / 2;
  const coreSep = (sep(F.ebitda) - dcEbitda - epcDep - sep(F.interest)) * (1 - t);
  const core26 = (FY26.ebitda - epcDep - FY26.financeCosts) * (1 - FY26.taxContinuing / FY26.pbtContinuing);
  const sotp = m => { const core = coreSep * m, total = core + dcCost + T0; return { core, dc: dcCost, treasury: T0, total, ps: Math.round(total / shares / 5) * 5 }; };
  const SOTP = sotp(MULT.base), corePeNow = (mcap - T0 - dcCost) / core26, corePeSep = (mcap - T0 - dcCost) / coreSep;
  const otherShare = FY26.otherIncome / FY26.pbtContinuing * 100;

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp && s.latest !== false);
  const medTp = medOf(latest.map(s => s.tp)), withEps = ST.filter(s => s.latest !== false && s.eps);
  const stMults = latest.filter(s => /P\/E/.test(s.method || '') && s.multiple).map(s => parseFloat(s.multiple)), stMult = medOf(stMults);
  const isPos = s => /Buy|Add|Overweight|Outperform|Accumulate/i.test(s.rating), isNeg = s => /Sell|Reduce|Underweight|Underperform/i.test(s.rating);
  const nBuy = latest.filter(isPos).length, nSell = latest.filter(isNeg).length, nHold = latest.length - nBuy - nSell;
  const ratingAt = tp => ratingFor((tp / price - 1) * 100);
  return { MULT, ALT, k24, epsSep, tpAt, altTp, fwdEv, EVS, EVS24, evMULT, evNow, dcCost, dcEbitda, coreSep, core26, sotp, SOTP, corePeNow, corePeSep, otherShare, BM, mv, rating, ratingAt, buyBelow, sellAbove, epsCagr, ST, latest, medTp, withEps, stMults, stMult, nBuy, nSell, nHold };
};
