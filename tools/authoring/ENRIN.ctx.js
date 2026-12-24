// Siemens Energy India initiation: shared context for the Part B files. As of 30-Sep-2026 (Q3FY26 basis; September years).
// PEER SET: the electrical-equipment / capital-goods set written by BHEL at the top of BHEL.ctx.js (05-Dec-2026) and used by the
// published SIEMENS, POWERINDIA and GVT&D reports: CGPOWER, THERMAX, LT, CUMMINSIND, KPIL, TRITURBINE. ENRIN is not in it (BHEL
// excluded it as a recent listing), so all six count; ENRIN itself is excluded as self. Excluded as in those reports: ABB (Screener
// P/E series broken before Dec-2025), SIEMENS (energy demerger and an 18-month year distort its EPS series), POWERINDIA (trough-
// distorted FY23), GVT&D (losses FY22-23), SCHNEIDER (FY21 loss; P/E up to 207x), BHEL (loss/trough-distorted), KEC (trough-
// distorted). Read from BHEL.ctx.js's text (not require'd) and checked against the copy below.
// OWN MULTIPLE (PLAYBOOK §4 "from listing / demerger if later"; §7c recently-listed rule): listed 19-Jun-2025 after the demerger
// from Siemens Ltd. The listing month (Jun-2025: price discovery, circuit limits, NSE dummy-index exit on 27-Jun) is skipped, so
// the own window runs 1-Jul-2025 to 30-Sep-2026 (15 months, every weekly close + the 30-Sep close: forwardSeries keeps only every
// 5th point, too few here, HYUNDAI/SIEMENS precedent). It pairs with the six peers' P/E move against their own medians over the SAME
// window (BAJAJHFL/HYUNDAI/ANTHEM). One-year-forward EPS on the SEPTEMBER year (src/periods.js, valuation-blend fwdYear with
// ye = 9): dates Jul-Sep 2025 use FY26E, dates Oct-2025 to Sep-2026 use FY27E (our estimates; no full FY26 actual was public by
// 30-Sep-2026). No trough year (forward EPS never below half of a prior year). Sensitivities: since listing incl. Jun-2025, last
// 12 months (from 1-Oct-2025) with the same-window move, house 5-weekly grid, five-year peer move.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const SYM = 'ENRIN';
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', SYM, 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2025-06-19', FROM = '2025-07-01', R12 = '2025-10-01', FIVE = '2021-09-30';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const qmed = a => { const s = [...a].filter(x => x != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const sd = d => { const [y, m, dd] = d.split('-'); return `${dd ? +dd + '-' : ''}${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), EH = SG.energyHistory, yr = fy => SA.find(a => a.fy === fy);
const A25 = yr('FY25'), Q3 = C.q3fy26, FY25 = C.fy25;
const b = A.labels.length - 1; // FY25 index (the only full year in the engine)
if (A.labels[b] !== 'FY25' || A.periods[b] !== 'Sep 2025') throw new Error(`ENRIN: base year is ${A.labels[b]} (${A.periods[b]}), expected FY25 = Sep 2025`);
const price = M.price.last, shares = F.shares, mcap = price * shares;

// 0) Peer set: must match BHEL.ctx.js
const EE_SET = ['CGPOWER', 'THERMAX', 'LT', 'CUMMINSIND', 'KPIL', 'TRITURBINE'], EE_ELECTRICAL = ['CGPOWER', 'THERMAX'];
const bhelTxt = fs.readFileSync(path.join(__dirname, 'BHEL.ctx.js'), 'utf8');
const bhelSet = JSON.parse((bhelTxt.match(/const EE_SET = (\[[^\]]*\])/) || [])[1]?.replace(/'/g, '"') || '[]');
if (bhelSet.join() !== EE_SET.join()) throw new Error(`ENRIN: peer set differs from BHEL.ctx.js: ${bhelSet}`);
const EE_EXCLUDED = D.peers.excluded;

// 1) Segment build must sum to model revenue; FY25 base must match the AR
const BL = AS.businessLines, YRS = F.years;
const blSum = y => BL[y].pt + BL[y].pg;
YRS.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.003) throw new Error(`ENRIN businessLines ${y} ${blSum(y)} vs ${F.sales[i]}`); });
if (Math.abs(blSum('FY25') - A.sales[b]) > 2) throw new Error('ENRIN FY25 business lines');
if (Math.abs(SQ.slice(0, 4).reduce((s, q) => s + q.rev, 0) - A25.rev) > 1) throw new Error('ENRIN FY25 quarters do not sum to the year');

// 2) Own one-year-forward P/E, September years (all weekly closes + the 30-Sep close)
const fyOf = d => { const y = +d.slice(0, 4), m = +d.slice(5, 7); return (m <= 9 ? y : y + 1) + 1; }; // = valuation-blend fwdYear(d, 9)
const epsBy = { 2025: A.eps[b] }; YRS.forEach((y, i) => { epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const weekly = [...S.charts.price.Price.filter(([d]) => d < ASOF), [ASOF, price]];
const series = pts => pts.filter(([d]) => d >= LISTED && d <= ASOF).map(([d, p]) => [d, Math.round(p / epsBy[fyOf(d)] * 10) / 10]);
const fwd = series(weekly), fwdGrid = series(S.charts.price.Price.filter(([d]) => d <= ASOF).filter((_, i) => i % 5 === 0));
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, FROM), OWNL = stat(fwd, LISTED), OWN12 = stat(fwd, R12), OWNG = stat(fwdGrid, FROM);
const FM = forwardMedian(SYM, M, { from: FROM }); // house function (every 5th week), for the record
const byFY = fy => stat(fwd, `${fy - 2}-10-01`, `${fy - 1}-09-30`); // dates whose forward year is fy
const fwdNow = price / F.eps[1], fy28Now = price / F.eps[2], fy26Now = price / F.eps[0];
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E (EV/EBITDA) at the 30-Sep close vs their own medians over a window (sector-factor.js method)
const SET = EE_SET, ALL = [...SET, ...Object.keys(EE_EXCLUDED).filter(s => s !== SYM)];
const PEERS = peersAsOf([SYM, ...ALL], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const scr = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const SER = { pe: ['pe', 'Price to Earning', 'pe'], ev: ['evEbitda', 'EV Multiple', 'evEbitda'] };
const medFrom = (sym, from, m = 'pe') => { const v = (scr(sym).charts?.[SER[m][0]]?.[SER[m][1]] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = (from, m = 'pe') => Object.fromEntries(ALL.map(s => { const md = medFrom(s, from, m), cur = P[s]?.[SER[m][2]]; return [s, cur && md ? (cur / md - 1) * 100 : null]; }));
const drW = mvF(FROM), drL = mvF(LISTED), dr12 = mvF(R12), dr5 = mvF(FIVE), evW = mvF(FROM, 'ev');
const medW = Object.fromEntries(ALL.map(s => [s, medFrom(s, FROM)])), med5 = Object.fromEntries(ALL.map(s => [s, medFrom(s, FIVE)]));
const setMed = dr => qmed(SET.map(s => dr[s]));
const sector = setMed(drW), sectorL = setMed(drL), sector12 = setMed(dr12), sector5 = setMed(dr5), sectorEv = setMed(evW);
const subsets = { electrical: qmed(EE_ELECTRICAL.map(s => drW[s])), capgoods: qmed(SET.filter(s => !EE_ELECTRICAL.includes(s)).map(s => drW[s])), withExcl: qmed(ALL.filter(s => s !== 'ABB').map(s => drW[s])), td: qmed(['POWERINDIA', 'GVT&D', 'CGPOWER'].map(s => drW[s])) };
const k = 1 + sector / 100, kEv = 1 + sectorEv / 100;
const shortName = s => ({ ENRIN: 'Siemens Energy India', CGPOWER: 'CG Power', THERMAX: 'Thermax', LT: 'Larsen & Toubro', CUMMINSIND: 'Cummins India', KPIL: 'Kalpataru Projects', TRITURBINE: 'Triveni Turbine', ABB: 'ABB India', SIEMENS: 'Siemens', POWERINDIA: 'Hitachi Energy India', 'GVT&D': 'GE Vernova T&D', SCHNEIDER: 'Schneider Electric Infra', BHEL: 'BHEL', KEC: 'KEC International' }[s] || s);

Object.assign(module.exports, { SYM, ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, LISTED, FROM, R12, FIVE, n0, n1, n2, pc, pc1, rup, half, medOf, qmed, sd, SA, SQ, QL, EH, yr, A25, Q3, FY25, b, price, shares, mcap,
  EE_SET, EE_ELECTRICAL, EE_EXCLUDED, BL, YRS, blSum, fyOf, epsBy, weekly, fwd, fwdGrid, stat, OWN, OWNL, OWN12, OWNG, FM, byFY, fwdNow, fy28Now, fy26Now, trailEps, trailPe,
  SET, ALL, PEERS, P, medFrom, drW, drL, dr12, dr5, evW, medW, med5, sector, sectorL, sector12, sector5, sectorEv, subsets, k, kEv, shortName });
Object.assign(module.exports, require('./ENRIN.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('OWN', OWN, 'listing', OWNL.med, 'r12', OWN12.med, 'grid', OWNG.med, 'house', FM.median, FM.troughYears, 'byFY', [2026, 2027].map(y => `FY${y - 2000}:${byFY(y).med}`).join(' '));
  console.log('fy26', n1(fy26Now), 'fwd27', n1(fwdNow), 'fy28', n1(fy28Now), 'trail', n1(trailPe), n2(trailEps));
  console.log('drW', JSON.stringify(Object.fromEntries(Object.entries(drW).map(([s, v]) => [s, v && +v.toFixed(1)]))), 'sector', sector.toFixed(2), 'L', sectorL.toFixed(2), '12', sector12.toFixed(2), '5y', sector5.toFixed(2), 'ev', sectorEv.toFixed(2), JSON.stringify(subsets));
  console.log('MULT', X.MULT, 'ALT', JSON.stringify(X.ALT), 'altTp', JSON.stringify(X.altTp), 'EV', X.EVS.med, X.evMULT, 'eps28', X.epsT, 'tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'medTp', X.medTp);
}
