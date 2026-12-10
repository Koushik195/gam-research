// Garden Reach Shipbuilders report, part 3: the order book, the NGC and our revenue build; expansion and the engineering lines; moat.
const X = require('./GRSE.ctx');
const { C, D, F, A, n0, n1, rup, SQ, b, BL, YRS } = X;
const OB = C.orderBook, G = C.guidance, obEnd = OB.history.at(-1)[1];
const left27 = 4519 + 1815 + 225;

const orders = {
  id: 'orders', nav: 'Order book & the NGC', kicker: 'Order book', title: `The order book: ₹${n0(obEnd)} cr and falling, with ₹6,559 cr of it due in FY27; the corvette order is the bridge`,
  blocks: [
    { p: `GRSE's order book fell from ₹25,111 cr (Mar-2023, ICICI Direct) to ₹18,482 cr (Dec-2025), ₹15,324 cr (Mar-2026) and ₹${n0(obEnd)} cr on 30-Jun-2026: 1.8x trailing revenue, 11 projects and 44 platforms. Management presents the fall as fast execution ("the first time in the last 10 years that our order book has dropped below ₹15,000 crore"), and it is; but it also means little new work was signed in three years. Three programmes worth ₹${n0(left27)} cr (the last P-17A frigate, ~85% built; four ASW craft; the SVL residue) are due in FY27. What remains after that is mainly four NGOPVs (₹3,075 cr, deliveries Q2FY28 to Q2FY29), three research vessels (₹1,448 cr, 5-20% built), the German multipurpose vessels and Bangladesh dredger (₹1,355 cr) and ferries.` },
    { pair: [
      { type: 'column', title: 'Order book: down 46% in three years', unit: 'Order book (₹ crore)', x: OB.history.map(o => o[0].replace(/^\d+-/, '')), series: [{ name: 'Order book', values: OB.history.map(o => o[1]), fmt: 'num' }], labels: 'all', source: rup(OB.src) },
      { type: 'line', title: 'Order book ÷ trailing revenue: from ~10x to 1.8x', unit: 'Years of revenue in the book (x)', x: ['Mar-23', 'Mar-26', 'Jun-26'], series: [{ name: 'Book ÷ revenue', values: [25111 / A.sales[b - 3], 15324 / A.sales[b], obEnd / (A.sales[b] + 1815 - 1310)].map(v => Math.round(v * 10) / 10), fmt: 'x' }], labels: 'all', min: 0, source: 'Company; Screener.in; GAM calculation' },
    ] },
    { h: 'The Next Generation Corvettes: L1, negotiated, unsigned' },
    { p: `${rup(G.ngc)}. On 6-Aug-2026 the CMD said the contract had "got delayed a bit" (it was expected by Mar-2026, then in Q1FY27) but that he saw "no red flags". Antique and ICICI Direct cut their targets in Jul/Aug-2026 because of the slip; Elara (May-2026) calls FY27 the peak of a "bell curve". Revenue recognition explains why: a five-year warship books 5-10% of its value in the design year, 20-25% by mid-build, and most of the rest when equipment is installed (CMD).` },
    { exhibit: { type: 'table', title: 'Our revenue build (₹ crore)', head: ['Source', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Basis'], wide: [5], rows: [
      ['Existing order book', n0(BL.FY26.existingBook), ...YRS.map(y => n0(BL[y].existingBook)), 'Jun-26 book ₹13,596 cr; P-17A and ASW craft finish in FY27; NGOPV deliveries to Q2FY29'],
      ['Next Generation Corvettes', '–', ...YRS.map(y => n0(BL[y].ngc)), 'Signed in H2FY27 (assumed); 4.5% / 7.5% of ~₹33,000 cr in the design years'],
      ['Other new orders', '–', ...YRS.map(y => n0(BL[y].newOrders)), 'Share of FIC, FAC, interceptor boats, CG NGOPVs, PSVs; no P-17B, MCMV or LPD'],
      { hl: true, cells: ['**Total revenue**', `**${n0(A.sales[b])}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**', '{{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}'] },
    ], source: 'GAM Research estimates; FY26 reported (AR FY26)' } },
    { callout: `**Our view:** FY27 can be another strong year (Q1 was ₹${n0(SQ.at(-1).rev)} cr, +39%) because the big programmes finish. FY28 is the gap year: we expect revenue to fall ~${Math.abs(Math.round(F.salesGrowth[1]))}% even with the NGC signed in FY27 and a share of the smaller tenders. Management declined to rule out a dip ("No, I did not state that", 12-May-2026). P-17B is the big upside we do not model: if GRSE wins part of it in FY28, FY30+ revenue would be far higher than our fade assumes.` },
  ],
};

const expansion = {
  id: 'expansion', nav: 'Expansion & engineering', kicker: 'Capex', title: 'Two greenfield yards (~₹4,200 cr) to escape the river; small engineering lines that grew 80% in FY26',
  blocks: [
    { exhibit: { type: 'table', title: 'Planned projects (Q1FY27 call, 6-Aug-2026)', head: ['Project', 'Capex (₹ cr)', 'Timing', 'What it adds'], wide: [3], rows: C.capexPlan.map(r => r.map(rup)), source: rup(C.capexSrc) } },
    { bullets: [
      `**Why build:** the Kolkata yards are on a river (draught and a ~200 m length limit), so GRSE cannot build LPDs, tankers, gas carriers or container ships alone; it plans to bid for those with partner yards until the new sites exist (CMD).`,
      `**Funding:** GRSE has ₹${n0(A.cash[b])} cr of cash but most of it is customer advances. We model ₹${F.capex.map(n0).join(' / ')} cr of capex in FY27-29E from cash, with net cash falling to ₹{{F.treasury.2|num}} cr by Mar-2029. PPP partners in Gujarat would reduce GRSE's share; structure undisclosed.`,
      '**Engineering and engines** (Bailey bridges ₹202 cr, spares ₹604 cr, guns ₹113 cr in FY26): small, but bridges crossed ₹200 cr for the first time and naval guns are expected to bring ~33 more guns (~₹990 cr) under a 15-year MoU (AR FY26). They do not change the investment case.',
      '**What we do not model:** revenue from the new yards (none before FY30), the naval-gun order (not signed), green ship recycling.',
    ] },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a trusted Navy builder with customer funding, but no pricing power and a size limit',
  blocks: [
    { verdicts: D.moat.map(r => r.map(rup)), head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'GAM research compilation (company filings, calls and press to Sep-2026)' },
    { callout: '**Honest verdict:** GRSE has a real franchise in mid-size surface warships: a 100-ship record, on-time P-17A deliveries and a customer that funds the build. That wins tenders; it does not set prices. Every new naval order is now bid against Mazagon Dock, Cochin Shipyard, Goa Shipyard, Hindustan Shipyard and L&T, and the site caps the size of ship GRSE can build. The moat protects a place in the queue, not the margin.' },
  ],
};

module.exports = { orders, expansion, moat };
