// Five-Star Business Finance report, part B: cover, story in charts, and the merger of part2-6 (business, history,
// industry, tailwind test, franchise and geography, spread and NIM, asset quality, funding, capital, ROA tree, moat,
// Q1FY27 and guidance, earnings quality, ownership, governance, forecasts, street, valuation, verdict, glossary,
// statement notes). Shared inputs in FIVESTAR.ctx.js. As of 30-Sep-2026.
const X = require('./FIVESTAR.ctx');
const { F, V, C, SG, n0, n1, n2, pc, price, pbMult, bvSep28, PBW, PB12, PB24, fwdPb, fwdPbNow, fwdPeNow, trailPb, rating, ST, Q1, mv, P, WIDE, shortName, secPbW, CONS } = X;
const P2 = require('./FIVESTAR.part2'), P3 = require('./FIVESTAR.part3'), P4 = require('./FIVESTAR.part4'), P5 = require('./FIVESTAR.part5'), P6 = require('./FIVESTAR.part6');
const ke = V.ke;

const cover = {
  headline: `The lender secured on the borrower's own roof: an 8% ROA, a broken FY26 and a stock at ~1.5x forward book. We initiate at ${rating}.`,
  lead: `Five-Star Business Finance lends ₹13,722 cr in small loans (₹3-5 lakh) to self-employed people with informal incomes, each secured on the borrower's house, through 856 branches mostly in Andhra Pradesh, Tamil Nadu and Telangana. It charges ~22.5% and, until FY25, lost under 1% a year: an ROA of ~10% on AUM. In FY26 borrower over-leverage elsewhere spilled into its book: GNPA rose from 1.79% to 3.37%, loan losses doubled to 1.7% of AUM, growth fell to 11% and the stock fell 60% from its Oct-2024 high. Q1FY27 showed the turn: record disbursements (₹1,496 cr), 30+ DPD down to 12.4%, credit cost 1.85%. The street values it on **P/B on FY28E book**. We forecast EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} for FY27-29E and ROE of {{F.roe.0|pct}}-{{F.roe.2|pct}}. Applying **${pbMult.toFixed(1)}x to Sep-28E book of ₹${n0(bvSep28)}** (its own ${n2(PBW.med)}x median forward P/B since Mar-2023, cut by the small-ticket lenders' ${pc(secPbW)} de-rating) gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}.** That window includes the 2023-24 boom; on post-break windows the multiple is 1.4-1.6x (₹510-580), which is why we flag the call. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A rare franchise: high yield made safe by the family home', p: `Every loan is secured on the borrower's (usually self-occupied) house, underwritten by hand in the branch and collected by the same branch. That is why a ~22-24% yield came with loan losses of 0.3-0.8% of AUM in FY23-FY25 and an ROA on AUM of ~10%. Even in the bad FY26 the ROA was 8.7% and the ROE 16%.` },
    { h: 'FY26 was a real break, not a blip', p: `GNPA went from 1.79% to 3.46% (Jun-2026), 30+ DPD is 12.4%, Stage 3 cover fell from 50% to 40%, write-offs run at ₹55-60 cr a quarter, the Joint MD & CEO left in Aug-2025 and the yield is still falling (22.46% in Q1). We model credit cost of ${n2(F.creditCost[0])}% / ${n2(F.creditCost[1])}% for FY27-28E, about double the pre-stress level, and the yield settling ~0.8pp lower.` },
    { h: 'Growth is back on the guidance path', p: `Disbursements hit a record ₹1,496 cr in Q1FY27 (June alone ₹670 cr) and AUM grew 3.8% in the quarter. Management guides ~20% AUM growth for FY27 and "close to 20%" for two to three years. We model ${F.aumGrowth.map(v => n0(v)).join(' / ')}%: EPS grows ~${n0((Math.pow(F.eps[2] / X.eps26, 1 / 3) - 1) * 100)}% a year (FY26-29E) and ROE edges up as leverage rises from 2.1x.` },
    { h: `Valuation: ${n1(fwdPbNow)}x forward book, half the 2024 level`, p: `At ₹${n0(price)} the stock trades at ${n1(trailPb)}x FY26 book, ${n1(fwdPbNow)}x our FY28E book and ${n1(fwdPeNow)}x FY28E EPS, against ${n1(PB24.med)}x forward book in 2024. The market is pricing a long-run ROE of ~{{dcf.impliedRoe|pct}} (residual income) against FY20-26's 16%. Our {{dcf.tp|inr}} sits between Motilal Oswal (₹${ST[0].tp}) and HDFC Securities' retail target (₹${ST[1].tp}).` },
  ],
  keyRows: [['AUM (₹ cr)', 'aum', 'num'], ['AUM growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['NIM (on avg AUM)', 'nim', 'pct'], ['Credit cost (% of AUM)', 'creditCost', 'n2'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA (on assets)', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether slippages fall and GNPA starts down towards management\'s "sub-3%", and whether disbursements hold ~₹600-670 cr a month.',
    'The new product management said it would launch "maybe in next 3 months or 6 months" (Jul-2026): what it is, its risk, and whether it lifts growth and leverage.',
    'RBI\'s October policy: a repo hike was widely expected in late September; about 56% of Five-Star\'s borrowings are bank loans, which reprice with bank benchmarks faster than its multi-year loan book.',
    'Write-offs and Stage 3 cover: management guides ₹225-250 cr of write-offs in FY27 and ECL cover of 1.75-1.8% of AUM.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const QK = C.quarterlyKpis, ccYears = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const stRows = SG.states.rows.map(r => [r[0], r[7]]).sort((a, c) => c[1] - a[1]);
const lend = [...WIDE, 'FIVESTAR'].map(s => P[s]).filter(p => p.pb != null).sort((a, c) => c.pb - a.pb);
const fwdChart = fwdPb.filter((_, i, a) => i % 2 === 0 || i === a.length - 1);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'AUM: ₹3,900 cr in FY20 to ₹13,200 cr; growth slowed to 11% in FY26', unit: 'AUM at March (₹ \'000 crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'AUM', ref: 'fin.aum', scale: 0.001, fmt: 'n1' }], labels: 'all', source: 'Company presentations; GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Four southern states are 88% of the book', unit: 'Share of AUM, Jun-2026 (%)', x: stRows.map(r => r[0]), series: [{ name: 'Share', values: stRows.map(r => r[1]), fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation p10' },
    ] },
    { pair: [
      { type: 'line', title: 'Gross NPA doubled in a year; the rise slowed in Q1FY27', unit: 'Gross and net Stage 3 (% of AUM)', x: QK.map(q => q.q), series: [{ name: 'Gross Stage 3', values: QK.map(q => q.gnpa), fmt: 'n2' }, { name: 'Net Stage 3', values: QK.map(q => q.nnpa), fmt: 'n2' }], labels: 'all', min: 0, max: 4, source: 'Q1FY27 presentation p28' },
      { type: 'column', title: 'Loan losses: under 1% for years, 1.7% in FY26', unit: 'Loan losses ÷ average AUM (%); Q1FY27 company, annualised', x: [...ccYears, 'Q1FY27'], series: [{ name: 'Credit cost', values: [...ccYears.map(y => Math.round(X.fin.creditCost[X.fin.labels.indexOf(y)] * 100) / 100), Q1.creditCostCo], fmt: 'n2' }], labels: 'all', highlight: 'Q1FY27', source: 'Company (provisions, AUM), Screener.in; Q1FY27 presentation p29' },
    ] },
    { pair: [
      { type: 'line', title: `ROE above our ${n1(ke)}% cost of equity in every year, despite leverage of ~2x`, unit: 'Return on average equity (%); red line = our cost of equity', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 22, lines: [{ v: ke, text: `Cost of equity ${n1(ke)}%`, color: '#b4232a' }], source: 'Screener.in; GAM estimates' },
      { type: 'hbar', title: 'On book, Five-Star now trades below most small-ticket lenders', unit: `Trailing P/B at the ${X.ASOF_TXT} close (x); ROE FY26 in brackets`, x: lend.map(p => `${shortName(p.symbol)} (${n0(p.roe)}%)`), series: [{ name: 'P/B', values: lend.map(p => Math.round(p.pb * 100) / 100), fmt: 'x' }], labels: 'all', highlight: `Five-Star (${n0(P.FIVESTAR.roe)}%)`, source: 'Screener.in (P/B scaled to the NSE close), GAM Research' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: 3.3x in 2023, ${n1(fwdPbNow)}x now`, unit: `Price ÷ next full-year book value per share (x); orange line = our ${pbMult.toFixed(1)}x`, x: fwdChart.map(x => x[0]), series: [{ name: 'Forward P/B', values: fwdChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: PBW.med, text: `Median since Mar-23: ${n2(PBW.med)}x` }, { v: PB12.med, text: `Last 12 months: ${n2(PB12.med)}x`, color: '#7a7a7a' }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in weekly prices (every other week shown), NSE close 30-Sep-2026; book value per share; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (targets standing on 30-Sep-2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker.replace(' (retail, Pick of the Week)', ' (retail)')), 'Trendlyne consensus (19-Jul)', 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), Math.round(CONS.trendlyneConsensusTp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and summaries (May-Sep 2026; see the street table), Trendlyne, GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.spread, P3.quality, P4.funding, P4.capital, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
