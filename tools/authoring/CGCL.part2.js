// Capri Global Capital report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./CGCL.ctx');
const { SG, Q1, n0, n1 } = X;
const Q = SG.quarterly, QN = Q.at(-1), Q0 = Q[0];
const g = k => Math.round((QN[k] / Q0[k] - 1) * 100);

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'Four secured lending books, two fee desks, one founder',
  blocks: [
    { p: 'Capri Global Capital (Capri Loans) is a Mumbai-based non-bank lender (NBFC, middle layer) that cannot take deposits: it borrows from banks and bond markets and lends to households and small firms. Everything it lends is secured. It runs four lending books and two fee desks that put none of its own money at risk.' },
    { exhibit: { type: 'table', title: 'What Capri does (Jun-2026)', head: ['Business', 'AUM (₹ cr)', 'Growth YoY', 'What it is'], wide: [3], rows: [
      ['**Gold loans**', n0(QN.gold), `+${g('gold')}%`, `Cash against household gold jewellery, short tenor; ~1,000 branches, 20.2 tonnes in vaults, yield ~18.5%, disbursement LTV ~71%, gross NPA 0.3%. Started in 2022.`],
      ['**Affordable housing**', n0(QN.housing), `+${g('housing')}%`, 'Home loans through the subsidiary Capri Global Housing Finance; ~75% to self-employed borrowers; yield ~13.4%.'],
      ['**MSME**', n0(QN.msme), `+${g('msme')}%`, 'Loans against property to small businesses, incl. micro-LAP (₹876 cr) and rooftop-solar loans; the original retail franchise.'],
      ['**Construction finance**', n0(QN.cf), `+${g('cf')}%`, '291 projects of mid-sized developers in metro and tier-1 cities; average sanction ₹41 cr; escrow-based cash control.'],
      ['Car-loan distribution (fee)', `${n0(Q1.carLoanOrigination)} originated in Q1`, `+${Q1.carLoanGrowth}%`, 'Sources car buyers and passes the loans to 13 partner banks for a commission; no credit risk.'],
      ['Insurance distribution (fee)', `₹${Q1.insuranceFee} cr net fees in Q1`, '+66%', 'Capri Care: life and general insurance sold to borrowers and through agents (POSP).'],
    ], source: 'Q1FY27 presentation p6-8, p30; Q1FY27 call (29-Jul-2026). AUM includes ₹8,126 cr of co-lent and assigned loans held by partner banks.' } },
    { p: `**How the money is made.** In FY26 net interest income was ₹1,998 cr and non-interest income ₹860 cr (30% of net total income): co-lending and assignment ₹364 cr, insurance ₹152 cr, car-loan commissions (net of payouts) ₹94 cr and other operating income ₹250 cr. In Q1FY27 the fee share fell to 23% because co-lending slowed. Our model treats the ₹${n0(Q1.loansOnBook)} cr of on-book loans as its AUM; the ₹${n0(QN.coLending)} cr sold down to banks earns servicing and spread income that sits in fees.` },
    { callout: '**So what:** Capri is not a pure gold lender like Muthoot, nor a pure small-business lender like Five-Star. That diversification spreads risk, but it also means it competes with a specialist in every product. Its edge, if any, is speed of execution and a shared branch and collection platform, not scale in any one market.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From a wholesale financier to a gold-led retail lender, paid for with two equity raises',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and corporate actions', head: ['When', 'What happened', 'Effect on the numbers'], wide: [1, 2], rows: [
      ['2010s', 'Moves from wholesale lending to MSME loans against property and affordable housing (subsidiary)', 'Granular retail book; construction finance kept as a specialist line'],
      ['2022', 'Launches gold loans and car-loan distribution', 'Opex triples FY22-FY24 (₹254 cr → ₹911 cr); ROE falls to ~7.5%'],
      ['Mar-2023', 'Rights issue: 3.03 cr shares of ₹2 at ₹475 (11 for 64), ₹1,440 cr', 'Equity nearly doubles to ₹3,566 cr; holds ROE down in FY23-24'],
      ['FY24', 'Split to ₹1 face value and 1:1 bonus', 'Share count ×4 (per-share history restated by Screener)'],
      ['12-Jun-2025', 'QIP: 13.65 cr shares at ₹146.50, ₹2,000 cr', 'Promoter group 69.9% → 59.9%; equity +46%; FY26 ROE still 16.5%'],
      ['FY26', 'Gold book doubles to ₹16,965 cr; 196 gold branches added', 'Profit +98% to ₹949 cr'],
      ['Jul-2026', 'USD 1 bn GMTN programme; OpenAI tie-up; FY28 AUM target raised to ₹65,000 cr', 'Funding diversification; ambitions up'],
    ], source: 'Annual Reports FY23 and FY26; Q1FY27 presentation p20-21, p42; Q1FY27 call' } },
    { p: 'Both equity raises were priced well above book (₹475 per ₹2 share in 2023 was about 4.3x the Mar-2022 book of ~₹110 per ₹2 share; ₹146.50 in 2025 was about 2.8x the Mar-2025 book of ~₹52). New money that enters book at 1.0x mechanically lowers the price-to-book ratio, so the stock\'s P/B history before each issue is not comparable with today\'s. We correct for it in the valuation (share-issue-neutral series).' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Gold lending is booming; co-lending rules and the gold price are the swing factors',
  blocks: [
    { p: 'Capri sits in three markets at once. **Gold loans:** the organised market (banks and NBFCs) was projected at ₹16 lakh cr for FY26, up 33-36% in a year (CRISIL, as cited by Muthoot Finance, Aug-2026), helped by a high gold price and the RBI\'s 2025 gold-lending directions, which standardised loan-to-value caps (up to 85% for small loans, including interest), valuation and auctions. **Small-business and affordable housing:** fragmented, served by banks, housing-finance companies and specialist NBFCs (Five-Star, Aptus, Home First, AAVAS). **Construction finance:** a niche where NBFCs lend to mid-sized developers that banks avoid.' },
    { bullets: [
      '**Gold price.** Gold fell ~4% in Apr-Jun 2026 (Capri\'s MD) and ~3% in September 2026; 22-carat gold was ₹13,773/g on 30-Sep-2026 (Upstox). Lower prices shrink new loan sizes and trigger margin calls on old ones.',
      '**Co-lending.** The RBI\'s new co-lending directions require partner banks to move to the "CLM-1" model. Six of Capri\'s 11 partners had moved by July 2026; co-lending AUM grew only 4% QoQ in Q1FY27.',
      '**Funding.** Rates were cut in 2025; Capri\'s cost of borrowing fell from 9.7% (Q1FY26) to 9.1% (Q1FY27), and management sees little further fall in FY27. The September-2026 market sell-off (Nifty ~−5% in the month, US 10-year yields 5.2%) is a reminder that NBFC funding is market-priced.',
      '**Competition in gold.** Banks and new NBFC entrants are expanding gold lending (Bajaj Finance, Poonawalla and others opened gold branches in FY26-27), which pressures yields at the margin.',
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the gold-loan boom reach Capri? Yes, more than most: gold grew 111% in a year',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches Capri?', 'Evidence'], wide: [2], rows: [
      ['Gold-loan market growth (~35%)', '**Yes, 3x the market**', `Gold AUM +${g('gold')}% YoY to ₹${n0(QN.gold)} cr; tonnes in vault +26% (16.0 → 20.2); branch productivity ₹17 cr → ₹19 cr in a quarter`],
      ['Higher gold price', 'Partly, and it cuts both ways', 'Loan sizes rose with the price in FY26; the 4% fall in Q1 lifted Stage 2 by ₹373 cr in gold alone'],
      ['Lower interest rates', 'Yes, mostly done', 'Cost of borrowing 9.7% → 9.1% (Q1FY26 → Q1FY27); "not much scope" for more in FY27'],
      ['Affordable-housing demand', 'Yes', 'Housing AUM +42% YoY; ₹65 cr a month from 30+ new southern branches'],
      ['Co-lending as a capital-light channel', 'Paused', 'CLM-1 migration: co-lending income −8% YoY in Q1FY27'],
    ], source: 'Q1FY27 presentation p6-8, p19; Q1FY27 call' } },
    { callout: `**Verdict:** the gold tailwind clearly reaches Capri, because it is still opening branches into it (about 400 in FY27). The risk is the mirror image: a falling gold price hits a book that is ~${n1(QN.gold / QN.total * 100)}% gold and young.` },
  ],
};

module.exports = { business, history, industry, tailwind };
