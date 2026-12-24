// Inox Wind context, part 2: sector moves (BHEL.ctx.js set), multiples (P/E target, EV/EBITDA cross-check), window / peer-subset
// sensitivities, street summary, rating. Called by INOXWIND.ctx.js with its exports.
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { SYM, ROOT, ASOF, FIVE, BREAK, OWNPRE, W23, W24, R12, POST, START, F, V, A, SC, D, AS, OWN, OWNW, OWN24, OWN23, OWN12, OWNPOST, FM, half, medOf, qmed, grid, fyOf, stat, shares, EE_SET, EE_ELECTRICAL, RE_SUB, EXCLUDED, peersAsOf } = X;
  // 3) Sector move: peers' trailing P/E (EV/EBITDA) at the 30-Sep close vs their own medians over a window (sector-factor.js)
  const SET = EE_SET, OTHERS = Object.keys(EXCLUDED).filter(s => !['ENRIN', ...RE_SUB].includes(s)), ALL = [...SET, ...OTHERS];
  const PEERS = peersAsOf([SYM, ...SET, ...RE_SUB, ...OTHERS], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
  const scr = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
  const SER = { pe: ['pe', 'Price to Earning', 'pe'], ev: ['evEbitda', 'EV Multiple', 'evEbitda'] };
  const medFrom = (sym, from, m = 'pe') => { const v = (scr(sym).charts?.[SER[m][0]]?.[SER[m][1]] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
  const syms = [SYM, ...ALL, ...RE_SUB];
  const mvF = (from, m = 'pe') => Object.fromEntries(syms.map(s => { const md = medFrom(s, from, m), cur = P[s]?.[SER[m][2]]; return [s, cur && md ? (cur / md - 1) * 100 : null]; }));
  const dr5 = mvF(FIVE), drS = mvF(BREAK), dr24 = mvF(W24), dr23 = mvF(W23), dr12 = mvF(R12), drP = mvF(POST), ev5 = mvF(FIVE, 'ev'), evS = mvF(BREAK, 'ev');
  const medS = Object.fromEntries(syms.map(s => [s, medFrom(s, BREAK)]));
  const med5 = Object.fromEntries(syms.map(s => [s, medFrom(s, FIVE)]));
  const setMed = dr => qmed(SET.map(s => dr[s]));
  const sector5 = setMed(dr5), sectorEv5 = setMed(ev5), sectorEvS = setMed(evS);
  const subsets = { start: setMed(drS), w24: setMed(dr24), w23: setMed(dr23), r12: setMed(dr12), post: setMed(drP), electrical: qmed(EE_ELECTRICAL.map(s => drS[s])), capgoods: qmed(SET.filter(s => !EE_ELECTRICAL.includes(s)).map(s => drS[s])), withExcl: qmed(ALL.map(s => drS[s])), re: qmed(RE_SUB.map(s => drS[s])), reP: qmed(RE_SUB.map(s => drP[s])), suzlon: drS.SUZLON };
  const sectorS = subsets.start, k = 1 + sectorS / 100;

  // 4) Multiples (derived, nearest half-turn). Base = own forward median since the 1-Apr-2025 break x the BHEL set's move over the same window.
  //    Bull = own median with no sector move; bear = own 25th percentile x the move.
  const MULT = { base: half(OWN.med * k), bull: half(OWN.med), bear: half(OWN.p25 * k) };
  const ALT = {
    weekly: half(OWNW.med * k), five: half(FM.median * (1 + sector5 / 100)), pre: half(OWNPRE.med * k),
    w24: half(OWN24.med * (1 + subsets.w24 / 100)), w23: half(OWN23.med * (1 + subsets.w23 / 100)), r12: half(OWN12.med * (1 + subsets.r12 / 100)),
    post: half(OWNPOST.med * (1 + subsets.post / 100)),
    electrical: half(OWN.med * (1 + subsets.electrical / 100)), capgoods: half(OWN.med * (1 + subsets.capgoods / 100)), withExcl: half(OWN.med * (1 + subsets.withExcl / 100)),
    reSub: half(OWN.med * (1 + subsets.re / 100)), noMove: half(OWN.med), street: 20,
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base);
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA since the break. EV at each grid close = price x last reported year-end shares
  // + borrowings - cash - investments, ÷ next fiscal year's EBITDA (Screener basis). Minorities are left out on BOTH sides (history and
  // target), because the engine's EV method has no minority line; loss-year EBITDA does not enter (forward years FY27+).
  const ebBy = {}, ndBy = {}, shBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); shBy[y] = A.shares[i]; });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const fwdEv = grid.filter(([d]) => d >= BREAK).map(([d, p]) => { const fy = fyOf(d); return [d, Math.round((p * shBy[fy - 2] + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
  const EVS = stat(fwdEv, BREAK), kEv = 1 + sectorEvS / 100;
  const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.med), bear: half(EVS.p25 * kEv) };

  // DCF at other working-capital ratios (replica of src/forecast.js dcf; checked against the engine value)
  const dcfWith = (owcNew, rate = V.ke, gT = AS.dcf.terminalGrowth) => { // rolled forward at the cost of equity, as the engine does
    const DC = AS.dcf, ke = rate, n = F.years.length, N = DC.years, t = AS.taxRate[n - 1] / 100, g0 = F.salesGrowth[n - 1], m0 = F.ebitdaMargin[n - 1], c0 = F.capex[n - 1] / F.sales[n - 1] * 100;
    let s = F.sales[0], pv = 0, last = 0;
    for (let kk = 1; kk <= N; kk++) {
      const q = (kk - n + 1) / (N - n + 1), ex = kk < n;
      const g = ex ? F.salesGrowth[kk] : g0 + (DC.fadeGrowthTo - g0) * q, m = ex ? F.ebitdaMargin[kk] : m0 + (DC.fadeMarginTo - m0) * q, cx = ex ? F.capex[kk] / F.sales[kk] * 100 : c0 + (DC.fadeCapexPctTo - c0) * q;
      s *= 1 + g / 100; const e = s * m / 100, dep = s * DC.depPctOfSales / 100;
      last = (e - dep) * (1 - t) + dep - s * cx / 100 - owcNew / 100 * s * (g / (100 + g)); pv += last / Math.pow(1 + ke / 100, kk - 0.5);
    }
    const tv = last * (1 + gT / 100) / ((ke - gT) / 100) / Math.pow(1 + ke / 100, N);
    const net = F.treasury[0] + (F.owcPct - owcNew) / 100 * (F.sales[0] - A.sales[X.b]);
    return (pv + tv + net) / shares * Math.pow(1 + V.ke / 100, 0.5);
  };
  const DCFALT = { engine: dcfWith(F.owcPct), w60: dcfWith(60), w40: dcfWith(40), w25: dcfWith(25) };
  if (Math.abs(DCFALT.engine - V.blend.methods.find(m => m.key === 'dcf').value) > 2) console.warn('INOXWIND dcf replica differs', DCFALT.engine);

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
  const epsCagr = (Math.pow(F.eps[2] / A.eps[X.b], 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp);
  const medTp = medOf(latest.map(s => s.tp));
  const stMults = ST.filter(s => /P\/E/.test(s.method || '') && s.multiple).map(s => parseFloat(s.multiple)), stMult = medOf(stMults);
  const isPos = s => /Buy|Add|Overweight|Outperform|Accumulate/i.test(s.rating || ''), isNeg = s => /Sell|Reduce|Underweight|Underperform/i.test(s.rating || '');
  const nBuy = latest.filter(isPos).length, nSell = latest.filter(isNeg).length, nNd = latest.filter(s => !s.rating).length, nHold = latest.length - nBuy - nSell - nNd;
  const stEps28 = medOf(ST.filter(s => s.eps?.FY28E).map(s => s.eps.FY28E));
  return { SET, ALL, OTHERS, PEERS, P, dr5, drS, dr24, dr23, dr12, drP, ev5, evS, med5, medS, sector5, sectorS, sectorEv5, sectorEvS, subsets, k, kEv, DCFALT, dcfWith,
    MULT, ALT, epsSep, tpAt, altTp, fwdEv, EVS, evMULT, BM, mv, rating, buyBelow, sellAbove, epsCagr, ST, latest, medTp, stMults, stMult, stEps28, nBuy, nSell, nHold, nNd };
};
