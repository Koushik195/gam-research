// Welspun Corp context, part 2: multiples (P/E target, EV/EBITDA cross-check), sensitivities, an EPIC-at-market SOTP row,
// street summary and rating. Called by WELCORP.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, C, AS, OWN, OWNB, OWN12, OWNPRE, OWNR, k, sector, evSector, subsets, half, qmed, sampled, fyOf, stat, FROM, shares, price, sep, ASSOC } = X;
  // 4) Multiples (derived, nearest half-turn): base = own forward median (EPS before one-offs) x five-year sector move;
  //    bull = the higher of base and the own median; bear = own 25th percentile x the move. Sensitivities shown, never blended.
  const MULT = { base: half(OWN.med * k), bull: Math.max(half(OWN.med * k), half(OWN.med)), bear: half(OWN.p25 * k) };
  const ALT = {
    postBreak: half(OWNB.med * (1 + subsets.usedBreak / 100)), last12: half(OWN12.med * (1 + subsets.used12 / 100)), preBreak: half(OWNPRE.med * k),
    reported: half(OWNR.med * k), linePipe: half(OWN.med * (1 + subsets.linePipe / 100)), tubes: half(OWN.med * (1 + subsets.tubes / 100)),
    seamless: half(OWN.med * (1 + subsets.seamless / 100)), all7: half(OWN.med * (1 + subsets.all7 / 100)), noMove: half(OWN.med),
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 5) * 5;

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA since Apr-2021 (EV at each sampled close using the last published
  // year-end borrowings less cash and investments, and that year's shares; ÷ next fiscal year's operating EBITDA excl. other income).
  const ebBy = {}, ndBy = {}, shBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); shBy[y] = A.eps[i] ? A.pat[i] / A.eps[i] : null; });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const lastYe = d => (d.slice(5) >= '05-31' ? +d.slice(0, 4) : +d.slice(0, 4) - 1);
  const fwdEv = sampled.filter(([d]) => d >= FROM).map(([d, p]) => { const y = lastYe(d), sh = shBy[y] || shares; return [d, Math.round((p * sh + ndBy[y]) / ebBy[fyOf(d)] * 10) / 10]; });
  const EVS = stat(fwdEv, FROM), EVB = stat(fwdEv, '2026-04-01');
  const evMULT = { base: half(EVS.med * (1 + evSector / 100)), bull: Math.max(half(EVS.med * (1 + evSector / 100)), half(EVS.med)), bear: half(EVS.p25 * (1 + evSector / 100)) };

  // SOTP sensitivity (PLAYBOOK §7c listed stake at market less 20%): core EPS without associates at the base multiple, plus
  // the 22% EPIC stake at the 23-Sep-2026 Tadawul quote less 20%. Associates other than EPIC are small (Wasco, power JV).
  const E = C.epic, epicMv = E.sharesMn * 1e6 * (E.stakeJun26 / 100) * E.price20260923Sar * E.inrPerSar / 1e7; // Rs crore
  const coreEpsSep = sep(F.pat.map((p, i) => (p - ASSOC[i]) / shares)) ;
  const SOTP = { epicMv: Math.round(epicMv), epicPs: epicMv / shares, coreEpsSep, value: Math.round((coreEpsSep * MULT.base + epicMv * 0.8 / shares) / 5) * 5 };
  const W = C.wssl, wsslMv = W.sharesCr * W.price20260930, wsslStakeMv = wsslMv * W.stake / 100;

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp), postOrder = ST.filter(s => s.postOrder);
  const medTp = qmed(latest.map(s => s.tp)), medPost = qmed(postOrder.map(s => s.tp));
  const streetPe = medPost / epsSep.base; // the post-order median target on our Sep-28E EPS
  return { MULT, ALT, epsSep, tpAt, fwdEv, EVS, EVB, evMULT, SOTP, wsslMv, wsslStakeMv, BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, latest, postOrder, medTp, medPost, streetPe };
};
