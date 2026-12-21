// RITES report, part 3: order book, segment margins, inspection and exports, the Ministry of Railways, moat.
const X = require('./RITES.ctx');
const { C, D, A, F, AS, n0, n1, rup, b, Q1, FY26, BL, SB, YRS, LINES, SA, SQ, QL, shares, segProfit } = X;
const G = Q1.guidance, BM = C.bookMix, SEG = FY26.segments, B = FY26.balance;
const QK = ['Jun-25', 'Sep-25', 'Dec-25', 'Mar-26', 'Jun-26'];
const SM = SA.filter(a => a.consMargin != null), IF = FY26.inspectionFee;
const EXH = SA.filter(a => a.exports != null);
const tx = 1 - AS.taxRate[1] / 100;
const eps1ppCons = BL.FY28E.consultancy * 0.01 * tx / shares;

const orders = {
  id: 'orders', nav: 'Order book', kicker: 'Order book', title: `Order book: a record ₹${n0(Q1.orderBook)} cr, but half of it is turnkey work`,
  blocks: [
    { p: `RITES's order book was ₹${n0(C.orderBook['Mar-24'])} cr at March 2024, ₹${n0(C.orderBook['Mar-25'])} cr a year later and ₹${n0(Q1.orderBook)} cr at June 2026: ${n1(Q1.orderBook / A.sales[b])} years of FY26 revenue. The growth came from turnkey projects (₹${n0(BM.turnkey['Jun-25'])} cr to ₹${n0(BM.turnkey['Jun-26'])} cr in the year to June 2026) and exports (₹${n0(BM.exports['Jun-25'])} cr to ₹${n0(BM.exports['Jun-26'])} cr). The consultancy book, which carries most of the profit, fell from ₹${n0(BM.consultancy['Jun-25'])} cr to ₹${n0(BM.consultancy['Jun-26'])} cr. In Q1FY27 RITES won ${n0(Q1.ordersWon)} orders worth ₹${n0(Q1.orderInflow)} cr. Management aims for a ₹10,000 cr book during FY27 and says turnkey should not exceed about half of it.` },
    { pair: [
      { type: 'stacked', title: 'Order book by segment: turnkey and exports grow, consultancy shrinks', unit: '₹ crore at quarter end', x: QK, series: [{ name: 'Consultancy', values: QK.map(k => BM.consultancy[k]), fmt: 'num' }, { name: 'Turnkey', values: QK.map(k => BM.turnkey[k]), fmt: 'num' }, { name: 'Exports', values: QK.map(k => BM.exports[k]), fmt: 'num' }], labels: 'none', source: rup(BM.src) },
      { type: 'column', title: 'Share of the book won by nomination: 47% to 38% in a year', unit: '% of order book', x: Object.keys(BM.nominationPct), series: [{ name: 'Nominated', values: Object.values(BM.nominationPct), fmt: 'pct0' }], labels: 'all', source: 'RITES quarterly presentations and Q4FY26 call' },
    ] },
    { exhibit: { type: 'table', title: 'Order book by segment, June 2026 (₹ crore)', head: ['Segment', 'Jun-2026', 'FY26 revenue', 'Years of revenue', 'Comment'], wide: [4], rows: [
      ['Consultancy', n0(Q1.bookBySegment.consultancy), n0(BL.FY26.consultancy), n1(Q1.bookBySegment.consultancy / BL.FY26.consultancy), 'Short-cycle work; about 70% of new orders won in competition'],
      ['Turnkey', n0(Q1.bookBySegment.turnkey), n0(BL.FY26.turnkey), n1(Q1.bookBySegment.turnkey / BL.FY26.turnkey), 'Two-thirds of it one to two years old; execution has been slower than the book'],
      ['Exports', n0(Q1.bookBySegment.exports), n0(BL.FY26.exports), n1(Q1.bookBySegment.exports / BL.FY26.exports), 'About half is the 200-coach Bangladesh order; the rest locomotives for Mozambique and other African buyers'],
      ['Leasing', n0(Q1.bookBySegment.leasing), n0(BL.FY26.leasing), n1(Q1.bookBySegment.leasing / BL.FY26.leasing), 'Lease contracts are renewed as they run off'],
      ['REMC', n0(Q1.bookBySegment.remc), '', '', 'Advisory fees for power buying'],
      { hl: true, cells: ['**Total**', `**${n0(Q1.orderBook)}**`, `**${n0(A.sales[b])}**`, `**${n1(Q1.orderBook / A.sales[b])}**`, `**${Q1.nominationPct}% by nomination, ${Q1.competitivePct}% won in competition**`] },
    ], source: 'RITES Q1FY27 presentation (4-Aug-2026) and call (5-Aug-2026); AR FY26 decade table' } },
    { callout: `**The book flatters profit.** At FY26 segment margins, the June 2026 book is worth about ₹${n0(Q1.bookBySegment.consultancy * 0.395 + Q1.bookBySegment.turnkey * 0.016 + Q1.bookBySegment.exports * 0.159 + Q1.bookBySegment.leasing * 0.349)} cr of segment profit as it is executed (our arithmetic); the ₹${n0(Q1.bookBySegment.turnkey)} cr of turnkey contributes about ₹${n0(Q1.bookBySegment.turnkey * 0.016)} cr of it. A record order book does not mean record profit, which is why management guides profit up in FY27 but not past FY23's record.` },
  ],
};

const segments = {
  id: 'segments', nav: 'Segment margins', kicker: 'The margin question', title: 'Segment margins: consultancy has lost ten points since FY23; the mix shift does the rest',
  blocks: [
    { p: `The consultancy segment earned ${n1(SM.find(a => a.fy === 'FY23').consMargin)}% of its revenue in FY23 and ${n1(SM.at(-1).consMargin)}% in FY26. Three things drove it: inspection fees, work RITES used to get by nomination, fell after Indian Railways put inspection out to tender; new consultancy orders are won on price; and RITES hired about 450 people in the year to June 2026 to execute the larger book. In the quarterly standalone figures the consultancy margin was 46.3% in Q4FY25 and 31-35% in every quarter since. Leasing has held at about 35%. Turnkey earned 3.9% in FY23 and 1.4-1.6% in FY25-26; management guides 1.5-2%. Exports earned 22% in FY22-23 and ${n1(SM.at(-1).expMargin)}% in FY26, now that orders are won in global tenders.` },
    { pair: [
      { type: 'column', title: 'Standalone consultancy margin: 46% in Q4FY25, 31-35% since', unit: 'Segment profit ÷ revenue (%), standalone', x: QL.filter(q => SQ.find(s => s.q === q).consMarginSa != null), series: [{ name: 'Consultancy', values: SQ.filter(s => s.consMarginSa != null).map(s => s.consMarginSa), fmt: 'pct' }], labels: 'all', source: 'RITES quarterly presentations (standalone segment results)' },
      { type: 'line', title: 'Inspection fees: ₹393 cr (FY23), ₹269 cr (FY25), ₹313 cr (FY26)', unit: '₹ crore (domestic and abroad)', x: Object.keys(IF).filter(k => k !== 'src'), series: [{ name: 'Inspection fee', values: Object.keys(IF).filter(k => k !== 'src').map(k => IF[k]), fmt: 'num' }], labels: 'all', min: 0, source: rup(IF.src) },
    ] },
    { exhibit: { type: 'table', title: 'Segment margins: history and our assumptions (segment profit ÷ segment revenue)', head: ['Segment', ...SM.map(a => a.fy), ...YRS], rows: [
      ['Consultancy', ...SM.map(a => `${n1(a.consMargin)}%`), ...YRS.map(y => `${n1(SB.margins[y].consultancy)}%`)],
      ['Leasing', ...SM.map(a => `${n1(a.leaseMargin)}%`), ...YRS.map(y => `${n1(SB.margins[y].leasing)}%`)],
      ['Exports', ...SM.map(a => `${n1(a.expMargin)}%`), ...YRS.map(y => `${n1(SB.margins[y].exports)}%`)],
      ['Turnkey', ...SM.map(a => `${n1(a.turnkeyMargin)}%`), ...YRS.map(y => `${n1(SB.margins[y].turnkey)}%`)],
      ['Un-allocable expenses (₹ cr)', ...SM.map(a => n0(a.unallocable)), ...YRS.map(y => n0(SB.unallocable[y]))],
      { hl: true, cells: ['**Company EBITDA margin**', ...SM.map(a => `**${n1(a.opm)}%**`), '**{{F.ebitdaMargin.0|pct}}**', '**{{F.ebitdaMargin.1|pct}}**', '**{{F.ebitdaMargin.2|pct}}**'] },
    ], source: 'RITES annual reports FY23-FY26 (segment notes); GAM estimates. FY25 exports earned 83% on only ₹11 cr of revenue; FY22-24 margins are approximate because the decade table restates revenue' } },
    { callout: `**What our margin forecast assumes.** Consultancy at ${SB.margins.FY27E.consultancy}% in FY27E and ${SB.margins.FY28E.consultancy}% from FY28E (the pay revision), exports at ${SB.margins.FY27E.exports}%, turnkey at ${SB.margins.FY27E.turnkey}%. The company margin falls to {{F.ebitdaMargin.1|pct}} in FY28E mostly because of mix: exports and turnkey go from ${Math.round(X.lowShare('FY27E'))}% of revenue in FY27E to ${Math.round(X.lowShare('FY28E'))}% in FY28E. On management's definition, which adds the joint ventures' share, that is ${n1(X.jvAdj[1])}%: on its 20% "red line". **Sensitivity:** each point of consultancy margin is ₹${n0(BL.FY28E.consultancy * 0.01)} cr of FY28E segment profit, about ₹${n1(eps1ppCons)} of EPS (${Math.round(eps1ppCons / F.eps[1] * 100)}%).` },
  ],
};

const exportsCh = {
  id: 'exports', nav: 'Exports', kicker: 'Lumpy revenue', title: 'Exports: ₹966 cr in FY22, ₹11 cr in FY25, and a ₹1,775 cr book to deliver',
  blocks: [
    { p: `RITES is the export arm for rolling stock made by Indian Railways' factories. It wins the contract, buys the coaches or locomotives from the factory, adds spares, training and warranty, and ships them. Revenue arrives when they are delivered, so it comes in lumps: ₹${n0(EXH.find(a => a.fy === 'FY20').exports)} cr in FY20, ₹${n0(EXH.find(a => a.fy === 'FY22').exports)} cr in FY22, ₹${n0(EXH.find(a => a.fy === 'FY25').exports)} cr in FY25 and ₹${n0(BL.FY26.exports)} cr in FY26, when ten locomotives went to Mozambique. The export book was ₹${n0(Q1.bookBySegment.exports)} cr at June 2026. About half is an order for 200 coaches for Bangladesh (about ₹900 cr, ten rakes of 20); the first rake slipped from Q1 to Q2FY27 and the order is to finish in FY28. In July 2026 RITES won a US$35 mn order for nine locomotives for South Africa, not yet in the book. Management expects at least ₹300 cr of export revenue in FY27.` },
    { pair: [
      { type: 'column', title: 'Export revenue: lumpy by nature', unit: '₹ crore; FY27-29E = GAM', x: [...EXH.map(a => a.fy), ...YRS], series: [{ name: 'Exports', values: [...EXH.map(a => a.exports), ...YRS.map(y => BL[y].exports)], fmt: 'num' }], labels: 'all', source: 'RITES AR FY26 decade table; GAM estimates' },
      { type: 'column', title: 'Standalone export revenue by quarter', unit: '₹ crore', x: QL, series: [{ name: 'Exports', values: SQ.map(q => q.exportsSa), fmt: 'num' }], labels: 'all', source: 'RITES quarterly presentations' },
    ] },
    { callout: `**How we model it, and the trough rule.** We take ₹${n0(BL.FY27E.exports)} cr in FY27E (management's floor plus a little), ₹${n0(BL.FY28E.exports)} cr in FY28E (the rest of Bangladesh, Mozambique and South Africa, with some slippage) and ₹${n0(BL.FY29E.exports)} cr in FY29E, which needs new orders. Exports at ${SB.margins.FY28E.exports}% are worth about ₹${n0(segProfit('FY28E', 'exports'))} cr of FY28E segment profit, ${Math.round(segProfit('FY28E', 'exports') / X.segEbit('FY28E') * 100)}% of our EBIT. The fall in exports cut EPS from ₹11.28 (FY23) to ₹8.01 (FY25): 29%, not the halving that would make a year a trough under our valuation rule, so no year is left out of RITES's P/E history.` },
  ],
};

const customer = {
  id: 'customer', nav: 'Ministry of Railways', kicker: 'One counterparty', title: 'The Ministry of Railways is owner, client, the regulator of how its work is awarded, and the body that appoints the board',
  blocks: [
    { exhibit: { type: 'table', title: 'Four roles of one counterparty', head: ['Role', 'Evidence', 'What it means for a minority shareholder'], wide: [1, 2], rows: [
      ['Owner', 'President of India, through the Ministry of Railways: 72.20% of the shares; ₹272 cr of dividend received in FY26', 'Sets the dividend through the government\'s rules for public enterprises; can sell more shares (see Ownership)'],
      ['Client', `Standalone revenue from the Ministry and entities it controls ₹${n0(C.profile.govtRevenue.fy26)} cr in FY26 (₹${n0(C.profile.govtRevenue.fy25)} cr in FY25); receivables from them ₹${n0(B.receivableFromGovtEntities)} cr`, 'About 30% of revenue; the rest comes from states, metros, ports, other PSUs and foreign buyers'],
      ['Decides how work is awarded', 'Put inspection work out to competition from 2023-24; inspection fees fell from ₹393 cr (FY23) to ₹269 cr (FY25)', 'The owner chose competition over its own company\'s margin; it can do so again for other work'],
      ['Partner in REMC', 'Holds the other 49% of REMC, which took ₹44 cr of FY26 group profit', 'A share of the fastest-growing profit stream goes back to the Ministry'],
      ['Appoints the board', 'All directors are appointed by the President of India through the Ministry; independent seats were vacant for much of FY26', 'RITES cannot fill its own independent-director seats'],
    ], source: 'RITES AR FY26 (standalone note 58; Directors\' Report); Q4FY26 call' } },
    { callout: '**Our reading:** the Ministry\'s decision to tender inspection work is the main reason RITES earns less than it did in FY23. The decision was made by the controlling shareholder in its role as a buyer, and it is not being reversed: inspection fees recovered in FY26 (management: quality-assurance revenue up 16%, back to its 2023-24 level) because RITES competed for the work, not because nomination came back. We treat the remaining nominated work (38% of the book) as running down, as it has for two years.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Competitive position', title: 'Moat: reputation and reach are real; the protected pricing is going',
  blocks: [
    { exhibit: { type: 'table', title: 'Sources of advantage', head: ['Source', 'Strength', 'Evidence', 'So what'], wide: [2, 3], rows: D.moat.map(r => r.map(rup)), source: 'RITES AR FY26; quarterly presentations; Q4FY26 and Q1FY27 calls; GAM Research' } },
    { callout: `**Verdict:** ${rup(D.moatVerdict)} RITES is still the default consultant for much of India's transport spending and the only route by which Indian Railways' factories export. But since 2023 it has had to win most of its work at prices set by competitors, and the margin shows it. We rate the competitive position AMBER: a strong franchise whose protected part shrinks each year.` },
  ],
};

module.exports = { orders, segments, exports: exportsCh, customer, moat };
