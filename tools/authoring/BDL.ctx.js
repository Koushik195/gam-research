// ===================== DEFENCE / AEROSPACE PEER SET (matches the final set at the top of HAL.ctx.js, 04-Dec-2026) =====================
// Base set: HAL, BEL, BDL, MAZDOCK, GRSE, SOLARINDS, MIDHANI; this report excludes BDL itself. Excluded as in HAL.ctx.js:
// COCHINSHIP and BEML (trough-distorted), DATAPATTNS (listed Dec-2021). P/E at the 30-Sep-2026 close vs each name's own five-year
// median trailing P/E (window from 2021-09-30), the same calculation as HAL.ctx.js and tools/authoring/sector-factor.js.
// ============================================================================================================================
const DEF_SET = ['HAL', 'BEL', 'BDL', 'MAZDOCK', 'GRSE', 'SOLARINDS', 'MIDHANI'];
const DEF_EXCLUDED = { COCHINSHIP: 'trough-distorted: FY23 EPS ₹11.6 against ₹21-23 in FY21-22', BEML: 'trough-distorted: FY26 EPS ₹17.0 against ₹35.1 in FY25, loss-making quarters, defence a minority of sales', DATAPATTNS: 'listed Dec-2021: no full five-year P/E history' };
module.exports = { DEF_SET, DEF_EXCLUDED };

// ---------------------------------------------------------------------------------------------------------------------------
// BDL initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis). Standalone accounts (BDL has no
// subsidiaries). Own multiple: house forwardMedian since Apr-2021 (no trough years inside the window). Regime break: the stock
// re-rated from ~17-29x forward (FY22-23) to 70-140x (2024-26); the post-break window (since 1-Apr-2024, same-window peer move)
// is a sensitivity row (1-Dec decision). Share count: FV Rs 10 split into two FV Rs 5 shares in May-2024; Screener's EPS and
// prices are on the post-split basis (36.66 cr shares), so the history needs no adjustment.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BDL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BDL.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'BDL', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', BREAK = '2024-04-01', L12 = '2025-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const rup = s => String(s).replace(/Rs ?/g, '₹');
const sd = d => { const [y, m, dd] = d.split('-'); return `${dd ? +dd + '-' : ''}${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const SA = SG.annual, SQ = SG.quarterly, OB = SG.orderBookHistory;
const b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const A26 = SA.find(a => a.fy === 'FY26'), A25 = SA.find(a => a.fy === 'FY25');

// 1) Own one-year-forward P/E since Apr-2021 (house forwardMedian; Screener EPS history, our FY27-29E EPS)
const FM = forwardMedian('BDL', M);
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsRep = {}; const pl = S.tables['profit-loss'];
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF), sampled = weekly.filter((_, i) => i % 5 === 0);
const series = pts => pts.map(([d, p]) => [d, epsRep[fyOf(d)] > 0 ? Math.round(p / epsRep[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null && x[0] >= FROM);
const fwd = series(sampled), fwdW = series(weekly);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, FROM), OWNW = stat(fwdW, FROM);
if (Math.abs(OWN.med - FM.median) > 0.05) throw new Error(`BDL own median ${OWN.med} vs house ${FM.median}`);
const OWNB = stat(fwdW, BREAK), OWN12 = stat(fwdW, L12), OWNPRE = stat(fwd, FROM, '2023-11-30');
const byFY = fy => stat(fwdW, `${fy - 1}-04-01`, `${fy}-03-31`);
const fwd27 = price / F.eps[0], fwdNow = price / F.eps[1], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 2) Sector move: peers' trailing P/E at the 30-Sep close vs their own medians (five-year base; same-window sensitivities)
const SET = DEF_SET.filter(s => s !== 'BDL'), EXCL = Object.keys(DEF_EXCLUDED), ALL = [...SET, ...EXCL];
const PEERS = peersAsOf(['BDL', ...ALL], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = sym => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.pe?.['Price to Earning'] || []);
const qmed = a => { const s = [...a].filter(x => x != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const medFrom = (sym, from) => { const v = ser(sym).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = from => Object.fromEntries(['BDL', ...ALL].map(s => { const m = medFrom(s, from); return [s, P[s]?.pe && m ? (P[s].pe / m - 1) * 100 : null]; }));
const dr5 = mvF(FIVE), drB = mvF(BREAK), dr12 = mvF(L12);
const med5 = Object.fromEntries(['BDL', ...ALL].map(s => [s, medFrom(s, FIVE)]));
const sector = qmed(SET.map(s => dr5[s]));
const subsets = {
  noShipyards: qmed(['HAL', 'BEL', 'SOLARINDS', 'MIDHANI'].map(s => dr5[s])), shipyards: qmed(['MAZDOCK', 'GRSE'].map(s => dr5[s])),
  allTen: qmed(ALL.map(s => dr5[s])), withDatapatterns: qmed([...SET, 'DATAPATTNS'].map(s => dr5[s])), solarSet: qmed(['BEL', 'HAL', 'SOLARINDS'].map(s => dr5[s])),
  setBreak: qmed(SET.map(s => drB[s])), set12: qmed(SET.map(s => dr12[s])),
};
const k = 1 + sector / 100;
const shortName = s => ({ HAL: 'Hindustan Aeronautics', BEL: 'Bharat Electronics', BDL: 'Bharat Dynamics', MAZDOCK: 'Mazagon Dock', GRSE: 'Garden Reach Shipbuilders', SOLARINDS: 'Solar Industries', MIDHANI: 'Mishra Dhatu Nigam', COCHINSHIP: 'Cochin Shipyard', BEML: 'BEML', DATAPATTNS: 'Data Patterns' }[s] || s);

Object.assign(module.exports, { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, BREAK, L12, n0, n1, n2, pc, pc1, half, medOf, qmed, rup, sd, SA, SQ, OB, b, price, shares, mcap, sep, A26, A25,
  FM, fyOf, epsRep, weekly, sampled, fwd, fwdW, stat, OWN, OWNW, OWNB, OWN12, OWNPRE, byFY, fwd27, fwdNow, sepNow, trailEps, trailPe,
  SET, EXCL, ALL, PEERS, P, dr5, drB, dr12, med5, sector, subsets, k, shortName });
Object.assign(module.exports, require('./BDL.ctx2')(module.exports));
