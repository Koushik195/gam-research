// Capri Global Capital report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, franchise and AUM mix, spread and NIM, asset quality, funding, capital, ROA tree, moat, Q1FY27 and
// guidance, earnings quality, ownership, governance, forecasts, street, valuation, verdict, glossary, statement notes).
// Shared inputs in CGCL.ctx.js. Forecast and valuation figures are live tokens. As of 30-Sep-2026.
const X = require('./CGCL.ctx');
const { F, V, SG, n0, n1, pc1, price, pbMult, bvSep28, PBN, PBR, pbChart, fwdPbNow, trailPb, rating, icici, Q1, QK, mv, sectorPbDr, SENS, tpAt, ASOF_TXT } = X;
const P2 = require('./CGCL.part2'), P3 = require('./CGCL.part3'), P4 = require('./CGCL.part4'), P5 = require('./CGCL.part5'), P6 = require('./CGCL.part6');

const cover = {
  headline: 'A founder-run lender that built a gold franchise in four years and now earns its keep; the price already pays for the next two years of it',
  lead: `Capri Global Capital is a ₹40,000 cr (headline AUM, Jun-2026) secured lender: gold loans (48% of AUM), small-business loans against property, affordable housing and construction finance, plus fee desks that arrange car loans for banks and sell insurance. After a costly build-out (ROE ~7.5% in FY23-24) it has turned: FY26 profit doubled to ₹949 cr, Q1FY27 profit rose 102% to ₹353 cr, and ROE reached 19% in the quarter. The street values it on **P/B (ICICI Securities: 2.5x FY28E book, ₹270)**. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E with no new equity. Applying **${pbMult}x to Sep-28E book of ₹${n0(bvSep28)}** (its own forward P/B median since 2021 of ${PBN.med.toFixed(2)}x on a share-issue-neutral basis, × the lenders' ${pc1(sectorPbDr)} move) gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}**. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The build-out has paid off', p: `Gold-loan AUM went from nothing in 2022 to ₹19,179 cr (Jun-2026) across 1,000 branches with 0.3% gross NPA. Cost-to-income fell from 67% (FY24) to 44% (Q1FY27, company basis) as branches matured; ROA on assets rose from 2.7% (FY25) to 4.1% (Q1FY27). Asset quality is clean for a lender growing 60% a year: gross Stage 3 1.1%, net 0.6%.` },
    { h: 'Growth stays fast, but it leans on gold and on leverage', p: `Guidance: headline AUM ₹50,000 cr in FY27 and ₹65,000 cr in FY28 (raised from ₹55,000 cr in May), gold rising to ~55% of AUM. That ties growth to the gold price (Stage 2 jumped to 3.8% on margin calls in Q1) and lifts on-book loans from 3.9x to ~{{F.leverage.2|n1}}x equity by FY29E if no equity is raised. Our ROE path ({{F.roe.0|pct0}} → {{F.roe.2|pct0}}) needs both to go right.` },
    { h: 'Guidance and people have moved fast too', p: 'In three months the FY28 AUM target went from ₹55,000 cr to ₹65,000 cr and the ROE target from 16-18% to 19-21%. On the Q1 call an analyst asked about senior-level churn; the MD said the CFO, CCO and head of internal audit moved to the housing subsidiary as RBI rules require, and "there is no plan to bring any CEO". A founder-run company with 60% promoter ownership: decisions are fast, and concentrated.' },
    { h: 'Valuation: fair, not cheap', p: `At ₹${n1(price)} the stock trades at ${n1(trailPb)}x Mar-26 book and ${n1(fwdPbNow)}x our FY28E book. Its forward P/B since 2021 has a median of ${PBN.med.toFixed(2)}x once the two share issues are put on today's capital base (${PBR.med.toFixed(2)}x unadjusted). ${pbMult}x Sep-28E book gives {{dcf.tp|inr}}; residual income ₹${n0(mv('ri').value)} and justified P/B ₹${n0(mv('jpb').value)} sit near or below the price. On the unadjusted history the target would be ~₹${n0(tpAt(SENS.rule))}.` },
  ],
  keyRows: [['On-book loans (₹ cr)', 'aum', 'num'], ['Loan growth', 'aumGrowth', 'chg'], ['NII (₹ cr)', 'nii', 'num'], ['NIM', 'nim', 'pct'], ['Credit cost', 'creditCost', 'pct'], ['PAT (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['BVPS (₹)', 'bvps', 'n1'], ['ROA (on assets)', 'roa', 'pct'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): gold growth and Stage 2 after the gold-price fall, the ~400 new branches\' cost, and whether headline AUM is on track for ₹50,000 cr.',
    'Gold price: a further fall would mean more margin calls and slower gold disbursements; a rise lifts loan sizes.',
    'Co-lending: migration of the remaining 5 of 11 partner banks to the CLM-1 model; co-lending income fell 8% YoY in Q1FY27.',
    'Capital: management\'s plan is co-lending, assignment and Tier 2 debt; any equity raise would change book per share and the dilution math.',
    'Funding: first use of the USD 1 bn GMTN programme and any rating upgrade.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const QN = SG.quarterly.at(-1), mixKeys = ['gold', 'housing', 'msme', 'cf'], mixName = Object.fromEntries(SG.lines.map(l => [l.key, l.name]));
const qx = SG.quarterly.map(q => q.q);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Headline AUM +62% in a year, led by gold', unit: 'AUM by product incl. co-lent loans (₹ \'000 crore)', x: qx, series: mixKeys.map(k => ({ name: mixName[k], values: SG.quarterly.map(q => Math.round(q[k] / 100) / 10), fmt: 'n1' })), minLabel: 3, source: 'Q1FY27 presentation p6' },
      { type: 'hbar', title: 'Gold is now almost half the book', unit: 'Share of headline AUM, Jun-2026 (%)', x: mixKeys.map(k => mixName[k]), series: [{ name: 'Share', values: mixKeys.map(k => Math.round(QN[k] / QN.total * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation p6' },
    ] },
    { pair: [
      { type: 'column', title: 'Cost-to-income: from 67% to 44%', unit: 'Company basis (car-loan fees net), %', x: ['FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Cost-to-income', values: [63.4, 66.7, 59.9, 49.4, 44.2], fmt: 'n1' }], labels: 'all', highlight: 'Q1FY27', min: 0, max: 80, source: 'Q1FY27 presentation p21' },
      { type: 'column', title: 'ROA on assets has passed 4%', unit: 'Profit ÷ average total assets, company basis (%); quarters annualised', x: ['FY25', ...QK.map(q => q.q)], series: [{ name: 'RoAA', values: [2.7, ...QK.map(q => q.roaaCo)], fmt: 'n1' }], labels: 'all', highlight: 'Q1FY27', min: 0, max: 5, lines: [{ v: 4.2, text: '' }, { v: 4.7, text: '' }], source: 'Q1FY27 presentation p33; Q4FY26 call. Dashed lines = the 4.2-4.7% FY28 target' },
    ] },
    { pair: [
      { type: 'column', title: 'Gross NPA has halved in a year; Stage 2 rose with gold prices', unit: 'Consolidated gross Stage 3 and Stage 2 (% of loans)', x: SG.stages.head, series: [{ name: 'Gross Stage 3', values: SG.stages.gnpa, fmt: 'n1' }, { name: 'Stage 2', values: SG.stages.s2.map((s, i) => Math.round(s / (SG.stages.s1[i] + s + SG.stages.s3[i]) * 1000) / 10), fmt: 'n1' }], labels: 'all', source: 'Q1FY27 presentation p30 (our ratio for Stage 2 from the ₹ amounts)' },
      { type: 'line', title: 'ROE above the cost of equity from FY26', unit: `ROE (%); red line = our ${n1(V.ke)}% cost of equity`, x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 25, lines: [{ v: V.ke, text: `Cost of equity ${n1(V.ke)}%`, color: '#b4232a' }], source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/B: ${n1(fwdPbNow)}x at the 30-Sep close, below its ${PBN.med.toFixed(1)}x issue-neutral median`, unit: `Price ÷ next full-year book per share (x), share-issue-neutral; orange line = our ${pbMult}x; last point = ${ASOF_TXT}`, x: pbChart.x, series: [{ name: 'Forward P/B (neutral)', values: pbChart.neutral, fmt: 'x', thin: true }, { name: 'Unadjusted', values: pbChart.raw, fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, lines: [{ v: Math.round(PBN.med * 100) / 100, text: `Median since 2021: ${PBN.med.toFixed(2)}x` }, { v: pbMult, text: '', color: '#cf8f1f' }], source: 'Screener.in prices; book per share; GAM estimates FY27-28E; CGCL.mult.js' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n1(price)}`, x: [`${icici.broker} (Jul-26)`, 'ICICI Securities (May-26)', 'GAM (base)'], series: [{ name: 'Target', values: [icici.tp, 250, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: price, axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'ICICI Securities result updates (5-May and 30-Jul-2026), GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.franchise, P3.spread, P3.quality, P4.funding, P4.capital, P4.roaTree, p.financials, P4.moat, P4.guidance, P4.earningsQuality, p.balance, P5.ownership(p.ownershipBase), P5.governance, P5.forecasts, P5.street, P6.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
