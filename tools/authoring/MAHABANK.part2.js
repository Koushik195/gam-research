// Bank of Maharashtra report, part 2: what the bank does, history and corporate actions, industry, tailwind test.
const X = require('./MAHABANK.ctx');
const { C, SG, A, fin, n0, n1, pc, Q1, EQ, AK } = X;
const QS = SG.quarterly[0], yrs = SG.annual;
const iss = EQ.issues;

const business = {
  id: 'business', nav: 'What the bank does', kicker: 'The business', title: 'A Pune-based state-owned bank: Maharashtra\'s public-account banker, lending 60% to retail, farmers and small firms',
  blocks: [
    { p: `Bank of Maharashtra (nationalised in 1969; listed in 2004) is a public-sector bank headquartered in Pune with ${n0(Q1.branches)} branches at Jun-2026 (${n0(Q1.branchesPrev)} a year earlier), most of them in Maharashtra. At Jun-2026 it had ₹${n0(Q1.deposits)} cr of deposits and ₹${n0(Q1.grossAdv)} cr of gross advances (total business ₹6.5 lakh crore). It is small next to SBI or Bank of Baroda, but its deposit base is unusually cheap: current and savings accounts (CASA) were ${AK[4].casa}% of deposits in FY26, helped by sizeable state and public-sector current-account balances (HSIE puts current accounts at ~16.5% of deposits).` },
    { p: `Lending is split roughly 60:40 between "RAM" (retail, agriculture and MSME) and corporate loans, a mix management targets at 60:40 ±2%. At Jun-2026 retail loans were ₹${n0(QS.retail)} cr (+${QS.retailYoY}% YoY; home and vehicle loans lead), agriculture ₹${n0(QS.agri)} cr (+${QS.agriYoY}%), MSME ₹${n0(QS.msme)} cr (+${QS.msmeYoY}%) and corporate and other ₹${n0(QS.corporate)} cr (Q1FY27 results). The bank has no listed subsidiaries; its only subsidiary is a small trustee company, so consolidated and standalone figures are almost the same.` },
    { pair: [
      { type: 'stacked', title: 'The loan book by segment: retail grows fastest', unit: 'Gross advances at March (₹ \'000 crore)', x: yrs.map(r => r.fy), series: [{ name: 'Retail', values: yrs.map(r => Math.round(r.retail / 1000)), fmt: 'num' }, { name: 'Agriculture', values: yrs.map(r => Math.round(r.agri / 1000)), fmt: 'num' }, { name: 'MSME', values: yrs.map(r => Math.round(r.msme / 1000)), fmt: 'num' }, { name: 'Corporate & other', values: yrs.map(r => Math.round(r.corporate / 1000)), fmt: 'num' }], minLabel: 15, source: 'AR FY26 p.28 (corporate = gross advances − RAM)' },
      { type: 'column', title: 'Deposits: steady 13-16% growth, slower than loans', unit: 'Total deposits at March (₹ \'000 crore)', x: yrs.map(r => r.fy), series: [{ name: 'Deposits', values: yrs.map(r => Math.round(r.deposits / 1000)), fmt: 'num' }], labels: 'all', source: 'AR FY26 p.28' },
    ] },
    { callout: '**So what:** this is a deposit franchise first. Cheap money from Maharashtra\'s public accounts and a large savings base lets the bank earn a ~3.9% margin while lending to mid-risk segments. The question for the stock is whether loan growth of 20%+ can continue when deposits grow 13-14%: the gap is now being filled with dearer bonds and borrowings.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: three loss years and PCA, recapitalisation, then three QIPs and an OFS that cut the government to 73.6%',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'Event', 'Effect on the numbers'], wide: [1, 2], rows: [
      ['FY17-FY19', 'Three loss years (net loss ₹1,356 cr, ₹1,112 cr, ₹4,763 cr, Screener consolidated) in the PSU bad-loan clean-up', 'Book per share eroded; equity rebuilt by the government'],
      ['2017 - 31-Jan-2019', 'Under the RBI\'s Prompt Corrective Action framework; removed with net NPA 5.91% and CRAR 11.05%', 'Lending curbs lifted; growth restarted in FY20'],
      ['FY18-FY21', 'Government recapitalisation: equity capital ₹2,598 cr (Mar-18) → ₹6,560 cr (Mar-21)', 'Government stake 87.0% → 93.3%; share count more than doubled'],
      [`Jul-2021`, `QIP ₹${n0(iss[0].amountCr)} cr`, 'Equity capital ₹6,560 cr → ₹6,730 cr (~17 cr shares); government 93.3% → 91.0%'],
      [`Jun-2023`, `QIP ₹${n0(iss[1].amountCr)} cr (${n1(iss[1].newShares)} cr shares, ~₹28.5 each)`, 'Shares 673.05 cr → 708.14 cr (+5%); government → 86.46%'],
      [`Oct-2024`, `QIP ₹${n0(iss[2].amountCr)} cr: ${n1(iss[2].newShares)} cr shares at ₹${iss[2].price} (LIC took ~43%)`, 'Shares → 769.2 cr (+8.6%); book per share +33% in FY25 (issued at ~2x book); government → 79.60%'],
      ['2-3 Dec-2025', `Government offer for sale of up to 6% (5% + 1% green shoe) at a ₹${EQ.ofs.floor} floor; ~₹${n0(EQ.ofs.proceedsCr)} cr raised`, 'No new shares; government 79.60% → 73.60%: minimum public shareholding (25%) met before the Aug-2026 deadline'],
      ['Jul-2026', `Board-approved ₹${n0(EQ.planFy27.amountCr)} cr equity raise for FY27, awaiting government approval`, 'Not in our base; ~8% more shares if priced near the 30-Sep price'],
    ], source: 'Screener.in; Business Standard (31-Jan-2019, 16-Jul-2021, 07-Jun-2023, 05/06-Oct-2024, 03-Dec-2025); Q4FY24 presentation p.29; NSE allotment letter (05-Oct-2024); Upstox (02-Dec-2025); Q3FY26 call; Multibagg (10-Jul-2026)' } },
    { pair: [
      { type: 'line', title: 'Book value per share: from ₹19 to ₹43 in five years', unit: 'Book value per share, consolidated (₹)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'BVPS', ref: 'fin.bvps', fmt: 'n1' }], labels: 'ends', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Shares outstanding: steps with each QIP', unit: 'Shares (crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Shares', ref: 'fin.sharesOut', fmt: 'num' }], labels: 'all', min: 200, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**Minimum public shareholding:** listed companies must have at least 25% public shareholding; SEBI gave public-sector entities until August 2026 (Outlook Business, 26-Aug-2025). Bank of Maharashtra got there in Dec-2025: "we are today an MPS-compliant bank with GoI holding standing at 73.6%" (MD & CEO, Q3FY26 call, 13-Jan-2026). At 30-Sep-2026 no further sale was required, but the government can still sell down, and the bank plans more equity.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'PSU banks in 2026: clean books and record profits, but margins squeezed by rate cuts and deposits lagging loans',
  blocks: [
    { p: 'India\'s state-owned banks have gone from the bad-loan crisis of 2015-2019 (losses, PCA, government recapitalisation) to record profits: low credit costs, written-down legacy books and high provision cover. The 2025 rate cuts pushed down yields on repo-linked loans first and deposit costs only with a lag, so margins narrowed through FY26 and Q1FY27 (Bank of Maharashtra NIM 3.95% Q1FY26 → 3.79% Q1FY27). Loans have again grown faster than deposits across the system, so banks lean on certificates of deposit and bonds. Brokers value PSU banks on price to adjusted book; Antique used 1.0x FY28 book for the group in Mar-2026, while Bank of Maharashtra gets 1.5x from HSIE for its higher ROA.' },
    { exhibit: { type: 'table', title: 'Bank of Maharashtra vs its own past', head: ['Metric', 'FY22', 'FY24', 'FY26', 'Read-across'], wide: [4], rows: [
      ['Gross advances growth', '25.6%', '16.3%', '21.7%', 'Consistently above the system'],
      ['CASA ratio', `${AK[0].casa}%`, `${AK[2].casa}%`, `${AK[4].casa}%`, 'Slipping slowly as term deposits grow faster'],
      ['Cost-to-income', `${AK[0].costToIncome}%`, `${AK[2].costToIncome}%`, `${AK[4].costToIncome}%`, 'Operating leverage largely captured'],
      ['Gross / net NPA', `${AK[0].gnpa}% / ${AK[0].nnpa}%`, `${AK[2].gnpa}% / ${AK[2].nnpa}%`, `${AK[4].gnpa}% / ${AK[4].nnpa}%`, 'Clean: little left to gain'],
      ['ROA', `${AK[0].roa}%`, `${AK[2].roa}%`, `${AK[4].roa}%`, 'Best among PSU banks'],
    ], source: 'AR FY26 p.28 (Progress at a Glance)' } },
    { callout: '**So what:** the PSU-bank recovery is mature. Asset quality, cost ratios and returns have normalised, so the next leg of earnings growth has to come from loan growth at stable margins. For Bank of Maharashtra the constraint is funding (deposits) and capital, not demand.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the sector tailwind reach MahaBank? On growth and asset quality yes; on margins and tax, the wind has turned',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches the bank?', 'Evidence'], wide: [2], rows: [
      ['Credit demand (retail, MSME, agri)', 'Yes, more than peers', `Gross advances +${Q1.advYoY}% YoY in Q1FY27; RAM ~63% of domestic advances`],
      ['Benign credit cycle', 'Yes', `GNPA ${Q1.gnpa}%, NNPA ${Q1.nnpa}%, PCR ${Q1.pcr}%; slippages ₹${n0(Q1.slippages)} cr in Q1`],
      ['Low-cost public deposits', 'Yes', `CASA ${AK[4].casa}% (FY26); cost of deposits ${Q1.costOfDeposits}%`],
      ['Falling interest rates', 'No: margins compress first', `NIM ${Q1.nimPrev}% → ${Q1.nim}% (Q1FY26 → Q1FY27); yield on advances ${Q1.yieldOnAdvances}%`],
      ['Deposit growth', 'Lagging', `Deposits +${Q1.depYoY}% YoY vs loans +${Q1.advYoY}%; CD ratio ${Q1.cdRatio}%`],
      ['Tax shield from past losses', 'Ending', 'Current tax charged from FY26; effective rate ~11% heading to 25%'],
    ], source: 'Q1FY27 results (PSU Connect, Multibagg, 10-Jul-2026); AR FY26' } },
  ],
};

module.exports = { business, history, industry, tailwind };
