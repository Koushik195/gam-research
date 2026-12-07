// GMDC initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis). Loads the research JSONs and the
// built model, checks the business-line build (lignite tonnes x realisation, minerals, power, coal) against model revenue
// and EBITDA, checks the other-income build, and derives the EV/EBITDA (primary) and P/E (cross-check) multiples once.
// Peer set (PLAYBOOK §7c "thin peer sets"; matches NMDC.ctx.js): mining PSUs NMDC and COALINDIA are the natural peers (two
// names), so the set is widened to the JSWSTEEL steel set: NMDC, COALINDIA, JSWSTEEL, TATASTEEL, SAIL, JSL. GMDC itself is
// excluded; JINDALSTEL and LLOYDSME are excluded as distorted (as in JSWSTEEL.ctx.js). Sub-sets are sensitivity rows.
// Method (PLAYBOOK §4/§7c, rule as written; GAM Research decision of 1-Dec on regime breaks):
//   Own ONE-YEAR-FORWARD EV/EBITDA on every weekly close from Apr-2021, EV = market value − net cash from the last March
//   balance sheet published by then, EBITDA = next full fiscal year's (Screener; our FY27E/FY28E for recent dates).
//   Trough years (forward EBITDA < half the best of the prior three) are left out. Sector move = the peers' trailing
//   EV/EBITDA at the 30-Sep-2026 close vs their five-year medians. Base = own median x (1 + move), nearest half-turn.
//   Bull = own median since the Sep-2025 re-rating (post-break window) x the peers' move over that window; bear = the
//   multiple of the only covering broker (Nuvama, 6x). The post-break and pre-break medians are sensitivity rows.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'GMDCLTD', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const rupee = o => typeof o === 'string' ? o.replace(/Rs(?=[0-9])/g, '₹') : Array.isArray(o) ? o.map(rupee) : o && typeof o === 'object' ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, rupee(v)])) : o;
const C = rupee(rd('company.json')), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'GMDCLTD.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'GMDCLTD', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FROM5 = '2021-09-30', BREAK = '2025-09-01';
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
  const lig = BL.ligniteMt[i] * BL.ligniteReal[i] / 10, coal = BL.coalMt[i] * BL.coalPrice[i] / 10;
  const eMin = BL.ligniteMt[i] * BL.miningEbitdaPerT[i] / 10, eCoal = BL.coalMt[i] * BL.coalEbitdaPerT[i] / 10;
  const rev = lig + BL.mineralsRev[i] + BL.powerRev[i] + coal - BL.interSeg[i], ebitda = eMin + BL.powerEbitda[i] + eCoal + BL.corporate[i];
  return { y, mt: BL.ligniteMt[i], real: BL.ligniteReal[i], ept: BL.miningEbitdaPerT[i], lig, min: BL.mineralsRev[i], pow: BL.powerRev[i], coal, coalMt: BL.coalMt[i], inter: BL.interSeg[i], rev, eMin, ePow: BL.powerEbitda[i], eCoal, corp: BL.corporate[i], ebitda, gap: (F.sales[i] / rev - 1) * 100, gapE: (F.ebitda[i] / ebitda - 1) * 100 };
});
bld.forEach(r => { if (Math.abs(r.gap) > 0.3 || Math.abs(r.gapE) > 0.3) throw new Error(`GMDC build check failed ${r.y}: revenue gap ${r.gap.toFixed(2)}%, EBITDA gap ${r.gapE.toFixed(2)}%`); });

// 2) Other income: treasury interest on the engine's net treasury + built non-treasury items; reconcile to FY26 and TTM
const T = C.treasuryMar26, OT = AS.otherTreasury.base;
const tre0 = (A.cash[b] || 0) + (A.investments[b] || 0) + OT - (A.borrowings[b] || 0);
const oiRows = []; { let open = tre0; F.years.forEach((y, i) => { const tInt = AS.treasuryYield[i] / 100 * Math.max(open, 0);
  oiRows.push({ y, open, tInt, nonT: AS.otherIncome[i], total: F.otherIncome[i] }); open = F.treasury[i]; }); }
oiRows.forEach(r => { if (Math.abs(r.tInt + r.nonT - r.total) > 2) throw new Error(`GMDC other-income check ${r.y}`); });
const QX = S.schedules.quarters['Other Income']['Other income normal'];
const ttmOI = ['Sep 2025', 'Dec 2025', 'Mar 2026', 'Jun 2026'].reduce((s, q) => s + QX[q], 0); // before exceptional items
const owcAdd = F.owcChange.reduce((s, x) => s + x, 0);

// 3) Own forward EV/EBITDA and P/E (weekly). Net cash by balance-sheet year: Mar-25 and Mar-26 from AR FY26 (cash, bank
// deposits, deposits with GSFS, investments, less borrowings; Mar-26 also the GST credit); Mar-23 and Mar-24 = CARE's
// unencumbered liquidity + investments − borrowings; Mar-20 to Mar-22 = Screener cash + investments − borrowings (deposit
// split not sourced: understated, so the 2021-22 multiples are overstated; they still rank below the median).
const ncBy = { 2020: 361, 2021: 565, 2022: 685, 2023: 2589, 2024: 2363, 2025: 2985, 2026: Math.round(tre0) };
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const ebitdaBy = {}, epsBy = {}, epsXBy = {};
const PFP = S.schedules['profit-loss']['Net Profit']['Profit for PE']; // profit before exceptional items
A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2, 4); ebitdaBy[y] = A.ebitda[i]; epsBy[y] = A.eps[i]; epsXBy[y] = PFP[`Mar ${y}`] != null ? PFP[`Mar ${y}`] / shares : A.eps[i]; });
F.years.forEach((l, i) => { const y = 2000 + +l.slice(2, 4); ebitdaBy[y] = F.ebitda[i]; epsBy[y] = F.eps[i]; epsXBy[y] = F.eps[i]; });
const ncAt = d => ncBy[d.slice(5) >= '05-31' ? +d.slice(0, 4) : +d.slice(0, 4) - 1];
const troughOf = by => f => { const pk = Math.max(...[by[f - 1], by[f - 2], by[f - 3]].filter(v => v != null)); return !(by[f] > 0) || by[f] < 0.5 * pk; };
const troughE = troughOf(ebitdaBy), troughP = troughOf(epsBy), troughPX = troughOf(epsXBy);
const pxAll = S.charts.price.Price.filter(([d]) => d >= FROM && d <= ASOF);
if (pxAll[pxAll.length - 1][0] < ASOF) pxAll.push([ASOF, price]);
const evRows = pxAll.map(([d, p]) => ({ d, fy: fyOf(d), m: (p * shares - ncAt(d)) / ebitdaBy[fyOf(d)], pe: p / epsBy[fyOf(d)], peX: p / epsXBy[fyOf(d)], t: troughE(fyOf(d)), tp: troughP(fyOf(d)), tpx: troughPX(fyOf(d)) }));
const stats = v => ({ med: medOf(v), p25: pct(v, 0.25), p75: pct(v, 0.75), n: v.length });
const fyTag = r => `FY${String(r.fy).slice(2)}`;
const kept = evRows.filter(r => !r.t);
const OWN = stats(kept.map(r => r.m)), OWNALL = stats(evRows.map(r => r.m));
const POST = stats(kept.filter(r => r.d >= BREAK).map(r => r.m)), PRE = stats(kept.filter(r => r.d < BREAK).map(r => r.m));
const evSeries = kept.map(r => [r.d, Math.round(r.m * 100) / 100]);
const evTrough = [...new Set(evRows.filter(r => r.t).map(fyTag))];
const evByFy = {}; evRows.forEach(r => (evByFy[fyTag(r)] ||= []).push(r.m));
const PEOWNX = stats(evRows.filter(r => !r.tpx).map(r => r.peX)), PEOWN = stats(evRows.filter(r => !r.tp).map(r => r.pe)), PEPOSTX = stats(evRows.filter(r => !r.tpx && r.d >= BREAK).map(r => r.peX));
const peTroughX = [...new Set(evRows.filter(r => r.tpx).map(fyTag))];
const FM = forwardMedian('GMDCLTD', M); // house function on reported EPS: reference row
const evNowSep = (mcap - sep(F.treasury)) / sep(F.ebitda), evNowFy28 = (mcap - tre0) / F.ebitda[1], evNowFy27 = (mcap - tre0) / F.ebitda[0], peNowFy28 = price / F.eps[1];

// 4) Sector move: peers vs their own five-year medians (base) and since the break (for the post-break rows)
const SET = D.peers.set, EXCL = Object.keys(D.peers.excluded), WIDE = D.peers.metalsSensitivity, ALLP = ['GMDCLTD', ...new Set([...SET, ...EXCL, ...WIDE])];
const PEERS = peersAsOf(ALLP, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (s, ch, k) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8')).charts?.[ch]?.[k] || [];
const medFrom = (s, ch, k, from) => medOf(ser(s, ch, k).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]));
const MED = {}, MV = {};
for (const s of ALLP) { MED[s] = { ev: medFrom(s, 'evEbitda', 'EV Multiple', FROM5), pe: medFrom(s, 'pe', 'Price to Earning', FROM5), evB: medFrom(s, 'evEbitda', 'EV Multiple', BREAK), peB: medFrom(s, 'pe', 'Price to Earning', BREAK) };
  MV[s] = { ev: (P[s].evEbitda / MED[s].ev - 1) * 100, pe: (P[s].pe / MED[s].pe - 1) * 100, evB: (P[s].evEbitda / MED[s].evB - 1) * 100, peB: (P[s].pe / MED[s].peB - 1) * 100 }; }
const moveOf = (set, k = 'ev') => medOf(set.map(s => MV[s][k]));
const evMove = moveOf(SET), peMove = moveOf(SET, 'pe'), evMoveB = moveOf(SET, 'evB'), peMoveB = moveOf(SET, 'peB'), kEv = 1 + evMove / 100, kPe = 1 + peMove / 100;
const MINING = ['NMDC', 'COALINDIA'], STEEL = SET.filter(s => !MINING.includes(s));
const sens = { miningOnly: moveOf(MINING), steelOnly: moveOf(STEEL), withDistorted: moveOf([...SET, ...EXCL]), metals: moveOf([...SET, ...WIDE]) };
const shortName = s => ({ GMDCLTD: 'GMDC', NMDC: 'NMDC', COALINDIA: 'Coal India', JSWSTEEL: 'JSW Steel', TATASTEEL: 'Tata Steel', SAIL: 'SAIL', JSL: 'Jindal Stainless', JINDALSTEL: 'Jindal Steel', LLOYDSME: 'Lloyds Metals', HINDALCO: 'Hindalco', VEDL: 'Vedanta', NATIONALUM: 'NALCO', HINDZINC: 'Hindustan Zinc' }[s] || s);

// 5) Multiples (nearest half-turn)
const ST = D.street.brokers, NUV = ST.find(s => s.broker === 'Nuvama');
const MULT = { base: half(OWN.med * kEv), bull: half(POST.med * (1 + evMoveB / 100)), bear: parseFloat(NUV.multiple) };
const peMULT = { base: half(PEOWNX.med * kPe), bull: half(PEPOSTX.med * (1 + peMoveB / 100)), bear: half(NUV.tp / NUV.eps.FY28E) }; // bear = Nuvama's target ÷ its FY28E EPS
const ebitdaSep = sep(F.ebitda), ncSep = sep(F.treasury), epsSep = { base: sep(F.eps), bull: sep(SC.bull.eps), bear: sep(SC.bear.eps) };
const evAt = x => Math.round((x * ebitdaSep + ncSep) / shares); // value per share at a given multiple
const impliedMult = (price * shares - ncSep) / ebitdaSep; // what the price pays for Sep-28E EBITDA
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, BREAK, n0, n1, n2, pc, pc1, half, pct, medOf, b, price, shares, mcap, sep, fyIdx,
  bld, T, OT, tre0, oiRows, ttmOI, owcAdd, ncBy, evRows, OWN, OWNALL, POST, PRE, evSeries, evTrough, evByFy, PEOWN, PEOWNX, PEPOSTX, peTroughX, FM, evNowSep, evNowFy28, evNowFy27, peNowFy28,
  SET, EXCL, WIDE, MINING, STEEL, PEERS, P, MED, MV, evMove, peMove, evMoveB, peMoveB, kEv, kPe, sens, shortName, MULT, peMULT, ebitdaSep, ncSep, epsSep, evAt, impliedMult, BM, mv, rating, buyBelow, sellAbove, ST, NUV };

if (require.main === module) {
  console.log('build', bld.map(r => [r.y, Math.round(r.rev), Math.round(r.ebitda), r.gap.toFixed(2), r.gapE.toFixed(2)]));
  console.log('OI', oiRows.map(r => [r.y, Math.round(r.open), Math.round(r.tInt), r.nonT, Math.round(r.total)]), 'ttm', ttmOI, 'owcAdd', Math.round(owcAdd), 'tre0', tre0);
  console.log('EV own', OWN, 'trough', evTrough, '| all', OWNALL, '| post', POST, '| pre', PRE);
  console.log('EV byFy', Object.entries(evByFy).map(([f, v]) => `${f}:${medOf(v).toFixed(2)}(${v.length})`).join(' '), 'now Sep28', evNowSep.toFixed(2), 'FY28', evNowFy28.toFixed(2), 'implied', impliedMult.toFixed(2));
  console.log('PE exExc', PEOWNX, peTroughX, 'reported', PEOWN, 'post', PEPOSTX, 'FM', FM.median, FM.medianAll, FM.troughYears);
  console.log('moves', Object.entries(MV).map(([s, v]) => `${s} ev ${v.ev.toFixed(1)} pe ${v.pe.toFixed(1)} evB ${v.evB.toFixed(1)}`).join(' | '));
  console.log('evMove', evMove.toFixed(2), 'peMove', peMove.toFixed(2), 'B', evMoveB.toFixed(2), peMoveB.toFixed(2), 'sens', JSON.stringify(Object.fromEntries(Object.entries(sens).map(([k, v]) => [k, +v.toFixed(2)]))));
  console.log('MULT', MULT, 'pe', peMULT, 'ebitdaSep', Math.round(ebitdaSep), 'ncSep', Math.round(ncSep), 'tp', V.tp, 'up', V.upside.toFixed(1), rating, 'methods', BM.map(m => [m.key, n1(m.value)]));
}
