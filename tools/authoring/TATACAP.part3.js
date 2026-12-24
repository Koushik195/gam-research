// Tata Capital report, part 3: franchise and product mix, spread and NIM, asset quality and credit cost.
const X = require('./TATACAP.ctx');
const { C, SG, F, fin, fi, n0, n1, n2, Q1 } = X;
const QK = C.quarterlyKpis, AK = C.annualKpis, TH = C.tchfl;
const prod = SG.products.rows.slice().sort((a, c) => c[1] - a[1]);

const franchise = {
  id: 'franchise', nav: 'Franchise & AUM mix', kicker: 'Franchise', title: 'Franchise: eleven retail products, SME and corporate lending, and a housing arm earning 18% ROE',
  blocks: [
    { p: `The retail book (₹1,43,035 cr excluding Motor Finance, 49% of AUM) is led by secured loans: home loans ₹46,052 cr and loans against property ₹41,250 cr (both largely in TCHFL), then personal loans, business loans, two-wheeler and car loans, construction-equipment loans, loans against securities, microfinance and education loans. SME lending (₹80,567 cr) covers supply-chain finance (average ticket ₹1.7 cr), equipment finance and leasing. Corporate lending (₹42,456 cr) is term loans (average ₹40.8 cr), developer finance through TCHFL (₹78.5 cr; 150 developers in 11 cities) and clean-energy and infrastructure loans (₹164.9 cr). The corporate book is the chunkiest part and grew 47% YoY: the company says it will keep retail + SME at 85-88% of AUM.` },
    { pair: [
      { type: 'hbar', title: 'Retail products: LAP grows fastest, CV loans shrink', unit: 'Net AUM Jun-2026 (₹ \'000 cr); YoY growth in brackets', x: prod.map(r => `${r[0]} (${r[2] == null ? 'n.a.' : (r[2] > 0 ? '+' : '') + n0(r[2]) + '%'})`), series: [{ name: 'AUM', values: prod.map(r => Math.round(r[1] / 100) / 10), fmt: 'n1' }], labels: 'all', source: 'Q1FY27 presentation p20' },
      { type: 'table', title: 'High-margin products: disbursements up 38%, AUM up 10%', head: ['Product', 'Disbursal IRR', 'Disb. growth', 'AUM growth'], rows: SG.highMargin.rows.map(r => [r[0], r[1] || '–', `${r[2]}%`, `${r[3]}%`]), source: 'Q1FY27 presentation p22 (Q1FY27 vs Q1FY26)' },
    ] },
    { p: `**Tata Capital Housing Finance (TCHFL)** is the best business in the group: AUM ₹${n0(TH.aumJun26)} cr (+${TH.aumGrowthYoY}% YoY), Q1FY27 PAT ₹${TH.patQ1} cr, ROE ${TH.roeQ1}%, credit cost ${TH.creditCostQ1}%, gross / net NPA ${TH.gnpa}% / ${TH.nnpa}%, cost-to-income ${TH.costToIncomeQ1}%. It earned ₹${n0(TH.patFY26)} cr in FY26, ~38% of group profit on ~31% of AUM. Its minority holders (non-controlling interest ₹1,246 cr at Mar-2026) take a small share of its profit.` },
    { callout: '**Our view:** the franchise is broad and well built, and growth in Q1FY27 was spread across segments (retail excluding Motor Finance +21%, SME +34%, corporate +47% YoY). The mix is moving the right way for margins (more personal, business and microfinance loans), but slowly: personal, business, two-wheeler and microfinance loans are ~13% of AUM. The fastest-growing piece, corporate lending, is also the lowest-yielding.' },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'Spread: ~11.2% yield, ~7.3% funding cost, ~5% NIM on AUM, and it dipped in Q1FY27',
  blocks: [
    { p: `On our model's basis (interest ÷ average AUM; interest expense ÷ average borrowings), Tata Capital earned a yield of ${n2(fin.yieldOnAum[fi('FY26')])}% in FY26 and paid ${n2(fin.costOfFunds[fi('FY26')])}% on its borrowings, for a NIM of ${n2(fin.nim[fi('FY26')])}% of average AUM. FY25's higher yield (${n2(fin.yieldOnAum[fi('FY25')])}%) and NIM (${n2(fin.nim[fi('FY25')])}%) reflect the merged TMFL vehicle book, which yields more but costs more to fund and lose. In Q1FY27 the annualised NIM fell ~15bp QoQ (Motilal Oswal's calculation: 5.03% on loans vs 5.17%) as the company's cost of borrowings rose to 7.3% from 7.1%. Management expects NIM to rise ~10bp over FY27 by pricing new loans higher and growing high-margin products; about 70% of loans are floating-rate, so a repo hike would be passed on.` },
    { pair: [
      { type: 'line', title: 'NIM on AUM: ~5%, with TMFL lifting FY25', unit: 'Net interest income ÷ average AUM (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'NIM', ref: 'fin.nim', fmt: 'n2' }, { name: 'Yield', ref: 'fin.yieldOnAum', fmt: 'n2' }, { name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'n2' }], labels: 'ends', min: 0, max: 14, source: 'Screener.in, company; GAM estimates' },
      { type: 'column', title: 'Quarterly NIM (calculated): 4.9% to 5.3%, then 5.0%', unit: 'NII ÷ average loans, annualised (%), Motilal Oswal calculation', x: QK.map(q => q.q), series: [{ name: 'NIM', values: QK.map(q => q.nimCalcPct), fmt: 'n2' }], labels: 'all', min: 4, max: 6, source: 'Motilal Oswal 1QFY27 update (28-Jul-2026)' },
    ] },
    { callout: `**Our forecast:** yield +10bp a year (mix and pricing), funding cost 7.30-7.35%: NIM on AUM ${n2(F.nim[0])}% / ${n2(F.nim[1])}% / ${n2(F.nim[2])}% for FY27-29E. That is roughly flat, not the 20-25bp expansion management and Nuvama describe; leverage rising from 5.2x to 6.3x borrowings ÷ equity eats part of the yield gain because more of each loan is funded with debt. Each 10bp of NIM is worth ~${n1(F.avgAum[1] * 0.001 * (1 - 0.253) / F.patAttrib[1] * 100)}% of FY28E profit.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: 'Asset quality: Stage 3 ~2%, credit cost ~1%, a record built mostly in good years',
  blocks: [
    { p: `Gross Stage 3 (non-performing) loans were ₹${n0(Q1.stage3Cr)} cr or ${Q1.gs3Pct}% of gross loans in Jun-2026, net Stage 3 ${Q1.ns3Pct}%, with ${Q1.pcrStage3}% provision cover. Stage 2 (30-90 days overdue) fell from 2.0% to 1.3% of loans in a year. Credit cost was ${Q1.creditCostPct}% annualised in Q1FY27, down from 1.6% a year earlier as unsecured retail improved. The history is good: credit cost 0.4-0.6% in FY23-FY24, 2.0-2.1% in the Covid years (FY20-FY21). The step up to 1.4% in FY25 came from the TMFL vehicle book and stress in personal loans and microfinance; ex-TMFL FY25 was 0.9%.` },
    { pair: [
      { type: 'column', title: 'Credit cost: 2% in Covid, 0.4% at the low, ~1% now', unit: 'Loan losses ÷ average net loans (%), company', x: [...AK.map(k => k.fy), 'Q1FY27'], series: [{ name: 'Credit cost', values: [...AK.map(k => k.creditCostPct), Q1.creditCostPct], fmt: 'n1' }], labels: 'all', highlight: 'Q1FY27', source: 'Q1FY27 presentation p11, p24 (FY25-FY26 incl. TMFL)' },
      { type: 'line', title: 'Stage 2 falling, Stage 3 flat at ~2%', unit: '% of gross loans', x: QK.map(q => q.q), series: [{ name: 'Gross Stage 3', values: QK.map(q => q.gs3Pct), fmt: 'n1' }, { name: 'Stage 2', values: QK.map(q => Math.round(q.stage2Cr / q.grossLoans * 1000) / 10), fmt: 'n1' }], labels: 'all', min: 0, max: 3, source: 'Q1FY27 presentation p25' },
    ] },
    { callout: `**Our view:** the numbers are clean for a lender of this size and mix. The caution is age: the book has doubled in three years, and fast-growing books flatter loss ratios until they season. We model ${n2(F.creditCost[0])}% credit cost for FY27-29E, in line with guidance (<1%) and Motilal Oswal (1.0%), not below it. Each 10bp of credit cost is ~${n1(F.avgAum[1] * 0.001 * (1 - 0.253) / F.patAttrib[1] * 100)}% of FY28E profit.` },
  ],
};

module.exports = { franchise, spread, quality };
