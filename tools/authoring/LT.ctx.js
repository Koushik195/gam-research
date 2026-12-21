// Larsen & Toubro initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// MODEL BASIS: CONSOLIDATED (data/raw/LT/screener.json, the basis BHEL and NCC use LT on as a peer; not switched).
// LT.patch.js makes net profit the profit attributable to owners; the engine's tax line carries tax + minorities.
// PRIMARY METHOD = SOTP, the street's method (Motilal Oswal, JM Financial, ICICI Direct, PL, LKP, July 2026): core E&C on P/E
// + the stakes in LTIMindtree (LTM), L&T Technology Services (LTTS) and L&T Finance (LTF) at the 30-Sep-2026 close less 20%
// (PLAYBOOK §7c: listed stakes inside an OPERATING company's SOTP). Carried into the engine as an implied multiple of
// consolidated Sep-28E EPS by LT.mult.js (KIRLOSENG / FINCABLES precedent).
// CORE MULTIPLE: the stock's own one-year-forward P/E since Apr-2021 on the house grid, restated to the core business:
//   (L&T price - 80% of the three stakes' market value per L&T share that week) / (EPS before exceptionals - L&T's share of
//   the three subsidiaries' EPS). Without this the history would count the stakes twice. x sector move, nearest half-turn.
// ===================== PEER SET ============================================================================================
// BASE = capital-goods set at the top of BHEL.ctx.js less L&T: CGPOWER, THERMAX, CUMMINSIND, KPIL, TRITURBINE. Chosen before
// running the numbers: brokers classify L&T as capital goods / industrials and the core is energy EPC and manufacturing as
// much as civil construction. SENSITIVITY = construction set of NCC.ctx.js less L&T plus NCC: KPIL, HGINFRA, AHLUCONT, NCC.
// Exclusions as decided in BHEL.ctx.js / NCC.ctx.js (ABB, SIEMENS, BHEL, KEC, PNCINFRA, KNRCON, AFCONS): see deep.json.
// ===========================================================================================================================
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'LT', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const model = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${s}.json`), 'utf8'));
const M = model('LT');
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FROM5 = '2021-09-30';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const lcr = v => `₹${(v / 100000).toFixed(2)} lakh cr`; // Rs crore -> Rs lakh crore
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].filter(x => x != null).sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const SA = SG.annual, SQ = SG.quarterly;
const b = A.labels.length - 1; // FY26
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2;
const Q1 = C.q1fy27, FY = C.fy26;
const scr = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
if (Math.abs(shares - 137.56) > 0.05) throw new Error(`LT shares ${shares}`);
if (A.pat[b] !== 16084) throw new Error(`LT FY26 PAT ${A.pat[b]}: LT.patch.js not applied?`);

// 1) Segment checks: FY26 bases add to revenue; forecast segments add to model revenue
const SK = ['iu', 'econv', 'egreen', 'mp', 'tps', 'fs', 'realty', 'dev'], PPMK = ['iu', 'econv', 'egreen', 'mp'], COREK = [...PPMK, 'realty', 'dev'];
const segSum = (keys, f, i) => keys.reduce((s, k) => s + F.seg[k][f][i], 0);
if (Math.abs(AS.segments.reduce((s, x) => s + x.base, 0) - A.sales[b]) > 2) throw new Error('LT segment bases vs FY26 revenue');
F.years.forEach((y, i) => { if (Math.abs(segSum(SK, 'revenue', i) / F.sales[i] - 1) > 1e-6) throw new Error(`LT segments ${y}`); });
const ppmRev = F.years.map((y, i) => segSum(PPMK, 'revenue', i)), ppmEbitda = F.years.map((y, i) => segSum(PPMK, 'adjEbitda', i));
const ppmMargin = ppmEbitda.map((e, i) => e / ppmRev[i] * 100);
const segEbitda = F.years.map((y, i) => segSum(SK, 'adjEbitda', i));

// 2) The three listed stakes: shares held (AR FY26), weekly closes, EPS by fiscal year (Screener actuals, our own models after)
const SP = AS.sotpParts, STK = SP.stakes, SUBS = Object.keys(STK), DISC = SP.discount;
const SUB = Object.fromEntries(SUBS.map(s => {
  const S = scr(s), pl = S.tables['profit-loss'], m = model(s), eps = {};
  pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) eps[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
  m.forecast.F.years.forEach((y, i) => { eps[2000 + +y.slice(2, 4)] = m.forecast.F.eps[i]; });
  return [s, { ...STK[s], px: S.charts.price.Price.filter(([d]) => d <= ASOF), eps, F: m.forecast.F, tp: m.forecast.dcf.tp, mkt: STK[s].sharesHeldCr * STK[s].close30Sep }];
}));
SUBS.forEach(s => { if (SUB[s].tp !== STK[s].ourTarget) throw new Error(`LT: our ${s} target is ${SUB[s].tp}, assumptions say ${STK[s].ourTarget}`); });
const subAt = (s, d) => { let v = null; for (const [dd, p] of SUB[s].px) { if (dd <= d) v = p; else break; } return v; };
const stakeMkt = SUBS.reduce((t, s) => t + SUB[s].mkt, 0), stakeVal = stakeMkt * (1 - DISC / 100), stakePs = stakeVal / shares;
const stakePsAt = (d, disc = DISC) => SUBS.reduce((t, s) => t + subAt(s, d) * SUB[s].sharesHeldCr, 0) * (1 - disc / 100) / shares;
const subPat = fy => SUBS.reduce((t, s) => t + SUB[s].sharesHeldCr * SUB[s].eps[fy], 0) + (fy === 2026 ? SP.fy26SubsExceptionalShare : 0);
const stakeAtTargets = SUBS.reduce((t, s) => t + SUB[s].sharesHeldCr * SUB[s].ourTarget, 0);

// 3) L&T EPS before exceptional items by fiscal year (AR ten-year table / year-end shares), our estimates after
const pl = scr('LT').tables['profit-loss'], epsRep = {}, epsExc = {}, shBy = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
Object.entries(FY.tenYear.patExc).forEach(([fy, v]) => { const y = 2000 + +fy.slice(2); shBy[y] = FY.tenYear.patReported[fy] / epsRep[y]; epsExc[y] = v / shBy[y]; });
F.years.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); epsExc[fy] = F.pat[i] / shares; shBy[fy] = shares; }); // unrounded (the engine rounds F.eps)
const coreEps = fy => epsExc[fy] - subPat(fy) / shBy[fy];

// 4) Bottom-up profit build (assumptions.coreBuild) and the combined tax-and-minority rate it implies
const CB = AS.coreBuild;
const BUILD = F.years.map((y, i) => {
  const fy = 2000 + +y.slice(2, 4), corp = CB.corpShareOfOtherIncome / 100 * F.otherIncome[i], ebitda = segSum(COREK, 'adjEbitda', i) + corp;
  const pbt = ebitda - CB.coreDep[i] - CB.coreFinance[i], tax = pbt * CB.taxRate[i] / 100;
  const core = pbt - tax - CB.minorities[i] + CB.jv[i] + CB.tpsOther[i] + CB.oneOff[i], subs = subPat(fy);
  return { y, corp, ebitda, pbt, tax, core, subs, pat: core + subs, eps: (core + subs) / shares, coreEpsBuild: core / shares, wantRate: (1 - (core + subs) / F.pbt[i]) * 100, bySub: Object.fromEntries(SUBS.map(s => [s, SUB[s].sharesHeldCr * SUB[s].eps[fy]])) };
});
const synced = BUILD.every((x, i) => Math.abs(x.pat - F.pat[i]) < 2);
const fy26Core = (FY.recurringPat - subPat(2026)), fy26CoreEps = fy26Core / shares;

// 5) Own forward P/E: plain (house forwardMedian) and core (ex-stakes), on the house grid since Apr-2021
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const FM = forwardMedian('LT', M);
const house = FM.series.filter(([d]) => d >= FROM);
const PX = Object.fromEntries(scr('LT').charts.price.Price.map(([d, p]) => [d, p]));
const coreAt = disc => house.map(([d]) => { const st = stakePsAt(d, disc) * shares / shBy[fyOf(d)]; return [d, Math.round((PX[d] - st) / coreEps(fyOf(d)) * 10) / 10, Math.round(st)]; });
const core = coreAt(DISC), core25 = coreAt(25), core0 = coreAt(0);
const plainExc = house.map(([d]) => [d, Math.round(PX[d] / epsExc[fyOf(d)] * 10) / 10]);
const stat = s => { const v = s.map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const MERGER = '2022-11-14'; // LTI-Mindtree merger effective: before it the Mindtree stake is approximated (deep.json gaps)
const HA = stat(house), CO = stat(core), CO25 = stat(core25), CO0 = stat(core0), COM = stat(core.filter(x => x[0] >= MERGER)), PE = stat(plainExc);
const medByFy = s => { const by = {}; s.forEach(([d, x]) => (by[fyOf(d)] ||= []).push(x)); return Object.fromEntries(Object.entries(by).map(([k, v]) => [`FY${String(k).slice(2)}`, medOf(v)])); };
const coreByFy = medByFy(core), plainByFy = medByFy(house);
const subSep = (subPat(2028) + subPat(2029)) / 2 / shares; // L&T's share of subsidiary EPS, Sep-28E
const epsU = F.pat.map(p => p / shares), coreSep = sep(epsU) - subSep;
const fwd27 = price / F.eps[0], fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), coreNow = (price - stakePs) / (epsU[1] - subPat(2028) / shares), coreSepNow = (price - stakePs) / coreSep;
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FROM5, n0, n1, n2, pc, pc1, lcr, half, medOf, pct, SA, SQ, b, price, shares, mcap, sep, Q1, FY, scr, model,
  SK, PPMK, COREK, segSum, ppmRev, ppmEbitda, ppmMargin, segEbitda, SP, STK, SUBS, DISC, SUB, subAt, stakeMkt, stakeVal, stakePs, stakePsAt, subPat, stakeAtTargets, epsRep, epsExc, shBy, coreEps,
  CB, BUILD, synced, fy26Core, fy26CoreEps, fyOf, FM, house, PX, core, core25, core0, plainExc, stat, MERGER, HA, CO, CO25, CO0, COM, PE, coreByFy, plainByFy, subSep, coreSep,
  fwd27, fwdNow, sepNow, coreNow, coreSepNow, trailEps, trailPe };
Object.assign(module.exports, require('./LT.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('stake mkt', n0(stakeMkt), 'val', n0(stakeVal), 'ps', n1(stakePs), 'at targets', n0(stakeAtTargets), 'FY26 core', n0(fy26Core), n1(fy26CoreEps));
  console.log('BUILD', BUILD.map(x => `${x.y} core ${n0(x.core)} subs ${n0(x.subs)} pat ${n0(x.pat)} eps ${n1(x.eps)} rate ${n2(x.wantRate)}`).join(' | '), 'synced', synced, 'ppm%', ppmMargin.map(n2));
  console.log('plain', FM.median, FM.troughYears, HA, plainByFy, 'plainExc', PE.med);
  console.log('core', CO, coreByFy, 'last', core.slice(-2), 'first', core.slice(0, 2), 'post-merger', COM.med, 'd25', CO25.med, 'd0', CO0.med);
  console.log('coreSep', n2(coreSep), 'now: fwd', n1(fwd27), n1(fwdNow), n1(sepNow), 'core', n1(coreNow), n1(coreSepNow), 'trail', n1(trailPe));
  console.log('dr5', Object.entries(X.dr5).map(([s, v]) => `${s} ${v == null ? '-' : v.toFixed(1)}`).join(', '), 'sector', X.sector.toFixed(2), 'cons', X.sectorCons.toFixed(2));
  console.log('MULT', X.MULT, 'SOTP', JSON.stringify(X.SOTP), '\nALT', JSON.stringify(X.ALT), '\naltTp', JSON.stringify(X.altTp), 'PEC', X.PEC);
  console.log('tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'bull', SC.bull.tp, 'bear', SC.bear.tp, 'medTp', X.medTp, 'F.eps', F.eps.map(n2));
}
