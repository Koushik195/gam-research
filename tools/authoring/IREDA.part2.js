// IREDA report, part 2: the business and its history. Industry and the tailwind test are in part2b.
const X = require('./IREDA.ctx');
const { C, SG, n0, n1, Q1, MT } = X;
const J = MT['Jun-26'], J0 = MT['Jun-25'];
const big = SG.mix.filter(r => r[4] >= 1900).sort((a, c) => c[4] - a[4]);
const what = {
  'Solar': 'Utility-scale solar parks and developers\' projects; also PM-KUSUM (farm pumps) and rooftop aggregators',
  'State utilities (gencos, discoms)': 'Loans to state generation companies and distribution companies, often short-term, backed by state support',
  'Wind': 'Wind farms; the oldest part of the book',
  'RE equipment manufacturing': 'Solar module, cell and wafer plants; battery cells; the fastest-growing segment',
  'Hydro': 'Small and large hydro, incl. pumped storage',
  'Ethanol': 'Grain and cane ethanol distilleries under the blending programme',
  'Hybrid (solar + wind)': 'Hybrid and round-the-clock projects',
  'Smart meters': 'Metering service providers under the discom reform scheme',
};
const FL = SG.fy26Flows.rows.filter(r => !/^  /.test(r[0])).sort((a, c) => c[1] - a[1]);

const business = {
  id: 'business', nav: 'What IREDA does', kicker: 'The business', title: 'What IREDA does: lends to India\'s green-power build-out, ₹95,000 cr and counting',
  blocks: [
    { p: `IREDA was set up in 1987 under the Ministry of New and Renewable Energy (MNRE) to finance renewable energy. It is a non-deposit-taking NBFC classified as an infrastructure finance company, a public financial institution and a Navratna company. It does one thing: long-term loans to renewable projects and the businesses around them. At Jun-2026 loans were ₹${n0(J)} cr, +${n1((J / J0 - 1) * 100)}% in a year: ${n0(SG.borrower.private[5] / J * 100)}% to private developers and manufacturers, ${n0(SG.borrower.public[5] / J * 100)}% to state and central public-sector entities. It runs on ~₹320 cr of annual costs (FY26, incl. depreciation and CSR) and takes no deposits; IREDA raises money in bulk from banks, bonds and foreign lenders and lends it on in large tickets.` },
    { exhibit: { type: 'table', title: 'The loan book by sector, Jun-2026', head: ['Sector', 'Loans (₹ cr)', 'Share', 'Growth YoY', 'What it is'], wide: [4], rows: big.map(r => [r[0], n0(r[4]), `${n1(r[4] / J * 100)}%`, `${r[2] ? n1((r[4] / r[2] - 1) * 100) + '%' : 'new'}`, what[r[0]] || '']).concat([['Other (11 smaller lines: BESS, biomass, NBFC on-lending, EV, green hydrogen, waste-to-energy, misc.)', n0(J - big.reduce((s, r) => s + r[4], 0)), `${n1((J - big.reduce((s, r) => s + r[4], 0)) / J * 100)}%`, '', 'Battery storage (₹907 cr) is the newest and fastest-growing'], ['**Total**', `**${n0(J)}**`, '100%', `${n1((J / J0 - 1) * 100)}%`, '']]), source: 'Q1FY27 presentation (Jun-2025 and Jun-2026 loan mix)' } },
    { pair: [
      { type: 'hbar', title: 'FY26 sanctions: generation, manufacturing and state loans', unit: 'Sanctions in FY26 (₹ \'000 crore)', x: FL.map(r => r[0]), series: [{ name: 'Sanctions', values: FL.map(r => Math.round(r[1] / 100) / 10), fmt: 'n1' }], labels: 'all', source: 'AR FY26 directors\' report' },
      { type: 'stacked', title: 'Private borrowers are three-quarters of the book', unit: 'Loans by borrower type (₹ \'000 crore)', x: SG.borrower.head.slice(1), series: [{ name: 'Private', values: SG.borrower.private.map(v => Math.round(v / 100) / 10), fmt: 'n1' }, { name: 'Public sector', values: SG.borrower.public.map(v => Math.round(v / 100) / 10), fmt: 'n1' }], source: 'Company presentations' },
    ] },
    { p: 'Beyond plain project loans IREDA offers bridge loans against future cash flows, loans to equipment makers, letters of comfort and payment guarantees for developers\' bids, and refinance; it is the implementing agency for parts of government schemes (PM-KUSUM for farm solar, rooftop solar through aggregators). In FY26 it sanctioned 6,975 MW of generation, 24,100 MWp of module and cell manufacturing and 1 GWh of lithium-ion cell capacity. A GIFT City subsidiary (registered Feb-2025) lends in dollars abroad (a first $22.5 mn loan for a Zambian solar plant), and a retail subsidiary for rooftop and consumer loans awaits the RBI\'s approval.' },
    { callout: '**So what:** IREDA is a wholesale project lender, not a retail franchise. Its loans are few and large (the top 20 borrowers are 43% of the book), so growth comes in lumps from big sanctions, and so do losses. Its edge is specialisation and cheap government-backed funding; its weakness is concentration in one sector whose economics are set by tariffs, auctions and policy.' },
  ],
};

const AK = C.annualKpis;
const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'History: a bad-loan clean-up (FY20-FY23), fast growth and an IPO (FY23-FY25), then new stress (FY26)',
  blocks: [
    { p: 'In FY20 IREDA was a ₹27,000 cr balance sheet with Stage 3 of ~10%: small hydro, biomass and early wind projects from the 2010s had failed. It took three years to work these down, helped by recoveries and a ₹1,500 cr government equity infusion in FY22 that let it grow out of the problem. FY23-FY25 were the golden years: loans grew 27-39% a year, losses were near zero, and the November 2023 IPO (at ₹32) made it a retail favourite; the stock rose ~9x to ₹284 by July 2024. FY26 brought the next stress cycle, from two directions at once: a fraud (Gensol) and an old Andhra Pradesh account whose court stay was lifted.' },
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['FY20-FY21', 'Legacy bad loans peak (small hydro, biomass, wind)', 'Gross NPA 10.1% (FY20), 8.8% (FY21); ROE 8-13%'],
      ['FY22', 'Government infuses ₹1,500 cr of equity', 'Net worth ₹2,996 cr → ₹5,269 cr; growth restarts'],
      ['Nov-2023', 'IPO at ₹32 (₹1,290 cr fresh, ₹860 cr government sale), 38.8x subscribed', 'Government stake 100% → 75%; net worth +₹1,290 cr'],
      ['FY24', 'Recoveries exceed new bad loans', 'Impairment −₹67 cr (write-back); ROE 17%'],
      ['Apr-2025', 'Gensol fraud (SEBI order); IREDA recalls ~₹729 cr', '₹506 cr of FY26 impairment; NCLT from Jun-2025'],
      ['Jun-2025', 'QIP: 12.15 cr shares at ₹165.14 (₹2,006 cr)', 'Government 75% → 71.76%; CRAR back to 19.6%'],
      ['Jul-2025', 'AP High Court vacates a stay; ₹783 cr (FY2019-20 vintage) becomes NPA', 'Gross NPA 2.45% → 4.13% in Q1FY26; PAT −36% YoY'],
      ['Mar-2026', 'Lower RBI risk weights on high-quality infrastructure loans adopted', 'CRAR +1.83pp to 20.59%'],
      ['Q1FY27', 'Sanctions cut 71%; provision cover raised to 68%', 'Loans +2% QoQ; provisions ₹418 cr; PAT ₹338 cr'],
    ], source: 'Annual reports FY24-FY26; company presentations; NSE filings' } },
    { pair: [
      { type: 'column', title: 'Gross NPA: 10% in FY20, 2.4% at the low, 3.5% in FY26', unit: 'Gross NPA / Stage 3 at March (% of loans)', x: AK.filter(k => k.gnpa != null).map(k => k.fy), series: [{ name: 'Gross NPA', values: AK.filter(k => k.gnpa != null).map(k => k.gnpa), fmt: 'n1' }], labels: 'all', source: 'Q4FY24 presentation; AR FY26 p538' },
      { type: 'line', title: 'Loan growth: 39% in FY23, 22% in FY26, ~12% in FY27E', unit: 'Growth in loans outstanding (%)', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'Loan growth', ref: 'fin.aumGrowth', fmt: 'pct' }], labels: 'all', min: 0, max: 42, source: 'AR FY26; GAM estimates' },
    ] },
  ],
};

module.exports = { business, history, ...require('./IREDA.part2b') };
