// Nava Ltd initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
//
// ===== METHOD ======================================================================================================
// No broker had a current note on 30-Sep-2026 and none of the older notes discloses a method we could read, so the method
// is GAM's: the house method for private power producers with several businesses (TATAPOWER, JSWENERGY, TORNTPOWER,
// ADANIPOWER): a sum of the parts on EV/EBITDA. Parts: Zambia at 100% (Maamba Phase I + mine, Phase II, solar), India
// power/services/corporate (residual) and ferro alloys on Sep-28E EBITDA, each × one multiple (none has a listed history
// of its own: Nava's own one-year-forward EV/EBITDA median since Apr-2021 × the sector factor −1.50%); avocado and sugar at
// cost; less net debt at Sep-27E; less ZCCM-IH's 35% of Zambia at the same multiple (deducted once). Multiples in
// NAVA.mult.js, written by NAVA.val.js. Cross-checks: P/E and DCF (never blended). Regime break (2023-25 re-rating):
// base on the full window as written (1-Dec decision); the post-Apr-2024 window is a sensitivity row and a flag.
// =================================================================================================================
const fs = require('fs');
const path = require('path');
const X = require('./NAVA.mult');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const VAL = require('./NAVA.val');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NAVA', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), AS = rd('assumptions.json');
const { M, MULT, MULTRR, OWN, OWNRR, FAC, PEMULT, PEOWN, PEREP, PERR, half, medI, price, shares } = X;
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, SC = M.forecast.scenarios, Q = M.quarterly;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const SA = SG.annual, yr = fy => SA.find(a => a.fy === fy), A26 = yr('FY26'), QS = SG.quarterly, qq = q => QS.find(x => x.q === q);
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const ia = fy => A.labels.indexOf(fy);
const mcap = price * shares;

// 1) Builds vs the model
const ZB = AS.zamBuild, zb = ZB.rows;
zb.forEach((r, i) => { const s = F.seg.zam; if (Math.abs(s.driver[i] / r.rev - 1) > 0.002 || Math.abs(s.adjEbitda[i] / r.eb - 1) > 0.002) throw new Error(`NAVA zamBuild check failed ${F.years[i]}: model ${n0(s.adjEbitda[i])} vs build ${n0(r.eb)}`); });
const sumE = F.years.map((_, i) => ['zam', 'inp', 'fap', 'oth'].reduce((s, k) => s + F.seg[k].adjEbitda[i], 0));
sumE.forEach((x, i) => { if (Math.abs(x - F.ebitda[i]) > 1) throw new Error(`NAVA segment sum ${n0(x)} ≠ EBITDA ${n0(F.ebitda[i])}`); });
const CB = AS.capexBuild, TB = AS.taxBuild, IB = AS.interestBuild, OB = AS.oiBuild;

// 2) SOTP outputs and sensitivities
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
const part = re => SP.find(p => re.test(p.name)) || {};
const segSep = k => sep(F.seg[k].adjEbitda);
const zS = segSep('zam'), iS = segSep('inp'), fS = segSep('fap'), ebParts = zS + iS + fS, ebSep = sep(F.ebitda);
const nd = -part(/net debt/i).value, agri = part(/Avocado/).value, nci = -part(/ZCCM/).value;
const ZND = Math.round(VAL.zamNetDebt(ZB.fx)), NCI_BOOK = 2018.8;
const p2Full = ZB.p2.fullRevUsd * ZB.p2.margin / 100 * (ZB.fx[1] + ZB.fx[2]) / 20; // Phase II EBITDA in a full year, ₹ cr
const tpAt = (x, o = {}) => { const z = zS + (o.p2full ? 0.25 * p2Full : 0), ag = o.noAgri ? 0 : agri;
  const mi = o.nciBook ? NCI_BOOK : 0.35 * (z * x - ZND); return (x * (z + iS + fS) - nd + ag - mi) / shares; };
const impliedX = (price * shares + nd - agri - 0.35 * ZND) / (ebParts - 0.35 * zS);
const SENS = [
  { label: 'Own median since Apr-2021, all weekly closes × five-year peer move (base)', med: OWN.med, f: FAC.ev },
  { label: 'Since Apr-2024 (after the re-rating) × peers\' same-window move', med: OWNRR.med, f: FAC.evRR },
  { label: 'Own median since Apr-2021, no peer move', med: OWN.med, f: 0 },
].map(s => ({ ...s, mult: half(s.med * (1 + s.f / 100)), tp: tpAt(half(s.med * (1 + s.f / 100))) }));
const SENS2 = [
  ['Minorities at Mar-26 book (₹2,019 cr) instead of at our multiple', `${MULT.base}x`, tpAt(MULT.base, { nciBook: true })],
  ['Phase II at a full year inside Sep-28E (we have 75%)', `+₹${n0(0.25 * p2Full)} cr of Zambia EBITDA`, tpAt(MULT.base, { p2full: true })],
  ['Avocado and sugar at zero instead of cost', `−₹${n0(agri)} cr`, tpAt(MULT.base, { noAgri: true })],
];
const sepEps = sep(F.eps);
const peRepX = half(PEREP.med * (1 + FAC.pe / 100)), peRRX = half(PERR.med * (1 + FAC.peRR / 100));
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));

// 3) Peers
const SET = X.SET, PEERS = peersAsOf(SET, ASOF), SELF = peersAsOf(['NAVA'], ASOF)[0];
const shortName = s => ({ NTPC: 'NTPC', POWERGRID: 'Power Grid', TATAPOWER: 'Tata Power', JSWENERGY: 'JSW Energy', NHPC: 'NHPC', TORNTPOWER: 'Torrent Power', NLCINDIA: 'NLC India', SJVN: 'SJVN', CESC: 'CESC', NAVA: 'Nava' }[s] || s);
const fwdPe = price / F.eps[1], ndF = F.treasury.map(t => Math.round(-t)), ndEb = ndF.map((x, i) => x / F.ebitda[i]);
const zamShare = fy => yr(fy).zamEb / yr(fy).ebExEcl * 100;

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, Q, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, half, medI, SA, yr, A26, QS, qq, sep, ia, price, shares, mcap,
  ZB, zb, CB, TB, IB, OB, BM, mv, SP, part, segSep, zS, iS, fS, ebParts, ebSep, nd, agri, nci, ZND, NCI_BOOK, p2Full, tpAt, impliedX, SENS, SENS2, sepEps, peRepX, peRRX,
  rating, buyBelow, sellAbove, SET, PEERS, SELF, shortName, fwdPe, ndF, ndEb, zamShare, X, MULT, MULTRR, OWN, OWNRR, FAC, PEMULT, PEOWN, PEREP, PERR };

if (require.main === module) {
  console.log('TP', V.tp, 'upside', n1(V.upside), rating, 'buy<', buyBelow, 'sell>', sellAbove, '| implied x at CMP', n2(impliedX));
  console.log('Sep-28E parts', n0(zS), n0(iS), n0(fS), 'nd', n0(nd), 'agri', n0(agri), 'nci', n0(nci), 'ZND', ZND);
  SENS.forEach(s => console.log(s.label, n2(s.med), s.f, s.mult, n0(s.tp)));
  SENS2.forEach(s => console.log(s[0], s[1], n0(s[2])));
  console.log('P/E rep', peRepX, n0(peRepX * sepEps), 'P/E RR', peRRX, n0(peRRX * sepEps), 'zamShare FY26', n1(zamShare('FY26')));
}
