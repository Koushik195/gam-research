// ============ ROLLING STOCK PEER SET (final; set by TITAGARH, Team B batch B12, 11-Dec-2026; JWL should read and match it) ============
// Natural set = listed rolling-stock makers: JWL (Jupiter Wagons), TEXRAIL (Texmaco Rail), BEML. None is usable for a P/E move:
//   JWL      trough-distorted: FY26 EPS Rs4.0 below half of FY25's Rs9.0; 35 negative/missing P/E points in the five-year series
//   TEXRAIL  near-zero-EPS distorted: EPS Rs0.51-0.81 in FY21-23, 13 negative P/E points, P/E up to 141x inside the window
//   BEML     trough-distorted: FY26 EPS Rs17.0 vs Rs35.1 in FY25 (as in the HAL defence set)
// Thin-peer rule (§7c): widened to the next-closest group the market uses for these stocks, the listed railway names, i.e. the
// railway set of the published RAILTEL / HBLENGINE / BEML reports.
// BASE SET (each report excludes itself):  RITES, CONCOR, IRCON, RVNL, RAILTEL
// Sensitivity rows: the BHEL capital-goods set (CGPOWER, THERMAX, LT, CUMMINSIND, KPIL, TRITURBINE), railway + capital goods
// combined, and the three rolling-stock names with their distortions. For JWL's own report: use the same base set; TITAGARH
// (turnaround in FY23, Firema one-offs in FY25-26) is a sensitivity name, not a base peer, unless its own report says otherwise.
// Moves (trailing P/E at the 30-Sep-2026 close vs each name's median) are computed below for the five-year window and for
// TITAGARH's own window (from 1-Apr-2023, turnaround rule).
// ============================================================================================================================
const RAIL_SET = ['RITES', 'CONCOR', 'IRCON', 'RVNL', 'RAILTEL'];
const CAPGOODS = ['CGPOWER', 'THERMAX', 'LT', 'CUMMINSIND', 'KPIL', 'TRITURBINE'];
const ROLLING = ['JWL', 'TEXRAIL', 'BEML'];
const ROLL_EXCLUDED = {
  JWL: 'trough-distorted: FY26 EPS ₹4.0 below half of FY25\'s ₹9.0; 35 negative or missing P/E points in the five-year series',
  TEXRAIL: 'near-zero EPS (₹0.51-0.81) in FY21-23: 13 negative P/E points and P/E up to 141x inside the window',
  BEML: 'trough-distorted: FY26 EPS ₹17.0 against ₹35.1 in FY25 (as in the HAL defence set)',
};
module.exports = { RAIL_SET, CAPGOODS, ROLLING, ROLL_EXCLUDED };
if (require.main !== module && process.env.TITAGARH_SET_ONLY) return;

// ---------------------------------------------------------------------------------------------------------------------------
// TITAGARH initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
// OWN MULTIPLE (turnaround rule, PLAYBOOK §7c, 24-Nov-2026): EPS was a loss in FY18-21 and ₹-0.03 in FY22, then ₹10.9 (FY23)
// and ₹21.3 (FY24). The since-2021 median (house forwardMedian: 9.5x) is dragged down by Apr-2021 to Mar-2023 dates valued on the
// FY23-24 EPS the market had not yet priced (4-10x), and the trough rule does not catch them. The own window starts at the break,
// 1-Apr-2023 (first date whose trailing full-year EPS, FY23, followed the FY22 near-zero year; FORCEMOT precedent), paired with the
// railway set's move against its own medians over the same window. Since-2021 = sensitivity.
// ONE-OFFS (§4, batch practice A18): Firema exit items: FY25 exceptional ₹157.52 cr plus the ₹74.58 cr restated share of loss
// (less the ₹43.79 cr tax effect of the restatement) = FY25 EPS as first reported ₹20.41; FY26 exceptional ₹64.78 cr (no tax
// credit) = EPS ₹13.94 before it. Base median on EPS before them (neither is then a trough year); reported EPS with the house
// trough rule (FY25, FY26 out) = sensitivity. Forecasts carry no Firema items.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TITAGARH', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TITAGARH.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'TITAGARH', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', POST = '2023-04-01', POST24 = '2025-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const qmed = a => { const s = [...a].filter(x => x != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q);
const b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26;

// 1) Business build (assumptions.businessLines) must sum to model revenue
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'], LINES = BL._lines, LBL = BL._labels;
const blSum = y => LINES.reduce((s, k) => s + (BL[y][k] || 0), 0);
YRS.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.003) throw new Error(`TITAGARH businessLines ${y} ${blSum(y)} vs ${F.sales[i]}`); });
if (Math.abs(blSum('FY26') - A.sales[b]) > 2) throw new Error('TITAGARH FY26 business lines');

// 2) EPS series: reported (Screener) and before the Firema exit items
const repEps = {}; const pl = S.tables['profit-loss'];
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) repEps[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { repEps[2000 + +y.slice(2, 4)] = F.eps[i]; });
const SH26 = A.pat[b] / A.eps[b];
const EX = { FY25: { pat: FY26.fy25AsReported.pat, note: 'as first reported (before the Ind AS 8 restatement)' }, FY26: { pat: FY26.patOwners + FY26.exceptional, note: 'before the ₹64.78 cr exceptional item (no tax credit)' } };
EX.FY25.eps = FY26.fy25AsReported.eps; EX.FY26.eps = EX.FY26.pat / SH26;
const exEps = { ...repEps, 2025: EX.FY25.eps, 2026: EX.FY26.eps };

// 3) Forward P/E on the house grid (every 5th weekly close, as forwardSeries), trough years out by the house rule
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF), grid = weekly.filter((_, i) => i % 5 === 0);
const trough = (by, fy) => { const prev = [by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(by[fy] > 0) || (pk > 0 && by[fy] < 0.5 * pk); };
const seriesOn = (by, from, pts = grid, keepTrough = false) => pts.filter(([d]) => d >= from).filter(([d]) => keepTrough || !trough(by, fyOf(d))).map(([d, p]) => [d, Math.round(p / by[fyOf(d)] * 10) / 10]);
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stats = a => ({ med: pct(a.map(x => x[1]), 0.5), p25: pct(a.map(x => x[1]), 0.25), p75: pct(a.map(x => x[1]), 0.75), min: Math.min(...a.map(x => x[1])), max: Math.max(...a.map(x => x[1])), n: a.length });
const FM = forwardMedian('TITAGARH', M); // house function, since Apr-2021, reported EPS: sensitivity only
const exSeries = seriesOn(exEps, POST), OWN = stats(exSeries); // BASE: since the break, EPS before one-offs
const repSeries = seriesOn(repEps, POST), OWNREP = stats(repSeries); // reported EPS, troughs (FY25-26) out
const ex21 = seriesOn(exEps, FROM), OWN21 = stats(ex21); // since Apr-2021 on EPS before one-offs
const OWN25 = stats(seriesOn(exEps, POST24)); // last 18 months only (forward FY27-28E)
const exTrough = [...new Set(grid.filter(([d]) => d >= FROM).map(([d]) => fyOf(d)))].filter(fy => trough(exEps, fy)).map(fy => `FY${String(fy).slice(2)}`);
const fwdChart = seriesOn(exEps, FROM, grid, true);
const byFY = (by, fy) => { const v = seriesOn(by, `${fy - 2}-04-01`, weekly, true).filter(([d]) => d <= `${fy - 1}-03-31`).map(x => x[1]); return v.length ? medOf(v) : null; };
const fwd27 = price / F.eps[0], fwdNow = price / F.eps[1], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 4) Sector move: peers' trailing P/E at the 30-Sep close vs their own medians (same window as the own median = base)
const ALL = ['TITAGARH', ...RAIL_SET, ...CAPGOODS, ...ROLLING];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = sym => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.pe?.['Price to Earning'] || []);
const medFrom = (sym, from) => { const v = ser(sym).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = from => Object.fromEntries(ALL.map(s => { const m = medFrom(s, from); return [s, P[s]?.pe && m ? (P[s].pe / m - 1) * 100 : null]; }));
const drP = mvF(POST), dr5 = mvF(FIVE), dr25 = mvF(POST24);
const medP = Object.fromEntries(ALL.map(s => [s, medFrom(s, POST)])), med5 = Object.fromEntries(ALL.map(s => [s, medFrom(s, FIVE)]));
const sector = qmed(RAIL_SET.map(s => drP[s])), k = 1 + sector / 100;
const sector5 = qmed(RAIL_SET.map(s => dr5[s])), k5 = 1 + sector5 / 100;
const subsets = {
  cap: qmed(CAPGOODS.map(s => drP[s])), combined: qmed([...RAIL_SET, ...CAPGOODS].map(s => drP[s])), rolling: qmed(ROLLING.map(s => drP[s])),
  railAndRolling: qmed([...RAIL_SET, ...ROLLING].map(s => drP[s])), five: sector5, win25: qmed(RAIL_SET.map(s => dr25[s])),
};
const shortName = s => ({ TITAGARH: 'Titagarh Rail', RITES: 'RITES', CONCOR: 'Container Corp', IRCON: 'IRCON International', RVNL: 'Rail Vikas Nigam', RAILTEL: 'RailTel', CGPOWER: 'CG Power', THERMAX: 'Thermax', LT: 'Larsen & Toubro', CUMMINSIND: 'Cummins India', KPIL: 'Kalpataru Projects', TRITURBINE: 'Triveni Turbine', JWL: 'Jupiter Wagons', TEXRAIL: 'Texmaco Rail', BEML: 'BEML' }[s] || s);

Object.assign(module.exports, { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, POST, POST24, n0, n1, n2, pc, pc1, rup, half, medOf, qmed, pct, shortDate, SA, SQ, QL, b, price, shares, mcap, sep, Q1, FY26,
  BL, YRS, LINES, LBL, blSum, repEps, exEps, EX, SH26, fyOf, weekly, grid, trough, seriesOn, stats, FM, exSeries, OWN, OWNREP, OWN21, OWN25, exTrough, fwdChart, byFY, fwd27, fwdNow, sepNow, trailEps, trailPe,
  ALL, PEERS, P, drP, dr5, dr25, medP, med5, sector, k, sector5, k5, subsets, shortName });
Object.assign(module.exports, require('./TITAGARH.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('OWN', OWN, 'rep', OWNREP, '21', OWN21.med, '25', OWN25.med, 'house', FM.median, FM.medianAll, FM.troughYears, 'exTrough', exTrough, 'EX', n2(EX.FY25.eps), n2(EX.FY26.eps));
  console.log('byFY ex', [2023, 2024, 2025, 2026, 2027, 2028].map(y => `FY${y - 2000}:${byFY(exEps, y)}`).join(' '), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe));
  console.log('drP', Object.entries(drP).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)}`).join(', '));
  console.log('sector', sector.toFixed(2), 'five', sector5.toFixed(2), JSON.stringify(Object.fromEntries(Object.entries(subsets).map(([a, v]) => [a, v == null ? null : +v.toFixed(1)]))));
  console.log('MULT', X.MULT, 'ALT', JSON.stringify(X.ALT), 'EV', JSON.stringify(X.EVS), X.evMULT, 'epsSep', X.epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'medTp', X.medTp, 'altTp', JSON.stringify(X.altTp));
}
