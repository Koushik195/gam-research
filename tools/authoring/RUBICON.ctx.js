// Rubicon Research initiation: shared context for the Part B files (research.js, part2-6). As of 30-Sep-2026 (Q1FY27 basis).
//
// ===================== PEER SET AND WINDOW (no new set: the pharma set settled on 23-Nov-2026, PLAYBOOK §7c) ==============
// Sector move: SUNPHARMA, DIVISLAB, TORNTPHARM, ZYDUSLIFE, CIPLA, AUROPHARMA, ALKEM, IPCALAB, ABBOTINDIA (nine names; LUPIN,
//     GLENMARK, BIOCON, LAURUSLABS, DRREDDY, MANKIND excluded as in §7c). Rubicon is not in the set (listed 16-Oct-2025).
// Own window: Rubicon listed on 16-Oct-2025 (IPO Rs485, first close Rs628). As LGEINDIA (listed 14-Oct-2025, same month)
//     did, the listing quarter (16-Oct to 31-Dec-2025) is skipped and the window is 1-Jan-2026 to 30-Sep-2026: nine months of
//     daily closes plus the 30-Sep close. Twelve post-IPO months do not exist yet. Here the listing quarter was the CHEAPEST
//     part of the history (forward P/E ~30x), so skipping it raises the median; the from-listing median is a sensitivity row.
// Same-window sector move (HYUNDAI / BAJAJHFL / ANTHEM / LGEINDIA rule): the nine peers' trailing P/E (EV/EBITDA) at the 30-Sep
//     close vs each peer's median over 1-Jan-2026 to 30-Sep-2026; median of the nine. Computed here (no settled figure exists
//     for this window): +7.59% P/E, +3.51% EV/EBITDA at the time of writing.
// Regime break (1-Dec rule): Rubicon re-rated from ~32-38x forward (Jan-May 2026) to ~51-69x (Jun-Sep 2026) after Q4FY26 and
//     Q1FY27 beats. Published on the rule as written; the post-break window (since 1-Jun-2026 x the peers' move over it) is the
//     first flagged sensitivity row and is on the cover.
// =========================================================================================================================
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'RUBICON', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'RUBICON.json'), 'utf8'));
const RAW = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'RUBICON', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2025-10-16', WIN = '2026-01-01', BREAK = '2026-06-01', ISSUE = 485;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2;
const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pctl = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { if (!d) return 'undated'; const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const SRC = 'Rubicon Research annual report, results, presentations and calls; Screener.in (consolidated); GAM Research';
const b = A.labels.length - 1, ai = fy => A.labels.indexOf(fy);
const YRS = F.years, sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const price = M.price.last, SHARES = F.shares, mcap = price * SHARES;
const SA = SG.annual, SQ = SG.quarterly, Q1 = C.q1fy27, FY26 = C.fy26;

// 1) Two-line build (assumptions.businessLines) must sum to model revenue
const BL = AS.businessLines;
const US = []; { let u = BL.base.us; YRS.forEach((_, i) => { u *= 1 + BL.growth.us[i] / 100; US.push(u); }); }
const ROW = BL.row.slice(), buildTot = YRS.map((_, i) => US[i] + ROW[i]);
if (Math.abs((BL.base.us + BL.base.row) / A.sales[b] - 1) > 0.002) throw new Error(`RUBICON build base ${BL.base.us + BL.base.row} != FY26 ${A.sales[b]}`);
YRS.forEach((y, i) => { if (Math.abs(buildTot[i] / F.sales[i] - 1) > 0.003) throw new Error(`RUBICON build ${y}: ${n0(buildTot[i])} != model ${n0(F.sales[i])}`); });
// R&D-productivity cross-check of the revenue path (company yardstick): FY28 = FY25 + x * Rs278 cr; FY29 = FY26 + x * Rs380 cr
const RDP = { spend28: 278, spend29: 380, base25: 1284.3, base26: 1754.0 };
const rdMult28 = (US[1] + ROW[1] - 108 - RDP.base25) / RDP.spend28, rdMult29 = (US[2] + ROW[2] - 128 - RDP.base26) / RDP.spend29; // ex-Arinna/other

// 2) Other income build (must equal assumptions.otherIncome): FY27 = Q1 actual + 6.5% on IPO deposits (avg Rs40 cr, 3 quarters) + other
const TY = 6.5, Q1OI = Q1.otherIncomeRecurring + Q1.otherIncomeOneOff, IPO_DEP_AVG = 40, WORK_CASH = 30, MISC = 1.0;
const oiBuild = [Q1OI + TY / 100 * IPO_DEP_AVG * 0.75 + MISC * 0.75, TY / 100 * WORK_CASH + MISC, TY / 100 * WORK_CASH + MISC];
const oiOk = YRS.every((y, i) => Math.abs(oiBuild[i] - AS.otherIncome[i]) <= 0.1);
// 3) Interest build: FY27 = Q1 actual + 3 x Rs9.5 cr; FY28-29 ~Rs330-345 cr of debt at ~11% all-in
const intBuild = [Q1.interest + 3 * 9.5, 0.11 * 345, 0.11 * 330];
const intOk = YRS.every((y, i) => Math.abs(intBuild[i] - AS.interest[i]) <= 0.5);

// 4) Net cash / debt: engine path (Screener cash + investments − borrowings incl. leases) and company figures
const ND0 = (A.cash[b] || 0) + (A.investments[b] || 0) - (A.borrowings[b] || 0);
const cashPath = [ND0, ...F.treasury];

// 5) Forward P/E on every close since WIN (+ the 30-Sep close): price ÷ next full fiscal year's EPS (our FY27E / FY28E)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const pl = RAW.tables['profit-loss'], epsRep = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
const epsU = F.pat.map(p => p / SHARES), byFy = { 2026: epsRep[2026], 2027: epsU[0], 2028: epsU[1], 2029: epsU[2] };
const pxAll = RAW.charts.price.Price.filter(([d]) => d <= ASOF); if (pxAll.at(-1)[0] < ASOF) pxAll.push([ASOF, price]);
const px = pxAll.filter(([d]) => d >= WIN);
const seriesOn = (pts, by) => pts.map(([d, p]) => [d, Math.round(p / by[fyOf(d)] * 10) / 10]);
const stat = s => { const v = s.map(x => x[1]); return { med: medOf(v), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const sPe = seriesOn(px, byFy), HB = stat(sPe);
const sPeAll = seriesOn(pxAll, byFy), HALL = stat(sPeAll);
const HB_brk = stat(sPe.filter(([d]) => d >= BREAK)), HB_pre = stat(sPe.filter(([d]) => d < BREAK)), HB_h2 = stat(sPe.filter(([d]) => d >= '2026-04-01'));
const FM = forwardMedian('RUBICON', M, { from: WIN });
const fwdNow = price / epsU[1], peFY27 = price / epsU[0], peSep = price / sep(epsU);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;
const monthly = Object.entries(sPeAll.reduce((o, [d, v]) => ((o[d.slice(0, 7)] = o[d.slice(0, 7)] || []).push(v), o), {})).map(([m, v]) => [m, Math.round(medOf(v) * 10) / 10]);

// 6) Sector factor: nine pharma peers' trailing P/E (EV/EBITDA) at the 30-Sep close vs their medians over the same window
const PEER_SET = D.peers.set, CTX = D.peers.usGenerics;
const PEERS = peersAsOf([...new Set([...PEER_SET, ...CTX, 'RUBICON'])], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const raw = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const medFrom = (sym, ch, key, from, to = ASOF) => medOf((raw(sym).charts?.[ch]?.[key] || []).filter(([d, x]) => d >= from && d <= to && x > 0).map(x => x[1]));
const moveOver = (from, ch, key, field) => { const dr = Object.fromEntries(PEER_SET.map(s => [s, (P[s][field] / medFrom(s, ch, key, from) - 1) * 100])); return { dr, med: medOf(Object.values(dr)) }; };
const SW = moveOver(WIN, 'pe', 'Price to Earning', 'pe'), SWEV = moveOver(WIN, 'evEbitda', 'EV Multiple', 'evEbitda');
const SL = moveOver(LISTED, 'pe', 'Price to Earning', 'pe'), SB = moveOver(BREAK, 'pe', 'Price to Earning', 'pe');
const SECTOR = Math.round(SW.med * 100) / 100, SECTOR_EV = Math.round(SWEV.med * 100) / 100;
const k = 1 + SECTOR / 100, kev = 1 + SECTOR_EV / 100, kL = 1 + SL.med / 100, kB = 1 + SB.med / 100;
const drW = SW.dr, ownMove = (P.RUBICON.pe / medFrom('RUBICON', 'pe', 'Price to Earning', WIN) - 1) * 100;
const shortName = s => ({ SUNPHARMA: 'Sun Pharma', DIVISLAB: "Divi's Labs", TORNTPHARM: 'Torrent Pharma', ZYDUSLIFE: 'Zydus Lifesciences', CIPLA: 'Cipla', AUROPHARMA: 'Aurobindo Pharma', ALKEM: 'Alkem Labs', IPCALAB: 'Ipca Labs', ABBOTINDIA: 'Abbott India', LUPIN: 'Lupin', GLENMARK: 'Glenmark', DRREDDY: "Dr Reddy's", GRANULES: 'Granules', MARKSANS: 'Marksans', CAPLIPOINT: 'Caplin Point', RUBICON: 'Rubicon Research', BIOCON: 'Biocon', LAURUSLABS: 'Laurus Labs', MANKIND: 'Mankind Pharma' }[s] || s);

// 7) Target multiples (derived): median / 75th / 25th percentile × same-window factor, nearest half-turn
const MULT = { base: half(HB.med * k), bull: half(HB.p75 * k), bear: half(HB.p25 * k) };

// 8) Forward EV/EBITDA on the same closes: EV = price × shares + net debt (Mar-26 Screener net cash Rs62 cr until the Q1
//    balance sheet on 14-Aug-2026, then company net debt Rs86 cr; <0.5% of EV either way) ÷ next year's EBITDA
const ndAt = d => (d >= '2026-08-14' ? Q1.balance.netDebt : -ND0);
const ebBy = { 2027: F.ebitda[0], 2028: F.ebitda[1], 2029: F.ebitda[2] };
const sEv = px.map(([d, p]) => [d, Math.round((p * SHARES + ndAt(d)) / ebBy[fyOf(d)] * 10) / 10]), EVH = stat(sEv);
const EVM = { base: half(EVH.med * kev), bull: half(EVH.p75 * kev), bear: half(EVH.p25 * kev) };
const evNowFwd = (mcap + Q1.balance.netDebt) / F.ebitda[1];

// 9) Checks: assumptions multiples = derivation; target = rounded P/E value in every scenario
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const PEM = AS.valuation.blend.methods.find(x => x.key === 'pe'), EVA = AS.valuation.blend.methods.find(x => x.key === 'ev');
const multOk = ['base', 'bull', 'bear'].every(c => PEM.multiple[c] === MULT[c]), evOk = ['base', 'bull', 'bear'].every(c => EVA.multiple[c] === EVM[c]);
const epsSep28 = mv('pe').metric;
if (!process.env.TP_NOCHECK) {
  if (!oiOk) throw new Error(`RUBICON other income: build ${oiBuild.map(x => x.toFixed(2))} vs ${AS.otherIncome}`);
  if (!intOk) throw new Error(`RUBICON interest: build ${intBuild.map(x => x.toFixed(2))} vs ${AS.interest}`);
  if (!multOk || !evOk) throw new Error(`RUBICON: assumptions multiples differ from the derivation (P/E ${JSON.stringify(MULT)}, EV ${JSON.stringify(EVM)}); run TP_NOCHECK=1 node tools/authoring/RUBICON.mult.js`);
  [['base', V.tp, V], ['bull', SC.bull.tp, SC.bull], ['bear', SC.bear.tp, SC.bear]].forEach(([c, tp, S]) => { const pv = S.blend.methods.find(m => m.key === 'pe').value; if (tp !== Math.round(pv / 10) * 10) throw new Error(`RUBICON ${c} target ${tp} is not the P/E value ${Math.round(pv)}`); });
}

// 10) Reverse DCF (mechanics of src/forecast.js dcf(), flat growth FY28-41E): growth the price needs
const DC = AS.dcf, tTax = AS.taxRate[2] / 100, ke = V.ke;
const dcfAt = g => { let s = F.sales[0], pv = 0, last = null; const n = DC.years;
  for (let kk = 1; kk <= n; kk++) { const sF = (kk - 3 + 1) / (n - 3 + 1); const m = kk < 3 ? F.ebitdaMargin[kk] : F.ebitdaMargin[2] + (DC.fadeMarginTo - F.ebitdaMargin[2]) * sF; const cx = kk < 3 ? F.capex[kk] / F.sales[kk] * 100 : F.capex[2] / F.sales[2] * 100 + (DC.fadeCapexPctTo - F.capex[2] / F.sales[2] * 100) * sF;
    s *= 1 + g / 100; const e = s * m / 100, dep = s * DC.depPctOfSales / 100, f = (e - dep) * (1 - tTax) + dep - s * cx / 100 - F.owcPct / 100 * s * (g / (100 + g)); pv += f / Math.pow(1 + ke / 100, kk - 0.5); last = f; }
  const tv = last * (1 + DC.terminalGrowth / 100) / ((ke - DC.terminalGrowth) / 100) / Math.pow(1 + ke / 100, n);
  return (pv + tv + F.treasury[0]) / SHARES * Math.pow(1 + ke / 100, 0.5); };
let lo = 0, hi = 60; for (let i = 0; i < 50; i++) { const mid = (lo + hi) / 2; if (dcfAt(mid) < price) lo = mid; else hi = mid; }
const gNeeded = (lo + hi) / 2;

// 11) Sensitivity rows (not used in the base)
const peV = (m, e) => Math.round(m * e / 10) * 10;
const epsCagr = cagr(epsRep[2026], epsU[2], 3), salesCagr = cagr(A.sales[b], F.sales[2], 3);
const SENS = [
  { name: `House base: median since 1-Jan-2026 (every close) × ${k.toFixed(4)}`, mult: MULT.base, why: `${n1(HB.med)}x × ${k.toFixed(4)}` },
  { name: `Post-break window since 1-Jun-2026 × peers' move over it (${pc1(SB.med)}); flagged`, mult: half(HB_brk.med * kB), why: `${n1(HB_brk.med)}x × ${kB.toFixed(4)}`, flag: true },
  { name: `From listing (16-Oct-2025) × peers' move over it (${pc1(SL.med)})`, mult: half(HALL.med * kL), why: `${n1(HALL.med)}x × ${kL.toFixed(4)}` },
  { name: 'House forwardMedian (every 5th point since 1-Jan-2026)', mult: half(FM.median * k), why: `${n1(FM.median)}x × ${k.toFixed(4)}` },
  { name: 'Last six months only (Apr-Sep 2026, FY28E EPS)', mult: half(HB_h2.med * k), why: `${n1(HB_h2.med)}x × ${k.toFixed(4)}` },
  { name: 'No sector factor (own median only)', mult: half(HB.med), why: `${n1(HB.med)}x` },
  { name: 'Settled five-year pharma factor for names outside the set (+8.2%, PLAYBOOK §7c)', mult: half(HB.med * 1.082), why: `${n1(HB.med)}x × 1.082` },
  { name: `Growth view: PEG 2.0x on our FY26-29E EPS growth (${n1(epsCagr)}%; not house policy)`, mult: half(2.0 * epsCagr), why: `2.0 × ${n1(epsCagr)}` },
  { name: 'Street: MOFSL 70x 12M forward', mult: 70, why: 'MOFSL, 15-Aug-2026' },
].map(r => ({ ...r, tp: peV(r.mult, epsSep28), up: (r.mult * epsSep28 / price - 1) * 100 }));
const brk = SENS[1];

// 12) Rating and street
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const ST = D.street.brokers, mo = ST[0], medTp = mo.tp, CONS = D.street.consensus;
const atOurs = { fwd12: 70 * (epsU[0] + epsU[1]) / 2, fy28: 70 * epsU[1] };
const implPeAtPrice = price / epsSep28;
const capex6 = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].reduce((s, y) => s + (A.capex[ai(y)] || 0), 0), cfo6 = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].reduce((s, y) => s + (A.cfo[ai(y)] || 0), 0);
const salesCagr5 = cagr(A.sales[ai('FY21')], A.sales[b], 5), divYield = F.dps[0] / price * 100;

module.exports = { fs, path, ROOT, RD, C, D, SG, M, RAW, F, V, A, AS, SC, ASOF, ASOF_TXT, LISTED, WIN, BREAK, ISSUE, n0, n1, pc, pc1, half, cagr, medOf, pctl, shortDate, SRC, b, ai, YRS, sep, price, SHARES, mcap, SA, SQ, Q1, FY26,
  BL, US, ROW, buildTot, RDP, rdMult28, rdMult29, TY, Q1OI, IPO_DEP_AVG, WORK_CASH, MISC, oiBuild, intBuild, ND0, cashPath,
  fyOf, epsRep, epsU, byFy, sPe, HB, sPeAll, HALL, HB_brk, HB_pre, HB_h2, FM, fwdNow, peFY27, peSep, trailEps, trailPe, monthly,
  PEER_SET, CTX, PEERS, P, SW, SWEV, SL, SB, SECTOR, SECTOR_EV, k, kev, kL, kB, drW, ownMove, shortName, MULT,
  sEv, EVH, EVM, evNowFwd, BM, mv, multOk, evOk, epsSep28, gNeeded, dcfAt, peV, epsCagr, salesCagr, SENS, brk,
  rating, ruleText, buyBelow, sellAbove, ST, mo, medTp, CONS, atOurs, implPeAtPrice, capex6, cfo6, salesCagr5, divYield };

if (require.main === module) {
  console.log('build', buildTot.map(n0), 'model', F.sales, 'rd mult FY28/29', n1(rdMult28), n1(rdMult29));
  console.log('OI', oiBuild.map(x => x.toFixed(2)), AS.otherIncome, oiOk, '| int', intBuild.map(x => x.toFixed(2)), AS.interest, intOk, '| cash path', cashPath.map(n0));
  console.log('EPS', epsU.map(x => x.toFixed(2)), 'Sep-28E', epsSep28.toFixed(2), 'CAGR', n1(epsCagr), '| trail', trailEps.toFixed(2), n1(trailPe), 'fwd FY28', n1(fwdNow), 'FY27', n1(peFY27), 'Sep28', n1(peSep));
  console.log('fwd P/E win', JSON.stringify(HB), '| all', JSON.stringify(HALL), '| pre', HB_pre.med, 'brk', HB_brk.med, 'h2', HB_h2.med, '| house', FM.median, FM.medianAll, FM.troughYears);
  console.log('monthly', monthly.map(x => x.join(' ')).join(' | '));
  console.log('factor win', SW.med.toFixed(3), 'EV', SWEV.med.toFixed(3), 'listing', SL.med.toFixed(3), 'break', SB.med.toFixed(3), '| own move', ownMove.toFixed(2), PEER_SET.map(s => `${s} ${P[s].pe}=${drW[s].toFixed(1)}`).join('; '));
  console.log('EV hist', JSON.stringify(EVH), 'EVM', JSON.stringify(EVM), 'EV now fwd', n1(evNowFwd));
  console.log('MULT', MULT, multOk, evOk, '| TP', V.tp, V.upside.toFixed(1), rating, BM.map(m => `${m.key} ${Math.round(m.value)}`).join(' '), 'bull', SC.bull.tp, 'bear', SC.bear.tp, 'buyBelow', buyBelow, 'sellAbove', sellAbove);
  console.log('gNeeded', n1(gNeeded), 'engine dcf', V.intrinsicTp, '| at ours', JSON.stringify(atOurs), 'impl', n1(implPeAtPrice));
  console.log('SENS', SENS.map(r => `${r.name}: ${r.mult}x ${r.tp} ${pc(r.up)}`).join('\n  '));
  console.log('peers', PEERS.map(p => `${p.symbol} pe ${p.pe} ev ${p.evEbitda}`).join('; '));
}
