// Delhivery report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./DELHIVERY.ctx');
const { C, D, F, A, n0, n1, sa, sq, Q1, FY26, BS } = X;
const rs = s => String(s).replace(/Rs ?(?=\d)/g, '₹');
const f26 = sa('FY26'), f25 = sa('FY25');
const share = v => Math.round(v / FY26.revenueServicesMgmt * 100);

const business = {
  id: 'business', nav: 'What Delhivery does', kicker: 'The business', title: 'One national network, four services: e-commerce parcels are two-thirds of revenue',
  blocks: [
    { p: rs(`Delhivery moves parcels and freight across India. ${C.business.what}`) },
    { p: rs(C.business.scale) },
    { exhibit: { type: 'table', title: 'Service lines, FY26', head: ['Service line', 'What it is', 'Revenue (₹ cr)', 'Share', 'Adjusted EBITDA (₹ cr)', 'Volume'], wide: [1], rows: [
      ['Express Parcel', 'E-commerce and D2C parcels: pick-up, sort, line-haul, last-mile delivery and returns', n0(f26.expressRevenue), share(f26.expressRevenue) + '%', `${n0(f26.transportAdjEbitda)} (with PTL)`, `${n0(f26.expressShipmentsMn)} mn parcels (+${n1((f26.expressShipmentsMn / f25.expressShipmentsMn - 1) * 100)}%)`],
      ['Part-truckload (PTL)', 'B2B freight that does not fill a truck, through freight service centres', n0(f26.ptlRevenue), share(f26.ptlRevenue) + '%', 'in Transport', `${n0(f26.ptlTonnesK)}K tonnes (+${n1((f26.ptlTonnesK / f25.ptlTonnesK - 1) * 100)}%)`],
      ['Supply Chain Services', 'Warehousing and fulfilment for brands, tied to the transport network', n0(f26.scsRevenue), share(f26.scsRevenue) + '%', n0(f26.scsAdjEbitda), '–'],
      ['Others', 'Full truckload and cross-border', n0(f26.othersRevenue), share(f26.othersRevenue) + '%', n0(f26.othersAdjEbitda), '–'],
      ['New initiatives', 'Delhivery Local (intra-city), Rapid, Delhivery Direct (consumer shipping), financial services', n0(f26.newRevenue), share(f26.newRevenue) + '%', n0(f26.newAdjEbitda), '–'],
      { hl: true, cells: ['**Total (revenue from services)**', '', `**${n0(FY26.revenueServicesMgmt)}**`, '**100%**', `**${n0(f26.adjEbitda)}**`, ''] },
    ], source: 'Q4FY26 earnings presentation slides 7, 9 and 18. Adjusted EBITDA is the company\'s: after allocable corporate overheads and actual rent paid, before ESOP cost and Ecom integration cost.' } },
    { pair: [
      { type: 'column', title: 'Express parcels: 752 mn (FY25) → 1,054 mn (FY26)', unit: 'Shipments (million)', x: ['FY25', 'FY26', 'Q4FY25', 'Q4FY26', 'Q1FY26', 'Q1FY27'], series: [{ name: 'Express shipments', values: [f25.expressShipmentsMn, f26.expressShipmentsMn, sq('Q4FY25').expressShipmentsMn, sq('Q4FY26').expressShipmentsMn, sq('Q1FY26').expressShipmentsMn, sq('Q1FY27').expressShipmentsMn], fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 earnings presentations' },
      { type: 'column', title: 'Revenue per parcel is falling: ₹71 (FY25) → ₹63 (FY26) → ₹58 (Q1FY27)', unit: 'Express revenue ÷ shipments (₹, our arithmetic)', x: ['FY25', 'FY26', 'Q1FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'Revenue per parcel', values: [f25.expressRevenue / f25.expressShipmentsMn * 10, f26.expressRevenue / f26.expressShipmentsMn * 10, sq('Q1FY26').expressRevenue / sq('Q1FY26').expressShipmentsMn * 10, sq('Q4FY26').expressRevenue / sq('Q4FY26').expressShipmentsMn * 10, sq('Q1FY27').expressRevenue / sq('Q1FY27').expressShipmentsMn * 10].map(v => Math.round(v * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'Presentations; GAM arithmetic (₹ crore ÷ million parcels × 10)' },
    ] },
    { callout: '**So what:** Delhivery is a volume business. Express parcels grew 40% in FY26 and 55% in Q1FY27, partly by taking over Ecom Express\'s customers, but each parcel brings in less money because the new volume is smaller, lighter parcels. Profit depends on cost per parcel falling faster than revenue per parcel.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a Gurugram start-up (2011) to the largest listed parcel network, built with ~₹5,200 cr of IPO money and two acquisitions',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['2011', rs(C.history[0].event), 'Venture-funded losses for a decade'],
      ['FY22', 'Spoton Logistics (PTL) acquired; bonus issue 9:1 (27-Sep-2021)', 'Revenue +89% in FY22 to ₹6,882 cr; PTL built on Spoton\'s network'],
      ['May-2022', 'IPO of ₹5,235 cr at ₹487 a share; listed 24-May-2022', 'Cash and investments jumped; other income ₹300-450 cr a year since'],
      ['FY24', 'Spoton merged into Delhivery', 'PTL margins rebuilt from −3.0% (FY24) to 11.0% (FY26)'],
      ['FY25', 'First full year of profit; change in depreciation lives', 'PAT ₹162 cr; depreciation down ₹230 cr on the change in estimates'],
      ['18-Jul-2025', `Ecom Express becomes a subsidiary (99.87% for ~₹${n0(C.ecom.consideration)} cr; 100% from 10-Dec-2025)`, `Goodwill ₹${n0(C.ecom.goodwill)} cr; ₹${n0(FY26.integrationCost)} cr of integration costs in FY26; express volumes +55% in Q1FY27`],
      ['FY26', '1 billion+ express parcels; free cash flow after leases positive', `Revenue ₹${n0(FY26.revenue)} cr, EBITDA ₹${n0(A.ebitda[X.b])} cr, PAT ₹${n0(FY26.pat)} cr`],
    ], source: 'AR FY26 (notes 14, 36, directors\' report); Q4FY26 presentation; Screener.in' } },
    { p: rs(`**The Ecom Express deal.** ${C.ecom.note} Ecom was a large loss-making rival (₹${n0(C.ecom.preAcqLossFY26)} cr pre-tax loss in the three and a half months before the deal), so the purchase was as much about removing capacity and price competition as about buying volume. Management guided ~₹300 cr of cash integration cost; ₹${n0(FY26.integrationCost)} cr was spent in FY26 and ₹${Q1.integrationCost} cr in Q1FY27.`) },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Express parcels are consolidating into a two-player outsourced market; B2B freight is still fragmented',
  blocks: [
    { p: rs(D.industry.structure) },
    { p: rs(`**Insourcing.** ${D.industry.insourcing}`) },
    { bullets: [
      '**Who ships:** the large marketplaces (Meesho, Flipkart, Amazon) and tens of thousands of D2C brands and small sellers (54,096 active customers in Q1FY27). Marketplaces run their own logistics arms as well, and give third parties the volume they choose not to carry.',
      '**What drives cost:** line-haul trucks and fuel, sort-centre labour and last-mile riders (partner agents rose from 52,225 to 82,768 in a year). Fuel and minimum wages are the two inflation lines that hit Q1FY27.',
      '**What drives price:** the share of volume held by a few large shippers, and how much spare capacity rivals carry. Management says pricing has held since Ecom left the market.',
      '**PTL:** B2B part-truckload is sold to manufacturers and distributors by weight; Delhivery calls itself the fastest-growing PTL player (2 mn tonnes in FY26, +17.4%).',
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the e-commerce tailwind reach Delhivery? Volume yes, price only partly, profit slowly',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Question', 'Evidence', 'Verdict'], wide: [1], rows: [
      ['Is demand growing?', `Express parcels +${n1((f26.expressShipmentsMn / f25.expressShipmentsMn - 1) * 100)}% in FY26 and +${Math.round((Q1.expressShipmentsMn / Q1.expressShipmentsQ1FY26Mn - 1) * 100)}% in Q1FY27 (Ecom included); guidance +20-30% for FY27`, '**Yes**'],
      ['Is Delhivery gaining share?', 'Ecom Express absorbed; JM sees a duopoly with Shadowfax; volume growth well ahead of e-commerce growth', '**Yes**'],
      ['Does it reach revenue?', `Express revenue +${n1((f26.expressRevenue / f25.expressRevenue - 1) * 100)}% in FY26 vs volume +${n1((f26.expressShipmentsMn / f25.expressShipmentsMn - 1) * 100)}%: revenue per parcel fell ~10%`, '**Partly**'],
      ['Does it reach margins?', `Express service EBITDA margin ${n1(f26.expressServiceEbitda / f26.expressRevenue * 100)}% in FY26 (${n1(f25.expressServiceEbitda / f25.expressRevenue * 100)}% FY25), 18.8% in Q4FY26, 15.6% in Q1FY27 on fuel and wages`, '**Partly**'],
      ['Does it reach shareholders?', `EBITDA ₹${n0(A.ebitda[X.b])} cr in FY26 but PAT ₹${n0(FY26.pat)} cr after depreciation; free cash flow after leases ₹${n0(C.cashflow.FY26.fcfMgmt)} cr`, '**Not yet**'],
    ], source: 'Presentations Q4FY26, Q1FY27; Q1FY27 call; JM Financial 19-Jun-2026; GAM Research' } },
    { callout: '**Verdict:** the tailwind clearly reaches Delhivery\'s volumes and, after Ecom, its market position. It reaches profit only as fast as the network absorbs the new, smaller parcels and passes on fuel and wage inflation. That conversion, not demand, is the investment question.' },
  ],
};

module.exports = { business, history, industry, tailwind };
