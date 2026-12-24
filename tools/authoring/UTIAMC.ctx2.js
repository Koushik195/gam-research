// UTI AMC context, part 2: peers and sector moves (five-year, from 30-Sep-2021), derived multiples (checked against
// assumptions.json unless UTIAMC_NOCHECK=1, which UTIAMC.val.js uses while syncing), rating, sensitivity rows, street helpers.
// ENGINE GAP worked around here (same as NAM-INDIA.ctx2.js): Screener's HDFCAMC P/E chart is blank for 82 weekly points
// (Oct-2021 to Apr-2023). We rebuild those points as price / trailing EPS (annual EPS from data/models/HDFCAMC.json, interpolated
// by the quarters reported); Screener's own points are kept where they exist. The raw-Screener move is a sensitivity row.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');

module.exports = X => {
  const { SYM, ROOT, ASOF, FIVE, W23, W24, L12, D, F, V, AS, HPE, HPE23, HPE24, HPE12, HCORE, HXCORE, HEV, price, sh, median, half, epsSep28, coreSep28, cashSep28, sep } = X;
  const AMC = D.peers.amc, CM = D.peers.capMkt, ALL = [SYM, ...AMC, ...CM];
  const PR = Object.fromEntries(peersAsOf(ALL, ASOF).map(p => [p.symbol, p]));
  const CH = {}; ALL.forEach(s => (CH[s] = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8')).charts));
  // HDFCAMC rebuild (see header)
  const HM = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HDFCAMC.json'), 'utf8'));
  const hEps = Object.fromEntries(HM.annual.labels.map((l, i) => [2000 + +l.slice(2, 4), HM.annual.eps[i]]));
  const hPx = HM.price.series;
  const pxAt = d => { let v = null; for (const [x, p] of hPx) { if (x <= d) v = p; else break; } return v; };
  const ttmAt = d => { const y = +d.slice(0, 4), md = d.slice(5); const last = md >= '04-16' ? y : y - 1; const k = md >= '04-16' && md <= '07-15' ? 0 : md > '07-15' && md <= '10-15' ? 1 : md > '10-15' ? 2 : md <= '01-15' ? 2 : 3; const e0 = hEps[last], e1 = hEps[last + 1]; return e1 ? e0 + (e1 - e0) * k / 4 : e0; };
  let rebuilt = 0;
  const hdfcPe = (CH.HDFCAMC.pe['Price to Earning'] || []).map(([d, x]) => { if (x > 0) return [d, x]; const p = pxAt(d), e = ttmAt(d); if (p && e) { rebuilt++; return [d, Math.round(p / e * 10) / 10]; } return [d, x]; });
  const rawPts = (s, chart, key, from) => (CH[s]?.[chart]?.[key] || []).filter(([d]) => d <= ASOF && d >= from);
  const pts = (s, chart, key, from) => (s === 'HDFCAMC' && chart === 'pe' ? hdfcPe.filter(([d]) => d <= ASOF && d >= from) : rawPts(s, chart, key, from));
  const medOfPts = p => { const v = p.filter(([, x]) => x > 0).map(x => x[1]); return v.length ? median(v) : null; };
  const medFrom = (s, chart, key, from) => medOfPts(pts(s, chart, key, from));
  const peMove = (s, from) => (PR[s].pe > 0 ? (PR[s].pe / medFrom(s, 'pe', 'Price to Earning', from) - 1) * 100 : null);
  const evMove = (s, from) => (PR[s].evEbitda > 0 ? (PR[s].evEbitda / medFrom(s, 'evEbitda', 'EV Multiple', from) - 1) * 100 : null);
  const hdfcRawMove = (PR.HDFCAMC.pe / medOfPts(rawPts('HDFCAMC', 'pe', 'Price to Earning', FIVE)) - 1) * 100;
  const CHECK = {}; [...AMC, ...CM].forEach(s => { const p = pts(s, 'pe', 'Price to Earning', FIVE); CHECK[s] = { bad: p.filter(([, x]) => !(x > 0)).length, max: Math.max(...p.map(x => x[1])), first: p[0]?.[0] }; });
  AMC.forEach(s => { if (CHECK[s].bad || CHECK[s].max > 100) throw new Error(`${s} distorted over the window: revisit the peer set`); });
  const drPe = {}, drEv = {}, MEDPE = {};
  ALL.forEach(s => { drPe[s] = peMove(s, FIVE); drEv[s] = evMove(s, FIVE); MEDPE[s] = medFrom(s, 'pe', 'Price to Earning', FIVE); });
  const medOf = (set, fn, from) => median(set.map(s => fn(s, from)).filter(v => v != null));
  const sectorPe = medOf(AMC, peMove, FIVE), sectorEv = medOf(AMC, evMove, FIVE);
  const sens = {
    w23: medOf(AMC, peMove, W23), w24: medOf(AMC, peMove, W24), l12: medOf(AMC, peMove, L12), cm: medOf(CM, peMove, FIVE), all8: medOf([...AMC, ...CM], peMove, FIVE),
    noHdfc: medOf(AMC.filter(s => s !== 'HDFCAMC'), peMove, FIVE), hdfcRaw: median(AMC.map(s => (s === 'HDFCAMC' ? hdfcRawMove : peMove(s, FIVE)))), self: drPe[SYM],
  };
  const shortName = s => ({ HDFCAMC: 'HDFC AMC', 'NAM-INDIA': 'Nippon Life India AMC', UTIAMC: 'UTI AMC', ABSLAMC: 'Aditya Birla Sun Life AMC', ICICIAMC: 'ICICI Prudential AMC', CRAMC: 'Canara Robeco AMC', CDSL: 'CDSL', BSE: 'BSE', MCX: 'MCX', CAMS: 'CAMS', KFINTECH: 'KFin Technologies' }[s] || s);

  // Derived multiples (nearest half-turn). Base = own forward median x five-year AMC move. Bull / bear = own 75th / 25th
  // percentile x the same move (HDFCAMC / NAM-INDIA practice), except that for UTI the P/E spread is read off the normalised-EPS
  // series (UTIAMC.ctx1.js) as a ratio to its median: the reported series' 75th percentile (29x) is treasury noise in FY26 EPS.
  const kpe = 1 + sectorPe / 100, kev = 1 + sectorEv / 100;
  const peAfter = HPE.med * kpe, peBull = peAfter * X.HNORM.p75 / X.HNORM.med, peBear = peAfter * X.HNORM.p25 / X.HNORM.med, evAfter = HEV.med * kev, evBull = HEV.p75 * kev, evBear = HEV.p25 * kev;
  const pem = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple, evm = AS.valuation.blend.methods.find(m => m.key === 'ev').multiple;
  const MULT = { pe: { base: half(peAfter), bull: half(peBull), bear: half(peBear) }, ev: { base: half(evAfter), bull: half(evBull), bear: half(evBear) } };
  if (process.env.UTIAMC_NOCHECK !== '1') for (const k of ['pe', 'ev']) { const m = k === 'pe' ? pem : evm; if (['base', 'bull', 'bear'].some(c => MULT[k][c] !== m[c])) throw new Error(`${SYM} ${k} not derived: ${JSON.stringify(MULT[k])} vs ${JSON.stringify(m)}`); }

  // Rating, bands and what the price implies
  const r5 = v => Math.round(v / 5) * 5;
  const rating = ratingFor(V.upside), rateOf = tp => ratingFor((tp / price - 1) * 100);
  const buyBelow = r5(buyAt(V.tp)), sellAbove = r5(sellAt(V.tp));
  const perTurn = epsSep28, multForBuy = price * 1.15 / epsSep28, multForSell = price * 0.95 / epsSep28;
  const mk = (name, own, move, mult, eps = epsSep28, cash = 0) => { const m = mult ?? half(own * (1 + move / 100)), tp = r5(m * eps + cash); return { name, own, move, mult: m, tp, up: (tp / price - 1) * 100, rating: rateOf(tp) }; };
  const VAR = [
    mk('Since 1-Apr-2023 (after the 2021-23 de-rating), AMC peers over the same window', HPE23.med, sens.w23),
    mk('Since 1-Apr-2024 (the re-rated period), same window', HPE24.med, sens.w24),
    mk('Last 12 months (from 1-Oct-2025), same window', HPE12.med, sens.l12),
    mk('Capital-market set (CDSL, BSE, MCX, CAMS, KFin) instead of the AMCs', HPE.med, sens.cm),
    mk('All seven names (three AMCs and the capital-market set)', HPE.med, sens.all8),
    mk('AMC set without HDFC AMC (Nippon and ABSL only)', HPE.med, sens.noHdfc),
    mk('HDFC AMC on Screener\'s raw chart (82 blank weeks dropped, not rebuilt)', HPE.med, sens.hdfcRaw),
    mk('UTI\'s own move instead of the sector\'s (the de-rating case)', HPE.med, sens.self),
    mk('No sector move: own median only', HPE.med, 0),
  ];
  // Core forms. Core EPS = operating profit after tax (no treasury income). "Core + cash" adds Sep-28E investments per share.
  const coreMult = half(HCORE.med * kpe), xcoreMult = half(HXCORE.med * kpe), xcoreOwn = half(HXCORE.med * (1 + sens.self / 100));
  const VAR2 = [
    mk('Core P/E plus investments: own forward ex-cash core median x AMC move, on Sep-28E core EPS, plus investments per share (PL form)', HXCORE.med, sectorPe, xcoreMult, coreSep28, cashSep28),
    mk('Same, with UTI\'s own move instead of the sector\'s', HXCORE.med, sens.self, xcoreOwn, coreSep28, cashSep28),
    mk('Core P/E (cash inside the multiple): own forward core median x AMC move, on Sep-28E core EPS', HCORE.med, sectorPe, coreMult, coreSep28),
    mk('Today\'s market multiple holds (what the 30-Sep price pays on Sep-28E)', null, null, half(X.peSep)),
    mk('Emkay ~18x on reported EPS (its DCF\'s implied multiple)', null, null, 18),
    mk('Prabhudas Lilladher 13x on our Sep-28E core EPS, plus investments per share', null, null, 13, coreSep28, cashSep28),
    mk('MOSL 24x on our Sep-28E core EPS (no cash added)', null, null, 24, coreSep28),
  ];
  // Earnings cases (our arithmetic): yields 2 bps lower in FY28-29E; equity markets 15% lower (AUM -10%); treasury at 5% not 7.5%
  const EM = D.street.estimates.find(e => /Emkay/.test(e.broker)), MO = EM;
  const emkSep = EM.FY28E.eps * Math.sqrt(EM.FY28E.eps / EM.FY27E.eps);
  const aumSep = sep(X.aaum) * 100, revPerBp = aumSep / 1e4;
  const yieldCut = 2 * revPerBp * 0.97 * X.t / sh; // 2 bps of Sep-28E MF AUM, ~3% variable cost, after tax
  const aumCut = 0.10 * sep(F.sales) * 0.80 * X.t / sh; // 10% less AUM: revenue -10%, ~80% drop-through
  const trCut = 0.025 * sep(F.treasury) * X.t / sh; // treasury return 2.5 points lower
  const VAR3 = [
    mk(`Emkay's earnings (FY28E Rs${EM.FY28E.eps}, rolled to Sep-28E) at our multiple`, null, null, pem.base, emkSep),
    mk('Fee yield 2 bps lower than our base in FY28-29E (another SEBI cut)', null, null, pem.base, epsSep28 - yieldCut),
    mk('AUM 10% lower (a ~15% fall in equity markets)', null, null, pem.base, epsSep28 - aumCut),
    mk('Treasury return 5% instead of 7.5% in FY28-29E (flat markets)', null, null, pem.base, epsSep28 - trCut),
    mk('Bear multiple on base earnings', null, null, pem.bear), mk('Bull multiple on base earnings', null, null, pem.bull),
  ];

  // Street on 30-Sep-2026: latest dated note per broker within 12 months
  const ST = D.street.brokers.filter(s => s.tp && s.date <= ASOF && !s.stale), medAll = median(ST.map(s => s.tp)), firm = ST.filter(s => !s.low), medFirm = firm.length ? median(firm.map(s => s.tp)) : null;
  const above = ST.filter(s => s.tp >= V.tp).length;
  const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
  const epsCagr = cagr(X.A.eps[X.b], F.eps[2], 3), revCagr = cagr(X.A.sales[X.b], F.sales[2], 3);
  const dcfAt = w => { const pv = V.rows.reduce((s, r, i) => s + r.fcff / Math.pow(1 + w / 100, i + 0.5), 0); const last = V.rows.at(-1); const tv = last.fcff * (1 + V.terminalGrowth / 100) / ((w - V.terminalGrowth) / 100) / Math.pow(1 + w / 100, V.rows.length); return (pv + tv + V.netCash) / F.shares * Math.pow(1 + V.ke / 100, 0.5); };
  const solve = target => { let lo = V.terminalGrowth + 0.3, hi = 25; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (dcfAt(m) > target) lo = m; else hi = m; } return (lo + hi) / 2; };
  const impliedWacc = V.rows ? solve(price) : null;

  return { AMC, CM, PR, drPe, drEv, MEDPE, CHECK, rebuilt, hdfcRawMove, sectorPe, sectorEv, sens, shortName, kpe, kev, peAfter, peBull, peBear, evAfter, evBull, evBear, pem, evm, MULT, coreMult, xcoreMult, xcoreOwn,
    r5, rating, rateOf, buyBelow, sellAbove, perTurn, multForBuy, multForSell, mk, VAR, VAR2, VAR3, yieldCut, aumCut, trCut, emkSep, EM, MO, ST, medAll, firm, medFirm, above, epsCagr, revCagr, impliedWacc, ruleText };
};

if (require.main === module) {
  const X = require('./UTIAMC.ctx');
  const r = v => (v == null ? v : Math.round(v * 100) / 100), J = o => JSON.stringify(Object.fromEntries(Object.entries(o).map(([k, v]) => [k, typeof v === 'number' ? r(v) : v])));
  console.log('FM', X.FM.median, X.FM.medianAll, X.FM.troughYears, 'HPE', J(X.HPE), 'weekly', J(X.HPEw), '23', J(X.HPE23), '24', J(X.HPE24), '12', J(X.HPE12), 'preExc', J(X.HPEX), 'norm', J(X.HNORM), 'core', J(X.HCORE), 'xcore', J(X.HXCORE), 'HEV', J(X.HEV));
  console.log('now pe', r(X.peNow), 'ev', r(X.evNow), 'core', r(X.coreNow), 'xcore', r(X.xcoreNow), 'peSep', r(X.peSep), 'trailing', r(X.trailingPe), 'ttmEps', r(X.ttmEps), 'opBps', X.opBps.map(r), 'cashSep28', r(X.cashSep28), 'coreSep28', r(X.coreSep28));
  console.log('drPe', J(X.drPe), 'sectorPe', r(X.sectorPe), '| drEv', J(X.drEv), 'sectorEv', r(X.sectorEv), 'rebuilt', X.rebuilt, 'hdfcRaw', r(X.hdfcRawMove));
  console.log('check', JSON.stringify(X.CHECK), 'sens', J(X.sens));
  console.log('MULT', JSON.stringify(X.MULT), 'raw', r(X.peAfter), r(X.peBull), r(X.peBear), r(X.evAfter), r(X.evBull), r(X.evBear), 'core', X.coreMult, X.xcoreMult);
  console.log('TP', X.V.tp, X.rating, r(X.V.upside), 'eps Sep28', r(X.epsSep28), 'methods', X.V.blend.methods.map(m => [m.key, Math.round(m.value)]), 'bull/bear', X.SC.bull.tp, X.SC.bear.tp, 'bands', X.buyBelow, X.sellAbove, 'mult buy/sell', r(X.multForBuy), r(X.multForSell), 'WACC', r(X.impliedWacc), 'street', X.medAll, X.medFirm, X.above);
  [...X.VAR, ...X.VAR2, ...X.VAR3].forEach(v => console.log(`${v.name} | own ${v.own && r(v.own)} move ${v.move != null ? r(v.move) : ''} | ${v.mult}x | ${v.tp} | ${r(v.up)} | ${v.rating}`));
}
