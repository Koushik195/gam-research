// Diamond Power report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./DIACABS.ctx');
const { C, D, SA, P, n0, n1, shortName, CAB } = X;
const PR = C.profile, CAP = PR.capacity, OB = C.orderBook, F26 = C.fy26, Q1 = C.q1fy27;
const fy26 = SA.at(-1);
const sdt = d => { if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return d.replace(/^(\d{4})-(\d{2})$/, (_, y, m) => `${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y}`); const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y}`; };

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'One integrated plant: aluminium rod in, power cables and transmission conductors out',
  blocks: [
    { p: `Diamond Power (brand DICABS) buys aluminium and copper, draws its own wire rod (${n0(CAP.rodsMtpa)} tonnes a year), and makes power cables from 1.1kV to 400kV (${n0(CAP.cablesKmpa)} km a year) and overhead conductors such as AL-59, AAAC and HTLS (${n0(CAP.conductorsMtpa)} tonnes a year), all on one 110-acre campus at Vadadala near Vadodara. It reports a single segment. In FY26 cables were ~${PR.mix.fy26.cables}% of revenue (~₹${n0(fy26.cables)} cr), conductors ~${PR.mix.fy26.conductors}% (~₹${n0(fy26.conductors)} cr) and other products ~${PR.mix.fy26.others}%. Customers are power utilities, transmission and renewable developers, EPC contractors, industry and, newly, data centres; ~670 are active and 200+ are in the order book, but the Adani group accounts for over 40% of it (Q1FY27 call). Exports are negligible today. The company has a 700kV type-test laboratory and 145 products type-tested at CPRI, ERDA and others (Q1FY27 presentation).` },
    { pair: [
      { type: 'hbar', title: 'Cables are ~60% of revenue, conductors ~37%', unit: 'FY26 revenue (₹ crore, from the company\'s shares)', x: ['Cables', 'Conductors', 'Others'], series: [{ name: 'Revenue', values: [fy26.cables, fy26.conductors, fy26.others], fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation p.21 (shares) × FY26 revenue' },
      { type: 'column', title: 'Order book split (11-Aug-2026)', unit: '₹ crore', x: ['Conductors', 'Cables', 'of which data centres'], series: [{ name: 'Orders', values: [OB.aug26Split.conductors, OB.aug26Split.cables, OB.aug26Split.dataCentre].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation p.10' },
    ] },
    { exhibit: { type: 'table', title: 'Capacity and use', head: ['Line', 'Capacity', 'FY26 use', 'Guided use', 'Notes'], wide: [4], rows: [
      ['Wire rod', `${n0(CAP.rodsMtpa)} t a year`, '–', '–', 'Three rod mills; the 1998 mill is being replaced'],
      ['Power cables (LV to EHV)', `${n0(CAP.cablesKmpa)} km a year`, `${CAP.utilFy26.cables}%`, `FY27 ${CAP.utilGuide.fy27.cables}%, FY28 ~${CAP.utilGuide.fy28.cables}%`, CAP.lines],
      ['Conductors', `${n0(CAP.conductorsMtpa)} t a year`, `${CAP.utilFy26.conductors}%`, `FY27 ~${CAP.utilGuide.fy27.conductors}%, FY28 ~${CAP.utilGuide.fy28.conductors}%`, 'AL-59 (Zebra, Moose, Panther), AAAC, HTLS'],
    ], source: 'Q1FY27 presentation pp.5, 13, 21, 23; Q1FY27 call (14-Aug-2026)' } },
    { callout: `**So what:** this is an operating-leverage story on an existing plant. FY26 revenue of ₹${n0(F26.revenueCr)} cr used about a third of cable capacity and a fifth of conductor capacity; management puts the peak revenue potential of the current plant plus additions at ~₹14,000 cr (not by FY29). The questions are how fast it fills, at what product mix, and with how many customers.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'Insolvency, a resolution plan paid mostly in 30-year bonds, a restart, and a QIP',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones', head: ['When', 'What happened'], wide: [1], rows: C.history.map(h => [sdt(h.date), h.what]), source: 'AR FY26 notes 48, 50, 52; Q1FY27 presentation and call; GoodReturns (29-Jul-2026); Screener.in prices' } },
    { callout: '**Corporate actions:** the resolution plan (Jun-2022) extinguished 99% of the old equity and paid creditors ₹2,400 cr: ₹501 cr in cash over five years and ₹1,899 cr in 0.001% bonds repayable after 30 years. The shares were relisted in Sep-2023 after the capital reduction, split 1:10 in Dec-2024 (52.70 cr shares) and increased to 59.81 cr by the ₹1,614 cr QIP at ₹227 on 28-Jul-2026. No dividend has been paid. The criminal cases (CBI, ED) concern the former promoters\' conduct before insolvency; the company was discharged from them in May-2026 (AR FY26 note 52).' },
  ],
};

const peerRows = CAB.map(s => [shortName(s), n0(P[s].revenue), P[s].ebitdaMargin + '%', n0(P[s].mcapCr)]);
const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: power cables and conductors ride the grid build-out; everyone is adding capacity',
  blocks: [
    { p: 'Demand: JM Financial (via Business Today, 2-Sep-2026) puts the domestic wires and cables market at ~₹1.52 lakh cr by FY29 (15% a year) and the part left for incumbents after new entrants at ~10.5% a year. For conductors and high-voltage cables the driver is transmission: the National Electricity Plan takes the network from ~5 lakh to ~6.5 lakh circuit km by 2032 (cited on Apar\'s Q4FY26 call, 28-May-2026), alongside renewable capacity and distribution upgrades. Diamond Power sells mostly 11-33kV cables to utilities, renewable developers and EPC contractors and AL-59 conductors to transmission projects: the project end of the market, not house wires, so it is less exposed to the consumer brands than R R Kabel but more exposed to tenders, utility payments and a few large buyers.' },
    { exhibit: { type: 'table', title: 'Scale against listed cable makers (FY26)', head: ['Company', 'Revenue (₹ cr)', 'EBITDA margin', 'Market value (₹ cr)'], rows: [...peerRows, { hl: true, cells: ['**Diamond Power**', n0(F26.revenueCr), `${fy26.marginPct}%`, n0(X.M.meta.marketCap)] }], source: 'Screener.in; market values at the 30-Sep-2026 close' } },
    { exhibit: { type: 'table', title: 'Competition', head: ['Who', 'What'], wide: [1], rows: D.peers.rivals.map(r => [r.who, r.what]), source: 'Company filings; Business Today (2-Sep-2026)' } },
    { p: `Diamond Power is the smallest of the listed cable makers by revenue (a fifth of R R Kabel's) but, after the 2.9x rise since March, its market value of ₹${n0(X.M.meta.marketCap)} cr is close to Finolex Cables' and R R Kabel's. KEI is the closest overlap in 66kV-plus cables and Apar in conductors; both are adding capacity, as are Polycab and the new entrants. Its case rests on the type-test record and an integrated rod-to-cable plant; we have no independent market-share data (data gap).` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach Diamond Power? In revenue, clearly; in profit, through utilisation',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches revenue?', 'Reaches profit?', 'Evidence'], wide: [3], rows: [
      ['Transmission and distribution spending', 'Yes', 'Yes', `Order book ₹${n0(OB.mar25)} cr (Mar-25) to ₹${n0(OB.aug26)} cr (Aug-26); conductors ₹${n0(OB.aug26Split.conductors)} cr of it`],
      ['Renewables (solar and wind evacuation)', 'Yes, concentrated', 'Yes', 'Adani group >40% of orders; MV cables 29% and LT solar 7.8% of the order book'],
      ['Data centres', 'Starting', 'Yes', `₹${OB.aug26Split.dataCentre} cr of orders; management targets ~₹750 cr of FY27 sales`],
      ['Metal prices', 'Yes', 'Partly', 'Pass-through on most orders; fixed-price orders carry margin risk'],
      ['Exports', 'No', 'No', 'Negligible today; BASEC/UL/CPR approvals in progress'],
    ], source: 'Q1FY27 presentation and call; GAM Research' } },
    { callout: `**Verdict:** the tailwind reaches Diamond Power's revenue directly (Q1FY27 revenue +${Q1.yoy.revenue}%), and its profit through operating leverage: fixed costs are spread over more output as utilisation rises. What it does not yet show is breadth: one customer group dominates orders, and exports are nil.` },
  ],
};

module.exports = { business, history, industry, tailwind };
