// Diamond Power report, part 3: products and margins, the order book, moat.
const X = require('./DIACABS.ctx');
const { C, D, SQ, F, LB, n0, n1 } = X;
const OB = C.orderBook, MX = C.profile.mix.q1fy27, q = SQ.at(-1);

const products = {
  id: 'products', nav: 'Products & margins', kicker: 'Products', title: 'Medium-voltage cables earn twice what conductors do; mix is the margin',
  blocks: [
    { p: `Diamond Power does not report profit by product, but management gave product EBITDA margins on the Q1FY27 call: LV (1.1kV) cables 8-9%, conductors 9-10%, 11kV cables 14-15%, 33kV ~16%, and 66kV and above 18-22%. In Q1FY27 cables were ₹${n0(MX.cablesCr)} cr of sales (66% of revenue on these values; the same slide's pie shows 63%, with 3% "others") and conductors ₹${n0(MX.conductorsCr)} cr; within cables, 33kV was ₹${n0(q.cables33kv)} cr and 11kV ₹${n0(q.cables11kv)} cr, so medium voltage was about two-thirds of cable sales. 66kV cables were only ₹${n0(q.cables66kv)} cr and 132kV almost nil: the highest-margin products are still to come. Applying the guided margins to the Q1 mix gives ~12-13%, consistent with the company's 12.3% EBITDA margin (including other income) and Screener's 11.2%.` },
    { exhibit: { type: 'table', title: 'Product economics (management, Q1FY27 call) and Q1FY27 sales', head: ['Product', 'EBITDA margin (guided)', 'Q1FY27 sales (₹ cr)', 'Main buyers'], wide: [3], rows: [
      ['LV cables (1.1kV)', '8-9%', '51.4', 'Solar, industry, distribution'],
      ['11kV cables', '14-15%', n1(q.cables11kv), 'Utilities, renewables, data centres'],
      ['22-33kV cables', '~16%', n1(q.cables33kv + 8.7), 'Renewable evacuation, utilities, EPC contractors'],
      ['66kV and above', '18-22%', n1(q.cables66kv + 0.2), 'Transmission utilities, large industry; qualification up to 400kV'],
      ['Conductors (AL-59, AAAC, HTLS)', '9-10%', n1(MX.conductorsCr), 'Transmission projects and utilities'],
    ], source: 'Q1FY27 presentation p.9 (₹ mn: 1.1kV 514, 3.3kV 555, 11kV 1,093, 22kV 87, 33kV 1,907, 66kV 414, 132kV 2); Q1FY27 call. 3.3kV (₹55.5 cr) not shown separately.' } },
    { pair: [
      { type: 'stacked', title: 'Our product build: cables carry the growth', unit: 'Revenue (₹ crore)', x: ['FY26', ...F.years], series: [{ name: 'Cables', values: [X.SA.at(-1).cables, ...LB.cables.map(Math.round)], fmt: 'num' }, { name: 'Conductors', values: [X.SA.at(-1).conductors, ...LB.conductors.map(Math.round)], fmt: 'num' }, { name: 'Others', values: [X.SA.at(-1).others, ...LB.others.map(Math.round)], fmt: 'num' }], minLabel: 300, source: 'Company (FY26 shares); GAM estimates' },
      { type: 'column', title: 'Quarterly EBITDA: ₹13-16 cr in FY25, ₹77 cr in Q1FY27', unit: 'EBITDA before other income (₹ crore)', x: SQ.map(s => s.q), series: [{ name: 'EBITDA', values: SQ.map(s => s.ebitda), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
    { callout: '**Our view:** the margin will follow the share of 33kV-plus cables. Conductors fill the plant but earn 9-10%; every point of revenue shifted from conductors to 33kV cables adds roughly 6 basis points to the group margin. We keep the margin near 11-12% because conductors grow almost as fast as cables in our build, and because 66kV-plus sales are still small.' },
  ],
};

const orders = {
  id: 'orders', nav: 'Order book', kicker: 'Order book', title: `Order book ₹${n0(OB.aug26)} cr: 1.9x FY26 revenue, but over 40% from one group`,
  blocks: [
    { p: `Unexecuted orders rose from ₹${n0(OB.mar24)} cr (Mar-2024) to ₹${n0(OB.mar25)} cr (Mar-2025), ₹${n0(OB.mar26)} cr (Mar-2026) and ₹${n0(OB.aug26)} cr on 11-Aug-2026: conductors ₹${n0(OB.aug26Split.conductors)} cr, cables ₹${n0(OB.aug26Split.cables)} cr (data centres ₹${OB.aug26Split.dataCentre} cr). Management said ~₹2,800 cr of it is to be delivered before Mar-2027 and ₹${OB.fy28Portion} cr in FY28, and that new orders run at ${OB.monthlyIntake.split(';')[0].replace('Rs', '₹')}. Q1FY27 revenue of ₹690 cr plus ~₹2,800 cr from the book already covers ~₹3,500 cr of FY27; our ₹{{F.sales.0|num}} cr needs ~₹500 cr more from orders won and delivered within the year, and the company's ₹4,300-4,500 cr guidance ~₹800-1,000 cr more. Concentration is the weak point: ${OB.adaniShare}.` },
    { exhibit: { type: 'table', title: 'Order-book cover', head: ['', 'Mar-24', 'Mar-25', 'Mar-26', 'Aug-26'], rows: [
      ['Order book (₹ cr)', n0(OB.mar24), n0(OB.mar25), n0(OB.mar26), n0(OB.aug26)],
      ['Next-year revenue (₹ cr)', '1,115', '1,910', '{{F.sales.0|num}} (FY27E)', '–'],
      ['Book ÷ next-year revenue', n1(OB.mar24 / 1115) + 'x', n1(OB.mar25 / 1910) + 'x', n1(OB.mar26 / F.sales[0]) + 'x', '–'],
    ], source: 'Q1FY27 presentation p.10; Screener.in; GAM estimates' } },
    { callout: '**What we watch:** intake from customers other than Adani (the board has asked for the Adani share to fall to ~20% by year-end), and whether data-centre orders reach the ₹1,000 cr target by Mar-2027. A book this concentrated makes the revenue path depend on one group\'s project timing.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Competitive position', title: 'Competitive position: a cheap, integrated plant and a test record; no moat yet',
  blocks: [
    { p: D.moat },
    { exhibit: { type: 'table', title: 'Strengths and weaknesses', head: ['Factor', 'Evidence', 'Score'], wide: [1], rows: [
      ['Asset cost', 'Plant acquired through insolvency for ₹2,400 cr of claims, ₹1,899 cr of them in 0.001% 30-year bonds', 'Strong'],
      ['Integration', 'Own wire-rod mills feeding cables and conductors on one site', 'Good'],
      ['Qualification', '700kV test lab; 145 type tests; supply up to 400kV', 'Good'],
      ['Scale and record', `FY26 revenue ₹1,910 cr vs ₹6,300-28,900 cr at listed peers; three full years of operation`, 'Weak'],
      ['Customer spread', 'Adani group >40% of orders; ~670 active customers', 'Weak'],
      ['Capacity race', 'Polycab, KEI, Apar and new entrants all adding cable capacity', 'Amber'],
    ], source: 'AR FY26; Q1FY27 presentation and call; Screener.in' } },
    { callout: '**Competitive position: AMBER.** The cost of the assets is a real advantage and the plant is qualified for the products that earn most. But the company is a fifth of the size of its listed rivals, sells mostly to one group, and its rivals are expanding into the same medium- and high-voltage cables.' },
  ],
};

module.exports = { products, orders, moat };
