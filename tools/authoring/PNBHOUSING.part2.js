// PNB Housing Finance report, part 2: what the company does, history and corporate actions (Carlyle, SEBI, rights
// issue, Carlyle's exit, the CEO change), industry, tailwind test.
const X = require('./PNBHOUSING.ctx');
const { C, Q1, n0, n1, pc, MU, price } = X;
const CA = C.corporateActions;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A retail mortgage lender with a deposit franchise, rebuilding toward smaller towns and lower incomes',
  blocks: [
    { p: `PNB Housing Finance (PNBHF) lends to individuals to buy or build homes (individual housing loans, 67% of retail loans at Jun-26) and against property they already own (non-housing loans, 33%). Its loan book was ₹${n0(Q1.loanAsset)} cr at Jun-2026, 99.5% retail; 59% of retail borrowers are salaried. Average ticket sizes are ₹29 lakh (home loans) and ₹27 lakh (non-housing). It serves about 3.87 lakh live loan accounts from 404 branches: 82 Prime, 89 Emerging Markets and 232 Affordable. 62% of Q1FY27 disbursements came through direct selling agents (DSAs), 38% in-house. Maharashtra (18.8%), Tamil Nadu (12.2%) and Delhi NCR (11.3%) are its largest states.` },
    { p: 'It has three retail segments. **Prime** (₹52,780 cr, 59% of retail): salaried and self-employed borrowers in large cities, competing head-on with banks; incremental yield 9.0%. **Emerging Markets** (₹27,676 cr, 31%): tier-2/3 towns, yield 9.3%. **Affordable**, branded "Roshni" (₹8,556 cr, 10%): first-time, often informal-income borrowers, yield 11.9%, growing 49% a year. A small **corporate** (construction-finance) book (₹493 cr) was restarted in Q4FY26 and is to stay under ~3% of loans in FY27. Unusually for an HFC, it takes **public deposits** (₹18,055 cr, about a quarter of borrowings), a stable funding source most peers lack.' },
    { exhibit: { type: 'table', title: 'Retail loan asset by segment (₹ crore)', head: ['Segment', 'Mar-25', 'Jun-25', 'Mar-26', 'Jun-26', 'YoY', 'Incremental yield Q1FY27', 'Branches'], rows: C.segments.rows.filter(r => r.key !== 'corporate').map(r => [r.name, n0(r.Mar25), n0(r.Jun25), n0(r.Mar26), n0(r.Jun26), pc((r.Jun26 / r.Jun25 - 1) * 100), `${r.incYieldQ1}%`, String(r.branchesJun26)]), source: 'Q1FY27 presentation p12, p13 (branch counts); Q4FY26 presentation p13 (Mar-25 restated)' } },
    { callout: '**So what:** PNBHF is a prime mortgage lender trying to become a higher-yield, smaller-town lender. That is the right direction for margins (Affordable earns ~2.9 points more than Prime), but the higher-yield books are young: Affordable was ₹1,790 cr two years ago. Its credit quality is untested at scale.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Ten turbulent years: a corporate-loan hangover, a blocked Carlyle deal, a rights issue, an investor exit and a CEO exit',
  blocks: [
    { p: 'PNBHF was set up by Punjab National Bank in 1988 and listed in Nov-2016, with Carlyle (through Quality Investment Holdings) as its largest shareholder alongside PNB. It grew fast in 2016-18, including a large book of construction loans to developers. The 2018 NBFC funding crisis hit it hard: the stock fell from ~₹1,360 (Jun-2017 high) to under ₹200 at the Mar-2020 low, the loan book shrank from ₹67,589 cr (FY20) to ₹56,889 cr (FY22) and gross NPA reached 8.1% (Mar-22), mostly corporate loans.' },
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'What happened', 'Source'], wide: [1], rows: CA.map(a => [a.when, a.what, a.src]), source: 'Company presentations and call transcripts as cited; Screener.in' } },
    { h: 'The Carlyle deal that SEBI litigation stopped (2021)' },
    { p: 'On 31-May-2021 the board approved a ₹4,000 cr preferential issue at ₹390 a share (SEBI floor price ₹385), 80% from Carlyle (Pluto Investments), the rest from Ares SSG, General Atlantic and Aditya Puri\'s family vehicle; Carlyle\'s stake would have risen sharply. The stock nearly doubled within a week. The issue was challenged and taken to SEBI and the Securities Appellate Tribunal; in Aug-2021 the company described it as "sub judice before the Honorable SAT". On 14-Oct-2021 the board "decided not to proceed", citing the risk of "protracted legal proceedings"; it withdrew its SAT appeal, and the Supreme Court dismissed SEBI\'s appeal on 20-Oct-2021 as infructuous (the company\'s wording). The episode left the balance sheet under-capitalised for another 18 months and the stock fell back. We cite only the company\'s descriptions; the legal arguments were not tested to a final order.' },
    { h: 'The rights issue (filed 2022, completed 2023) and Carlyle\'s exit (2024-25)' },
    { p: `The draft letter of offer for a rights issue went to SEBI on 30-Nov-2022. The ₹2,493.76 cr issue closed ~1.21x subscribed and was completed in May-2023; PNB, Carlyle, Ares SSG and General Atlantic all took up their rights. Shares rose from 16.89 cr to 25.95 cr, an implied price of ~₹275, a discount to the ~₹500 market price; the stock went ex-rights in the week to 17-Mar-2023 (it fell to ₹421, close to the ₹423 theoretical ex-rights price). Book value per share fell from ₹652 to ~₹518 (company, provisional). Our valuation history neutralises the issue: for dates before it we add the ₹2,494 cr to market value (and to book where the forward book is pre-issue); the median moves only from ${n1(MU.FMR.median)}x to ${n1(MU.HPB.med)}x.` },
    { p: 'Carlyle then sold down. Quality Investment Holdings appears among the top-ten shareholders in the Mar-2024 and Mar-2025 presentations but not in the Jun-2025 list; foreign institutions\' holding fell from 25.0% (Mar-24) to 16.8% (Jun-26) while domestic institutions rose from 6.9% to 45.7%. We did not verify the individual block trades (dates, sizes, prices) and record that as a data gap. The supply overhang that weighed on the stock in 2024-25 is gone.' },
    { h: 'The CEO change (2025)' },
    { p: 'MD & CEO Girish Kousgi, who led much of the clean-up, resigned on 31-Jul-2025 "to pursue new career opportunities", serving until 28-Oct-2025. The stock fell from ₹1,010 to ₹808 in that week. On the 4-Aug-2025 investor call a minority shareholder said the board "had no plan in place to manage the news"; the board said its nomination committee had begun a search and that Executive Director Jatul Anand would lead in the interim. Ajai Kumar Shukla took over as MD & CEO in Dec-2025 and has kept the strategy (Affordable and Emerging growth), adding construction finance and micro-housing.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Housing finance: structural demand, but banks set the price of prime loans',
  blocks: [
    { p: 'Indian home-loan demand rests on urbanisation, rising incomes and smaller households, plus government support for affordable housing (PMAY subsidies; PNBHF facilitated 5,000 subsidies in FY26). Banks, funded by deposits, hold the larger share and dominate prime salaried loans; HFCs win where underwriting is harder (self-employed, informal income, smaller towns) and charge more for it. The RBI cut the repo rate by 125bp in 2025 and held it at 5.25% through Q1FY27; banks passed the cuts on quickly, so HFCs lost borrowers to balance transfers (BT) in prime. PNBHF\'s CEO also flagged in Aug-2026 higher crude prices and West Asia tensions as risks to growth and asset quality.' },
    { callout: '**So what:** in prime, an HFC is a price-taker with a funding-cost handicap of ~50-100bp versus large banks. Returns in housing finance come from mix (affordable, self-employed, small-town), cost discipline and credit. That is exactly the pivot PNBHF is attempting; LIC Housing (prime-heavy) trades at 0.7x book, the affordable specialists at 1.9-2.7x.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the housing tailwind reach PNB Housing? Partly: volume yes, margin no',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches PNBHF?', 'Evidence'], wide: [2], rows: [
      ['Home-loan demand in tier-2/3 towns', 'Yes', 'Emerging Markets +22% YoY, Affordable +49% (Jun-26); 35 branches added in Q4FY26'],
      ['Lower interest rates', 'No (mixed)', 'Yield fell 51bp in a year vs cost of borrowing −40bp; NIM 3.74% → 3.50%; run-off (repayments and balance transfers) ~17% of the book a year, down from 19-20%'],
      ['Better credit (formalisation, bureau data)', 'Yes', 'GNPA 0.95%; 87% of new loans to borrowers with bureau score >700; collection efficiency ~99%'],
      ['AAA ratings for large HFCs', 'Yes, partly', 'Upgraded to AAA by some agencies; two upgrades still awaited; incremental cost 7.41% in Q1FY27'],
      ['Affordable-housing policy support', 'Yes', 'PMAY subsidies; Roshni branches 232; micro-housing loans from Q2FY27'],
    ], source: 'Q1FY27 presentation and call; Q4FY26 call; GAM Research' } },
    { callout: `**Verdict:** the tailwind delivers growth, not margin. PNBHF can grow its book 15-20% a year, but rate cuts and bank competition took ~25bp off NIM in a year, and the high-yield segments that offset it are the least tested. At ₹${n0(price)} the market is pricing the tailwind as if it reached returns.` },
  ],
};

module.exports = { business, history, industry, tailwind };
