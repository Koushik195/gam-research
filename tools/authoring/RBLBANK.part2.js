// RBL Bank report, part 2: what the bank does, history and corporate actions, industry, tailwind test.
const X = require('./RBLBANK.ctx');
const { C, SG, F, n0, n1, pc, Q1, EN, AK, mv23 } = X;
const QN = SG.quarterly.find(q => q.q === 'Q1FY27'), QO = SG.quarterly.find(q => q.q === 'Q1FY26');
const book = (label, k, what) => [label, n0(QN[k]), pc((QN[k] / QO[k] - 1) * 100), `${n1(QN[k] / QN.total * 100)}%`, what];

const business = {
  id: 'business', nav: 'What RBL does', kicker: 'Company', title: 'A mid-size bank built on wholesale loans and credit cards, still short of cheap deposits',
  blocks: [
    { p: `RBL Bank (the old Ratnakar Bank of Kolhapur, founded 1943) is a ₹1.86 lakh crore private bank with 628 branches, 1,339 business-correspondent outlets, ~1.5 crore customers and ~13,600 staff (Jun-2026). It lends to three groups: companies (large corporates and mid-size "commercial banking" clients, 45% of loans), secured retail borrowers (business loans against property, home loans, gold, rural vehicle and agri loans, 31%) and unsecured retail borrowers (credit cards, personal loans and microfinance groups, 24%). Its credit-card business has ${Q1.cardsInForceMn} million cards in force. On the other side it holds ₹${n0(Q1.deposits)} cr of deposits, of which 29% are current and savings accounts (CASA) and 52% come from depositors with less than ₹3 cr each.` },
    { exhibit: { type: 'table', title: 'Three loan books: size and growth (Jun-2026)', head: ['Book', 'Advances (₹ cr)', 'YoY growth', 'Share', 'What it is'], wide: [4], rows: [
      book('Wholesale', 'wholesale', 'Large-corporate and commercial-banking (mid-size firms) loans, working capital and trade; GIFT City branch'),
      book('Secured retail', 'securedRetail', 'Business loans against property (+48% YoY), home loans, gold, rural vehicle and retail agri'),
      book('Unsecured retail', 'unsecuredRetail', 'Credit-card receivables, personal loans (mostly to card customers), microfinance (JLG) loans'),
      { hl: true, cells: ['**Total**', `**${n0(QN.total)}**`, `**${pc((QN.total / QO.total - 1) * 100)}**`, '**100%**', ''] },
    ], source: 'Q1FY27 presentation p6, p11; Q1FY27 call (business loans +48%)' } },
    { pair: [
      { type: 'column', title: 'Wholesale share up from 40% to 45% in a year', unit: 'Wholesale ÷ advances (%), quarter-end', x: SG.quarterly.map(q => q.q), series: [{ name: 'Wholesale share', values: SG.quarterly.map(q => Math.round(q.wholesale / q.total * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 30, max: 50, source: 'Q1FY27 presentation p11' },
      { type: 'column', title: 'Deposits: Q1 run-down after the equity arrived', unit: 'Deposits at quarter-end (₹ \'000 crore)', x: C.quarterlyKpis.map(q => q.q), series: [{ name: 'Deposits', values: C.quarterlyKpis.map(q => Math.round(q.deposits / 100) / 10), fmt: 'n1' }], labels: 'all', min: 0, source: 'Q1FY27 presentation p10-11; Q4FY26 presentation p3' },
    ] },
    { callout: '**Why this matters:** RBL earns its margin on cards and microfinance, where yields are ~20% (call), and pays for it in loan losses. Its deposits cost more than large banks\' because the CASA base is thin, so the safer wholesale and secured loans it is now growing earn little after funding. The ENBD equity buys time to fix the deposit side; it does not change that trade-off.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Eighty years old, ten years listed, three stress cycles and a new owner',
  blocks: [
    { p: 'RBL was a small Kolhapur bank until a new management team rebuilt it from 2010; it listed in August 2016 and grew advances ~2.6x in three years. Since FY20 it has been through three stress cycles, an RBI intervention, a CEO change and now a change of control. Each moved the numbers.' },
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['1943', 'Ratnakar Bank founded in Kolhapur', 'Regional bank until 2010'],
      ['Aug-2016', 'IPO; FY16-FY19 advances ₹21,229 cr to ₹54,308 cr', 'ROE 11-12%, ROA ~1.2%'],
      ['FY20', 'Corporate defaults; GNPA 1.38% to 3.62%', 'Profit ₹867 cr to ₹506 cr (standalone)'],
      ['FY21-FY22', 'Covid; card and microfinance losses', 'FY22 provisions ₹2,860 cr; loss of ₹75 cr (standalone)'],
      ['24/25-Dec-2021', 'RBI names its CGM Yogesh K Dayal additional director for two years; MD & CEO Vishwavir Ahuja goes on leave', 'Stock fell up to 25% in a day; growth paused'],
      ['Jun-2022', 'R. Subramaniakumar (ex-MD of Indian Overseas Bank) becomes MD & CEO; re-appointed to Jun-2028', 'Shift to secured retail and granular deposits'],
      ['FY25', 'Microfinance and card stress; JLG NPAs fully provided in Q3-Q4FY25', `Credit cost {{fin.creditCost.10|pct}} of average advances; Q4FY25 profit ₹69 cr`],
      ['18-Oct-2025', 'Emirates NBD agrees to subscribe up to 95.9 cr shares at ₹280 (up to 60%); open offer for 26% at ₹280', 'Forward P/B ~1.0x before and ~1.0-1.1x after (the stock had already risen from ₹154 in Jan-2025 to ~₹300)'],
      ['Jun-2026', `Open offer at ₹282.38 opens 1-Jun (nil tendered by 3-Jun); 18-Jun: ${n1(EN.shares / 1e7)} cr shares allotted for ₹${n0(EN.amountCr)} cr; ENBD 60%, promoter`, `Equity ₹16,605 cr to ₹42,877 cr (standalone); shares 61.8 cr to ${n1(EN.sharesAfterCr)} cr; CRAR 14.2% to 33.3%`],
      ['Jun-Jul 2026', 'CRISIL, ICRA and CARE rate RBL AAA (Stable)', 'Cheaper bulk deposits and bonds; new corporate clients'],
      ['Pending', 'Amalgamation of ENBD\'s three India branches into RBL, for more shares at ₹280', 'Size not disclosed; not in our model'],
    ], source: 'Q1FY27 presentation p4, p14, p37; deal presentation (18-Oct-2025); Q4FY23 presentation p7; Business Today (25-Dec-2021); Business Standard (11-Jun-2022); NSE filings (3-Jun and 16-Dec-2024)' } },
    { pair: [
      { type: 'line', title: 'Advances growth: from 35-39% to near zero and back to ~20%', unit: 'Growth in net advances (%)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'Advances growth', ref: 'fin.aumGrowth', fmt: 'pct' }], labels: 'all', min: 0, max: 45, source: 'Company; GAM estimates' },
      { type: 'line', title: 'Gross NPA: 4.4% peak in FY22, 1.3% now', unit: 'Gross and net NPA (% of advances), March', x: C.annualKpis.map(r => r.fy), series: [{ name: 'Gross NPA', values: C.annualKpis.map(r => r.gnpa), fmt: 'pct' }, { name: 'Net NPA', values: C.annualKpis.map(r => r.nnpa), fmt: 'pct' }], labels: 'all', min: 0, max: 5, source: 'Q1FY27 presentation p37' },
    ] },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Banking in 2026: credit growing ~19%, deposits ~13%, so funding is the scarce resource',
  blocks: [
    { p: 'Indian bank credit grew ~19% year on year in the June 2026 quarter against deposit growth of ~13% (RBL\'s call), so banks are competing for deposits. The RBI cut the repo rate in early December 2025, which lowered loan yields at once (most retail and corporate loans are linked to external benchmarks) while deposit costs fall only as term deposits roll over: margins across the sector came under pressure in Q4FY26-Q1FY27. Unsecured retail credit (cards, personal loans, microfinance) went through a stress cycle in FY25-FY26 (at RBL: JLG NPAs fully provided in Q3-Q4FY25, card credit cost ~11-12% through FY26); the CGFMU credit-guarantee scheme now covers almost all of RBL\'s new microfinance loans (97-100% of Q1FY27 disbursals, presentation p20).' },
    { p: `Mid-size private banks have re-rated in 2025-26 while the large four de-rated: at ${X.ASOF_TXT} Federal, AU, City Union and Karur Vysya traded a median ${pc(X.mv21)} above their since-2021 P/B medians, while HDFC Bank, ICICI Bank, Axis and Kotak traded ${pc(X.mvLarge)} below theirs (bank-set note in FEDERALBNK.ctx.js). Foreign banks buying into Indian lenders (ENBD in RBL, MUFG in Shriram Finance) are part of that story.` },
    { callout: '**So what:** in a market where deposits grow slower than loans, a bank with a 29% CASA ratio and a ₹3 cr granular-deposit share of ~52% is a price-taker on funding. ENBD\'s equity and AAA rating help most exactly here.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the sector tailwind reach RBL? Loan demand yes, cheap funding not yet',
  blocks: [
    { verdicts: [
      ['Credit demand (~19% system growth)', 'Reaches RBL', `Advances +${Q1.advGrowth}% YoY in Q1FY27; wholesale +38%, business loans +48%.`, 'Growth is not the constraint.'],
      ['Falling policy rates', 'Hurts RBL', 'NIM 4.63% (Q3FY26) to 4.13% (Q1FY27); loans reprice faster than its term deposits.', 'Margin pressure until deposits reprice.'],
      ['Foreign strategic capital into Indian banks', 'Reaches RBL', 'ENBD 60%; AAA ratings; FCNR/NRI corridor.', 'Funding cost should fall over 2-3 years.'],
      ['Unsecured retail normalising', 'Partly', 'Microfinance slippages down sharply; cards still ~11-12% credit cost in Q1FY27.', 'The biggest earnings lever, still unproven.'],
      ['Sector re-rating of mid-size banks', 'Already in the price', `Peers ${pc(X.mv21)} vs their medians; RBL ${pc(X.PEERS.find(p => p.sym === 'RBLBANK').mv21)} vs its own.`, 'No room for a second re-rating without higher ROE.'],
    ], head: ['Tailwind', 'Verdict', 'Evidence', 'So what'], title: 'Tailwind test', source: 'Q1FY27 presentation and call; FEDERALBNK.bankset.js; GAM Research' },
  ],
};

module.exports = { business, history, industry, tailwind };
