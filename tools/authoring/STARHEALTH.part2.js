// Star Health report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./STARHEALTH.ctx');
const { C, K, Q1, n0, n1 } = X;
const P = C.profile;
const DECK = 'Company investor presentations FY26 (29-Apr-2026) and Q1FY27 (29-Jul-2026); Q4FY26 call (29-Apr-2026); AR FY26';

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'India\'s largest standalone health insurer: retail policies sold by 8.5 lakh agents, 31% of the retail health market',
  blocks: [
    { p: `Star Health sells health insurance and nothing else of size. A family pays an annual premium; if a member is admitted to hospital, Star pays the bill, either directly to one of its ~16,000 network hospitals ("cashless") or by reimbursing the family. About 96% of premium is **retail** (individuals and families), the rest group cover for small employers, personal accident and travel (FY26 deck p.7). It is the leader in retail health with a ${P.retailShareFY26}% market share in FY26 (Q4FY26 call), covers 2.8 crore lives and sells mostly through its own network of ${P.agentsLakhJun26} lakh agents (Jun-2026) and its own website and app; these "proprietary" channels bring ${P.proprietaryShare}% of retail fresh business. Gross written premium was ₹${n0(K.FY26.gwp)} cr in FY26 on the 1/n basis (₹${n0(P.gwpNFY26)} cr counting multi-year policies in full).` },
    { p: 'How it makes money: (1) **underwriting**: premiums less claims, commissions and running costs. The combined ratio measures this: below 100% is a profit. Star Health\'s was 98.9% in FY26 and 97.7% in Q1FY27 (Ind AS); (2) **investment income** on the float and its own capital (₹21,893 cr of investments at Jun-2026). In FY26 underwriting made ₹198 cr and investments ₹1,091 cr: like most Indian insurers, nearly all the profit comes from investing.' },
    { pair: [
      { type: 'hbar', title: 'Where the premium comes from (Q1FY27)', unit: '% of GWP (1/n)', x: ['Agency', 'Partnerships (banks, brokers)', 'Digital direct (D2C)', 'Group'], series: [{ name: 'Share', values: [85, 7, 5.5, 2.5], fmt: 'pct' }], labels: 'all', highlight: 'Agency', source: 'Q1FY27 deck p.13' },
      { type: 'column', title: 'Insurance revenue and claims, Ind AS', unit: '₹ crore', x: ['FY25', 'FY26', 'Q1FY26', 'Q1FY27'], series: [{ name: 'Insurance revenue', values: [15943, 17999, 4336, 4917], fmt: 'num' }, { name: 'Claims', values: [11134, 12274, 2971, 3318], fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck p.7' },
    ] },
    { callout: '**What makes it different.** Star Health is a pure retail health play with its own agents: higher-margin business than group health (where employers bargain hard) and a distribution network competitors cannot copy quickly. The cost is concentration: one product line, priced every year against medical inflation, under a regulator that has tightened rules on claims and on price rises for older customers.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Twenty years: first standalone health insurer, a private-equity buyout, COVID losses, an IPO below which the stock still trades',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [2], rows: [
      ['2006', 'Founded by V. Jagannathan as India\'s first standalone health insurer', 'Built the agency model the company still runs on'],
      ['2018-19', 'WestBridge (Safecrop Investments India LLP), Rakesh Jhunjhunwala and Madison Capital take control', 'Growth capital; WestBridge still the largest holder (~40%)'],
      ['FY21-FY22', 'COVID claims: IGAAP losses of ₹1,086 cr and ₹1,041 cr', 'Solvency down to 1.67x at Mar-2022 (AR FY26); capital raised before the IPO'],
      ['10-Dec-2021', 'IPO at ₹900 a share, mostly an offer for sale', 'The stock has not traded at the IPO price since (₹534.65 on 30-Sep-2026)'],
      ['Aug-2022', 'Rakesh Jhunjhunwala dies; shares pass to his estate', 'Transmission completed 25-Jun-2026; Sitara Partners LLP (family) classified as promoter by IRDAI on 6-Apr-2026 (AR FY26 AGM notice)'],
      ['May-2024 / Sep-2025', 'Apis, Madison and ROC Capital sell ~7% in a block (May-2024); Madison exits its last 1.15% (Sep-2025)', 'Supply of shares from early investors'],
      ['Aug-Oct 2024', 'Data leak: data of ~3.1 crore customers offered through Telegram bots', 'IRDAI penalty ₹3.39 cr (Jul-2025); reputational damage (governance chapter)'],
      ['22-Sep-2025', 'GST exemption on individual health insurance', 'Premiums 18% cheaper for customers; input-tax credit lost (~₹80 cr cost in FY26 with the labour code, per management)'],
      ['FY27', 'Ind AS 117 reporting from 1-Apr-2026 (IRDAI mandate); FY25-FY26 restated', 'FY26 profit ₹911 cr on Ind AS vs ₹557 cr on IGAAP'],
      ['Jul-2026', 'Press reports that WestBridge has begun an exit process', 'Not confirmed by the company (governance chapter)'],
    ], source: 'AR FY26; company filings; press reports as cited in research/company.json and governance.json; GAM Research' } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Retail health is the fastest-growing pool in Indian insurance: ~20% growth in FY26, 30% in H2 after GST was removed',
  blocks: [
    { p: 'Health is the largest line of Indian non-life insurance and retail health its fastest-growing part. Star Health\'s management, citing industry data, said non-life premiums grew 9.3% in FY26 while retail health grew close to 20%, and 30.2% in H2FY26 after GST on individual health policies was removed (Q4FY26 call). Penetration is low: most Indians still pay hospital bills out of pocket, and 94% of Star\'s new customers in H2FY26 had never bought insurance before. Competition comes from other standalone health insurers (Niva Bupa, Care Health, Aditya Birla Health, ManipalCigna) and from multi-line insurers selling through banks and brokers (ICICI Lombard, HDFC Ergo, Bajaj General, Tata AIG) and from public-sector insurers.' },
    { p: 'Three regulatory forces shape the industry. (1) **Expenses of management (EoM):** IRDAI caps how much an insurer may spend on commissions and costs as a share of premium; Star says it is "probably the only company in this space" within the current limits (Q4FY26 call), and its EoM ratio was 32.25% of gross direct premium in FY26 (AR FY26). Revised rules were awaited at 30-Sep-2026. (2) **Policyholder protection:** rules on claim settlement, moratoriums on rejecting long-held policies, and limits on price increases for senior citizens. (3) **Ind AS:** from FY27 insurers report on Ind AS 117, which smooths acquisition costs and moves investment marks into profit.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach Star Health? Yes on growth (+19% in Q1FY27); less so on margins, where the GST change cost input credits',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches Star', 'Our read'], wide: [1, 2], rows: [
      ['GST removed on retail health (22-Sep-2025)', `Retail fresh premium +37% YoY in Q1FY27; GWP +${Q1.gwpGrowth}% (1/n); new-to-insurance ${Q1.newToInsurance}% of fresh business`, 'Yes: strongest growth in years. The base effect fades from Q3FY27'],
      ['Under-penetration, rising incomes', '20,000 agents added in Q1FY27; non-metro areas 60%+ of fresh business (Q1FY27 deck p.11)', 'Yes, through the agency network'],
      ['Medical inflation', 'Claims ratio 69.8% (FY25) → 68.2% (FY26) → 67.5% (Q1FY27) after repricing', 'Mixed: annual price increases have kept up so far; seniors (~20% of the book) are the pressure point'],
      ['Regulation (EoM, claims rules)', 'Star within EoM limits; IRDAI show-cause notice on claim practices (Dec-2024) unresolved at 30-Sep-2026', 'Neutral to negative: tighter rules favour scale but cap pricing'],
      ['Ind AS', 'FY26 profit ₹911 cr vs ₹557 cr IGAAP', 'Accounting only: cash and solvency unchanged'],
    ], source: `${DECK}; GAM Research` } },
  ],
};

module.exports = { business, history, industry, tailwind };
