// Jaiprakash Power Ventures initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
//
// ===== METHOD ======================================================================================================
// No broker note since Feb-2015 (Trendlyne), so the method is the house method for private thermal producers (ADANIPOWER,
// NAVA): EV/EBITDA on Sep-28E (½ FY28E + ½ FY29E) operating EBITDA before other income × one derived multiple, less net
// debt at Sep-27E, less the ₹3,805.53 cr 0.01% CCCPs (convert into as many shares as their face value buys at the price
// of the day, so a fixed-rupee claim: deducted like debt, and included in the historical EV the same way), less the
// ₹511 cr NARCL settlement disclosed 19-Sep-2026 (outside our forecasts).
// Multiple (JPPOWER.mult.js): own one-year-forward EV/EBITDA on weekly closes from 1-Apr-2024 (turnaround rule: EPS
// near zero in FY22-FY23, ₹2.05 before exceptional items in FY24) × the ten-name Power set's EV/EBITDA move over the same
// window (JPPOWER is outside the set: P/E up to 227x, PLAYBOOK §7c). Since-Apr-2021 × five-year move is a sensitivity row.
// Contingent claims (lenders' recompense ₹5,697 cr, AP sand notices ₹8,573 cr) are not provided in the accounts and not in
// the base; their per-share weight is shown as sensitivity rows and drives the honest summary.
// =================================================================================================================
const fs = require('fs');
const path = require('path');
const X = require('./JPPOWER.mult');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'JPPOWER', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const { M, F, OWN, OWN21, PEOWN, PEOWN21, FAC, k, MULT, PEMULT, MULT21, EVMV, EVMV5, PEMV, PEMV5, SET, PEERS, evRows, evRows21, evByFy, peTroughs, half, medI, price, shares, CCCP, BS } = X;
const V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, Q = M.quarterly;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const SA = SG.annual, yr = fy => SA.find(a => a.fy === fy), QS = SG.quarterly, Q1 = QS[QS.length - 1];
const sep = a => (a[1] + a[2]) / 2;
const mcap = price * shares;

// 1) Fleet build vs the model
const PB = AS.powerBuild;
const bld = F.years.map((y, i) => ({ y, mu: PB.salesMu[i], rpk: PB.revPerKwh[i], epk: PB.ebitdaPerKwh[i], rev: PB.salesMu[i] * PB.revPerKwh[i] / 10, eb: PB.salesMu[i] * PB.ebitdaPerKwh[i] / 10, mRev: F.seg.power.revenue[i], mE: F.seg.power.adjEbitda[i] }));
bld.forEach(r => { if (Math.abs(r.mRev / r.rev - 1) > 0.003 || Math.abs(r.mE / r.eb - 1) > 0.003) throw new Error(`JPPOWER build check failed ${r.y}: model ${n0(r.mRev)}/${n0(r.mE)} vs ${n0(r.rev)}/${n0(r.eb)}`); });

// 2) Valuation outputs and sensitivities
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
const part = re => SP.find(p => re.test(p.name)) || {};
const ebSep = sep(F.ebitda), ndSep = -(part(/net debt/i).value || 0), NARCL = 511;
const CT = C.contingent, REC = CT.recompense.amount, SAND = CT.sandDmg.amount, SANDD = CT.sandDmg.demand;
const tpAt = (x, o = {}) => (x * ebSep - ndSep - CCCP - NARCL - (o.rec || 0) - (o.sand || 0) + (o.cccpBack ? CCCP : 0)) / shares;
const compSh = 685.3458827 + 225.7135231; // company's EPS share count (CCCPs at ₹16.86)
const SENS = [
  ['Base: own median since Apr-2024 × same-window peer move', OWN.med, FAC.ev],
  ['Own median since Apr-2021 × five-year peer move', OWN21.med, FAC.ev5],
  ['Own median since Apr-2024, no peer move', OWN.med, 0],
].map(([label, med, mvp]) => ({ label, med, mvp, mult: half(med * (1 + mvp / 100)), tp: tpAt(half(med * (1 + mvp / 100))) }));
const SENS2 = [
  ['Lenders\' recompense claim paid in full', `−₹${n0(REC)} cr`, tpAt(MULT.base, { rec: REC })],
  ['Recompense settled at half the claim', `−₹${n0(REC / 2)} cr`, tpAt(MULT.base, { rec: REC / 2 })],
  ['AP sand demand notices paid (₹3,479 cr issued; show-cause total ₹8,573 cr)', `−₹${n0(SANDD)} cr`, tpAt(MULT.base, { sand: SANDD })],
  ['CCCPs as 225.7 cr extra shares (company EPS basis) instead of a ₹3,806 cr claim', `${n1(compSh)} cr shares`, (MULT.base * ebSep - ndSep - NARCL) / compSh],
];
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp) * 10) / 10, sellAbove = Math.round(sellAt(V.tp) * 10) / 10;

// 3) Current multiples
const q26 = BS[2026], netDebt26 = q26.debt - q26.cash - q26.inv;
const evNow = mcap + netDebt26 + CCCP;
const fwdEv27 = evNow / F.ebitda[0], fwdEvNow = evNow / F.ebitda[1], fwdEvSep = evNow / ebSep, fwdPe = price / F.eps[1];
const shortName = s => ({ NTPC: 'NTPC', POWERGRID: 'Power Grid', TATAPOWER: 'Tata Power', JSWENERGY: 'JSW Energy', NHPC: 'NHPC', TORNTPOWER: 'Torrent Power', NLCINDIA: 'NLC India', SJVN: 'SJVN', CESC: 'CESC', NAVA: 'Nava' }[s] || s);
const APL_PX = 2993.59 / 164.4830118;

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, Q, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, half, medI, SA, yr, QS, Q1, sep, price, shares, mcap,
  PB, bld, BM, mv, SP, part, ebSep, ndSep, NARCL, CT, REC, SAND, SANDD, CCCP, tpAt, compSh, SENS, SENS2, rating, buyBelow, sellAbove,
  netDebt26, evNow, fwdEv27, fwdEvNow, fwdEvSep, fwdPe, shortName, APL_PX,
  OWN, OWN21, PEOWN, PEOWN21, FAC, k, MULT, PEMULT, MULT21, EVMV, EVMV5, PEMV, PEMV5, SET, PEERS, evRows, evRows21, evByFy, peTroughs, BS, X };

if (require.main === module) {
  console.log('TP', V.tp, 'upside', n1(V.upside), rating, 'buy<', buyBelow, 'sell>', sellAbove, '| fwd EV/EBITDA FY28E', n2(fwdEvNow), 'P/E', n1(fwdPe), 'ebSep', n0(ebSep), 'ndSep', n0(ndSep));
  SENS.forEach(s => console.log(s.label, n2(s.med), n2(s.mvp), s.mult, n2(s.tp)));
  SENS2.forEach(s => console.log(s[0], s[1], n2(s[2])));
  console.log('APL px', n2(APL_PX), 'pe', mv('pe').value, 'dcf', mv('dcf').value, SC.bull.tp, SC.bear.tp);
}
