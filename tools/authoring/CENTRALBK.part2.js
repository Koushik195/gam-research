// Central Bank of India report, part 2: what the bank does, history and corporate actions, industry, tailwind test.
const X = require('./CENTRALBK.ctx');
const { AK, QK, Q1, n0, n1, PEERS, gov } = X;

const business = {
  id: 'business', nav: 'What the bank does', kicker: 'The business', title: 'What it does: a 115-year-old state bank that takes cheap rural and small-town deposits and lends to farmers, small firms, homebuyers and, again, corporates',
  blocks: [
    { p: `Founded in 1911 as "the first Swadeshi bank" (company), Central Bank of India runs 4,605 branches (35% rural, 30% semi-urban), 3,820 ATMs and ~13,900 business correspondents, plus a GIFT City unit opened in June 2026 (corporate presentation, 30-Sep-2026). Its business is simple: it raises deposits (₹4.79 lakh cr at Jun-26, ${QK.at(-1).casaRatio}% in current and savings accounts at a 4.60% average cost) and lends about three-quarters of them (₹3.54 lakh cr gross advances); most of the rest sits in government bonds.` },
    { exhibit: { type: 'table', title: 'The loan book at Jun-2026 (gross, ₹ crore)', head: ['Book', '₹ crore', 'Share', 'YoY', 'Gross / net NPA'], rows: [
      ['Retail (housing ₹59,946 cr, personal and gold, education, vehicle)', n0(105523), '29.8%', '+23.9%', '1.00% / 0.19%'],
      ['Agriculture (KCC, gold-backed agri, SHG)', n0(64274), '18.1%', '+21.1% (FY26 +17.6%)', '5.82% / 1.70%'],
      ['MSME', n0(71308), '20.1%', '+18.0%', '5.19% / 0.55%'],
      ['Corporate and others', n0(112770), '31.8%', '+46.5%', '0.65% / 0.08%'],
      ['Overseas (GIFT City IBU)', n0(473), '0.1%', 'new', '–'],
      ['**Total**', `**${n0(354348)}**`, '**100%**', '**+28.6%**', `**${QK.at(-1).gnpa}% / ${QK.at(-1).nnpa}%**`],
    ], source: 'Q1FY27 presentation p22, p27; Q1FY27 call (17-Jul-2026). Gold loans ₹36,000 cr across segments.' } },
    { p: 'Income: ~80% of revenue is interest (on loans ₹24,050 cr and on investments ₹10,210 cr in FY26). The rest is other income: fees and service charges (₹2,233 cr), treasury gains (₹1,162 cr) and "other receipts" (₹2,921 cr), which are mostly recoveries from loans written off in the bad years. Subsidiaries are tiny (Cent Bank Home Finance, 64.4%, ₹1,846 cr of assets; Centbank Financial Services, trusteeship); associates are Generali Central Life (25.27%) and Generali Central Insurance (24.91%), bought into in 2025 for ₹627 cr, and Indo Zambia Bank (20%).' },
    { callout: '**So what:** this is a plain-vanilla deposit-funded lender. Its edge is a cheap, sticky deposit base in small-town India (CASA ~47%, one of the highest among listed banks); its weakness is that agriculture and MSME loans, about 38% of the book, still run 5-6% gross NPAs.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: losses, PCA and repeated state capital to 2022; profits, a QIP and a government sell-down since',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['FY16-FY21', 'Six loss years as legacy NPAs were recognised (gross NPA 14.8% even at Mar-22)', 'Cumulative consolidated loss ~₹16,800 cr; book per share fell from ₹107 (FY15) to ₹38 (FY20) as losses and below-book issues to the government diluted it'],
      ['Jun-2017', 'RBI places the bank under Prompt Corrective Action ("high net NPA and negative RoA": net NPA 10.2%, RoA −0.8% at Mar-17)', 'Lending and branch expansion restricted; advances stagnated (net ₹1.68 lakh cr at Mar-22)'],
      ['FY17-FY22', 'Government recapitalisation every year (₹166-6,592 cr; ₹4,800 cr in Mar-2021, allotted in FY22)', 'Equity capital ₹1,902 cr (FY17) → ₹8,681 cr (FY22); government holding rose to 93.1%'],
      ['Sep-2022', 'RBI lifts PCA (communication of 20-Sep-2022), the last of the 2017 banks to exit', 'Growth resumes: net advances +19% a year FY22-FY26'],
      ['Q4FY25', 'QIP of ₹1,500 cr (37.0 cr shares, ~₹40.5 by our arithmetic)', 'Shares 868.1 cr → 905.1 cr (+4.3%); government 93.08% → 89.27%'],
      ['Jun-2025', 'Generali Central Life (25.27%) and Generali Central Insurance (24.91%) become associates (₹627 cr invested)', 'Bancassurance tie-up; associates\' share of profit small and volatile (−₹4 cr in Q1FY27)'],
      ['Q4FY26', 'Switch to the new tax regime: ₹632 cr one-time write-down of deferred tax assets', 'FY26 standalone profit ₹4,369 cr instead of ~₹5,000 cr; tax rate ~25% from FY27'],
      ['May-2026', `Government OFS: 4% + 4% green shoe at a ₹31 floor (8.6% below market)`, `Government 89.27% → ${gov}%; free float ~19%; no new shares`],
    ], source: 'Business Standard (14-Jun-2017); corporate presentation p5 (30-Sep-2026); Screener.in cash flow and shareholding; Q1FY27 presentation p9, p44; Business Today (22-May-2026)' } },
    { callout: '**What it means for valuation:** the P/B history before FY22 belongs to a different bank (losses, PCA, book collapsing), so under our turnaround rule the valuation window starts on 1-Apr-2022, after the first full profit year. Since then share count has risen only 4%.' },
  ],
};

const usable = PEERS.filter(p => !p.excluded);
const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: state banks are healthy and growing again, and trade near book; the small ones still carry government overhangs',
  blocks: [
    { p: 'Bank credit growth in India picked up from 14.6% in January 2026 to 17.65% in May 2026 (services +20.4%, industry +17.6%, gold loans +105%), per the RBI data in the bank\'s Q1 presentation. State-owned banks have repaired their balance sheets since the 2018-2022 clean-up: the table below shows most of them earning double-digit ROE on FY26 and trading at 0.7-1.6x book. They differ in size, franchise and how much the government still owns: several of the smaller ones, Central Bank among them, are still above the 75% maximum government holding and are being sold down.' },
    { exhibit: { type: 'table', title: `PSU banks at the ${X.ASOF_TXT} close (trailing P/B on the last published book)`, head: ['Bank', 'P/B (x)', 'Median since Apr-2022', 'vs median', 'ROE FY26', 'In the set?'], wide: [5], rows: PEERS.map(p => [p.sym === 'CENTRALBK' ? '**Central Bank of India**' : p.name, X.n2(p.pb), X.n2(p.med22), X.pc1(p.mv22), `${n1(p.roe)}%`, p.excluded ? `No: ${p.excluded}` : 'Yes']), source: 'SBIN.psuset.js (Screener book-value series, exact NSE closes); ROE = FY26 net profit ÷ average equity (Screener)' } },
    { callout: `**So what:** on Screener book Central Bank trades at ${X.n2(X.trailPbNow)}x, below the PSU median of ${X.n2(X.PS.med(usable.map(p => p.pb)))}x despite a similar ROE; the discount is about its history, its agri/MSME book and the shares the government still has to sell.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: credit growth reaches Central Bank, but mostly through low-yield corporate loans',
  blocks: [
    { exhibit: { type: 'table', title: 'Does the sector tailwind reach this bank?', head: ['Tailwind', 'Reaches CBI?', 'Evidence'], wide: [2], rows: [
      ['System credit growth ~15-18%', 'Yes', `Advances +28.6% YoY in Q1FY27, above the system; guidance 14-16% for FY27`],
      ['Gold loans boom (+105% system)', 'Yes', 'Gold loan book ₹36,000 cr; dedicated gold-loan division set up (Q1 call)'],
      ['Lower rates cut deposit costs', 'Partly', 'Cost of deposits 4.60% (−33bp YoY), but yield on advances −69bp: NIM 3.06% vs 3.16%'],
      ['Clean balance sheets, low credit costs', 'Yes', 'Credit cost 0.40% annualised in Q1FY27; slippage 0.29%'],
      ['Re-rating of PSU banks', 'Not yet', `${X.n2(X.trailPbNow)}x book vs ${X.n2(X.own.medTrail)}x median since Apr-2021; the set trades ${X.pc1(X.set22.move)} vs its own median since Apr-2022`],
    ], source: 'Q1FY27 presentation and call; SBIN.psuset.js' } },
    { callout: '**Verdict:** the growth tailwind reaches the bank, the margin tailwind does not. Most of the extra growth is corporate lending at thin spreads (+46.5%), so NII grows slower than loans.' },
  ],
};

module.exports = { business, history, industry, tailwind };
