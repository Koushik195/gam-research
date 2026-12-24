// IDFC First Bank report, part 2: what the bank does, history and corporate actions, industry, tailwind test.
const X = require('./IDFCFIRSTB.ctx');
const { C, D, SG, n0, n1, pc, Q1, K26 } = X;

const QN = SG.quarterly.find(q => q.q === 'Q1FY27'), QO = SG.quarterly.find(q => q.q === 'Q1FY26');
const LM = C.loanMix.jun26;
const lineRows = [
  ['mortgage', 'Home loans and loans against property; prime home loans added recently'],
  ['vehicle', 'Two-wheeler, car, used-car and commercial-vehicle loans through dealers'],
  ['consumer', 'Salaried personal loans, consumer-durable and digital loans, small-business and professional loans'],
  ['card', 'Credit cards (4.8 mn+ cards in force), launched in FY22'],
  ['otherRetail', 'Gold, education and other retail loans; gold +103% YoY'],
  ['rural', 'Kisan credit cards, tractor, agri and microfinance (₹6,698 cr) loans'],
  ['msme', 'Property-backed working capital (business banking), CV/CE finance, term loans to small firms'],
  ['wholesale', 'Corporate loans (76% rated A or better), financial institutions, credit substitutes; infrastructure only ₹1,950 cr'],
];

const business = {
  id: 'business', nav: 'What IDFC First does', kicker: 'Company', title: 'A retail lender with a bank licence: high-yield loans to the self-employed, funded by fast-growing savings deposits',
  blocks: [
    { p: `IDFC First Bank lends mainly to individuals and small businesses: salaried and self-employed borrowers who want a two-wheeler, a consumer durable, a personal loan, a loan against their shop or home, or working capital. That business was built by Capital First (2010-2018), an NBFC that borrowed at ~10-13% and lent at ~18-20% using cash-flow scorecards. Its 2018 merger with IDFC Bank gave it a banking licence and cheaper deposits, but also IDFC's legacy infrastructure and corporate loans and expensive bonds. Seven years later the bank has ${n0(Q1.loans)} cr of loans (Jun-2026), ${n0(Q1.deposits)} cr of deposits, 1,155 branches and ~39 mn customers. In FY26 it earned ₹${n0(K26.interestIncome)} cr of interest and ₹${n0(K26.feeOtherIncome)} cr of fees; it spent ₹${n0(K26.opex)} cr on costs and ₹${n0(K26.provisions)} cr on provisions.` },
    { p: `Retail, rural and MSME ("RAM") loans are 79% of the book; wholesale (corporate) loans 21%, down from 86% of IDFC Bank's book before the merger. The bank's average loan yield is ~13% and its net interest margin ~5.8-6.0% (Q1FY27: ${Q1.nim}%), high for an Indian bank because it still lends a lot to the self-employed and unsecured. The other side of that is cost: the bank is still building branches, a deposit franchise, credit cards and wealth management, and its cost-to-income ratio (${Q1.costToIncomeExTrading}% in Q1FY27, excluding trading gains) is high even by its own targets (the lending businesses alone are at 52.7% and aim for ~50%). Management says the lending business earns a "healthy" ROA and the deposit, card and other new businesses still lose money on its internal transfer pricing.` },
    { exhibit: { type: 'table', title: 'Eight lending lines: size and growth (Jun-2026)', head: ['Business', 'Loans (₹ cr)', 'YoY growth', 'Share', 'What it is'], wide: [4], rows: [
      ...lineRows.map(([k, what]) => [SG.lines.find(l => l.key === k).name, n0(QN[k]), pc((QN[k] / QO[k] - 1) * 100), `${n1(QN[k] / QN.total * 100)}%`, what]),
      { hl: true, cells: ['**Total loan assets**', `**${n0(QN.total)}**`, `**${pc((QN.total / QO.total - 1) * 100)}**`, '**100%**', 'Incl. credit substitutes of ₹7,537 cr'] },
    ], source: 'Q1FY27 deck p29-31' } },
    { pair: [
      { type: 'stacked', title: 'Mix: consumer, vehicle and wholesale growing fastest', unit: 'Loans by business (₹ \'000 crore)', x: SG.quarterly.map(q => q.q), series: [
        { name: 'Mortgages', values: SG.quarterly.map(q => Math.round(q.mortgage / 100) / 10), fmt: 'n1' },
        { name: 'Vehicle + consumer + cards + other retail', values: SG.quarterly.map(q => Math.round((q.vehicle + q.consumer + q.card + q.otherRetail) / 100) / 10), fmt: 'n1' },
        { name: 'Rural + MSME', values: SG.quarterly.map(q => Math.round((q.rural + q.msme) / 100) / 10), fmt: 'n1' },
        { name: 'Wholesale', values: SG.quarterly.map(q => Math.round(q.wholesale / 100) / 10), fmt: 'n1', color: '#7a5c99' },
      ], minLabel: 20, source: 'Q1FY27 deck p31' },
      { type: 'column', title: 'Deposits: CASA now half of the total', unit: 'Deposits and borrowings, Jun-2026 (₹ \'000 crore)', x: ['CASA', 'Term deposits', 'Certificates of deposit', 'Borrowings'], series: [{ name: 'Amount', values: [Q1.casa, 140913, 12486, 33473].map(v => Math.round(v / 100) / 10), fmt: 'n1' }], labels: 'all', source: 'Q1FY27 deck p19 (borrowings excl. money-market)' },
    ] },
    { callout: '**Why this matters:** IDFC First is a high-margin, high-cost retail bank. Its profits depend on three things moving together: loan growth of ~20%, credit cost staying near 1.5-2% on a book that is ~22% consumer loans and cards plus 2% microfinance, and costs growing much slower than income as the branch and deposit investments mature. The first two are proven; the third is the bet.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'A merger, two loss years, a holding-company merger, two equity issues and a fraud',
  blocks: [
    { p: 'The bank has changed shape several times since 2018, and each change moved the per-share numbers. We list them because they explain why simple comparisons (ROE in FY24 vs FY26, or book per share over time) mislead.' },
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Source'], wide: [1], rows: C.history.map(([w, e, s]) => [w, e, s]), source: 'Company presentations; Business Standard / Business Today (dated in company.json)' } },
    { callout: `**So what:** shares in issue rose from 622 cr (Mar-22) to 861 cr (Jun-26), partly from the IDFC Ltd merger and partly from issues above book (the 2025 CCPS at ₹60 vs ~₹52 book). Book per share still rose ~80% since Mar-2021 (₹31.4 to ₹${Q1.bvps}), but ROE was 10-11% at best (FY23-FY24). The ₹646 cr fraud charge in Q4FY26 is a one-off in the numbers; what it says about controls is discussed under governance.` },
  ],
};

const IN = D.industry;
const industry = {
  id: 'industry', nav: 'Industry: Indian banking', kicker: 'Industry', title: 'Industry: credit has tripled in ten years, deposits are the scarce resource, and large banks have de-rated',
  blocks: [
    { p: `Indian bank credit has roughly tripled in ten years to ~₹215 lakh crore (May-2026) against system deposits of ~₹253 lakh crore (Mar-2026), so deposits, not loan demand, decide how fast a bank can lend. IDFC First spent 2019-2022 building deposits (loan growth ~6% a year, retail deposits ~72% a year) and now has loans of ₹3.05 lakh cr against deposits of ₹3.12 lakh cr, so it can grow loans ~20%. Microfinance went through a severe cycle in FY25-FY26 (over-lending, then defaults); IDFC First cut its MFI book by half. The RBI's move to expected-credit-loss provisioning is the next accounting change; the repo rate is 5.25%.` },
    { exhibit: { type: 'table', title: 'What drives a mid-size private bank\'s returns', head: ['Driver', 'State at 30-Sep-2026', 'For IDFC First'], wide: [1, 2], rows: [
      ['Loan demand', 'Healthy in retail, MSME and corporate (bank-system credit ~3x in ten years)', 'Positive: ~20% growth guided'],
      ['Deposit competition', 'Intense; savings-rate cuts possible', 'Positive: CASA 50.8%, cost of funds falling'],
      ['Unsecured retail and MFI credit', 'MFI cycle easing; personal-loan and card stress watched by the RBI', 'Mixed: MFI book stabilising; consumer loans and cards ~22% of loans'],
      ['Interest rates', 'Repo 5.25%; no cut assumed by management', 'Neutral: liabilities reprice slower than its fixed-rate retail loans'],
      ['Regulation (ECL, risk weights)', 'ECL final rules issued (management: capital impact "quite neutral")', 'Manageable per management; capital-heavy growth'],
      ['Valuations', 'Large banks 15-37% below five-year P/B medians; mid-size old private banks 30-50% above', 'IDFC First in between: −4% vs its own median'],
    ], source: 'Q1FY27 deck p11, p22; Q1FY27 call; FEDERALBNK.bankset.js (P/B moves); GAM Research' } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach IDFC First?', title: 'Tailwind test: the deposit and retail-credit trends reach IDFC First; the re-rating of its peers has not',
  blocks: [
    { exhibit: { type: 'table', title: 'Sector tailwinds and whether they reach IDFC First\'s returns', head: ['Tailwind', 'Reaches IDFC First?', 'Evidence'], wide: [2], rows: [
      ['Digital savings-account growth', 'Yes', 'CASA deposits +24.6% YoY; average CASA +27.8%; app rated 4.9; cost of funds down 46bp YoY'],
      ['Retail credit growth', 'Yes', 'Retail loans +21.5% YoY; consumer +27%, vehicle +26%, gold +103%'],
      ['MFI normalisation', 'Partly', 'MFI book stable at ₹6.7k cr; slippages down 30% YoY; but the book is now too small to lift margins much'],
      ['Corporate credit revival', 'Yes, at lower margin', 'Wholesale +30% YoY; lower NIM, lower credit cost (management)'],
      ['Mid-size private-bank re-rating', 'No', `IDFC First trades ${X.pc1(X.ownTrail.moveTrail)} vs its own median P/B while Federal, Karur Vysya and City Union trade 32-52% above theirs`],
    ], source: 'Q1FY27 deck p15, p31, p42; Q1FY27 call; FEDERALBNK.bankset.js' } },
    { callout: '**Verdict:** the operating tailwinds reach the bank: deposits and retail loans are growing ~20%. The valuation tailwind has not: the market re-rated banks that already earn 1.2-2% ROA, and is waiting for IDFC First to show its ~1% is the start of a climb, not a peak. That is why we flag the sector factor in our target.' },
  ],
};

module.exports = { business, history, industry, tailwind };
