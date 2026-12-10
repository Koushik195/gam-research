// Data Patterns report, part 3: order book, programmes (the options), competitive advantage.
const X = require('./DATAPATTNS.ctx');
const { C, D, F, A, n0, n1, pc, rup, SA, SQ, QL, b } = X;
const OB = C.orderBook, Q1 = C.q1fy27, F26 = C.fy26, G = C.guidance, PR = C.programmes;
const fyOB = SA.filter(a => a.orderBookEnd);
const cover = Q1.orderBookEnd / A.sales[b];
const mixRows = Object.entries(OB.productMixJun26).sort((x, y) => y[1] - x[1]);
const MN = { amc: 'Maintenance contracts (AMC)', radar: 'Radar', avionics: 'Avionics', ew: 'EW', services: 'Services', others: 'Others', ate: 'ATE', fcs: 'Fire control (BrahMos)', naval: 'Naval systems' };

const orders = {
  id: 'orders', nav: 'Order book', kicker: 'Orders', title: 'The order book: about one year of revenue; growth depends on unsigned orders',
  blocks: [
    { p: `Data Patterns' firm order book was ₹${n0(Q1.orderBookEnd)} cr on 30-Jun-2026, ${n1(cover)}x FY26 revenue. That is thin for a company whose largest contracts take 18-36 months to execute, and it has not grown since FY24 (₹1,083 cr). FY26 inflow tripled to ₹${n0(F26.ordersWon)} cr, but ₹288 cr of it was a single IMD weather-radar development and service order, and services and maintenance now make up ${OB.mixQ1fy27.services}% of the book (4-13% in FY22-25): revenue that is billed only as the service is delivered, over 4-5 years. Q1FY27 orders fell 36% to ₹${n0(Q1.orders)} cr. Management adds ₹${n0(Q1.negotiated)} cr of negotiated but unsigned orders to reach "₹${n0(Q1.orderBookInclNegotiated)} cr including orders negotiated", and targets a further ~₹2,000 cr of FY27 inflow. The biggest negotiated programme "has been stretched by more than 1.5 years"; the customer took "an additional extension for another 2 months" in July (CMD).` },
    { pair: [
      { type: 'column', title: 'Order book ÷ revenue: ~2x in FY23-24, ~1x since', unit: 'Order book at year end ÷ that year\'s revenue (x)', x: fyOB.map(a => a.fy), series: [{ name: 'Cover', values: fyOB.map(a => Math.round(a.orderBookEnd / a.rev * 10) / 10), fmt: 'x' }], labels: 'all', source: 'Q1FY27 investor presentation (order book); Screener.in revenue; GAM calculation' },
      { type: 'hbar', title: 'Maintenance contracts are the largest slice of the book', unit: 'Order book by product, 30-Jun-2026 (% of ₹928 cr)', x: mixRows.map(([k_]) => MN[k_]), series: [{ name: 'Share', values: mixRows.map(([, v]) => v), fmt: 'pct' }], labels: 'all', highlight: 'Maintenance contracts (AMC)', source: 'Q1FY27 investor presentation' },
    ] },
    { exhibit: { type: 'table', title: 'Largest orders won in FY26 and Q1FY27 (₹ crore)', head: ['Period', 'Product', 'Customer', 'Type', 'Value'], rows: [
      ...OB.topOrdersFy26.map(r => ['FY26', ...r.slice(0, 3), n0(r[3])]),
      ...OB.topOrdersQ1fy27.slice(0, 4).map(r => ['Q1FY27', ...r.slice(0, 3), n0(r[3])]),
    ], source: 'Q1FY27 investor presentation (major orders received)' } },
    { exhibit: { type: 'column', title: 'Quarterly revenue: Q4 and the odd big delivery decide the year', unit: 'Revenue (₹ crore)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' } },
    { callout: `**Our view:** our FY27E revenue (₹{{F.sales.0|num}} cr, +${Math.round(F.salesGrowth[0])}%) needs about ₹${n0(F.sales[0] - Q1.revenue)} cr in Q2-Q4 against a firm book of ₹${n0(Q1.orderBookEnd)} cr, a third of it long-dated services: achievable only if part of the negotiated orders is signed and executed within the year, as happened in FY26. FY28-29E (+${Math.round(F.salesGrowth[1])}%, +${Math.round(F.salesGrowth[2])}%) need the ₹2,000 cr inflow target to be broadly met. We think that is likely in time, but the timing risk is large and is why we sit at the bottom of the guidance.` },
  ],
};

const programmes = {
  id: 'programmes', nav: 'Programmes & options', kicker: 'Growth options', title: 'The options: jammer pods, seekers, air-defence radars, counter-drone and exports; none yet signed for production',
  blocks: [
    { exhibit: { type: 'table', title: 'What management is working on (as described on 15-May and 31-Jul-2026)', head: ['Programme', 'Status', 'Size (management)', 'In our numbers?'], wide: [1], rows: [
      ['Su-30 self-protection jammer pod (EW)', rup(PR.jammerPod), 'Two contract opportunities, ~₹7,000 cr in total', 'Small, from FY29E (EW growth)'],
      ['BrahMos RF seeker', rup(PR.brahmos), 'Not quantified', 'Partly (others line from FY28E)'],
      ['Air-defence / space-surveillance radars (repeat)', 'Delivered; customers want more systems "across India"', '"A few thousands of crores" in 1.5-2 years', 'Partly (radar +21-23% a year)'],
      ['Hawk fire-control radar (MiG-29/Su-30 upgrades)', rup(PR.hawkRadar), 'Not quantified', 'No'],
      ['Counter-drone (radar, ELINT, jamming)', rup(PR.counterDrone), '"Several hundred crores" this year (CMD), not in the ₹2,000 cr target', 'No'],
      ['Exports (UK, Europe, US civil aviation)', rup(PR.exports), '"Multi-million-dollar" orders expected "in the next few months"', 'No separate line'],
      ['Satellites', 'Design work only; decision in 3-4 months depending on government funding (31-Jul-2026)', 'Not quantified', 'No'],
    ], source: 'Q4FY26 call (15-May-2026); Q1FY27 call (31-Jul-2026); Q1FY27 presentation' } },
    { bullets: [
      `**Addressable market.** The CMD sizes it at ~₹40,000 cr (₹30,000 cr from products in development plus ₹10,000-12,000 cr of repeat business), but would not say over how many years: "I have no control over the market when it will happen." Against FY26 revenue of ₹${n0(A.sales[b])} cr the opportunity is large; the question is timing and win rate.`,
      '**Development is funded by the company.** "We took money from the QIP to fund such development programs" (CMD): the jammer pod, radars and communication systems were built before contracts. This is the source of the IP moat, but also why employee cost rises ahead of revenue and why some development cost is capitalised.',
      '**Competition for each option is real.** On the Hawk radar for the Su-30, DRDO\'s development partner for a related radar is Astra Microwave; Data Patterns is developing "in parallel" and needs software from DRDO, its own or a foreign partner. HimShakti follow-ons depend on BEL\'s next programme.',
    ] },
    { callout: '**So what:** each of these could add hundreds of crores of high-margin revenue, and two or three of them succeeding would justify today\'s price. None had a signed production contract on 30-Sep-2026, and the company has a record of timelines slipping. We include only what the existing book and the stated inflow target support; the options are the bull case.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: real design depth and qualification, little power over customers or timing',
  blocks: [
    { verdicts: D.moat.map(r => r.map(rup)), head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'GAM research compilation (company filings and calls to Sep-2026)' },
    { callout: '**Honest verdict:** Data Patterns has a genuine technical moat for its size: it owns its designs, can build a complete radar or EW system in-house, and its qualified products on BrahMos, LCA and DRDO radars are hard to displace. That is why it earns ~40% EBITDA margins. But it is a narrow moat around a small business: the customers (DRDO, the MoD, BEL, HAL) decide when, how much and with whom, they often develop with two partners, and the company cannot make the order book grow faster than procurement allows. We score the competitive position GREEN and predictability RED.' },
  ],
};

module.exports = { orders, programmes, moat };
