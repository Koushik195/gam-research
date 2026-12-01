// Hindustan Zinc initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis). Loads the research
// JSONs and the built model, checks the business-line build (HINDZINC.build.js) against model revenue and EBITDA, checks
// the other-income build, and derives the EV/EBITDA (primary) and P/E (cross-check) multiples once.
// Method (PLAYBOOK §4/§7c; non-ferrous set and method as set in HINDALCO.ctx.js):
//   Own ONE-YEAR-FORWARD EV/EBITDA on every weekly close from Apr-2021: EV = market value (422.53 cr shares) − (cash +
//   investments − borrowings) from the last March balance sheet published by then (results by end-May), EBITDA = next
//   full fiscal year's (Screener consolidated operating profit; our FY27E/FY28E for recent dates). Trough years (forward
//   EBITDA < half the best of the prior three) are left out.
//   Sector move: non-ferrous peers' trailing EV/EBITDA at the 30-Sep-2026 close vs their own five-year medians (Screener,
//   30-Sep-2021 to 30-Sep-2026), median of HINDALCO, NATIONALUM, HINDCOPPER (Hindustan Zinc itself and VAML excluded).
//   Base = own median x (1 + move); bull = own median (or base if higher); bear = own 25th percentile x (1 + move); nearest
//   half-turn. P/E cross-check: house forwardMedian x the peers' P/E move.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const { build, line, OZ_PER_T } = require('./HINDZINC.build');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'HINDZINC', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const scr = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HINDZINC.json'), 'utf8'));
const S = scr('HINDZINC');
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FROM5 = '2021-09-30';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2;
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const b = A.labels.length - 1; // FY26
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const SA = SG.annual, SQ = SG.quarterly, yr = fy => SA.find(a => a.fy === fy), Q1 = C.q1fy27, BL = AS.build;

// 1) Business-line build vs the engine
const bld = build(BL).map((r, i) => ({ y: F.years[i], ...r, gap: (F.sales[i] / r.rev - 1) * 100, gapE: (F.ebitda[i] / r.ebitda - 1) * 100 }));
bld.forEach(r => { if (Math.abs(r.gap) > 0.3 || Math.abs(r.gapE) > 0.3) throw new Error(`HINDZINC build check failed ${r.y}: revenue gap ${r.gap.toFixed(2)}%, EBITDA gap ${r.gapE.toFixed(2)}%`); });

// 2) Calibration of the build on actual periods (premium, effective royalty, net cash cost per tonne)
const calib = (p, ebitda, royalty) => {
  const zL = p.zincKt * p.zincUsd * p.fx / 1e4, lL = p.leadKt * p.leadUsd * p.fx / 1e4, sL = p.silverT * OZ_PER_T * p.silverUsd * p.fx / 1e7;
  const metal = p.zincRev + p.leadRev + p.silverRev, royModel = zL * BL.roy.zinc / 100 + lL * BL.roy.lead / 100 + sL * BL.roy.silver / 100;
  const netCost = royalty != null ? metal - royalty - ebitda : null;
  return { premZ: (p.zincRev / zL - 1) * 100, premL: (p.leadRev / lL - 1) * 100, premS: (p.silverRev / sL - 1) * 100, royalty, royModel, royPct: royalty != null ? royalty / metal * 100 : null,
    netCostUsd: netCost != null ? netCost / (p.zincKt + p.leadKt) / p.fx * 1e4 : null, metal, silverShare: p.silverRev / p.revenue * 100 };
};
const scrOp = { FY25: 17431, FY26: A.ebitda[b] }; // Screener operating profit (FY26 from the model)
const CAL = { FY23: calib(yr('FY23')), FY24: calib(yr('FY24')), FY25: calib(yr('FY25'), scrOp.FY25, yr('FY25').royalty), FY26: calib(yr('FY26'), scrOp.FY26, yr('FY26').royalty), Q1FY27: calib(SQ[SQ.length - 1], M.quarterly.ebitda[M.quarterly.ebitda.length - 1], Q1.royalty) };

// 3) Other income: treasury interest on the engine's net treasury + built non-treasury items; reconcile to FY26 and TTM
const tre0 = (A.cash[b] || 0) + (A.investments[b] || 0) - (A.borrowings[b] || 0);
const oiRows = []; { let open = tre0; F.years.forEach((y, i) => { const tInt = AS.treasuryYield[i] / 100 * Math.max(open, 0);
  oiRows.push({ y, open, tInt, nonT: AS.otherIncome[i], total: F.otherIncome[i] }); open = F.treasury[i]; }); }
oiRows.forEach(r => { if (Math.abs(r.tInt + r.nonT - r.total) > 2) throw new Error(`HINDZINC other-income check ${r.y}`); });
const ttmOI = M.quarterly.otherIncome.slice(-4).reduce((s, x) => s + x, 0);

// 4) Own forward EV/EBITDA and P/E (weekly, since Apr-2021)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const ebitdaBy = {}, ncBy = {}, epsBy = {};
A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2, 4); ebitdaBy[y] = A.ebitda[i]; ncBy[y] = (A.cash[i] || 0) + (A.investments[i] || 0) - (A.borrowings[i] || 0); epsBy[y] = A.eps[i]; });
F.years.forEach((l, i) => { const y = 2000 + +l.slice(2, 4); ebitdaBy[y] = F.ebitda[i]; epsBy[y] = F.eps[i]; });
const ncAt = d => ncBy[d.slice(5) >= '05-31' ? +d.slice(0, 4) : +d.slice(0, 4) - 1];
const troughOf = by => f => { const pk = Math.max(...[by[f - 1], by[f - 2], by[f - 3]].filter(v => v != null)); return !(by[f] > 0) || by[f] < 0.5 * pk; };
const troughE = troughOf(ebitdaBy), troughP = troughOf(epsBy);
const pxAll = S.charts.price.Price.filter(([d]) => d >= FROM && d <= ASOF);
if (pxAll[pxAll.length - 1][0] < ASOF) pxAll.push([ASOF, price]);
const evRows = pxAll.map(([d, p]) => ({ d, p, fy: fyOf(d), nc: ncAt(d), m: (p * shares - ncAt(d)) / ebitdaBy[fyOf(d)], pe: p / epsBy[fyOf(d)], t: troughE(fyOf(d)), tp: troughP(fyOf(d)) }));
const stats = v => ({ med: medOf(v), p25: pct(v, 0.25), p75: pct(v, 0.75), n: v.length });
const OWN = stats(evRows.filter(r => !r.t).map(r => r.m)), PEOWN = stats(evRows.filter(r => !r.tp).map(r => r.pe));
const evTrough = [...new Set(evRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const evSeries = evRows.filter(r => !r.t).map(r => [r.d, Math.round(r.m * 100) / 100]);
const evByFy = {}; evRows.forEach(r => (evByFy[`FY${String(r.fy).slice(2)}`] ||= []).push(r.m));
const exEst = evRows.filter(r => r.fy <= 2026), OWNX = stats(exEst.filter(r => !r.t).map(r => r.m)); // forward years reported only (dates to Mar-2025)
const FM = forwardMedian('HINDZINC', M); // house function on reported EPS: the P/E basis
const evNowSep = (mcap - sep(F.treasury)) / sep(F.ebitda), evNowFy28 = (mcap - tre0) / F.ebitda[1], peNowFy28 = price / F.eps[1];

// 5) Sector move (HINDALCO.ctx.js construction)
const SET = D.peers.set, EXCL = Object.keys(D.peers.excluded), USED = SET.filter(s => !EXCL.includes(s)), WIDE = D.peers.widened, EXTRA = Object.keys(D.peers.notInSet);
const ALL = ['HINDZINC', ...USED, ...EXTRA, ...WIDE];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const med5 = (s, ch, kk) => pct((scr(s).charts?.[ch]?.[kk] || []).filter(([d, x]) => d <= ASOF && d >= FROM5 && x > 0).map(x => x[1]), 0.5);
const EVMED5 = Object.fromEntries(ALL.map(s => [s, med5(s, 'evEbitda', 'EV Multiple')])), PEMED5 = Object.fromEntries(ALL.map(s => [s, med5(s, 'pe', 'Price to Earning')]));
const evMv = Object.fromEntries(ALL.map(s => [s, P[s]?.evEbitda > 0 && EVMED5[s] ? (P[s].evEbitda / EVMED5[s] - 1) * 100 : null]));
const peMv = Object.fromEntries(ALL.map(s => [s, P[s]?.pe > 0 && PEMED5[s] ? (P[s].pe / PEMED5[s] - 1) * 100 : null]));
const evMove = medOf(USED.map(s => evMv[s])), peMove = medOf(USED.map(s => peMv[s])), kEv = 1 + evMove / 100, kPe = 1 + peMove / 100;
const okv = a => a.filter(v => v != null);
const sens = { withVedl: medOf(okv([...USED, ...EXTRA].map(s => evMv[s]))), wide: medOf(okv([...USED, ...WIDE].map(s => evMv[s]))), exCopper: medOf(USED.filter(s => s !== 'HINDCOPPER').map(s => evMv[s])), pe: peMove };
const shortName = s => ({ HINDZINC: 'Hindustan Zinc', HINDALCO: 'Hindalco', NATIONALUM: 'NALCO', HINDCOPPER: 'Hindustan Copper', VAML: 'Vedanta Aluminium', VEDL: 'Vedanta', JSWSTEEL: 'JSW Steel', TATASTEEL: 'Tata Steel', JINDALSTEL: 'Jindal Steel', SAIL: 'SAIL', JSL: 'Jindal Stainless', LLOYDSME: 'Lloyds Metals', NMDC: 'NMDC', COALINDIA: 'Coal India' }[s] || s);

// 6) Multiples (nearest half-turn) and valuation helpers
const MULT = { base: half(OWN.med * kEv) }; MULT.bull = Math.max(MULT.base, half(OWN.med)); MULT.bear = half(OWN.p25 * kEv);
const peMULT = { base: half(FM.median * kPe) }; peMULT.bull = Math.max(peMULT.base, half(FM.median)); peMULT.bear = half(PEOWN.p25 * kPe);
const ebitdaSep = sep(F.ebitda), ncSep = sep(F.treasury), epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const evAt = x => Math.round((x * ebitdaSep + ncSep) / shares);
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp));

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, n0, n1, n2, pc, pc1, half, pct, medOf, b, price, shares, mcap, sep, SA, SQ, yr, Q1, BL, line, OZ_PER_T,
  bld, CAL, scrOp, tre0, oiRows, ttmOI, evRows, OWN, OWNX, PEOWN, evTrough, evSeries, evByFy, FM, evNowSep, evNowFy28, peNowFy28,
  SET, EXCL, USED, WIDE, EXTRA, PEERS, P, EVMED5, PEMED5, evMv, peMv, evMove, peMove, kEv, kPe, sens, shortName, MULT, peMULT, ebitdaSep, ncSep, epsSep, evAt, BM, mv, rating, buyBelow, sellAbove, ST, medTp };

if (require.main === module) {
  console.log('build', bld.map(r => [r.y, Math.round(r.rev), Math.round(r.ebitda), r.gap.toFixed(2), r.gapE.toFixed(2), Math.round(r.eSilver)]));
  console.log('calib', JSON.stringify(Object.fromEntries(Object.entries(CAL).map(([k, v]) => [k, Object.fromEntries(Object.entries(v).map(([a, x]) => [a, x == null ? null : +x.toFixed(1)]))]))));
  console.log('OI', oiRows.map(r => [r.y, Math.round(r.open), Math.round(r.tInt), r.nonT, Math.round(r.total)]), 'ttm', ttmOI, 'tre0', tre0);
  console.log('EV own', OWN, 'trough', evTrough, 'reported-only', OWNX, '| byFy', Object.entries(evByFy).map(([f, v]) => `${f}:${medOf(v).toFixed(2)}(${v.length})`).join(' '));
  console.log('PE own', PEOWN, 'FM', FM.median, FM.medianAll, FM.troughYears, 'now FY28 EV', evNowFy28.toFixed(2), 'Sep28', evNowSep.toFixed(2), 'PE', peNowFy28.toFixed(1));
  console.log('moves', ALL.map(s => `${s} ev ${evMv[s]?.toFixed(1)} pe ${peMv[s]?.toFixed(1)}`).join(' | '));
  console.log('evMove', evMove.toFixed(2), 'peMove', peMove.toFixed(2), 'sens', JSON.stringify(Object.fromEntries(Object.entries(sens).map(([k, v]) => [k, +v.toFixed(2)]))));
  console.log('MULT', MULT, 'pe', peMULT, 'ebitdaSep', Math.round(ebitdaSep), 'ncSep', Math.round(ncSep), 'tp', V.tp, 'up', V.upside.toFixed(1), rating, 'medTp', medTp, 'methods', BM.map(m => [m.key, n1(m.value)]), 'scen', SC.bull.tp, SC.bear.tp);
}
