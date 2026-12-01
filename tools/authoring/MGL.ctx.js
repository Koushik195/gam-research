// Mahanagar Gas initiation: shared context for the Part B files. Loads the research JSONs and the built model, checks
// the volume build (MMSCM × realisation; EBITDA per scm) against model revenue and EBITDA, checks the other-income and
// interest builds, and derives the P/E (primary) and EV/EBITDA (cross-check) multiples once (PLAYBOOK §4 and §7c).
// Gas peer set as in GAIL/PETRONET/ATGL/IGL: IGL, ATGL, GAIL, PETRONET (MGL itself excluded). As of 30-Sep-2026.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const { OIB } = require('./MGL.val');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MGL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MGL.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'MGL', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E

// 1) Volume build vs model revenue and EBITDA (single-segment company: PLAYBOOK §7)
const BL = AS.build, B0 = BL.base, bld = [];
{ let vol = B0.volume, real = B0.revenue * 10 / B0.volume;
  F.years.forEach((y, i) => { vol *= 1 + BL.volumeGrowth[i] / 100; real *= 1 + BL.realisationGrowth[i] / 100;
    const rev = vol * real / 10, ebitda = vol * BL.ebitdaPerScm[i] / 10;
    bld.push({ y, vol, mmscmd: vol / 365, real, rev, ebitda, eps: BL.ebitdaPerScm[i], gap: (F.sales[i] / rev - 1) * 100, gapE: (F.ebitda[i] / ebitda - 1) * 100 }); }); }
bld.forEach(r => { if (Math.abs(r.gap) > 0.3 || Math.abs(r.gapE) > 0.3) throw new Error(`MGL build check failed ${r.y}: revenue gap ${r.gap.toFixed(2)}%, EBITDA gap ${r.gapE.toFixed(2)}%`); });
const real26 = B0.revenue * 10 / B0.volume, eps26 = B0.ebitda * 10 / B0.volume; // ₹/scm
const ONEOFF = SG.quarterly.find(q => q.oneOff)?.oneOff || 0; // Q1FY26 OMC trade-margin reversal (₹ cr EBITDA)
const eps26adj = (B0.ebitda - ONEOFF) * 10 / B0.volume;
const perScm = SG.annual.map(a => ({ fy: a.fy, v: a.ebitda * 10 / a.volume, real: a.revenue * 10 / a.volume })), perScmQ = SG.quarterly.map(q => ({ q: q.q, v: q.ebitda * 10 / q.volume, d: q.derived, adj: q.oneOff ? (q.ebitda - q.oneOff) * 10 / q.volume : null }));

// 2) Other income = treasury yield on opening net treasury + recurring other; interest = leases + debt cost (MGL.val.js)
const BS = C.balanceMar26, liquid26 = BS.liquid;
const tre0 = (A.cash[b] || 0) + (A.investments[b] || 0) - (A.borrowings[b] || 0);
if (Math.abs(tre0 - OIB.tre0) > 2) throw new Error(`MGL treasury base ${tre0} vs OIB.tre0 ${OIB.tre0}`);
const OI = []; { let open = tre0;
  F.years.forEach((y, i) => { const tr = AS.treasuryYield[i] / 100 * Math.max(open, 0), tot = tr + OIB.other[i];
    if (Math.abs(tot - F.otherIncome[i]) > 1) throw new Error(`MGL other-income check ${y}: ${tot.toFixed(0)} vs ${F.otherIncome[i].toFixed(0)}`);
    const nd = Math.max(0, -(open + F.treasury[i]) / 2), it = Math.round(OIB.lease[i] + OIB.debtCost / 100 * nd);
    if (Math.abs(it - F.interest[i]) > 1) throw new Error(`MGL interest check ${y}: ${it} vs ${F.interest[i]}`);
    OI.push({ y, treasury: tr, other: OIB.other[i], total: tot, openTreasury: open, interest: it, netDebt: nd }); open = F.treasury[i]; }); }
const ttmOI = M.quarterly.otherIncome.slice(-4).reduce((s, x) => s + x, 0);
const owcRelease = -F.owcChange.reduce((s, x) => s + x, 0); // engine: negative working capital at a fixed % of revenue

// 3) Forward P/E (house function, reported EPS) and windows; weekly series for the chart; ex-one-off sensitivity
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const FM = forwardMedian('MGL', M), peVals = FM.series.map(x => x[1]);
const peP25 = pct(peVals, 0.25), peP75 = pct(peVals, 0.75);
const epsBy = {}; S.tables['profit-loss'].periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsBy[+p.slice(-4)] = S.tables['profit-loss'].rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => (epsBy[2000 + +y.slice(2, 4)] = F.eps[i]));
const pxW = S.charts.price.Price.filter(([d]) => d >= FROM && d <= ASOF); if (pxW[pxW.length - 1][0] < ASOF) pxW.push([ASOF, price]);
const fwdWeekly = pxW.map(([d, p]) => [d, Math.round(p / epsBy[fyOf(d)] * 10) / 10]);
const winMed = from => pct(FM.series.filter(([d]) => d >= from).map(x => x[1]), 0.5);
const r12Med = winMed('2025-10-01'), r3Med = winMed('2023-10-01');
const byFyPe = Object.fromEntries([...new Set(FM.series.map(([d]) => fyOf(d)))].map(f => [`FY${String(f).slice(2)}`, pct(FM.series.filter(([d]) => fyOf(d) === f).map(x => x[1]), 0.5)]));
const eps26Rep = epsBy[2026], eps26Ex = eps26Rep - ONEOFF * (1 - A.taxPct[b] / 100) / shares; // FY26 EPS before the OMC reversal
const exMed = pct(FM.series.map(([d, v]) => (fyOf(d) === 2026 ? v * eps26Rep / eps26Ex : v)), 0.5);
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 4) Forward EV/EBITDA history: EV = market value − net treasury (cash + investments − borrowings incl. leases, last March
//    balance sheet published by then) ÷ next full-year EBITDA; weekly since Apr-2021
const ebitdaBy = {}, ncBy = {};
A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2, 4); ebitdaBy[y] = A.ebitda[i]; ncBy[y] = (A.cash[i] || 0) + (A.investments[i] || 0) - (A.borrowings[i] || 0); });
F.years.forEach((l, i) => { ebitdaBy[2000 + +l.slice(2, 4)] = F.ebitda[i]; });
const ncAt = d => { const y = +d.slice(0, 4), cut = d.slice(5) >= '05-31' ? y : y - 1; return ncBy[cut] ?? ncBy[cut - 1]; };
const evSeries = pxW.map(([d, p]) => [d, Math.round((p * shares - ncAt(d)) / ebitdaBy[fyOf(d)] * 10) / 10]);
const evVals = evSeries.map(x => x[1]), evMed = medOf(evVals), evP25 = pct(evVals, 0.25), evP75 = pct(evVals, 0.75);
const evNow = (mcap - sep(F.treasury)) / sep(F.ebitda);

// 5) Sector move: peers' P/E and EV/EBITDA at the 30-Sep close vs their five-year medians (PLAYBOOK §7c), self excluded
const PR = D.peers, ALLP = [...PR.set, 'GUJENERGY'];
const PEERS = peersAsOf(['MGL', ...ALLP], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, chart, key) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[chart]?.[key] || [];
const medFrom = (sym, chart, key, from) => pct(ser(sym, chart, key).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]), 0.5);
const MED5 = {}, MV = {};
for (const s of ['MGL', ...ALLP]) { MED5[s] = { pe: medFrom(s, 'pe', 'Price to Earning', '2021-09-30'), ev: medFrom(s, 'evEbitda', 'EV Multiple', '2021-09-30') };
  MV[s] = { pe: P[s].pe ? (P[s].pe / MED5[s].pe - 1) * 100 : null, ev: P[s].evEbitda ? (P[s].evEbitda / MED5[s].ev - 1) * 100 : null }; }
const USED = PR.set, EXCL = Object.keys(PR.excluded);
const moveOf = (set, k) => medOf(set.map(s => MV[s][k]));
const peMove = moveOf(USED, 'pe'), evMove = moveOf(USED, 'ev'), kPe = 1 + peMove / 100, kEv = 1 + evMove / 100;
const sens = { cgdPe: moveOf(PR.cgd, 'pe'), cgdGujPe: moveOf([...PR.cgd, 'GUJENERGY'], 'pe'), allPe: moveOf([...USED, 'GUJENERGY'], 'pe'), exAtglPe: moveOf(USED.filter(s => s !== 'ATGL'), 'pe') };
const shortName = s => ({ MGL: 'Mahanagar Gas', IGL: 'Indraprastha Gas', ATGL: 'Adani Total Gas', GAIL: 'GAIL', PETRONET: 'Petronet LNG', GUJENERGY: 'Gujarat Energy (ex Gujarat Gas)' }[s] || s);

// 6) Multiples (derived, nearest half-turn): base = own median × sector move; bull = no move; bear = own 25th pct × move
const MULT = { base: half(FM.median * kPe), bull: half(FM.median), bear: half(peP25 * kPe) };
const evMULT = { base: half(evMed * kEv), bull: half(evMed), bear: half(evP25 * kEv) };
const SENS = { r12: half(r12Med * kPe), r3: half(r3Med * kPe), cgd: half(FM.median * (1 + sens.cgdPe / 100)), cgdGuj: half(FM.median * (1 + sens.cgdGujPe / 100)), all: half(FM.median * (1 + sens.allPe / 100)), exAtgl: half(FM.median * (1 + sens.exAtglPe / 100)), now: half(sepNow), exOneOff: half(exMed * kPe) };
const epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) }, ebitdaSep = sep(F.ebitda), ncSep = sep(F.treasury);
const at = x => Math.round(x * epsSep.base / 5) * 5; // value per share at a P/E
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, stMed = medOf(ST.map(s => s.tp));
const cashPs = liquid26 / shares;

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, n0, n1, pc, pc1, half, pct, medOf, b, price, shares, mcap, sep,
  bld, real26, eps26, eps26adj, ONEOFF, perScm, perScmQ, OIB, OI, ttmOI, liquid26, tre0, owcRelease, fyOf, FM, peP25, peP75, fwdWeekly, r12Med, r3Med, byFyPe, eps26Rep, eps26Ex, exMed, fwdNow, sepNow, trailEps, trailPe,
  evSeries, evMed, evP25, evP75, evNow, PEERS, P, MED5, MV, USED, EXCL, PR, peMove, evMove, kPe, kEv, sens, shortName,
  MULT, evMULT, SENS, epsSep, ebitdaSep, ncSep, at, BM, mv, rating, buyBelow, sellAbove, ST, stMed, cashPs };

if (require.main === module) {
  console.log('build', bld.map(r => [r.y, n1(r.vol), (Math.round(r.mmscmd * 1000) / 1000), n1(r.real), Math.round(r.rev), Math.round(r.ebitda), r.gap.toFixed(2), r.gapE.toFixed(2)]), 'real26', n1(real26), 'e/scm26', n1(eps26), 'adj', n1(eps26adj));
  console.log('perScm', perScm.map(x => `${x.fy}:${n1(x.v)}/${n1(x.real)}`).join(' '), '|', perScmQ.map(x => `${x.q}:${n1(x.v)}`).join(' '));
  console.log('OI', OI.map(o => [o.y, Math.round(o.treasury), o.other, Math.round(o.total), Math.round(o.openTreasury), o.interest]), 'ttm', ttmOI, 'tre0', tre0, 'liquid26', n0(liquid26), 'owcRelease 3y', n0(owcRelease));
  console.log('F', JSON.stringify({ sales: F.sales.map(Math.round), ebitda: F.ebitda.map(Math.round), dep: F.dep.map(Math.round), pbt: F.pbt.map(Math.round), pat: F.pat.map(Math.round), eps: F.eps.map(x => +x.toFixed(2)), dps: F.dps, treasury: F.treasury.map(Math.round), roe: F.roe.map(x => +x.toFixed(1)), capex: F.capex }));
  console.log('PE', n1(FM.median), 'all', n1(FM.medianAll), FM.troughYears, 'p25', n1(peP25), 'p75', n1(peP75), 'n', FM.series.length, 'r12', n1(r12Med), 'r3', n1(r3Med), 'exOneOff', n1(exMed), 'eps26', eps26Rep, n1(eps26Ex), 'byFy', JSON.stringify(byFyPe), 'fwdNow', n1(fwdNow), 'sepNow', n1(sepNow), 'trail', n1(trailPe));
  console.log('EV', evMed, evP25, evP75, 'now', n1(evNow));
  console.log('moves', Object.entries(MV).map(([s, v]) => `${s} pe ${v.pe?.toFixed(1)} (med ${MED5[s].pe}, now ${P[s].pe}) ev ${v.ev?.toFixed(1)}`).join(' | '));
  console.log('peMove', peMove.toFixed(2), 'evMove', evMove.toFixed(2), 'sens', JSON.stringify(Object.fromEntries(Object.entries(sens).map(([k, v]) => [k, +v.toFixed(2)]))));
  console.log('MULT', MULT, 'ev', evMULT, 'SENS', SENS, 'epsSep', epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), rating, 'methods', BM.map(m => [m.key, Math.round(m.value)]), 'buy/sell', buyBelow, sellAbove, 'stMed', stMed, 'bull/bear', SC.bull.tp, SC.bear.tp);
}
