// Hitachi Energy India report, part 3: orders, backlog and HVDC; the revenue build (base business vs HVDC); moat.
const X = require('./POWERINDIA.ctx');
const { C, D, F, A, n0, n1, rup, SA, SQ, b, BL, YRS, Q1, FY26 } = X;
const OB = SA.filter(a => a.orderBookEnd), obEnd = Q1.orderBook, cover = obEnd / A.sales[b];
const q = k => SQ.find(x => x.q === k);
const hvdc26 = Math.round(q('Q1FY26').orders - (Q1.orders - Q1.europeHvdcOrder) / (1 + Q1.ordersExHvdcYoY / 100)); // derived Bhadla-Fatehpur value

const orders = {
  id: 'orders', nav: 'Orders, backlog & HVDC', kicker: 'Orders', title: `A ₹${n0(Math.round(obEnd / 1000) * 1000)} cr backlog, ~${n1(cover)}x revenue, two-thirds of it (by analysts' estimates) HVDC`,
  blocks: [
    { p: `Orders were ₹3,699 cr in FY22 (12 months), ₹6,817 cr in FY23 and ₹5,536 cr in FY24. Then the HVDC awards came: the ±800 kV, 6 GW **Khavda-Nagpur** link for Power Grid (awarded 25-Nov-2024, with BHEL) took Q3FY25 orders to ₹11,594 cr, and the ±800 kV, 6 GW, 950 km **Bhadla-Fatehpur** link for Adani Energy Solutions (also with BHEL) took Q1FY26 orders to ₹11,339 cr. Neither value was disclosed; from the 26.1% ex-HVDC growth quoted for Q1FY27, the Bhadla-Fatehpur share works out to ~₹${n0(hvdc26)} cr. The backlog went from ₹7,230 cr (Mar-24) to ₹${n0(OB.at(-1).orderBookEnd)} cr (Mar-26) and ₹${n0(obEnd)} cr at 30-Jun-2026 after Q1FY27 orders of ₹${n0(Q1.orders)} cr (incl. ~₹${n0(Q1.europeHvdcOrder)} cr of European offshore HVDC work for the parent). Management will not split the backlog ("we have given enough indications for you to calculate"); analysts put the non-HVDC part at ~₹10,000-11,000 cr of ~₹30,000 cr (Q3FY26 call).` },
    { pair: [
      { type: 'column', title: 'Annual orders: ~₹5,500-6,800 cr to ~₹18,000 cr with HVDC', unit: 'Orders received (₹ crore); FY22 = 12 months Apr-21 to Mar-22', x: OB.map(a => a.fy), series: [{ name: 'Orders', values: OB.map(a => a.orders), fmt: 'num' }], labels: 'all', source: 'Company presentations (Q4FY23, Q4FY24, Q4FY26)' },
      { type: 'column', title: 'Backlog by quarter: steps up with each HVDC award', unit: "Order backlog (₹ '000 crore)", x: SQ.filter(x => x.orderBookEnd).map(x => x.q), series: [{ name: 'Backlog', values: SQ.filter(x => x.orderBookEnd).map(x => Math.round(x.orderBookEnd / 100) / 10), fmt: 'n1' }], labels: 'all', source: 'Company presentations and calls; Q2FY26 ~₹29,400 cr (call)' },
    ] },
    { exhibit: { type: 'table', title: 'HVDC: what is in hand and what is coming', head: ['Project', 'What', 'Status / timing'], wide: [1, 2], rows: C.hvdc.map(r => r.map(rup)), source: 'Company calls (Q3FY25, Q1FY26, Q4FY26, Q1FY27); Business Standard (25-Nov-2024)' } },
    { callout: `**Our view:** the backlog covers our FY27-29E revenue with room to spare: we need ~₹{{F.sales.0|num}} cr in FY27E against ₹${n0(obEnd)} cr in hand. HVDC revenue is back-ended (small in year one, then years two and three), so FY27-29E growth depends on execution of two 6 GW projects at the same time as base volumes grow, from capacity that only expands materially at end-2028. The market is also paying for future awards: MOSL assumes one HVDC win a year; we assume none in revenue before FY29.` },
  ],
};

const lines = {
  id: 'lines', nav: 'Base business & HVDC', kicker: 'Revenue build', title: 'Two engines: a base business growing ~25% and HVDC ramping from ~₹1,100 cr to ~₹4,600 cr',
  blocks: [
    { exhibit: { type: 'table', title: 'Revenue build (₹ crore)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Base business (products, systems, service, exports)', n0(BL.FY26.base), ...YRS.map(y => n0(BL[y].base))],
      ['growth', '', ...YRS.map((y, i) => `+${Math.round((BL[y].base / BL[i ? YRS[i - 1] : 'FY26'].base - 1) * 100)}%`)],
      ['HVDC projects', n0(BL.FY26.hvdc), ...YRS.map(y => n0(BL[y].hvdc))],
      { hl: true, cells: ['**Total revenue**', `**${n0(A.sales[b])}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**'] },
      ['HVDC share', `${Math.round(BL.FY26.hvdc / A.sales[b] * 100)}%`, ...YRS.map((y, i) => `${Math.round(BL[y].hvdc / F.sales[i] * 100)}%`)],
    ], source: 'Q4FY26 call (FY26 HVDC ~₹1,100 cr); GAM Research estimates' } },
    { pair: [
      { type: 'stacked', title: 'HVDC rises to ~25% of revenue by FY29E', unit: "Revenue (₹ '000 crore)", x: ['FY26', ...YRS], series: [{ name: 'Base business', values: ['FY26', ...YRS].map(y => Math.round(BL[y].base / 100) / 10), fmt: 'n1' }, { name: 'HVDC', values: ['FY26', ...YRS].map(y => Math.round(BL[y].hvdc / 100) / 10), fmt: 'n1' }], labels: 'all', source: 'GAM estimates' },
      { type: 'column', title: 'Quarterly revenue: +69% in Q1FY27 on a weak base', unit: 'Revenue (₹ crore)', x: SQ.map(x => x.q), series: [{ name: 'Revenue', values: SQ.map(x => x.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
    ] },
    { bullets: [
      `**Base business** (~₹${n0(BL.FY26.base)} cr in FY26): transformers, switchgear, automation, power quality, service and exports. Orders excluding HVDC were ~₹9,800 cr in FY26 (book-to-bill ~1.4) and rose 26% YoY in Q1FY27, led by data centres, renewables, BESS and exports; transmission and rail orders were slow. We assume +28% / +24% / +22%.`,
      `**HVDC** (~₹1,100 cr in FY26, ~15% of revenue): Khavda-Nagpur is "picking up" and Bhadla-Fatehpur "starting" (Q1FY27 call); completion 48 months for bipole 1 and 54 months for bipole 2. We assume ₹2,300 / 3,800 / 4,600 cr. Brokers disagree on its margin: management calls HVDC margin-accretive at EBITDA, HDFC Securities margin-dilutive.`,
      `**Exports** (~25% of revenue and backlog) sit inside both lines: allocated markets, products made only in India for the group (66 kV breakers, COMBIFLEX relays) and components for Hitachi Energy plants abroad. Management calls the feeder-factory business "low risk and stable margin".`,
    ] },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: world-class technology, but licensed; capacity and approvals are the barrier today',
  blocks: [
    { verdicts: D.moat.map(r => r.map(rup)), head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'GAM research compilation (AR FY26, calls and broker notes to Sep-2026)' },
    { callout: `**Honest verdict:** Hitachi Energy India has a real but borrowed moat. In HVDC it is one of very few companies in the world that can deliver both LCC and VSC links, and in India it has built 9 of 18; that, with type-tested high-voltage designs and utility approvals, keeps most competitors out of the top end. But the know-how belongs to the parent, which charges ~3% of revenue in royalty (6.5% including other group fees) and decides which export markets India serves. In transformers and switchgear the edge is mostly capacity in a supply-short market, and that fades as Chinese, Korean and Indian capacity arrives. The margin step-up from 6% to 15% is part moat, part cycle.` },
  ],
};

module.exports = { orders, lines, moat, hvdc26 };
