// RHI Magnesita India report, part 3: revenue engine, input costs, plant footprint, moat.
const X = require('./RHIM.ctx');
const { C, D, F, A, AS, BL, n0, n1, b, SA, SQ, QL, yr } = X;
const rup = t => String(t).replace(/Rs ?(?=\d)/g, '₹');
const a25 = yr('FY25'), a26 = yr('FY26'), F26 = C.fy26, yrsE = F.years;
const g = (z, a) => `${z >= a ? '+' : '−'}${Math.abs((z / a - 1) * 100).toFixed(1)}%`;

const revenue = {
  id: 'revenue', nav: 'Volume & price', kicker: 'Revenue', title: 'Revenue: tonnes grow with steel; price is the wild card',
  blocks: [
    { p: `Revenue is tonnes shipped times average price. FY26 shipments were 523 kt (+4.7%) at ₹76,805 a tonne (+4.5%). In Q1FY27 the mix flipped: tonnes fell 6% to 122 kt while price rose 12% to ₹83,175. The CFO said most of the price increase was "nothing but a war surcharge", plus a richer mix (Q1FY27 call). Surcharges can be withdrawn when costs ease, so our full-year FY27 price of ₹82,500 sits slightly below the first quarter's.` },
    { pair: [
      { type: 'column', title: 'Shipments: no clear growth over nine quarters', unit: 'Thousand tonnes', x: QL, series: [{ name: 'Shipments', values: SQ.map(q => q.vol), fmt: 'n1' }], labels: 'all', source: 'Company presentations' },
      { type: 'column', title: 'Managed contracts are a third of revenue', unit: '₹ crore', x: ['FY25', 'FY26'], series: [{ name: 'Own products', values: [a25.own, a26.own].map(Math.round), fmt: 'num' }, { name: 'Refractory management', values: [a25.trm, a26.trm].map(Math.round), fmt: 'num' }, { name: 'Traded goods', values: [a25.traded, a26.traded].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26, revenue note' },
    ] },
    { exhibit: { type: 'table', title: 'How we build revenue', head: ['', 'FY25', 'FY26', ...yrsE], rows: [
      ['Shipments (kt)', n1(a25.vol), n1(a26.vol), ...yrsE.map(y => n1(BL[y].volumeKt))],
      ['growth', '+0.9%', g(a26.vol, a25.vol), ...yrsE.map((y, i) => g(BL[y].volumeKt, i ? BL[yrsE[i - 1]].volumeKt : a26.vol))],
      ['Average realisation (₹ per tonne)', n0(a25.realisation), n0(a26.realisation), ...yrsE.map(y => n0(BL[y].realisation))],
      ['growth', '−3.7%', g(a26.realisation, a25.realisation), ...yrsE.map((y, i) => g(BL[y].realisation, i ? BL[yrsE[i - 1]].realisation : a26.realisation))],
      { hl: true, cells: ['**Revenue (₹ crore)**', `**${n0(A.sales[b - 1])}**`, `**${n0(A.sales[b])}**`, ...F.sales.map(v => `**${n0(v)}**`)] },
    ], source: 'Company presentations; GAM estimates' } },
    { p: rup(BL._volumeWhy) },
    { callout: '**Where we differ from management:** it still expects 7-8% volume growth in FY27. After a −6% first quarter we use 3.5%. If management is right, FY27 revenue would be about 4% higher than ours.' },
  ],
};

const costs = {
  id: 'costs', nav: 'Input costs', kicker: 'Costs', title: 'Costs: magnesia from China, priced in dollars, is the largest swing factor',
  blocks: [
    { p: rup(`Materials and traded goods were Rs${n0(F26.materials + F26.tradedPurchases)} cr in FY26, about ${Math.round((F26.materials + F26.tradedPurchases) / F26.revenue * 100)}% of revenue before stock changes. The main raw materials are magnesia (made from magnesite), alumina, bauxite, zirconia and graphite. The annual report says there is "significant reliance on Chinese imports for several of these materials", and that many long contracts "lack adequate price escalation provisions". That is why costs rise first and prices follow, if at all.`) },
    { exhibit: { type: 'table', title: 'Where costs stand', head: ['Input', 'What has happened', 'Effect on RHIM'], wide: [1, 2], rows: [
      ['Magnesia', 'Fused and dead-burned magnesia dearer on Chinese energy costs, freight and the rupee (Q4FY26 call); magnesite up another 6-8% in two months (Q1FY27 call)', 'Negative for steel products; surcharges covered it in Q1FY27'],
      ['Alumina', 'Stable from the March to the June quarter (Q1FY27 call)', 'Neutral'],
      ['Power, fuel, freight', rup(`Rs${n0(F26.powerFuel)} cr of power and fuel and Rs${n0(F26.freight)} cr of freight in FY26; gas and shipping rose with the West Asia conflict`), 'Negative'],
      ['Rupee', rup(`Purchases in dollars and euros; exchange loss of Rs${n1(F26.fxLoss)} cr in FY26`), 'Negative when the rupee falls'],
      ['Quartzite', 'Own mines (from the Dalmia deal) due to open; bought quartzite costs "almost double" the mining cost (Q4FY26 call)', 'Positive from the second half of FY27, small'],
      ['Recycled material', rup('MINPRO, a 51:49 venture with Khemka Refractories in Odisha: ~Rs35 cr over two years, start-up Q4FY27'), 'Positive from FY28'],
    ], source: 'AR FY26 (P&L notes, risk section PDF p.76); Q4FY26 call (30-May-2026); Q1FY27 call (12-Aug-2026)' } },
    { pair: [
      { type: 'line', title: 'Margin by year, with our forecast', unit: 'EBITDA margin (%, before other income)', x: [...SA.map(a => a.fy), ...yrsE], series: [{ name: 'EBITDA margin', values: [...SA.map(a => a.margin), ...AS.ebitdaMargin], fmt: 'pct' }], labels: 'all', min: 0, max: 22, source: 'Screener.in; GAM estimates from FY27E' },
      { type: 'column', title: 'On the company\'s own measure, two misses in a row', unit: 'Adjusted EBITDA margin, company basis incl. other income (%)', x: ['FY25', 'FY26', 'FY27'], series: [{ name: 'Guidance (mid-point)', values: [14.5, 13.5, 13], fmt: 'n1' }, { name: 'Delivered (FY27: Q1 only)', values: [13.7, 11.9, 14.5], fmt: 'n1' }], labels: 'all', source: 'Q4FY24, Q2FY26 and Q1FY27 calls; AR FY26; Q1FY27 presentation' },
    ] },
    { callout: `**Our assumption:** {{F.ebitdaMargin.0|pct}} in FY27E, about 13.4% on the company's definition and close to its 13% guidance. Q1 was ${C.q1fy27.marginScreener}%; we let some of that go as magnesite and gas costs arrive.` },
  ],
};

const plants = {
  id: 'plants', nav: 'Plants', kicker: 'Footprint', title: 'Eight plants near the steel belts, running at under two-thirds of capacity',
  blocks: [
    { exhibit: { type: 'table', title: 'Where RHIM makes what', head: ['Plant', 'Main products'], wide: [1], rows: C.plants, source: C.plantsSrc } },
    { p: `The 2023 deals took capacity from about 160 kt to about 525 kt a year and filled the gaps in the east and south, close to steel and cement customers. But the plants have not filled: utilisation was 62% in FY24 and 64% in Q3FY26 (company calls). Own production was 340 kt in FY26 against 523 kt sold; the balance was bought in, part of it from the parent group. RHIM also owns two quartzite mines and two small plants that make slide-gate mechanisms, one of them through Ashwath, bought in August 2025.` },
    { callout: '**So what:** spare capacity cuts both ways. RHIM can grow for years with little capex, which is good for cash. But its rivals have spare capacity too, which is why prices are weak.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: real in service and critical parts, missing in bricks',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Evidence', 'Verdict'], wide: [1, 2], rows: D.moat.map(r => r.map(rup)), source: 'AR FY26; Q3FY26, Q4FY26 and Q1FY27 calls; GAM Research' } },
    { callout: '**Honest verdict:** a narrow moat. A company with strong pricing power does not lose eight points of margin in four years. Scale, technology and people on site protect its place at customers; they have not protected its prices.' },
  ],
};

module.exports = { revenue, costs, plants, moat };
