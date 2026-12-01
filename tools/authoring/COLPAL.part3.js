// Colgate-Palmolive (India) report, part 3: the toothpaste chapter (volume vs price, premiumisation, urban vs rural, channels)
// and the toothbrush and personal care chapter.
const X = require('./COLPAL.ctx');
const { C, D, F, AS, n0, n1, SQ, Q1, BL } = X;
const IND = D.industry, Q5 = SQ.slice(4);

const toothpaste = {
  id: 'toothpaste', nav: 'Toothpaste: volume, price, premium', kicker: 'Toothpaste', title: 'Toothpaste: volume is back after a lost FY26, premium is the growth engine, and the core has to be defended with advertising',
  blocks: [
    { p: `Toothpaste is most of Colgate's revenue (with toothbrushes, 97% of turnover; the split is not disclosed). FY26 was a lost year: volume fell 3%, 5% and 2% in the first three quarters (MOFSL) as urban demand at the bottom of the pyramid weakened, competitors pushed herbal, whitening and sensitivity variants, and the trade destocked before the GST cut. The CEO says the slowdown was urban demand rather than competition. Colgate responded by relaunching Strong Teeth with arginine and a "24-hour cavity protection" claim, upgrading MaxFresh (the fastest-growing brand) and putting more grams in ₹10/₹20 packs. Volume turned positive in Q4FY26 (+4%, with growth "almost halfway" between volume and price) and rose in the high single digits in Q1FY27 (6-7% overall and 6% intrinsic toothpaste per MOFSL, ~${Q1.volumePctPL}% per PL). Price did less: Colgate took no price after the GST cut, then a low-single-digit increase in May-2026. Mix did more: premium toothpaste (Total, Visible White Purple, PerioGard, Sensitive, priced above a 130-140 index) grows ~6x the core, and its share of Colgate's toothpaste sales is 2.5x its 2021 level.` },
    { pair: [
      { type: 'column', title: 'Volume: −3% / −5% / −2% / +4% in FY26, +6% in Q1FY27', unit: 'Volume growth YoY (%)', x: Q5.map(q => q.q), series: [{ name: 'Volume (MOFSL)', values: Q5.map(q => q.volumePct), fmt: 'pct0' }, { name: 'Revenue growth', values: Q5.map(q => q.revenueGrowthPct), fmt: 'pct0' }], labels: 'all', source: 'MOFSL Q1FY27 note (volume; 6% = intrinsic toothpaste; PL ~8.5%); Screener.in (revenue)' },
      { type: 'column', title: 'Premium share of Colgate\'s toothpaste sales: 2.5x its 2021 level', unit: 'Index, CY2021 = 1.0', x: ['2021', '2023', '2025', '2026'], series: [{ name: 'Premium share index', values: [1.0, 1.4, 1.9, 2.5], fmt: 'n1' }], labels: 'all', highlight: '2026', source: 'Investor Day deck (17-Aug-2026), calendar years' },
    ] },
    { exhibit: { type: 'table', title: 'Growth by driver: what we assume for domestic sales', head: ['', 'FY26 (actual)', 'FY27E', 'FY28E', 'FY29E', 'Why'], wide: [5], rows: [
      ['Volume', '−1.5%', ...BL.volume.map(v => `+${v}%`), 'Q1FY27 6-8.5% on a −3% base; H2 laps +4% (Q4FY26); 4% after that: rural brushing and toothbrush replacement'],
      ['Price / mix', '~+1%', ...BL.priceMix.map(v => `+${v}%`), 'Low-single-digit price from May-2026; premium mix ~6x core growth'],
      ['Domestic sales growth', '−0.4%', ...BL.growth.domestic.map(v => `+${n1(v)}%`), 'Volume × price/mix'],
      ['Exports and services', '+6.2%', ...BL.growth.exportSvc.map(v => `+${v}%`), 'To Colgate group companies; R&D services to the parent'],
      { hl: true, cells: ['**Revenue growth**', '**−0.1%**', ...F.salesGrowth.map(v => `**+${n1(v)}%**`), 'Street (Jul-2026): +8-10% FY27E, +7-8% FY28E'] },
    ], source: 'AR FY26 note 25 (India ₹5,756.93 cr, outside India ₹278.11 cr); MOFSL (FY26 volume); GAM (COLPAL.ctx.js checks the build against the model)' } },
    { h: 'Urban vs rural, and the channels' },
    { p: `Through 2025 rural India grew faster than urban, while urban demand at the bottom of the pyramid stayed weak. By May-2026 the gap was closing: urban growth was picking up off a soft base and rural was slowing slightly; in Q1FY27 urban grew faster than rural (PL). Over a longer horizon rural is the bigger prize: 45% of rural Indians still do not brush every day and rural households replace a toothbrush every ~13 months. Colgate addresses it with school programmes (12 mn children a year in partnership with eight state governments covering 42% of the population), the Oral Health Movement (1 mn+ free dental check-ups via QR codes on packs) and street plays in villages. In channels, traditional trade is ~80% of the category; Colgate's e-commerce share of sales is in the early double digits, where its premium share is above 50% of sales, its margin is ~400bp higher and its market share ~400bp higher than in its overall business.` },
    { callout: `**So what:** the volume recovery is real but flattered by the base (Emkay: two-year volume CAGR only ~1.4% in Q1FY27). We take FY27E volume at ${BL.volume[0]}% and FY28-29E at ${BL.volume[1]}%, with ${BL.priceMix[0]}% a year from price and mix. The biggest swing factor is premium: if it keeps growing ~6x the core, mix alone can add 2-3pp a year; but it is also where advertising is concentrated (50-60% of premium sales, per the CEO), so premium growth lifts revenue faster than profit.` },
  ],
};

const brushes = {
  id: 'brushes', nav: 'Toothbrushes & personal care', kicker: 'Toothbrushes & personal care', title: 'Toothbrushes: the #1 brand, a 30x price ladder and a replacement habit to build; personal care: a disappointment',
  blocks: [
    { p: 'Colgate is India\'s #1 toothbrush brand, with handles from ₹10 to ₹299 (the Colgate Total toothbrush launched in 2026) across value, mid, premium and super-premium tiers and a kids range (Bluey, Harry Potter). The opportunity is replacement: Indians change a toothbrush every ~9 months on average (urban ~6, rural ~13), against dentists\' advice of three months. In rural India the replacement cycle is shortening (15 months in 2023 to 13.2 in 2025); in urban India it has not moved, but people are trading up: premium and super-premium handles grow far faster than value and mid-tier. Colgate pushes "regimens" (each premium paste with a matching brush) and launched a mid-tier whitening brush (Brilliant Star) and a premium foaming brush (Total Active Prevention) in FY26-27. Toothbrush production grew 8% in FY26 while Colgate\'s overall production volume fell (AR sustainability section); toothbrush availability is still narrower than toothpaste\'s.' },
    { pair: [
      { type: 'column', title: 'Colgate toothbrush price ladder: ₹10 to ₹299 a handle', unit: '₹ per handle (selected price points)', x: ['Value', 'Value+', 'Mid', 'Mid+', 'Premium', 'Premium+', 'Super-premium', 'Total (2026)'], series: [{ name: '₹ per handle', values: [10, 25, 30, 40, 50, 85, 102, 299], fmt: 'num' }], labels: 'all', highlight: 'Total (2026)', source: 'Investor Day deck (17-Aug-2026)' },
      { type: 'hbar', title: 'Months per toothbrush: India vs the Philippines vs dentists\' advice', unit: 'Months per handle (2025)', x: ['India, rural', 'India, average', 'India, urban', 'Philippines', 'Dentists\' advice'], series: [{ name: 'Months', values: [13.2, 9, 5.9, 6, 3], fmt: 'n1' }], labels: 'all', source: 'Kantar / Nielsen via Investor Day deck; Investor Day transcript' },
    ] },
    { h: 'Personal care: Palmolive' },
    { p: 'Personal care (Palmolive body wash and hand wash) is under 3% of turnover after years of investment. The CEO was blunt at the Investor Day: "this has been an area of disappointment. We\'ve not done a great job with Palmolive." Palmolive leads only the small premium hand-wash segment; brand awareness is ~65% (AR). In 2026 Colgate handed Palmolive\'s e-commerce and direct-to-consumer business end-to-end to Bombay Shaving Company, keeping product, quality and supply chain and the offline trade. Management says the parent could bring other global brands to India "as this trajectory continues", with no time frame; it does not plan to enter low-margin mass categories such as soap.' },
    { callout: '**So what:** toothbrushes are a steady, premiumising adjunct to toothpaste, and we do not model them separately (no disclosure). Personal care is an option, not a forecast: we assume it stays small. A new category or brand from the parent would be the main way Colgate India could grow faster than oral care; there is no sign of one by 30-Sep-2026.' },
  ],
};

module.exports = { toothpaste, brushes, _u: { C, AS, n0, IND } };
