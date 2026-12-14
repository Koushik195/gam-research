// JWL (Jupiter Wagons) initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
// PEER SET: matches the rolling-stock base set at the top of TITAGARH.ctx.js (RITES, CONCOR, IRCON, RVNL, RAILTEL). The natural names are
// distorted: TITAGARH (losses to FY22, Firema one-offs FY25-26), TEXRAIL (EPS Rs0.51-0.81 in FY21-23, P/E to 141x), BEML (FY26 trough).
// Sensitivities: capital goods (BHEL set), railway + capital goods, the three rolling-stock names.
// OWN MULTIPLE: house forwardMedian since Apr-2021, trough years out (FY26 EPS Rs4.0 and our FY27E are below half of FY25's Rs9.0).
// TURNAROUND TEST (24-Nov rule): not met. The merged company earned Rs53/50 cr in FY21-22 (Rs1.4/1.3 a share on post-merger shares, ~8%
// return on equity): small but normal profits, not a loss or near-zero. (CEBBCO's own pre-merger losses belong to another business and sit
// before the window.) What happened is a re-rating plus growth: 5-15x forward earnings in 2021-23, 34-51x since mid-2023. That is a
// regime break under the 1-Dec decision: publish on the rule, show later windows (merger date, Apr-2023, Apr-2024) as sensitivities, flag.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'JWL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'JWL.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'JWL', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const RAIL_SET = ['RITES', 'CONCOR', 'IRCON', 'RVNL', 'RAILTEL'], CAPGOODS = ['CGPOWER', 'THERMAX', 'LT', 'CUMMINSIND', 'KPIL', 'TRITURBINE'], ROLLING = ['TITAGARH', 'TEXRAIL', 'BEML'];
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', MERGED = '2022-05-18', B23 = '2023-04-01', B24 = '2024-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const rup = s => String(s).replace(/Rs ?/g, '₹').replace(/(^|[\s(/+])-(\d)/g, '$1−$2');
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const qmed = a => { const s = [...a].filter(x => x != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const SA = SG.annual, SQ = SG.quarterly, b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares, sep = a => (a[1] + a[2]) / 2;

// 1) Business build must sum to model revenue
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'], LINES = BL._lines, LBL = BL._labels;
const blSum = y => LINES.reduce((s, k) => s + (BL[y][k] || 0), 0);
YRS.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.003) throw new Error(`JWL businessLines ${y} ${blSum(y)} vs ${F.sales[i]}`); });
if (Math.abs(blSum('FY26') - A.sales[b]) > 2) throw new Error('JWL FY26 business lines');

// 2) EPS series: reported (Screener, unpatched, as the house function reads it) and FY26 before the Rs17.82 cr exceptional item
const repEps = {}; const pl = S.tables['profit-loss'];
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) repEps[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { repEps[2000 + +y.slice(2, 4)] = F.eps[i]; });
const ex26 = (C.fy26.patOwners - C.fy26.exceptional) / shares, exEps = { ...repEps, 2026: ex26 };

// 3) Forward P/E on the house grid (every 5th weekly close), trough years out by the house rule
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF), grid = weekly.filter((_, i) => i % 5 === 0);
const trough = (by, fy) => { const prev = [by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[fy] > 0) || (pk > 0 && by[fy] < 0.5 * pk); };
const seriesOn = (by, from, pts = grid, keepTrough = false, to = '9999') => pts.filter(([d]) => d >= from && d <= to).filter(([d]) => keepTrough || !trough(by, fyOf(d))).map(([d, p]) => [d, Math.round(p / by[fyOf(d)] * 10) / 10]);
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stats = a => { const v = a.map(x => x[1]); return { med: pct(v, 0.5), p25: pct(v, 0.25), p75: pct(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: a.length }; };
const FM = forwardMedian('JWL', M), OWN = stats(seriesOn(repEps, FROM)); // BASE
if (Math.abs(OWN.med - FM.median) > 0.05) throw new Error(`JWL own median ${OWN.med} vs house ${FM.median}`);
const WIN = {
  ex: stats(seriesOn(exEps, FROM)), withTrough: stats(seriesOn(repEps, FROM, grid, true)), merged: stats(seriesOn(repEps, MERGED)), since23: stats(seriesOn(repEps, B23)), since24: stats(seriesOn(repEps, B24)),
  fy27in: stats(grid.filter(([d]) => d >= FROM && fyOf(d) !== 2026).map(([d, p]) => [d, Math.round(p / repEps[fyOf(d)] * 10) / 10])), // FY27E kept (if its EPS were just above the Rs4.5 trough line)
  since24All: stats(seriesOn(repEps, B24, grid, true)), pre23: stats(seriesOn(repEps, FROM, grid, false, '2023-03-31')),
};
const byFY = fy => { const v = seriesOn(repEps, `${fy - 2}-04-01`, weekly, true, `${fy - 1}-03-31`).map(x => x[1]); return v.length ? medOf(v) : null; };
const fwd27 = price / F.eps[0], fwdNow = price / F.eps[1], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 4) Sector move: peers' trailing P/E at the 30-Sep close vs their own medians (five-year base; same-window sensitivities)
const ALL = ['JWL', ...RAIL_SET, ...CAPGOODS, ...ROLLING];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = sym => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.pe?.['Price to Earning'] || []);
const medFrom = (sym, from) => { const v = ser(sym).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = from => Object.fromEntries(ALL.map(s => { const m = medFrom(s, from); return [s, P[s]?.pe && m ? (P[s].pe / m - 1) * 100 : null]; }));
const dr5 = mvF(FIVE), drM = mvF(MERGED), dr23 = mvF(B23), dr24 = mvF(B24), med5 = Object.fromEntries(ALL.map(s => [s, medFrom(s, FIVE)]));
const mk = p => 1 + p / 100, setMove = (set, dr) => qmed(set.map(s => dr[s]));
const sector = setMove(RAIL_SET, dr5), k = mk(sector);
const subsets = { merged: setMove(RAIL_SET, drM), since23: setMove(RAIL_SET, dr23), since24: setMove(RAIL_SET, dr24), cap: setMove(CAPGOODS, dr5), combined: setMove([...RAIL_SET, ...CAPGOODS], dr5), rolling: setMove(ROLLING, dr5) };
const shortName = s => ({ JWL: 'Jupiter Wagons', TITAGARH: 'Titagarh Rail', RITES: 'RITES', CONCOR: 'Container Corp', IRCON: 'IRCON International', RVNL: 'Rail Vikas Nigam', RAILTEL: 'RailTel', CGPOWER: 'CG Power', THERMAX: 'Thermax', LT: 'Larsen & Toubro', CUMMINSIND: 'Cummins India', KPIL: 'Kalpataru Projects', TRITURBINE: 'Triveni Turbine', TEXRAIL: 'Texmaco Rail', BEML: 'BEML' }[s] || s);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, RAIL_SET, CAPGOODS, ROLLING, ASOF, ASOF_TXT, FROM, FIVE, MERGED, B23, B24, n0, n1, n2, pc, pc1, rup, half, medOf, qmed, shortDate, SA, SQ, b, price, shares, mcap, sep,
  BL, YRS, LINES, LBL, blSum, repEps, exEps, ex26, fyOf, weekly, grid, trough, seriesOn, stats, FM, OWN, WIN, byFY, fwd27, fwdNow, sepNow, trailEps, trailPe, ALL, PEERS, P, dr5, dr23, dr24, med5, sector, k, mk, subsets, shortName };
Object.assign(module.exports, require('./JWL.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('OWN', OWN, FM.troughYears, 'WIN', JSON.stringify(Object.fromEntries(Object.entries(WIN).map(([a, v]) => [a, [v.med, v.p25, v.p75, v.n]]))), 'ex26', n2(ex26));
  console.log('byFY', [2023, 2024, 2025, 2026, 2027, 2028].map(y => `FY${y - 2000}:${byFY(y)}`).join(' '), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe));
  console.log('dr5', Object.entries(dr5).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)}`).join(', '), '| sector', sector.toFixed(2), JSON.stringify(subsets));
  console.log('MULT', X.MULT, 'ALT', JSON.stringify(X.ALT), 'EVS', JSON.stringify(X.EVS), X.evMULT, 'epsSep', X.epsSep, 'tp', V.tp, V.upside.toFixed(1), X.rating, 'medTp', X.medTp, 'altTp', JSON.stringify(X.altTp), 'DCF', JSON.stringify(X.DCFALT), 'SOTP', JSON.stringify(X.SOTP));
}
