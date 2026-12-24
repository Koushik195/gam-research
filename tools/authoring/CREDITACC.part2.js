// CreditAccess Grameen report, part 2: what the company does, history and corporate actions. Industry and the
// tailwind test are in part2b.
const X = require('./CREDITACC.ctx');
const { C, SG, F, A, fin, n0, n1, pc, pc1, Q1, AK } = X;

const QN = SG.quarterly.find(q => q.q === 'Q1FY27'), QO = SG.quarterly.find(q => q.q === 'Q1FY26');
const F26 = C.fy26;
const business = {
  id: 'business', nav: 'What CreditAccess does', kicker: 'Company', title: 'India\'s largest microfinance lender: small group loans to 44.5 lakh rural women, now moving up to individual and secured loans',
  blocks: [
    { p: `CreditAccess Grameen is an NBFC-MFI: a non-deposit-taking lender licensed by the RBI to make small, collateral-free loans to low-income households. It works out of Bengaluru under the old "Grameen Koota" brand, with ${n0(Q1.branches)} branches in 457 districts of 16 states and ~${n0(Q1.employees)} staff (Jun-2026). Its core product is the **joint-liability group loan**: women in a village form a group, meet the loan officer weekly or fortnightly, and repay in small instalments; the group, not a pledged asset, stands behind each loan. The average group borrower owes about ₹${n0(SG.ticket.gl.at(-1) * 1000)}.` },
    { p: `Like every lender it earns the gap between what it charges and what it pays. In FY26 interest income was ₹${n0(F26.interestIncome)} cr on an average book of ~₹${n0(fin.avgAum[X.fi('FY26')])} cr (${n1(F26.interestIncome / fin.avgAum[X.fi('FY26')] * 100)}%), borrowing cost ₹${n0(F26.financeCost)} cr (9.5% on its borrowings, company basis), operating costs ₹${n0(F26.employeeCost + F26.otherExpenses + F26.depreciation)} cr (4.9% of the book) and loan losses ₹${n0(F26.impairment)} cr (6.4%). A normal year leaves ~4-5% of the book as profit; a bad year leaves 2-3%.` },
    { exhibit: { type: 'table', title: 'The product ladder: AUM by product (₹ crore)', head: ['Product', 'Jun-25', 'Jun-26', 'YoY growth', 'Share Jun-26', 'Avg. ticket (₹ \'000)'], wide: [0], rows: [
      ['Income-generation group loans', n0(QO.igl), n0(QN.igl), pc((QN.igl / QO.igl - 1) * 100), `${n1(QN.igl / QN.total * 100)}%`, `${SG.ticket.gl.at(-1)} (all group loans)`],
      ['Other life-cycle group loans (family welfare, home improvement, emergency)', n0(QO.oll), n0(QN.oll), pc((QN.oll / QO.oll - 1) * 100), `${n1(QN.oll / QN.total * 100)}%`, ''],
      ['Individual business loans (+ other life-cycle)', n0(QO.ibl), n0(QN.ibl), pc((QN.ibl / QO.ibl - 1) * 100), `${n1(QN.ibl / QN.total * 100)}%`, '95.6'],
      ['Secured business loans', n0(QO.sbl), n0(QN.sbl), pc((QN.sbl / QO.sbl - 1) * 100), `${n1(QN.sbl / QN.total * 100)}%`, '485.9'],
      ['Affordable housing loans', n0(QO.ahl), n0(QN.ahl), pc((QN.ahl / QO.ahl - 1) * 100), `${n1(QN.ahl / QN.total * 100)}%`, '549.9'],
      ['Two-wheeler loans', n0(QO.tw), n0(QN.tw), pc((QN.tw / QO.tw - 1) * 100), `${n1(QN.tw / QN.total * 100)}%`, ''],
      { hl: true, cells: ['**Total AUM**', `**${n0(QO.total)}**`, `**${n0(QN.total)}**`, `**${pc((QN.total / QO.total - 1) * 100)}**`, '**100%**', `**${SG.ticket.total.at(-1)}**`] },
    ], source: 'Q1FY27 presentation p10, p41 (product mix and average outstanding per borrower)' } },
    { pair: [
      { type: 'stacked', title: 'Retail finance: from 7% to 21% of the book in a year', unit: 'AUM (₹ \'000 crore), quarter-end', x: SG.quarterly.map(q => q.q), series: [{ name: 'Group loans', values: SG.quarterly.map(q => Math.round(q.gl / 100) / 10), fmt: 'n1' }, { name: 'Retail finance', values: SG.quarterly.map(q => Math.round(q.rf / 100) / 10), fmt: 'n1' }], minLabel: 1, source: 'Q1FY27 presentation p41' },
      { type: 'hbar', title: 'Three southern and western states are 68% of AUM', unit: 'Share of AUM, Jun-2026 (%)', x: SG.states.rows.filter(r => r[0] !== 'Total').map(r => r[0]), series: [{ name: 'Share', values: SG.states.rows.filter(r => r[0] !== 'Total').map(r => r[1]), fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation p6' },
    ] },
    { callout: `**Why this matters:** CreditAccess is changing shape faster than at any time in its history. Retail finance (individual loans to borrowers who have "graduated" from group loans, plus small mortgage and two-wheeler books) went from ₹${n0(QO.rf)} cr to ₹${n0(QN.rf)} cr in a year, while group loans shrank ${pc1((QN.gl / QO.gl - 1) * 100)}. Most of it is individual business loans to long-standing borrowers (average customer vintage ~7 years, CFO), sold by the company's own staff. That is lower-risk graduation than lending to strangers; but it is still unsecured lending to the same rural households, at four times the group ticket, and none of it has been through a stress cycle at scale.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a Karnataka NGO to India\'s largest MFI: an IPO, one acquisition, three shocks',
  blocks: [
    { p: 'CreditAccess began as Grameen Koota, a group lender in Karnataka on the Grameen Bank model. Its promoter, the Dutch inclusive-finance holding company CreditAccess India B.V., invested through several funding rounds and share purchases between 2009 and 2017, including ₹550 cr after demonetisation in FY17 (Q1FY27 presentation p22). Each shock since the 2018 IPO changed the numbers sharply.' },
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['FY17', 'Demonetisation: cash collections disrupted', 'Credit cost 3.7% (company basis); promoter infuses ₹550 cr'],
      ['Aug-2018', 'IPO; listed on NSE and BSE', 'Share capital ₹128 cr → ₹144 cr; equity ₹1,437 cr → ₹2,366 cr (FY19)'],
      ['FY20', 'Acquires control of Madura Micro Finance (Tamil Nadu)', 'AUM ₹7,159 cr (FY19) → ₹11,996 cr (FY20); goodwill ₹376 cr; Tamil Nadu becomes the third pillar'],
      ['FY21-FY22', 'Covid lockdowns; collections stop for weeks', `Credit cost 6.7% and 4.6%; PAT ₹131 cr (FY21), ROE ${AK.FY21.roeCo}%`],
      ['15-Feb-2023', 'Madura merged into CreditAccess (NCLT orders 12-Oct-2022 and 7-Feb-2023; appointed date 1-Apr-2020)', '26,75,351 shares (~0.17% of the base) to 42 Madura minority holders on 27-Mar-2023; consolidated = standalone after'],
      ['Jun-2023', 'Promoter sells ~5.8% by block (~₹1,121 cr)', 'Promoter 73.7% → ~66.6%; more free float'],
      ['FY24', 'Peak year: AUM +27%, credit cost 2.1%', 'PAT ₹1,446 cr, ROE 24.9%; ₹10 dividend'],
      ['FY25-FY26', 'Sector over-indebtedness; MFIN guardrails; Karnataka ordinance (Feb-2025)', 'Credit cost 7.7% and 6.74%; write-offs ₹1,968 cr in FY26 (7.6% of AUM); PAT ₹531 cr and ₹778 cr; no dividend'],
      ['Aug-2024 → Feb-2026', 'Promoter explores a sale of its stake; Axis Bank reported as the only bidder (Feb-2026), which Axis calls "unsubstantiated" rumour', 'No deal announced by 30-Sep-2026; overhang'],
      ['May-2026', 'Project Shakti: ten-year plan to become a "life-cycle" lender for rural households', 'FY27 guidance AUM +20-25%, ROA 4-4.8%; ₹50,000 cr AUM by calendar 2028'],
      ['Aug-2026', 'Promoter sells 2.28% by block "to enhance the company\'s free float"', 'Promoter ~63.9% after the sale (our arithmetic)'],
    ], source: 'Annual Report FY23 (p49, notes 45 and 20); company presentations (ten-year table, Q4FY26 p17); Avendus (Jul-2023); Business Standard (Aug-2024); Outlook Business (Feb-2026); company BSE filing via Investywise (Aug-2026)' } },
    { pair: [
      { type: 'column', title: 'AUM: ten years of ~29% compounding, with one down year', unit: 'AUM at March (₹ \'000 crore); FY27-29E GAM', x: [...C.annualKpis.map(k => k.fy), ...F.years], series: [{ name: 'AUM', values: [...C.annualKpis.map(k => k.aum), ...F.aum].map(v => Math.round(v / 100) / 10), fmt: 'n1' }], labels: 'all', highlight: 'FY25', source: 'Q4FY26 presentation p17; GAM estimates' },
      { type: 'column', title: 'Credit cost: three spikes in six years', unit: 'Credit cost, % of AUM (company basis)', x: C.annualKpis.map(k => k.fy), series: [{ name: 'Credit cost', values: C.annualKpis.map(k => k.creditCostCo), fmt: 'n1' }], labels: 'all', source: 'Q4FY26 presentation p17' },
    ] },
    { callout: '**The lesson from history:** microfinance losses come in waves roughly every four to five years (demonetisation 2016, Covid 2020-21, over-indebtedness 2024-25), and each wave took one to two years of profit. CreditAccess has stayed profitable through all three, which few peers can say; but the share price has to be read through the cycle. Its peak ROE (24.9% in FY24) is not its normal ROE.' },
  ],
};

module.exports = { business, history, ...require('./CREDITACC.part2b') };
