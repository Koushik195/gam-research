// RBL Bank report, part 3: loan franchise and mix, spread and NIM, asset quality and credit cost, deposits and funding.
const X = require('./RBLBANK.ctx');
const { C, SG, F, fin, fi, n0, n1, n2, pc, Q1, QK, AK } = X;
const AQ = SG.assetQuality;
const qx = QK.map(q => q.q), qv = k => QK.map(q => q[k] ?? null);

const franchise = {
  id: 'franchise', nav: 'Loan book & mix', kicker: 'Franchise', title: 'The loan book is being re-mixed toward safer, lower-yield lending',
  blocks: [
    { p: `In the year to Jun-2026 advances grew ${Q1.advGrowth}% to ₹${n0(Q1.advances)} cr, but the growth came from the low-yield end: wholesale +38% (large corporate +38%, commercial banking +36%) and secured retail +18% (business loans +48%), while unsecured retail grew 8%. Unsecured retail fell from 27% to 24% of the book in a year and wholesale rose from 40% to 45%. Management wants this: it plans to go "up the risk curve" toward better-rated corporates and mortgages, grow GIFT City lending faster than the book, and let cards grow slower than the rest because the card market is mature (Q1FY27 call).` },
    { exhibit: { type: 'table', title: 'Advances by book, ₹ crore (quarter-end)', head: ['Book', ...SG.quarterly.map(q => q.q), 'YoY'], rows: [
      ...SG.lines.map(l => [l.name.replace(/ \(.*\)$/, ''), ...SG.quarterly.map(q => n0(q[l.key])), pc((SG.quarterly.at(-1)[l.key] / SG.quarterly[0][l.key] - 1) * 100)]),
      { hl: true, cells: ['**Total**', ...SG.quarterly.map(q => `**${n0(q.total)}**`), `**${pc((SG.quarterly.at(-1).total / SG.quarterly[0].total - 1) * 100)}**`] },
    ], source: 'Q1FY27 presentation p11 (each quarter sums to net advances)' } },
    { callout: `**So what:** the mix shift lowers risk and lowers yield together. Management says unsecured loans yield ~20% and the rest of the book under 10% (11% overall). Each 1pp of the book moving from unsecured to secured or wholesale costs ~10bp of loan yield before credit costs; we take the all-in yield down from 13.86% (FY26) to {{F.yieldOnAum.2|pct}} by FY29E.` },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'NIM fell ~50bp in three quarters; the equity buys back 30-40bp in Q2, then the mix decides',
  blocks: [
    { p: 'The bank\'s NIM (NII ÷ average interest-earning assets) fell from 4.63% in Q3FY26 to 4.41% in Q4 and 4.13% in Q1FY27 (5.12% for FY25, 4.51% for FY26). Management named four reasons: the December 2025 repo cut feeding through to retail loan yields, a costly savings-account rate bucket introduced in March and now withdrawn, interest reversals on bad card loans, and the shift to wholesale loans. For Q2 it guided a 30-40bp rise "as a given" from the equity (₹10,000 cr of 7.25% money retired, ~₹16,000 cr in short-term instruments at 6.7-6.8%), but declined to guide beyond Q2: FCNR deposits will come at a higher cost and lower-risk loans earn less.' },
    { pair: [
      { type: 'column', title: 'Bank-reported NIM: down ~50bp in three quarters', unit: 'NII ÷ average interest-earning assets (%)', x: qx.filter((_, i) => QK[i].nim), series: [{ name: 'NIM', values: qv('nim').filter(v => v != null), fmt: 'pct' }], labels: 'all', min: 3.5, max: 5, source: 'Q1FY27 presentation p6-p9; Q4FY26 presentation p6' },
      { type: 'line', title: 'Our basis: yield falls, funding cost falls faster after the equity', unit: '% of average advances (yield, NII) or average deposits + borrowings (cost)', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'All interest ÷ advances', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }, { name: 'NII ÷ advances', ref: 'fin.nim', fmt: 'pct' }], labels: 'ends', min: 4, max: 17, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**Our view:** NII ÷ average advances goes from {{fin.nim.11|pct}} (FY26) to {{F.nim.0|pct}} in FY27E (the engine counts half a year of the equity; the money actually arrived on 18-Jun, so FY27E NII is ~₹${n0((X.raise * 0.0575 * (286 / 365) - X.raise / 2 * 0.0575))} cr conservative), {{F.nim.1|pct}} in FY28E and {{F.nim.2|pct}} in FY29E as the equity is lent out and the mix keeps shifting. Our yield ({{F.yieldOnAum.1|pct}} FY28E) includes interest on investments, so it reads above the bank's loan yield (~11% on the call).` },
  ],
};

const aqRows = AQ.rows.map(r => [r[0], n0(r[1]), n0(r[2]), n0(r[3]), n0(r[4]), n0(r[5]), n0(r[6])]);
const quality = {
  id: 'quality', nav: 'Asset quality & credit cost', kicker: 'Asset quality', title: 'Headline NPAs are low because cards are written off fast; the losses show up in credit cost',
  blocks: [
    { p: `Gross NPAs were 1.30% and net NPAs 0.37% in Jun-2026, down from 2.78% / 0.45% a year earlier, with a provision coverage ratio of 72% (95% including technical write-offs). Those ratios flatter the book: card and personal-loan NPAs are provided at 70% at 90 days overdue and in full at 120 days, then written off, so they pass through the NPA stock quickly. In Q1FY27 ₹740 cr of card and PL loans turned bad and ₹697 cr were written off; net slippages on cards and PL were ₹707 cr of the bank's ₹790 cr. Loan provisions were ₹597 cr, of which cards ₹575 cr, microfinance ₹17 cr, secured retail ₹9 cr and wholesale a ₹6 cr release. Outside cards and microfinance, the bank has had almost no credit cost for two to three years (management).` },
    { exhibit: { type: 'table', title: 'Gross NPA movement by book, Q1FY27 (₹ crore)', head: AQ.head, rows: aqRows.map((r, i) => (i === aqRows.length - 1 ? { hl: true, cells: r.map(c => `**${c}**`) } : r)), source: 'Q1FY27 presentation p12' } },
    { pair: [
      { type: 'column', title: 'Quarterly credit cost: 50-65bp, mostly cards', unit: 'Credit cost (bps of advances, not annualised)', x: qx, series: [{ name: 'Credit cost', values: qv('creditCostBps'), fmt: 'num' }], labels: 'all', min: 0, max: 80, source: 'Q1FY27 presentation p7; Q4FY26 presentation p3' },
      { type: 'line', title: 'Gross NPA more than halved in a year', unit: 'Gross / net NPA (% of advances)', x: qx, series: [{ name: 'Gross NPA', values: qv('gnpa'), fmt: 'pct' }, { name: 'Net NPA', values: qv('nnpa'), fmt: 'pct' }], labels: 'ends', min: 0, max: 3.2, source: 'Q1FY27 presentation p7' },
    ] },
    { callout: `**Our view:** management guides card credit cost from ~11-12% to a "5% handle" by Q3FY27. If that happens, provisions fall by ~₹300 cr a quarter. We build in less: {{F.creditCost.0|pct}} of average advances in FY27E (2.19% FY26, ~2.1% annualised in Q1) and {{F.creditCost.1|pct}} / {{F.creditCost.2|pct}} in FY28-29E. Each 10bp of credit cost is ~₹${n0(F.avgAum[1] * 0.001 * (1 - X.AS.taxRate[1] / 100))} cr of FY28E profit (~${n1(F.avgAum[1] * 0.001 * (1 - X.AS.taxRate[1] / 100) / F.patAttrib[1] * 100)}%).` },
  ],
};

const funding = {
  id: 'funding', nav: 'Deposits & funding', kicker: 'Funding', title: 'Deposits: the weak spot that ENBD\'s equity and AAA rating are meant to fix',
  blocks: [
    { p: `Deposits were ₹${n0(Q1.deposits)} cr in Jun-2026 (+${Q1.depGrowth}% YoY, ${Q1.depQoq}% QoQ): the bank let ~₹7,000 cr of costly bulk deposits mature and repaid borrowings after the ENBD money arrived. The CASA ratio was 29.2% at quarter-end (33.6% at Mar-26, helped by ~₹5,000 cr of one-off flows) and 25.2% on daily averages; granular deposits (under ₹3 cr) were 52.4%. The peak savings-account rate is 6% (call), high for a bank of its size. The credit-to-deposit ratio is 93.1% (66.4% counting long-term borrowings and capital); liquidity coverage averaged 133%.` },
    { pair: [
      { type: 'column', title: 'Average CASA ratio: drifting down to 25%', unit: 'Average CASA ÷ average deposits (%)', x: qx, series: [{ name: 'Average CASA', values: qv('avgCasa'), fmt: 'pct' }], labels: 'all', min: 15, max: 35, source: 'Q1FY27 presentation p10' },
      { type: 'column', title: 'Credit-to-deposit ratio jumps as deposits are run down', unit: 'Net advances ÷ deposits (%), quarter-end', x: qx, series: [{ name: 'CD ratio', values: QK.map(q => Math.round(q.aum / q.deposits * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 60, max: 100, source: 'Q1FY27 presentation p10-11; our arithmetic' },
    ] },
    { callout: '**Our view:** the plan (Gulf NRI and FCNR deposits through ENBD, AAA-rated wholesale deposits, collection and salary accounts) is credible but slow, and FCNR money is not cheap. Management targets retail term-deposit growth of 23-24% plus FCNR; we let funding costs fall from 5.69% (FY26) to {{F.costOfFunds.2|pct}} by FY29E on our basis, with no help from a higher CASA ratio.' },
  ],
};

module.exports = { franchise, spread, quality, funding };
