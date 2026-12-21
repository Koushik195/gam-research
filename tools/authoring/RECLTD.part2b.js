// REC Ltd report, part 2b: the power-finance industry (who lends, what the states owe, the schemes, the rules) and
// the tailwind test (which trends REC turns into profit).
const X = require('./RECLTD.ctx');
const { D, n0 } = X;
const RG = D.regulatory;

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Power needs ~₹46 lakh cr of investment in five years; the lenders are REC, PFC and the banks, and the borrowers are mostly states',
  blocks: [
    { p: 'India\'s power sector has three parts, and REC lends to all of them. **Generation** (coal, hydro, nuclear and now mostly solar and wind) is being expanded towards the 500 GW non-fossil target for 2030, while the Ministry of Power has also planned ~80 GW of new coal capacity by 2031-32 to meet peak demand (2023 plan). **Transmission** has to connect renewable zones in Rajasthan, Gujarat, Andhra Pradesh and Karnataka to cities: the CEA plans 1,37,500 circuit-km of new lines and 8,27,600 MVA of transformers between FY27 and FY36. **Distribution** is where the money is lost: state discoms buy power at more than they collect. REC\'s CMD put the sector\'s investment need at ~₹46 lakh cr over five years (Oct-2025) and aims to fund 20-25% of it.' },
    { p: 'Discoms are slowly getting healthier. Aggregate technical and commercial (AT&C) losses fell from 15.97% in FY24 to 15.04% in FY25; billing efficiency rose to 87.6% and collection efficiency to 97%; and discoms reported a combined profit (₹2,701 cr) for the first time in FY25. Two schemes did most of the work. The **Late Payment Surcharge Rules (Jun-2022)** forced states to clear ₹1.39 lakh cr of overdue bills to generators in up to 48 monthly instalments, on pain of losing access to the power exchanges; by 27-Mar-2026 only ₹3,330 cr of the legacy dues remained. The **Revamped Distribution Sector Scheme (RDSS, 2021)** ties ₹97,631 cr of central grants to loss reduction and prepaid smart meters. Both made REC\'s state borrowers better credits, which is good for losses and bad for pricing: better credits can borrow from banks.' },
    { exhibit: { type: 'table', title: 'The rules and schemes that shape REC', head: ['When', 'What', 'Source'], wide: [1], rows: RG.map(r => [r.date, r.item, r.src]), source: 'Annual Report FY26; PIB; Parliament replies; RBI' } },
    { p: '**Who competes.** For state utilities, the alternatives are PFC (REC\'s parent, which lends to the same borrowers on near-identical terms), the big public-sector banks (SBI, Bank of Baroda, Canara and others, which have surplus deposits and lend at or below REC\'s cost of funds plus a thin margin, up to their sector limits), and the states\' own budgets. For renewables, IREDA, banks and foreign lenders compete for the best private developers. REC\'s edge is size (it can write ₹5,000-10,000 cr tickets for 15 years), its role in government schemes and its AAA funding; its weakness is that it has no deposits, so whenever banks are flush with liquidity (as in 2025-26) the cheapest state borrowers leave.' },
    { callout: '**What this means for REC:** the opportunity is large and visible: sanctions were ₹4.09 lakh cr in FY26 alone. The share REC turns into loans, and the price it gets, depend on how hungry the banks are and how much the government wants REC to carry. That is why its sanctions have run at 2-3x disbursements and why the book barely grew in FY26.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwinds', title: 'Tailwinds: real capex, but the gains go to borrowers and banks as much as to REC',
  blocks: [
    { p: 'An industry trend only matters to a shareholder if the company turns it into profit. We score each one.' },
    { verdicts: [
      ['Power capex boom (thermal revival, renewables, transmission)', 'Partly', 'Sanctions ₹4.09 lakh cr in FY26 (generation ₹1.29 lakh cr, renewables ₹85,009 cr, T&D ₹1.46 lakh cr); committed but undisbursed sanctions ~₹2.5 lakh cr (Oct-2025).', 'Disbursements ₹2.11 lakh cr but the book grew only ₹16,776 cr: the pipeline is real, conversion and retention are weak.'],
      ['Renewable energy', 'Yes, at lower margins', 'Renewable book ₹57,994 cr → ₹78,596 cr (Mar-25 to Jun-26, +36%); 13% of loans.', 'Fastest-growing segment, but private developers have many lenders; management accepts thinner spreads here.'],
      ['Discom reform (RDSS, LPS rules)', 'Mixed', 'LPS legacy dues ₹1.39 lakh cr → ₹3,330 cr; discoms profitable in FY25; REC is the nodal agency.', 'Lower losses for REC, but healthier states refinance with banks: ~₹10,000 cr of RBPF and long loans prepaid by AP and Telangana discoms in H1FY26.'],
      ['The 2025 rate cuts', 'No (net)', 'Cost of funds 7.34% (FY26) → 7.02% (Q1FY27), but yield 9.96% → 9.55%.', 'Loan yields reset faster than bond costs; spread fell 9bp in Q1 vs FY26 and 41bp vs FY25.'],
      ['Infrastructure & logistics mandate', 'Partly', 'Sanctions ₹41,784 cr in FY26 (roads, metro, airports, gas networks); I&L book ₹59,289 cr.', 'Diversifies away from power, but FY26 I&L book fell 17% as the Kaleshwaram irrigation loan (~₹11,400 cr) was prepaid.'],
      ['Government ownership', 'Yes, with strings', 'AAA ratings; 54EC tax-exempt bonds (₹43,171 cr outstanding at coupons of ~5-5.75%); scheme mandates.', 'Cheapest funding in the sector, but pricing, payout (DIPAM 30% floor) and now the merger are decided outside the company.'],
    ], head: ['Trend', 'Does REC benefit?', 'Evidence', 'So what'], title: 'Tailwind test: which trends REC turns into profit', source: 'Company presentations and annual report FY26; Q2FY26 call; GAM Research' },
    { callout: `**Net verdict:** the sector tailwind is strong, but REC captures less of it than its sanctions suggest. Our forecast assumes it converts enough to grow the book 7-10% a year, about half the ₹10 lakh cr-by-2030 ambition (which needs ~14% a year from ₹${n0(5.84 * 100000)} cr).` },
  ],
};

module.exports = { industry, tailwind };
