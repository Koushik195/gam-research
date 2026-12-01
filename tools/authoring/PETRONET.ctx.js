// Petronet LNG initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis). Loads the research JSONs
// and the built model, checks the volume x margin build and the other-income build against the model, and derives the
// P/E (primary) and EV/EBITDA (cross-check) multiples once (PLAYBOOK §4, §7c; ATGL.ctx.js / GAIL.ctx.js gas-set method).
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PETRONET', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PETRONET.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'PETRONET', 'screener.json'), 'utf8'));
const scr = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const b = A.labels.length - 1; // FY26
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };

// 1) Volume x margin build vs model (single-segment company: PLAYBOOK §7)
const BL = AS.build, bld = F.years.map((y, i) => {
  const v = BL.volume[i], s = BL.salesTbtu[i], rev = s * BL.lngPrice[i] / 10 + (v - s) * BL.tariff[i] / 10 + BL.otherRev[i], e = v * BL.ebitdaPerMmbtu[i] / 10;
  return { y, v, s, regas: v - s, rev, e, epm: BL.ebitdaPerMmbtu[i], gap: (F.sales[i] / rev - 1) * 100, gapE: (F.ebitda[i] / e - 1) * 100 };
});
bld.forEach(r => { if (Math.abs(r.gap) > 0.3 || Math.abs(r.gapE) > 0.3) throw new Error(`PETRONET build check failed ${r.y}: revenue ${n0(F.sales[F.years.indexOf(r.y)])} vs ${n0(r.rev)}`); });
const epmHist = SG.annual.map(a => ({ fy: a.fy, v: a.ebitda * 10 / a.volume, vol: a.volume })), epmQ = SG.quarterly.map(q => ({ q: q.q, v: q.ebitda * 10 / q.volume, core: (q.ebitda - (q.gains || 0)) * 10 / q.volume }));

// 2) Other income build: interest on deposits + misc + JV share; reconcile with FY26 and the TTM
const OIB = AS.otherIncomeBuild;
F.years.forEach((y, i) => { const t = OIB.interest[i] + OIB.misc[i] + OIB.jv[i]; if (Math.abs(t - F.otherIncome[i]) > 1) throw new Error(`PETRONET other-income check ${y}: ${t} vs ${F.otherIncome[i]}`); });
const OI26 = C.otherIncomeFy26, ttmOI = M.quarterly.otherIncome.slice(-4).reduce((s, x) => s + x, 0);
const BS = C.balanceMar26, gross26 = BS.cashAndEquivalents + BS.otherBankBalances + BS.depositsOver1y, netCash26 = gross26 - BS.leaseLiabilities;

// 3) Own one-year-forward P/E (house function, reported EPS; no trough years expected) and windows
const FM = forwardMedian('PETRONET', M), peVals = FM.series.map(x => x[1]);
const peP25 = pct(peVals, 0.25), peP75 = pct(peVals, 0.75);
const epsBy = {}; S.tables['profit-loss'].periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsBy[+p.slice(-4)] = S.tables['profit-loss'].rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => (epsBy[2000 + +y.slice(2, 4)] = F.eps[i]));
const pxW = S.charts.price.Price.filter(([d]) => d >= FROM && d <= ASOF); if (pxW[pxW.length - 1][0] < ASOF) pxW.push([ASOF, price]);
const fwdWeekly = pxW.map(([d, p]) => [d, Math.round(p / epsBy[fyOf(d)] * 10) / 10]);
const byFyPe = Object.fromEntries([...new Set(fwdWeekly.map(([d]) => fyOf(d)))].map(f => [`FY${String(f).slice(2)}`, medOf(fwdWeekly.filter(([d]) => fyOf(d) === f).map(x => x[1]))]));
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 4) Forward EV/EBITDA history: EV = market value + leases − cash − investments (JVs at book) − long deposits (known Mar-25/26)
const ebitdaBy = {}, ncBy = {}, LONGDEP = { 2025: 400, 2026: 1308 };
A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2, 4); ebitdaBy[y] = A.ebitda[i]; ncBy[y] = (A.cash[i] || 0) + (A.investments[i] || 0) + (LONGDEP[y] || 0) - (A.borrowings[i] || 0); });
F.years.forEach((l, i) => { ebitdaBy[2000 + +l.slice(2, 4)] = F.ebitda[i]; });
const ncAt = d => { const y = +d.slice(0, 4), cut = d.slice(5) >= '05-31' ? y : y - 1; return ncBy[cut]; };
const evSeries = pxW.map(([d, p]) => [d, Math.round((p * shares - ncAt(d)) / ebitdaBy[fyOf(d)] * 10) / 10]);
const evVals = evSeries.map(x => x[1]), evMed = medOf(evVals), evP25 = pct(evVals, 0.25);
const evNow = (mcap - sep(F.treasury)) / sep(F.ebitda), evNowFy28 = (mcap - netCash26) / F.ebitda[1];

// 5) Sector move: gas peers' P/E and EV/EBITDA at the 30-Sep close vs five-year medians (PLAYBOOK §7c), self excluded
const PR = D.peers, EXCL = Object.keys(PR.excluded), USED = PR.set.filter(s => !EXCL.includes(s)), WIDE = PR.widened;
const ALLP = ['PETRONET', ...USED, 'GUJENERGY', ...WIDE];
const PEERS = peersAsOf(ALLP, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, ch, k) => scr(sym).charts?.[ch]?.[k] || [];
const med5 = (sym, ch, k) => medOf(ser(sym, ch, k).filter(([d, x]) => d <= ASOF && d >= '2021-09-30' && x > 0).map(x => x[1]));
const MED5 = {}, MV = {};
for (const s of ALLP) { MED5[s] = { pe: med5(s, 'pe', 'Price to Earning'), ev: med5(s, 'evEbitda', 'EV Multiple') };
  MV[s] = { pe: P[s]?.pe && MED5[s].pe ? (P[s].pe / MED5[s].pe - 1) * 100 : null, ev: P[s]?.evEbitda && MED5[s].ev ? (P[s].evEbitda / MED5[s].ev - 1) * 100 : null }; }
const moveOf = (set, k) => medOf(set.map(s => MV[s][k]).filter(v => v != null));
const peMove = moveOf(USED, 'pe'), evMove = moveOf(USED, 'ev'), kPe = 1 + peMove / 100, kEv = 1 + evMove / 100;
const sens = { withGuj: moveOf([...USED, 'GUJENERGY'], 'pe'), cgd: moveOf(PR.subsets.cgd, 'pe'), gail: MV.GAIL.pe, wide: moveOf([...USED, ...WIDE], 'pe'), own: MV.PETRONET.pe };
const shortName = s => ({ PETRONET: 'Petronet LNG', GAIL: 'GAIL', IGL: 'Indraprastha Gas', MGL: 'Mahanagar Gas', ATGL: 'Adani Total Gas', GUJENERGY: 'Gujarat Energy (ex Gujarat Gas)', GSPL: 'Gujarat State Petronet', ONGC: 'ONGC', OIL: 'Oil India', IOC: 'Indian Oil', BPCL: 'BPCL', COALINDIA: 'Coal India', RELIANCE: 'Reliance', MRPL: 'MRPL', CHENNPETRO: 'Chennai Petroleum' }[s] || s);

// 6) Multiples (nearest half-turn): base = own median x move; bull = no move; bear = own 25th percentile x move
const MULT = { base: half(FM.median * kPe), bull: half(FM.median), bear: half(peP25 * kPe) };
const evMULT = { base: half(evMed * kEv), bull: half(evMed), bear: half(evP25 * kEv) };
const SENS = { withGuj: half(FM.median * (1 + sens.withGuj / 100)), cgd: half(FM.median * (1 + sens.cgd / 100)), gail: half(FM.median * (1 + sens.gail / 100)), wide: half(FM.median * (1 + sens.wide / 100)), own: half(FM.median * (1 + sens.own / 100)), now: Math.round(sepNow * 10) / 10 };
const epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) }, ebitdaSep = sep(F.ebitda), ncSep = sep(F.treasury);
const atPe = x => Math.round(x * epsSep.base / 5) * 5;

// 7) Projects-adjusted DCF (sensitivity, own file): the engine's linear fade carries petchem/Gopalpur capex into FY30-35
//    but cannot add petchem's FY30 step-up. Here: core regas cash flows (engine DCF with capex net of projects) + projects at
//    invested cost x 0.5 (MOSL) or 1.0 (earns its cost of capital). Figures are illustrative: returns are undisclosed.
const PROJ = { spentBySep27: 9000, note: 'Petchem + Gopalpur capex in FY27E-FY29E ~Rs19,000 cr of Rs23,000 cr; ~Rs9,000 cr spent by Sep-27E (half of FY27E Rs8,500 cr plus pre-FY27 spend and advances ~Rs4,800 cr)' };

// Valuation outputs, street
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, cur = ST.filter(s => s.tp && /^Current/.test(s.standing)), medTp = medOf(cur.map(s => s.tp));

module.exports = { fs, path, ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, n0, n1, pc, pc1, half, pct, medOf, b, price, shares, mcap, sep, fyOf,
  bld, epmHist, epmQ, OIB, OI26, ttmOI, gross26, netCash26, FM, peP25, peP75, fwdWeekly, byFyPe, fwdNow, sepNow, trailEps, trailPe,
  evSeries, evMed, evP25, evNow, evNowFy28, PR, EXCL, USED, WIDE, PEERS, P, MED5, MV, peMove, evMove, kPe, kEv, sens, shortName,
  MULT, evMULT, SENS, epsSep, ebitdaSep, ncSep, atPe, PROJ, BM, mv, rating, buyBelow, sellAbove, ruleText, ST, cur, medTp };

if (require.main === module) {
  console.log('build', bld.map(r => [r.y, r.v, Math.round(r.rev), Math.round(r.e), r.gap.toFixed(2), r.gapE.toFixed(2)]));
  console.log('epm', epmHist.map(x => `${x.fy}:${n1(x.v)}`).join(' '), '|', epmQ.map(x => `${x.q}:${n1(x.v)}/${n1(x.core)}`).join(' '));
  console.log('OI ttm', ttmOI, 'gross26', n0(gross26), 'netCash26', n0(netCash26));
  console.log('PE', FM.median, FM.medianAll, FM.troughYears, 'p25', peP25, 'p75', peP75, 'n', FM.series.length, 'byFy', JSON.stringify(byFyPe), 'fwdNow', n1(fwdNow), 'sepNow', n1(sepNow), 'trail', n1(trailPe));
  console.log('EV', evMed, evP25, 'now', n1(evNow), n1(evNowFy28));
  console.log('moves', ALLP.map(s => `${s} pe ${MV[s].pe?.toFixed(1)} (${P[s]?.pe}/${MED5[s].pe}) ev ${MV[s].ev?.toFixed(1)}`).join(' | '));
  console.log('peMove', peMove.toFixed(2), 'evMove', evMove.toFixed(2), 'sens', JSON.stringify(Object.fromEntries(Object.entries(sens).map(([k, v]) => [k, v && +v.toFixed(2)]))));
  console.log('MULT', MULT, 'ev', evMULT, 'SENS', SENS, 'epsSep', epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), rating, 'methods', BM.map(m => [m.key, Math.round(m.value)]), 'buy/sell', buyBelow, sellAbove, 'medTp', medTp);
}
