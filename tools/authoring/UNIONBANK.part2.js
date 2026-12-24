// Union Bank report, part 2: what the bank does, history and corporate actions, industry, tailwind test.
const X = require('./UNIONBANK.ctx');
const { C, SG, n0, n1, Q1, ISSUES } = X;
const QN = SG.quarterly.at(-1), Q0 = SG.quarterly[0];
const yoy = k => (QN[k] / Q0[k] - 1) * 100;

const business = {
  id: 'business', nav: 'What the bank does', kicker: 'The business', title: 'India\'s fifth-largest public-sector bank: 57% retail, farm and small-business loans, funded by 8,700 branches',
  blocks: [
    { p: `Union Bank of India (founded 1919 in Mumbai; nationalised 1969; Government of India 74.76%) is the fifth-largest public-sector bank. At Jun-2026 it had ₹${n0(Q1.grossAdvances)} cr of gross advances and ₹${n0(Q1.deposits)} cr of deposits (standalone), 8,700 branches, 8,758 ATMs, 28,629 business-correspondent points and 74,281 employees (Q1FY27 presentation). Since Apr-2020 it has included Andhra Bank (strong in Andhra Pradesh and Telangana) and Corporation Bank (Karnataka and the coast): 3,521 of its branches are in the south.` },
    { p: `The loan book is split between "RAM" (retail, agriculture and MSME: ${Q1.ramShareDomestic}% of domestic advances) and large corporates (₹${n0(Q1.largeCorporate)} cr, incl. ₹1.70 lakh cr to NBFCs and housing-finance companies and ₹1.11 lakh cr to infrastructure). Retail is mostly home loans (₹1.10 lakh cr). Farm loans are the weak spot: 7.5% of them are non-performing, against 0.9% in retail and 1.0% in large corporates.` },
    { pair: [
      { type: 'hbar', title: 'Corporate and MSME loans grew fastest', unit: 'Gross advances growth, Q1FY27 YoY (%)', x: ['Large corporate', 'MSME', 'Retail', 'Agriculture', 'Overseas'], series: [{ name: 'Growth', values: [yoy('largeCorporate'), yoy('msme'), yoy('retail'), yoy('agri'), yoy('overseas')].map(v => Math.round(v * 10) / 10), fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation p.6' },
      { type: 'hbar', title: 'Loan book at Jun-2026', unit: 'Gross advances (₹ crore)', x: ['Large corporate', 'Retail', 'Agriculture', 'MSME', 'Overseas', 'Others'], series: [{ name: 'Advances', values: [QN.largeCorporate, QN.retail, QN.agri, QN.msme, QN.overseas, QN.others], fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation p.6' },
    ] },
    { exhibit: { type: 'table', title: 'Group structure (consolidated in our model)', head: ['Entity', 'Stake', 'What it does'], wide: [2], rows: C.subsidiaries.rows, source: 'Q1FY27 presentation p.27' } },
    { callout: '**So what:** this is a large, plain-vanilla deposit-and-loan franchise. Its earnings depend on three things the bank only partly controls: the margin between loan yields and deposit costs, how much of the farm and small-business book goes bad, and how much it recovers from loans it wrote off years ago.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: three loss years, a three-bank merger, three QIPs, and a 74.76% Government stake',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'Event', 'Effect on the numbers'], wide: [1, 2], rows: [
      ['FY18-FY20', 'Losses as bad loans peaked (consolidated ₹-5,212 / -2,922 / -3,121 cr)', 'Book per share fell from ₹350 (FY17) to ₹99 (FY20): losses, and equity capital up from ₹687 cr to ₹3,423 cr (shares issued near the lows; Screener)'],
      ['1-Apr-2020', 'Andhra Bank and Corporation Bank amalgamated into Union Bank (Amalgamation Scheme 2020)', 'Shares 342.28 cr → 640.68 cr; Government 86.75% → 89.07%; balance sheet roughly doubled (FY21 total assets ₹10.8 lakh cr vs ₹5.6 lakh cr)'],
      ...ISSUES.map(x => [x.label.replace('QIP ', ''), `QIP: ${n1(x.newShares)} cr shares at ₹${x.price} (₹${n0(x.proceeds)} cr)`, x.date < '2022-01-01' ? 'Shares 640.68 → 683.47 cr; Government 89.07% → 83.49%' : x.date < '2024-01-01' ? 'Shares 683.47 → 741.24 cr; Government → ~77%' : 'Shares → 763.36 cr; Government 74.76%: minimum public shareholding met']),
      ['Jun-2025', 'Board approves up to ₹6,000 cr (equity up to ₹3,000 cr); Government cancels an Executive Director\'s appointment', 'No equity issued in FY26'],
      ['FY27', 'Board-approved capital plan ₹8,000 cr (equity ₹3,000 cr, AT1 ₹5,000 cr)', 'No equity issued by 30-Sep-2026; CET1 16.4% means it is not needed'],
    ], source: 'AR FY21 (shareholding pattern); AR FY22 (capital raised, CDRCF 21-May-2021); BSE QIP allotment filings 25-Aug-2023 and 26-Feb-2024; Free Press Journal (26-Jun-2025); Q1FY27 presentation p.18' } },
    { pair: [
      { type: 'line', title: 'Book value per share: rebuilt from ₹99 to ₹175 since FY20', unit: 'Book value per share, consolidated (₹)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'BVPS', ref: 'fin.bvps', fmt: 'n1' }], labels: 'ends', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Shares: doubled by the merger, +19% from three QIPs', unit: 'Shares outstanding (crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Shares', ref: 'fin.sharesOut', fmt: 'num' }], labels: 'all', source: 'Screener.in (profit ÷ EPS); filings' },
    ] },
    { callout: '**Why the share count matters for valuation:** the three QIPs happened inside our 2021-26 valuation window. Each was priced near or below book (₹33.82, ₹86.55, ₹135.65), so they barely moved book per share, but they changed market value. We therefore measure Union\'s own P/B history on a share-issue-neutral basis (proceeds added to value and to book before each issue). The difference is small (see Valuation).' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian banks in 2026: loans growing ~16-19%, deposits lagging, margins squeezed by rate cuts, and ECL ahead',
  blocks: [
    { p: 'By mid-2026 system credit was growing at roughly 16-19% a year (HSIE put it at "around 16-17%"; an analyst on Union\'s Q1 call at "18%, 19%"), faster than deposits. Repo-rate cuts in 2025-26 cut floating-rate loan yields before deposit costs adjusted, so margins fell across the sector in FY26; they began to recover in Q1FY27 as term deposits repriced. From 1-Apr-2027 banks move to expected-credit-loss (ECL) provisioning, which needs more provisions up front. PSU banks have rebuilt capital and asset quality since the 2018-20 crisis and now earn ROEs of ~13-18%, but they still trade near or below book.' },
    { exhibit: { type: 'table', title: 'Union Bank against the system (latest)', head: ['Metric', 'System / sector', 'Union Bank', 'Read-across'], wide: [3], rows: [
      ['Advances growth (YoY)', '~16-19%', `${Q1.advYoY}% (Q1FY27)`, 'Below the system: deposits are the constraint'],
      ['Deposit growth (YoY)', 'Below credit growth', `${Q1.depYoY}% (Q1FY27)`, 'Well below: bulk deposits deliberately run down'],
      ['CASA ratio', '–', `${Q1.casaRatio}%`, 'Up from 32.5% a year earlier'],
      ['NIM', '–', `${Q1.nim}% (Q1FY27)`, 'Up 16bp QoQ; FY26 2.70%'],
      ['Gross / net NPA', '–', `${Q1.gnpa}% / ${Q1.nnpa}%`, 'Cleaned up from 13.7% / 4.6% (Mar-2021)'],
      ['ROA', '–', `${Q1.roa}% (Q1FY27)`, 'Good for a PSU bank'],
    ], source: 'Q1FY27 press release and presentation; HSIE (16-Jul-2026); Q1FY27 call; AR FY21' } },
    { callout: '**So what:** Union is growing below the system on purpose (it is replacing costly bulk deposits with CASA and retail deposits), which protects margins but caps growth at ~12%. The sector question for 2027 is ECL; Union has already set aside about half of what it needs.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the sector tailwind reach Union? Credit demand yes; deposits and margins only partly',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches Union?', 'Evidence'], wide: [2], rows: [
      ['Strong credit demand (16-19% system growth)', 'Partly', `Gross advances +${Q1.advYoY}% YoY; ~₹1 lakh cr of corporate loans sanctioned but not disbursed (PL, Q1 call)`],
      ['Falling deposit costs after rate cuts', 'Yes', 'Cost of deposits 5.53% → 5.05% (Q1FY26 → Q1FY27)'],
      ['Clean balance sheets / low credit cost', 'Yes, mostly done', 'Net NPA 0.47%, PCR 95%; credit cost 0.23% FY26'],
      ['Recoveries from old write-offs', 'Yes, but fading', 'Recoveries ₹3,997 cr FY26; ₹743 cr in Q1FY27'],
      ['Government push on MSME credit (ECLGS)', 'Yes', '~₹10,000 cr disbursed of a ₹15,000 cr eligible pool (PL)'],
      ['Deposit growth', 'No', `Deposits +${Q1.depYoY}% YoY; CD ratio 86%`],
    ], source: 'Q1FY27 presentation and call; PL (16-Jul-2026)' } },
  ],
};

module.exports = { business, history, industry, tailwind };
