// Sammaan Capital report, part 2: what the company does, history and corporate actions. Industry and the tailwind test
// are in part2b.
const X = require('./SAMMAANCAP.ctx');
const { C, SG, F, fin, fi, n0, n1, pc, Q1, F26 } = X;

const QN = SG.quarterly.find(q => q.q === 'Q1FY27'), QO = SG.quarterly.find(q => q.q === 'Q4FY26'), DQ = SG.disbursalsQ1FY27, PR = C.aumMix.pricing;
const fee26 = F26.revenueOps - F26.interestIncome, avg26 = fin.avgAum[fi('FY26')];
const rows = [['housing', 'Home loans incl. affordable housing', PR.housing], ['lap', 'Secured business loans / LAP (incl. micro-LAP)', PR.lap], ['cre', 'CRE, project, plot and LRD loans', PR.cre], ['unsecured', 'Unsecured business and personal loans', PR.unsecured], ['las', 'Loans against securities', PR.las]];
const business = {
  id: 'business', nav: 'What Sammaan does', kicker: 'Company', title: 'A mortgage and property lender that sells a third of what it originates',
  blocks: [
    { p: `Sammaan Capital is a non-deposit-taking NBFC (a lender regulated by the RBI that cannot take public deposits); until June 2024 it was a housing finance company, Indiabulls Housing Finance. It lends against property: home loans (56% of AUM in Jun-2026), loans against property to individuals and small businesses (22%), and loans to developers and commercial real estate (19%). Small unsecured and securities-backed books make up the rest. Its distinguishing habit is **selling down**: it has originated and sold ~₹1.05 lakh cr of loans to 24 banks and NBFCs under co-lending and assignment, keeping fees and a small slice; only ₹${n0(Q1.loans)} cr of the ₹${n0(Q1.aum)} cr AUM sat on its balance sheet in Jun-2026.` },
    { p: `Like every lender it earns the gap between what it charges and what it pays, but in FY26 that gap was nearly closed: interest income of ₹${n0(F26.interestIncome)} cr (${n1(F26.interestIncome / avg26 * 100)}% of average AUM) against finance costs of ₹${n0(F26.financeCost)} cr. Most of the profit came from elsewhere: ₹${n0(fee26)} cr of fees, gains on selling loans (₹${n0(F26.derecognitionGain)} cr) and fair-value gains on investments (₹${n0(F26.fvGain)} cr). Funding is all wholesale: bonds (₹${n0(Q1.debtSecurities)} cr), bank loans (₹${n0(Q1.otherBorrowings)} cr) and subordinated debt (₹${n0(Q1.subDebt)} cr) in Jun-2026.` },
    { exhibit: { type: 'table', title: 'Products: size, pricing and new lending (₹ crore)', head: ['Product', 'Mar-26', 'Jun-26', 'Share Jun-26', 'Q1FY27 disbursed', 'Yield, tenure, ticket'], wide: [5], rows: [
      ...rows.map(([k, nm, pr]) => [nm, n0(QO[k]), n0(QN[k]), `${n1(QN[k] / QN.total * 100)}%`, n0(DQ[k]), pr]),
      { hl: true, cells: ['**Total AUM**', `**${n0(QO.total)}**`, `**${n0(QN.total)}**`, '**100%**', `**${n0(DQ.total)}**`, '97% of Q1 disbursals secured'] },
    ], source: 'Q4FY26 and Q1FY27 earnings updates (p9); ₹840 cr of CRE loans in Q1 were made alongside an Asian alternative-credit fund' } },
    { callout: `**Why this matters:** after the reset Sammaan has a clean but small and slow book: AUM grew ${pc((Q1.aum / QO.total - 1) * 100)} in Q1FY27 on ₹${n0(Q1.disbursement)} cr of disbursals, while a plan to disburse ₹30,000 cr in FY27 needs ~₹26,000 cr in the next three quarters. Its edge, if any, is origination and sell-down skill built up over 20 years; its handicap is a funding cost (~10%) that banks and AAA-rated NBFCs beat by 200-300bp in the same mortgage products.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a ₹1.3 lakh cr housing lender to a reset under Abu Dhabi ownership',
  blocks: [
    { p: 'The company that exists today is about six months old. Each phase changed the numbers sharply, which is why the stock\'s own valuation history needs careful reading.' },
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['FY15-FY19', 'Indiabulls Housing Finance grows into a ₹1.3 lakh cr balance sheet with large developer and corporate loans', 'Profit ₹1,900 cr → ₹4,091 cr; ROE above 20%'],
      ['2018-2019', 'IL&FS default closes wholesale markets; Apr-2019 plan to merge with Lakshmi Vilas Bank does not complete', 'Balance sheet shrinks every year to FY25; profit ~₹1,100-1,200 cr in FY21-FY24'],
      ['Feb-2023', 'Founder Sameer Gehlaut and his entities reclassified as public shareholders', 'No promoter until May-2026'],
      ['Feb / Jul-2024', 'Rights issue of 24.6 cr partly paid shares at ₹150 (₹3,693 cr)', 'Below book (~₹330): book per share diluted; equity ₹19,792 cr → ₹21,822 cr'],
      ['Jul-2024', 'Renamed Sammaan Capital; registered as an NBFC (no longer an HFC)', 'Wider product licence'],
      ['Q2FY25', 'Subsidiary\'s legacy wholesale book moved to the parent with a ₹2,333 cr provision', 'Q2 loss ₹2,761 cr; FY25 loss ₹1,807 cr'],
      ['Oct-2025 / Mar-2026', 'IHC (via Avenir) subscribes 33.0 cr shares and 30.7 cr warrants at ₹139; RBI approval 24-Mar-2026; open offer at ₹139 draws 41,110 shares', '₹5,653 cr received 31-Mar-2026; ₹3,197 cr due on the warrants by Sep-2027'],
      ['Mar-2026', '₹14,953 cr non-core pool sold to an ARC or marked to fair value; ₹1,850 cr overlay', 'Q4 loss ₹8,101 cr; FY26 loss ₹7,145 cr; book per share ₹264 → ₹164'],
      ['May-Aug 2026', 'IHC classified as promoter; ratings AA → AA+; five-year plan published; Q1FY27 PAT ₹243 cr', 'Stock +12% on the plan (21-May)'],
    ], source: 'Annual Reports FY24-FY26; SEBI open-offer documents (Oct-2025); company earnings updates; Screener.in; Business Today (21-May-2026)' } },
    { pair: [
      { type: 'column', title: 'Equity raised below book, twice', unit: 'New equity (₹ crore)', x: ['FY24-25 rights (₹150)', 'FY26 IHC shares + warrant upfront (₹139)', 'FY27-28E warrant balance (₹139)'], series: [{ name: 'Equity', values: [3693, 5653, 3197], fmt: 'num' }], labels: 'all', source: 'Company filings; the warrant balance is contracted, due by 30-Sep-2027' },
      { type: 'line', title: 'Total assets: halved from the 2018 peak', unit: 'Total assets at March (₹ crore)', x: 'A.labels', from: 'FY15', series: [{ name: 'Total assets', ref: 'A.totalAssets', fmt: 'num' }], labels: 'ends', source: 'Screener.in (consolidated)' },
    ] },
    { callout: '**The lesson from history:** for eight years this company has been managing a shrinking balance sheet, not growing one. The FY26 write-down drew a line under the past, and IHC is a much stronger owner than the board-run structure of 2023-2025. But the MD & CEO, Gagan Banga, was in post before the reset (the board abolished his vice-chairman title on 3-Sep-2025 and he continues as MD & CEO), and the plan asks the same team to do something it has not done since 2018: grow.' },
  ],
};

module.exports = { business, history, ...require('./SAMMAANCAP.part2b') };
