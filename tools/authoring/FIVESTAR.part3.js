// Five-Star Business Finance report, part 3: franchise and growth, spread and NIM, asset quality and credit cost.
const X = require('./FIVESTAR.ctx');
const { C, SG, F, n0, n1, n2, Q1 } = X;
const QK = C.quarterlyKpis, AK = C.annualKpis, ST = SG.states, STG = SG.stages;
const yr = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'];

const franchise = {
  id: 'franchise', nav: 'Franchise & growth', kicker: 'Growth', title: 'Growth: 36-39% a year to FY24, 11% in FY26 by choice, and record disbursements in Q1FY27',
  blocks: [
    { p: `Five-Star grew by opening branches: 299 in FY22, 748 in FY25, ${Q1.branches} in Jun-2026. Disbursements went from ₹1,756 cr (FY22) to ₹4,970 cr (FY25), then fell to ₹4,676 cr in FY26 as the company tightened credit and moved overdue accounts to a separate collections team; Q2FY26 was the low (₹976 cr). Q1FY27 was a record ₹${n0(Q1.disbursements)} cr (+16% YoY, +23% QoQ). Management guides ₹6,500-6,800 cr for FY27, ~₹600-670 cr a month, enough for ~20% AUM growth. We assume ${n0(F.aumGrowth[0])}%: a quarter like Q1 every quarter (3.8%) would give ~16%, so the guidance needs the run-rate to rise further, as management says it will.` },
    { pair: [
      { type: 'column', title: 'Disbursements: a record quarter after a year of restraint', unit: 'Disbursements (₹ crore)', x: QK.map(q => q.q), series: [{ name: 'Disbursements', values: QK.map(q => q.disbursements), fmt: 'num' }], labels: 'all', highlight: 'Q1FY27', source: 'Q1FY27 presentation p24' },
      { type: 'line', title: 'The book has moved from Tamil Nadu to Andhra Pradesh and Madhya Pradesh', unit: 'Share of AUM (%)', x: yr, series: ST.rows.slice(0, 4).map(r => ({ name: r[0].replace(' (incl. Puducherry)', ''), values: r.slice(2) })), labels: 'ends', min: 0, max: 45, source: 'Q1FY27 presentation p10' },
    ] },
    { p: 'Two changes in the mix matter. First, Andhra Pradesh (36%) has overtaken Tamil Nadu (28%), and the four southern states are still 88% of AUM: a single state\'s politics or a regional over-leverage episode moves the whole book. Second, tickets are rising on purpose: loans above ₹5 lakh went from 16% to 22% of AUM in a year, towards a 25/50/25 mix. Larger tickets mean fewer, better-documented customers and lower opex per rupee, but also lower yields.' },
    { callout: `**So what:** growth is a management choice here, not a demand problem. The question for FY27-28 is whether the company can grow ~20% without loosening the credit filters it tightened in FY26. We model ${F.aumGrowth.map(v => n0(v)).join(' / ')}% and watch Q2-Q3FY27 slippages before trusting more.` },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'Spread: a ~20% NIM, shrinking slowly as the 2024 rate cut runs through and new loans carry larger tickets',
  blocks: [
    { p: `On the company's basis (monthly-average AUM), the yield fell from 24.03% (FY25) to 23.10% (FY26) and 22.46% (Q1FY27) after the October-2024 cut in lending rates; the cost of funds fell faster at first (9.64% → 9.21% → ${Q1.cofCo}%), so NIM on AUM held at ~20% (${Q1.nimCo}% in Q1FY27). Management says new loans go out at ~22.5% (range 21.5-23%) and the book yield will settle at ~22.25%, with 10-15bp more compression from interest reversals on bad loans; it asks analysts to "bake in" 8.5% on new borrowings as it levers up. Spreads should be "flat to current levels for the next few quarters, assuming no policy actions".` },
    { exhibit: { type: 'table', title: 'Spread and margin (company basis, % of average AUM)', head: ['', 'FY25', 'FY26', 'Q1FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['Yield on loan portfolio', '24.03', '23.10', '23.51', '22.58', '22.46'],
      ['Cost of borrowings', '9.64', '9.21', '9.54', '8.95', '8.80'],
      ['Spread', '14.39', '13.89', '13.97', '13.63', '13.66'],
      ['NIM (total income − interest) ÷ AUM', '20.46', '19.86', '19.99', '20.07', '19.97'],
      ['Opex ÷ AUM', '6.34', '6.60', '6.69', '7.10', '7.31'],
      ['Credit cost ÷ AUM', '0.83', '1.71', '1.58', '1.88', '1.85'],
      ['ROA on AUM', '9.96', '8.68', '8.80', '8.37', '8.11'],
    ], source: 'Q1FY27 presentation p37, p26' } },
    { pair: [
      { type: 'line', title: 'Our basis: yield −0.9pp in FY26, another ~0.7pp in FY27E', unit: 'Interest on loans ÷ simple average AUM, and interest ÷ average borrowings (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Yield', ref: 'fin.yieldOnAum', fmt: 'n1' }, { name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'n1' }], labels: 'ends', min: 0, max: 28, source: 'Company, Screener.in; GAM estimates' },
      { type: 'line', title: 'NIM on our basis drifts from 18.2% to ~17.5%', unit: 'NII ÷ simple average AUM (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'NIM', ref: 'fin.nim', fmt: 'n1' }], labels: 'all', min: 15, max: 21, source: 'Company, Screener.in; GAM estimates' },
    ] },
    { callout: `**So what:** the margin is huge and safe from competition at the borrower level (few lenders do this), but it is drifting down for three reasons: the 2024 rate cut, larger tickets and leverage (more debt per rupee of loans). We model NIM on our basis of {{F.nim.0|pct}} → {{F.nim.2|pct}}. Each 10bp of yield is ~${n1(X.bp10)}% of FY28E profit.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality & credit cost', kicker: 'Asset quality', title: 'Asset quality: GNPA doubled in FY26; flows have stabilised, the stock of bad loans has not yet fallen',
  blocks: [
    { p: `Until FY25 Five-Star's gross Stage 3 stayed between 1.0% and 1.8% and loan losses below 1% of AUM. In FY26 slippages rose as borrowers with loans from microfinance and unsecured lenders defaulted: GNPA reached 3.37% in March and ${Q1.gnpa}% in June, 30+ DPD ${Q1.dpd30}%, Stage 2 ${Q1.stage2Pct}%. The company wrote off ~₹160 cr in FY26 and guides ₹225-250 cr in FY27. Stage 3 provision cover fell from 50% (Jun-2025) to ${Q1.pcrStage3}%; total ECL is ${Q1.eclToAum}% of AUM. The positives in Q1FY27: slippage flat at ${Q1.slippage}% a quarter, x-bucket collections ${Q1.xBucketCollection}%, the current bucket up to ${Q1.currentBucketPct}%, 1+ and 30+ DPD both lower in a seasonally weak quarter.` },
    { pair: [
      { type: 'column', title: 'Gross Stage 3: from 1.8% to 3.5% in five quarters', unit: 'Gross Stage 3 (% of AUM)', x: [...AK.map(k => k.fy), ...QK.map(q => q.q)], series: [{ name: 'GNPA', values: [...AK.map(k => k.gnpa), ...QK.map(q => q.gnpa)], fmt: 'n2' }], labels: 'all', highlight: 'Q1FY27', source: 'Q1FY27 presentation p22, p28' },
      { type: 'line', title: 'Stage 3 cover fell as bad loans grew faster than provisions', unit: 'Provisions on Stage 3 ÷ Stage 3 loans (%)', x: QK.map(q => q.q), series: [{ name: 'Stage 3 cover', values: QK.map(q => q.pcrStage3), fmt: 'n1' }], labels: 'all', min: 30, max: 55, source: 'Q1FY27 presentation p28' },
    ] },
    { exhibit: { type: 'table', title: 'Stage-wise book and provisions (₹ crore)', head: ['', 'Stage 1', 'Stage 2', 'Stage 3', 'Total'], rows: [
      ['Gross loans, Jun-26', ...STG.jun26.gross.map(n0)], ['Provisions, Jun-26', ...STG.jun26.ecl.map(n0)], ['Cover, Jun-26 (%)', ...STG.jun26.eclPct.map(n2)],
      ['Gross loans, Jun-25', ...STG.jun25.gross.map(n0)], ['Cover, Jun-25 (%)', ...STG.jun25.eclPct.map(n2)],
    ], source: 'Q1FY27 presentation p30' } },
    { callout: `**Our view:** loss given default is low because of the collateral (the company says write-offs are "technical" and recoveries are rising: ₹35 cr from write-offs and NPA settlements in Q1FY27), so a 3.5% GNPA costs ~1.8% of AUM a year, not more. But cover has been run down to hold credit cost in the guided range, and Stage 2 is still ~9%. We model ${n2(F.creditCost[0])}% / ${n2(F.creditCost[1])}% / ${n2(F.creditCost[2])}% (FY27-29E), the middle of guidance and 2-3x FY23-FY25.` },
  ],
};

module.exports = { franchise, spread, quality };
