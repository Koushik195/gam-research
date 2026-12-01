// Colgate-Palmolive (India) report, part 2: what the company does, history, the oral care industry, and the tailwind test
// (does the GST cut / premiumisation / rural brushing tailwind reach Colgate?).
const X = require('./COLPAL.ctx');
const { C, D, F, n0, n1, rup, FY26, Q1, SA } = X;
const PR = C.profile, IND = D.industry, CP = D.competition;

const business = {
  id: 'business', nav: 'What Colgate does', kicker: 'The business', title: 'What Colgate does: one category, nine in ten homes, ~43% of India\'s toothpaste and the #1 toothbrush',
  blocks: [
    { p: `Colgate-Palmolive (India) makes and sells toothpaste (Colgate Strong Teeth, MaxFresh, Active Salt, Cibaca; premium Colgate Total, Visible White Purple, PerioGard and Sensitive), toothbrushes from ₹10 to ₹299, mouthwash (MaxFresh, PerioGard) and a small personal-care range (Palmolive body wash and hand wash). Toothpaste and toothbrushes are ${PR.oralShareOfTurnoverPct}% of turnover; personal care is under 3%. FY26 revenue was ₹${n0(FY26.revenue)} cr, of which ₹${n0(FY26.domestic)} cr in India and ₹${n0(FY26.outsideIndia)} cr outside (mainly exports to Colgate group companies and R&D services to the parent). It runs four owned plants (Goa, Baddi, Sri City, Sanand), employs ${n0(PR.employees)} people, serves ${PR.directOutlets} mn outlets directly and reaches ${PR.totalReachMn} mn in total. The brand is the business: 67% of consumers name Colgate first when asked about toothpaste and 90% consider it (Kantar), it is three times the size of the next toothpaste brand and the brand most used by dentists. Colgate-Palmolive Company (USA) owns 51% (40.06% directly, 10.94% through Colgate-Palmolive (Asia)) and licenses the brands and technology for a royalty of ~4.9% of revenue including withholding tax.` },
    { pair: [
      { type: 'hbar', title: 'Turnover: toothpaste and toothbrushes are 97% of the business', unit: '% of FY26 turnover', x: ['Toothpaste and toothbrushes', 'Personal care, services and other'], series: [{ name: 'Share', values: [PR.oralShareOfTurnoverPct, Math.round((100 - PR.oralShareOfTurnoverPct) * 100) / 100], fmt: 'pct' }], labels: 'all', source: 'AR FY26 BRSR item 17' },
      { type: 'hbar', title: 'Toothpaste value share (Nov-2025 press report): Colgate ~3x the next player', unit: 'Share of India toothpaste market (%)', x: ['Colgate', 'Dabur', 'Patanjali', 'GSK Consumer (Sensodyne)', 'Others incl. HUL'], series: [{ name: 'Share', values: [CP.shares.colgate, CP.shares.dabur, CP.shares.patanjali, CP.shares.gskConsumer, Math.round((100 - CP.shares.colgate - CP.shares.dabur - CP.shares.patanjali - CP.shares.gskConsumer) * 10) / 10], fmt: 'pct' }], labels: 'all', highlight: 'Colgate', source: 'Free Press Journal (3-Nov-2025; data provider not named); Colgate does not disclose shares' },
    ] },
    { callout: `**So what:** Colgate is a single-category company in a category with universal penetration. Growth has to come from people brushing more often (only 24% of urban Indians brush twice a day; 45% of rural Indians do not brush daily), replacing toothbrushes sooner, and paying more per tube (premium). The upside is a near-unassailable distribution and brand position; the downside is that it cannot grow much faster than the category without taking share, and its share has been slipping for a decade.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: 90 years in India, no acquisitions, a margin step-up in FY24 and a de-rating since Sep-2024',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event'], wide: [1], rows: C.history.map(([w, e]) => [w, rup(e)]), source: rup(C.historySrc) } },
    { p: 'There are no acquisitions, demergers, bonus issues or buybacks in the window: the share count has been 27.20 cr since FY16, when equity capital doubled from ₹13.6 cr to ₹27.2 cr (Screener). The corporate actions that matter are dividends (including the ₹10 special in FY24), the royalty arrangement with the parent, the GST cut of September 2025, and a leadership reset in 2022 when Prabha Narasimhan (from HUL) took over as MD & CEO and moved the strategy to "superior" core brands and premiumisation. FY26 included ₹25 cr of exceptional charges (₹8.4 cr for the new labour codes, ₹16.6 cr of severance for "organisational changes").' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Oral care in India: ₹22,000 cr, universal penetration, low consumption; premium is 19% of toothpaste and rising',
  blocks: [
    { p: `Indian oral care was worth over ₹${n0(IND.oralCareMarket.value)} cr in 2025 (company); toothpaste alone ~₹${n0(IND.toothpasteMarket.value)} cr (press estimate). Toothpaste is in ${IND.penetration.urban2025}% of urban and ${IND.penetration.rural2025}% of rural homes (Kantar; rural was 89.3% in 2012), so penetration is no longer a growth lever. Consumption is: urban Indians use 0.7x and rural Indians 0.5x the toothpaste of a Filipino consumer; ${IND.consumption.urbanNotTwicePct}% of urban Indians still do not brush twice a day (80% three years ago) and ${IND.consumption.ruralNotDailyPct}% of rural Indians do not brush daily (55%). Toothbrushes are replaced every ~9 months on average (6 in the Philippines; dentists advise 3), every ~6 months in towns and every ~13 months in villages (15 in 2023). Premium toothpaste (priced above a 140 index) is ${IND.premium.rows.at(-1)[1]}% of the category, up from ${IND.premium.rows[0][1]}% in 2023; in shampoo and soap the premium share is 3x and 2x. Whitening is ~2% of the market vs 20-25% in the US. Traditional trade still sells ~80% of toothpaste; modern trade ~14% and e-commerce ~6% (about 40% of it quick commerce). The GST rate fell from 18% to 5% in September 2025, which lowered shelf prices and, for a few months, distorted value growth.` },
    { pair: [
      { type: 'line', title: 'Premium share of the toothpaste category: 14.8% → 18.6%', unit: '% of category value (Nielsen)', x: IND.premium.rows.map(r => r[0]), series: [{ name: 'Premium share', values: IND.premium.rows.map(r => r[1]), fmt: 'pct' }], labels: 'all', min: 10, max: 22, source: 'Nielsen Retail Audit via Colgate Investor Day deck (17-Aug-2026)' },
      { type: 'column', title: 'Rural toothbrush replacement: every 15.0 → 13.2 months', unit: 'Months per toothbrush handle', x: ['Urban 2023', 'Urban 2025', 'Rural 2023', 'Rural 2024', 'Rural 2025'], series: [{ name: 'Months', values: [IND.toothbrush.urbanMonths[0][1], IND.toothbrush.urbanMonths[2][1], ...IND.toothbrush.ruralMonths.map(r => r[1])], fmt: 'n1' }], labels: 'all', source: 'Kantar Worldpanel / Nielsen via Investor Day deck' },
    ] },
    { exhibit: { type: 'table', title: 'The competition', head: ['Player', 'Position'], wide: [1], rows: CP.players.map(r => r.map(rup)), source: rup(CP.src) } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: GST, rural brushing and premiumisation do reach Colgate; but so do the costs of chasing them',
  blocks: [
    { exhibit: { type: 'table', title: 'Does each sector tailwind reach Colgate?', head: ['Tailwind', 'Evidence', 'Reaches Colgate?'], wide: [1], rows: [
      ['GST cut to 5% (Sep-2025)', 'Full pass-through; ₹10/₹20 packs got 20g (from 16-17g); volume recovered from −5% (Q2FY26) to +4% (Q4FY26) and 6-8.5% (Q1FY27)', 'Yes, but partly a base effect; it also created an inverted-duty cost of ~80bp of margin'],
      ['Rural habit change', 'Rural non-brushers 55% → 45% in three years; rural toothbrush replacement 15 → 13 months; Colgate runs school programmes in eight states', 'Yes: Colgate is the most distributed brand and gains most from new brushers, but rural slowed in early 2026 and El Nino is a risk'],
      ['Premiumisation', 'Premium 14.8% → 18.6% of the category; Colgate\'s premium grows ~6x its core and 5x its key competitor\'s premium; premium share of its toothpaste 2.5x since 2021', 'Yes, strongly; but premium needs advertising at 50-60% of its own sales (CEO)'],
      ['Modern trade, e-commerce, quick commerce', 'Colgate\'s e-commerce share of sales is in early double digits vs ~6% for the category; quick commerce is "growth, margin, premium and share accretive"', 'Yes'],
      ['Urban recovery', 'Urban growth picked up from Q4FY26 and grew faster than rural in Q1FY27 (PL)', 'Yes, from a soft FY26 base'],
      ['Personal care growth', 'Body wash and hand wash grow fast in India, but Palmolive is <3% of Colgate\'s sales and "an area of disappointment"', 'No'],
    ], source: 'Investor Day transcript and deck (17-Aug-2026); Q4FY26 call (22-May-2026); MOFSL and PL Q1FY27 notes' } },
    { callout: `**Verdict:** the tailwinds reach Colgate, which is why volume is back (${Q1.toothpasteVolume} toothpaste volume in Q1FY27). The catch is that the company is paying for the premium tailwind with advertising (+34% in Q1), so revenue growth will run ahead of profit growth this year. Our FY27E revenue growth of {{F.salesGrowth.0|pct}} captures the tailwind; our {{F.ebitdaMargin.0|pct}} margin captures its cost.` },
  ],
};

module.exports = { business, history, industry, tailwind, _u: { SA, n1, F } };
