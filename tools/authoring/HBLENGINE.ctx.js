// HBL Engineering initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
// PEER SET: no broker covers HBL, so there is no broker grouping to copy. The market's own grouping is index membership: HBL
// is in the BSE India Defence index (not in the railway PSU index; it is private). Base = the defence set fixed by HAL at the
// top of HAL.ctx.js (HAL, BEL, BDL, MAZDOCK, GRSE, SOLARINDS, MIDHANI; HBL is not in it, so all seven count). Sensitivities:
// the railway set used by RAILTEL.ctx.js (RITES, CONCOR, IRCON, RVNL) plus RAILTEL itself, an industrial-battery pair
// (EXIDEIND, ARE&M) and all three combined. KERNEX (the only other listed Kavach maker) is excluded: losses FY22-24, no
// five-year P/E median. Excluded per HAL: COCHINSHIP, BEML (trough-distorted), DATAPATTNS (listed Dec-2021).
// OWN MULTIPLE: house forwardMedian since Apr-2021. Trough test: forward EPS never fell below half the prior three-year peak
// (FY25 EPS 9.99 vs FY24 10.13; FY27-29E 26.6/24.6/22.9 vs FY26 29.4), so no trough years. Turnaround test (24-Nov rule):
// the window's pre-break EPS was Rs3.39-3.56 (FY22-23) on 7% net margins and ~10% ROE, a normal low-growth battery business,
// not a loss or near-zero EPS (FY21's Rs0.50 sits before the window). So the 24-Nov rule does not apply. The step-up came
// with Kavach (FY24 EPS 10.1, FY26 29.4) and the stock re-rated: a regime break, 1-Dec decision: publish on the rule (since
// 2021), show post-break windows (since 1-Apr-2024 and 1-Apr-2023, same-window peer moves) as sensitivities and flag it.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { DEF_SET, DEF_EXCLUDED } = require('./HAL.ctx');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'HBLENGINE', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HBLENGINE.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'HBLENGINE', 'screener.json'), 'utf8'));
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
const Q1 = C.q1fy27, FY26 = C.fy26, KV = C.kavach;

// 1) Segment build must sum to model revenue
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'], LINES = ['batteries', 'defence', 'electronics', 'others'];
const blSum = y => LINES.reduce((s, k) => s + BL[y][k], 0);
YRS.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.003) throw new Error(`HBLENGINE businessLines ${y} ${blSum(y)} vs ${F.sales[i]}`); });
if (Math.abs(blSum('FY26') - A.sales[b]) > 2) throw new Error('HBLENGINE FY26 business lines');
const lineShare = (y, k) => BL[y][k] / blSum(y) * 100;

// 2) Own one-year-forward P/E since Apr-2021: house forwardMedian (Screener EPS history, our FY27-29E EPS)
const FM = forwardMedian('HBLENGINE', M);
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsRep = {}; const pl = S.tables['profit-loss'];
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF), sampled = weekly.filter((_, i) => i % 5 === 0);
const series = pts => pts.map(([d, p]) => [d, epsRep[fyOf(d)] > 0 ? Math.round(p / epsRep[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null && x[0] >= '2016-04-01');
const fwd = series(sampled), fwdW = series(weekly);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, FROM);
if (Math.abs(OWN.med - FM.median) > 0.05) throw new Error(`HBLENGINE own median ${OWN.med} vs house ${FM.median}`);
const OWNB = stat(fwdW, BREAK), OWN23 = stat(fwdW, BREAK23), OWNPRE = stat(fwd, FROM, '2023-03-31'), OWN16 = stat(fwd, '2016-04-01');
const byFY = fy => stat(fwdW, `${fy - 1}-04-01`, `${fy}-03-31`);
const fwd27 = price / F.eps[0], fwdNow = price / F.eps[1], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;
const turn = { fy21: epsRep[2021], fy22: epsRep[2022], fy23: epsRep[2023], fy24: epsRep[2024], fy26: epsRep[2026], ratio: Math.max(epsRep[2022], epsRep[2023]) / epsRep[2026] * 100 };

// 3) Sector move: peers' trailing P/E at the 30-Sep close vs their own medians (five-year base; same-window sensitivities)
const SET = [...DEF_SET], RAIL = ['RITES', 'CONCOR', 'IRCON', 'RVNL', 'RAILTEL'], BATT = ['EXIDEIND', 'ARE&M'], EXX = [...Object.keys(DEF_EXCLUDED), 'KERNEX'];
const ALL = ['HBLENGINE', ...SET, ...RAIL, ...BATT, ...EXX];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = sym => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.pe?.['Price to Earning'] || []);
const qmed = a => { const s = [...a].filter(x => x != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const medFrom = (sym, from) => { const v = ser(sym).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = from => Object.fromEntries(ALL.map(s => { const m = medFrom(s, from); return [s, P[s]?.pe && m ? (P[s].pe / m - 1) * 100 : null]; }));
const dr5 = mvF(FIVE), drB = mvF(BREAK), dr23 = mvF(BREAK23);
dr5.KERNEX = null; // losses FY22-24: no five-year median
const med5 = Object.fromEntries(ALL.map(s => [s, medFrom(s, FIVE)]));
const sector = qmed(SET.map(s => dr5[s]));
const subsets = {
  breakWin: qmed(SET.map(s => drB[s])), win23: qmed(SET.map(s => dr23[s])),
  rail: qmed(RAIL.map(s => dr5[s])), batt: qmed(BATT.map(s => dr5[s])), combined: qmed([...SET, ...RAIL, ...BATT].map(s => dr5[s])),
  withExcluded: qmed([...SET, ...Object.keys(DEF_EXCLUDED)].map(s => dr5[s])),
};
const k = 1 + sector / 100;
const shortName = s => ({ HBLENGINE: 'HBL Engineering', HAL: 'Hindustan Aeronautics', BEL: 'Bharat Electronics', BDL: 'Bharat Dynamics', MAZDOCK: 'Mazagon Dock', GRSE: 'Garden Reach Shipbuilders', SOLARINDS: 'Solar Industries', MIDHANI: 'Mishra Dhatu Nigam', COCHINSHIP: 'Cochin Shipyard', BEML: 'BEML', DATAPATTNS: 'Data Patterns', KERNEX: 'Kernex Microsystems', RITES: 'RITES', CONCOR: 'Container Corporation', IRCON: 'IRCON International', RVNL: 'Rail Vikas Nigam', RAILTEL: 'RailTel', EXIDEIND: 'Exide Industries', 'ARE&M': 'Amara Raja Energy' }[s] || s);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, BREAK, BREAK23, n0, n1, n2, pc, pc1, rup, half, medOf, qmed, shortDate, SA, SQ, QL, b, price, shares, mcap, sep, Q1, FY26, KV,
  BL, YRS, LINES, blSum, lineShare, FM, fyOf, epsRep, weekly, sampled, fwd, fwdW, stat, OWN, OWNB, OWN23, OWNPRE, OWN16, byFY, fwd27, fwdNow, sepNow, trailEps, trailPe, turn,
  SET, RAIL, BATT, EXX, DEF_EXCLUDED, PEERS, P, dr5, drB, dr23, med5, sector, subsets, k, shortName };
Object.assign(module.exports, require('./HBLENGINE.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('OWN', OWN, 'house', FM.median, FM.troughYears, 'break24', OWNB, 'break23', OWN23.med, 'pre', OWNPRE.med, '16', OWN16.med, 'turn', turn);
  console.log('byFY', [2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000}:${byFY(y).med}`).join(' '), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe), n2(trailEps));
  console.log('dr5', Object.entries(dr5).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)}`).join(', '), '| sector', sector.toFixed(2), 'subsets', JSON.stringify(Object.fromEntries(Object.entries(subsets).map(([a, v]) => [a, v == null ? null : +v.toFixed(1)]))));
  console.log('MULT', X.MULT, 'ALT', X.ALT, 'EV', X.EVS.med, X.EVS.p25, X.EVS.p75, X.evMULT, 'epsSep', X.epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'altTp', JSON.stringify(X.altTp));
}
