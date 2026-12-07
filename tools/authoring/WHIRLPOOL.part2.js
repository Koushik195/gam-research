// Whirlpool of India report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./WHIRLPOOL.ctx');
const { C, D, n0, n1, A, b, FY26, Q1 } = X;
const B = C.business, MS = C.marketShare, E = C.elica, rup = s => String(s).replace(/Rs ?/g, '₹');
const mix = B.mixFy26, ef = E.fin;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'Refrigerators and washers, made in three Indian plants; ACs bought in; kitchens through Elica',
  blocks: [
    { p: `Whirlpool of India designs, makes, sells and services home appliances under the Whirlpool brand, licensed from its former parent. Refrigerators were ${mix.refrigerators}% of FY26 standalone sales, washing machines ${mix.washers}% and air conditioners ${mix.ac}%; microwaves, cooking and other products the rest. Refrigerators and washers come from its own plants in Pune, Faridabad and Puducherry; ACs are made by contract manufacturers to its design. Since 2021 it has controlled Elica India, a maker of kitchen hoods, hobs and built-in appliances, and it has owned 100% since March 2026. FY26 consolidated revenue was ₹${n0(A.sales[b])} cr, of which Elica India ₹${n0(ef.FY26[0])} cr. It also earns ₹180-250 cr a year billing engineering services to Whirlpool Corp from its Pune technology centre.` },
    { exhibit: { type: 'table', title: 'What it sells and where it stands', head: ['Category', 'Share of FY26 sales', 'Position', 'Recent trend'], wide: [2, 3], rows: [
      ['Refrigerators', `${mix.refrigerators}% (${B.mixFy25.refrigerators}% in FY25)`, rup(`${MS.directCool}; ${MS.t2}`), 'Market shrank in FY26 (early monsoon); energy-norm changeover in Jan-2026; four-door Luxuriem launched Aug-2026 to fill the 500-litre-plus gap'],
      ['Washing machines', `${mix.washers}% (${B.mixFy25.washers}%)`, rup(MS.washers), rup(`Front-load: ${MS.frontLoad}`)],
      ['Air conditioners', `${mix.ac}% (${B.mixFy25.ac}%)`, 'Single-digit share; outsourced manufacturing', rup(MS.ac)],
      ['Kitchen (Elica India)', `₹${n0(ef.FY26[0])} cr turnover; ${n1(ef.FY26[1] / ef.FY26[0] * 100)}% PBT margin`, 'Hoods, hobs and built-in appliances under the Elica brand', rup(E.growth)],
    ], source: 'AR FY26 (BRSR product shares, AOC-1); Q4FY26 presentation (22-May-2026); Q1FY27 call (6-Aug-2026)' } },
    { pair: [
      { type: 'donut', title: 'Refrigerators are half of sales', unit: '% of FY26 standalone turnover', x: ['Refrigerators', 'Washing machines', 'Air conditioners', 'Other'], series: [{ name: 'Share', values: [mix.refrigerators, mix.washers, mix.ac, mix.other], fmt: 'pct0' }], source: 'AR FY26 (BRSR)' },
      { type: 'column', title: `Elica India: ₹${n0(ef.FY24[0])} cr to ₹${n0(ef.FY26[0])} cr in two years`, unit: '₹ crore', x: ['FY24', 'FY25', 'FY26'], series: [{ name: 'Turnover', values: [ef.FY24[0], ef.FY25[0], ef.FY26[0]].map(Math.round), fmt: 'num' }, { name: 'Profit before tax', values: [ef.FY24[1], ef.FY25[1], ef.FY26[1]].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY24-FY26 (AOC-1)' },
    ] },
    { exhibit: { type: 'table', title: 'The engine room', head: ['', 'What Whirlpool of India has'], wide: [1], rows: [
      ['Plants', rup(B.plants)],
      ['Capacity use', rup(B.utilisation)],
      ['Imports', rup(B.imports)],
      ['R&D and services', rup(`${B.rnd}. ${B.services}`)],
      ['People', rup(B.employees)],
      ['Exports', rup(B.exports)],
    ], source: 'AR FY26; Q1FY27 call; licence and services disclosure (16-Oct-2025)' } },
    { callout: '**How it makes money:** Whirlpool buys steel, copper, aluminium, plastics, compressors and electronics, assembles refrigerators and washers in its own plants and sells them through dealers, chains and e-commerce, earning a 28-31% gross margin (standalone) before a heavy load of advertising, retail executives, service, royalties and e-waste costs. Suppliers fund the stock, so the business needs little capital and throws off cash. The weakness is price: when costs rise, it can recover them only if LG, Samsung, Haier and Godrej also raise prices.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From subsidiary to associate: the Elica deal, a parent selling down, and new licences',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate history and what it did to the numbers', head: ['When', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['1960 / listed', 'Company incorporated in 1960 (Pune); Whirlpool Corp held 75% through Whirlpool Mauritius until 2024', 'Free float of 25%: a scarce, closely held stock'],
      ['Sep-2021', 'Bought 38.25% of Elica India for ₹424.8 cr (49% to 87.25%)', 'FY22 exceptional gain ₹324.6 cr on remeasuring the old 49%; EPS ₹44.64 reported, ~₹22.6 before it; goodwill ₹748 cr'],
      ['FY22-FY23', 'Commodity inflation; a unilateral price rise in 2022 cost market share', 'EBITDA margin 11.2% (FY20) to 6.7% (FY22) and 5.6% (FY23); EPS ₹17.3 in FY23'],
      ['Mar-2024', 'Fire at the Alipur (Delhi) warehouse', 'FY24 exceptional charge ₹18.9 cr; insurance receipts ₹7.0 cr (FY25) and ₹9.9 cr (FY26)'],
      ['Feb-2024', 'Parent sells 24% in a block (~₹1,277)', 'Promoter 75% to 51%; Indian funds 12.6% to 33.7%'],
      ['Sep-2024', 'Bought 9.56% of Elica India for ₹166.6 cr', 'Minority 12.75% to 3.19%'],
      ['Sep-2024 onward', 'CPCB e-waste notification raises recycling prices', 'E-waste expense ₹45 cr (FY24) to ₹84 cr (FY25) and ₹147 cr (FY26); provision ₹143 cr at Mar-2026'],
      ['30-Jan-2025', 'Parent says it will cut to ~20%', 'Stock −20% in a day (lower circuit)'],
      ['16-Oct-2025', 'New 30-year brand licence, 10-year technology licence and R&D services deal with the parent', 'Royalty 1% of major-appliance sales for five years (0.94% of sales paid in FY26), rising to 1.5%; technology fee 0.6%'],
      ['27-Nov-2025', 'Parent sells 11.24% on market at ~₹1,045', 'Promoter 51% to 39.76%; Whirlpool of India no longer a subsidiary of Whirlpool Corp'],
      ['Q3FY26', 'Labour Codes notified (21-Nov-2025)', 'Exceptional charge ₹38.8 cr'],
      ['Jan-2026', 'New energy labels for refrigerators and ACs', 'Full refrigerator changeover in Q4FY26-Q1FY27; costs not fully priced'],
      ['10-Mar-2026', 'Bought the last 3.18% of Elica India for ₹58.6 cr', 'Elica India 100% owned; no minority from FY27'],
      ['22/23-Sep-2026', 'Parent says it is exploring a "control transaction"; press reports a sale of the full 39.76%', 'Stock +20% on 23-Sep; no buyer, price or open offer by 30-Sep'],
    ], source: 'AR FY22, FY24, FY25, FY26; company filings 16-Oct-2025 and 24-Sep-2026; press reports as cited in the parent chapter' } },
    { callout: '**So what for the numbers:** compare years on EPS before one-offs: FY22 is flattered by the Elica gain (₹280 cr after tax), FY24 and FY26 carry small charges. The minority in Elica India (₹2-7 cr of profit a year) disappears from FY27, and Screener\'s net-profit row is put on the owners\' basis so the share count (12.69 cr) is right.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'A slow-growing, crowded market: refrigerators and washers grow in single digits, and nobody leads prices up',
  blocks: [
    { p: `${rup(D.industry.size)} The drivers: ${D.industry.drivers.charAt(0).toLowerCase()}${D.industry.drivers.slice(1)}` },
    { exhibit: { type: 'table', title: 'What moves the industry', head: ['Factor', 'What we know'], wide: [1], rows: [
      ['Weather', rup(D.industry.cyclicality)],
      ['Policy', rup(D.industry.policy)],
      ['Competition', rup(D.industry.competition)],
      ['Costs in 2026', `Crude ${Q1.crude}; rupee ${Q1.inr}; less than 30% of inputs imported but many dollar-linked; e-waste ₹147 cr in FY26 (1.8% of sales)`],
      ['Pricing', 'Prices change monthly; the top two or three brands lead; Whirlpool raised prices twice in April-May 2026 but will not go alone (Q1FY27 call)'],
    ], source: 'Q4FY26 and Q1FY27 calls; AR FY26; Business Today (31-Dec-2025); Newslaundry (14-Jan-2026)' } },
    { callout: '**So what:** appliance demand will keep growing with incomes, but the profit pool has not: Whirlpool\'s margin halved in six years while LG earned 9.8-12.8% (FY26-FY25) on scale and its own compressors and motors. A mid-sized brand that does not lead on price is a price-taker in every cost shock.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach Whirlpool?', title: 'Tailwind test: premiumisation and ACs reach Whirlpool\'s revenue; none has yet reached its margin',
  blocks: [
    { exhibit: { type: 'table', title: 'Does each sector tailwind reach Whirlpool of India?', head: ['Tailwind', 'Does it reach Whirlpool?', 'Evidence', 'Verdict'], wide: [2], rows: [
      ['Premiumisation (frost-free, multi-door, front-load)', 'Partly', 'Front-load volumes +80% and ~5% share; four-door Luxuriem only from Aug-2026; no presence above 500 litres until then', 'Building'],
      ['Room-AC penetration', 'Revenue yes, margin no', 'AC revenue +40% (FY26) and +50% (Q1FY27); ACs earn less than refrigerators and washers and are outsourced', 'Mixed'],
      ['Kitchen appliances', 'Yes', `Elica India +12% (FY26), +26% (Q1FY27); ~15% PBT margin; pricing has covered costs`, 'Strong but small'],
      ['GST cut (Sep-2025)', 'Small', 'The 28% to 18% cut applied to ACs and dishwashers (ACs are 11% of sales)', 'Neutral'],
      ['Energy-efficiency norms', 'A cost', 'Jan-2026 upgrade cost about half as much as the war-related inflation in Q1FY27 and was not fully priced', 'Negative'],
      ['Local manufacturing / PLI', 'Little', 'Own plants for refrigerators and washers; components partly imported; no PLI benefit disclosed', 'Weak'],
    ], source: 'Q4FY26 and Q1FY27 calls and presentations; AR FY26' } },
    { callout: '**Verdict:** the growth tailwinds reach Whirlpool\'s revenue (+12% in Q1FY27), and Elica is a genuine bright spot. The margin tailwinds do not: energy norms, e-waste rules and the cost of chasing share in ACs and front-load washers all push the other way. The investment case needs margin recovery, which the industry structure makes hard.' },
  ],
};

module.exports = { business, history, industry, tailwind };
