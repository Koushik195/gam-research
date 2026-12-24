// Rubicon Research report, part 2: what Rubicon does, history and the IPO, industry, tailwind test.
const X = require('./RUBICON.ctx');
const { C, D, A, n0, n1, FY26, Q1, b } = X;
const IN = D.industry, IPO = C.ipo, G = FY26.geography;

const business = {
  id: 'business', nav: 'What Rubicon does', kicker: 'Company', title: 'A Thane-based developer of hard-to-make US generics and niche brands: 86 approved products, 99% of revenue from the US, sold through a handful of wholesalers',
  blocks: [
    { p: `Rubicon Research develops, makes and sells prescription medicines for the US market. Most are **generics** (copies of off-patent drugs, approved through an ANDA filing), chosen for being hard to make or hard to sell: modified-release tablets, oral liquids, high-potency drugs and, since 2023, **nasal sprays** (a drug-device combination only a few companies can make; it has five approved). A growing share are **specialty** products, which the company defines as those with no more than one competitor for at least a year after launch, and a few **brands** sold by its US subsidiary Validus (Equetro, Lopressor, Lotensin HCT and others; four have no AB-rated generic alternative). It holds 78 active ANDAs and 8 NDAs (Jun-2026), 76 of the 86 on the market. It sells under its own US label (AdvaGen) to US wholesalers and pharmacy buying groups, ships from its own US warehouse (AimRx) and since Apr-2026 owns 85% of Arinna, a small Indian CNS brands company. In FY26 the US brought ₹${n0(G.usa)} cr of ₹${n0(FY26.revenue)} cr revenue (99.0%), India ₹${n1(G.india)} cr and other markets ₹${n1(G.others)} cr.` },
    { exhibit: { type: 'table', title: "Rubicon's business at a glance (FY26 unless stated)", head: ['Piece', 'What it is', 'Size', 'Why it matters'], wide: [1, 3], rows: [
      ['**US generics (AdvaGen)**', 'ANDAs in oral solids, liquids, nasal sprays; #1 volume share in six late-entry products (IQVIA, via the company)', '~68% of gross profit (FY26); 12 approvals a year', 'The base: price erosion offset by portfolio choice'],
      ['**Specialty products**', '0-1 competitor for a year after launch; includes nasal sprays and 505(b)(2) products', `21 products, ₹${n0(FY26.specialty.grossProfit)} cr gross profit (27%); 36% in Q1FY27`, 'Higher prices for longer; drives the margin'],
      ['**US brands (Validus)**', 'Branded CNS and cardiovascular products; contract field force; licensed in 43 states', `Validus opex ₹${n0(FY26.specialty.validusOpex)} cr inside specialty`, 'Platform for branded launches; costs ahead of revenue'],
      ['**India (Arinna, 85%)**', '60 CNS brands, ~160 reps, 4,000 active prescribers; bought for ₹176 cr', '₹12.8 cr revenue in May-Jun 2026', 'Small; EBITDA contribution not material in Q1FY27'],
      ['**Plants and R&D**', 'Ambernath (tablets, nasal), Satara (liquids); Pithampur and New Jersey starting; R&D in Thane and Toronto', `R&D ₹${n0(FY26.rd)} cr (11% of revenue), fully expensed`, 'Part of supply is still outsourced'],
    ], source: 'AR FY26 (notes 31-32); Q1FY27 deck (portfolio, specialty bridge, sites); Q1FY27 call' } },
    { pair: [
      { type: 'hbar', title: 'Where FY26 revenue came from: the US 99%', unit: 'FY26 revenue (₹ crore)', x: ['USA', 'Other markets', 'India'], series: [{ name: 'FY26', values: [Math.round(G.usa), Math.round(G.others), Math.round(G.india)], fmt: 'num' }], labels: 'all', source: 'AR FY26 consolidated note 32' },
      { type: 'column', title: 'Gross to net: the US channel keeps over half of the list price', unit: 'FY26 (₹ crore)', x: ['Contracted (list) price', 'Chargebacks, rebates', 'Returns', 'Revenue from products'], series: [{ name: '₹ cr', values: [Math.round(FY26.grossToNet.contractedPrice), Math.round(FY26.grossToNet.chargebacksRebates), Math.round(FY26.grossToNet.returns), Math.round(FY26.revenueLines.saleOfGoods)], fmt: 'num' }], labels: 'all', source: 'AR FY26 consolidated note 31' },
    ] },
    { callout: '**So what:** Rubicon is a US generics company in all but address, with an unusual skill at picking and making products that few others want to copy. That shows in its prices and margins. It also means it sells to the same few US wholesalers as everyone else, keeps less than half of the list price after rebates and carries the US market\'s price, tariff and regulatory risks on almost all of its revenue.' },
  ],
};

const history = {
  id: 'history', nav: 'History & the IPO', kicker: 'History', title: 'From a contract lab (1999) to a listed US specialty-generics company; the IPO raised ₹500 cr and let General Atlantic sell ₹878 cr',
  blocks: [
    { p: 'Pratibha Pilgaonkar, who had run R&D at Sun Pharma/SPARC and Ciba India, founded Rubicon in Thane in 1999 as a fee-for-service formulation lab. It began making small volumes at Ambernath around 2009, filed and out-licensed products, and from 2014 sold its own ANDAs through US distributors. General Atlantic invested in 2019 and became the largest shareholder. Parag Sancheti, now CEO, led the pivot to a US front end and specialty products: in FY22-23 Rubicon took its products back from distributors, built AdvaGen and a US warehouse, and lost money for two years; then bought Validus (FY24) for a US brands platform. Revenue grew from ₹42 cr in FY14 to ₹1,754 cr in FY26.' },
    { exhibit: { type: 'table', title: 'Corporate actions and events that changed the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: C.timeline.map(t => [t.date, t.event, t.impact]), source: 'Q1FY27 deck (history, sites); AR FY26; Q1FY27 results; PTI (27-Aug-2026)' } },
    { h: `The IPO: ₹${n0(IPO.totalCr)} cr, of which ₹${n0(IPO.freshCr)} cr was new money` },
    { p: `Rubicon listed on 16-Oct-2025 at ₹${IPO.price} a share (first close ₹628, +30%). It issued ${n0(IPO.freshShares / 1e5)} lakh new shares for ₹${n0(IPO.freshCr)} cr (₹${n0(IPO.netProceedsCr)} cr net of costs) and General Atlantic sold ${n0(IPO.ofsShares / 1e5)} lakh shares for ₹${n0(IPO.ofsCr)} cr; the founding family sold nothing. The company used ₹${n0(Q1.ipoProceeds.debtRepaid)} cr to repay debt, part of the rest for Arinna, and had ₹${n1(Q1.ipoProceeds.unutilisedJun26)} cr unspent at Jun-2026, due to be used by 31-Mar-2027. General Atlantic's stake fell from 57.7% to ~35.9% after the IPO and to 27.45% after it sold 8.38% in block deals on 26-Aug-2026 at ~₹1,660 (₹2,300 cr; PTI from exchange data).` },
    { callout: '**Lesson from history:** Rubicon has re-invented itself four times (services, licensing, own products, specialty and devices), and each step cost money before it paid: the FY22-23 losses were the price of the US front end. The next steps (own US plant, Indian brands, branded US launches) follow the same pattern, so FY27-28 carry costs ahead of revenue. And the IPO was more an exit route for General Atlantic than a funding need: the company raised only ~USD25 mn of equity in its history before listing (company).' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: US generics are a USD91 bn market forecast to grow ~12% a year to 2030 on loss of exclusivity; average prices keep falling, but not for everyone',
  blocks: [
    { p: `The US is the world's largest medicine market (USD ${IN.usPharmaUsdBn2024} bn in 2024, ${IN.usShareGlobalPct2024}% of the world). Frost & Sullivan (in Rubicon's annual report) puts US generics at ~USD ${IN.usGenericsUsdBn2025} bn in 2025 rising to ~USD ${IN.usGenericsUsdBn2030} bn by 2030 (${IN.usGenericsCagr25_30}% a year, against ${IN.usGenericsCagr20_24}% in 2020-24), as ~USD ${IN.lossOfExclusivityUsdBn2025_29} bn of branded sales lose patent protection in 2025-29. Prices are the problem: a few wholesalers and buying groups buy most generics and play suppliers off against each other, and the average generic price fell ${Math.abs(IN.priceChangeFY22_25.industry)}% in FY22-25 (cardiovascular ${IN.priceChangeFY22_25.cardiovascular}%). Products that are harder to make (nasal sprays, complex liquids, modified release) attract fewer rivals: only 28 companies won nasal-spray approvals in 2019-24, against 176 for oral solids. The US CNS market, Rubicon's main therapy, is forecast at USD ${IN.usCnsUsdBn2030} bn by 2030.` },
    { pair: [
      { type: 'column', title: 'US generics: USD91 bn (2025) to USD160 bn (2030F)', unit: 'USD bn (Frost & Sullivan)', x: ['2025', '2030F'], series: [{ name: 'US generics', values: [IN.usGenericsUsdBn2025, IN.usGenericsUsdBn2030], fmt: 'num' }], labels: 'all', source: 'AR FY26 MD&A (Frost & Sullivan, IQVIA)' },
      { type: 'hbar', title: 'Price change FY22-25: Rubicon +8% vs industry −5%', unit: 'Average unit price change, FY22-25 (%)', x: ["Rubicon's portfolio", 'Nervous system', 'Industry average', 'Cardiovascular'], series: [{ name: 'Change', values: [IN.priceChangeFY22_25.rubiconPortfolio, IN.priceChangeFY22_25.nervousSystem, IN.priceChangeFY22_25.industry, IN.priceChangeFY22_25.cardiovascular], fmt: 'pct' }], labels: 'all', highlight: "Rubicon's portfolio", source: 'Q1FY27 deck (Frost & Sullivan; company-selected comparison)' },
    ] },
    { exhibit: { type: 'table', title: 'Forces at 30-Sep-2026', head: ['Force', 'What it is', 'What it means for Rubicon'], wide: [1, 2], rows: [
      ['Loss of exclusivity', '~USD95 bn of branded US sales go off patent in 2025-29', 'More products to file; the 24 filings under review are its share'],
      ['Buyer consolidation', 'A few wholesalers and buying groups buy most US generics', 'Five customers 72% of revenue; chargebacks and rebates ~51% of list price'],
      ['Drug shortages and supply reliability', 'FDA and buyers reward reliable, compliant suppliers', 'Clean inspection record; one of 9 sites in FDA\'s quality-maturity pilot'],
      ['Complex generics and devices', 'Fewer filers for nasal sprays, liquids, modified release', 'Specialty 36% of gross profit in Q1FY27'],
      ['US trade policy', 'Tariff threats on imported medicines in 2025-26', 'Not answered on the Q1FY27 call; a US plant (New Jersey) from CY2027 is a partial hedge'],
      ['Input costs', 'West Asia conflict raised some input costs from early 2026', 'Q1FY27 gross margin still rose 1.4 points'],
    ], source: 'AR FY26 MD&A; Q1FY27 deck and call' } },
  ],
};

const tailwind = {
  id: 'tailwinds', nav: 'Tailwind test', kicker: 'Does the tailwind reach Rubicon?', title: 'Tailwind test: Rubicon captures loss of exclusivity and complex-generic scarcity directly; brands, India and US manufacturing are still options',
  blocks: [
    { p: 'A sector tailwind helps a shareholder only if the company turns it into revenue. We score each driver on whether Rubicon is a main beneficiary, a partial one or a bystander.' },
    { verdicts: [
      ['Loss of exclusivity in the US', 'Yes', '12 approvals a year in FY24-26; 88% commercialised; 24 under review', 'The engine of the forecast'],
      ['Scarcity in complex generics and devices', 'Yes', 'Specialty share of gross profit 13% (FY23) → 36% (Q1FY27); five nasal approvals', 'Visible in the margin'],
      ['Shortages and the premium on reliability', 'Partly', 'Ambernath never worse than VAI in eight inspections; Pithampur 483 (Jul-2026) pending', 'Helps win share; does not set prices'],
      ['US branded CNS', 'Partly', 'Validus platform with four brands; launches of own branded products still ahead', 'Costs now, revenue later'],
      ['Indian branded market', 'Partly', 'Arinna (85%): 60 brands, ₹12.8 cr in two months', 'Too small to matter yet'],
      ['US onshoring', 'Partly', 'New Jersey plant bought for USD2.9 mn; commercial in CY2027', 'An option and a tariff hedge, small at first'],
      ['Weak rupee', 'Yes', 'Costs mostly in rupees, revenue in dollars', 'Helps profit; we do not forecast currency gains'],
    ], head: ['Tailwind', 'Captured?', 'Evidence', 'So what'], title: 'Tailwind scorecard: 3 of 7 captured directly, 4 partly', source: 'Company filings and calls; GAM Research' },
    { callout: `**Our view:** the tailwinds that drive the next three years (patent expiries and scarcity in hard-to-make products) reach Rubicon directly, which is why we forecast revenue growth of ~${Math.round(X.salesCagr)}% a year to FY29E. The options (US brands, Indian brands, US manufacturing) are real but cost money first; we include their costs and only modest revenue.` },
  ],
};

module.exports = { business, history, industry, tailwind };
