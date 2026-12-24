// Bank of India report, part 2: what the bank does, history and corporate actions, industry, tailwind test.
const X = require('./BANKINDIA.ctx');
const { C, SG, A, fin, n0, n1, pc, Q1, AK, ISSUES } = X;
const LB = SG.loanBookQ1FY27;

const business = {
  id: 'business', nav: 'What the bank does', kicker: 'The business', title: 'A government-owned universal bank: 58% retail, farm and small-business loans at home, a 15% overseas book',
  blocks: [
    { p: `Bank of India is a nationalised bank, governed by the Banking Companies (Acquisition and Transfer of Undertakings) Act, 1970; the Government of India owns 73.38%. At Jun-2026 it had ₹${n0(Q1.grossAdvances)} cr of gross advances and ₹${n0(Q1.deposits)} cr of deposits (global, standalone), 5,510 branches in India, 21 overseas branches and 46 foreign offices in 14 countries (Q1FY27 presentation). Domestic deposits were ₹${n0(Q1.depDomestic)} cr, of which CASA (current and savings accounts) was ${Q1.casaRatio}%.` },
    { p: `At home the bank lends mainly to "RAM" (retail, agriculture and MSME, 58.3% of domestic advances): retail ₹${n0(Q1.retail)} cr (home loans ₹81,213 cr, vehicle ₹25,296 cr, mortgage ₹16,280 cr, personal ₹13,068 cr), agriculture ₹${n0(Q1.agri)} cr and MSME ₹${n0(Q1.msme)} cr. Corporate and other lending is ₹2,81,000 cr, of which NBFCs ₹1,00,722 cr (96% rated AA or better). Overseas advances of ₹${n0(Q1.advOverseas)} cr are a third trade finance (thin margins), the rest local lending and India-linked loans. 66% of standard domestic advances are priced off the repo rate (EBLR), 25% off the bank's MCLR.` },
    { pair: [
      { type: 'hbar', title: 'Where the growth is: Q1FY27 year-on-year', unit: 'Growth in gross advances by business (%)', x: LB.growthYoY.map(r => r[0]), series: [{ name: 'Growth', values: LB.growthYoY.map(r => r[1]), fmt: 'pct' }], labels: 'all', source: LB.src },
      { type: 'hbar', title: 'Corporate is still the largest book', unit: 'Gross advances at Jun-2026 (₹ crore)', x: LB.booksCr.map(r => r[0]), series: [{ name: 'Advances', values: LB.booksCr.map(r => r[1]), fmt: 'num' }], labels: 'all', source: LB.src },
    ] },
    { exhibit: { type: 'table', title: 'Group structure (consolidated in our model)', head: ['Entity', 'Stake', 'What it does', 'Q1FY27 / latest'], wide: [2, 3], rows: [
      ['Bank of India', 'Parent', 'Universal bank, India and 14 countries', `Standalone PAT ₹${n0(Q1.pat)} cr in Q1FY27`],
      ['Bank of India Investment Managers / Trustee Services', '100%', 'Mutual fund asset manager and trustee', 'Net worth ₹236 cr (BOI share)'],
      ['BOI Merchant Bankers; BOI Services', '100%', 'Merchant banking; depository participant', 'Net worth ₹66 cr'],
      ['Overseas subsidiaries (New Zealand, Tanzania, Uganda, PT Bank of India Indonesia)', 'Subsidiaries', 'Banking', 'Net profit ₹44 cr in Q1FY27'],
      ['Indo-Zambia Bank', 'Associate', 'Banking (Zambia)', 'Net profit ₹154 cr in Q1FY27'],
      ['Star Union Dai-ichi Life', '27.48%', 'Life insurer (joint venture)', 'Net worth ₹521 cr (BOI share)'],
      ['Madhya Pradesh Grameen Bank; STCI Finance; ASREC', '35.0%; 29.96%; 27.30%', 'Regional rural bank; NBFC; asset reconstruction', 'Associates, equity-accounted'],
    ], source: 'Q1FY27 presentation p.32-33 (24-Jul-2026)' } },
    { callout: '**So what:** this is a large, plain-vanilla government bank. Its edge is reach (branches in small towns, priority-sector lending above every regulatory target) and a stable government-backed deposit base; its handicaps are thin margins, a large repo-linked book and a sizeable low-yield overseas book. The subsidiaries are small: they add little value beyond book.' },
  ],
};

const iss = ISSUES.map(x => [x.date.split('-').reverse().join('-').replace(/-(\d{2})-/, (_, m) => `-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-`), `${x.what}: ${n1(x.shares)} cr shares at ₹${x.price} (₹${n0(x.cr)} cr)`]);
const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: five loss years, ₹40,000 cr of new equity since FY16, then five years of recovery',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'Event', 'Effect on the numbers'], wide: [1, 2], rows: [
      ['FY16-FY20', 'Losses every year (₹1,492-6,276 cr); ₹32,000 cr of new equity, mostly from the government (Screener cash flow)', 'Share count 82 cr (FY16) → 328 cr (FY20): book per share and EPS reset many times'],
      [iss[0][0], `${iss[0][1]}; money received 31-Mar-2021`, 'Counted in CET1 at Mar-2021; shares +13%'],
      [iss[1][0], iss[1][1], 'Government stake to 81.41%; shares 410 cr; issued well below book (~₹150 a share at Mar-2021): diluted book per share'],
      [iss[2][0], `${iss[2][1]}; 4.1x subscribed`, 'Government stake 81.41% → 73.38%, meeting the 25% public-shareholding rule; shares 455 cr (+10.9%); issued below book'],
      ['FY24-FY26', 'NPA clean-up: GNPA 4.98% → 1.98%; provision coverage ~90-94%', 'Provisions fall to ₹3,103 cr; record profit'],
      ['Jul-2026', 'Board approves AT1 (₹2,500 cr) and Tier II (₹5,000 cr) bonds for FY27', 'Debt capital: no new shares'],
    ], source: 'Annual Report FY22 p.107-110; Q2FY22 presentation; QIP allotment notice (11-Dec-2023, Free Press Journal); Q4 and Q1FY27 presentations; Screener.in' } },
    { pair: [
      { type: 'line', title: 'Book value per share: flat for a decade, now compounding ~10% a year', unit: 'Book value per share, consolidated (₹; incl. revaluation reserves)', x: 'fin.labels', from: 'FY16', to: 'FY29E', series: [{ name: 'BVPS', ref: 'fin.bvps', fmt: 'n1' }], labels: 'ends', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Shares outstanding: 328 cr → 455 cr since FY20; flat in our forecast', unit: 'Shares (crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Shares', ref: 'fin.sharesOut', fmt: 'num' }], labels: 'all', min: 0, source: 'Screener.in; GAM estimates' },
    ] },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian banking in FY26: credit +16%, rates cut 125bp, margins squeezed, asset quality at record lows',
  blocks: [
    { p: 'In FY26 non-food bank credit grew 15.9% (10.9% in FY25) to ₹212.9 lakh crore, while deposits were harder to raise for most of the year; the credit-deposit ratio stayed above 80%. The RBI cut the repo rate by a cumulative 125bp in 2025 (6.50% to 5.25%) and the cash reserve ratio by 100bp to 3%. Loans linked to the repo rate re-priced at once, term deposits only with a lag, so margins were compressed. Asset quality hit a record: system gross NPA 2.15% and net NPA 0.5% at Sep-2025. Public-sector banks\' capital adequacy was 16.6% at Mar-2026 (Bank of India Annual Report FY26, MD&A).' },
    { exhibit: { type: 'table', title: 'Bank of India vs the system, FY26', head: ['Metric', 'System / PSBs', 'Bank of India', 'Read-across'], wide: [3], rows: [
      ['Credit growth', '15.9% (non-food)', `${n1(AK[5].grossAdvances / AK[4].grossAdvances * 100 - 100)}% (gross, global)`, 'In line'],
      ['Gross NPA', '2.15% (Sep-2025, all banks)', '1.98% (Mar-2026)', 'Slightly better'],
      ['CRAR', '16.6% (PSBs, Mar-2026)', '18.01% (Mar-2026)', 'Better capitalised than the PSB average'],
      ['Repo-linked share of loans', 'n.a.', '66% of standard domestic advances', 'More exposed to rate cuts than most (Systematix: highest in its coverage)'],
    ], source: 'Bank of India Annual Report FY26 MD&A (via indiainfoline.com); Q4FY26 and Q1FY27 presentations; Systematix via Business Today (7-Jul-2026)' } },
    { callout: '**So what:** the sector tailwind of FY22-FY26 (falling bad loans, rising rates, then fast credit growth) is ending for banks like Bank of India: rate cuts hit its repo-linked book first, bad-loan recoveries can only fall from here, and deposits are the binding constraint on growth.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the sector tailwind reach Bank of India? Credit growth yes; margins and fee growth no',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches Bank of India?', 'Evidence'], wide: [2], rows: [
      ['Credit growth of 15-16%', 'Yes', `Gross advances +${Q1.advYoY}% YoY in Q1FY27; guidance 15-16% for FY27`],
      ['Benign credit cycle', 'Yes', `Slippage ratio 0.24% in Q1FY27; SMA 0.52%; GNPA 1.81%`],
      ['Falling deposit costs after the 2025 rate cuts', 'Slowly', 'Cost of deposits 4.85% → 4.69% (Q1FY26 → Q1FY27), but yield on advances fell faster (8.01% → 7.46%)'],
      ['Shift to retail and fee income', 'Partly', 'Retail +20.6% YoY, but commission income flat YoY in Q1 (₹404 cr); personal loans +3% after guardrails'],
      ['Government support for MSMEs (ECLGS-5)', 'Yes', '₹6,000 cr sanctioned, ₹4,600 cr disbursed by Q1 (management)'],
      ['Foreign investors returning to PSU banks', 'Yes', 'FII holding 3.53% (Jun-2025) → 6.87% (Jun-2026)'],
    ], source: 'Q1FY27 presentation and call (24-Jul-2026); Screener.in shareholding' } },
  ],
};

module.exports = { business, history, industry, tailwind };
