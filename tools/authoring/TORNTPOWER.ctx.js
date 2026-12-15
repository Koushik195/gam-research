// Torrent Power initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
//
// ===== METHOD ======================================================================================================
// Primary: sum of the parts, as four of five brokers (MOSL, Elara, Geojit, JM; Jefferies uses one EV/EBITDA multiple).
//   Parts = the three reported segments (Generation incl. Nabha, T&D, Renewables) on Sep-28E PBDIT, less the unallocated
//   line (corporate cost and the other income inside segment results), each × one multiple: no part has a listed
//   history of its own, so each takes Torrent's own one-year-forward EV/EBITDA median since Apr-2021 × the sector factor
//   (0.00%); less net debt at Sep-27E and minorities at book; plus Raigad PSP and Anuppur at cost. Multiple and factor
//   in TORNTPOWER.mult.js; written into assumptions.json by TORNTPOWER.val.js. Cross-checks: P/E and DCF (never blended).
//   Sensitivity rows: house points (every 5th close), post-re-rating window, P/B on exact book, street multiples, no
//   PSP/Anuppur, reported EPS.
// =================================================================================================================
const fs = require('fs');
const path = require('path');
const X = require('./TORNTPOWER.mult');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const { cwipAt } = require('./TORNTPOWER.val');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TORNTPOWER', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const { M, AS, S, CL, MULT, OWN, OWNRR, OWNHP, FAC, PEMULT, PEOWN, PEREP, PBOWN, FACPB, PBMULT, half, p05, medI, price, shares } = X;
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, SC = M.forecast.scenarios, Q = M.quarterly;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const SA = SG.annual, yr = fy => SA.find(a => a.fy === fy), A26 = yr('FY26'), QS = SG.quarterly;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const ia = fy => A.labels.indexOf(fy);
const mcap = price * shares;

// 1) Builds vs the model (generation = existing fleet + Nabha; renewables = existing + new MWp)
const G = AS.genBuild, RB = AS.reBuild;
const gen = F.years.map((y, i) => { const nab = G.nabhaRevAnnual[i] * G.nabhaShare[i], nabE = G.nabhaEbAnnual[i] * G.nabhaShare[i];
  return { y, exRev: G.exRev[i], exEb: G.exEb[i], nab, nabE, rev: G.exRev[i] + nab, eb: G.exEb[i] + nabE, ext: G.exRev[i] * G.exExtPct[i] / 100 + nab }; });
gen.forEach((r, i) => { const s = F.seg.gen; if (Math.abs(s.driver[i] / r.rev - 1) > 0.002 || Math.abs(s.adjEbitda[i] / r.eb - 1) > 0.002 || Math.abs(s.revenue[i] / r.ext - 1) > 0.002) throw new Error(`TORNTPOWER genBuild check failed ${r.y}: driver ${n0(s.driver[i])} vs ${n0(r.rev)}, EBITDA ${n0(s.adjEbitda[i])} vs ${n0(r.eb)}`); });
const reb = F.years.map((y, i) => ({ y, mwp: RB.mwpEnd[i], add: RB.adds[i], rev: RB.revExisting + RB.avgNewMwp[i] * RB.revNewPerMwp, mRev: F.seg.re.driver[i], mEb: F.seg.re.adjEbitda[i] }));
reb.forEach(r => { if (Math.abs(r.mRev / r.rev - 1) > 0.006) throw new Error(`TORNTPOWER reBuild check failed ${r.y}: model ${n0(r.mRev)} vs build ${n0(r.rev)}`); });
const CB = AS.capexBuild, CW = cwipAt(CB), NCI = 633;

// 2) SOTP outputs and sensitivities
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), SP = (V.sotp || {}).parts || [];
const ebSep = sep(F.ebitda), ndSep = -(SP.find(p => /net debt/i.test(p.name))?.value || 0);
const segSep = k => sep(F.seg[k].adjEbitda), unSep = sep(F.unalloc);
const tpAt = (x, cw = CW.total) => (x * ebSep - ndSep + cw - NCI) / shares;
const SENS = [
  ['Own median since Apr-2021, all weekly closes (base)', OWN.med, FAC.ev],
  ['Own median since Apr-2021 on every 5th weekly close (forwardSeries points)', OWNHP.med, FAC.ev],
  ['Since Apr-2024 (after the 2023-24 re-rating) × peers\' same-window move', OWNRR.med, FAC.evRR],
  ['Own median since Apr-2021, no peer move', OWN.med, 0],
].map(([label, med, f]) => ({ label, med, f, mult: half(med * (1 + f / 100)), tp: tpAt(half(med * (1 + f / 100))) }));
const geo = { gen: 7, td: 9, re: 12 };
const geoTp = (segSep('gen') * geo.gen + segSep('td') * geo.td + segSep('re') * geo.re + unSep * 9 - ndSep + CW.total - NCI) / shares;
const STREETX = [{ x: 15, who: 'Jefferies 15x Sep-28E', tp: tpAt(15) }];
const pbTp = PBMULT * sep(F.bvps), peRepTp = half(PEREP.med * (1 + FAC.pe / 100)) * sep(F.eps);
const noCwTp = tpAt(MULT.base, 0);
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));

// 3) Street, peers
const ST = D.street.brokers, medTp = medI(ST.map(s => s.tp));
const MO = ST.find(s => s.broker === 'Motilal Oswal'), EL = ST.find(s => /Elara/.test(s.broker));
const SET = X.SET, PEERS = peersAsOf(SET, ASOF), SELF = peersAsOf(['TORNTPOWER'], ASOF)[0];
const shortName = s => ({ NTPC: 'NTPC', POWERGRID: 'Power Grid', TATAPOWER: 'Tata Power', JSWENERGY: 'JSW Energy', NHPC: 'NHPC', TORNTPOWER: 'Torrent Power', NLCINDIA: 'NLC India', SJVN: 'SJVN', CESC: 'CESC', NAVA: 'Nava' }[s] || s);
const fwdPe = price / F.eps[1], nd = F.treasury.map(t => Math.round(-t)), ndEb = nd.map((x, i) => x / F.ebitda[i]);

module.exports = { ROOT, RD, C, D, SG, M, S, CL, F, V, A, AS, SC, Q, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, half, p05, medI, SA, yr, A26, QS, sep, ia, price, shares, mcap,
  G, RB, gen, reb, CB, CW, NCI, BM, mv, SP, ebSep, ndSep, segSep, unSep, tpAt, SENS, geo, geoTp, STREETX, pbTp, peRepTp, noCwTp, rating, buyBelow, sellAbove,
  ST, medTp, MO, EL, SET, PEERS, SELF, shortName, fwdPe, nd, ndEb, X, MULT, OWN, OWNRR, OWNHP, FAC, PEMULT, PEOWN, PEREP, PBOWN, FACPB, PBMULT };
