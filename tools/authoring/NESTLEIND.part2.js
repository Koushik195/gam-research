// Nestlé India report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./NESTLEIND.ctx2');
const { C, D, PG, SQ, n0, n1, fs, path, ROOT, ASOF, releasedBy, SET, shortName } = X;
const GN = { milk: 'Milk Products & Nutrition', prepared: 'Prepared Dishes & Cooking Aids', confectionery: 'Confectionery', beverages: 'Powdered & Liquid Beverages' };
const BR = { milk: 'Everyday, Milkmaid, Lactogen, NAN, Cerelac, a+', prepared: 'MAGGI noodles, sauces, Masala-ae-Magic; Purina pet food; cereals', confectionery: 'KitKat, Munch, Milkybar, Polo', beverages: 'NESCAFÉ Classic, Sunrise, Gold; ready-to-drink; Nespresso' };
const IP = D.industry.penetration;
// Peers' latest released quarter (Jun-2026) revenue growth, from their Screener files (released by 30-Sep-2026)
const qGrowth = sym => { try { const q = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).tables.quarters; const a = q.periods.indexOf('Jun 2026'), z = q.periods.indexOf('Jun 2025'); return a >= 0 && z >= 0 && releasedBy('2026-06-30', ASOF) ? (q.rows.Sales[a] / q.rows.Sales[z] - 1) * 100 : null; } catch { return null; } };
const PQ = [...SET, 'NESTLEIND'].map(s => [s, qGrowth(s)]).filter(([, g]) => g != null).sort((a, z) => z[1] - a[1]);
const peerMedQ = X.medOf(PQ.filter(([s]) => s !== 'NESTLEIND').map(([, g]) => g));

const business = {
  id: 'business', nav: 'What Nestlé India does', kicker: 'The business', title: 'What Nestlé India does: four food categories, a handful of giant brands, nine factories and 6.2 million shops',
  blocks: [
    { p: `Nestlé India (62.76% owned by Nestlé S.A.) makes and sells packaged food and drinks in India and exports to 28 countries (₹953 cr, 4.1% of FY26 sales). It reports one segment but discloses sales by product group each year. Milk Products & Nutrition (dairy whitener, condensed milk, infant formula and cereals) is the largest at a third of sales but has barely grown; MAGGI noodles and sauces, plus Purina pet food and breakfast cereals, are another third; KitKat and Munch made confectionery the fastest-growing group (+33% in FY26); NESCAFÉ coffee is 16%. It makes most of what it sells in nine factories and buys ~96% of its ingredients in India; a few premium lines (KitKat Pops and Delight, Nespresso, some pet food) are imported from group companies. A Nestlé product reaches two of every three Indian households.` },
    { exhibit: { type: 'table', title: 'The four product groups (FY26, sale of products incl. exports)', head: ['Product group', 'Main brands', 'Sales (₹ cr)', 'Share', 'Value growth', 'Tonnes growth', '₹ per kg'], wide: [1], rows: [
      ...PG.map(g => [GN[g.key], BR[g.key], n0(g.fy26.value), `${g.sharePct}%`, `${g.valueGrowthPct >= 0 ? '+' : ''}${g.valueGrowthPct}%`, `${g.volumeGrowthPct >= 0 ? '+' : ''}${g.volumeGrowthPct}%`, `${g.realisationFy26} (${g.realisationFy25})`]),
      { hl: true, cells: ['**Total**', '', `**${n0(C.productGroups.fy26.total[1])}**`, '**100%**', '**+14.9%**', `**+${((C.productGroups.fy26.total[0] / C.productGroups.fy25.total[0] - 1) * 100).toFixed(1)}%**`, `${Math.round(C.productGroups.fy26.total[1] * 1e4 / C.productGroups.fy26.total[0])}`] },
    ], source: 'AR26 note 24 (class-wise sales); ₹ per kg = sales ÷ tonnes (FY25 in brackets)' } },
    { pair: [
      { type: 'hbar', title: 'Sales mix FY26: milk and Maggi two-thirds, chocolate and coffee growing fastest', unit: 'Sale of products, ₹ crore', x: PG.map(g => GN[g.key]), series: [{ name: 'FY25', values: PG.map(g => Math.round(g.fy25.value)), fmt: 'num' }, { name: 'FY26', values: PG.map(g => Math.round(g.fy26.value)), fmt: 'num' }], labels: 'all', source: 'AR26 note 24' },
      { type: 'hbar', title: 'FY26 growth by group: tonnes vs value', unit: 'Change FY25 → FY26 (%)', x: PG.map(g => GN[g.key]), series: [{ name: 'Tonnes', values: PG.map(g => g.volumeGrowthPct), fmt: 'pct' }, { name: 'Value', values: PG.map(g => g.valueGrowthPct), fmt: 'pct' }], labels: 'all', source: 'AR26 note 24' },
    ] },
    { bullets: [
      '**Channels.** General trade (kirana shops) is still the bulk; direct distribution reaches ~2.2 lakh villages through ~45,300 distributors, re-distributors and wholesale hubs (13,500 in 2021). E-commerce has doubled its share since 2021 and quick commerce (Blinkit, Instamart, Zepto) is a launch pad for new products. Nestlé Professional serves cafés and offices ("535 million serves" in FY26) and is one of the fastest-growing businesses.',
      '**Premium.** Premium products rose from 11% of sales (2021) to 14% (FY26), growing ~5pp faster than the rest (management estimate).',
      '**People and plants.** 8,680 employees; factories at Moga, Choladi, Nanjangud, Samalkha, Ponda, Bicholim, Pantnagar, Tahliwal and Sanand; a tenth is proposed at Khordha (Odisha).',
    ] },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: the 2015 MAGGI crisis, a new year-end, a split, a bonus, a joint venture and a new chairman, all in the numbers',
  blocks: [
    { p: 'Incorporated in 1959 (Nestlé has been in India for ~115 years, management says), Nestlé India is one of the oldest subsidiaries of Nestlé S.A. Five events shape the numbers in this report. The 2015 MAGGI crisis cut that year\'s revenue by 17% and shows how much of the company rests on one brand\'s trust. The change of year-end in 2023 produced a 15-month FY24 that breaks every growth rate unless rebuilt. The 2024 split and 2025 bonus multiplied the share count twenty-fold, and Screener\'s P/E history did not survive the change, so we rebuilt it. The 2024 deals with Dr. Reddy\'s and a Nestlé S.A. subsidiary produced one-off gains in FY25 and a loss-making associate. And the arrival of Manish Tiwary in Aug-2025 coincided with the step-up in advertising and growth.' },
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: C.corporateActions.map(e => [e.date.length > 7 ? X.shortDate(e.date) : e.date, e.event, e.impact]), source: 'AR26 directors\' report and notes 4, 5, 16, 43; Screener.in; press (royalty vote, MD change)' } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: low penetration in noodles, coffee and chocolate is the opportunity; a slowing, inflation-hit consumer is the near-term risk',
  blocks: [
    { p: `Nestlé's categories are big in India but far from saturated. Instant noodles are eaten by ${IP.noodlesMonthly}% of households in a month against ${IP.biscuitsMonthly}% for biscuits and ${IP.saltySnacksMonthly}% for salty snacks, ${IP.noodlesOccasions} times a month against ${IP.biscuitsOccasions}. Coffee reaches ${IP.coffeeUrbanMonthly}% of urban homes monthly against ${IP.teaMonthly}% for tea. Chocolates reach ${IP.chocolatesUrbanQuarterly}% of urban homes in a quarter, Nestlé's chocolates ${IP.nestleChocolatesUrbanQuarterly}%. Annual household penetration is ~${IP.maggiAnnual2025}% for MAGGI, ~${IP.nescafeUrbanAnnual2025}% for NESCAFÉ (urban) and ~${IP.kitkatUrbanAnnual2025}% for KitKat (urban) (Kantar, 2025). Three changes are helping: the Sep-2025 GST cut moved noodles, chocolates, coffee and cornflakes from 12-18% to 5%; quick commerce has made premium and new products easy to try in cities; and rural distribution has caught up. Against that, management itself flagged in Aug-2026 a slowdown in market growth (Nielsen), food inflation after the West Asia conflict and El Niño fears, and rising energy, packaging and freight costs.` },
    { pair: [
      { type: 'hbar', title: 'Headroom: noodles reach a third of homes monthly, biscuits almost all', unit: 'Average monthly household penetration, urban + rural (%)', x: ['Biscuits', 'Salty snacks', 'Instant noodles'], series: [{ name: 'Penetration', values: [IP.biscuitsMonthly, IP.saltySnacksMonthly, IP.noodlesMonthly], fmt: 'pct' }], labels: 'all', highlight: 'Instant noodles', source: 'Kantar household panel, via the Aug-2026 analyst-meet deck' },
      { type: 'hbar', title: 'Coffee and chocolate: Nestlé far below the category', unit: 'Household penetration (%)', x: ['Tea (monthly)', 'Coffee, urban (monthly)', 'Chocolates, urban (quarterly)', 'Nestlé chocolates, urban (quarterly)'], series: [{ name: 'Penetration', values: [IP.teaMonthly, IP.coffeeUrbanMonthly, IP.chocolatesUrbanQuarterly, IP.nestleChocolatesUrbanQuarterly], fmt: 'pct' }], labels: 'all', source: 'Kantar household panel, via the Aug-2026 deck' },
    ] },
    { callout: '**So what:** the long-run case for volume growth above the 4% a year Nestlé managed in 2021-25 is real: penetration, rural reach and premium formats. But two of the drivers of FY26 (the GST cut and a weak FY25 base) are one-offs, and the consumer backdrop management described in Aug-2026 was softening, not strengthening.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: `Tailwind test: the GST cut and Nestlé's own push both reached the numbers; Q1FY27 revenue +${n1(PQ.find(p => p[0] === 'NESTLEIND')[1])}% vs a ${n1(peerMedQ)}% peer median`,
  blocks: [
    { p: `The test is whether Nestlé grew faster than the sector when the tailwinds arrived, and whether the growth was volume. It did. Domestic revenue growth went from 1-5% a quarter in FY25 (real internal growth, i.e. volume and mix, −2% to +2%) to 10.8% in Q2FY26, 18.3% in Q3, 23.1% in Q4 and 25.4% in Q1FY27, with real internal growth of 9%, 16.5%, 22% and 19%. Management says it had no GST-transition dip, which it credits to direct distribution and supplier support. In the Jun-2026 quarter Nestlé's revenue grew faster than all eleven FMCG-set companies. The honest caveat: part of this is base (FY25 was flat) and part is price cuts that bought volume. From Q3FY27 both the GST cut and the advertising step-up are in the base.` },
    { pair: [
      { type: 'column', title: 'Domestic growth and real internal growth by quarter', unit: '% YoY (standalone)', x: C.quarterlyDomestic.rows.map(r => r[0]), series: [{ name: 'Domestic revenue growth', values: C.quarterlyDomestic.rows.map(r => r[1]), fmt: 'pct' }, { name: 'Real internal growth', values: C.quarterlyDomestic.rows.map(r => r[2]), fmt: 'pct' }], labels: 'all', source: 'HDFC Securities (5-Aug-2026), from company releases' },
      { type: 'hbar', title: 'Jun-2026 quarter revenue growth: Nestlé vs the FMCG set', unit: 'Revenue growth YoY, Q1FY27 (%)', x: PQ.map(([s]) => shortName(s)), series: [{ name: 'Growth', values: PQ.map(([, g]) => Math.round(g * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Nestlé India', source: 'Screener.in quarterly results (consolidated), released by 30-Sep-2026' },
    ] },
    { callout: `**Verdict: the tailwind reached Nestlé, and Nestlé amplified it.** Volume-led growth of this size at Nestlé's scale is unusual. But a tailwind that came from a one-time tax cut and a one-time step-up in advertising lifts the level of sales once; it does not keep the growth rate at 20%+. Our forecasts assume growth halves to ~10% from FY28E.` },
  ],
};

module.exports = { business, history, industry, tailwind, GN, BR, PQ, peerMedQ };
