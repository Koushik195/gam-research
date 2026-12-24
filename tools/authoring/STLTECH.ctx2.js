// Sterlite Technologies context, part 2: multiples (EV/EBITDA target, P/E cross-check), sensitivities, DCF extras, street
// summary and rating. Called by STLTECH.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, SC, D, EVB, PEB, EVD, EVQ, FM, k, kPe, subsets, sector, half, medOf, shares, price, ADJ, PRYS, sep } = X;
  // 4) Multiples (nearest half-turn): base = own forward EV/EBITDA median since 1-Apr-2026 x the same-window peer move;
  //    bull = the higher of base and the own median; bear = own 25th percentile x the move (HFCL / TEJASNET precedent).
  const MULT = { base: half(EVB.med * k), bull: Math.max(half(EVB.med * k), half(EVB.med)), bear: half(EVB.p25 * k) };
  const peMULT = { base: half(PEB.med * kPe), bull: Math.max(half(PEB.med * kPe), half(PEB.med)), bear: half(PEB.p25 * kPe) };
  const ALT = {
    demerger: half(EVD.med * k), postQ1: half(EVQ.med * k), five: half(EVB.med * (1 + subsets.five / 100)), twelve: half(EVB.med * (1 + subsets.twelve / 100)),
    withHfcl: half(EVB.med * (1 + subsets.withHfcl / 100)), cables: half(EVB.med * (1 + subsets.cables / 100)), telecom: half(EVB.med * (1 + subsets.telecom / 100)), noMove: half(EVB.med),
    nuvama: 15, current: null,
  };
  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const sotpOf = s => (s === 'base' ? V.sotp : null);
  const ndSep = V.sotp.parts.find(p => /net debt/.test(p.name)).value; // model net cash (debt) at Sep-27E
  const ebSep = { base: sep(F.ebitda) };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round((m * ebSep.base + ADJ + ndSep) / shares / 10) * 10; // EV/EBITDA value at multiple m (base EBITDA)
  ALT.current = Math.round((price * shares - ADJ - ndSep) / ebSep.base * 10) / 10; // what the price implies on Sep-28E EBITDA
  const peAt = m => Math.round(m * epsSep.base / 10) * 10;
  // DCF extras: the engine DCF starts from the FY26 balance sheet, so it misses the QIP/warrant cash; and the Prysmian award.
  const dcfV = mv('dcf').value;
  const DCFX = { engine: Math.round(dcfV), withCash: Math.round(dcfV + ADJ / shares * Math.pow(1 + V.ke / 100, 0.5)), prysmian: Math.round(PRYS / shares) };
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const ST = D.street.brokers, latest = ST.filter(s => s.current && s.tp);
  const medTp = medOf(latest.map(s => s.tp));
  const nuvamaTp = tpAt(15);
  const nuvEb = (1100 * shares - ADJ - ndSep) / 15; // Mar-28E EBITDA that Nuvama's Rs1,100 at 15x implies (our net cash; approximate)
  // ROE on a book that includes the Rs1,874 cr of new equity (the engine book excludes it)
  const nw = [X.A.netWorth[X.b], ...F.netWorth], roeAdj = F.pat.map((p, i) => p / ((nw[i] + nw[i + 1]) / 2 + ADJ) * 100);
  return { roeAdj, MULT, peMULT, ALT, BM, mv, sotpOf, ndSep, ebSep, epsSep, tpAt, peAt, DCFX, rating, buyBelow, sellAbove, ST, latest, medTp, nuvamaTp, nuvEb };
};
