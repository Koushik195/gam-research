// RHI Magnesita India report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./RHIM.ctx');
const { C, D, A, P, n0, n1, b, epsCore, shortName } = X;
const rup = t => String(t).replace(/Rs ?(?=\d)/g, '₹');
const F26 = C.fy26, F25 = C.fy25;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'It sells the lining that protects a furnace, and increasingly the service of looking after it',
  blocks: [
    { p: `Molten steel is poured at about 1,600°C. The vessels that hold it are lined with **refractories**: bricks, castable mixes and precision ceramic parts that survive the heat. The lining wears away, in minutes for some parts and months for others, so customers buy all the time. RHIM makes these products in eight Indian plants, buys more from its parent group to resell, and places staff and robots at customer sites. Steel is about 80% of revenue and cement about 11% (management, FY26 calls); the rest is glass, non-ferrous metals and petrochemicals.` },
    { p: `It earns money in three ways. **Own products** (₹${n0(F26.finishedGoods)} cr) and **traded goods** (₹${n0(F26.tradedGoods)} cr) are sold by the tonne. Under **total refractory management** (₹${n0(F26.trm)} cr) RHIM runs the customer's linings and is paid per tonne of steel made, so doing the job with less material raises its profit. The newest version, "4PRO", adds robots and digital tools; three such contracts have been signed.` },
    { exhibit: { type: 'table', title: 'RHIM in numbers (FY26, consolidated)', head: ['Item', 'FY26', 'FY25'], rows: [
      ['Revenue from operations (₹ cr)', n0(F26.revenue), n0(F25.revenue)],
      ['  Own finished goods', n0(F26.finishedGoods), n0(F25.finishedGoods)],
      ['  Total refractory management', n0(F26.trm), n0(F25.trm)],
      ['  Traded goods', n0(F26.tradedGoods), n0(F25.tradedGoods)],
      ['  Services and other', n0(F26.services + F26.otherOperating), n0(F25.services + F25.otherOperating)],
      ['India / outside India (₹ cr)', `${n0(F26.india)} / ${n0(F26.outside)}`, `${n0(F25.india)} / ${n0(F25.outside)}`],
      ['Shipments / own production (kt)', `${F26.volumeKt} / ${F26.productionKt}`, '500.0 / 326.5'],
      ['EBITDA before other income (₹ cr, margin)', `${n0(A.ebitda[b])} (${A.ebitdaMargin[b].toFixed(1)}%)`, `${n0(A.ebitda[b - 1])} (${A.ebitdaMargin[b - 1].toFixed(1)}%)`],
      ['Goodwill impairment (₹ cr)', n0(-F26.exceptional), 'nil'],
      ['Net profit (₹ cr)', n0(F26.pat), '203'],
      ['EPS: reported / before impairment (₹)', `${F26.eps} / ${n1(epsCore[2026])}`, '9.8 / 9.8'],
    ], source: 'AR FY26 (consolidated statements and notes); company presentations; Screener.in' } },
    { callout: `**So what:** demand is steady because linings wear out, but a third of the tonnes sold are bought in rather than made. RHIM is part manufacturer, part distributor, including for its parent.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From a tidy niche company to the market leader, at a high price',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events', head: ['When', 'What happened'], wide: [1], rows: C.history.map(([w, t]) => [w, rup(t)]), source: 'Annual reports FY22, FY23, FY24, FY26; Q4FY24 call; Upstox (23-Sep-2026)' } },
    { exhibit: { type: 'table', title: 'How the share count grew 72%', head: ['From', 'Shares in issue', 'Why'], wide: [2], rows: C.shares.rows.map(([w, n, t]) => [w, n0(n), rup(t)]), source: C.shares.src } },
    { p: `**Reading the old numbers.** FY20-21 EPS on data sites (₹11.3-11.4) uses the share count before the 2021 merger; on the merged count FY21 EPS was about ₹8.5. Deal shares were added part-way through FY23 and FY24, so EPS for those years uses the average number of shares. Before impairments, EPS was ₹${n1(epsCore[2022])} (FY22), ₹${n1(epsCore[2023])} (FY23), ₹${n1(epsCore[2024])} (FY24), ₹${n1(epsCore[2025])} (FY25) and ₹${n1(epsCore[2026])} (FY26).` },
    { callout: 'The buyers of 2023 have not done well: institutions paid ₹572.70 and the promoter ₹716.83 a share. Dalmia Bharat Refractories, which took its payment in shares, sold most of them at ₹360 in September 2026.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Demand grows with steel; supply is growing faster',
  blocks: [
    { p: rup(D.industry.summary) },
    { exhibit: { type: 'table', title: 'What drives the business', head: ['Driver'], rows: D.industry.drivers.map(d => [rup(d)]), source: D.industry.src } },
    { exhibit: { type: 'table', title: 'The three listed refractory makers', head: ['', 'RHIM (FY26)', 'Vesuvius India (CY25)', 'IFGL (FY26)'], rows: [
      ['Revenue (₹ cr)', n0(A.sales[b]), n0(P.VESUVIUS.revenue), n0(P.IFGLEXPOR.revenue)],
      ['EBITDA margin', `${A.ebitdaMargin[b].toFixed(1)}%`, `${P.VESUVIUS.ebitdaMargin}%`, `${P.IFGLEXPOR.ebitdaMargin}%`],
      ['ROE', `${n1((F26.pat - F26.exceptional) / ((A.netWorth[b] + A.netWorth[b - 1]) / 2) * 100)}% before impairment`, `${P.VESUVIUS.roe}%`, `${P.IFGLEXPOR.roe}%`],
      ['Trailing P/E at 30-Sep-2026 (Screener)', `${n1(P.RHIM.pe)}x`, `${n1(P.VESUVIUS.pe)}x`, `${n1(P.IFGLEXPOR.pe)}x`],
      ['Controlling owner', 'RHI Magnesita (Austria/Netherlands)', 'Vesuvius plc (UK)', 'S.K. Bajoria group (India), with Krosaki Harima (Japan)'],
    ], source: 'Screener.in (Vesuvius India reports calendar years); AR FY26; GAM Research' } },
    { callout: `**So what:** Vesuvius India, whose parent describes its business as molten-metal flow engineering, earns a 17% margin and a 17% return on equity. RHIM sells a wider range, including plain bricks and mixes where price decides, and earned 11%. Vesuvius's margin shows what the better part of this industry can earn; RHIM has to move its mix that way.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does India\'s steel boom reach RHIM? In tonnes, yes. In profit, not yet',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches RHIM', 'Verdict'], wide: [1], rows: [
      ['Steel output growth', 'Shipments +4.7% in FY26, but −6% in Q1FY27; management targets steel and cement growth plus 1-2 points', 'Partly'],
      ['New blast furnaces and coke ovens', '30,000+ tonnes for two coke-oven batteries: "secured" in May, still settling price in August; SAIL Bhilai expansion 6-8 months from talks (Q4FY26 and Q1FY27 calls)', 'Likely, from H2FY27'],
      ['Shift to managed contracts', 'Total refractory management +8% to ₹1,301 cr in FY26; three 4PRO contracts', 'Yes'],
      ['Cement expansion', 'Cement fell from ~13% to ~11% of revenue as rivals cut prices (Q4FY26 call)', 'No'],
      ['Price increases', 'Realisation +12% in Q1FY27, "nothing but a war surcharge" plus mix (CFO)', 'Yes for now; may reverse'],
      ['Exports through the parent', 'Sales outside India ₹389 cr, down 4% in FY26; weak exports were cited for two impairments', 'No'],
    ], source: 'AR FY26; Q3FY26, Q4FY26 and Q1FY27 calls; Q1FY27 presentation' } },
    { callout: '**Verdict:** the steel tailwind is real and reaches revenue. But from FY22 to FY26 lower margins and new shares ate it: revenue doubled, EBITDA rose 14% and EPS before write-offs halved. Our BUY needs only a partial repair, not a return to FY22.' },
  ],
};

module.exports = { business, history, industry, tailwind };
