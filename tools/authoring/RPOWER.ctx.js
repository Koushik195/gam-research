// Reliance Power initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
//
// ===== METHOD =======================================================================================================
// No broker had a current fundamental note on 30-Sep-2026 (last ones 2017-2018), so the method is GAM's house method for
// private power producers (ADANIPOWER, NAVA): EV/EBITDA on Sep-28E (½ FY28E + ½ FY29E) operating EBITDA, less net debt at
// Sep-27E, as a one-part SOTP. Multiple (RPOWER.mult.js, written by RPOWER.val.js): own one-year-forward EV/EBITDA since
// 1-Apr-2021 (FY24 trough excluded) × the ten Power names' five-year EV/EBITDA move (−0.75%; RPOWER is outside the
// settled set). Turnaround rule not applicable (EBITDA never near zero). Regime breaks (1-Dec decision): the rule as written
// is the base; post-Apr-2024 (VIPL exit, deleveraging) and the last 12 months (since the CFO's arrest, Oct-2025) are
// flagged sensitivity rows and the cover states the value we would underwrite (HAVELLS/KEC pattern).
// Cross-checks: P/B on Sep-28E book and DCF (never blended). P/E is not used (losses in most of the window).
// =================================================================================================================
const fs = require('fs');
const path = require('path');
const X = require('./RPOWER.mult');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'RPOWER', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AS = rd('assumptions.json');
const { M, S, MULT, OWN, OWNALL, OWNPOST, FAC, PBMULT, PBOWN, half, medI, price, shares, evAll, evByFy, troughFys, MV5, P, SET, fwdEvNow, fwdEv27, netDebt26 } = X;
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, SC = M.forecast.scenarios, Q = M.quarterly;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const SA = SG.annual, yr = fy => SA.find(a => a.fy === fy), A26 = yr('FY26'), QS = SG.quarterly;
const sep = a => (a[1] + a[2]) / 2;
const ia = fy => A.labels.indexOf(fy);
const mcap = price * shares;

// 1) Fleet build vs the model
const PB = AS.powerBuild;
const bld = F.years.map((y, i) => ({ y, mu: PB.mu[i], rpk: PB.revPerKwh[i], rev: PB.mu[i] * PB.revPerKwh[i] / 10, mRev: F.seg.power.revenue[i], eb: F.seg.power.adjEbitda[i], epk: F.seg.power.adjEbitda[i] * 10 / PB.mu[i] }));
bld.forEach(r => { if (Math.abs(r.mRev / r.rev - 1) > 0.002) throw new Error(`RPOWER build check failed ${r.y}: model ${n0(r.mRev)} vs build ${n0(r.rev)}`); });
if (Math.abs(F.shares - 413.5771) > 0.05) throw new Error(`RPOWER shares ${F.shares} ≠ 413.58 cr: check RPOWER.patch.js`);

// 2) Valuation outputs
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
const ebSep = sep(F.ebitda), ndSep = -(SP.find(p => /net debt/i.test(p.name))?.value || 0);
const tpAt = (x, adj = 0) => (x * ebSep - ndSep + adj) / shares;
const impliedX = (mcap + ndSep) / ebSep;
const OVERDUE_INT = 980.59; // ₹ cr overdue interest at Mar-26 (AR FY26 note 34), outside Screener borrowings
const SMPL_DEBT = 1750.06, RSTEPL_DEBT = 1815.18;
const ms = (from, f) => { const v = evAll.filter(r => r.d >= from && !r.t).map(r => r.m); return { med: X.pct(v, 0.5), n: v.length, f }; };
const mvFrom = from => medI(SET.map(s => { const md = medI((JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8')).charts.evEbitda['EV Multiple']).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1])); return +((P[s].evEbitda / md - 1) * 100).toFixed(1); }));
const W23 = ms('2023-04-01', mvFrom('2023-04-01')), W24 = ms('2024-04-01', FAC.evPost), W12 = ms('2025-10-01', mvFrom('2025-10-01'));
const row = (label, med, f, flag = '') => { const mult = half(med * (1 + f / 100)); return { label, med, f, mult, tp: tpAt(mult), flag }; };
const SENS = [
  row('Base: own median since Apr-2021 (FY24 trough out) × five-year move of the ten Power names', OWN.med, FAC.ev),
  row('Since Apr-2021 with the FY24 trough year left in', OWNALL.med, FAC.ev),
  row('Since Apr-2023 (after the trough) × same-window move', W23.med, W23.f),
  row('REGIME BREAK: since Apr-2024 (VIPL gone, deleveraging) × same-window move', W24.med, W24.f, 'flag'),
  row('REGIME BREAK: last 12 months (since the CFO arrest, Oct-2025) × same-window move', W12.med, W12.f, 'flag'),
  row('Own median since Apr-2021, no sector move', OWN.med, 0),
];
const UNDER = SENS[4];
const SENS2 = [
  ['Add overdue interest at Mar-26 to net debt (₹981 cr, outside Screener borrowings)', `${MULT.base}x`, tpAt(MULT.base, -OVERDUE_INT)],
  ['Samalkot (US$185 mn, guaranteed) and CSP (₹1,815 cr) loans settled at 50 paise', `${MULT.base}x`, tpAt(MULT.base, 0.5 * (SMPL_DEBT + RSTEPL_DEBT))],
  ['Today\'s multiple on Sep-28E EBITDA (what the price implies)', `${n1(impliedX)}x`, price],
];
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const underRating = ratingFor((Math.round(UNDER.tp) / price - 1) * 100);

// 3) Peers and misc
const PEERS = peersAsOf(SET, ASOF), SELF = peersAsOf(['RPOWER'], ASOF)[0];
const shortName = s => ({ NTPC: 'NTPC', POWERGRID: 'Power Grid', TATAPOWER: 'Tata Power', JSWENERGY: 'JSW Energy', NHPC: 'NHPC', TORNTPOWER: 'Torrent Power', NLCINDIA: 'NLC India', SJVN: 'SJVN', CESC: 'CESC', NAVA: 'Nava' }[s] || s);
const ndF = F.treasury.map(t => Math.round(-t)), ndEb = ndF.map((x, i) => x / F.ebitda[i]);
const pxOn = d => (S.charts.price.Price.find(([x]) => x >= d) || [])[1];
const px = { y1: pxOn('2025-09-26'), cfo: pxOn('2025-10-10'), hi: Math.max(...S.charts.price.Price.filter(([d]) => d >= '2025-09-30' && d <= ASOF).map(x => x[1])) };

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, Q, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, half, medI, SA, yr, A26, QS, sep, ia, price, shares, mcap,
  PB, bld, BM, mv, SP, ebSep, ndSep, tpAt, impliedX, OVERDUE_INT, SMPL_DEBT, RSTEPL_DEBT, SENS, SENS2, UNDER, underRating, W23, W24, W12,
  rating, buyBelow, sellAbove, PEERS, SELF, SET, shortName, ndF, ndEb, px, X, MULT, OWN, OWNALL, OWNPOST, FAC, PBMULT, PBOWN, evAll, evByFy, troughFys, MV5, fwdEvNow, fwdEv27, netDebt26 };

if (require.main === module) {
  console.log('TP', V.tp, 'upside', n1(V.upside), rating, 'buy<', buyBelow, 'sell>', sellAbove, '| implied x', n2(impliedX), 'ebSep', n0(ebSep), 'ndSep', n0(ndSep));
  SENS.forEach(s => console.log(s.label, n2(s.med), s.f, s.mult, n1(s.tp)));
  SENS2.forEach(s => console.log(s[0], s[1], n1(s[2])));
  console.log('under', UNDER.mult, n1(UNDER.tp), underRating, 'pb', n1(mv('pb').value), 'dcf', n1(mv('dcf').value), 'px', JSON.stringify(px), 'bld', bld.map(b => n2(b.epk)).join('/'));
}
