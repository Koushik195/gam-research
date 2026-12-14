// RHI Magnesita India (RHIM) initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
// METHOD: P/E on Sep-28E EPS (half FY28E, half FY29E). Both brokers with a disclosed method use P/E (Nuvama 32x FY28E, 1-Jun-2026;
// Monarch Networth averages 28x P/E and 15x EV/EBITDA on Jun-28E, 13-Aug-2026). EV/EBITDA and DCF are cross-checks.
// PEER SET (thin-peer rule): three refractory makers are listed. IFGL Refractories is distorted (FY26 EPS below half of FY24's, a loss
// quarter; its P/E rose because profit fell), which leaves Vesuvius India. A December year-end does not stop it being a peer. The set is
// widened to the capital-goods names at the top of BHEL.ctx.js (CGPOWER, THERMAX, LT, CUMMINSIND, KPIL, TRITURBINE), as
// CARBORUNIV.ctx.js did: exchanges class RHIM as industrial products, brokers use P/E as for industrials, and steel P/Es swing with
// the steel price while RHIM's profit follows tonnes melted. Steel set (JSWSTEEL.ctx.js), Vesuvius alone, Vesuvius + IFGL = sensitivities.
// OWN MULTIPLE (PLAYBOOK 4): one-year-forward P/E since 1-Apr-2021, house grid, on EPS before exceptional items. Goodwill impairments:
// FY23 Rs660.68 cr, FY24 Rs325.78 cr, FY26 Rs556.24 cr, no tax relief in the accounts, so the full amount is added back (Screener's
// "Exceptional items AT" nets a notional tax credit and is not used). EPS uses the weighted share counts behind reported EPS.
// REGIME FLAG: the forward P/E averaged 56-71x on FY24-26 earnings and has been 25-36x since Apr-2025. Published on the rule (1-Dec
// decision); the since-Apr-2025 window with the peers' move over the same window is a sensitivity row.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'RHIM', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'RHIM.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'RHIM', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', POST = '2025-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK 7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const qmed = a => { const s = [...a].filter(x => x != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), yr = fy => SA.find(a => a.fy === fy);
const b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E

// 0) Peer set: the six must match BHEL.ctx.js; the steel sensitivity uses JSWSTEEL.ctx.js's usable names plus JSW itself
const EE_SET = ['CGPOWER', 'THERMAX', 'LT', 'CUMMINSIND', 'KPIL', 'TRITURBINE'];
const bhelSet = JSON.parse((fs.readFileSync(path.join(__dirname, 'BHEL.ctx.js'), 'utf8').match(/const EE_SET = (\[[^\]]*\])/) || [])[1]?.replace(/'/g, '"') || '[]');
if (bhelSet.join() !== EE_SET.join()) throw new Error(`RHIM: peer set differs from BHEL.ctx.js: ${bhelSet}`);
const NAT = ['VESUVIUS'], SET = [...NAT, ...EE_SET], STEEL = ['JSWSTEEL', 'TATASTEEL', 'SAIL', 'JSL'], REFR = ['VESUVIUS', 'IFGLEXPOR'];

// 1) Shipments x realisation must equal model revenue
const BL = AS.businessLines;
F.years.forEach((y, i) => { const t = BL[y].volumeKt * BL[y].realisation / 1e4; if (Math.abs(t / F.sales[i] - 1) > 0.002) throw new Error(`RHIM revenue build ${y}: ${t} vs ${F.sales[i]}`); });

// 2) Own one-year-forward P/E
const FM = forwardMedian('RHIM', M);
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const pl = S.tables['profit-loss'];
const EXC = { 2023: 660.68, 2024: 325.78, 2026: 556.24 }; // AR FY23 note 28, AR FY24, AR FY26 note 28(c)
const WSH = { 2023: 16.7357975, 2024: 20.5669267, 2026: 20.6501426 }; // weighted shares, cr (AR FY23, AR FY24, AR FY26)
const PATR = { 2023: -466.11, 2024: -100.45, 2026: -382.94 }; // owners' reported loss, Rs cr (AR FY24, AR FY26); Screener's FY23 EPS of -24.79 is on year-end shares (the accounts: -27.85)
const ACQ = { 2023: 64 * 0.74 }; // FY23 acquisition costs the company also strips (sensitivity only)
const epsRep = {}, epsCore = {}, epsAcq = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) { const y = +p.slice(-4); epsRep[y] = pl.rows['EPS in Rs'][i]; epsCore[y] = EXC[y] ? (PATR[y] + EXC[y]) / WSH[y] : epsRep[y]; } });
epsRep[2021] = epsCore[2021] = 8.5; // restated for the shares issued in the 2021 merger (company presentations; Screener shows 11.37 on the old count)
F.years.forEach((y, i) => { const k = 2000 + +y.slice(2, 4); epsRep[k] = F.eps[i]; epsCore[k] = F.eps[i]; });
Object.keys(epsCore).forEach(y => { epsAcq[y] = epsCore[y] + (ACQ[y] ? ACQ[y] / WSH[y] : 0); });
const troughOf = eps => fy => { const pk = Math.max(...[eps[fy - 1], eps[fy - 2], eps[fy - 3]].filter(v => v != null)); return !(eps[fy] > 0) || eps[fy] < 0.5 * pk; };
const trRep = troughOf(epsRep), trCore = troughOf(epsCore);
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF), grid = weekly.filter((_, i) => i % 5 === 0);
const weeklyX = weekly.at(-1)[0] < ASOF ? [...weekly, [ASOF, price]] : weekly;
const series = (eps, pts, tr) => pts.map(([d, p]) => [d, eps[fyOf(d)] > 0 && !(tr && tr(fyOf(d))) ? Math.round(p / eps[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null && x[0] >= '2019-04-01');
const fwd = series(epsRep, grid, trRep), fwdCore = series(epsCore, grid, trCore), fwdCoreW = series(epsCore, weeklyX, trCore), fwdAcq = series(epsAcq, grid, trCore);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwdCore, FROM), OWNR = { med: FM.median }, OWNW = stat(fwdCoreW, FROM), OWNP = stat(fwdCoreW, POST), OWNA = stat(fwdAcq, FROM);
const coreTroughs = [2023, 2024, 2025, 2026, 2027, 2028].filter(fy => trCore(fy));
if (coreTroughs.length) throw new Error(`RHIM: unexpected trough years on the core basis: ${coreTroughs}`);
const byFY = fy => stat(fwdCore, `${fy - 2}-04-01`, `${fy - 1}-03-31`);
const fwd27 = price / F.eps[0], fwdNow = price / F.eps[1], sepNow = price / sep(F.eps);

// 3) Sector move: peers' trailing P/E at the 30-Sep close vs their own medians (sector-factor.js method)
const ALLS = ['RHIM', ...SET, 'IFGLEXPOR', ...STEEL];
const PEERS = peersAsOf(ALLS, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ves = D.peers.vesuvius; // December year-end: asof-peers reads March years only
Object.assign(P.VESUVIUS, { fy: ves.year, revenue: ves.revenue, ebitdaMargin: ves.opm, roe: ves.roe });
const scr = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const SER = { pe: ['pe', 'Price to Earning', 'pe'], ev: ['evEbitda', 'EV Multiple', 'evEbitda'] };
const medFrom = (sym, from, m = 'pe') => { const v = (scr(sym).charts?.[SER[m][0]]?.[SER[m][1]] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = (from, m = 'pe') => Object.fromEntries(ALLS.map(s => { const md = medFrom(s, from, m), cur = P[s]?.[SER[m][2]]; return [s, cur && md ? (cur / md - 1) * 100 : null]; }));
const dr5 = mvF(FIVE), drP = mvF(POST), ev5 = mvF(FIVE, 'ev'), med5 = Object.fromEntries(ALLS.map(s => [s, medFrom(s, FIVE)]));
const setMove = (mv, set) => qmed(set.map(s => mv[s]));
const sector5 = setMove(dr5, SET), sectorP = setMove(drP, SET), sectorEv = setMove(ev5, SET);
const subsets = { vesuvius: dr5.VESUVIUS, capgoods: setMove(dr5, EE_SET), steel: setMove(dr5, STEEL), refr: setMove(dr5, REFR) };
const k = 1 + sector5 / 100;
const shortName = s => ({ RHIM: 'RHI Magnesita India', VESUVIUS: 'Vesuvius India', IFGLEXPOR: 'IFGL Refractories', CGPOWER: 'CG Power', THERMAX: 'Thermax', LT: 'Larsen & Toubro', CUMMINSIND: 'Cummins India', KPIL: 'Kalpataru Projects', TRITURBINE: 'Triveni Turbine', JSWSTEEL: 'JSW Steel', TATASTEEL: 'Tata Steel', SAIL: 'SAIL', JSL: 'Jindal Stainless' }[s] || s);

Object.assign(module.exports, { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, BL, ASOF, ASOF_TXT, FROM, FIVE, POST, n0, n1, n2, pc, pc1, half, medOf, qmed, SA, SQ, QL, yr, b, price, shares, mcap, sep,
  EE_SET, NAT, SET, STEEL, REFR, FM, fyOf, epsRep, epsCore, EXC, WSH, weekly, grid, fwdCore, fwdCoreW, stat, OWN, OWNR, OWNW, OWNP, OWNA, byFY, fwd27, fwdNow, sepNow, PEERS, P, dr5, drP, ev5, med5, sector5, sectorP, sectorEv, subsets, k, shortName });
Object.assign(module.exports, require('./RHIM.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('OWN', OWN, 'reported(house)', FM.median, FM.troughYears, 'weekly', OWNW.med, 'post', OWNP.med, OWNP.n, 'acq', OWNA.med);
  console.log('epsCore', JSON.stringify(epsCore));
  console.log('byFY', [2023, 2024, 2025, 2026, 2027, 2028].map(y => `FY${y - 2000}:${byFY(y).med}`).join(' '), 'now', n1(fwd27), n1(fwdNow), n1(sepNow));
  console.log('dr5', JSON.stringify(dr5), 'sector5', sector5.toFixed(2), 'P', sectorP.toFixed(2), JSON.stringify(drP), 'ev', sectorEv.toFixed(2), JSON.stringify(subsets));
  console.log('MULT', X.MULT, 'ALT', X.ALT, 'altTp', JSON.stringify(X.altTp), 'EV', X.EVS, X.evMULT, 'epsSep', X.epsSep, 'tp', V.tp, V.upside.toFixed(1), X.rating, 'bull', SC.bull.tp, 'bear', SC.bear.tp, 'medTp', X.medTp, X.BM.map(m => [m.key, Math.round(m.value)]));
}
