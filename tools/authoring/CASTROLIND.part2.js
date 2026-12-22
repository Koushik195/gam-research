// Castrol India report, part 2: the business, history and the industry (lubricant demand, the parc, base oil and the EV test).
const X = require('./CASTROLIND.ctx');
const { C, D, SG, n0, n1, SA } = X;
const NW = C.business.network, IN = D.industry;

const business = {
  id: 'business', nav: 'What Castrol does', kicker: 'The business', title: 'What Castrol does: blends and sells branded engine oil to India\'s 328 million vehicles through 160,000 shops and 50,000 workshops',
  blocks: [
    { p: `Castrol India buys base oil and additives, blends them at three plants (Patalganga, Silvassa, Paharpur) and sells ~250 million litres a year of branded lubricants: engine oils for motorcycles and scooters (Activ, Power1), cars (GTX, Magnatec, EDGE) and trucks, tractors and buses (CRB), plus gear and transmission oils, greases, coolants and car-care products, and industrial and marine lubricants. It has no subsidiaries; its only investment outside the business is a minority stake in TVS Automobile Solutions (ex-Ki Mobility). Most of the volume goes through the retail aftermarket: the vehicle owner or mechanic buys a pack at an auto-parts shop or a workshop when the oil is changed. That is why the brand and the mechanic matter more than the vehicle maker, and why Castrol spends more on sales promotion and mechanic loyalty (₹315 cr in CY25) than on advertising (₹164 cr).` },
    { exhibit: { type: 'tiles', title: 'Castrol India in numbers (Jun-2026)', tiles: [
      { k: 'Retail outlets', v: `~${n0(NW.retailOutlets / 1000)}K`, d: `incl. ${n0(NW.ruralOutlets / 1000)}K rural; ${n0(NW.ruralServiceExpress)} Rural Service Express` },
      { k: 'Workshops', v: `${n0((NW.bikeWorkshops + NW.carWorkshops) / 1000)}K`, d: `${n0(NW.bikeWorkshops / 1000)}K bike, ${n0(NW.carWorkshops / 1000)}K car; ${NW.castrolAutoService} Castrol Auto Service` },
      { k: 'Mechanics in loyalty programme', v: '~700K', d: 'the people who choose the oil' },
      { k: 'Volume, CY25', v: '~252 mn litres', d: '+8% (MOSL, company data)' },
      { k: 'Plants', v: '3', d: 'Patalganga, Silvassa, Paharpur; 14 depots' },
      { k: 'Employees', v: `${NW.employees}`, d: 'permanent, Dec-25' },
    ], source: 'Q2CY26 investor deck and call (5/21-Aug-2026); May-2026 deck; AR CY25' } },
    { exhibit: { type: 'table', title: 'Where the business comes from (management\'s ranges; not reported as segments)', head: ['Pool', 'Share of sales', 'Growth', 'Margin', 'EV exposure'], wide: [4], rows: SG.mix.map(m => [m.segment, m.share, m.growth, m.margin, m.ev]), source: `${SG.mixSrc}` } },
    { callout: '**What matters for the stock:** Castrol is a brand and distribution business riding on a commodity. Volume follows the vehicle parc and kilometres driven, value follows the brand and mix (synthetics, premium grades), and the margin follows base oil and the rupee, which Castrol passes on with a lag. EVs threaten the engine-oil pool slowly, two-wheelers first.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: 116 years in India, 26 under bp, and from 2026 a private-equity owner',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones', head: ['Year', 'Event', 'Impact'], wide: [1], rows: C.history.map(h => [h.year, h.event, h.impact || '–']), source: C.historySrc } },
    { p: `Castrol has been in India since 1910 and listed since 1983 (Castrol UK then held 40%; Castrol Limited holds 51% today). bp bought Castrol (Burmah Castrol) in 2000. In February 2025 bp put Castrol under strategic review as part of its reset towards oil and gas; on 24-Dec-2025 it agreed to sell 65% of the global Castrol business to Stonepeak, an infrastructure investor, at an enterprise value of US$10.1 bn, keeping 35%. Because Castrol India's 51% holder sits inside that group, the deal triggers an indirect open offer to Indian minorities (see "The bp-Stonepeak deal and the open offer").` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry & the EV test', kicker: 'Industry', title: 'India\'s lubricant market: ~5.6 bn litres growing ~3% a year; the engine-oil pool follows a 328 mn-vehicle parc that EVs will erode slowly, two-wheelers first',
  blocks: [
    { p: IN.size },
    { p: `${IN.castrolShare} ${IN.drivers}` },
    { pair: [
      { type: 'column', title: 'Castrol volume vs revenue growth: price did the work in CY21-22, volume since', unit: 'YoY growth (%)', x: SA.map(a => a.fy), series: [{ name: 'Volume', values: SA.map(a => a.volumePct), fmt: 'pct0' }, { name: 'Revenue', values: SA.map(a => a.revenueGrowthPct), fmt: 'pct0' }], labels: 'all', source: 'MOSL volumes (company data); AR revenue' },
      { type: 'hbar', title: 'Vehicle parc, Mar-2026 (~328 mn)', unit: 'Million vehicles', x: ['Two-wheelers', 'Cars and utility vehicles', 'Commercial vehicles', 'Others (tractors, 3W)'], series: [{ name: 'Parc', values: [243, 50, 12, 23], fmt: 'num' }], labels: 'all', source: 'Castrol 2Q26 investor deck (slide 10); others = GAM residual' },
    ] },
    { h: 'The EV test' },
    { p: IN.ev },
    { exhibit: { type: 'table', title: 'How fast could EVs cut Castrol\'s engine-oil litres? (GAM illustration)', head: ['', 'Two-wheelers', 'Cars', 'Commercial vehicles'], rows: [
      ['EV share of new sales, 2025 (FADA)', '6.2%', '4.1%', '<1% (buses higher)'],
      ['Share of Castrol sales (management ranges)', '~35-40% (GAM est.)', '15-20%', '~20-25% (GAM est.)'],
      ['EV share of the parc, 2025 (GAM est.)', '~3%', '~1%', '<1%'],
      ['If EV sales reach 30% / 10% / 5% by 2030: parc share 2030 (GAM est.)', '~12%', '~4%', '~2%'],
      ['Drag on Castrol volume growth, 2026-30 (GAM est.)', '~0.6-0.8pp a year', '~0.1-0.2pp', '~0.1pp'],
    ], source: 'FADA via AR CY25 MD&A; company mix ranges (Q1CY26 call); GAM estimates (parc turnover ~10-12 years); illustrative, not a forecast input' } },
    { p: `**Base oil and additives.** ${IN.baseOil}` },
    { callout: '**Our read:** the lubricant market grows with the economy (~3% a year in litres), Castrol has grown 1.5-2x faster on rural expansion, synthetics and share gains in cars, and EVs will take roughly 1pp a year off its volume growth by the end of the decade. That supports ~5% volume growth, not the 8% of CY25. The bigger near-term swing is base oil: the Middle East war has made 2026 a pricing year.' },
  ],
};

module.exports = { business, history, industry, _u: { n1 } };
