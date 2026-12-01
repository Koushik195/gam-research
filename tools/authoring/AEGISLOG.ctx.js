// Aegis Logistics initiation: shared context for the Part B files. Loads the research JSONs and the built model, checks
// the gas build (throughput x Rs/t + distribution x Rs/t + ammonia) against model segment EBITDA, checks the tax-plus-
// minorities line, and derives the P/E (primary) and EV/EBITDA (cross-check) multiples once (PLAYBOOK §4, §7c).
// As of 30-Sep-2026. Peer set: deep.json peers (natural set widened per the brief's "Thin peer sets" rule).
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'AEGISLOG', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'AEGISLOG.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'AEGISLOG', 'screener.json'), 'utf8'));
const scr = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const CL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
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
const SA = SG.annual, SQ = SG.quarterly, yr = fy => SA.find(a => a.fy === fy), Q1 = SQ[SQ.length - 1];

// 1) Gas build vs model segment EBITDA; tax line = 23.5% tax + minorities
const GB = AS.gasBuild;
const gasBld = F.years.map((y, i) => { const lg = GB.logistics[i] * GB.logisticsMargin[i] / 1e4, di = GB.distribution[i] * GB.distMargin[i] / 1e4, am = GB.ammonia[i];
  return { y, lg, di, am, e: lg + di + am, model: F.seg.gas.adjEbitda[i] }; });
gasBld.forEach(r => { if (Math.abs(r.model - r.e) > 1) throw new Error(`AEGISLOG gas build ${r.y}: model ${n0(r.model)} vs build ${n0(r.e)}`); });
const MI = AS.minorities.amount;
F.years.forEach((y, i) => { const t = F.pbt[i] * AS.minorities.taxOnPbt / 100 + MI[i]; if (Math.abs(t - F.tax[i]) > 3) throw new Error(`AEGISLOG tax+MI ${y}: ${n0(F.tax[i])} vs ${n0(t)}`); });
const patPreMi = F.years.map((y, i) => F.pat[i] + MI[i]);

// 2) AVTL stake at the 30-Sep close (sensitivity: SOTP view)
const AV = C.structure.avtl, avPx = CL.AEGISVOPAK, avStake = AV.aegisSharesCr * avPx, avPerSh = avStake / shares;

// 3) Own one-year-forward P/E (house function), windows and weekly series
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const FM = forwardMedian('AEGISLOG', M), peVals = FM.series.map(x => x[1]);
const peP25 = pct(peVals, 0.25), peP75 = pct(peVals, 0.75);
const epsBy = {}; S.tables['profit-loss'].periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsBy[+p.slice(-4)] = S.tables['profit-loss'].rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => (epsBy[2000 + +y.slice(2, 4)] = F.eps[i]));
const pxW = S.charts.price.Price.filter(([d]) => d >= FROM && d <= ASOF); if (pxW[pxW.length - 1][0] < ASOF) pxW.push([ASOF, price]);
const fwdWeekly = pxW.map(([d, p]) => [d, Math.round(p / epsBy[fyOf(d)] * 10) / 10]);
const byFyPe = Object.fromEntries([...new Set(FM.series.map(([d]) => fyOf(d)))].map(f => [`FY${String(f).slice(2)}`, pct(FM.series.filter(([d]) => fyOf(d) === f).map(x => x[1]), 0.5)]));
// Ex-windfall sensitivity (gRevlimid precedent): FY27E EPS with the distribution margin at Rs5,000/t all year
const wfEps = (GB.distribution[0] * (GB.distMargin[0] - 5000) / 1e4) * (1 - AS.minorities.taxOnPbt / 100) / shares;
const epsByEx = { ...epsBy, 2027: epsBy[2027] - wfEps };
const exMed = pct(pxW.filter(([d]) => d >= FROM).map(([d, p]) => p / epsByEx[fyOf(d)]), 0.5);
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 4) Forward EV/EBITDA history: EV = market value + borrowings (incl. leases) − cash − investments (last March balance
//    sheet published by then) ÷ next full-year Screener EBITDA; weekly since Apr-2021
const ebitdaBy = {}, ncBy = {};
A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2, 4); ebitdaBy[y] = A.ebitda[i]; ncBy[y] = (A.cash[i] || 0) + (A.investments[i] || 0) - (A.borrowings[i] || 0); });
F.years.forEach((l, i) => { ebitdaBy[2000 + +l.slice(2, 4)] = F.ebitda[i]; });
const ncAt = d => { const y = +d.slice(0, 4), cut = d.slice(5) >= '05-31' ? y : y - 1; return ncBy[cut]; };
const evSeries = pxW.map(([d, p]) => [d, Math.round((p * shares - ncAt(d)) / ebitdaBy[fyOf(d)] * 10) / 10]);
const evVals = evSeries.map(x => x[1]), evMed = medOf(evVals), evP25 = pct(evVals, 0.25), evP75 = pct(evVals, 0.75);
const evNow = (mcap - sep(F.treasury)) / sep(F.ebitda);

// 5) Sector move: peers' P/E and EV/EBITDA at the 30-Sep close vs five-year medians (§7c), self excluded
const PR = D.peers, USED = PR.set, EXCL = Object.keys(PR.excluded).filter(s => s !== 'AEGISLOG');
const TAB = ['AEGISLOG', ...USED, 'AEGISVOPAK', 'GUJENERGY'];
const PEERS = peersAsOf(TAB, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, chart, key) => scr(sym).charts?.[chart]?.[key] || [];
const medFrom = (sym, chart, key, from) => medOf(ser(sym, chart, key).filter(([d, x]) => d <= ASOF && d >= from && x > 0).map(x => x[1]));
const MED5 = {}, MV = {};
for (const s of TAB) { const from = s === 'AEGISVOPAK' ? '2025-06-01' : '2021-09-30';
  MED5[s] = { pe: medFrom(s, 'pe', 'Price to Earning', from), ev: medFrom(s, 'evEbitda', 'EV Multiple', from) };
  MV[s] = { pe: P[s].pe ? (P[s].pe / MED5[s].pe - 1) * 100 : null, ev: P[s].evEbitda ? (P[s].evEbitda / MED5[s].ev - 1) * 100 : null }; }
const moveOf = (set, k) => medOf(set.map(s => MV[s][k]));
const peMove = moveOf(USED, 'pe'), evMove = moveOf(USED, 'ev'), kPe = 1 + peMove / 100, kEv = 1 + evMove / 100;
const sens = { natural: moveOf(PR.subsets.natural, 'pe'), gas: moveOf(PR.subsets.gas, 'pe'), withAvtl: moveOf([...USED, 'AEGISVOPAK'], 'pe') };
const shortName = s => ({ AEGISLOG: 'Aegis Logistics', PETRONET: 'Petronet LNG', GAIL: 'GAIL', CONCOR: 'Container Corp', IGL: 'Indraprastha Gas', MGL: 'Mahanagar Gas', ATGL: 'Adani Total Gas', GUJENERGY: 'Gujarat Energy', AEGISVOPAK: 'Aegis Vopak Terminals', GSPL: 'Gujarat State Petronet' }[s] || s);

// 6) Multiples (nearest half-turn): base = own median × sector move; bull = no move; bear = own 25th pct × move
const MULT = { base: half(FM.median * kPe), bull: half(FM.median), bear: half(peP25 * kPe) };
const evMULT = { base: half(evMed * kEv), bull: half(evMed), bear: half(evP25 * kEv) };
const SENS = { natural: half(FM.median * (1 + sens.natural / 100)), gas: half(FM.median * (1 + sens.gas / 100)), withAvtl: half(FM.median * (1 + sens.withAvtl / 100)), exWf: half(exMed * kPe), mosl: 35, now: half(sepNow) };
const epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) }, ebitdaSep = sep(F.ebitda);
const at = x => Math.round(x * epsSep.base / 5) * 5;
// SOTP view: Aegis ex-AVTL EPS at the base multiple + AVTL stake at market less 20% (§7c listed-stake precedent)
const avEpsSep = 0.4471 * 380 / shares; // AVTL Sep-28E profit ~Rs380 cr (our minorities build), Aegis share per Aegis share
const sotpView = Math.round(((epsSep.base - avEpsSep) * MULT.base + avPerSh * 0.8) / 5) * 5;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const ST = D.street.brokers, medTp = medOf(ST.map(s => s.tp));

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, n0, n1, pc, pc1, half, pct, medOf, b, price, shares, mcap, sep, SA, SQ, yr, Q1,
  GB, gasBld, MI, patPreMi, AV, avPx, avStake, avPerSh, avEpsSep, sotpView, fyOf, FM, peP25, peP75, fwdWeekly, byFyPe, wfEps, exMed, fwdNow, sepNow, trailEps, trailPe,
  evSeries, evMed, evP25, evP75, evNow, PEERS, P, MED5, MV, USED, EXCL, PR, peMove, evMove, kPe, kEv, sens, shortName,
  MULT, evMULT, SENS, epsSep, ebitdaSep, at, BM, mv, rating, buyBelow, sellAbove, ST, medTp, CL };

if (require.main === module) {
  console.log('gas', gasBld.map(r => `${r.y} ${n0(r.lg)}+${n0(r.di)}+${n0(r.am)}=${n0(r.e)}/${n0(r.model)}`).join(' | '), 'patPreMi', patPreMi.map(n0));
  console.log('AVTL stake', n0(avStake), 'per sh', n1(avPerSh), 'avEpsSep', n1(avEpsSep), 'sotpView', sotpView);
  console.log('PE', n1(FM.median), 'all', n1(FM.medianAll), FM.troughYears, 'p25', n1(peP25), 'p75', n1(peP75), 'n', FM.series.length, 'byFy', JSON.stringify(byFyPe), 'exMed', n1(exMed), 'wfEps', n1(wfEps), 'fwdNow', n1(fwdNow), 'sepNow', n1(sepNow), 'trail', n1(trailPe));
  console.log('EV', evMed, evP25, evP75, 'now', n1(evNow));
  console.log('moves', TAB.map(s => `${s} pe ${MV[s].pe?.toFixed(1)} (med ${MED5[s].pe?.toFixed(1)}) ev ${MV[s].ev?.toFixed(1)}`).join(' | '));
  console.log('peMove', peMove.toFixed(2), 'evMove', evMove.toFixed(2), 'sens', JSON.stringify(sens));
  console.log('MULT', MULT, 'ev', evMULT, 'SENS', SENS, 'epsSep', epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), rating, BM.map(m => [m.key, Math.round(m.value)]), 'buy/sell', buyBelow, sellAbove, 'medTp', medTp);
}
