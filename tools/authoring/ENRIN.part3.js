// Siemens Energy India report, part 3: Power Transmission, Power Generation, orders and backlog, exports and the two parents, moat.
const X = require('./ENRIN.ctx');
const { C, D, F, BL, n0, n1, SQ, QL, A25, Q3, FY25, rup } = X;
const sum = (k, from, to) => SQ.slice(from, to).reduce((s, q) => s + (q[k] || 0), 0);
const pt9 = sum('ptRev', 4, 7), pt9p = sum('ptRev', 0, 3), pg9 = sum('pgRev', 4, 7), pg9p = sum('pgRev', 0, 3);
const ptM9 = sum('ptResult', 4, 7) / pt9 * 100, pgM9 = sum('pgResult', 4, 7) / pg9 * 100;
const g = (a, c) => Math.round((a / c - 1) * 100);

const transmission = {
  id: 'transmission', nav: 'Power Transmission', kicker: 'Segment', title: `Power Transmission: revenue +${g(pt9, pt9p)}% in 9M FY26, backlog +28%; capacity doubles in 2027`,
  blocks: [
    { p: `Transmission revenue was ₹${n0(A25.ptRev)} cr in FY25 (segment margin ${A25.ptMargin}%) and ₹${n0(pt9)} cr in 9M FY26 (+${g(pt9, pt9p)}%, margin ${n1(ptM9)}%). The quarterly margin swings: 24.3% in Q1FY26 (FX and commodity gains), 16.8% in Q2 (receivable provisions, CFO), 21.6% in Q3. Orders were ₹${n0(A25.ptOrders)} cr in FY25 (+76%: pent-up TBCB awards, HVDC transformers for a major utility, ~5 STATCOMs) and ₹4,340 cr in H1FY26 (₹5,290 cr in H1FY25, −18%), yet the transmission backlog still grew to ₹${n0(Q3.backlogPT)} cr at Jun-2026 (+28%), ~2.4x our FY26E transmission revenue. The constraint is capacity: Kalwa is doubling to 30,000 MVA and Aurangabad switchgear is expanding (₹740 cr together; "traction from ~mid-2027"), and a further 30,000 MVA greenfield plant (₹2,060 cr) is planned for 2030-32.` },
    { pair: [
      { type: 'column', title: 'Transmission revenue by quarter', unit: '₹ crore', x: QL, series: [{ name: 'Power Transmission', values: SQ.map(q => q.ptRev), fmt: 'num' }], labels: 'all', source: 'Company segment results' },
      { type: 'line', title: 'Transmission margin: 17-24%, volatile', unit: 'Segment result / revenue (%)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => Math.round(q.ptResult / q.ptRev * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 10, max: 30, source: 'Company segment results' },
    ] },
    { callout: `**Our forecast:** transmission revenue ₹${n0(BL['FY26E'].pt)} / ₹${n0(BL['FY27E'].pt)} / ₹${n0(BL['FY28E'].pt)} cr (FY26-28E): +32%, then ~25% a year as the new capacity arrives. The risk is not demand but price: Hitachi Energy, GE Vernova T&D, CG Power and others are all adding transformer and switchgear capacity, and the company's margin before FY25 was much lower than today.` },
  ],
};

const generation = {
  id: 'generation', nav: 'Power Generation', kicker: 'Segment', title: 'Power Generation: a large installed base and good margins, but its backlog is shrinking',
  blocks: [
    { p: `Generation revenue was ₹${n0(A25.pgRev)} cr in FY25 (margin ${A25.pgMargin}%) and ₹${n0(pg9)} cr in 9M FY26 (+${g(pg9, pg9p)}%, margin ${n1(pgM9)}%; management calls the H1 margin gain operating leverage and "sustainable at current level"). It sells industrial steam turbines (cement, steel, sugar and process plants; Vadodara), imported large steam and gas turbines, waste-heat recovery systems and plant electrification, and services the installed base (services are ~25-27% of company revenue, mostly here). Orders were ₹${n0(A25.pgOrders)} cr in FY25 (+17%) and ₹2,320 cr in H1FY26, but execution outran intake: the generation backlog was ₹${n0(Q3.backlogPG)} cr at Jun-2026 (−3% YoY), ~1.3x our FY26E generation revenue.` },
    { pair: [
      { type: 'column', title: 'Generation revenue by quarter', unit: '₹ crore', x: QL, series: [{ name: 'Power Generation', values: SQ.map(q => q.pgRev), fmt: 'num' }], labels: 'all', source: 'Company segment results' },
      { type: 'line', title: 'Generation margin: 15% to 22% in a year', unit: 'Segment result / revenue (%)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => Math.round(q.pgResult / q.pgRev * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 10, max: 30, source: 'Company segment results' },
    ] },
    { callout: `**Our forecast:** generation revenue ₹${n0(BL['FY26E'].pg)} / ₹${n0(BL['FY27E'].pg)} / ₹${n0(BL['FY28E'].pg)} cr: +26% in FY26E (nine months already +${g(pg9, pg9p)}%), then +13% and +12% because the backlog is no longer growing. Upside would come from nuclear steam islands, large gas turbines for peaking or data-centre power, or more waste-heat recovery; none is in our numbers.` },
  ],
};

const orders = {
  id: 'orders', nav: 'Orders & backlog', kicker: 'Demand', title: `Orders and backlog: ₹${n0(Q3.backlog)} cr in hand, but intake has been flat for a year`,
  blocks: [
    { p: `Orders inside Siemens Ltd were ₹6,772 cr in FY23 and ₹8,800 cr in FY24; as a company, ₹${n0(A25.orders)} cr in FY25 (+49%, book-to-bill 1.7). Since then intake has run at ~₹3,300 cr a quarter: ₹3,343 cr in Q1FY26 (+4%) and ₹3,317 cr in Q2 (H1 −11%). The company did not disclose Q3FY26 orders; rolling the backlog forward (₹19,331 cr less ₹18,433 cr plus ₹2,486 cr of revenue) implies ~₹3,380 cr, before currency and cancellation effects (our inference). The backlog was ₹${n0(Q3.backlog)} cr at Jun-2026 (+16% YoY), of which ₹${n0(FY25.rpoWithin1y)} cr of the Sep-2025 backlog was expected to convert within a year. Management gives no guidance and called FY25 a peak year for transmission ordering.` },
    { callout: `**So what:** the Jun-2026 backlog is ~${n1(Q3.backlog / F.sales[1])}x our FY27E revenue (₹{{F.sales.1|num}} cr), and about half of a backlog typically converts within a year (Sep-2025: ₹${n0(FY25.rpoWithin1y)} cr of ₹${n0(A25.orderBookEnd)} cr), so FY26-27E revenue is reasonably visible even if intake stays flat. FY28E needs orders to grow again. If intake stays near ₹13,500 cr a year, revenue of ₹{{F.sales.2|num}} cr in FY28E would run the backlog down; that is the main risk to our growth and to the multiple.` },
  ],
};

const exports_ = {
  id: 'exports', nav: 'Exports & the parents', kicker: 'Exports and the group', title: 'Two parents: Siemens AG owns it, Siemens Energy supplies the technology and the export orders',
  blocks: [
    { p: `The promoter group holds 75%, but it is split. ${rup(C.ownership.detail)}. Siemens AG is the ultimate parent; Siemens Energy AG, whose designs, licences and export orders the company depends on, holds only 6% (and Siemens AG owns ~11% of Siemens Energy AG). ${rup(C.ownership.parentDeal)}. Related-party dealings with Siemens Energy Global were ₹${n0(C.relatedParty.segTransactionsFY25.total)} cr in FY25 (sales ₹${n0(C.relatedParty.segTransactionsFY25.sales)} cr, purchases ₹${n0(C.relatedParty.segTransactionsFY25.purchases)} cr, licence fees ₹${n1(C.relatedParty.toSEGGFY25)} cr), and shareholders approved up to ₹${n0(C.relatedParty.segLimitFY26)} cr for FY26.` },
    { p: `Exports were ₹1,797 cr (23%) of FY25 revenue and ~28% of 9M FY26 revenue: transformers and GIS for Europe, the US (data centres and renewables) and Asia, and engineering services for the parent's projects (e.g. the UK Norfolk offshore HVDC). Management says export pricing is better than domestic and the weaker rupee helps; but Siemens Energy decides where orders are made, and it is expanding its own factories elsewhere.` },
    { callout: `**Our view:** the split ownership is a governance and strategic question, not an operating one today: the business has full access to Siemens Energy technology under licence. But a future transfer of Siemens AG's stake to Siemens Energy (or the reverse, a sale) could change the parent, the licence terms or the free float. None of this is in our numbers; we flag it on the cover.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat scorecard', title: 'A strong installed base and borrowed technology; in transformers and switchgear, a good position in a market adding capacity',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Score', 'Evidence'], wide: [2], rows: D.moat.map(r => r.map(rup)), source: 'GAM Research based on company filings and calls' } },
    { callout: '**Verdict:** a narrow moat. The turbine installed base and services are the most durable part; STATCOM and VSC HVDC are a real niche; transformers and switchgear are strong today mainly because the market is short of capacity, which is changing. The technology belongs to Siemens Energy, so the moat is licensed, not owned. Returns of ~30% ROE should drift lower as capacity comes on stream across the industry.' },
  ],
};

module.exports = { transmission, generation, orders, exports: exports_, moat };
