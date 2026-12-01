// NMDC initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis). Loads the research JSONs and the
// built model, checks the business-line build (ore tonnes x realisation, pellets, coal, other) against model revenue and
// EBITDA, checks the other-income build, and derives the EV/EBITDA (primary) and P/E (cross-check) multiples once.
// Method (PLAYBOOK §4/§7c; metals construction as in JSWSTEEL.ctx.js):
//   Own ONE-YEAR-FORWARD EV/EBITDA on every weekly close from the NMDC Steel demerger (record date 28-Oct-2022; §4: "from
//   listing / demerger if later"), EV = market value − (cash + investments − borrowings) from the last March balance sheet
//   published by then (results by end-May), EBITDA = next full fiscal year's (Screener consolidated operating profit; our
//   FY27E/FY28E for recent dates). Trough years (forward EBITDA < half the best of the prior three) are left out.
//   Sector move: peers' trailing EV/EBITDA at the 30-Sep-2026 close vs their own medians over the SAME window (from
//   28-Oct-2022; §7c A21), median of the widened set (mining COALINDIA + the JSWSTEEL steel set), NMDC and distorted names
//   excluded. Base = own median x (1 + move); bull = own median (or base if the move is a re-rating); bear = own 25th
//   percentile x (1 + move); nearest half-turn. P/E cross-check: same construction on reported EPS.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NMDC', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NMDC.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'NMDC', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2022-10-28', FROM5 = '2021-04-01';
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
const fyIdx = fy => A.labels.indexOf(fy);

// 1) Business-line build vs model revenue and EBITDA
const BL = AS.build, bld = F.years.map((y, i) => {
  const ore = BL.qty[i] * BL.realisation[i] / 10, pel = BL.pelletMt[i] * BL.pelletPrice[i] / 10, coal = BL.coalMt[i] * BL.coalPrice[i] / 10, oth = BL.otherRev[i];
  const eOre = BL.qty[i] * BL.ebitdaPerT[i] / 10, ePel = BL.pelletMt[i] * BL.pelletEbitdaPerT[i] / 10, eCoal = BL.coalMt[i] * BL.coalEbitdaPerT[i] / 10;
  const rev = ore + pel + coal + oth, ebitda = eOre + ePel + eCoal;
  return { y, qty: BL.qty[i], real: BL.realisation[i], ept: BL.ebitdaPerT[i], ore, pel, coal, oth, rev, eOre, ePel, eCoal, ebitda, gap: (F.sales[i] / rev - 1) * 100, gapE: (F.ebitda[i] / ebitda - 1) * 100 };
});
bld.forEach(r => { if (Math.abs(r.gap) > 0.3 || Math.abs(r.gapE) > 0.3) throw new Error(`NMDC build check failed ${r.y}: revenue ${n0(F.sales[F.years.indexOf(r.y)])} vs ${n0(r.rev)}, EBITDA gap ${r.gapE.toFixed(2)}%`); });

// 2) Other income: treasury interest on the engine's net treasury + built non-treasury items; reconcile to FY26 and TTM
const tre0 = (A.cash[b] || 0) + (A.investments[b] || 0) - (A.borrowings[b] || 0);
const GROSSUP = (A.borrowings[b] || 0) - (A.investments[b] || 0);
const oiRows = []; { let open = tre0; F.years.forEach((y, i) => { const tInt = AS.treasuryYield[i] / 100 * Math.max(open, 0);
  oiRows.push({ y, open, tInt, nonT: AS.otherIncome[i], total: F.otherIncome[i] }); open = F.treasury[i]; }); }
oiRows.forEach(r => { if (Math.abs(r.tInt + r.nonT - r.total) > 2) throw new Error(`NMDC other-income check ${r.y}`); });
const ttmOI = M.quarterly.otherIncome.slice(-4).reduce((s, x) => s + x, 0);
const owcAdd = F.owcChange.reduce((s, x) => s + x, 0); // engine working-capital build FY27-29E (engine limit)

// 3) Own forward EV/EBITDA (weekly)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const ebitdaBy = {}, ncBy = {}, epsBy = {}, epsXBy = {};
A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2, 4); ebitdaBy[y] = A.ebitda[i]; ncBy[y] = (A.cash[i] || 0) + (A.investments[i] || 0) - (A.borrowings[i] || 0); epsBy[y] = A.eps[i]; });
F.years.forEach((l, i) => { const y = 2000 + +l.slice(2, 4); ebitdaBy[y] = F.ebitda[i]; epsBy[y] = F.eps[i]; });
const PFP = S.schedules['profit-loss']['Net Profit']['Profit for PE']; // EPS before exceptional items (FY23 +₹928 cr, FY24 −₹206 cr)
Object.keys(epsBy).forEach(y => { epsXBy[y] = PFP[`Mar ${y}`] != null && y <= 2026 ? PFP[`Mar ${y}`] / shares : epsBy[y]; });
const ncAt = d => ncBy[d.slice(5) >= '05-31' ? +d.slice(0, 4) : +d.slice(0, 4) - 1];
const troughOf = by => f => { const pk = Math.max(...[by[f - 1], by[f - 2], by[f - 3]].filter(v => v != null)); return !(by[f] > 0) || by[f] < 0.5 * pk; };
const troughE = troughOf(ebitdaBy), troughP = troughOf(epsBy), troughPX = troughOf(epsXBy);
const pxAll = S.charts.price.Price.filter(([d]) => d >= FROM5 && d <= ASOF);
if (pxAll[pxAll.length - 1][0] < ASOF) pxAll.push([ASOF, price]);
const evRows = pxAll.map(([d, p]) => ({ d, fy: fyOf(d), m: (p * shares - ncAt(d)) / ebitdaBy[fyOf(d)], pe: p / epsBy[fyOf(d)], peX: p / epsXBy[fyOf(d)], t: troughE(fyOf(d)), tp: troughP(fyOf(d)), tpx: troughPX(fyOf(d)) }));
const stats = v => ({ med: medOf(v), p25: pct(v, 0.25), p75: pct(v, 0.75), n: v.length });
const win = evRows.filter(r => r.d >= FROM);
const OWN = stats(win.filter(r => !r.t).map(r => r.m)), OWN5 = stats(evRows.filter(r => !r.t).map(r => r.m));
const evSeries = win.filter(r => !r.t).map(r => [r.d, Math.round(r.m * 100) / 100]);
const evTrough5 = [...new Set(evRows.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))], evTroughWin = [...new Set(win.filter(r => r.t).map(r => `FY${String(r.fy).slice(2)}`))];
const evByFy = {}; win.forEach(r => (evByFy[`FY${String(r.fy).slice(2)}`] ||= []).push(r.m));
const PEOWN = stats(win.filter(r => !r.tp).map(r => r.pe)), PEOWNX = stats(win.filter(r => !r.tpx).map(r => r.peX)), PEOWN5 = stats(evRows.filter(r => !r.tp).map(r => r.pe));
const FM = forwardMedian('NMDC', M); // house function since Apr-2021 on reported EPS: reference row
const evNowSep = (mcap - sep(F.treasury)) / sep(F.ebitda), evNowFy28 = (mcap - tre0) / F.ebitda[1], peNowFy28 = price / F.eps[1];

// 4) Sector move: peers vs their own medians over the same window (and five-year, sensitivity)
const SET = D.peers.set, EXCL = Object.keys(D.peers.excluded), WIDE = D.peers.metalsSensitivity, ALLP = ['NMDC', ...new Set([...SET, ...EXCL, ...WIDE])];
const PEERS = peersAsOf(ALLP, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (s, ch, k) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || [];
const medFrom = (s, ch, k, from) => medOf(ser(s, ch, k).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const MED = {}, MV = {};
for (const s of ALLP) { MED[s] = { ev: medFrom(s, 'evEbitda', 'EV Multiple', FROM), pe: medFrom(s, 'pe', 'Price to Earning', FROM), ev5: medFrom(s, 'evEbitda', 'EV Multiple', '2021-09-30'), pe5: medFrom(s, 'pe', 'Price to Earning', '2021-09-30') };
  MV[s] = { ev: (P[s].evEbitda / MED[s].ev - 1) * 100, pe: (P[s].pe / MED[s].pe - 1) * 100, ev5: (P[s].evEbitda / MED[s].ev5 - 1) * 100, pe5: (P[s].pe / MED[s].pe5 - 1) * 100 }; }
const moveOf = (set, k = 'ev') => medOf(set.map(s => MV[s][k]));
const evMove = moveOf(SET), peMove = moveOf(SET, 'pe'), kEv = 1 + evMove / 100, kPe = 1 + peMove / 100;
const STEEL = SET.filter(s => s !== 'COALINDIA');
const sens = { ev5: moveOf(SET, 'ev5'), miningOnly: moveOf(['COALINDIA']), miningGmdc: moveOf(['COALINDIA', 'GMDCLTD']), steelOnly: moveOf(STEEL), withDistorted: moveOf([...SET, ...EXCL]), metals: moveOf([...SET, ...WIDE]) };
const shortName = s => ({ NMDC: 'NMDC', COALINDIA: 'Coal India', GMDCLTD: 'GMDC', JSWSTEEL: 'JSW Steel', TATASTEEL: 'Tata Steel', SAIL: 'SAIL', JSL: 'Jindal Stainless', JINDALSTEL: 'Jindal Steel', LLOYDSME: 'Lloyds Metals', HINDALCO: 'Hindalco', VEDL: 'Vedanta', NATIONALUM: 'NALCO', HINDZINC: 'Hindustan Zinc' }[s] || s);

// 5) Multiples (nearest half-turn)
const MULT = { base: half(OWN.med * kEv) }; MULT.bull = Math.max(MULT.base, half(OWN.med)); MULT.bear = half(OWN.p25 * kEv);
const peMULT = { base: half(PEOWN.med * kPe) }; peMULT.bull = Math.max(peMULT.base, half(PEOWN.med)); peMULT.bear = half(PEOWN.p25 * kPe);
const ebitdaSep = sep(F.ebitda), ncSep = sep(F.treasury), epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const evAt = x => Math.round((x * ebitdaSep + ncSep) / shares); // value per share at a given multiple
const evAtWc = x => Math.round((x * ebitdaSep + ncSep + (F.owcChange[0] + F.owcChange[1] + F.owcChange[2] / 2)) / shares); // with working capital held flat
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers, postQ1 = ST.filter(s => s.date >= '2026-08-14'), medTp = medOf(ST.map(s => s.tp)), medPost = medOf(postQ1.map(s => s.tp));

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, n0, n1, n2, pc, pc1, half, pct, medOf, b, price, shares, mcap, sep, fyIdx,
  bld, tre0, GROSSUP, oiRows, ttmOI, owcAdd, evRows, OWN, OWN5, evSeries, evTrough5, evTroughWin, evByFy, PEOWN, PEOWNX, PEOWN5, FM, evNowSep, evNowFy28, peNowFy28,
  SET, EXCL, WIDE, STEEL, PEERS, P, MED, MV, evMove, peMove, kEv, kPe, sens, shortName, MULT, peMULT, ebitdaSep, ncSep, epsSep, evAt, evAtWc, BM, mv, rating, buyBelow, sellAbove, ST, postQ1, medTp, medPost };

if (require.main === module) {
  console.log('build', bld.map(r => [r.y, Math.round(r.rev), Math.round(r.ebitda), r.gap.toFixed(2), r.gapE.toFixed(2)]));
  console.log('OI', oiRows.map(r => [r.y, Math.round(r.open), Math.round(r.tInt), r.nonT, Math.round(r.total)]), 'ttm', ttmOI, 'grossup', GROSSUP, 'owcAdd', Math.round(owcAdd));
  console.log('EV own (demerger)', OWN, 'trough', evTroughWin, '| since 2021', OWN5, evTrough5);
  console.log('EV byFy', Object.entries(evByFy).map(([f, v]) => `${f}:${medOf(v).toFixed(2)}(${v.length})`).join(' '), 'now Sep28', evNowSep.toFixed(2), 'FY28', evNowFy28.toFixed(2));
  console.log('PE own', PEOWN, 'exExc', PEOWNX, '5y', PEOWN5, 'FM', FM.median, FM.medianAll, FM.troughYears);
  console.log('moves', Object.entries(MV).map(([s, v]) => `${s} ev ${v.ev.toFixed(1)} pe ${v.pe.toFixed(1)} ev5 ${v.ev5.toFixed(1)}`).join(' | '));
  console.log('evMove', evMove.toFixed(2), 'peMove', peMove.toFixed(2), 'sens', JSON.stringify(Object.fromEntries(Object.entries(sens).map(([k, v]) => [k, +v.toFixed(2)]))));
  console.log('MULT', MULT, 'pe', peMULT, 'ebitdaSep', Math.round(ebitdaSep), 'ncSep', Math.round(ncSep), 'tp', V.tp, 'up', V.upside.toFixed(1), rating, 'medTp', medTp, medPost, 'methods', BM.map(m => [m.key, n1(m.value)]), 'wcflat@base', evAtWc(MULT.base));
}
