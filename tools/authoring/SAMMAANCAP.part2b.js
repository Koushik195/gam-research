// Sammaan Capital report, part 2b: industry (listed housing-finance and mortgage lenders, regulation) and the tailwind test.
const X = require('./SAMMAANCAP.ctx');
const { n0, n1, n2, P, PEERS, shortName, ASOF_TXT, mcap, Q1 } = X;
const LEND = PEERS.filter(p => p.roe != null && p.symbol !== 'SAMMAANCAP');

const industry = {
  id: 'industry', nav: 'Industry: crowded and cheap-funded', kicker: 'Industry', title: 'Mortgages are a low-margin business won by whoever borrows cheapest; Sammaan does not',
  blocks: [
    { p: `Home loans and loans against property are India's most contested retail credit: banks fund them with deposits, large housing-finance companies (LIC Housing, PNB Housing, Bajaj Housing) with AAA bonds and refinance from the National Housing Bank, and affordable-housing lenders (Aavas, Aptus, Home First, Aadhar) earn higher yields on smaller, self-employed borrowers. Sammaan competes in all of these with a funding cost of ~10% (stock, Jun-2026) against 7.7% at AAA-rated Poonawalla Fincorp (Q1FY27, our published report) and less at banks, which is why it sells a third of what it makes to banks and keeps the higher-yield slice. Its wholesale book (CRE, project and plot loans, ₹${n0(Q1.aum * 0.191)} cr) competes with real-estate credit funds, some of which it now partners.` },
    { p: `On ${ASOF_TXT} Sammaan's market value was ₹${n0(mcap)} cr, about half of LIC Housing's or PNB Housing's. On FY26 numbers its ROE was the lowest of any listed lender (a ${n1(P.SAMMAANCAP.roe)}% loss year); even its pre-loss ROE of 6-7% (FY22-FY24) was half the 12-20% the housing-finance set earned in FY26. Peers that trade below 1x book (LIC Housing ${n2(P.LICHSGFIN.pb)}x) earn a 14% ROE; those at 2-3x book earn 12-20% with 2.2-7.8% ROA.` },
    { pair: [
      { type: 'hbar', title: 'ROE, FY26: housing finance earns 12-20%', unit: 'Net profit ÷ average net worth, FY26 (%)', x: LEND.map(p => shortName(p.symbol)), series: [{ name: 'ROE', values: LEND.map(p => Math.round(p.roe * 10) / 10), fmt: 'pct' }], labels: 'all', source: 'Screener.in (consolidated where available), GAM Research. Sammaan FY26: −35% (loss year)' },
      { type: 'hbar', title: 'P/B at the 30-Sep close: Sammaan between LIC Housing and the rest', unit: 'Price ÷ latest published book per share (x)', x: PEERS.map(p => shortName(p.symbol)), series: [{ name: 'P/B', values: PEERS.map(p => Math.round(p.pb * 100) / 100), fmt: 'n2' }], labels: 'all', highlight: 'Sammaan Capital', source: 'Screener.in book value per share; NSE closes on 30-Sep-2026' },
    ] },
    { h: 'Regulation: what touches Sammaan' },
    { exhibit: { type: 'table', title: 'Rules that matter for Sammaan', head: ['When', 'Rule', 'Status on 30-Sep-2026', 'Effect on Sammaan'], wide: [1, 3], rows: [
      ['Jun-2024', 'Registered as an NBFC (investment and credit company) instead of a housing finance company', 'In force', 'Can lend beyond housing (gold, two-wheelers, microfinance in the plan); loses HFC-specific refinance'],
      ['Dec-2023 (and Nov-2025 Directions)', 'RBI: lenders must provide for investments in AIFs that have lent to the lender\'s borrowers', 'In force', 'AIF exposure ₹38.6 cr at Mar-2026, fully provided'],
      ['Ongoing', 'Capital adequacy minimum 15%; company guardrail above 20%', 'CRAR 20.1% (Jun-2026); ~29% pro forma after the warrants (company)', 'Ample for our growth; the warrants matter more for funding cost than for capital'],
      ['Ongoing', 'Co-lending and assignment rules (minimum retention, partner banks)', 'In force', 'About 30% of disbursals are to be sold down; fee income depends on bank appetite'],
      ['2024-2026', 'RBI inspection of FY25', 'Standalone CRAR for Mar-2025 assessed at 24.73% vs 29.52% reported (Annual Report FY26)', 'Shows the regulator\'s view of asset values was tougher than the company\'s'],
    ], source: 'Annual Reports FY24 and FY26; Q4FY26 and Q1FY27 earnings updates' } },
    { callout: '**Our view:** mortgage demand is not Sammaan\'s constraint; funding cost and trust are. Every 100bp of funding cost is worth roughly 0.8% of AUM in pre-tax return at its gearing (our arithmetic: borrowings ~80% of AUM), which is the whole difference between a 5% and a 12% ROE. The rating upgrades of 2026 are the most important industry-facing change, and they follow IHC\'s ownership, not the business.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach Sammaan?', title: 'Tailwind test: the help comes from the new owner, not from the market',
  blocks: [
    { p: 'An industry trend only matters to a shareholder if the company turns it into profit. We score each one.' },
    { verdicts: [
      ['Housing and property credit growth', 'Partly', 'Sammaan\'s AUM fell from ₹72,211 cr (FY22) to ₹53,160 cr (FY26); Q1FY27 +5.8% QoQ.', 'Demand was never the problem; capacity and funding were.'],
      ['Falling interest rates', 'Partly', 'Stock cost of funds 10.9% (Q2FY26) → 10.0% (Jun-2026); incremental ~9%.', 'Most of the decline is rating-driven (company-specific); rates help at the margin.'],
      ['Rating upgrades on a strong sponsor', 'Yes', 'AA → AA+ at CRISIL, CARE, ICRA (Apr-May 2026); Brickwork AAA (Aug-2026); S&P BB- (Jun-2026).', 'The single biggest driver of future margins; AAA by FY28 is a target, not a certainty.'],
      ['Recoveries from the real-estate cycle', 'Yes, for now', 'Gross recoveries ₹424 cr in Q1FY27; the company says ARC sales from FY23 have recovered 99%.', 'Real but finite: we include ₹4,200 cr over FY27-29E.'],
      ['Co-lending and credit-fund partnerships', 'Partly', '₹1.05 lakh cr sold down to 24 partners; ₹840 cr CRE disbursed with a credit fund in Q1FY27.', 'Fee income without capital, but at partners\' discretion.'],
      ['Digital and AI', 'Unproven', '53 AI use cases identified; app-based journeys.', 'Every lender is doing it; no visible cost benefit yet.'],
    ], head: ['Trend', 'Helps?', 'Evidence', 'So what'], title: 'Tailwind scorecard', source: 'Earnings updates and calls Q4FY26-Q1FY27; Annual Report FY26; GAM Research' },
    { callout: '**Our view:** the tailwinds that reach Sammaan are its own: a stronger owner (ratings, funding) and recoveries on assets it has already written down. Neither is a durable source of returns on new lending. The durable question is whether a ~9% cost of funds can be brought down to the ~7.5-8% at which mortgages earn a decent return.' },
  ],
};

module.exports = { industry, tailwind };
