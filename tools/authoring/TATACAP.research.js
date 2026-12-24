// Tata Capital report, part B: cover, story in charts, and the merger of part2-6 (business, history and corporate
// actions, industry and tailwind, franchise and segments, spread, asset quality, funding, capital, ROA tree, moat,
// guidance, earnings quality, ownership, governance, forecasts, street, valuation, verdict, glossary, notes).
// Shared inputs in TATACAP.ctx.js. As of 30-Sep-2026.
const X = require('./TATACAP.ctx');
const { F, V, C, SG, n0, n1, n2, pc, price, pbMult, bvSep28, PBW, fwdPb, fwdPbNow, fwdPeNow, trailPb, rating, ST, Q1, mv, P, DR_SYMS, shortName, CONS, secPbW } = X;
const P2 = require('./TATACAP.part2'), P3 = require('./TATACAP.part3'), P4 = require('./TATACAP.part4'), P5 = require('./TATACAP.part5'), P6 = require('./TATACAP.part6');
const ke = V.ke;

const cover = {
  headline: `The Tata group's lender: prime borrowers, AAA funding and a 13-15% ROE, priced for 18%. We initiate at ${rating}.`,
  lead: `Tata Capital lends ₹2.9 lakh cr across home loans and loans against property (30% of AUM), SME loans (28%), corporate loans (15%), personal, consumer and other retail loans (19%) and a shrinking vehicle book inherited from Tata Motors Finance (8%), through 1,491 branches and 8.8 mn customers. It is the opposite of a high-yield lender: a ~5% margin on AUM, costs ~2.3% and loan losses ~1% leave an ROA of ~2% and an ROE of 13.7% (Q1FY27), held down by ₹8,600 cr of new cash equity (rights issue and IPO) since Jul-2025. Growth is fast (AUM +22%, +28% without the vehicle run-off). The street values the stock on **P/B on FY28E book (2.6-2.8x)**. We forecast EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} for FY27-29E and ROE of {{F.roe.0|pct}}-{{F.roe.2|pct}}. Applying **${pbMult.toFixed(1)}x to Sep-28E book of ₹${n1(bvSep28)}** (Tata Capital's own ${n2(PBW.med)}x median forward P/B since Nov-2025, adjusted for the ${pc(secPbW)} move in lender multiples over the same months) gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}.** Our intrinsic checks are lower (justified P/B ₹${n0(mv('jpb').value)}, residual income ₹${n0(mv('ri').value)}): at ₹${n0(price)} the market already prices a long-run ROE of ~{{dcf.impliedRoe|pct0}}, management's FY28 target. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A clean, cheaply funded, diversified book', p: `AAA-rated with the Tata name: cost of borrowings 7.3% in Q1FY27. Retail and SME are 85% of AUM, unsecured retail only 10%. Gross Stage 3 ${Q1.gs3Pct}%, net ${Q1.ns3Pct}%, credit cost ${Q1.creditCostPct}% in Q1FY27. The housing subsidiary (₹89,416 cr AUM) earns an 18% ROE with 0.3% net NPA.` },
    { h: 'Returns are the weak spot', p: `NIM is ~5% on AUM, half a high-yield lender's, so ROA tops out at ~2%. Equity raised in FY26 (rights ₹1,752 cr, IPO ₹6,846 cr, TMFL shares) took ROE to 12.3%. We model ${n1(F.roe[0])}% / ${n1(F.roe[1])}% / ${n1(F.roe[2])}% for FY27-29E; management targets 17-18% by FY28 through wider margins and lower costs. We give it about half the way.` },
    { h: 'Growth is real; the vehicle book is the drag', p: `AUM grew 22% (28% excluding Motor Finance) and guidance is 23-25%. The inherited Tata Motors Finance book has shrunk from ₹33,513 cr to ₹24,445 cr since Mar-2025, turned profitable in Q4FY26 and should stop shrinking soon. We model AUM growth of ${F.aumGrowth.map(v => n0(v)).join(' / ')}% for FY27-29E, a little below guidance.` },
    { h: `Valuation: ${n1(fwdPbNow)}x forward book for a ~14% ROE`, p: `At ₹${n0(price)} the stock trades at ${n1(trailPb)}x FY26 book, ${n1(fwdPbNow)}x our FY28E book and ${n1(fwdPeNow)}x FY28E EPS, close to where it listed (₹326 IPO price). The street's median target is ₹${n0(CONS.medianTp)}; our {{dcf.tp|inr}} is lower because our FY28E EPS is ~11% below Motilal Oswal's and because lender multiples fell ${n0(Math.abs(secPbW))}% against their own recent medians.` },
  ],
  keyRows: [['AUM (₹ cr)', 'aum', 'num'], ['AUM growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['NIM (on AUM)', 'nim', 'pct'], ['Credit cost (% of AUM)', 'creditCost', 'n2'], ['PAT attributable (₹ cr)', 'patAttrib', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA (on assets)', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance', v: 'GREEN' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): AUM growth toward the 23-25% guidance, whether Motor Finance stops shrinking, and whether NIM recovers from Q1\'s ~15bp dip.',
    'Funding costs: the company\'s cost of borrowings rose to 7.3% in Q1FY27 from 7.1%; about 70% of loans are floating, so a repo hike is passed on with a lag.',
    'Regulation: IRDAI\'s draft caps on lenders\' insurance commissions and the RBI\'s revolving-credit framework (both flagged by Citi on 28-Sep-2026).',
    'Yogloans (gold loans, ₹708 cr AUM): regulatory approval for the 88.6% stake announced on 28-Jul-2026.',
    'Capital: management says it is capitalised until mid-2028 at guided growth; the timing and price of the next raise matter for book value per share.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const QK = C.quarterlyKpis;
const segNames = Object.keys(SG.aum), segJun = segNames.map(k => [k, SG.aum[k].at(-1)]).sort((a, c) => c[1] - a[1]);
const lend = [...DR_SYMS, 'BAJAJHFL', 'TATACAP'].map(s => P[s]).filter(p => p.pb != null).sort((a, c) => c.pb - a.pb);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'AUM: ₹74,000 cr in FY21, ₹2.77 lakh cr in FY26 (TMFL from FY25)', unit: 'AUM at March (₹ \'000 crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'AUM', ref: 'fin.aum', scale: 0.001, fmt: 'n1' }], labels: 'all', source: 'Company presentations; GAM estimates FY27-29E' },
      { type: 'hbar', title: 'SME and home loans lead; Motor Finance is shrinking', unit: 'Net AUM, Jun-2026 (₹ \'000 crore)', x: segJun.map(r => r[0]), series: [{ name: 'AUM', values: segJun.map(r => Math.round(r[1] / 100) / 10), fmt: 'n1' }], labels: 'all', source: 'Q1FY27 presentation p19' },
    ] },
    { pair: [
      { type: 'line', title: 'Motor Finance: ₹33,500 cr to ₹24,400 cr in five quarters', unit: 'Net AUM (₹ \'000 crore)', x: SG.quarters, series: [{ name: 'Motor Finance', values: SG.aum['Motor Finance'].map(v => Math.round(v / 100) / 10), fmt: 'n1' }], labels: 'all', min: 0, max: 40, source: 'Q1FY27 presentation p19' },
      { type: 'column', title: 'Gross Stage 3: 1.9-2.2%, a prime book even with TMFL', unit: 'Gross Stage 3 loans (% of gross loans)', x: QK.map(q => q.q), series: [{ name: 'Gross Stage 3', values: QK.map(q => q.gs3Pct), fmt: 'n1' }], labels: 'all', min: 0, max: 3, source: 'Q1FY27 presentation p25' },
    ] },
    { pair: [
      { type: 'line', title: `ROE: 21% in FY23, ~12-13% after the TMFL merger and the raises, about our ${n1(ke)}% cost of equity`, unit: 'Return on average equity (%); red line = our cost of equity', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 24, lines: [{ v: ke, text: `Cost of equity ${n1(ke)}%`, color: '#b4232a' }], source: 'Screener.in; GAM estimates' },
      { type: 'hbar', title: 'On book, Tata Capital is priced like a 15%+ ROE lender', unit: `Trailing P/B at the ${X.ASOF_TXT} close (x); ROE FY26 in brackets`, x: lend.map(p => `${shortName(p.symbol)} (${n0(p.roe)}%)`), series: [{ name: 'P/B', values: lend.map(p => Math.round(p.pb * 100) / 100), fmt: 'x' }], labels: 'all', highlight: `Tata Capital (${n0(P.TATACAP.roe)}%)`, source: 'Screener.in (P/B scaled to the NSE close), GAM Research' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: 2.6-2.9x until Mar-2026, ${n1(fwdPbNow)}x now`, unit: `Price ÷ next full-year book value per share (x); orange line = our ${pbMult.toFixed(1)}x`, x: fwdPb.map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdPb.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: PBW.med, text: `Median since Nov-2025: ${n2(PBW.med)}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in daily prices, NSE close 30-Sep-2026; book value per share; GAM estimates FY27-28E. The step in Apr-2026 is the switch from FY27E to FY28E book.' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (targets standing on 30-Sep-2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press reports (Nov-2025 to Sep-2026; see the street table), GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.spread, P3.quality, P4.funding, P4.capital, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
