// CG Power context, part 2: multiples (P/E target, EV/EBITDA cross-check), window and peer-subset sensitivities, the
// semiconductor start-up-loss check, street summary and rating. Called by CGPOWER.ctx.js with its exports.
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { F, V, A, b, SC, D, AS, OWN, OWNF, OWNREP, OWNP, FM, k, sector, sector5, sectorF, sectorP, sectorEv, dr5, drB, half, medOf, qmed, weekly, fyOf, stat, BREAK, shares, price, segE } = X;
  // 4) Multiples (nearest half-turn): base = own forward P/E median on core EPS since 1-Apr-2022 x the peers' move over the
  //    same window; bull / bear = own 75th / 25th percentile x the same move. Sensitivities are shown, never blended.
  const MULT = { base: half(OWN.med * k), bull: half(OWN.p75 * k), bear: half(OWN.p25 * k) };
  const thermaxOnly = drB.THERMAX;
  const ALT = {
    since21core: half(OWNF.med * (1 + sector5 / 100)), since21rep: half(OWNREP.med * (1 + sector5 / 100)), house: half(FM.median * (1 + sector5 / 100)),
    postRerating: half(OWNP.med * (1 + sectorP / 100)), electricalOnly: half(OWN.med * (1 + thermaxOnly / 100)), noMove: half(OWN.med),
    fiveYearMove: half(OWN.med * (1 + sector5 / 100)),
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base / 5) * 5;
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA since 1-Apr-2022 (EV at each weekly close using the last reported
  // year-end net cash, incl. the FY26 deposits held in other financial assets, and share count; forward-year EBITDA,
  // Screener basis), x the peers' EV/EBITDA move over the same window.
  const ebBy = {}, ndBy = {}, shBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0) - (y === 2026 ? AS.otherTreasury.base : 0); shBy[y] = A.shares[i]; });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const fwdEv = weekly.filter(([d]) => d >= '2021-04-01').map(([d, p]) => { const fy = fyOf(d), sh = shBy[fy - 2] || shares; return [d, Math.round((p * sh + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
  const EVS = stat(fwdEv, BREAK);
  const kEv = 1 + sectorEv / 100;
  const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.p75 * kEv), bear: half(EVS.p25 * kEv) };

  // Semiconductor start-up losses (§7c: PV of losses to breakeven, not a multiple). Our P/E target capitalises consolidated
  // Sep-28E EPS, which on our numbers already includes a small POSITIVE semiconductor EBITDA (FY28E -, FY29E +). Check:
  // EPS without the semiconductor segment's Sep-28E EBITDA (after tax at the FY29E rate), at the same multiple, plus the
  // semiconductor business at minus the PV of its FY27-28E EBITDA losses (Ke 12.5%, no tax credit).
  const ke = V.ke, t = AS.taxRate[2] / 100;
  const smSep = (segE('sm', 1) + segE('sm', 2)) / 2;
  const pvLoss = [0, 1].reduce((s, i) => s + Math.min(segE('sm', i), 0) / Math.pow(1 + ke / 100, i + 0.5), 0);
  const epsExSemi = epsSep.base - smSep * (1 - t) / shares;
  const SEMI = { smSep: Math.round(smSep), pvLoss: Math.round(pvLoss), pvLossPs: pvLoss / shares, epsExSemi, value: Math.round((MULT.base * epsExSemi + pvLoss / shares) / 5) * 5, emkayOsat: 55, moslOsat: 67 };

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
  const coreFY26 = X.epsCore[2026];
  const epsCagr = (Math.pow(F.eps[2] / coreFY26, 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp);
  const medTp = latest.length ? medOf(latest.map(s => s.tp)) : null;
  const postQ1 = latest.filter(s => s.date >= '2026-07-24'), medTpPost = medOf(postQ1.map(s => s.tp));
  const nBuy = latest.filter(s => /Buy|Add|Overweight|Outperform|Accumulate/i.test(s.rating)).length, nHold = latest.filter(s => /Hold|Neutral/i.test(s.rating)).length;
  const streetEps28 = latest.filter(s => s.eps?.FY28E).map(s => s.eps.FY28E);
  return { MULT, ALT, thermaxOnly, epsSep, tpAt, altTp, fwdEv, EVS, kEv, evMULT, SEMI, BM, mv, rating, buyBelow, sellAbove, coreFY26, epsCagr, ST, latest, medTp, postQ1, medTpPost, nBuy, nHold, streetEps28 };
};
