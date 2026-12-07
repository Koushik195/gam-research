// CCL Products report, part 2b: industry (green coffee prices, how instant coffee is made and sold, US tariffs, the West Asia war,
// the rupee) and the tailwind test (does the sector's growth reach CCL?).
const X = require('./CCL.ctx2');
const { n0, C, D } = X;
const CP = C.coffeePrices.rows, T = C.trade;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dmy = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${MON[+m - 1]}-${y}`; };
const rob = lab => CP.find(r => r[0] === lab)[1], cip = lab => CP.find(r => r[0] === lab)[2];

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'The industry: a commodity input that doubled and halved in three years, sold to brands that outsource production; cost-plus pricing keeps CCL\'s margin per kilo intact but swings its revenue and debt',
  blocks: [
    { p: `Instant coffee is a manufacturing step between the coffee farm and the supermarket shelf. Most of it is made from robusta, the cheaper, hardier bean grown mainly in Vietnam, Brazil, Indonesia, Uganda and India. The large brand owners (Nestlé, JDE Peet's, Tata, HUL's Bru) make much of their own; retailers' private labels, regional brands and food-service buyers outsource it to contract manufacturers such as CCL, which reckons it has ~10-11% of that contract market and could reach 1-1.2 lakh tonnes. Demand has been steady: the CEO says coffee drinking barely responds to price, though buyers trade down from freeze-dried to spray-dried when coffee is dear. Prices have not been steady. The ICO's robusta indicator averaged ${rob('Jul-2023')} US cents a pound in July 2023, ${rob('Feb-2025')} in February 2025, when the composite price set a record (${cip('Feb-2025')}), ${rob('Jul-2025')} in July 2025 and ${rob('Jul-2026')} in July 2026, after a weather and El Niño rally lifted the composite 15% in a month. CCL fixes a price per kilo of instant coffee when it signs a contract and buys the green coffee back-to-back, so these swings pass into its revenue and its inventory and borrowings rather than its margin per kilo. That is why its revenue rose 43.5% in FY26 while EBITDA rose 32%, and why its Q1FY27 realisations fell 6% while volume rose 20%.` },
    { p: `**Trade and freight in 2025-26.** US tariffs on most Indian goods went to 50% in August 2025; an executive order in November 2025 then exempted coffee, tea and spices (press reports say including extracts) from the reciprocal tariffs; the Supreme Court struck down those tariffs in February 2026 and a 10% duty applied from then on (Section 122, then Section 301 from 24-Jul-2026). CCL says it used Vietnam as a "fungible second manufacturing base" to keep US customers supplied; it does not disclose how much it sells to the US. The West Asia war (Strait of Hormuz closed on ${dmy(T.westAsia.date)}) raised freight and packing costs in Q1FY27; CCL's Middle East sales are small, but ~30% of its exports are on CIF terms, where it pays the freight. And the rupee fell to ~₹96.6 to the dollar by July 2026, which produced a ₹78 cr FX gain in FY26.` },
    { pair: [
      { type: 'column', title: 'Robusta: 128 → 263 → 167 → 185 US cents/lb (Jul-23 to Jul-26)', unit: 'ICO Robustas group indicator, monthly average (US cents per lb)', x: CP.map(r => r[0]), series: [{ name: 'Robusta', values: CP.map(r => r[1]), fmt: 'num' }], labels: 'all', source: 'ICO Coffee Market Reports (Jul-2023, Feb-2025, Jul-2025, Feb-2026, Jul-2026)' },
      { type: 'column', title: 'FY26 revenue +43.5% = ~19% volume and ~20-25% coffee price; EBITDA +32%', unit: 'FY26 growth (%): volume and price per management (midpoints), revenue and EBITDA reported (Screener)', x: ['Volume (mgmt)', 'Price (mgmt)', 'Revenue', 'EBITDA'], series: [{ name: 'Growth', values: [19, 22.5, 43.5, Math.round((734 / 555 - 1) * 1000) / 10], fmt: 'pct' }], labels: 'all', source: 'Q4FY26 call (8-May-2026); Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'The 2025-26 shocks, dated', head: ['Date', 'Event', 'What it meant for CCL'], wide: [1, 2], rows: [
      ['Feb-2025', 'Green coffee at record prices (ICO composite 354 US c/lb)', 'Inventory and debt peaked (~₹1,950 cr gross in Dec-2024); revenue inflated'],
      ...T.us.map(e => [dmy(e.date), e.event, e.date === '2025-08-27' ? 'Served US customers from Vietnam where needed' : e.date === '2025-11-14' ? 'Coffee relieved of the punitive rate' : '10% duty on Indian goods; Vietnam alternative remains']),
      [dmy(T.westAsia.date), T.westAsia.event, 'Freight and packing costs up in Q1FY27; standalone (India) margins hit'],
      ['Jul-2026', 'Coffee rally: composite +15.4% m/m on Brazil weather and El Niño', 'Higher prices again lift revenue, inventory and working capital'],
    ], source: 'ICO; Free Press Journal (18-Nov-2025); Business Today (23-Jul-2026, 3-Mar-2026); The Week (24-Jul-2026); AR FY26 MD&A; Q1FY27 call' } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: private-label growth, freeze-dried premiumisation and Indian coffee drinking all reach CCL; high coffee prices helped revenue, not profit',
  blocks: [
    { exhibit: { type: 'table', title: 'Does the sector tailwind reach the company?', head: ['Tailwind', 'Evidence', 'Reaches CCL?'], wide: [1, 2], rows: [
      ['Retailers expanding private-label coffee', 'CCL volume +18-20% in FY26 and ~20% in Q1FY27; top-5 customers only ~15% of revenue', '**Yes.** This is the core of the business; ~10-11% of the contract market, with room to ~1-1.2 lakh t'],
      ['Premiumisation to freeze-dried and small packs', 'Freeze-dried utilisation above the 65-70% average; some freeze-dried capacity contracted long-term; small packs ~20% of business', '**Yes, already in the base.** EBITDA per kilo rose from ~₹125-130 to ~₹140; management guides flat for FY27'],
      ['Coffee drinking in India (cafés, quick commerce)', 'Continental ₹440 cr (+47%), >6% urban share in the South, double-digit in Reliance and DMart', '**Yes, but small.** 10% of revenue at a 5-6% margin'],
      ['High green-coffee prices', 'Revenue +43.5% in FY26', '**Revenue only.** Cost-plus pricing: profit per kilo unchanged, working capital and debt up'],
      ['Falling coffee prices (2025-26)', 'Inventory days 208 → 131; net debt −₹643 cr in FY26', '**Cash, yes; profit, no.** Realisations fall (Q1FY27 −6%); lower-margin buyers return (Keynote)'],
      ['A weaker rupee', 'FX gain ₹78 cr in FY26 (₹20 cr in FY25)', '**Yes, so far.** Not a business tailwind we would capitalise'],
      ['Ready-to-drink and new categories', 'Malgudi snacks a "couple of crores"; RTD being explored (AR)', '**Not yet.**'],
    ], source: 'Q4FY26 and Q1FY27 calls; ICRA (30-Jul-2026); AR FY26; Keynote (14-May-2026); GAM Research' } },
    { callout: '**Verdict:** the tailwinds that matter, private label and freeze-dried, reach CCL and explain its volume growth. The FY26 revenue jump was mostly coffee price and will partly reverse; the FY26 profit jump was volume, mix and a weaker rupee. We model B2B volume +15% / +13% / +11%, with realisation −4% in FY27E.' },
  ],
};

module.exports = { industry, tailwind };
