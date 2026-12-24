// Sterlite Technologies report, part 3: segments (forecast build), order book and capacity, competitive advantage.
const X = require('./STLTECH.ctx');
const { C, D, F, AS, SA, SQ, SEG, KEYS, segM, n0, n1 } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const G = C.guidance, Q1 = C.q1fy27;
const segA = k => AS.segments.find(s => s.key === k);
const g = k => segA(k).growth.map(v => `${v >= 0 ? '+' : ''}${v}%`).join(' / ');
const NM = { onb: 'Optical Networking', dig: 'Digital & Technology', elim: 'Eliminations' };
const HK = { onb: ['onbRev', 'onbOp'], dig: ['digRev', 'digOp'], elim: ['elimRev', 'elimOp'] };

const segments = {
  id: 'segments', nav: 'Segments', kicker: 'Segments', title: 'Optical Networking is the whole story; Digital breaks even',
  blocks: [
    { p: `**Optical Networking** (95% of FY26 revenue). Revenue ₹3,830 cr (FY24), ₹3,741 cr (FY25), ₹4,486 cr (FY26) and ₹${n0(Q1.onbRev)} cr in Q1FY27 alone, with segment EBITDA of ₹${n0(Q1.onbEbitda)} cr (21.8%). Management does not split fibre, cable and connectivity. We forecast growth of ${g('onb')} for FY27-29E: FY27 roughly doubles because Q1 annualised is already ₹7,400 cr and hyperscaler deliveries start in Q3; FY28-29 grow with the new capacity (+50% by FY29 on the ₹3,000 cr plan) at broadly flat prices. Segment margin ${segA('onb').marginPct.join('% / ')}% against management's 23% company guide for FY27 and 27%+ ambition for FY29.` },
    { p: `**Digital & Technology Solutions** (₹284 cr in FY26). STL Digital lost ₹83 cr of EBITDA in FY24 and has been cut back to breakeven (₹3 cr in FY26, ₹2 cr in Q1FY27). We forecast ${g('dig')} and margins of ${segA('dig').marginPct.join('% / ')}%; it is worth little either way (${n0(X.V.sotp.parts.find(p => /Digital/.test(p.name)).value)} cr in our SOTP). **Unallocated** costs (segment EBITDA less Screener operating EBITDA) were ₹65 / 25 / 40 cr in FY24-26; we hold ₹{{as.unallocated.0|num}} cr a year.` },
    { pair: [
      { type: 'column', title: `Optical Networking: ₹${n0(SA.at(-1).onbRev)} cr in FY26, ₹${n0(SEG.onb.revenue[2])} cr in FY29E`, unit: 'Revenue (₹ crore)', x: ['FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'Optical Networking', values: [...SA.map(a => a.onbRev), ...SEG.onb.revenue.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'AR FY25/FY26 segment notes; GAM estimates' },
      { type: 'line', title: 'Optical Networking segment margin: history and our forecast', unit: 'Segment EBITDA margin (%)', x: ['FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'ONB margin', values: [...SA.map(a => a.onbMargin), ...segM('onb').map(v => Math.round(v * 10) / 10)], fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: 'AR segment notes; GAM estimates' },
    ] },
    { exhibit: { type: 'table', title: 'Segment build (₹ crore; segment EBITDA as reported)', head: ['', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...KEYS.slice(0, 2).flatMap(k => [[`${NM[k]}: revenue`, ...SA.map(a => n0(a[HK[k][0]])), ...SEG[k].revenue.map(n0)], ['  segment EBITDA margin', ...SA.map(a => n1(a[HK[k][1]] / a[HK[k][0]] * 100) + '%'), ...segM(k).map(v => n1(v) + '%')]]),
      ['Eliminations (revenue)', ...SA.map(a => n0(a.elimRev)), ...SEG.elim.revenue.map(n0)],
      ['Unallocated (segment sum less operating EBITDA)', ...SA.map(a => n0(a.unallocEngine)), ...AS.unallocated.map(v => n0(v))],
      { hl: true, cells: ['**Revenue**', ...SA.map(a => n0(a.rev)), ...F.sales.map(n0)] },
      { hl: true, cells: ['**Operating EBITDA (excl. other income)**', ...SA.map(a => n0(a.ebitdaOp)), ...F.ebitda.map(n0)] },
      { hl: true, cells: ['**Operating EBITDA margin**', ...SA.map(a => n1(a.ebitdaOp / a.rev * 100) + '%'), ...F.ebitdaMargin.map(v => n1(v) + '%')] },
    ], source: 'AR FY25 and FY26 segment notes; Screener.in; GAM estimates' } },
  ],
};

const ob = SQ.filter(q => q.orderBook);
const orders = {
  id: 'orders', nav: 'Orders & capacity', kicker: 'Order book and capacity', title: `A ₹${n0(Q1.orderBook)} cr order book, a ₹3,000 cr capacity plan, and the Lakshya ambition`,
  blocks: [
    { exhibit: { type: 'table', title: 'Order book (dated)', head: ['Date', 'Order book (₹ cr)', 'What we know'], wide: [2], rows: [
      ['Mar-2025', '4,378', 'Q4FY26 call'],
      ['Mar-2026', '7,309', `FY26 order inflow ₹7,687 cr; ₹1,468 cr executable in Q1FY27 (Q4FY26 call, 29-Apr-2026)`],
      ['Jun-2026', n0(Q1.orderBook), `Q1 inflow ~₹${n0(Q1.orderInflow)} cr incl. the US$1.1 bn FY27-29 hyperscaler contract; ₹${n0(Q1.q2Executable)} cr executable in Q2FY27 (Q1FY27 presentation and call)`],
    ], source: 'Q4FY26 and Q1FY27 calls and presentations' } },
    { exhibit: { type: 'table', title: 'What management has said about capacity, capex and targets', head: ['Topic', 'What we know (dated sources)'], wide: [1], rows: [
      ['Capex', rup(G.capex)], ['Revenue', rup(G.revenue)], ['Mix', rup(G.mix)], ['Connectivity attach', rup(G.attach)], ['Debt', rup(G.debt)],
    ], source: 'Q1FY27 call (24-Jul-2026); investor meet (3-Sep-2026)' } },
    { callout: `**So what:** the order book covers our FY27E revenue of ₹{{F.sales.0|num}} cr about ${n1(Q1.orderBook / F.sales[0])} times, so FY27 is mostly visible. Lakshya is another matter: ₹20,000 cr of revenue in FY29 is 4.2x FY26 on ~1.5x the capacity, so it needs much higher prices or a far richer connectivity mix. We forecast ₹{{F.sales.2|num}} cr and a {{F.ebitdaMargin.2|pct}} operating margin for FY29E: ~${Math.round(F.sales[2] / 20000 * 100)}% of the revenue and ~${Math.round(F.ebitda[2] / (20000 * 0.27) * 100)}% of the EBITDA the ambition implies.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: narrow; cost and qualification, not pricing power',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Verdict'], wide: [0], rows: [
      ['Integration (preform to connectivity)', 'Real: one of few makers outside China to run the whole chain; lowers cost when fibre is scarce'],
      ['Scale', 'Moderate: ~9% of the global ex-China cable market (management, Q1FY27 call); smaller than Corning, Prysmian, YOFC'],
      ['Customer qualification', 'Real but replicable: hyperscaler approvals and a multi-year contract; HFCL won a similar US$1.1 bn contract in Mar-2026'],
      ['Technology and patents', 'Some: 785+ patents; won a European patent dispute with Fujikura (Celesta cable); lost a US trade-secret case to Prysmian'],
      ['US footprint', 'Helpful: South Carolina cable plant and a planned US connectivity plant; matters under US restrictions on Chinese supply'],
      ['Pricing power', 'None: margins were 10-13% in FY22-26 on the same plants'],
    ], source: 'GAM Research, from AR FY26, the Q1FY27 call and the 3-Sep-2026 investor meet (management claims marked as such)' } },
    { callout: `**Verdict: ${rup(D.moat.verdict)}**` },
  ],
};

module.exports = { segments, orders, moat };
