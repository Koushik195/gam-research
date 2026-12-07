// Lloyds Metals and Energy initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis). Loads the
// research JSONs and the built model, checks the ferrous build (volume x price, volume x EBITDA/t) against the ferrous
// segment, and derives the EV/EBITDA (primary, sum of the parts) and P/E (cross-check) multiples once.
// Method (PLAYBOOK §4/§7c; metals construction as in JSWSTEEL.ctx.js and NMDC.ctx.js; turnaround rule of 24-Nov-2026):
//   Own ONE-YEAR-FORWARD EV/EBITDA on every weekly close. EV = price x shares then (equity capital at the March year-ends,
//   interpolated; face value Rs1) + net debt (borrowings - cash - investments) from the last March balance sheet published
//   by then (results by end-May). EBITDA = next full fiscal year's (realised; our FY27E/FY28E for recent dates).
//   Acquisitions (pro forma, so EV and EBITDA describe the same business): before TEIPL became a subsidiary (1-Jul-2025)
//   forward EBITDA is LMEL standalone (FY26 Rs4,516 cr; our FY27E ferrous); from 1-Jul-2025 it adds TEIPL (FY27E MDO) and
//   EV adds TEIPL's Mar-25 net debt (Rs3,249 cr incl. RPS); from 1-Jan-2026 (Chemaf, Q4FY26) consolidated EBITDA and EV
//   adds the copper companies' net debt (Rs8,073 cr at Mar-26: consolidated less standalone and TEIPL); from 31-May-2026
//   the published Mar-26 consolidated balance sheet. Trough years (forward EBITDA < half the best of the prior three) none.
//   TURNAROUND (PLAYBOOK §7c, FORCEMOT precedent): EBITDA went Rs11 cr (FY21) -> 146 (FY22) -> 814 (FY23) -> 1,729 (FY24)
//   as Surjagarh scaled; the trough rule does not catch an upward break, and the since-2021 median is dragged down by
//   2021-23 prices that did not foresee it. Own window starts at the break: 1-Apr-2023 (after FY23, the first mining-scale
//   year), paired with the peers' EV/EBITDA move against their own medians over the SAME window. Since-2021 = sensitivity.
// Sector move: median of the widened set (mining NMDC, COALINDIA + the JSWSTEEL steel set), LLOYDSME and distorted names
//   (GMDCLTD, JINDALSTEL) excluded. Base = own median x (1 + move); bull = own median if the move is a de-rating; bear =
//   own 25th percentile x (1 + move); nearest half-turn. One multiple for all parts (it is derived on consolidated EBITDA).
// Minorities: outside shareholders' share of each part valued at 100%, net of that part's own net debt (§7c SOTP rule):
//   TEIPL 24.38% x (multiple x MDO EBITDA - Rs5,820 cr TEIPL net debt incl. RPS, Jun-26); copper partners ~51% x
//   (multiple x copper EBITDA - ~Rs7,564 cr copper net debt, Jun-26 residual). P/E cross-check: same window, EPS to owners
//   before exceptional items (Screener "Profit for PE" / shares).
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'LLOYDSME', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'LLOYDSME.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'LLOYDSME', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', POST = '2023-04-01', FROM5 = '2021-04-01', ACQ = '2025-07-01', CHEMAF = '2026-01-01', PUB26 = '2026-05-31';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const b = A.labels.length - 1; // FY26
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const SEG = F.seg, segE = k => SEG[k].adjEbitda, segR = k => SEG[k].revenue;

// 1) Ferrous build vs the ferrous segment
const BL = AS.build, bld = F.years.map((y, i) => {
  const r = { y, ore: BL.oreMt[i] * BL.oreReal[i] / 10, pel: BL.pelletMt[i] * BL.pelletReal[i] / 10, dri: BL.driMt[i] * BL.driReal[i] / 10, stl: BL.steelMt[i] * BL.steelReal[i] / 10, oth: BL.otherRev[i],
    eOre: BL.oreMt[i] * BL.oreEbitdaPerT[i] / 10, ePel: BL.pelletMt[i] * BL.pelletEbitdaPerT[i] / 10, eDri: BL.driMt[i] * BL.driEbitdaPerT[i] / 10, eStl: BL.steelMt[i] * BL.steelEbitdaPerT[i] / 10, eOth: BL.otherEbitda[i] };
  r.rev = r.ore + r.pel + r.dri + r.stl + r.oth; r.ebitda = r.eOre + r.ePel + r.eDri + r.eStl + r.eOth;
  r.gap = (segR('ferrous')[i] / r.rev - 1) * 100; r.gapE = (segE('ferrous')[i] / r.ebitda - 1) * 100; return r;
});
bld.forEach(r => { if (Math.abs(r.gap) > 0.3 || Math.abs(r.gapE) > 0.3) throw new Error(`LLOYDSME build check failed ${r.y}: rev gap ${r.gap.toFixed(2)}%, EBITDA gap ${r.gapE.toFixed(2)}%`); });
F.years.forEach((y, i) => { const s = Object.keys(SEG).reduce((t, k) => t + segE(k)[i], 0); if (Math.abs(s - F.ebitda[i]) > 1) throw new Error(`LLOYDSME segment sum ${y}`); });

// 2) Own forward EV/EBITDA (weekly) with the pro forma acquisition rule
const fyOf = d => { const m = +d.slice(5, 7), y = +d.slice(0, 4); return m >= 4 ? y + 2 : y + 1; };
const EQ = { 2020: 23, 2021: 25, 2022: 37, 2023: 50, 2024: 50.53, 2025: 52.32, 2026: 56.28, 2027: 56.28 }; // crore shares (FV Rs1)
const shAt = d => { const y = +d.slice(0, 4), m = +d.slice(5, 7), fy = m >= 4 ? y + 1 : y, t = (m >= 4 ? m - 4 : m + 8) / 12; return EQ[fy - 1] + (EQ[fy] - EQ[fy - 1]) * t; };
const ndBy = {}; A.labels.forEach((l, i) => { ndBy[2000 + +l.slice(2, 4)] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); });
const SA_EB = { 2021: A.ebitda[A.labels.indexOf('FY21')], 2022: A.ebitda[A.labels.indexOf('FY22')], 2023: A.ebitda[A.labels.indexOf('FY23')], 2024: A.ebitda[A.labels.indexOf('FY24')], 2025: A.ebitda[A.labels.indexOf('FY25')], 2026: C.fy26.standalone.ebitda, 2027: segE('ferrous')[0], 2028: segE('ferrous')[1] };
const CON_EB = { 2027: F.ebitda[0], 2028: F.ebitda[1] }, MDO_EB = { 2027: segE('mdo')[0], 2028: segE('mdo')[1] };
const TEIPL_ND25 = C.fy26.teipl.netDebtFY25, CU_ND26 = Math.round(ndBy[2026] - C.fy26.standalone.netDebtMar26 - C.fy26.teipl.netDebtInclRps);
const pubY = d => (d.slice(5) >= '05-31' ? +d.slice(0, 4) : +d.slice(0, 4) - 1);
const evPoint = (d, p) => { const f = fyOf(d); let eb, nd, basis;
  if (d < ACQ) { eb = SA_EB[f]; nd = ndBy[pubY(d)]; basis = 'standalone'; }
  else if (d < CHEMAF) { eb = SA_EB[f] + MDO_EB[f]; nd = ndBy[2025] + TEIPL_ND25; basis = '+TEIPL'; }
  else if (d < PUB26) { eb = CON_EB[f]; nd = ndBy[2025] + TEIPL_ND25 + CU_ND26; basis = '+TEIPL+copper'; }
  else { eb = CON_EB[f]; nd = ndBy[2026]; basis = 'consolidated'; }
  return { d, fy: f, mcap: p * shAt(d), nd, eb, m: (p * shAt(d) + nd) / eb, basis }; };
const pxAll = S.charts.price.Price.filter(([d]) => d >= FROM5 && d <= ASOF); if (pxAll[pxAll.length - 1][0] < ASOF) pxAll.push([ASOF, price]);
// EPS to owners before exceptional items (Profit for PE / shares at the year-end); ours for FY27-28E
const PFP = S.schedules['profit-loss']['Net Profit']['Profit for PE'], epsX = {};
[2021, 2022, 2023, 2024, 2025, 2026].forEach(y => { epsX[y] = PFP[`Mar ${y}`] / EQ[y]; }); epsX[2027] = F.eps[0]; epsX[2028] = F.eps[1];
const troughOf = by => f => { const pk = Math.max(...[by[f - 1], by[f - 2], by[f - 3]].filter(v => v != null)); return !(by[f] > 0) || by[f] < 0.5 * pk; };
const troughE = troughOf({ ...SA_EB, ...CON_EB }), troughP = troughOf(epsX);
const rows = pxAll.map(([d, p]) => ({ ...evPoint(d, p), p, pe: p / epsX[fyOf(d)], t: troughE(fyOf(d)), tp: troughP(fyOf(d)) }));
const stats = v => ({ med: medOf(v), p25: pct(v, 0.25), p75: pct(v, 0.75), n: v.length, min: Math.min(...v), max: Math.max(...v) });
const win = rows.filter(r => r.d >= POST);
const OWN = stats(win.filter(r => !r.t).map(r => r.m)), OWN5 = stats(rows.filter(r => !r.t).map(r => r.m)), OWNACQ = stats(rows.filter(r => r.d >= ACQ).map(r => r.m));
const evSeries = rows.map(r => [r.d, Math.round(r.m * 100) / 100]);
const evByFy = {}; rows.forEach(r => (evByFy[`FY${String(r.fy).slice(2)}`] ||= []).push(r.m));
const PEOWN = stats(win.filter(r => !r.tp).map(r => r.pe)), PEOWN5 = stats(rows.filter(r => !r.tp).map(r => r.pe));
const peTrough5 = [...new Set(rows.filter(r => r.tp).map(r => `FY${String(r.fy).slice(2)}`))];
const FM = forwardMedian('LLOYDSME', M); // house function since Apr-2021 on reported EPS: reference row
const evNowFy28 = (mcap + ndBy[2026]) / F.ebitda[1], evNowSep = (mcap - sep(F.treasury)) / sep(F.ebitda), peNowFy28 = price / F.eps[1];

// 3) Sector move: peers' trailing EV/EBITDA (and P/E) at the 30-Sep close vs their own medians over the same window
const SET = D.peers.set, EXCL = Object.keys(D.peers.excluded), WIDE = D.peers.metalsSensitivity, ALLP = ['LLOYDSME', ...new Set([...SET, ...EXCL, ...WIDE])];
const PEERS = peersAsOf(ALLP, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (s, ch, k) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || [];
const medFrom = (s, ch, k, from) => medOf(ser(s, ch, k).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const MED = {}, MV = {};
for (const s of ALLP) { MED[s] = { ev: medFrom(s, 'evEbitda', 'EV Multiple', POST), pe: medFrom(s, 'pe', 'Price to Earning', POST), ev5: medFrom(s, 'evEbitda', 'EV Multiple', '2021-09-30'), evAcq: medFrom(s, 'evEbitda', 'EV Multiple', ACQ), pe5: medFrom(s, 'pe', 'Price to Earning', '2021-09-30') };
  MV[s] = { ev: (P[s].evEbitda / MED[s].ev - 1) * 100, pe: (P[s].pe / MED[s].pe - 1) * 100, ev5: (P[s].evEbitda / MED[s].ev5 - 1) * 100, evAcq: (P[s].evEbitda / MED[s].evAcq - 1) * 100, pe5: (P[s].pe / MED[s].pe5 - 1) * 100 }; }
const moveOf = (set, k = 'ev') => medOf(set.map(s => MV[s][k]));
const evMove = moveOf(SET), peMove = moveOf(SET, 'pe'), kEv = 1 + evMove / 100, kPe = 1 + peMove / 100;
const MINING = SET.filter(s => ['NMDC', 'COALINDIA'].includes(s)), STEEL = SET.filter(s => !MINING.includes(s));
const sens = { ev5: moveOf(SET, 'ev5'), evAcq: moveOf(SET, 'evAcq'), miningOnly: moveOf(MINING), steelOnly: moveOf(STEEL), withDistorted: moveOf([...SET, ...EXCL]), metals: moveOf([...SET, ...WIDE]) };
const shortName = s => ({ LLOYDSME: 'Lloyds Metals', NMDC: 'NMDC', COALINDIA: 'Coal India', GMDCLTD: 'GMDC', JSWSTEEL: 'JSW Steel', TATASTEEL: 'Tata Steel', SAIL: 'SAIL', JSL: 'Jindal Stainless', JINDALSTEL: 'Jindal Steel', HINDALCO: 'Hindalco', VEDL: 'Vedanta', NATIONALUM: 'NALCO', HINDZINC: 'Hindustan Zinc' }[s] || s);

// 4) Multiples (nearest half-turn) and the minorities adjustment by scenario
const MULT = { base: half(OWN.med * kEv) }; MULT.bull = Math.max(MULT.base, half(OWN.med)); MULT.bear = half(OWN.p25 * kEv);
const peMULT = { base: half(PEOWN.med * kPe) }; peMULT.bull = Math.max(peMULT.base, half(PEOWN.med)); peMULT.bear = half(PEOWN.p25 * kPe);
const NCI = { teipl: 0.2438, teiplNd: C.q1fy27.teipl.netDebtJun26, cu: 0.51, cuNd: Math.round(C.q1fy27.netDebtConsolidated - C.q1fy27.standalone.netDebtJun26 - C.q1fy27.teipl.netDebtJun26) };
const segSep = (k, kase) => { const dlt = AS.scenarios?.[kase]?.segments?.[k]?.marginDelta || 0, rv = segR(k), mg = AS.segments.find(s => s.key === k).marginPct; return ((rv[1] * (mg[1] + dlt)) + (rv[2] * (mg[2] + dlt))) / 2 / 100; };
const minorities = kase => { const m = MULT[kase]; const t = NCI.teipl * (m * segSep('mdo', kase) - NCI.teiplNd), c = NCI.cu * (m * segSep('copper', kase) - NCI.cuNd); return { teipl: t, cu: c, total: -(t + c) }; };
const MIN = { base: minorities('base'), bull: minorities('bull'), bear: minorities('bear') };
const ebitdaSep = sep(F.ebitda), ncSep = (F.treasury[0] + F.treasury[1]) / 2, // net debt at Sep-27E (target date), as the SOTP part
   epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const valAt = x => Math.round((x * ebitdaSep + ncSep - (NCI.teipl * (x * segSep('mdo', 'base') - NCI.teiplNd) + NCI.cu * (x * segSep('copper', 'base') - NCI.cuNd))) / shares);
const parts = V.sotp?.parts || [], BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, postQ1 = ST.filter(s => s.date >= '2026-08-11'), medTp = medOf(ST.map(s => s.tp)), medPost = medOf(postQ1.map(s => s.tp));

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, POST, ACQ, n0, n1, n2, pc, pc1, half, pct, medOf, b, price, shares, mcap, sep, segE, segR, bld,
  rows, OWN, OWN5, OWNACQ, evSeries, evByFy, PEOWN, PEOWN5, peTrough5, FM, evNowFy28, evNowSep, peNowFy28, ndBy, CU_ND26, TEIPL_ND25, epsX,
  SET, EXCL, WIDE, MINING, STEEL, PEERS, P, MED, MV, evMove, peMove, kEv, kPe, sens, shortName, MULT, peMULT, NCI, segSep, MIN, ebitdaSep, ncSep, epsSep, valAt, parts, BM, mv, rating, buyBelow, sellAbove, ST, postQ1, medTp, medPost };

if (require.main === module) {
  console.log('build', bld.map(r => [r.y, Math.round(r.rev), Math.round(r.ebitda), r.gap.toFixed(2), r.gapE.toFixed(2)]));
  console.log('EV own since Apr-23', OWN, '| since 2021', OWN5, '| since acq', OWNACQ);
  console.log('EV byFy', Object.entries(evByFy).map(([f, v]) => `${f}:${medOf(v).toFixed(2)}(${v.length})`).join(' '), 'now FY28', evNowFy28.toFixed(2), 'Sep28', evNowSep.toFixed(2), 'CU_ND26', CU_ND26);
  console.log('PE own', PEOWN, '5y', PEOWN5, peTrough5, 'FM', FM.median, FM.medianAll, FM.troughYears, 'epsX', JSON.stringify(Object.fromEntries(Object.entries(epsX).map(([k, v]) => [k, +v.toFixed(2)]))));
  console.log('moves', Object.entries(MV).map(([s, v]) => `${s} ev ${v.ev.toFixed(1)} pe ${v.pe.toFixed(1)} ev5 ${v.ev5.toFixed(1)}`).join(' | '));
  console.log('evMove', evMove.toFixed(2), 'peMove', peMove.toFixed(2), 'sens', JSON.stringify(Object.fromEntries(Object.entries(sens).map(([k, v]) => [k, +v.toFixed(2)]))));
  console.log('MULT', MULT, 'pe', peMULT, 'MIN', JSON.stringify(MIN), 'NCI', NCI, 'ebitdaSep', Math.round(ebitdaSep), 'ncSep', Math.round(ncSep), 'epsSep', epsSep);
  console.log('tp', V.tp, 'up', V.upside.toFixed(1), rating, 'medTp', medTp, medPost, 'methods', BM.map(m => [m.key, n1(m.value)]), 'valAt9', valAt(9));
}
