// Action Construction Equipment initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
// PEER SET (thin-peer rule): the listed Indian crane / construction-equipment makers are ESCORTS (Escorts Kubota: tractors plus
// construction equipment), BEML and TIL. All three are distorted: ESCORTS (FY26 EPS Rs214 inflated by the railway-business sale;
// excluded from the auto OEM set for the same reason, PLAYBOOK §7c), BEML (FY26 trough, EPS Rs17.0 vs Rs35.1; excluded from the HAL
// defence set) and TIL (losses in FY20-23 and FY26). JCB, Tata Hitachi, Sany and the other rivals are unlisted in India. No usable
// natural peer, so we widen to the capital-goods set at the top of BHEL.ctx.js (CGPOWER, THERMAX, LT, CUMMINSIND, KPIL, TRITURBINE),
// as KIRLOSBROS, ELGIEQUIP, TIMKEN and AIAENG did. Sensitivity rows: plus ESCORTS and BEML; plus the industrial-machinery names in
// KIRLOSBROS/ELGIEQUIP (KSB, ROTO, ELGIEQUIP).
// OWN MULTIPLE (PLAYBOOK §4): one-year-forward P/E since 1-Apr-2021 on the house grid (house forwardMedian, reported EPS) x the
// peers' FIVE-YEAR move. EPS never was a loss or near zero (FY21 Rs7.0, FY22 Rs8.8, ROE 15%+), so the 24-Nov turnaround rule does
// not apply. EPS then tripled (FY23-25) and the stock re-rated from ~10-15x to 30-45x forward: the 1-Dec regime-break rule applies
// (publish on the rule; the since-Apr-2023 and since-Apr-2024 windows, each x the same-window peer move, are flagged sensitivities).
// Exceptional items are small (FY23 Rs15 cr after tax, 9% of profit), so the base uses reported EPS; EPS before them is a sensitivity.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ACE', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ACE.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'ACE', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', BREAK = '2023-04-01', POST = '2024-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const qmed = a => { const s = [...a].filter(x => x != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), yr = fy => SA.find(a => a.fy === fy);
const b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26;

// 0) Peer sets: the capital-goods six must match BHEL.ctx.js
const EE_SET = ['CGPOWER', 'THERMAX', 'LT', 'CUMMINSIND', 'KPIL', 'TRITURBINE'];
const bhelTxt = fs.readFileSync(path.join(__dirname, 'BHEL.ctx.js'), 'utf8');
const bhelSet = JSON.parse((bhelTxt.match(/const EE_SET = (\[[^\]]*\])/) || [])[1]?.replace(/'/g, '"') || '[]');
if (bhelSet.join() !== EE_SET.join()) throw new Error(`ACE: peer set differs from BHEL.ctx.js: ${bhelSet}`);
const SET = [...EE_SET], CE = ['ESCORTS', 'BEML'], IND = ['KSB', 'ROTO', 'ELGIEQUIP'], XCL = ['ESCORTS', 'BEML', 'TIL'];
if (SET.join() !== D.peers.base.join()) throw new Error('ACE: deep.json peers.base differs from ctx');

// 1) Segment build must sum to model revenue
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'], BLK = ['cmce', 'agri', 'others'];
const blSum = y => BLK.reduce((s, k) => s + BL[y][k], 0);
YRS.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.003) throw new Error(`ACE businessLines ${y} ${blSum(y)} vs ${F.sales[i]}`); });
if (Math.abs(blSum('FY26') - A.sales[b]) > 2) throw new Error('ACE FY26 business lines');

// 2) Own one-year-forward P/E (house grid: every 5th weekly close). Base = reported EPS (house forwardMedian).
const FM = forwardMedian('ACE', M);
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const pl = S.tables['profit-loss'], excS = S.schedules['profit-loss']['Net Profit']['Exceptional items AT'];
const epsRep = {}, shBy = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
A.labels.forEach((l, i) => { shBy[2000 + +l.slice(2)] = A.shares[i]; });
const epsCore = {};
Object.keys(epsRep).forEach(y => { epsCore[y] = epsRep[y] - (excS[`Mar ${y}`] || 0) / (shBy[y] || shares); });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; epsCore[2000 + +y.slice(2, 4)] = F.eps[i]; });
const troughOf = eps => fy => { const pk = Math.max(...[eps[fy - 1], eps[fy - 2], eps[fy - 3]].filter(v => v != null)); return !(eps[fy] > 0) || eps[fy] < 0.5 * pk; };
const trRep = troughOf(epsRep), trCore = troughOf(epsCore);
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF), grid = weekly.filter((_, i) => i % 5 === 0);
const weeklyX = weekly.at(-1)[0] < ASOF ? [...weekly, [ASOF, price]] : weekly;
const series = (eps, pts, tr) => pts.map(([d, p]) => [d, eps[fyOf(d)] > 0 && !(tr && tr(fyOf(d))) ? Math.round(p / eps[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null && x[0] >= '2016-04-01');
const fwd = series(epsRep, grid, trRep), fwdCore = series(epsCore, grid, trCore), fwdW = series(epsRep, weeklyX, trRep);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, FROM);
if (Math.abs(OWN.med - FM.median) > 0.05) throw new Error(`ACE own median ${OWN.med} vs house ${FM.median}`);
const OWNC = stat(fwdCore, FROM), OWNW = stat(fwdW, FROM), OWNB = stat(fwd, BREAK), OWNP = stat(fwd, POST);
const troughs = FM.troughYears;
const byFY = fy => stat(fwdW, `${fy - 1}-04-01`, `${fy}-03-31`); // dates inside fiscal year fy
const fwd27 = price / F.eps[0], fwdNow = price / F.eps[1], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E (EV/EBITDA) at the 30-Sep close vs their own medians over the same window
const ALL = ['ACE', ...SET, ...IND, ...XCL];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
{ const SS = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'KSB', 'screener.json'), 'utf8')), pl2 = SS.tables['profit-loss'], bs2 = SS.tables['balance-sheet'];
  const i = pl2.periods.indexOf('Dec 2025'), nw = p => { const j = bs2.periods.indexOf(p); return bs2.rows['Equity Capital'][j] + bs2.rows.Reserves[j]; };
  if (P.KSB && i >= 0) Object.assign(P.KSB, { fy: 'CY25', revenue: pl2.rows.Sales[i], ebitdaMargin: Math.round(pl2.rows['Operating Profit'][i] / pl2.rows.Sales[i] * 1000) / 10, roe: Math.round(pl2.rows['Net Profit'][i] / ((nw('Dec 2025') + nw('Dec 2024')) / 2) * 1000) / 10 }); }
const scr = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const SER = { pe: ['pe', 'Price to Earning', 'pe'], ev: ['evEbitda', 'EV Multiple', 'evEbitda'] };
const medFrom = (sym, from, m = 'pe') => { const v = (scr(sym).charts?.[SER[m][0]]?.[SER[m][1]] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = (from, m = 'pe') => Object.fromEntries(ALL.map(s => { const md = medFrom(s, from, m), cur = P[s]?.[SER[m][2]]; return [s, cur > 0 && md ? (cur / md - 1) * 100 : null]; }));
const drB = mvF(BREAK), dr5 = mvF(FIVE), drP = mvF(POST), ev5 = mvF(FIVE, 'ev');
const med5 = Object.fromEntries(ALL.map(s => [s, medFrom(s, FIVE)]));
const sectorB = qmed(SET.map(s => drB[s])), sector5 = qmed(SET.map(s => dr5[s])), sectorP = qmed(SET.map(s => drP[s])), sectorEv = qmed(SET.map(s => ev5[s]));
const subsets = { withCE: qmed([...SET, ...CE].map(s => dr5[s])), withInd: qmed([...SET, ...IND].map(s => dr5[s])) };
const k = 1 + sector5 / 100, kB = 1 + sectorB / 100;
const shortName = s => ({ ACE: 'Action Construction Equipment', CGPOWER: 'CG Power', THERMAX: 'Thermax', LT: 'Larsen & Toubro', CUMMINSIND: 'Cummins India', KPIL: 'Kalpataru Projects', TRITURBINE: 'Triveni Turbine', ESCORTS: 'Escorts Kubota', BEML: 'BEML', TIL: 'TIL', KSB: 'KSB', ROTO: 'Roto Pumps', ELGIEQUIP: 'Elgi Equipments' }[s] || s);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, BREAK, POST, n0, n1, n2, pc, pc1, half, medOf, qmed, SA, SQ, QL, yr, b, price, shares, mcap, sep, Q1, FY26,
  EE_SET, SET, CE, IND, XCL, BL, YRS, BLK, blSum, FM, fyOf, epsRep, epsCore, weekly, grid, fwd, fwdCore, fwdW, stat, OWN, OWNC, OWNW, OWNB, OWNP, troughs, byFY, fwd27, fwdNow, sepNow, trailEps, trailPe,
  ALL, PEERS, P, drB, dr5, drP, ev5, med5, sectorB, sector5, sectorP, sectorEv, subsets, k, kB, shortName };
Object.assign(module.exports, require('./ACE.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('OWN since 2021', OWN, 'core', OWNC.med, 'since break', OWNB.med, 'post24', OWNP.med, 'house', FM.median, FM.medianAll, FM.troughYears, 'allweekly', OWNW.med);
  console.log('epsCore', JSON.stringify(Object.fromEntries(Object.entries(epsCore).filter(([y]) => y >= 2020).map(([y, v]) => [y, +v.toFixed(2)]))));
  console.log('byFY', [2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000}:${byFY(y).med}`).join(' '), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe), n2(trailEps));
  console.log('dr5', JSON.stringify(Object.fromEntries(Object.entries(dr5).map(([s, v]) => [s, v && +v.toFixed(1)]))), 'sector5', sector5.toFixed(2), 'B', sectorB.toFixed(2), 'P', sectorP.toFixed(2), 'ev', sectorEv.toFixed(2), JSON.stringify(subsets));
  console.log('MULT', X.MULT, 'ALT', X.ALT, 'altTp', JSON.stringify(X.altTp), 'EV', X.EVS.med, X.evMULT, 'epsSep', X.epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'medTp', X.medTp);
}
