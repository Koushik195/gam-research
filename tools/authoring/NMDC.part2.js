// NMDC report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./NMDC.ctx');
const { C, D, SG, n0, n1, pc } = X;
const Y = C.fy26.standalone, H = C.history5y, I = D.industry;
const sh = (v, t) => `${Math.round(v / t * 100)}%`;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'What NMDC does: mines ~53 MT of high-grade iron ore a year and sells it to Indian steelmakers',
  blocks: [
    { p: `NMDC is India's largest iron-ore miner. In FY26 it produced ${n1(C.fy26.volumes.productionMt)} MT and sold ${n1(C.fy26.volumes.salesMt)} MT of lump and fines from two clusters: Bailadila in Chhattisgarh (the Kirandul and Bacheli complexes, ~70% of output; ore moves by the single-track Kirandul-Kottavalasa railway, now being doubled, and from late Sep-2026 a 135 km slurry pipeline) and Donimalai/Kumaraswamy in Karnataka (~30%). The ore is high grade (64-65.5% Fe) and low in phosphorus (~0.05%), which steelmakers value for blending. Its customers are Indian steelmakers: three took 48% of FY26 ore revenue; the named large buyers are JSW, AM/NS, JSPL, NMDC Steel and RINL, plus secondary steel plants around Raipur. NMDC sets its own prices, usually monthly. The Government owns 60.79%.` },
    { exhibit: { type: 'table', title: 'FY26 revenue by line (standalone, ₹ crore)', head: ['Line', 'Revenue', 'Share', 'What it is'], wide: [3], rows: [
      ['Iron ore', n0(Y.ironOre), sh(Y.ironOre, Y.revenue), `${n1(C.fy26.volumes.salesMt)} MT at ₹${n0(C.fy26.volumes.realisation)} a tonne; segment result ₹${n0(C.fy26.segmentResult.ironOre)} cr`],
      ['HR-coil trading', n0(Y.hrCoilTrading), sh(Y.hrCoilTrading, Y.revenue), 'Bought NMDC Steel\'s coils and resold them to ease its cash crunch; ₹16 cr result; "one-off" (management)'],
      ['Pellets', n0(Y.pelletsDomestic + Y.pelletsExport), sh(Y.pelletsDomestic + Y.pelletsExport, Y.revenue), `${n1(C.fy26.volumes.pelletsSoldMt)} MT (1.24 MT exported), made from NMDC ore by KIOCL under job work`],
      ['Power, other', n0(Y.power + Y.others), '0%', 'Wind power in Karnataka'],
      { hl: true, cells: ['**Total (standalone)**', `**${n0(Y.revenue)}**`, '**100%**', `Consolidated ₹${n0(C.fy26.consolidated.revenue)} cr incl. ₹${n0(C.fy26.consolidated.goldLegacy)} cr of gold from Legacy Iron Ore (Australia, 92.84%)`] },
    ], source: 'AR FY26 notes 2.33 and segment note; MD&A table 4.2' } },
    { p: `The cost line that matters is not mining. In FY26 NMDC paid ₹${n0(Y.royaltyAndLevies)} cr of royalty and other levies and ₹${n0(Y.additionalAmount150pc)} cr of "additional amount" (150% of royalty, the price of extending its government leases under the 2021 mining-law change): ₹${n0(Y.royaltyAndLevies + Y.additionalAmount150pc)} cr, ~${Math.round((Y.royaltyAndLevies + Y.additionalAmount150pc) / Y.ironOre * 100)}% of ore revenue and ~₹2,200 a tonne. Employees cost ₹${n0(Y.employeeCost)} cr (${n0(C.profile.employees)} people); the rest is contractors, diesel, explosives, power and pellet conversion. Management says Bailadila's mining cost is ~₹800 a tonne.` },
    { callout: '**The model in one line:** EBITDA ≈ tonnes sold × (price − levies that move with the price − a mining cost of ~₹800-1,000 a tonne). Because levies take ~45% of revenue and follow prices with a lag, a ₹100 price move changes EBITDA by roughly ₹50 a tonne; volume, not price, is what NMDC controls.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: a demerged steel plant, a bonus and an export-duty shock',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and turning points', head: ['When', 'What happened'], wide: [1], rows: C.history.map(h => [h.date, h.event]), source: C.historySrc } },
    { bullets: [
      '**Demerger, Oct-2022:** NMDC built a 3 MTPA steel plant at Nagarnar and handed it to shareholders as NMDC Steel (one share for each NMDC share). The steel plant leaves a legacy: NMDC Steel still owes NMDC ₹6,448 cr (Jun-2026) and NMDC traded its coils in FY26. Because the business changed, we measure NMDC\'s own valuation history from the demerger.',
      '**Bonus, Dec-2024:** two free shares for each share held; per-share figures in this report are bonus-adjusted (879.18 cr shares).',
      '**Export duty, 2022:** the 50% duty imposed in May-2022 (cut back in Nov-2022 to 30% on high-grade ore, still in force) shut India\'s ore out of seaborne markets, so NMDC\'s prices are set against domestic supply and import parity, not export parity.',
      '**Mining law, 2021 and 2026:** the 2021 amendment let government companies keep their leases on paying the 150% additional amount; the 2026 amendment stopped states from taxing mineral rights retrospectively, which removed most of the ₹15,786 cr Karnataka tax NMDC had flagged.',
    ] },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: India mines ~310 MT of ore for its own steel mills; NMDC is the largest merchant seller',
  blocks: [
    { p: `${I.supply} ${I.demand}` },
    { p: `${I.pricing} ${I.levies}` },
    { pair: [
      { type: 'hbar', title: 'Where India\'s ore comes from (FY26, MT)', unit: 'Iron ore production (million tonnes)', x: ['Odisha', 'Chhattisgarh', 'Karnataka', 'NMDC (both states)'], series: [{ name: 'FY26', values: [157, 53, 49.5, 53.2], fmt: 'n1' }], labels: 'all', highlight: 'NMDC (both states)', source: 'SteelOrbis/BigMint (Apr-2026, government data); AR FY26' },
      { type: 'line', title: 'NMDC list prices in 2026: up in Jun, down in Jul-Aug, lump up in Sep', unit: '₹ per tonne (FOR mine, ex levies)', x: C.listPrices.map(p => p.from.slice(5)), series: [{ name: 'Lump', values: C.listPrices.map(p => p.lump), fmt: 'num' }, { name: 'Fines', values: C.listPrices.map(p => p.fines), fmt: 'num' }], labels: 'all', source: 'NMDC price notifications as reported (Apr-Sep 2026); x-axis = effective date (month-day, 2026)' },
    ] },
    { callout: '**So what:** demand is not NMDC\'s constraint (its customers are all expanding and the export duty keeps ore at home); supply competition is. Odisha merchant output rose 15% in FY26 and steelmakers are adding captive mines (JSW, AM/NS, JSPL, Lloyds Metals). NMDC\'s answer is volume at the lowest delivered cost into central and southern India.' },
  ],
};

const Q = SG.quarterly;
const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: steel demand reaches NMDC as volume, not as price',
  blocks: [
    { exhibit: { type: 'table', title: 'Does the steel boom reach NMDC\'s numbers?', head: ['Tailwind', 'Reaches NMDC?', 'Evidence'], wide: [2], rows: [
      ['India adds steel capacity (300 MT target by 2030-31)', '**Yes, as volume**', `Sales ${n1(H.salesMt[1])} MT (FY23) → ${n1(H.salesMt[4])} MT (FY26), +${Math.round((Math.pow(H.salesMt[4] / H.salesMt[1], 1 / 3) - 1) * 100)}% a year; production +26% in Apr-Aug 2026`],
      ['Higher steel prices', '**Partly**', `Realisation ₹4,565 (FY23) → ₹5,135 (FY25) → ₹4,921 (FY26); Q1FY27 ₹5,548, but list prices cut in Jul and Aug-2026`],
      ['Price rises flow to profit', '**About half**', 'Levies are ~45% of revenue and are set off the same prices (with a lag): royalty plus additional amount rose 30% in Q1FY27 against +4% realisation'],
      ['New mines and evacuation', '**From FY27-28**', 'Rail doubling by Dec-2026 (~28-30 → ~40 MT capacity), slurry pipeline commissioned in late Sep-2026, Deposit 4/13 via NCL'],
      ['Captive mining by customers', '**Against NMDC**', 'JSW, AM/NS, JSPL and Lloyds Metals add own ore; Odisha merchant supply +15% in FY26'],
    ], source: 'AR FY26; company decks; Q4FY26 call; SteelOrbis/BigMint' } },
    { pair: [
      { type: 'column', title: 'Tonnes sold: 38 MT in FY23, 50 MT in FY26', unit: 'Iron ore sold (million tonnes)', x: H.fy, series: [{ name: 'Sales', values: H.salesMt, fmt: 'n1' }], labels: 'all', source: 'AR FY26 MD&A table 4.1' },
      { type: 'column', title: 'Realisation per tonne: ₹4,921 in FY26, ₹5,548 in Q1FY27', unit: 'Iron ore revenue ÷ tonnes sold (₹)', x: Q.map(q => q.q), series: [{ name: 'Realisation', values: Q.map(q => q.realisation), fmt: 'num' }], labels: 'all', source: 'Company decks (Q4FY26, Q1FY27)' },
    ] },
    { callout: `**Verdict:** the tailwind is real but it arrives as tonnes, and only if NMDC can move them. Price upside is shared with the state through levies, and NMDC cuts prices when Odisha supply or steel prices soften (twice in Jul-Aug 2026). That is why we model flat prices and let volume drive EBITDA ${pc((X.F.ebitda[2] / X.A.ebitda[X.b] - 1) * 100)} over FY26-29E.` },
  ],
};

module.exports = { business, history, industry, tailwind };
