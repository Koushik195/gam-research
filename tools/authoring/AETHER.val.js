// Aether Industries: valuation extras on top of AETHER.ctx.js: the forward EV/EBITDA cross-check history (since 1-Oct-2022,
// EV = price x shares then outstanding − last published net cash, over the next full year's EBITDA before fire-related items),
// checks that assumptions.json carries the derived multiples and built interest, a reverse-DCF test (engine mechanics, with the
// working-capital ratio as a parameter), sensitivity rows, the rating and the street as it stood on 30-Sep-2026.
// Parts require this file; it re-exports everything in AETHER.ctx.js.
const X = require('./AETHER.ctx');
const { ratingFor, buyBelow: buyAt, sellAbove: sellAt, ruleText } = require('../../src/ratings');
const { F, V, A, AS, SC, D, Q1, price, SHARES, mcap, px, fyOf, stat, half, n0, n1, pc1, b, ai, sep, HB, HREP, HALL, HBRK, FM, k, kev, sector, sectorBrk, sector9, sectorCS, MW, MULT, epsRep, epsU, cagr, medOf } = X;

// 1) Forward EV/EBITDA since 1-Oct-2022 (net cash as last published; Mar-23 figure used before the FY23 results)
const NC_PUB = [['2022-10-01', 87], ['2023-06-22', 87 + 750], ['2024-05-21', 373], ['2025-05-02', 39], ['2026-05-15', -452], ['2026-07-31', -516]];
const ncAt = d => NC_PUB.filter(([x]) => x <= d).at(-1)[1];
const sharesAt = d => (d < '2023-06-22' ? 12.45 : 13.26); // 80,12,810 QIP shares allotted 22-Jun-2023 (AR FY26 CG report)
const EB_FIRE = { 2024: 13.90, 2025: -11.25, 2026: -25.82 + 7.00 }; // fire items inside Screener EBITDA (inventory loss/claim, FLOP)
const ebBy = { 2024: A.ebitda[ai('FY24')] + EB_FIRE[2024], 2025: A.ebitda[ai('FY25')] + EB_FIRE[2025], 2026: A.ebitda[b] + EB_FIRE[2026], 2027: F.ebitda[0], 2028: F.ebitda[1] };
const sEv = px.map(([d, p]) => [d, Math.round((p * sharesAt(d) - ncAt(d)) / ebBy[fyOf(d)] * 10) / 10]), EVH = stat(sEv);
const EVM = { base: half(EVH.med * kev), bull: half(EVH.p75 * kev), bear: half(EVH.p25 * kev) };
const evNowFwd = (mcap + 516) / F.ebitda[1];

// 2) Checks: assumptions = derivation; interest = build; target = rounded P/E value
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const EVA = AS.valuation.blend.methods.find(x => x.key === 'ev');
const evOk = ['base', 'bull', 'bear'].every(c => EVA.multiple[c] === EVM[c]);
const epsSep28 = mv('pe').metric;
if (!process.env.TP_NOCHECK) {
  if (!X.intOk) throw new Error(`AETHER interest: build ${X.intBuild} vs assumptions ${AS.interest}; run TP_NOCHECK=1 node tools/authoring/AETHER.mult.js`);
  if (!X.multOk || !evOk) throw new Error(`AETHER: assumptions multiples differ from the derivation (P/E ${JSON.stringify(MULT)}, EV ${JSON.stringify(EVM)}); run AETHER.mult.js`);
  [['base', V.tp, V], ['bull', SC.bull.tp, SC.bull], ['bear', SC.bear.tp, SC.bear]].forEach(([c, tp, S]) => { const pv = S.blend.methods.find(m => m.key === 'pe').value; if (tp !== Math.round(pv / 10) * 10) throw new Error(`AETHER ${c} target ${tp} is not the P/E value ${Math.round(pv)}`); });
}

// 3) Reverse-DCF test (same mechanics as src/forecast.js dcf(), flat growth FY28-41E; owc = working capital % of sales)
const DC = AS.dcf, tTax = AS.taxRate[2] / 100, ke = V.ke;
const dcfAt = (g, owc = F.owcPct) => { let s = F.sales[0], pv = 0, last = null; const n = DC.years;
  for (let kk = 1; kk <= n; kk++) { const sF = (kk - 3 + 1) / (n - 3 + 1); const m = kk < 3 ? F.ebitdaMargin[kk] : F.ebitdaMargin[2] + (DC.fadeMarginTo - F.ebitdaMargin[2]) * sF; const cx = kk < 3 ? F.capex[kk] / F.sales[kk] * 100 : F.capex[2] / F.sales[2] * 100 + (DC.fadeCapexPctTo - F.capex[2] / F.sales[2] * 100) * sF;
    s *= 1 + g / 100; const e = s * m / 100, dep = s * DC.depPctOfSales / 100, f = (e - dep) * (1 - tTax) + dep - s * cx / 100 - owc / 100 * s * (g / (100 + g)); pv += f / Math.pow(1 + ke / 100, kk - 0.5); last = f; }
  const tv = last * (1 + DC.terminalGrowth / 100) / ((ke - DC.terminalGrowth) / 100) / Math.pow(1 + ke / 100, n);
  return (pv + tv + F.treasury[0]) / SHARES * Math.pow(1 + ke / 100, 0.5); };
const OWC_CO = 49; // ~179 days of sales: the company's own working-capital measure at Mar-26
const maxOver = owc => { let best = [0, -1e9]; for (let g = 0; g <= 60; g++) { const v = dcfAt(g, owc); if (v > best[1]) best = [g, v]; } return best; };
const dcfMaxEng = maxOver(F.owcPct), dcfMaxCo = maxOver(OWC_CO);
const DCF_G = [15, 20, 25, 30], DCF_W = [0, 20, OWC_CO, Math.round(F.owcPct)];
const dcfGrid = DCF_W.map(w => DCF_G.map(g => Math.round(dcfAt(g, w) / 10) * 10));
const dcfCo = dcfAt(20, OWC_CO), dcf20 = dcfAt(20);

// 4) Sensitivity rows (not used in the base)
const peV = (m, e) => Math.round(m * e / 10) * 10;
const epsCagr = cagr(epsRep[2026], epsU[2], 3), salesCagr = cagr(A.sales[b], F.sales[2], 3);
const ownMv = MW.AETHER.mv;
const SENS = [
  { name: `House base: median since 1-Oct-2022 (every weekly close; EPS before fire items) × ${k.toFixed(3)}`, mult: MULT.base, why: `${n1(HB.med)}x × ${k.toFixed(3)}` },
  { name: 'Reported EPS (fire items left in FY24-26)', mult: half(HREP.med * k), why: `${n1(HREP.med)}x × ${k.toFixed(3)}` },
  { name: 'House forwardMedian (every 5th week, reported EPS, trough rule)', mult: half(FM.median * k), why: `${n1(FM.median)}x × ${k.toFixed(3)}; trough years: ${FM.troughYears.length ? FM.troughYears.join(', ') : 'none'}` },
  { name: 'Including the IPO months (from listing, 3-Jun-2022)', mult: half(HALL.med * k), why: `${n1(HALL.med)}x × ${k.toFixed(3)}` },
  { name: `Post-break window (from 1-Apr-2025, after the fire-hit FY24) × the peers' move over it (${pc1(sectorBrk)})`, mult: half(HBRK.med * (1 + sectorBrk / 100)), why: `${n1(HBRK.med)}x × ${(1 + sectorBrk / 100).toFixed(3)}` },
  { name: `All nine names in the brief's list (incl. Aarti and Gujarat Fluorochem, ${pc1(sector9)})`, mult: half(HB.med * (1 + sector9 / 100)), why: `${n1(HB.med)}x × ${(1 + sector9 / 100).toFixed(3)}` },
  { name: `Custom-synthesis sub-set (Navin, PI, Anupam: ${pc1(sectorCS)})`, mult: half(HB.med * (1 + sectorCS / 100)), why: `${n1(HB.med)}x × ${(1 + sectorCS / 100).toFixed(3)}` },
  { name: 'No sector factor (own median only)', mult: half(HB.med), why: `${n1(HB.med)}x` },
  { name: `Blend with Aether's own move (${pc1(ownMv)}; not house policy)`, mult: half(HB.med * (1 + (sector + ownMv) / 200)), why: `midpoint of ${pc1(sector)} and ${pc1(ownMv)}` },
  { name: 'Street: HSIE ~45x FY28E (1-Jul-2026), on our Sep-28E EPS', mult: 45, why: 'Rs1,429 ÷ HSIE FY28E EPS Rs31.8' },
].map(r => ({ ...r, tp: peV(r.mult, epsSep28), up: (r.mult * epsSep28 / price - 1) * 100 }));
const implPeAtPrice = price / epsSep28;

// 5) Rating (house rule) and the street on 30-Sep-2026
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const ST = D.street.brokers, STAND = ST.filter(s => s.standing && s.tp), medTp = medOf(STAND.map(s => s.tp));
const hsie = ST.find(s => s.broker.startsWith('HDFC Securities (HSIE), prior')), hsieNow = ST[0], kie = ST.find(s => s.broker.startsWith('Kotak'));
const gapE = ['FY27E', 'FY28E', 'FY29E'].map((y, i) => (epsU[i] / hsie.eps[y] - 1) * 100);
const capY = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const capex6 = capY.reduce((s, y) => s + (A.capex[ai(y)] || 0), 0), cfo6 = capY.reduce((s, y) => s + (A.cfo[ai(y)] || 0), 0);

module.exports = { ...X, ratingFor, ruleText, NC_PUB, sharesAt, ebBy, EB_FIRE, sEv, EVH, EVM, evNowFwd, BM, mv, evOk, epsSep28, dcfAt, dcfMaxEng, dcfMaxCo, DCF_G, DCF_W, dcfGrid, dcfCo, dcf20, OWC_CO,
  peV, epsCagr, salesCagr, ownMv, SENS, implPeAtPrice, rating, buyBelow, sellAbove, ST, STAND, medTp, hsie, hsieNow, kie, gapE, capex6, cfo6 };

if (require.main === module) {
  console.log('EV hist', JSON.stringify(EVH), 'EVM', EVM, 'evNowFwd', n1(evNowFwd), 'ebBy', JSON.stringify(ebBy));
  console.log('MULT', MULT, 'ok', X.multOk, evOk, X.intOk, '| TP', V.tp, n1(V.upside), rating, BM.map(m => `${m.key} ${Math.round(m.value)}`).join(' '), 'bull', SC.bull.tp, 'bear', SC.bear.tp, 'epsSep', n1(epsSep28));
  console.log("dcf max", dcfMaxEng.map(Math.round), dcfMaxCo.map(Math.round), JSON.stringify(dcfGrid), 'dcf@20', n0(dcf20), 'dcf@20 co-WC', n0(dcfCo), 'engine', V.intrinsicTp, 'owc', n1(F.owcPct));
  console.log('SENS', SENS.map(r => `${r.name.slice(0, 40)}: ${r.mult}x ${r.tp}`).join(' | '));
  console.log('street med', medTp, 'gapE', gapE.map(n1), 'impl', n1(implPeAtPrice), 'buyBelow', buyBelow, 'sellAbove', sellAbove, 'capex6', capex6, 'cfo6', cfo6);
}
