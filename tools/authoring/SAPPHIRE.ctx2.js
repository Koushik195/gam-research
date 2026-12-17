// Sapphire Foods context, part 2: QSR peers and the sector move (EV/EBITDA, same window as the own median: from 1-Apr-2022),
// derived multiples (checked against assumptions.json unless SAPPHIRE_NOCHECK=1, which SAPPHIRE.val.js uses while syncing),
// the swap-ratio cross-check against Devyani (ACC / Ambuja precedent), the street table and the rating. Called from SAPPHIRE.ctx.js.
const fs = require('fs');
const path = require('path');

module.exports = (X, L) => {
  const { ROOT, ASOF, WIN, ANNOUNCED, D, C, F, V, AS, HEV, HEVL, HEV24, HEVM, price, shares, medOf, half, sep, M } = X;
  const scr = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
  const medFrom = (sym, from) => { const v = (scr(sym).charts?.evEbitda?.['EV Multiple'] || []).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]); return v.length ? medOf(v) : null; };
  const QSR = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = QSR.filter(s => !EXCL.includes(s)), RET = D.peers.retail;
  const ALL = ['SAPPHIRE', ...QSR, ...RET], PEERS = L.peersAsOf(['SAPPHIRE', ...QSR], ASOF), P = Object.fromEntries(L.peersAsOf(ALL, ASOF).map(p => [p.symbol, p]));
  const WIN5 = '2021-09-30', MEDW = {}, MED5 = {}, MED24 = {}, MEDL = {}, MEDM = {}, drW = {}, dr5 = {}, dr24 = {}, drL = {}, drM = {};
  ALL.forEach(s => { MEDW[s] = medFrom(s, WIN); MED5[s] = medFrom(s, WIN5); MED24[s] = medFrom(s, '2024-04-01'); MEDL[s] = medFrom(s, X.LISTED); MEDM[s] = medFrom(s, ANNOUNCED);
    const mv = m => (P[s].evEbitda > 0 && m ? (P[s].evEbitda / m - 1) * 100 : null); drW[s] = mv(MEDW[s]); dr5[s] = mv(MED5[s]); dr24[s] = mv(MED24[s]); drL[s] = mv(MEDL[s]); drM[s] = mv(MEDM[s]); });
  const evCount = s => (scr(s).charts.evEbitda['EV Multiple'] || []).filter(([d, x]) => d >= WIN && d <= ASOF && x > 0).length;
  const weeks = X.evAll.length, mo = (arr, dr) => medOf(arr.map(s => dr[s]));
  const sectorEv = mo(USED, drW);
  const sens = { withRba: mo(QSR, drW), exDevyani: mo(USED.filter(s => s !== 'DEVYANI'), drW), retailEv: mo(RET, drW), widened: mo([...USED, ...RET], drW), five: mo(USED, dr5), qsr24: mo(USED, dr24), listing: mo(USED, drL), merger: mo(USED, drM) };
  const kEv = 1 + sectorEv / 100;
  const shortName = s => ({ SAPPHIRE: 'Sapphire (KFC, Pizza Hut)', DEVYANI: 'Devyani (KFC, Pizza Hut)', JUBLFOOD: 'Jubilant FoodWorks (Domino\'s)', WESTLIFE: 'Westlife (McDonald\'s W&S)', RBA: 'Restaurant Brands Asia (Burger King)', DMART: 'DMart', TRENT: 'Trent', METROBRAND: 'Metro Brands', BATAINDIA: 'Bata India', PAGEIND: 'Page Industries' }[s] || s);

  // Derived multiples (nearest half-turn): base = own median x sector move; bull = 75th percentile x move; bear = 25th x move (DEVYANI/JUBLFOOD)
  const evMULT = { base: half(HEV.med * kEv), bull: half(HEV.p75 * kEv), bear: half(HEV.p25 * kEv) };
  const k = v => 1 + v / 100;
  const evALT = { withRba: half(HEV.med * k(sens.withRba)), exDev: half(HEV.med * k(sens.exDevyani)), retail: half(HEV.med * k(sens.retailEv)), widened: half(HEV.med * k(sens.widened)), five: half(HEV.med * k(sens.five)),
    listing: half(HEVL.med * k(sens.listing)), since24: half(HEV24.med * k(sens.qsr24)), merger: half(HEVM.med * k(sens.merger)), noMove: half(HEV.med) };
  // P/E cross-check: Sapphire's own P/E history is unusable, so we test the thin earnings at Jubilant FoodWorks' derived forward P/E (as DEVYANI does)
  const JA = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'JUBLFOOD', 'research', 'assumptions.json'), 'utf8'));
  const peMULT = { ...JA.valuation.blend.methods.find(m => m.key === 'pe').multiple };
  const VP = AS.valuation.parts, part = re => VP.find(p => re.test(p.name)), pm = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple;
  if (process.env.SAPPHIRE_NOCHECK !== '1') {
    for (const re of [/^India/, /^Sri Lanka/]) { const m = part(re).multiple; if (m.base !== evMULT.base || m.bull !== evMULT.bull || m.bear !== evMULT.bear) throw new Error(`SAPPHIRE EV/EBITDA not derived: ${JSON.stringify(evMULT)} vs ${JSON.stringify(m)}`); }
    if (pm.base !== peMULT.base || pm.bull !== peMULT.bull || pm.bear !== peMULT.bear) throw new Error(`SAPPHIRE P/E cross-check not synced: ${JSON.stringify(peMULT)} vs ${JSON.stringify(pm)}`);
  }
  const ebitdaSep28 = sep(F.ebitda), netCashSep28 = sep(F.treasury), SP = V.sotp?.parts || [];
  const evAt = mult => (ebitdaSep28 * mult + netCashSep28) / shares, rawTp = V.sotp ? V.sotp.equity / shares : null, rawUp = rawTp ? (rawTp / price - 1) * 100 : null;
  const preMultAt = tp => (tp * shares - netCashSep28 - X.leases) / X.preSep28; // target on the street's basis (EV ex leases, after-rent EBITDA)
  const streetAtOurs = mult => (mult * X.preSep28 + netCashSep28 + X.leases) / shares;
  const LEASES_MAR25 = 1272.3, leaseGrowthAdj = -(X.leases - LEASES_MAR25) * 2.5 / shares; // lease liabilities rose Rs139 cr in FY26 (AR FY26); same pace for the 2.5 years to Sep-28

  // Swap-ratio cross-check (ACC / Ambuja precedent): 1.77 Devyani shares per Sapphire share
  const R = C.merger.swap, DM = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'DEVYANI.json'), 'utf8')), devPx = DM.price.last, devTp = DM.forecast.dcf.tp;
  const devBy = Object.fromEntries(DM.price.series), sapSeries = M.price.series.filter(([d]) => d <= ASOF);
  const gap = sapSeries.filter(([d]) => devBy[d] > 0).map(([d, p]) => [d, (p / (R * devBy[d]) - 1) * 100, p, devBy[d]]);
  const gapPost = gap.filter(x => x[0] >= ANNOUNCED), gapPre = gap.filter(x => x[0] < ANNOUNCED && x[0] >= '2025-01-01'), st = a => X.stat(a.map(x => x[1]));
  const SW = { ratio: R, devPx, devTp, atMkt: R * devPx, atTp: R * devTp, gapNow: (price / (R * devPx) - 1) * 100, post: st(gapPost), pre: gapPre.length ? st(gapPre) : null, nPost: gapPost.length,
    upMkt: (R * devPx / price - 1) * 100, upTp: (R * devTp / price - 1) * 100, devNeeded: V.tp / R, devNeededVsPx: (V.tp / R / devPx - 1) * 100, devNeededVsTp: (V.tp / R / devTp - 1) * 100,
    ratingMkt: L.ratingFor((R * devPx / price - 1) * 100), ratingTp: L.ratingFor((R * devTp / price - 1) * 100), gapChart: gap.filter(x => x[0] >= '2025-07-01').map(x => [x[0], Math.round(x[1] * 10) / 10]),
    preClose: gap.filter(x => x[0] < ANNOUNCED).at(-1), devMcap: P.DEVYANI.mcapCr, newShares: R * shares };

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = L.ratingFor(V.upside), buyBelow = Math.round(L.buyAt(V.tp) / 5) * 5, sellAbove = Math.round(L.sellAt(V.tp) / 5) * 5;
  // Street as it stood on 30-Sep-2026 (latest dated note per broker)
  const ST = (D.street?.brokers || []).filter(s => s.date <= ASOF), latest = ST.filter(s => s.tp && !s.exclMedian), post = latest.filter(s => s.postQ1);
  const medAll = latest.length ? medOf(latest.map(s => s.tp)) : null, medTp = post.length ? medOf(post.map(s => s.tp)) : medAll;
  const nBuy = latest.filter(s => /Buy|Outperform|Overweight|Add|Accumulate/i.test(s.rating)).length;
  return { QSR, EXCL, USED, RET, PEERS, P, MEDW, MED5, drW, dr5, dr24, evCount, weeks, sectorEv, sens, kEv, shortName, evMULT, evALT, peMULT, VP, part, ebitdaSep28, netCashSep28, SP, evAt, rawTp, rawUp, preMultAt, streetAtOurs, leaseGrowthAdj,
    SW, BM, mv, rating, buyBelow, sellAbove, ST, latest, post, medAll, medTp, nBuy };
};

if (require.main === module) {
  process.env.SAPPHIRE_NOCHECK = process.env.SAPPHIRE_NOCHECK || '0';
  const X = require('./SAPPHIRE.ctx');
  const { n0, n1, HEV, HEVL, HEV24, HEVM, FM, evNow, evSepNow, indiaRows, preEbitda, preEbitda26, preSep28, ebitdaSep28, SW } = X;
  console.log('india', indiaRows.map(r => [r.y, r.stores, r.rps.toFixed(3), n0(r.kfc), n1(r.kfcG), n1(r.g)]), 'pre', preEbitda.map(n0), n0(preEbitda26), n0(preSep28));
  console.log('HEV', HEV, 'listing', n1(HEVL.med), 'HEV24', n1(HEV24.med), 'HEVM', n1(HEVM.med), 'trough', X.troughEv, 'evNow', n1(evNow), 'evSepNow', n1(evSepNow), 'FM', FM.median, FM.medianAll, FM.troughYears, 'byYear', ['2022', '2023', '2024', '2025', '2026'].map(y => n1(X.HEVy(y).med)));
  console.log('drW', Object.entries(X.drW).map(([s, v]) => `${s} ${v == null ? 'na' : v.toFixed(1)}`).join(', '), '| sectorEv', X.sectorEv.toFixed(2), 'sens', JSON.stringify(X.sens), 'counts', X.QSR.map(s => s + ':' + X.evCount(s)).join(' '), 'weeks', X.weeks);
  console.log('evMULT', X.evMULT, 'evALT', X.evALT, 'peMULT', X.peMULT, 'tp', X.V.tp, 'raw', X.rawTp?.toFixed(2), X.rawUp?.toFixed(2), X.V.upside.toFixed(1), X.rating, 'methods', X.BM.map(m => [m.key, Math.round(m.value)]), 'scen', X.SC.bull.tp, X.SC.bear.tp, 'eps', X.F.eps.map(v => v.toFixed(2)));
  console.log('preMultAtTP', n1(X.preMultAt(X.V.tp)), 'evSep28', n0(ebitdaSep28), 'medTp', X.medTp, 'medAll', X.medAll, 'nPost', X.post.length, 'buy<', X.buyBelow, 'sell>', X.sellAbove, 'leaseAdj', n1(X.leaseGrowthAdj));
  console.log('SWAP', JSON.stringify({ ...SW, gapChart: SW.gapChart.length }));
}
