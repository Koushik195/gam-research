// PTC Industries initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
// PEER SET: the final defence set written by HAL at the top of HAL.ctx.js (04-Dec-2026): HAL, BEL, BDL, MAZDOCK, GRSE,
// SOLARINDS, MIDHANI. PTC is not in the set, so all seven count (trailing P/E at the 30-Sep-2026 close vs each name's own
// five-year median from 30-Sep-2021, sector-factor.js method): +12.70%. Excluded per HAL: COCHINSHIP, BEML (trough-distorted),
// DATAPATTNS (listed Dec-2021). Closest business peers as sensitivity rows: aerospace-component sub-set DATAPATTNS, AZAD
// (history from May-2024), MTARTECH (trough-distorted: P/E 176x vs 94x median), MIDHANI.
// OWN MULTIPLE: house forwardMedian since Apr-2021. Trough test: EPS rose every year FY21-FY26 (₹3.3 → ₹67.7), so no trough
// years. Turnaround rule (24-Nov): not met. The earliest forward EPS in the window is FY23 (₹19.3), never a loss or near zero;
// the low early multiples are a re-rating, not depressed earnings. Regime break (1-Dec): one-year-forward P/E ~55x in FY22 and
// ~80x in FY23, then 135-200x from FY24-25 as defence stocks re-rated (stock doubled in Jun-2024). Publish on the rule
// (since-2021 median); show the post-break window (since 1-Apr-2024, same-window peer move) and the last 12 months as
// sensitivity rows; flag it.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { DEF_SET, DEF_EXCLUDED } = require('./HAL.ctx');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PTCIL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PTCIL.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'PTCIL', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', BREAK = '2024-04-01', L12 = '2025-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26, EN = C.entities;

// 1) Business-line build must sum to model revenue, and the line EBITDA must match model EBITDA (single-segment rule)
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'], LINES = ['standalone', 'aerolloy', 'trac', 'intra'];
const blSum = y => LINES.reduce((s, k) => s + (BL[y][k] || 0), 0);
const blEbitda = i => ['standalone', 'aerolloy', 'trac'].reduce((s, k) => s + BL[YRS[i]][k] * BL.margin[k][i] / 100, 0);
YRS.forEach((y, i) => {
  if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.003) throw new Error(`PTCIL businessLines ${y} ${blSum(y)} vs ${F.sales[i]}`);
  if (Math.abs(blEbitda(i) / F.ebitda[i] - 1) > 0.005) throw new Error(`PTCIL line EBITDA ${y} ${blEbitda(i)} vs ${F.ebitda[i]}`);
});
if (Math.abs(blSum('FY26') - 602.78) > 0.05) throw new Error('PTCIL FY26 business lines');
const aeroShare = i => BL[YRS[i]].aerolloy * BL.margin.aerolloy[i] / 100 / blEbitda(i) * 100;

// 2) Own one-year-forward P/E since Apr-2021: house forwardMedian (Screener EPS history, our FY27-29E EPS)
const FM = forwardMedian('PTCIL', M);
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsRep = {}; const pl = S.tables['profit-loss'];
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF), sampled = weekly.filter((_, i) => i % 5 === 0);
const series = pts => pts.map(([d, p]) => [d, epsRep[fyOf(d)] > 0 ? Math.round(p / epsRep[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null && x[0] >= FROM);
const fwd = series(sampled), fwdW = series(weekly);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, FROM);
if (Math.abs(OWN.med - FM.median) > 0.05) throw new Error(`PTCIL own median ${OWN.med} vs house ${FM.median}`);
const OWNB = stat(fwdW, BREAK), OWN12 = stat(fwdW, L12), OWNPRE = stat(fwd, FROM, '2024-03-31');
const byFY = fy => stat(fwdW, `${fy - 1}-04-01`, `${fy}-03-31`);
const fwd27 = price / F.eps[0], fwdNow = price / F.eps[1], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E at the 30-Sep close vs their own medians (five-year base; same-window sensitivities)
const SET = DEF_SET.filter(s => s !== 'PTCIL'), AERO = ['DATAPATTNS', 'AZAD', 'MTARTECH', 'MIDHANI'];
const ALLX = [...new Set([...SET, ...Object.keys(DEF_EXCLUDED), ...AERO])];
const PEERS = peersAsOf(['PTCIL', ...ALLX], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = sym => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.pe?.['Price to Earning'] || []);
const qmed = a => { const s = [...a].filter(x => x != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const medFrom = (sym, from) => { const v = ser(sym).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = from => Object.fromEntries(['PTCIL', ...ALLX].map(s => { const m = medFrom(s, from); return [s, P[s]?.pe && m ? (P[s].pe / m - 1) * 100 : null]; }));
const dr5 = mvF(FIVE), drB = mvF(BREAK), dr12 = mvF(L12);
const med5 = Object.fromEntries(['PTCIL', ...ALLX].map(s => [s, medFrom(s, FIVE)]));
const sector = qmed(SET.map(s => dr5[s]));
if (Math.abs(sector - 12.7) > 0.05) throw new Error(`PTCIL sector move ${sector} vs sector-factor.js 12.70`);
const subsets = {
  breakWin: qmed(SET.map(s => drB[s])), last12: qmed(SET.map(s => dr12[s])),
  aero: qmed(AERO.map(s => dr5[s])), closest: qmed(['MIDHANI', 'DATAPATTNS', 'AZAD'].map(s => dr5[s])),
  withExcluded: qmed([...SET, ...Object.keys(DEF_EXCLUDED)].map(s => dr5[s])), noShipyards: qmed(SET.filter(s => !['MAZDOCK', 'GRSE'].includes(s)).map(s => dr5[s])),
};
const k = 1 + sector / 100;
const shortName = s => ({ PTCIL: 'PTC Industries', BEL: 'Bharat Electronics', HAL: 'Hindustan Aeronautics', BDL: 'Bharat Dynamics', MAZDOCK: 'Mazagon Dock', GRSE: 'Garden Reach Shipbuilders', SOLARINDS: 'Solar Industries', MIDHANI: 'Mishra Dhatu Nigam', COCHINSHIP: 'Cochin Shipyard', BEML: 'BEML', DATAPATTNS: 'Data Patterns', AZAD: 'Azad Engineering', MTARTECH: 'MTAR Technologies' }[s] || s);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, BREAK, L12, n0, n1, n2, pc, pc1, rup, half, medOf, qmed, b, price, shares, mcap, sep, Q1, FY26, EN,
  BL, YRS, LINES, blSum, blEbitda, aeroShare, FM, fyOf, epsRep, weekly, sampled, fwd, fwdW, stat, OWN, OWNB, OWN12, OWNPRE, byFY, fwd27, fwdNow, sepNow, trailEps, trailPe,
  SET, AERO, ALLX, DEF_EXCLUDED, PEERS, P, dr5, drB, dr12, med5, sector, subsets, k, shortName };
Object.assign(module.exports, require('./PTCIL.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('OWN', OWN, 'house', FM.median, FM.troughYears, 'break24', OWNB, 'last12', OWN12.med, 'pre', OWNPRE.med);
  console.log('byFY', [2023, 2024, 2025, 2026, 2027, 2028].map(y => `FY${y - 2000}:${byFY(y - 1).med}`).join(' '), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe), n2(trailEps));
  console.log('dr5', Object.entries(dr5).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)}`).join(', '), '| sector', sector.toFixed(2), 'subsets', JSON.stringify(Object.fromEntries(Object.entries(subsets).map(([a, v]) => [a, v == null ? null : +v.toFixed(1)]))));
  console.log('MULT', X.MULT, 'ALT', X.ALT, 'EV', X.EVS, X.evMULT, 'epsSep', X.epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'medTp', X.medTp, 'altTp', JSON.stringify(X.altTp), 'dcf', X.dcfM, JSON.stringify(X.DCFALT), 'aeroShare', [0, 1, 2].map(i => aeroShare(i).toFixed(0)));
}
