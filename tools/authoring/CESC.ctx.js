// CESC initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
//
// ===== METHOD ======================================================================================================
// Primary: sum of the parts, as all three brokers whose method we could read (PL, I-Sec, HDFC Securities).
//   Part 1 (Kolkata licence, Haldia/Dhariwal/Crescent, Noida, Chandigarh, franchises): P/B on Sep-28E owners' book less the
//     renewables' share of it (RE book at Sep-27E). No part has a listed history of its own, so the multiple is CESC's own
//     one-year-forward P/B median since Apr-2021 × the nine other Power names' five-year P/B move on exact book.
//   Part 2 (renewables, Purvah + the ReNew SPVs, 100%): Sep-28E EBITDA × CESC's own forward EV/EBITDA median × the
//     peers' EV/EBITDA move; less project net debt at Sep-27E; plus projects that earn nothing in Sep-28E at cost
//     (TORNTPOWER precedent); less Purvah minorities at Mar-26 book. Noida/Crescent minorities are already out of book.
//   Cross-checks: P/E and DCF (never blended). Sensitivities: post-break window, street multiples, WIP at cost, etc.
// =================================================================================================================
const fs = require('fs');
const path = require('path');
const X = require('./CESC.mult');
const { reSchedule } = require('./CESC.build');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CESC', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const { M, MULT, HPB, HPB_RR, HPB_L6, HPB_PRE, HPE, HPE_EX, HPE_DISC, OWN, OWNRR, FAC, PB5, PBRR, PBL6, MV5, MVRR, SET, SH: shares, half, p05, medI } = X;
const AS = rd('assumptions.json');
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, SC = M.forecast.scenarios, Q = M.quarterly;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', price = X.closes.CESC;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const SA = SG.annual, yr = fy => SA.find(a => a.fy === fy), A26 = yr('FY26'), QS = SG.quarterly;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const ia = fy => A.labels.indexOf(fy);
const mcap = price * shares;

// 1) Builds: renewables schedule, cluster EBITDA (company basis, incl. other and regulatory income)
const RS = reSchedule(AS), RB = AS.reBuild, CB = AS.capexBuild, CLB = AS.clusterBuild, OB = AS.oiBuild, FB = AS.finBuild;
const segEb = k => F.seg[k].adjEbitda, clusters = F.years.map((_, i) => ['kol', 'gen', 'dist', 're'].reduce((s, k) => s + segEb(k)[i], 0));
RS.rows.forEach((r, i) => { if (Math.abs(F.seg.re.adjEbitda[i] / r.eb - 1) > 0.01) throw new Error(`CESC reBuild check ${F.years[i]}: model ${n0(F.seg.re.adjEbitda[i])} vs build ${n0(r.eb)}`); });

// 2) SOTP outputs and sensitivities
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
const part = re => SP.find(p => re.test(p.name)) || { value: 0, perShare: 0, metric: 0 };
const pPb = part(/^Kolkata/), pRe = part(/^Renewables/), pNd = part(/project net debt/), pIdle = part(/earn nothing/), pNci = part(/minorities/);
const bookSep = sep(F.netWorth), reBook = RS.sep27.grp, coreSep = bookSep - reBook, reSep = sep(F.seg.re.adjEbitda), ndSep = -pNd.value;
const reEq = pRe.value + pNd.value + pIdle.value + pNci.value; // renewables equity at our value
const sotpRaw = SP.reduce((s, p) => s + p.value, 0) / shares;
const at = d => sotpRaw + d / shares; // per-share value after a change of d ₹ cr
const wipPart = RS.cwSep27 - RS.idleSep27; // work in progress at Sep-27E on projects that earn part of Sep-28E
const pbRow = (k, med, f) => [k, `${n2(med)}x × ${(1 + f / 100).toFixed(3)} → ${p05(med * (1 + f / 100))}x`, at((p05(med * (1 + f / 100)) - MULT.pb.base) * coreSep)];
const SENS = [
  pbRow('P/B window after the re-rating (from 1-Jan-2024) × the peers\' same-window P/B move (FLAG: 1-Dec rule)', HPB_RR.med, FAC.pbRR),
  pbRow('P/B: last six months only (from 1-Apr-2026) × same-window move (not the rule)', HPB_L6.med, PBL6.f),
  pbRow('P/B: no sector adjustment (not the rule)', HPB.med, 0),
  pbRow('P/B: before the re-rating only, Apr-2021 to Dec-2023 (not the rule)', HPB_PRE.med, FAC.pb),
  ...[[8.5, 'ICICI Securities'], [10, 'Prabhudas Lilladher'], [13, 'HDFC Securities']].map(([x, who]) => [`Renewables at ${who}${/s$/.test(who) ? "'" : "'s"} ${x}x (on our Sep-28E EBITDA)`, `${x}x vs ${MULT.ev.base}x`, at((x - MULT.ev.base) * reSep)]),
  [`All renewables work in progress at Sep-27E at cost, not only projects that earn nothing in Sep-28E (+₹${n0(wipPart)} cr on the Noida hybrid, REMCL and SECI wind)`, `+₹${n0(wipPart)} cr`, at(wipPart)],
  [`Renewables' share of book taken out at 1x instead of P/B (the street does not split it)`, `+${n2(MULT.pb.base - 1)} × ₹${n0(reBook)} cr`, at((MULT.pb.base - 1) * reBook)],
  [`Renewables' share of book at Sep-28E instead of Sep-27E (NLCINDIA convention)`, `−${MULT.pb.base} × ₹${n0(RS.sep28.grp - reBook)} cr`, at(-MULT.pb.base * (RS.sep28.grp - reBook))],
  ['Regulatory assets added again at 1x on top of book (as PL does: ₹23 a share)', '+₹23 / share', sotpRaw + 23],
  ['Whole company on P/B (no renewables split)', `${MULT.pb.base}x Sep-28E BVPS ₹${n2(sep(F.bvps))}`, MULT.pb.base * sep(F.bvps)],
];
const PEV = [
  ['P/E on reported EPS (cross-check in the table)', HPE.med, MULT.pe.base],
  ['P/E before Screener\'s "exceptional" items (₹13-68 cr a year)', HPE_EX.med, half(HPE_EX.med * (1 + FAC.pe / 100))],
  ['P/E with FY26\'s ₹576 cr regulatory discounting charge added back (after tax)', HPE_DISC.med, half(HPE_DISC.med * (1 + FAC.pe / 100))],
  ['P/E after the re-rating (from 1-Jan-2024) × peers\' same-window P/E move', X.HPE_RR.med, half(X.HPE_RR.med * (1 + FAC.peRR / 100))],
].map(([k, med, m]) => ({ k, med, m, tp: m * sep(F.eps) }));
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));

// 3) Street, peers, balance-sheet path
const ST = D.street.brokers, medTp = medI(ST.map(s => s.tp)), RD3 = ST.filter(s => s.eps);
const PL = ST.find(s => /Lilladher/.test(s.broker)), IS = ST.find(s => /ICICI/.test(s.broker)), HD = ST.find(s => /HDFC/.test(s.broker));
const PEERS = peersAsOf(SET, ASOF), SELF = peersAsOf(['CESC'], ASOF)[0];
const shortName = s => ({ NTPC: 'NTPC', POWERGRID: 'Power Grid', TATAPOWER: 'Tata Power', JSWENERGY: 'JSW Energy', NHPC: 'NHPC', TORNTPOWER: 'Torrent Power', NLCINDIA: 'NLC India', SJVN: 'SJVN', CESC: 'CESC', NAVA: 'Nava' }[s] || s);
const fwdPe = price / F.eps[1], fwdPb = price / F.bvps[1], trailPb = price / A.bvps[ia('FY26')];
const nd = F.treasury.map(t => Math.round(-t)), ndEb = nd.map((x, i) => x / F.ebitda[i]);
const streetEb = F.years.map((_, i) => F.ebitda[i] + OB.regulatory[i] - CLB.depInt[i]); // brokers' basis: incl. regulatory income, after deposit interest

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, Q, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, half, p05, medI, SA, yr, A26, QS, sep, ia, price, shares, mcap,
  RS, RB, CB, CLB, OB, FB, segEb, clusters, BM, mv, SP, pPb, pRe, pNd, pIdle, pNci, bookSep, reBook, coreSep, reSep, ndSep, reEq, sotpRaw, wipPart, at, SENS, PEV, rating, buyBelow, sellAbove,
  ST, medTp, RD3, PL, IS, HD, SET, PEERS, SELF, shortName, fwdPe, fwdPb, trailPb, nd, ndEb, streetEb, X, MULT, HPB, HPB_RR, HPE, OWN, OWNRR, FAC, PB5, PBRR, MV5, MVRR };
