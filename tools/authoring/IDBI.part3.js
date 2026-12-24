// IDBI Bank report, part 3: loan franchise and mix, spread and NIM, asset quality and credit cost, deposits and funding.
const X = require('./IDBI.ctx');
const { C, SG, F, AS, n0, n1, pc, Q1, QK } = X;
const qx = QK.map(q => q.q), qv = k => QK.map(q => q[k] ?? null);
const P = C.q1Provisions;

const franchise = {
  id: 'franchise', nav: 'Loan book & mix', kicker: 'Franchise', title: 'Loans grew 22% in a year, faster than the bank says it wants and faster than deposits',
  blocks: [
    { p: `Net advances rose ${Q1.advGrowth}% in the year to Jun-2026, to ₹${n0(Q1.advances)} cr (+16% in FY26). Retail net advances grew 22% to ₹${n0(Q1.retailAdv)} cr and structured retail (housing, loans against property, auto, education and personal loans) 12% to ₹1,09,346 cr; corporate standard advances grew 22% to ₹${n0(Q1.corporateGrossAdv)} cr. Priority-sector lending was 45.8% of adjusted net bank credit, above the 40% target (presentation p22). Management's stated aim is business growth of 12-13% (p42); the credit-to-deposit ratio has risen from 71% to 79.5% in a year.` },
    { pair: [
      { type: 'stacked', title: 'Retail ~70% of standard advances', unit: 'Standard gross advances (₹ \'000 crore), quarter-end', x: SG.quarterly.map(q => q.q), series: [{ name: 'Retail', values: SG.quarterly.map(q => Math.round(q.retailStd / 100) / 10), fmt: 'n1' }, { name: 'Corporate', values: SG.quarterly.map(q => Math.round(q.corporateStd / 100) / 10), fmt: 'n1' }], minLabel: 15, source: 'Q1FY27 presentation p21' },
      { type: 'column', title: 'Credit-to-deposit ratio up ~8pp in a year', unit: 'Net advances ÷ deposits (%), quarter-end', x: qx, series: [{ name: 'CD ratio', values: QK.map(q => Math.round(q.aum / q.deposits * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 50, max: 90, source: 'Q1FY27 and Q4FY26 presentations; our arithmetic' },
    ] },
    { callout: `**So what:** IDBI can grow loans (capital is ample), but not cheaply: deposits grew ${Q1.depGrowth}% while advances grew ${Q1.advGrowth}%. We forecast advances growth of {{F.aumGrowth.0|pct}} / {{F.aumGrowth.1|pct}} / {{F.aumGrowth.2|pct}}, above guidance in FY27E on the Q1 momentum.` },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'NIM looks like 3.6-4.2%; core NIM is 3.3% and flat',
  blocks: [
    { p: 'The bank\'s reported NIM (NII ÷ average interest-earning assets) jumps around: 3.68% (Q1FY26), 4.15% (Q4FY26), 3.61% (Q1FY27); 3.77% for FY26 against 4.56% for FY25. The swings come from interest on income-tax refunds (₹329 cr in FY26, ₹316 cr of it in Q4) and interest collected on NPA and written-off accounts. The bank\'s own "core NIM", which strips these out, was 3.36% in Q1FY26, 3.33% for FY26 and 3.34% in Q1FY27 (presentation p10). Yield on advances fell from 9.11% to 8.46% in a year as rate cuts passed through; cost of deposits fell less, from 4.84% to 4.59%.' },
    { pair: [
      { type: 'column', title: 'Reported vs core NIM', unit: 'NII ÷ average interest-earning assets (%)', x: qx, series: [{ name: 'Reported NIM', values: qv('nim'), fmt: 'pct' }, { name: 'Core NIM', values: qv('coreNim'), fmt: 'pct' }], labels: 'all', min: 0, max: 5, source: 'Q1FY27 presentation p10; Q4FY26 presentation p10' },
      { type: 'line', title: 'Our basis: yield falls, funding cost flat', unit: '% of average advances (yield, NII) or average deposits + borrowings (cost)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'All interest ÷ advances', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }, { name: 'NII ÷ advances', ref: 'fin.nim', fmt: 'pct' }], labels: 'ends', min: 2, max: 16, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**Our view:** NII ÷ average advances falls from {{fin.nim.11|pct}} (FY26) to {{F.nim.0|pct}} in FY27E and {{F.nim.2|pct}} by FY29E. Our yield includes interest on the ₹1.3 lakh crore investment book, so it reads far above the bank\'s loan yield (8.46%). We assume no more tax-refund interest.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality & credit cost', kicker: 'Asset quality', title: 'A fully provided bad-loan book: the risk now is that write-backs stop, not that losses start',
  blocks: [
    { p: `Gross NPAs were ₹6,090 cr (2.30%) and net NPAs ₹425 cr (0.16%) at Jun-2026, with a provision coverage ratio of 99.31%; ₹5,301 cr of the gross NPAs are 100% provided. Fresh slippages were ₹442 cr in Q1FY27 (0.60% annualised) and SMA loans (1-90 days overdue) were 1.74% of standard advances. Behind this sits a ₹55,555 cr pool of technically written-off loans (₹15,752 cr of it kept only to pursue guarantors). Recoveries from that pool (₹880 cr in FY26, ₹230 cr in Q1FY27) and releases of old provisions have produced net write-backs: −₹1,088 cr in FY26 and −₹637 cr in Q1FY27, when ₹${n0(-P.depreciationOnInvestments)} cr came back from investment depreciation and ₹${n0(-P.npaProvisions)} cr from NPA provisions, against ₹${n0(P.badDebtsWrittenOff)} cr of bad debts written off and ₹${n0(P.standardAssets)} cr of standard-asset provisions.` },
    { pair: [
      { type: 'line', title: 'Gross NPA 2.9% to 2.3% in a year; net 0.16%', unit: 'Gross / net NPA (% of advances)', x: qx, series: [{ name: 'Gross NPA', values: qv('gnpa'), fmt: 'pct' }, { name: 'Net NPA', values: qv('nnpa'), fmt: 'pct' }], labels: 'all', min: 0, max: 3.5, source: 'Q1FY27 presentation p27; Q4FY26 presentation p27' },
      { type: 'column', title: 'Credit cost: write-backs in FY26, normal from FY28E', unit: 'Provisions ÷ average advances (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', source: 'Company; GAM estimates' },
    ] },
    { callout: `**Our view:** management guides credit cost below 0.40% "on a sustained basis". We take {{F.creditCost.0|pct}} in FY27E (Q1's write-back, then ~₹250-300 cr a quarter) and {{F.creditCost.1|pct}} / {{F.creditCost.2|pct}} for FY28-29E. Each 10bp of credit cost is ~₹${n0(F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100))} cr of FY28E profit (~${n1(F.avgAum[1] * 0.001 * (1 - AS.taxRate[1] / 100) / F.patAttrib[1] * 100)}%). The upside risk is more recoveries; the downside is that the write-back years were the peak.` },
  ],
};

const funding = {
  id: 'funding', nav: 'Deposits & funding', kicker: 'Funding', title: 'Deposits: a 44% CASA base, slowly eroding',
  blocks: [
    { p: `Deposits were ₹${n0(Q1.deposits)} cr at Jun-2026 (+${Q1.depGrowth}% YoY, −6% QoQ as year-end current-account money left). CASA was ₹${n0(Q1.casa)} cr, ${Q1.casaRatio}% of deposits (44.6% at Mar-26, 50.4% at Mar-24, 56.8% at Mar-22); savings deposits grew 10% and retail term deposits 9%, while bulk deposits were 22% of the total. Cost of deposits was 4.59% and cost of funds 4.68% (Q1FY27). Borrowings were ₹26,092 cr.` },
    { exhibit: { type: 'table', title: 'Deposit mix (₹ crore)', head: ['', ...SG.quarterly.map(q => q.q)], rows: [
      ['Savings', ...SG.quarterly.map(q => n0(q.sa))], ['Current', ...SG.quarterly.map(q => n0(q.ca))], ['CASA', ...SG.quarterly.map(q => n0(q.casa))],
      ['Bulk', ...SG.quarterly.map(q => n0(q.bulk))], { hl: true, cells: ['**Total deposits**', ...SG.quarterly.map(q => `**${n0(q.deposits)}**`)] },
      ['CASA ratio (%)', ...SG.quarterly.map(q => n1(q.casa / q.deposits * 100))],
    ], source: 'Q1FY27 presentation p16-p18' } },
    { callout: '**Our view:** a state-owned name and LIC\'s network keep the deposit base sticky, but the CASA share has fallen ~13pp in four years as savers moved to term deposits. We hold the cost of funds near 4.35-4.4% on our basis; a buyer such as Fairfax or Emirates NBD would bring capital and ambition, not cheaper deposits.' },
  ],
};

module.exports = { franchise, spread, quality, funding };
