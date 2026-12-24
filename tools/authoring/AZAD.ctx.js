// Azad Engineering initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// ===== METHOD ==================================================================================================
// LISTING: IPO at Rs524, listed on NSE/BSE on 28-Dec-2023 (first Screener weekly close 29-Dec-2023). Traded well before
//   the as-of date, so the report can be written; own history is ~2.75 years (recently-listed rule).
// PRIMARY: P/E on Sep-28E EPS (½ FY28E + ½ FY29E), the street's method: every broker that discloses one uses P/E
//   (ICICI Securities 55x FY29E, 29-Sep-2026; ICICI Direct 85x FY28E, 10-Aug-2026; Choice 50x FY28E, 9-Aug-2026).
// PEER SET (deviation from the defence default, documented): the capital-goods set at the top of BHEL.ctx.js (05-Dec-2026):
//   CGPOWER, THERMAX, LT, CUMMINSIND, KPIL, TRITURBINE. Picked by business (GUIDES 22-Dec: "pick by business"): ~81% of
//   revenue is energy-turbine airfoils for GE Vernova, Siemens Energy, MHI and Baker Hughes; aerospace & defence is ~17%.
//   ICICI Securities files Azad under Capital Goods; Choice under Defence & Aerospace. The HAL defence set and the
//   aerospace-component sub-set (DATAPATTNS, PTCIL, MTARTECH, MIDHANI) are sensitivity rows. AZAD is in neither set.
// OWN MULTIPLE (recent listing, PLAYBOOK §7c): the IPO months are skipped and the window starts on 1-Apr-2024, the first
//   full fiscal year after listing (DATAPATTNS precedent; the stock nearly doubled in its first ten weeks). One-year-forward
//   P/E on EVERY weekly close plus the 30-Sep-2026 close (forwardSeries keeps every 5th point: HYUNDAI/DATAPATTNS). The
//   sector move is over the SAME window: each peer's trailing P/E at the 30-Sep close vs its own median since 1-Apr-2024
//   (sector-factor.js median), median of the six. Trough years: none (EPS FY24 9.91 -> FY26 20.58 -> FY29E). Turnaround
//   rule: not applicable (FY23 EPS 1.55 was depressed by Rs29.5 cr of one-off debenture costs, but it precedes the listing
//   and is never a forward year in the window). Regime break: none; forward P/E has held ~70-85x through the window. The
//   since-listing median and the last 12 months are sensitivity rows.
// SHARE COUNT: QIP of 54,68,750 shares at Rs1,280 in Mar-2025 (5.91 cr -> 6.46 cr). Screener's annual EPS reflects it
//   (FY25 weighted), so the P/E series needs no patch; AZAD.patch.js puts Net Profit on the attributable basis so the
//   engine's share count (6.46 cr) matches the AR (6,45,81,743).
// ================================================================================================================
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'AZAD', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'AZAD.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'AZAD', 'screener.json'), 'utf8'));
const CL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2023-12-28', FROM = '2024-04-01', FIVE = '2021-09-30', L12 = '2025-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const sd = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
if (Math.abs(price - CL.AZAD) > 0.01) throw new Error(`AZAD price ${price} vs close ${CL.AZAD}`);
if (Math.abs(shares / 6.4581743 - 1) > 0.005) throw new Error(`AZAD shares ${shares} vs AR 6.458 cr`);
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26;

// 1) Vertical build must sum to model revenue (single-segment rule)
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'], LINES = ['energy', 'aero', 'other', 'subs'];
const LNAME = { energy: 'Energy & Oil & Gas', aero: 'Aerospace & Defence', other: 'Others', subs: 'Subsidiaries (net)' };
const blSum = y => LINES.reduce((s, k) => s + BL[y][k], 0);
YRS.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.003) throw new Error(`AZAD businessLines ${y} ${blSum(y)} vs ${F.sales[i]}`); });
if (Math.abs(blSum('FY26') - A.sales[b]) > 1) throw new Error('AZAD FY26 business lines');
const lineShare = (y, k) => BL[y][k] / blSum(y) * 100;
const lineGr = (y0, y1, k) => (BL[y1][k] / BL[y0][k] - 1) * 100;

// 2) Own one-year-forward P/E: every weekly close plus the 30-Sep-2026 close, Screener EPS history, our FY27-29E EPS
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsRep = {}; const pl = S.tables['profit-loss'];
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const trough = fy => { const pk = Math.max(...[epsRep[fy - 1], epsRep[fy - 2], epsRep[fy - 3]].filter(v => v != null)); return !(epsRep[fy] > 0) || epsRep[fy] < 0.5 * pk; };
const weekly = S.charts.price.Price.filter(([d]) => d < ASOF).concat([[ASOF, CL.AZAD]]);
const fwdW = weekly.map(([d, p]) => [d, Math.round(p / epsRep[fyOf(d)] * 10) / 10, trough(fyOf(d))]).filter(x => x[0] >= LISTED);
const troughYears = [...new Set(fwdW.filter(x => x[2] && x[0] >= FROM).map(x => `FY${String(fyOf(x[0])).slice(2)}`))];
const fwd = fwdW.filter(x => !x[2]).map(x => [x[0], x[1]]);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, FROM), OWNL = stat(fwd, LISTED), OWN12 = stat(fwd, L12), OWNIPO = stat(fwd, LISTED, '2024-03-31');
const FM = forwardMedian('AZAD', M); // house function (every 5th weekly point, since listing): reference only
const byFY = fy => stat(fwd, `${fy - 1}-04-01`, `${fy}-03-31`);
const fwd27 = price / F.eps[0], fwdNow = price / F.eps[1], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E at the 30-Sep close vs their own medians (base: same window as the own median)
const CG_SET = ['CGPOWER', 'THERMAX', 'LT', 'CUMMINSIND', 'KPIL', 'TRITURBINE']; // = EE_SET at the top of BHEL.ctx.js
const DEF_SET = ['HAL', 'BEL', 'BDL', 'MAZDOCK', 'GRSE', 'SOLARINDS', 'MIDHANI']; // = DEF_SET at the top of HAL.ctx.js
const AERO = ['DATAPATTNS', 'PTCIL', 'MTARTECH', 'MIDHANI'];
const SET = CG_SET, ALLX = [...new Set([...CG_SET, ...DEF_SET, ...AERO])];
const PEERS = peersAsOf(['AZAD', ...ALLX], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = sym => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.pe?.['Price to Earning'] || []);
const qmed = a => { const s = [...a].filter(x => x != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const medFrom = (sym, from) => { const v = ser(sym).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = from => Object.fromEntries(['AZAD', ...ALLX].map(s => { const m = medFrom(s, from); return [s, P[s]?.pe && m ? (P[s].pe / m - 1) * 100 : null]; }));
const drW = mvF(FROM), dr5 = mvF(FIVE), drL = mvF(LISTED), dr12 = mvF(L12);
const medW = Object.fromEntries(['AZAD', ...ALLX].map(s => [s, medFrom(s, FROM)]));
const sector = qmed(SET.map(s => drW[s]));
if (Math.abs(sector - -5.7) > 0.05) throw new Error(`AZAD sector move ${sector} vs sector-factor.js -5.70`);
const subsets = {
  defence: qmed(DEF_SET.map(s => drW[s])), aero: qmed(AERO.map(s => drW[s])), five: qmed(SET.map(s => dr5[s])), listed: qmed(SET.map(s => drL[s])), l12: qmed(SET.map(s => dr12[s])),
  turbines: qmed(['THERMAX', 'TRITURBINE', 'CUMMINSIND'].map(s => drW[s])), noKpil: qmed(SET.filter(s => s !== 'KPIL').map(s => drW[s])),
};
const k = 1 + sector / 100;
const shortName = s => ({ AZAD: 'Azad Engineering', CGPOWER: 'CG Power', THERMAX: 'Thermax', LT: 'Larsen & Toubro', CUMMINSIND: 'Cummins India', KPIL: 'Kalpataru Projects', TRITURBINE: 'Triveni Turbine', HAL: 'Hindustan Aeronautics', BEL: 'Bharat Electronics', BDL: 'Bharat Dynamics', MAZDOCK: 'Mazagon Dock', GRSE: 'Garden Reach Shipbuilders', SOLARINDS: 'Solar Industries', MIDHANI: 'Mishra Dhatu Nigam', DATAPATTNS: 'Data Patterns', PTCIL: 'PTC Industries', MTARTECH: 'MTAR Technologies' }[s] || s);

module.exports = { ROOT, RD, C, D, SG, M, S, CL, F, V, A, AS, SC, ASOF, ASOF_TXT, LISTED, FROM, FIVE, L12, n0, n1, n2, pc, pc1, rup, half, medOf, qmed, sd, b, price, shares, mcap, sep, Q1, FY26,
  BL, YRS, LINES, LNAME, blSum, lineShare, lineGr, fyOf, epsRep, weekly, fwdW, fwd, troughYears, stat, OWN, OWNL, OWN12, OWNIPO, FM, byFY, fwd27, fwdNow, sepNow, trailEps, trailPe,
  CG_SET, DEF_SET, AERO, SET, ALLX, PEERS, P, drW, dr5, drL, dr12, medW, sector, subsets, k, shortName };
Object.assign(module.exports, require('./AZAD.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('OWN', OWN, 'house(5th pts, since listing)', FM.median, FM.troughYears, 'trough', troughYears, 'listed', OWNL.med, 'L12', OWN12.med, 'ipo', OWNIPO.med);
  console.log('byFY', [2024, 2025, 2026, 2027].map(y => `FY${y - 2000}:${byFY(y).med}`).join(' '), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe), n2(trailEps));
  console.log('drW', Object.entries(drW).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)}`).join(', '), '| sector', sector.toFixed(2), 'subsets', JSON.stringify(Object.fromEntries(Object.entries(subsets).map(([a, v]) => [a, v == null ? null : +v.toFixed(1)]))));
  console.log('MULT', X.MULT, 'ALT', X.ALT, 'EV', X.EVS.med, X.EVS.p25, X.EVS.p75, X.evMULT, 'epsSep', X.epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'medTp', X.medTp, 'altTp', JSON.stringify(X.altTp), 'dcf', X.dcfM, JSON.stringify(X.DCFALT));
}
