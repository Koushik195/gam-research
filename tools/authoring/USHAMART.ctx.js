// Usha Martin initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
// PEER SET (thin-peer rule): brokers group Usha Martin with steel wire and wire-rope makers (PL initiation, 24-Jun-2026, exhibit
// 44: Bharat Wire Ropes, Kiswire, Bekaert), and NSE puts it in the same basic industry as the steel-pipe makers (Capital Goods >
// Industrial Products > Iron & Steel Products). Bharat Wire Ropes (BHARATWIRE; standalone Screener series, its consolidated page
// stops at FY24) is the only listed Indian close peer; Kiswire and Bekaert are not in our data; Bedmutha (wire, conveyor cord) is
// a loss-making micro-cap no broker compares. One usable name < three, so we widen to the next-closest group the market uses:
// the value-added steel-products (pipes and tubes) set written at the top of WELCORP.ctx.js. For a company outside that set all
// seven usable names count (WELCORP, MAHSEAMLES, RATNAMANI, APLAPOLLO, MANINDS, SURYAROSNI, HITECH; JINDALSAW excluded there as
// trough-distorted). Base = BHARATWIRE + the seven. Sensitivity rows: the pipes set alone, Bharat Wire alone, the capital-goods
// set at the top of BHEL.ctx.js (how a capital-goods analyst would group it) and engineering exporters (GRINDWELL, ELGIEQUIP,
// AIAENG, CARBORUNIV).
// OWN MULTIPLE (PLAYBOOK §4): one-year-forward P/E since 1-Apr-2021 on the house grid (every 5th weekly close). The steel business
// was sold in Apr-2019, so the window holds continuing operations only. One-offs: FY22 +Rs27 cr exceptional gain (Screener,
// after tax), FY26 -Rs16.9 cr labour-code charge (pre-tax) and -Rs24.9 cr discontinued-operations loss (land owed to Tata
// Steel; AR FY26). Per the A18 batch practice the base uses EPS before them; the house forwardMedian (reported EPS) is a
// sensitivity row. No trough years. REGIME BREAK (1-Dec rule): the stock re-rated from ~4x forward EPS (Apr-2021) to 20x+ (from
// 2023) as debt went and returns rose; we publish on the rule (since-Apr-2021 median) and show the post-break window (since
// 1-Apr-2023, paired with the peers' move over the same window) as a sensitivity, flagged in the report.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'USHAMART', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'USHAMART.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'USHAMART', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', POST = '2023-04-01';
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

// 0) Peer sets: the pipes set must match WELCORP's deep.json (written by WELCORP.ctx.js), the capital-goods set BHEL.ctx.js
const WD = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'WELCORP', 'research', 'deep.json'), 'utf8')).peers;
const PIPES = ['WELCORP', ...WD.used];
if (WD.used.join() !== 'MAHSEAMLES,RATNAMANI,APLAPOLLO,MANINDS,SURYAROSNI,HITECH') throw new Error(`USHAMART: pipes set changed: ${WD.used}`);
const EE_SET = ['CGPOWER', 'THERMAX', 'LT', 'CUMMINSIND', 'KPIL', 'TRITURBINE'];
const bhelTxt = fs.readFileSync(path.join(__dirname, 'BHEL.ctx.js'), 'utf8');
const bhelSet = JSON.parse((bhelTxt.match(/const EE_SET = (\[[^\]]*\])/) || [])[1]?.replace(/'/g, '"') || '[]');
if (bhelSet.join() !== EE_SET.join()) throw new Error(`USHAMART: capital-goods set differs from BHEL.ctx.js: ${bhelSet}`);
const NAT = ['BHARATWIRE'], SET = [...NAT, ...PIPES], EXP_SET = ['GRINDWELL', 'ELGIEQUIP', 'AIAENG', 'CARBORUNIV'];
const EXCLUDED = { JINDALSAW: 'trough-distorted (WELCORP.ctx.js): trailing EPS below half its FY24-25 peak', BEDMUTHA: 'loss-making micro-cap (steel wire, conveyor cord); no broker compares it', 'Kiswire, Bekaert, WireCo': 'global rope makers in PL\'s peer table; not in our data' };

// 1) Product build must sum to model revenue (PLAYBOOK §7, single-segment company)
const PB = AS.productBuild;
F.sales.forEach((s, i) => { const t = ['rope', 'wire', 'lrpc', 'other'].reduce((x, k) => x + PB[k][i], 0); if (Math.abs(t / s - 1) > 0.002) throw new Error(`USHAMART product build ${i}: ${t} vs ${s}`); });

// 2) Own one-year-forward P/E: house grid. Base = EPS before exceptional items and discontinued operations.
const FM = forwardMedian('USHAMART', M);
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const pl = S.tables['profit-loss'], excS = S.schedules['profit-loss']['Net Profit']['Exceptional items AT'];
const epsRep = {}, shBy = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) { const y = +p.slice(-4); epsRep[y] = pl.rows['EPS in Rs'][i]; } });
A.labels.forEach((l, i) => { shBy[2000 + +l.slice(2)] = A.shares[i]; });
// One-offs after tax (Rs cr; + = gain). FY26 from the AR: labour codes Rs16.87 cr x (1 - 25.17%) = Rs12.6 cr, plus the Rs24.89 cr
// discontinued-operations loss (Screener's own FY26 'Exceptional items AT' of +Rs9 cr does not reconcile to the AR). FY22-FY25
// Screener 'Exceptional items AT'.
const EXC = { 2026: -(16.87 * (1 - 0.2517) + 24.89) };
const epsCore = {};
Object.keys(epsRep).forEach(y => { const ex = EXC[y] != null ? EXC[y] : (+y >= 2021 ? (excS[`Mar ${y}`] || 0) : 0); epsCore[y] = epsRep[y] - ex / (shBy[y] || shares); });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; epsCore[2000 + +y.slice(2, 4)] = F.eps[i]; });
const troughOf = eps => fy => { const pk = Math.max(...[eps[fy - 1], eps[fy - 2], eps[fy - 3]].filter(v => v != null)); return !(eps[fy] > 0) || eps[fy] < 0.5 * pk; };
const trRep = troughOf(epsRep), trCore = troughOf(epsCore);
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF), grid = weekly.filter((_, i) => i % 5 === 0);
const weeklyX = weekly.at(-1)[0] < ASOF ? [...weekly, [ASOF, price]] : weekly;
const series = (eps, pts, tr) => pts.map(([d, p]) => [d, eps[fyOf(d)] > 0 && !(tr && tr(fyOf(d))) ? Math.round(p / eps[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null && x[0] >= '2019-04-01');
const fwd = series(epsRep, grid, trRep), fwdCore = series(epsCore, grid, trCore), fwdCoreW = series(epsCore, weeklyX, trCore);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWNR = stat(fwd, FROM);
if (Math.abs(OWNR.med - FM.median) > 0.05) throw new Error(`USHAMART own median ${OWNR.med} vs house ${FM.median}`);
const OWN = stat(fwdCore, FROM), OWNW = stat(fwdCoreW, FROM), OWNP = stat(fwdCore, POST);
const coreTroughs = [...new Set(grid.filter(([d]) => d >= FROM).map(([d]) => fyOf(d)).filter(fy => trCore(fy)))].map(y => `FY${String(y).slice(2)}`);
const byFY = fy => stat(fwdCore, `${fy - 2}-04-01`, `${fy - 1}-03-31`);
const fwd27 = price / F.eps[0], fwdNow = price / F.eps[1], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E at the 30-Sep close vs their own medians (sector-factor.js method)
const ALLS = ['USHAMART', ...SET, ...EE_SET, ...EXP_SET, 'JINDALSAW'];
const PEERS = peersAsOf(ALLS, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const scr = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const SER = { pe: ['pe', 'Price to Earning', 'pe'], ev: ['evEbitda', 'EV Multiple', 'evEbitda'] };
const medFrom = (sym, from, m = 'pe') => { const v = (scr(sym).charts?.[SER[m][0]]?.[SER[m][1]] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = (from, m = 'pe') => Object.fromEntries(ALLS.map(s => { const md = medFrom(s, from, m), cur = P[s]?.[SER[m][2]]; return [s, cur && md ? (cur / md - 1) * 100 : null]; }));
const dr5 = mvF(FIVE), drP = mvF(POST), ev5 = mvF(FIVE, 'ev');
const med5 = Object.fromEntries(ALLS.map(s => [s, medFrom(s, FIVE)]));
const sector5 = qmed(SET.map(s => dr5[s])), sectorP = qmed(SET.map(s => drP[s])), sectorEv = qmed(SET.map(s => ev5[s]));
const subsets = { pipes: qmed(PIPES.map(s => dr5[s])), bharat: dr5.BHARATWIRE, capgoods: qmed(EE_SET.map(s => dr5[s])), exporters: qmed(EXP_SET.map(s => dr5[s])) };
const k = 1 + sector5 / 100;
const shortName = s => ({ USHAMART: 'Usha Martin', BHARATWIRE: 'Bharat Wire Ropes', WELCORP: 'Welspun Corp', MAHSEAMLES: 'Maharashtra Seamless', RATNAMANI: 'Ratnamani Metals', APLAPOLLO: 'APL Apollo Tubes', MANINDS: 'Man Industries', SURYAROSNI: 'Surya Roshni', HITECH: 'Hi-Tech Pipes', JINDALSAW: 'Jindal Saw', CGPOWER: 'CG Power', THERMAX: 'Thermax', LT: 'Larsen & Toubro', CUMMINSIND: 'Cummins India', KPIL: 'Kalpataru Projects', TRITURBINE: 'Triveni Turbine', GRINDWELL: 'Grindwell Norton', ELGIEQUIP: 'Elgi Equipments', AIAENG: 'AIA Engineering', CARBORUNIV: 'Carborundum Universal' }[s] || s);

Object.assign(module.exports, { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, POST, n0, n1, n2, pc, pc1, half, medOf, qmed, SA, SQ, QL, yr, b, price, shares, mcap, sep, PB,
  PIPES, EE_SET, NAT, SET, EXP_SET, EXCLUDED, FM, fyOf, epsRep, epsCore, EXC, weekly, grid, fwd, fwdCore, stat, OWN, OWNR, OWNW, OWNP, coreTroughs, byFY, fwd27, fwdNow, sepNow, trailEps, trailPe,
  PEERS, P, dr5, drP, ev5, med5, sector5, sectorP, sectorEv, subsets, k, shortName });
Object.assign(module.exports, require('./USHAMART.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('OWN core', OWN, 'reported(house)', FM.median, FM.troughYears, 'coreTroughs', coreTroughs, 'allweekly', OWNW.med, 'post23', OWNP.med);
  console.log('epsCore', JSON.stringify(Object.fromEntries(Object.entries(epsCore).filter(([y]) => y >= 2020).map(([y, v]) => [y, +v.toFixed(2)]))));
  console.log('byFY', [2022, 2023, 2024, 2025, 2026, 2027, 2028].map(y => `FY${y - 2000}:${byFY(y).med}`).join(' '), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe), n2(trailEps));
  console.log('dr5', JSON.stringify(Object.fromEntries(Object.entries(dr5).map(([s, v]) => [s, v && +v.toFixed(1)]))), 'sector5', sector5.toFixed(2), 'P', sectorP.toFixed(2), 'ev', sectorEv.toFixed(2), JSON.stringify(subsets));
  console.log('MULT', X.MULT, 'ALT', X.ALT, 'altTp', JSON.stringify(X.altTp), 'EV', X.EVS.med, X.evMULT, 'epsSep', X.epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'medTp', X.medTp);
}
