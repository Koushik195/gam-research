// Can Fin Homes report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./CANFINHOME.ctx');
const { C, SG, P, HFC, n0, n1, n2, pc, Q1, shortName, medOf } = X;
const QJ = SG.quarterly.find(q => q.q === 'Q1FY27'), AK = C.annualKpis;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A prime home-loan lender: salaried borrowers, small tickets, bank-like pricing',
  blocks: [
    { p: `Can Fin Homes is a deposit-taking housing-finance company registered with the National Housing Bank, founded in Bengaluru in 1987 and promoted by Canara Bank, which still owns 29.99%. It lends to individuals: in Jun-2026 its ₹${n0(Q1.aum)} cr book was ${n1(QJ.salaried / QJ.total * 100)}% salaried and professional borrowers and ${n1(QJ.senp / QJ.total * 100)}% self-employed; ${n1((QJ.salHl + QJ.senpHl) / QJ.total * 100)}% was plain home loans and the rest top-ups, loans against property, plots and renovation loans. Average housing tickets are ~₹27 lakh. It has 250 branches in 21 states, with its largest markets in the south (Karnataka, Telangana, Tamil Nadu), and sources 80% of loans through direct selling agents (DSAs).` },
    { p: 'It makes money on a thin spread. Loans yield 9.81% (Q1FY27); borrowing costs 6.98%; the 2.83% spread plus interest on equity gives a 3.8% net interest margin. Costs take ~0.8% of loans and loan losses ~0.1%, leaving a 2.3-2.6% return on assets. At ~7x leverage that is a 16-18% return on equity. Because nearly all loans are floating and reset quarterly, the margin moves with the repo rate within a quarter or two.' },
    { pair: [
      { type: 'hbar', title: 'Two-thirds of the book is salaried; 80% is plain home loans', unit: 'Share of loan book, Jun-2026 (%)', x: ['Salaried: home loans', 'Salaried: other loans', 'Self-employed: home loans', 'Self-employed: other loans'], series: [{ name: 'Share', values: [QJ.salHl, QJ.salaried - QJ.salHl, QJ.senpHl, QJ.senp - QJ.senpHl].map(v => Math.round(v / QJ.total * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation p35' },
      { type: 'stacked', title: 'Non-housing loans: 10% of the book in FY21, 28% in FY26', unit: 'Loan book at March (₹ \'000 crore)', x: SG.annual.map(a => a.fy), series: [{ name: 'Housing loans', values: SG.annual.map(a => Math.round(a.hl / 100) / 10), fmt: 'n1' }, { name: 'Non-housing loans', values: SG.annual.map(a => Math.round(a.nhl / 100) / 10), fmt: 'n1' }], source: 'Annual Report FY2025-26 p12' },
    ] },
    { callout: '**So what:** Can Fin is a utility-like mortgage lender. Its edge is cost: of funds (AAA, Canara group) and of operations (one branch-led process, ~1,350 staff). Its weakness is that the customer it serves (a salaried home buyer with a good credit score) is the customer every bank wants, and banks can undercut it whenever they choose.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Thirty-nine years, one promoter, no equity raised since 2015',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and corporate actions', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['1987', 'Incorporated in Bengaluru, promoted by Canara Bank', 'Canara group funding and brand ever since'],
      ['1989-1991', 'Listed (public issue of 36 lakh shares); loan book crossed ₹100 cr', '—'],
      ['2015', 'Rights issue', 'Last equity raised; growth since then funded by retained profit'],
      ['Oct-2017', 'Share split from ₹10 to ₹2 face value', '13.32 cr shares since; per-share history comparable'],
      ['Dec-2019', 'Loan book crossed ₹20,000 cr', '—'],
      ['FY22', 'Post-Covid boom: disbursements doubled to ₹8,276 cr; non-housing loans jumped to 19% of the book', 'AUM +21%; margin fell as funding costs bottomed'],
      ['FY24', 'Ambala branch fraud (₹39.67 cr, Sep-2021 to Jul-2023) found and 100% provided; Karnataka/Telangana stress', 'Other expenses ₹120 cr (₹48 cr in FY23); GNPA 0.55% → 0.82%'],
      ['FY25-FY26', '₹300 cr core-system replacement (Pennant LOS/LMS, AWS cloud, IBM integrator); ~67% of the book moved from annual to quarterly reset', 'Opex up; yield cut by repricing; FY26 one-time tax gains ₹59.5 cr'],
      ['Dec-2025', 'Profit crossed ₹1,000 cr for the year', '—'],
      ['Jul-2026', 'New loan systems live in all branches', 'Depreciation and running costs from FY27'],
    ], source: 'Q1FY27 presentation p3-4, p19; Annual Reports FY2023-24 and FY2025-26; Q4FY26 call' } },
  ],
};

const hfcRows = HFC.map(s => P[s]);
const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Housing finance: banks own prime, affordable lenders earn the margin, prime HFCs sit in between',
  blocks: [
    { p: 'Indian home loans are dominated by banks, which fund themselves with deposits and price prime salaried loans at or near the repo-linked floor. Housing-finance companies survive in three ways: (1) scale and a strong parent (LIC Housing, Bajaj Housing, PNB Housing), (2) higher-yield "affordable" lending to self-employed and informal-income borrowers in smaller towns (Aavas, Home First, Aptus, Aadhar), or (3) very low costs on a prime book (Can Fin). Mortgage penetration in India remains low against global benchmarks, so volume growth is not the constraint; price is.' },
    { exhibit: { type: 'table', title: `Listed housing-finance companies at the ${X.ASOF_TXT} close`, head: ['Company', 'Market cap (₹ cr)', 'Total assets FY26 (₹ cr)', 'ROA FY26', 'ROE FY26', 'P/B (x)', 'P/E (x)'], rows: [...hfcRows, P.CANFINHOME].map(p => [p.symbol === 'CANFINHOME' ? '**Can Fin Homes**' : shortName(p.symbol), n0(p.mcapCr), n0(p.assetsCr), `${n2(p.roa)}%`, `${n1(p.roe)}%`, n2(p.pb), p.pe ? n1(p.pe) : 'n.a.']), source: 'Screener.in (FY26 accounts; P/B on Screener\'s exact book value and the NSE close; P/E scaled to the close), GAM Research' } },
    { p: `Can Fin's FY26 ROA (${n2(P.CANFINHOME.roa)}%) is in the middle of the group: above LIC Housing and Bajaj Housing, below the affordable lenders, which earn 3.3-7.8% on assets by charging 2-4 percentage points more. Its ROE (${n1(P.CANFINHOME.roe)}%) is among the highest, because it runs more leverage than the affordable lenders. The market pays for growth and yield: the affordable lenders trade at 1.9-2.7x book; Can Fin at ${n2(P.CANFINHOME.pb)}x; LIC Housing, the closest model to Can Fin but bigger and slower, at ${n2(P.LICHSGFIN.pb)}x.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the housing tailwind reach Can Fin? Demand yes, growth only partly',
  blocks: [
    { verdicts: [
      ['Housing demand', 'Reaches it', 'Disbursements +23% in FY26 and +29% in Q1FY27; all six zones grew, Karnataka the slowest at +18%.', 'Demand is not the constraint.'],
      ['Falling rates (2025-26)', 'Mixed', 'Cost of borrowing −49bp in a year, but loan yield −28bp as quarterly resets passed cuts to borrowers.', 'Spread widened slightly (2.62% → 2.83%); no windfall.'],
      ['Bank competition for prime borrowers', 'Headwind', 'Run-down 4.40% of the book in Q1FY27 vs 3.5-3.8% in FY23-25; balance transfers out ~₹408 cr a quarter.', 'Cuts net growth to ~11% despite strong disbursements.'],
      ['Government schemes (PMAY-U 2.0)', 'Small plus', 'Interest-subsidy scheme marketed through branches.', 'Helps first-time buyers; not material to the numbers.'],
    ], head: ['Tailwind', 'Verdict', 'Evidence', 'So what'], title: 'Tailwind test', source: 'Q1FY27 presentation and call; Annual Report FY2025-26' },
    { callout: `**Verdict:** the sector tailwind lifts Can Fin's disbursements but not its book, because its borrowers are exactly the ones banks chase when rates fall. Growth of 13-14% needs disbursements to keep rising 20%+ a year, as the MD himself said on the Q1 call ("we will have to obviously push for constantly 20%-plus kind of a disbursement growth").` },
  ],
};

module.exports = { business, history, industry, tailwind };
