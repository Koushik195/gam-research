// Siemens Ltd initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis; March years, see SIEMENS.patch.js).
// PEER SET: the electrical-equipment / capital-goods set written by BHEL at the top of BHEL.ctx.js (05-Dec-2026): CGPOWER, THERMAX,
// LT, CUMMINSIND, KPIL, TRITURBINE. Siemens is not in it, so all six are used. Read from BHEL.ctx.js's text and checked.
// OWN MULTIPLE (PLAYBOOK §4 "from listing / demerger if later"; §7c same-window rule): the Energy business was demerged into Siemens
// Energy India (ex-date 7-Apr-2025, 1:1). Before that date the share price carried Energy; Screener has back-adjusted the PRICE for
// the demerger but not the EPS (Sep-years include Energy), and no ex-Energy EPS exists before FY24, so no like-for-like five-year
// history can be built (pro-forma is not possible). Regime-break decision: the own window starts at the demerger ex-date,
// 7-Apr-2025, and pairs with the peers' move over the same window. One-year-forward EPS on the March basis (house fyOf): dates in
// Apr-25..Mar-26 use FY27E, dates from Apr-26 use FY28E (our estimates; FY27E excludes the ~Rs1,800 cr LVM gain). All weekly closes
// (short window). Sensitivities: since the ENRIN listing, last 12 months, house 5-weekly grid, Screener's trailing P/E (distorted).
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SIEMENS', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SIEMENS.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'SIEMENS', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', DEMERGER = '2025-04-07', LISTING = '2025-06-19', R12 = '2025-10-01', FROM = '2021-04-01', FIVE = '2021-09-30';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const qmed = a => { const s = [...a].filter(x => x != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const sd = d => { const [y, m, dd] = d.split('-'); return `${dd ? +dd + '-' : ''}${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), yr = fy => SA.find(a => a.fy === fy);
const A26 = yr('FY26'), Q1 = C.q1fy27, b = A.labels.length - 1;
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E

// 0) Peer set must match BHEL.ctx.js
const EE_SET = ['CGPOWER', 'THERMAX', 'LT', 'CUMMINSIND', 'KPIL', 'TRITURBINE'], EE_ELECTRICAL = ['CGPOWER', 'THERMAX'];
const bhelTxt = fs.readFileSync(path.join(__dirname, 'BHEL.ctx.js'), 'utf8');
const bhelSet = JSON.parse((bhelTxt.match(/const EE_SET = (\[[^\]]*\])/) || [])[1]?.replace(/'/g, '"') || '[]');
if (bhelSet.join() !== EE_SET.join()) throw new Error(`SIEMENS: peer set differs from BHEL.ctx.js: ${bhelSet}`);
const EE_EXCLUDED = { ABB: 'Screener P/E series broken before Dec-2025: no five-year median', POWERINDIA: 'trough-distorted (FY23 EPS ₹22 vs ₹48)', 'GVT&D': 'losses in FY22-23', SCHNEIDER: 'FY21 loss; P/E up to 207x', BHEL: 'loss/trough-distorted', KEC: 'trough-distorted', ENRIN: 'listed Jun-2025 (the demerged Energy business)' };

// 1) Segment build must sum to model revenue; FY26 base must match segments.json and the patched P&L
const SEGK = AS.segments.map(s => s.key), segRev = (k, i) => F.seg[k].revenue[i], segE = (k, i) => F.seg[k].adjEbitda[i];
F.years.forEach((y, i) => { const t = SEGK.reduce((s, k) => s + segRev(k, i), 0); if (Math.abs(t / F.sales[i] - 1) > 0.002) throw new Error(`SIEMENS segments ${y}`); });
if (Math.abs(A26.siRev + A26.moRev + A26.diRev + A26.otRev + A26.elim - A.sales[b]) > 1) throw new Error('SIEMENS FY26 segment sum');
if (A.labels[b] !== 'FY26' || Math.abs(A.sales[b] - 17457) > 1) throw new Error('SIEMENS: FY26 base is not the 12-month Apr-25..Mar-26 build');

// 2) Own one-year-forward P/E since the demerger (all weekly closes + the 30-Sep close)
const GAIN_PBT = 2108, GAIN_TAX = 308, GAIN_AT = GAIN_PBT - GAIN_TAX; // LVM sale, Q1FY27 (segment results; Screener exceptional after tax)
const eps27rec = (F.pbt[0] - GAIN_PBT) * (1 - AS.taxRate[1] / 100) / shares; // FY27E EPS without the LVM gain (recurring tax rate)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsFwd = { 2027: eps27rec, 2028: F.eps[1], 2029: F.eps[2] };
const weekly = [...S.charts.price.Price.filter(([d]) => d < ASOF), [ASOF, price]];
const series = pts => pts.filter(([d]) => d >= DEMERGER).map(([d, p]) => [d, Math.round(p / epsFwd[fyOf(d)] * 10) / 10]);
const fwd = series(weekly), fwdGrid = series(S.charts.price.Price.filter(([d]) => d <= ASOF).filter((_, i) => i % 5 === 0));
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, DEMERGER), OWNL = stat(fwd, LISTING), OWN12 = stat(fwd, R12), OWNG = stat(fwdGrid, DEMERGER);
const byFY = fy => stat(fwd, `${fy - 2}-04-01`, `${fy - 1}-03-31`); // dates whose forward year is fy
const fwd27 = price / eps27rec, fwdNow = price / F.eps[1], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E (EV/EBITDA) at the 30-Sep close vs their own medians over a window (sector-factor.js method)
const SET = EE_SET, EXCL = Object.keys(EE_EXCLUDED), ALL = [...SET, ...EXCL];
const PEERS = peersAsOf(['SIEMENS', ...ALL], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const scr = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const SER = { pe: ['pe', 'Price to Earning', 'pe'], ev: ['evEbitda', 'EV Multiple', 'evEbitda'] };
const medFrom = (sym, from, m = 'pe') => { const v = (scr(sym).charts?.[SER[m][0]]?.[SER[m][1]] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = (from, m = 'pe') => Object.fromEntries(['SIEMENS', ...ALL].map(s => { const md = medFrom(s, from, m), cur = P[s]?.[SER[m][2]]; return [s, cur && md ? (cur / md - 1) * 100 : null]; }));
const drD = mvF(DEMERGER), dr5 = mvF(FIVE), drL = mvF(LISTING), dr12 = mvF(R12), evD = mvF(DEMERGER, 'ev');
const medD = Object.fromEntries(['SIEMENS', ...ALL].map(s => [s, medFrom(s, DEMERGER)])), med5 = Object.fromEntries(['SIEMENS', ...ALL].map(s => [s, medFrom(s, FIVE)]));
const sector = qmed(SET.map(s => drD[s])), sector5 = qmed(SET.map(s => dr5[s])), sectorL = qmed(SET.map(s => drL[s])), sector12 = qmed(SET.map(s => dr12[s])), sectorEv = qmed(SET.map(s => evD[s]));
const subsets = { electrical: qmed(EE_ELECTRICAL.map(s => drD[s])), capgoods: qmed(SET.filter(s => !EE_ELECTRICAL.includes(s)).map(s => drD[s])), withExcl: qmed(ALL.filter(s => s !== 'ABB').map(s => drD[s])) };
const k = 1 + sector / 100;
const shortName = s => ({ SIEMENS: 'Siemens', CGPOWER: 'CG Power', THERMAX: 'Thermax', LT: 'Larsen & Toubro', CUMMINSIND: 'Cummins India', KPIL: 'Kalpataru Projects', TRITURBINE: 'Triveni Turbine', ABB: 'ABB India', POWERINDIA: 'Hitachi Energy India', 'GVT&D': 'GE Vernova T&D', SCHNEIDER: 'Schneider Electric Infra', BHEL: 'BHEL', KEC: 'KEC International', ENRIN: 'Siemens Energy India' }[s] || s);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, DEMERGER, LISTING, R12, FROM, FIVE, n0, n1, n2, pc, pc1, half, medOf, qmed, sd, SA, SQ, QL, yr, A26, Q1, b, price, shares, mcap, sep,
  EE_SET, EE_ELECTRICAL, EE_EXCLUDED, SEGK, segRev, segE, GAIN_PBT, GAIN_TAX, GAIN_AT, eps27rec, fyOf, epsFwd, weekly, fwd, fwdGrid, stat, OWN, OWNL, OWN12, OWNG, byFY, fwd27, fwdNow, sepNow, trailEps, trailPe,
  SET, EXCL, ALL, PEERS, P, medFrom, drD, dr5, drL, dr12, evD, medD, med5, sector, sector5, sectorL, sector12, sectorEv, subsets, k, shortName };
Object.assign(module.exports, require('./SIEMENS.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('OWN', OWN, 'listing', OWNL.med, 'r12', OWN12.med, 'grid', OWNG.med, 'byFY', [2027, 2028].map(y => `FY${y - 2000}:${byFY(y).med}`).join(' '));
  console.log('eps27rec', n2(eps27rec), 'fwd27', n1(fwd27), 'fwdNow', n1(fwdNow), 'sepNow', n1(sepNow), 'trail', n1(trailPe), n2(trailEps));
  console.log('drD', JSON.stringify(Object.fromEntries(Object.entries(drD).map(([s, v]) => [s, v && +v.toFixed(1)]))), 'sector', sector.toFixed(2), '5y', sector5.toFixed(2), 'L', sectorL.toFixed(2), '12', sector12.toFixed(2), 'ev', sectorEv.toFixed(2), JSON.stringify(subsets));
  console.log('MULT', X.MULT, 'ALT', JSON.stringify(X.ALT), 'altTp', JSON.stringify(X.altTp), 'EV', X.EVS.med, X.evMULT, 'epsSep', X.epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'medTp', X.medTp, 'scrPe', JSON.stringify(X.SCRPE));
}
