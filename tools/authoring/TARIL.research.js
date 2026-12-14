// Transformers & Rectifiers report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, orders, capacity and backward integration, moat, Q1FY27, earnings quality, ownership, governance, forecasts,
// street, valuation, verdict, glossary, statement notes). Shared inputs in TARIL.ctx.js / ctx2.js. Live tokens ({{...}}).
const X = require('./TARIL.ctx');
const { C, F, V, A, n0, n1, pc, SA, SQ, QL, b, price, OWN, OWN23, MULT, ALT, altTp, epsSep, sector5, rating, latest, medTp, fwdNow, trailPe, fwd, mv, BL, Q1, byFY } = X;
const P2 = require('./TARIL.part2'), P3 = require('./TARIL.part3'), P4 = require('./TARIL.part4'), P5 = require('./TARIL.part5'), P6 = require('./TARIL.part6');
const peMult = MULT.base;

const cover = {
  headline: `Transformers & Rectifiers: record orders, unproven execution; a ${rating} until cash and governance catch up`,
  lead: `Transformers and Rectifiers (India) (TARIL) makes power transformers and reactors up to 1,200 kV in Ahmedabad. In the grid build-out its EPS went from ₹1.56 (FY24) to ₹${A.eps[b].toFixed(2)} (FY26), and the order book reached a record ₹${n0(Q1.orderBook)} cr in Jun-2026 (2.6x revenue) after a ₹1,000 cr+ POWERGRID order. But execution has disappointed: revenue grew 8% in Q1FY27, FY26 and FY27 guidance was missed or cut, cash from operations turned negative, and a World Bank sanctions case over a Nigerian contract was still open at our date. The stock fell 56% from its Jan-2025 peak to ₹${n0(price)}. The street values it on **P/E (21x FY28E to 35x FY29E)**; four dated views have targets of ₹200-492 (median ₹${n0(medTp)}), three of them Reduce. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E, with FY27 revenue below management's guidance. Applying **${peMult}x** (the stock's ${n1(OWN.med)}x forward-P/E median since Apr-2021, cut ${Math.abs(sector5).toFixed(1)}% for the peer set's move against its own five-year median) to **Sep-28E EPS of ₹${n1(epsSep.base)}** gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Window flag: counting only the years since the Apr-2023 step-up, the same method gives ₹${n0(altTp.w23)} (BUY). Our DCF, which keeps working capital at FY26's level, is far below the price (₹${n0(Math.round(mv('dcf').value / 5) * 5)}). Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Demand is not the problem', p: `Orders ₹${n0(Q1.orders)} cr in Q1FY27 (+218%), incl. a ₹1,000 cr+ POWERGRID order; order book ₹${n0(Q1.orderBook)} cr (+26%); ₹23,000 cr of enquiries under negotiation at a 10-15% win rate. India plans ₹9.15 lakh cr of transmission spending by 2032.` },
    { h: 'Execution is', p: `Q1FY27 revenue +8%: Changodar ran at 27% during its delayed expansion, Moraiya at 57%. FY26 revenue (₹2,509 cr vs ~₹2,600 cr guided) and order book (₹5,005 cr vs ~₹8,000 cr) missed; FY27 guidance was cut from ~+30% to +25% in three months.` },
    { h: 'Cash lags profit, and governance is weak', p: `FY26 operating cash flow was −₹105 cr against ₹264 cr of profit; borrowings rose 61% to ₹457 cr, over half of it supplier financing. The World Bank's sanctions office alleged improper payments on a Nigerian contract (notice of Nov-2025, since withdrawn from its list); TARIL contests it and no outcome was known at 30-Sep-2026. A fifth of the promoters' shares are pledged to the company's banks.` },
    { h: `Valuation: ${rating} on the rule, with a window flag`, p: `At ₹${n0(price)}: ${n1(X.P[X.SYM].pe)}x trailing and ${n1(fwdNow)}x our FY28E EPS, level with the ${n1(OWN.med)}x median since Apr-2021. The stock traded at ~10-18x before Apr-2024, 44-53x in the 2024-25 boom and ${n1(byFY(2028).med)}x since Apr-2026. The rule gives ${peMult}x and {{dcf.tp|inr}}; the window since Apr-2023 gives ${ALT.w23}x and ₹${n0(altTp.w23)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Governance', v: 'RED' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): Changodar back on stream (guided for Aug-2026) and revenue growth picking up toward the +25% FY27 guidance.',
    'Commissioning of the backward-integration plants: CTC (Q2FY27), pressboard (Q3FY27), RIP bushings (Q4FY27), fabrication (Q1FY28).',
    'Working capital: receivables and inventory against management\'s 120-130 day target; borrowings vs ₹457 cr at Mar-2026.',
    'Orders from the ₹23,000 cr pipeline (more POWERGRID packages; US exports) and the PGCIL HVDC repair order leading to empanelment.',
    'A decision in World Bank Sanctions Case No. 788 (reply filed in January 2026; outcome not known at 30-Sep-2026).',
    'DGTR anti-dumping investigation into CRGO steel imports (input-cost risk).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const OBY = SA.filter(a => a.orderBookEnd), QO = SQ.filter(q => q.orders != null);
const fwdShow = [...fwd.filter(x => x[0] >= '2021-04-01'), ['2026-09-30', Math.round(fwdNow * 10) / 10]]; // every fifth week, plus the as-of close
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: +56% in FY25 and +24% in FY26; FY27-29E +20-25%', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Order book: 1,148 to 6,630 cr in four years', unit: 'Unexecuted order book at year end (₹ crore); Q1FY27 = Jun-2026', x: [...OBY.map(a => a.fy), 'Q1FY27'], series: [{ name: 'Order book', values: [...OBY.map(a => a.orderBookEnd), Q1.orderBook], fmt: 'num' }], labels: 'all', source: 'Q1FY27 investor presentation' },
    ] },
    { pair: [
      { type: 'line', title: 'Quarterly EBITDA margin: 11-19%, no clear upward trend', unit: 'EBITDA margin (%, Screener basis)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', min: 5, max: 22, source: 'Screener.in' },
      { type: 'column', title: 'Orders: a slow FY26, then ₹2,114 cr in Q1FY27', unit: 'Orders received (₹ crore); Q1-Q2FY26 derived', x: QO.map(q => q.q), series: [{ name: 'Orders', values: QO.map(q => q.orders), fmt: 'num' }], labels: 'all', source: 'Company calls and presentations' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹1.6 or less to FY24, ₹7-9 since; ₹15 by FY29E', unit: 'EPS (₹, after minorities); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Cash from operations vs profit: the gap opened in FY26', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Net profit', ref: 'A.pat', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${Math.round(fwdNow)}x now; ${n1(OWN.med)}x median since Apr-2021`, unit: 'Price ÷ next full-year EPS (x)', x: fwdShow.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdShow.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Since Apr-2021: ${n1(OWN.med)}x` }, { v: OWN23.med, text: `Since Apr-2023: ${n1(OWN23.med)}x`, color: '#8a8a8a' }], source: 'Screener.in prices (every fifth week); actual EPS, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (notes of Jan-Jul 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `ICICI Direct (22-Jul-2026), Sushil Finance (22-Jun-2026), Nuvama (22-Apr-2026), InCred (9-Jan-2026); median target ₹${n0(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.orders, P3.capacity, P3.integration, P3.moat, p.financials, P4.q1, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
