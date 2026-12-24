// Axis Bank report, part 2: what the bank does, history and corporate actions (Citi), industry, tailwind test.
const X = require('./AXISBANK.ctx');
const { C, SG, F, n0, n1, pc, Q1, AK } = X;
const QN = SG.quarterly.find(q => q.q === 'Q1FY27'), QO = SG.quarterly.find(q => q.q === 'Q1FY26');
const book = (label, k, what) => [label, n0(QN[k]), pc((QN[k] / QO[k] - 1) * 100), `${n1(QN[k] / QN.total * 100)}%`, what];

const business = {
  id: 'business', nav: 'What Axis does', kicker: 'Company', title: 'A full-service private bank: half retail, a fast-growing corporate book, and strong cards and payments',
  blocks: [
    { p: `Axis Bank (formerly UTI Bank) is India's third-largest private bank, with a ₹19.2 lakh cr balance sheet, 6,295 branches and extension counters, ~54 million customers and over 1,00,000 employees (Jun-2026). It holds ~5.4% of system deposits and ~5.1% of advances, ~13.4% of credit cards in force and ~38% of UPI payer volumes (company, RBI and NPCI data). It lends to retail customers (home loans 26% of retail, loans against property, credit cards, personal loans, small-business and rural loans; ~73% of retail is secured), to small and medium firms, and to large and mid-size companies (~91% of the corporate book rated A− or better). Its "Burgundy" wealth business manages ₹7.54 lakh cr.` },
    { exhibit: { type: 'table', title: 'Three loan books: size and growth (Jun-2026)', head: ['Book', 'Advances (₹ cr)', 'YoY growth', 'Share', 'What it is'], wide: [4], rows: [
      book('Retail', 'retail', 'Home loans, LAP (+11%), cards (+5%), personal loans (+7%), small-business banking (+18%), rural (+16%)'),
      book('SME', 'sme', 'Working capital and term loans to small and medium firms, diversified by sector and region'),
      book('Corporate', 'corporate', 'Large and mid-corporate (mid-corporate +27%) loans, trade and transaction banking; overseas branches'),
      { hl: true, cells: ['**Total**', `**${n0(QN.total)}**`, `**${pc((QN.total / QO.total - 1) * 100)}**`, '**100%**', ''] },
    ], source: 'Q1FY27 press release p2-p4, p8' } },
    { p: `On the funding side Axis had ₹${n0(Q1.deposits)} cr of deposits at Jun-2026: ₹${n0(Q1.casa)} cr in current and savings accounts (CASA 38% at the quarter-end, 37% on daily averages, down from ~47% in FY23) and ₹${n0(Q1.termDeposits)} cr of term deposits (+23% YoY). Other income was ₹${n0(Q1.otherIncome)} cr in Q1FY27, of which fees ₹${n0(Q1.fees)} cr (retail ~67%). Subsidiaries earned ₹${Q1.subsPat} cr in the quarter (+21%).` },
    { callout: '**Why this matters:** Axis earns most of its margin on retail loans and low-cost deposits, both of which have lost share in its balance sheet over the last two years as corporate lending and term deposits grew faster. That is why profit grew in Q1 while margins fell: the business is safer and bigger, but each rupee of loans earns a little less.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From UTI Bank to the Citi deal: two clean-ups, one big acquisition, no new shares since 2020',
  blocks: [
    { p: 'Axis began as UTI Bank, promoted by UTI and state-owned insurers, and grew into a corporate-heavy bank. A large corporate bad-loan cycle (FY16-FY20) and a change of CEO led to a shift to retail and to tighter risk rules. The Citibank consumer acquisition (Mar-2023) bought premium cards, wealth clients and low-cost deposits. The share count has barely moved since the 2020 capital raise, so per-share history is like for like.' },
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['Origins', 'UTI Bank, promoted by UTI and state-owned insurers; later renamed Axis Bank', 'LIC is the promoter-group holder today (7.87%)'],
      ['FY16-FY20', 'Corporate bad-loan cycle; Amitabh Chaudhry becomes MD & CEO', 'Standalone profit ₹3,679 cr FY17, ₹276 cr FY18, ₹1,627 cr FY20'],
      ['FY21', 'Equity raise; Covid provisions', 'Share count to ~306 cr; ~310-311 cr since (ESOPs only)'],
      ['Apr-2021', 'Axis group buys 12.99% of Max Life (Axis Bank 9.99% for ₹555 cr; Axis Capital and Axis Securities 3%)', 'Start of the insurance stake; Axis becomes co-promoter'],
      ['1-Mar-2023', `Citibank India consumer business acquired for ₹${n0(C.citi.considerationCr)} cr in cash (2.4 mn customers, ~3,200 staff); no shares issued`, `FY23 standalone profit ₹9,580 cr after a ₹12,350 cr one-off (Screener books it in depreciation); book per share ₹${n0(AK.FY23.bvps)} at Mar-23`],
      ['Apr-2024', '₹1,612 cr of new Max Life shares (group stake 19.02%)', 'Investment in subsidiaries/associates up'],
      ['FY26', 'Repo cuts of 125bp; ₹3,232 cr of one-time standard-asset provisions (Q2 ₹1,231 cr, Q4 ₹2,001 cr "West Asia")', 'Standalone profit −7% to ₹24,457 cr; credit cost {{fin.creditCost.11|pct}}'],
      ['Q1FY27', '₹381 cr more into Axis Max Life (group 19.99%); ₹1,500 cr rights in Axis Finance; Kedaara buys 5.08% of Axis Finance for ₹750 cr (13-Jul-2026)', 'Bank\'s Axis Finance stake 94.92%; implied value ~₹14,764 cr for 100%'],
    ], source: 'Company filings; Q1FY27 presentation; Max Financial Services filings; Tribune (1-Mar-2023); Sahi (14-Jul-2026); Screener.in' } },
    { callout: '**Citi: share count and regime check.** The deal was paid in cash, so the share count did not change (capital ₹615 cr at Mar-23, ₹622 cr at Mar-26): no share-issue adjustment is needed. It did cut book growth once (FY23 book per share +8.3% vs ~18-20% in FY24-FY25) and put a hole in FY23 EPS. For valuation: P/B history needs no adjustment beyond using published book; for the P/E cross-check we use FY23 EPS before the one-off (PLAYBOOK §4). The deal added premium-card and wealth customers but also the unsecured-retail stress of FY25-FY26.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Banking in 2026: credit growing faster than deposits, margins squeezed by rate cuts',
  blocks: [
    { p: 'Indian banks entered FY27 after 125bp of repo-rate cuts in 2025-26. Loans linked to external benchmarks (most of Axis\'s loans are floating-rate, the largest part linked to the repo rate; Q1FY27 presentation p9) repriced at once, deposits only as they matured, so margins fell across the sector. Deposit growth has lagged credit growth, pushing loan-to-deposit ratios up and making term deposits and foreign-currency NRI deposits (FCNR) more important. RBI rules being phased in (expected-credit-loss provisioning from FY28, liquidity-coverage changes) favour well-capitalised banks.' },
    { bullets: [
      '**Market position:** Axis is the third-largest private bank by assets, behind HDFC Bank and ICICI Bank; Kotak Mahindra Bank is smaller. SBI is the largest bank overall.',
      '**Share:** ~5.4% of deposits and ~5.1% of advances (RBI data, Jun-2026), gaining share in Q1FY27 (deposits +18%, advances +19% YoY, faster than the system).',
      '**Returns gap:** Axis\'s ROA (1.51% in Q1FY27) and ROE (14.2%) trail ICICI Bank and HDFC Bank (JM Financial notes Axis\'s profitability "still meaningfully lags" ICICI Bank).',
    ] },
    { callout: '**So what:** the sector tailwind (credit demand) is there, but the margin headwind hits banks with more floating-rate corporate loans and less CASA harder; Axis is on the wrong side of both for now.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the credit boom reach Axis\'s profits? Its volumes yes, its margins not yet',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches Axis?', 'Evidence'], wide: [2], rows: [
      ['Strong credit demand', 'Yes', 'Advances +19% YoY in Q1FY27, above the system; SME +25%, corporate +38%'],
      ['Rate cuts lowering funding costs', 'Partly, with a lag', 'Cost of funds −35bp YoY, but yields fell faster: NIM −34bp YoY'],
      ['Digital payments and cards', 'Yes', '~38% UPI payer share, ~13.4% of cards in force, 22% merchant-acquiring terminal share'],
      ['Wealth and capital markets', 'Yes', 'Burgundy AUM +20% YoY; Axis AMC, Axis Securities, Axis Capital profits up'],
      ['Benign credit cycle', 'Yes', 'Net credit cost 0.63% in Q1FY27 (−75bp YoY); GNPA 1.28%'],
    ], source: 'Q1FY27 press release and presentation; GAM Research' } },
    { callout: `**Verdict:** the tailwinds reach Axis's volumes and fees, and its credit costs are low. What does not reach it yet is margin: we forecast ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E, below the 16-18% of FY24-FY25.` },
  ],
};

module.exports = { business, history, industry, tailwind };
