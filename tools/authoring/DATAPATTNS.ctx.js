// Data Patterns (India) initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// ===== METHOD ==================================================================================================
// PRIMARY: P/E on Sep-28E EPS (½ FY28E + ½ FY29E), the street's method: every broker that discloses one uses P/E on FY28E
//   (ICICI Direct 65x, Nuvama 55x, JM ~52x, Motilal Oswal 50x, Choice 45x; Jefferies n.d.).
// PEER SET: the final defence/aerospace set at the top of HAL.ctx.js (04-Dec-2026): HAL, BEL, BDL, MAZDOCK, GRSE,
//   SOLARINDS, MIDHANI. DATAPATTNS is not in it, so all seven are used. COCHINSHIP and BEML excluded (trough-distorted, HAL).
// OWN MULTIPLE (recent listing, PLAYBOOK §7c): listed 24-Dec-2021, so there is no five-year history (~4.75 years to the
//   as-of date). The IPO months are skipped: the own window starts on 1-Apr-2022 (first full fiscal year after listing;
//   the stock listed at a 28-46% premium and swung 27-34x in its first quarter). One-year-forward P/E on EVERY weekly close
//   plus the 30-Sep-2026 close (forwardSeries keeps every 5th point, too few for a short history: HYUNDAI.ctx.js). The
//   sector move is measured over the SAME window: each peer's trailing P/E at the 30-Sep close vs its own median since
//   1-Apr-2022 (sector-factor.js median), median of the seven. Trough years: none (EPS rose every year FY22-29E). The
//   since-listing median (with the five-year and since-listing peer moves) is a sensitivity row.
// SHARE COUNT: QIP of 40.97 lakh shares at Rs1,220.31 on 13-Mar-2023 (5.19 cr -> 5.60 cr). Screener's annual EPS already
//   reflects it, so the P/E series needs no patch; the EV series uses 5.19 cr before and 5.60 cr after the QIP and adds
//   the QIP cash until the Mar-2023 book is public.
// REGIME BREAK (1-Dec rule): forward P/E (interquartile) ran ~24-41x in FY23, ~47-61x in FY24-26, ~63-70x in FY27 to date. Publish on the rule; the post-break
//   windows (since 1-Apr-2023 and since 1-Apr-2024, each with the same-window peer move) are sensitivity rows, flagged.
// ================================================================================================================
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { DEF_SET, DEF_EXCLUDED } = require('./HAL.ctx');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'DATAPATTNS', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'DATAPATTNS.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'DATAPATTNS', 'screener.json'), 'utf8'));
const CL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2021-12-24', FROM = '2022-04-01', FIVE = '2021-09-30', QIP = '2023-03-13';
const BREAK = '2023-04-01', BREAK24 = '2024-04-01', L12 = '2025-10-01';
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
if (Math.abs(price - CL.DATAPATTNS) > 0.01) throw new Error(`DATAPATTNS price ${price} vs close ${CL.DATAPATTNS}`);
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26;

// 1) Product-line build must sum to model revenue
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'], LINES = ['radar', 'avionics', 'ew', 'others'];
const LNAME = { radar: 'Radars', avionics: 'Avionics', ew: 'Electronic warfare', others: 'BrahMos FCS, ATE, AMC, naval, services' };
const blSum = y => LINES.reduce((s, k) => s + BL[y][k], 0);
YRS.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.003) throw new Error(`DATAPATTNS businessLines ${y} ${blSum(y)} vs ${F.sales[i]}`); });
if (Math.abs(blSum('FY26') - A.sales[b]) > 2) throw new Error('DATAPATTNS FY26 business lines');
const lineShare = (y, k) => BL[y][k] / blSum(y) * 100;
const lineGr = (y0, y1, k) => (BL[y1][k] / BL[y0][k] - 1) * 100;

// 2) Own one-year-forward P/E: every weekly close plus the 30-Sep-2026 close, Screener EPS history, our FY27-29E EPS
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsRep = {}; const pl = S.tables['profit-loss'];
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const trough = fy => { const pk = Math.max(...[epsRep[fy - 1], epsRep[fy - 2], epsRep[fy - 3]].filter(v => v != null)); return !(epsRep[fy] > 0) || epsRep[fy] < 0.5 * pk; };
const weekly = S.charts.price.Price.filter(([d]) => d < ASOF).concat([[ASOF, CL.DATAPATTNS]]);
const fwdW = weekly.map(([d, p]) => [d, Math.round(p / epsRep[fyOf(d)] * 10) / 10, trough(fyOf(d))]).filter(x => x[0] >= LISTED);
const troughYears = [...new Set(fwdW.filter(x => x[2]).map(x => `FY${String(fyOf(x[0])).slice(2)}`))];
const fwd = fwdW.filter(x => !x[2]).map(x => [x[0], x[1]]);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, FROM), OWNL = stat(fwd, LISTED), OWNB = stat(fwd, BREAK), OWN24 = stat(fwd, BREAK24), OWN12 = stat(fwd, L12), OWNPRE = stat(fwd, FROM, '2023-03-31');
const FM = forwardMedian('DATAPATTNS', M, { from: FROM }); // house function (every 5th weekly point): reference only
const byFY = fy => stat(fwd, `${fy - 1}-04-01`, `${fy}-03-31`);
const fwd27 = price / F.eps[0], fwdNow = price / F.eps[1], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E at the 30-Sep close vs their own medians (base: same window as the own median)
const SET = DEF_SET.filter(s => s !== 'DATAPATTNS'), EXCL = Object.keys(DEF_EXCLUDED).filter(s => s !== 'DATAPATTNS'), ALLX = [...SET, ...EXCL];
const PEERS = peersAsOf(['DATAPATTNS', ...ALLX], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = sym => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.pe?.['Price to Earning'] || []);
const qmed = a => { const s = [...a].filter(x => x != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const medFrom = (sym, from) => { const v = ser(sym).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = from => Object.fromEntries(['DATAPATTNS', ...ALLX].map(s => { const m = medFrom(s, from); return [s, P[s]?.pe && m ? (P[s].pe / m - 1) * 100 : null]; }));
const drW = mvF(FROM), dr5 = mvF(FIVE), drL = mvF(LISTED), drB = mvF(BREAK), dr24 = mvF(BREAK24), dr12 = mvF(L12);
const medW = Object.fromEntries(['DATAPATTNS', ...ALLX].map(s => [s, medFrom(s, FROM)]));
const sector = qmed(SET.map(s => drW[s]));
const subsets = {
  five: qmed(SET.map(s => dr5[s])), listed: qmed(SET.map(s => drL[s])), breakWin: qmed(SET.map(s => drB[s])), break24: qmed(SET.map(s => dr24[s])), l12: qmed(SET.map(s => dr12[s])),
  noShipyards: qmed(SET.filter(s => !['MAZDOCK', 'GRSE'].includes(s)).map(s => drW[s])), electronics: qmed(['BEL', 'HAL', 'BDL'].map(s => drW[s])), withExcluded: qmed(ALLX.map(s => drW[s])),
};
const k = 1 + sector / 100;
const shortName = s => ({ DATAPATTNS: 'Data Patterns', HAL: 'Hindustan Aeronautics', BEL: 'Bharat Electronics', BDL: 'Bharat Dynamics', MAZDOCK: 'Mazagon Dock', GRSE: 'Garden Reach Shipbuilders', SOLARINDS: 'Solar Industries', MIDHANI: 'Mishra Dhatu Nigam', COCHINSHIP: 'Cochin Shipyard', BEML: 'BEML' }[s] || s);

module.exports = { ROOT, RD, C, D, SG, M, S, CL, F, V, A, AS, SC, ASOF, ASOF_TXT, LISTED, FROM, FIVE, QIP, BREAK, BREAK24, L12, n0, n1, n2, pc, pc1, rup, half, medOf, qmed, shortDate, SA, SQ, QL, b, price, shares, mcap, sep, Q1, FY26,
  BL, YRS, LINES, LNAME, blSum, lineShare, lineGr, fyOf, epsRep, weekly, fwdW, fwd, troughYears, stat, OWN, OWNL, OWNB, OWN24, OWN12, OWNPRE, FM, byFY, fwd27, fwdNow, sepNow, trailEps, trailPe,
  SET, EXCL, ALLX, DEF_EXCLUDED, PEERS, P, drW, dr5, drL, drB, dr24, dr12, medW, sector, subsets, k, shortName };
Object.assign(module.exports, require('./DATAPATTNS.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('OWN', OWN, 'house(5th pts)', FM.median, FM.troughYears, 'trough', troughYears, 'listed', OWNL.med, 'break23', OWNB.med, 'break24', OWN24.med, 'pre', OWNPRE.med, 'L12', OWN12.med);
  console.log('byFY', [2023, 2024, 2025, 2026, 2027, 2028].map(y => `FY${y - 2000}:${byFY(y).med}`).join(' '), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe), n2(trailEps));
  console.log('drW', Object.entries(drW).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)}`).join(', '), '| sector', sector.toFixed(2), 'subsets', JSON.stringify(Object.fromEntries(Object.entries(subsets).map(([a, v]) => [a, v == null ? null : +v.toFixed(1)]))));
  console.log('MULT', X.MULT, 'ALT', X.ALT, 'EV', X.EVS.med, X.EVS.p25, X.EVS.p75, X.evMULT, 'epsSep', X.epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'medTp', X.medTp, 'altTp', JSON.stringify(X.altTp));
}
