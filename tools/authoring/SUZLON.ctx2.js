// Suzlon context, part 2: sector moves (BHEL.ctx.js set, same window), multiples (P/E target, EV/EBITDA cross-check),
// window / EPS-basis / peer-subset sensitivities, street summary, rating. Called by SUZLON.ctx.js with its exports.
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { SYM, ROOT, ASOF, FIVE, BREAK, W23, W25, R12, F, V, A, b, SC, D, AS, OWN, OWNW, OWN23, OWN25, OWN12, OWNREP, OWNNRM, OWN21, half, medOf, qmed, grid, fyOf, stat, shares, EE_SET, EE_ELECTRICAL, RE_SUB, EXCLUDED, peersAsOf, A25, A26 } = X;
  // 3) Sector move: peers' trailing P/E (EV/EBITDA) at the 30-Sep close vs their own medians over a window (sector-factor.js)
  const SET = EE_SET, ALL = [...SET, ...Object.keys(EXCLUDED).filter(s => !['ENRIN', ...RE_SUB].includes(s))];
  const PEERS = peersAsOf([SYM, ...SET, ...RE_SUB, ...ALL.filter(s => !SET.includes(s))], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
  const scr = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
  const SER = { pe: ['pe', 'Price to Earning', 'pe'], ev: ['evEbitda', 'EV Multiple', 'evEbitda'] };
  const medFrom = (sym, from, m = 'pe') => { const v = (scr(sym).charts?.[SER[m][0]]?.[SER[m][1]] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
  const syms = [SYM, ...ALL, ...RE_SUB];
  const mvF = (from, m = 'pe') => Object.fromEntries(syms.map(s => { const md = medFrom(s, from, m), cur = P[s]?.[SER[m][2]]; return [s, cur && md ? (cur / md - 1) * 100 : null]; }));
  const dr5 = mvF(FIVE), drB = mvF(BREAK), dr23 = mvF(W23), dr25 = mvF(W25), dr12 = mvF(R12), evB = mvF(BREAK, 'ev');
  const med5 = Object.fromEntries(syms.map(s => [s, medFrom(s, FIVE)])), medB = Object.fromEntries(syms.map(s => [s, medFrom(s, BREAK)]));
  const setMed = dr => qmed(SET.map(s => dr[s]));
  const sectorB = setMed(drB), sector5 = setMed(dr5), sectorEv = setMed(evB);
  // RE-equipment names: Inox Wind on the same window; Waaree and Premier from listing (their whole P/E series starts after BREAK)
  const subsets = { w23: setMed(dr23), w25: setMed(dr25), r12: setMed(dr12), electricalB: qmed(EE_ELECTRICAL.map(s => drB[s])), capgoodsB: qmed(SET.filter(s => !EE_ELECTRICAL.includes(s)).map(s => drB[s])), withExclB: qmed(ALL.map(s => drB[s])), reB: qmed(RE_SUB.map(s => drB[s])), inoxB: drB.INOXWIND };
  const k = 1 + sectorB / 100, k5 = 1 + sector5 / 100, kEv = 1 + sectorEv / 100;

  // 4) Multiples (derived, nearest half-turn). Base = own forward median since the 1-Apr-2024 break (EPS before one-offs) x the
  //    peers' move over the same window (turnaround rule). Bull = own median with no sector move; bear = own 25th percentile x move.
  const MULT = { base: half(OWN.med * k), bull: half(OWN.med), bear: half(OWN.p25 * k) };
  const ALT = {
    since21: half(OWN21.med * k5), reported: half(OWNREP.med * k), fullTax: half(OWNNRM.med * k), weekly: half(OWNW.med * k),
    w23: half(OWN23.med * (1 + subsets.w23 / 100)), w25: half(OWN25.med * (1 + subsets.w25 / 100)), r12: half(OWN12.med * (1 + subsets.r12 / 100)),
    electrical: half(OWN.med * (1 + subsets.electricalB / 100)), capgoods: half(OWN.med * (1 + subsets.capgoodsB / 100)), withExcl: half(OWN.med * (1 + subsets.withExclB / 100)),
    reSub: half(OWN.med * (1 + subsets.reB / 100)), inox: half(OWN.med * (1 + subsets.inoxB / 100)), noMove: half(OWN.med),
  };
  const peM = blend => blend.methods.find(m => m.key === 'pe').metric;
  const epsSep = { base: peM(V.blend), bull: peM(SC.bull.blend), bear: peM(SC.bear.blend) };
  const tpAt = m => Math.round(m * epsSep.base);
  const altTp = Object.fromEntries(Object.entries(ALT).map(([key, m]) => [key, tpAt(m)]));

  // EV/EBITDA cross-check: own one-year-forward EV/EBITDA since the break. EV at each grid close = price x last reported year-end
  // weighted shares + net debt (borrowings incl. leases - cash - investments - non-current bank balances: Rs831 cr Mar-24 (AR FY24),
  // Rs1,071 cr Mar-25 and Rs1,186 cr Mar-26 (AR FY26)), ÷ next fiscal year's EBITDA (Screener basis), x the peers' EV/EBITDA move.
  const ncb = { 2024: 831, 2025: 1071, 2026: AS.otherTreasury.base };
  const ebBy = {}, ndBy = {}, shBy = {};
  A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0) - (ncb[y] || 0); shBy[y] = X.wSh[y]; });
  F.years.forEach((y, i) => { ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]; });
  const fwdEv = grid.filter(([d]) => d >= BREAK).map(([d, p]) => { const fy = fyOf(d), sh = shBy[fy - 2] || shares; return [d, Math.round((p * sh + ndBy[fy - 2]) / ebBy[fy] * 10) / 10]; });
  const EVS = stat(fwdEv, BREAK);
  const evMULT = { base: half(EVS.med * kEv), bull: half(EVS.med), bear: half(EVS.p25 * kEv) };

  // Tax-loss shield, outside the DCF (the engine charges book tax as cash): recognised DTA Rs1,394 cr at Mar-26 less Q1FY27's
  // Rs84 cr charge, plus management's Rs3,000-3,500 cr of unrecognised DTA (Q4FY26 call), undiscounted, per share.
  const shield = { recognised: (1394 - 84) / shares, unrecLo: 3000 / shares, unrecHi: 3500 / shares };

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
  const epsCagr = (Math.pow(F.eps[2] / X.epsPre[2026], 1 / 3) - 1) * 100, epsCagrRep = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100;
  const ST = D.street.brokers, latest = ST.filter(s => s.tp);
  const medTp = medOf(latest.map(s => s.tp));
  const stMults = ST.filter(s => /P\/E/.test(s.method || '') && s.multiple).map(s => parseFloat(s.multiple)), stMult = medOf(stMults);
  const isPos = s => /Buy|Add|Overweight|Outperform|Accumulate/i.test(s.rating || ''), isNeg = s => /Sell|Reduce|Underweight|Underperform/i.test(s.rating || '');
  const nBuy = latest.filter(isPos).length, nSell = latest.filter(isNeg).length, nNd = latest.filter(s => !s.rating).length, nHold = latest.length - nBuy - nSell - nNd;
  return { SET, ALL, PEERS, P, dr5, drB, dr23, dr25, dr12, evB, med5, medB, sectorB, sector5, sectorEv, subsets, k, k5, kEv,
    MULT, ALT, epsSep, tpAt, altTp, fwdEv, EVS, evMULT, shield, BM, mv, rating, buyBelow, sellAbove, epsCagr, epsCagrRep, ST, latest, medTp, stMults, stMult, nBuy, nSell, nHold, nNd };
};
