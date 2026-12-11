// BEML initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
// PEER SET: the final defence set written by HAL at the top of HAL.ctx.js (04-Dec-2026): HAL, BEL, BDL, MAZDOCK, GRSE, SOLARINDS,
// MIDHANI. BEML is not in the set (HAL excluded it as a PEER: FY26 EPS trough), so its base sector move is the median of all seven
// (trailing P/E at the 30-Sep-2026 close vs each one's five-year median from 30-Sep-2021, sector-factor.js method), as COCHINSHIP.
// Still excluded per HAL: COCHINSHIP (trough-distorted), DATAPATTNS (listed Dec-2021). Sensitivity rows: the railway set from
// HBLENGINE.ctx.js / RAILTEL.ctx.js (RITES, CONCOR, IRCON, RVNL, RAILTEL), rolling-stock makers (TITAGARH, JWL) and the only other
// listed construction-equipment maker (ACE); the last three were fetched for this report.
// OWN MULTIPLE: house forwardMedian since Apr-2021 (every 5th weekly close) with the house trough rule: FY26 EPS ₹17.0 is below half
// the highest of FY23-25 (₹35.12), so the dates whose forward year is FY26 (Apr-2024 to Mar-2025) are left out. The FY26 trough is
// mostly ₹257 cr+ of one-time provisions (PL Capital: adjusted EPS ₹38.8); the median on EPS before them is a sensitivity row
// (they were booked in operating costs, not as reported exceptional items). Turnaround rule (24-Nov): not met.
// REGIME BREAK: forward P/E was ~20-35x in 2021-23 and ~35-60x since 2024 (the 2023-24 defence/rail PSU re-rating); 1-Dec decision:
// publish on the rule, show the post-break windows (since 1-Apr-2024 / 1-Apr-2023, same-window peer move) as sensitivity rows, flag it.
// Per-share data: 1:2 split on 3-Nov-2025 (face value ₹10 to ₹5); Screener restates EPS and prices, so all per-share figures are on
// today's 8.33 cr shares (the engine's implied count, FY26 profit ÷ EPS, is 8.29 cr: 0.4% low, left as is).
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { DEF_SET } = require('./HAL.ctx');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BEML', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BEML.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'BEML', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', BREAK = '2024-04-01', BREAK23 = '2023-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q);
const b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26;

// 1) Business-group revenue build (assumptions.businessLines) must sum to model revenue
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'], LINES = BL._lines, LBL = BL._labels;
const blSum = y => LINES.reduce((s, k) => s + (BL[y][k] || 0), 0);
YRS.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.003) throw new Error(`BEML businessLines ${y} ${blSum(y)} vs ${F.sales[i]}`); });
if (Math.abs(blSum('FY26') - A.sales[b]) > 2) throw new Error('BEML FY26 business lines');

// 2) Own one-year-forward P/E since Apr-2021: house forwardMedian (Screener EPS history, our FY27-29E EPS), trough years out
const FM = forwardMedian('BEML', M);
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsRep = {}; const pl = S.tables['profit-loss'];
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const EPS_ADJ26 = FY26.adjEpsPL, epsAdj = { ...epsRep, 2026: EPS_ADJ26 }; // FY26 before the one-time provisions (PL Capital)
const TROUGH = new Set(FM.troughYears.map(t => 2000 + +t.slice(2)));
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF), sampled = weekly.filter((_, i) => i % 5 === 0);
const seriesOn = (pts, by) => pts.map(([d, p]) => [d, by[fyOf(d)] > 0 ? Math.round(p / by[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null && x[0] >= FROM);
const series = pts => seriesOn(pts, epsRep);
const fwdAll = series(sampled), fwd = fwdAll.filter(([d]) => !TROUGH.has(fyOf(d))), fwdW = series(weekly).filter(([d]) => !TROUGH.has(fyOf(d)));
const fwdAdj = seriesOn(sampled, epsAdj);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, FROM), OWNALL = stat(fwdAll, FROM), OWNADJ = stat(fwdAdj, FROM);
if (Math.abs(OWN.med - FM.median) > 0.05) throw new Error(`BEML own median ${OWN.med} vs house ${FM.median}`);
const OWNB = stat(fwdW, BREAK), OWN23 = stat(fwdW, BREAK23), OWNPRE = stat(fwd, FROM, '2023-03-31');
const byFY = fy => stat(series(weekly), `${fy - 1}-04-01`, `${fy}-03-31`);
const fwd27 = price / F.eps[0], fwdNow = price / F.eps[1], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E at the 30-Sep close vs their own medians (five-year base; same-window sensitivities)
const SET = DEF_SET.filter(s => s !== 'BEML'), DEF_EXCLUDED = { COCHINSHIP: 'trough-distorted: FY23 EPS ₹11.6 against ₹21-23 in FY21-22 (HAL set)', DATAPATTNS: 'listed Dec-2021: no full five-year P/E history (HAL set)' };
const RAIL = ['RITES', 'CONCOR', 'IRCON', 'RVNL', 'RAILTEL'], ROLL = ['TITAGARH', 'JWL'], MINE = ['ACE'];
const ALLX = [...SET, ...Object.keys(DEF_EXCLUDED)], ALL = ['BEML', ...ALLX, ...RAIL, ...ROLL, ...MINE];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = sym => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.pe?.['Price to Earning'] || []);
const qmed = a => { const s = [...a].filter(x => x != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const medFrom = (sym, from) => { const v = ser(sym).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = from => Object.fromEntries(ALL.map(s => { const m = medFrom(s, from); return [s, P[s]?.pe && m ? (P[s].pe / m - 1) * 100 : null]; }));
const dr5 = mvF(FIVE), drB = mvF(BREAK), dr23 = mvF(BREAK23);
const med5 = Object.fromEntries(ALL.map(s => [s, medFrom(s, FIVE)]));
const sector = qmed(SET.map(s => dr5[s]));
const subsets = {
  breakWin: qmed(SET.map(s => drB[s])), win23: qmed(SET.map(s => dr23[s])),
  rail: qmed(RAIL.map(s => dr5[s])), roll: qmed(ROLL.map(s => dr5[s])), mine: qmed(MINE.map(s => dr5[s])),
  defRail: qmed([...SET, ...RAIL].map(s => dr5[s])), withExcluded: qmed(ALLX.map(s => dr5[s])),
};
const k = 1 + sector / 100;
const shortName = s => ({ MAZDOCK: 'Mazagon Dock', BEL: 'Bharat Electronics', HAL: 'Hindustan Aeronautics', BDL: 'Bharat Dynamics', GRSE: 'Garden Reach Shipbuilders', SOLARINDS: 'Solar Industries', MIDHANI: 'Mishra Dhatu Nigam', COCHINSHIP: 'Cochin Shipyard', BEML: 'BEML', DATAPATTNS: 'Data Patterns', RITES: 'RITES', CONCOR: 'Container Corporation', IRCON: 'IRCON International', RVNL: 'Rail Vikas Nigam', RAILTEL: 'RailTel', TITAGARH: 'Titagarh Rail Systems', JWL: 'Jupiter Wagons', ACE: 'Action Construction Equipment' }[s] || s);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, BREAK, BREAK23, n0, n1, n2, pc, pc1, rup, half, medOf, qmed, shortDate, SA, SQ, QL, b, price, shares, mcap, sep, Q1, FY26,
  BL, YRS, LINES, LBL, blSum, FM, fyOf, epsRep, EPS_ADJ26, TROUGH, weekly, sampled, fwd, fwdAll, fwdW, fwdAdj, stat, OWN, OWNALL, OWNADJ, OWNB, OWN23, OWNPRE, byFY, fwd27, fwdNow, sepNow, trailEps, trailPe,
  SET, RAIL, ROLL, MINE, ALLX, ALL, DEF_EXCLUDED, PEERS, P, dr5, drB, dr23, med5, sector, subsets, k, shortName };
Object.assign(module.exports, require('./BEML.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('OWN', OWN, 'house', FM.median, FM.medianAll, FM.troughYears, 'all', OWNALL.med, 'adj', OWNADJ.med, 'break24', OWNB, 'break23', OWN23.med, 'pre', OWNPRE.med);
  console.log('byFY', [2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000}:${byFY(y).med}`).join(' '), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe), n2(trailEps));
  console.log('dr5', Object.entries(dr5).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)}`).join(', '), '| sector', sector.toFixed(2), 'subsets', JSON.stringify(Object.fromEntries(Object.entries(subsets).map(([a, v]) => [a, v == null ? null : +v.toFixed(1)]))));
  console.log('MULT', X.MULT, 'ALT', X.ALT, 'EV', X.EVS, X.evMULT, 'epsSep', X.epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'medTp', X.medTp, 'altTp', JSON.stringify(X.altTp), 'dcf', X.dcfM, JSON.stringify(X.DCFALT), 'stMult', X.stMults, X.streetOnOurs);
}
