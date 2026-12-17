// SONATSOFTW report, part 2b: the international services business, the domestic reselling business, AI, people and margins.
const X = require('./SONATSOFTW.ctx');
const { C, n0, n1, pc1, SQ, Q1, QI, QD, FY26, HIST, A24, A25, A26, INT, DOM, SEG, SB, usdGrowth, SRC } = X;
const d = v => (v == null ? 'n.c.' : n1(v)), dp = v => (v == null ? 'n.c.' : `${n1(v)}%`), MX = QI.mix, last = a => a[a.length - 1];
const SQE = SQ.filter(q => q.intlEbitdaPct != null), PR = C.profile;
const hy = ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const gcYears = [A24, A25, A26];

const international = {
  id: 'international', nav: 'International IT services', kicker: 'Business 1', title: `International IT services: US$${HIST.usdRevM.FY26}m, flat for two years, with a margin that fell from ${HIST.intlEbitdaPct.FY22}% to ${QI.ebitdaPct}%`,
  blocks: [
    { exhibit: { type: 'table', title: 'International IT services by quarter', head: ['Quarter', 'Revenue (US$ m)', 'Revenue (₹ cr)', 'EBITDA (₹ cr)', 'EBITDA margin', '₹ per US$ (implied)'], rows: SQ.map(q => [q.q, n1(q.intlUsdM), n0(q.intlRevCr), d(q.intlEbitdaCr), dp(q.intlEbitdaPct), n1(q.inrPerUsd)]), source: 'Company fact sheets (Q3FY25 to Q1FY27); Q1-Q2FY25 revenue derived from the YoY growth rates in later fact sheets. EBITDA is before forex and other income. n.c. = not compiled.' } },
    { p: `**Growth.** The business grew from US$${HIST.usdRevM.FY21}m in FY21 to US$${HIST.usdRevM.FY24}m in FY24, the last step with Quant. Since then: US$${HIST.usdRevM.FY25}m (FY25, +3.7%) and US$${HIST.usdRevM.FY26}m (FY26, ${pc1(INT.fy26.usdGrowthPct)}). In FY26 a large BFSI client was lost and a large retail client cut its work without warning (Q3FY26 call); analysts on the Q1FY27 call noted that top-10 revenue had been weak for six quarters. The top ten clients were ${MX.top10Pct[0]}% of revenue a year ago and ${last(MX.top10Pct)}% in Q1FY27. Q1FY27 revenue was US$${QI.usdM}m (${pc1(QI.ccQoqPct)} QoQ, ${pc1(QI.ccYoyPct)} YoY in constant currency); the quarter's order book was US$${QI.orderBookUsdM}m, ${QI.bookToBill}x revenue. Management expects the top five to be stable now and to grow again "in few couple of more quarters".` },
    { p: `**Margin.** EBITDA margin was ${hy.slice(0, 4).map(y => HIST.intlEbitdaPct[y] + '%').join(', ')} in FY20-23, then ${HIST.intlEbitdaPct.FY24}%, ${HIST.intlEbitdaPct.FY25}% and ${HIST.intlEbitdaPct.FY26}%. FY26's recovery came from moving work offshore (${MX.offshorePct[0]}% to ${last(MX.offshorePct)}% of revenue in a year) and cutting headcount (group employees ${n0(PR.employeesGroupMar25)} to ${n0(PR.employeesGroupMar26)}). Q4FY26 reached ${QI.ebitdaPctQ4}%, and on 11-May-2026 management said the margin would stay "similar". Q1FY27 came in at ${QI.ebitdaPct}%. ${C.q1fy27.marginBridge.replace(/^International EBITDA margin fell 4.8 points QoQ to 15.4%: /, 'The company\'s explanation: ')} The CFO would not give a steady-state margin.` },
    { pair: [
      { type: 'column', title: `US dollar revenue: US$${HIST.usdRevM.FY20}m (FY20) to US$${HIST.usdRevM.FY26}m (FY26); US$${n0(SEG[2].usd)}m in FY29E on our numbers`, unit: 'Revenue (US$ m)', x: [...hy, 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'International revenue', values: [...hy.map(y => HIST.usdRevM[y]), ...SEG.map(s => s.usd)], fmt: 'n1' }], labels: 'all', source: 'Company presentations; GAM estimates FY27-29E' },
      { type: 'line', title: `International EBITDA margin: ${HIST.intlEbitdaPct.FY21}% (FY21) to ${HIST.intlEbitdaPct.FY26}% (FY26); ${SEG[0].intlM}% in FY27E`, unit: 'EBITDA before forex and other income, % of revenue', x: [...hy, 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'EBITDA margin', values: [...hy.map(y => HIST.intlEbitdaPct[y]), ...SEG.map(s => s.intlM)], fmt: 'pct' }], labels: 'all', min: 10, max: 28, source: 'Company presentations; GAM estimates FY27-29E' },
    ] },
    { callout: `**Our read:** this is the business that sets the stock's value (${Math.round(X.intlShareE[0])}% of FY27E EBITDA). We model US$ growth of ${usdGrowth.map(g => pc1(g)).join(', ')} for FY27-29E and margins of ${SEG.map(s => s.intlM + '%').join(', ')}: below Emkay (US$ +0.6%, +7.4%, +10.1%) and ICICI Direct (about 5% a year) on growth after FY27, because nothing in the order book or the top accounts yet shows growth returning.` },
  ],
};

const domestic = {
  id: 'domestic', nav: 'Domestic products & services', kicker: 'Business 2', title: `Domestic: ₹${n0(A26.domRevCr)} cr of licence billing that leaves ₹${n0(A26.domGcCr)} cr of gross contribution; FY26 showed who sets the terms`,
  blocks: [
    { p: `Sonata Information Technology sells Microsoft's cloud (Azure, Microsoft 365, Dynamics) and other vendors' software to Indian companies, bills the customer, pays the vendor and keeps a margin. ${QD.cloudPct}% of Q1FY27 billing was cloud and ${QD.annuityPct}% was annuity (renewing contracts). The business needs ${PR.headcountDomesticQ1Fy27} people and almost no capital: receivables are funded by payables to the vendors. Management asks to be judged on **rupees of gross contribution**, not on margin, because large contracts are won at "very, very low margin or almost nil margin" and earn more as services are added.` },
    { exhibit: { type: 'table', title: 'Domestic products and services (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27', 'FY27E', 'FY28E', 'FY29E'], wide: [0], rows: [
      ['Billing (revenue)', ...gcYears.map(a => n0(a.domRevCr)), n0(X.qq('Q1FY26').domRevCr), n0(QD.revenueCr), ...SEG.map(s => n0(s.dom))],
      ['Growth', '+7.4%', pc1((A25.domRevCr / A24.domRevCr - 1) * 100), pc1((A26.domRevCr / A25.domRevCr - 1) * 100), '', pc1(QD.revenueYoyPct), ...SB.domGrowthPct.map(g => pc1(g))],
      { hl: true, cells: ['**Gross contribution**', ...gcYears.map(a => `**${n0(a.domGcCr)}**`), `**${n1(X.qq('Q1FY26').domGcCr)}**`, `**${n1(QD.gcCr)}**`, ...SEG.map(s => `**${n0(s.gc)}**`)] },
      ['Growth', '', pc1((A25.domGcCr / A24.domGcCr - 1) * 100), pc1((A26.domGcCr / A25.domGcCr - 1) * 100), '', pc1(QD.gcYoyPct), ...SB.domGcGrowthPct.map(g => pc1(g))],
      ['Gross contribution, % of billing', ...gcYears.map(a => `${n1(a.domGcPctOfRev)}%`), `${n1(X.qq('Q1FY26').domGcPctOfRev)}%`, `${n1(QD.gcCr / QD.revenueCr * 100)}%`, ...SEG.map(s => `${n1(s.gcPct)}%`)],
      ['EBITDA', ...gcYears.map(a => n0(a.domEbitdaCr)), d(X.qq('Q1FY26').domEbitdaCr), n1(QD.ebitdaCr), ...SEG.map(s => n0(s.domE))],
      ['EBITDA, % of gross contribution', ...gcYears.map(a => `${Math.round(a.domEbitdaCr / a.domGcCr * 100)}%`), X.qq('Q1FY26').domEbitdaCr ? `${Math.round(X.qq('Q1FY26').domEbitdaCr / X.qq('Q1FY26').domGcCr * 100)}%` : 'n.c.', `${Math.round(QD.ebitdaCr / QD.gcCr * 100)}%`, ...SB.domEbitdaPctOfGc.map(g => `${g}%`)],
    ], source: 'Company presentations (Q4FY24 to Q1FY27); FY24 billing growth from the FY23 figure of ₹5,540 cr; GAM estimates FY27-29E' } },
    { p: `**What went wrong in FY26.** ${DOM.directBilling.replace(/^In FY26 /, 'In FY26 ')} We read "one of our large OEM partners" as Microsoft; the Q4FY26 call uses the words "Microsoft India direct billing". **What management is doing:** ${DOM.strategy.charAt(0).toLowerCase() + DOM.strategy.slice(1)}` },
    { pair: [
      { type: 'column', title: `Domestic billing: ₹${n0(C.domestic.fy.FY20.rev)} cr (FY20) to ₹${n0(A26.domRevCr)} cr (FY26)`, unit: 'Billing (₹ crore)', x: hy, series: [{ name: 'Domestic revenue', values: hy.map(y => C.domestic.fy[y].rev), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
      { type: 'column', title: `Gross contribution per quarter: ₹${n1(QD.gcCr)} cr in Q1FY27, ${pc1(QD.gcYoyPct)} YoY`, unit: 'Gross contribution (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Gross contribution', values: SQ.map(q => q.domGcCr), fmt: 'n1' }], labels: 'all', source: 'Company fact sheets; Q1-Q2FY25 derived from YoY growth rates' },
    ] },
    { callout: `**Our read:** a good business in a weak bargaining position. It earns about ₹${n0(A26.domPatCr)} cr of profit a year on almost no capital, and India's cloud spending should keep billing growing. But Sonata sells someone else's product, and the vendor showed in FY26 that it can take the largest customers direct. We model gross contribution growth of ${SB.domGcGrowthPct.join('%, ')}% for FY27-29E, with EBITDA at ${SB.domEbitdaPctOfGc[0]}% of gross contribution (FY24-26: 63-70%).` },
  ],
};

const ai = {
  id: 'ai', nav: 'AI', kicker: 'Technology', title: 'AI: a US$340m pipeline on management\'s count, US$21.7m of orders, and a base of application work that AI makes cheaper',
  blocks: [
    { p: `Management's case (Q1FY27 call and presentation): ${INT.aiClaims.charAt(0).toLowerCase() + INT.aiClaims.slice(1)} A Chief AI Officer, Hari Rebala, was appointed in Q1FY27, and part of the Q1 margin fall was "investment in AI talent and advisory". ${QI.outputBasedPct}% of international revenue is now billed on output rather than hours.` },
    { exhibit: { type: 'table', title: 'AI: what helps and what hurts', head: ['Helps Sonata', 'Hurts Sonata'], wide: [0, 1], rows: [
      ['Close to Microsoft: Copilot, Fabric and Azure AI projects come through the same channel as its existing work', 'Application modernisation, testing and support are the work AI coding tools shorten first; clients ask for the saving at renewal'],
      [`AI-led orders were ${Math.round(QI.aiOrderBookUsdM / QI.orderBookUsdM * 100)}% of the Q1FY27 order book; FY26 AI-led orders were US$${INT.fy26.aiOrderBookUsdM}m`, `The definition of "AI-led" is the company's own, and US$${INT.fy26.aiOrderBookUsdM}m of FY26 AI orders sat alongside a 2.1% fall in total US$ revenue`],
      ['The domestic arm sells the AI products themselves (Microsoft 365 Copilot, Azure) to Indian companies', 'Sonata is small (US$328m) next to the firms it bids against, and AI platforms need investment that already costs margin'],
    ], source: 'Q1FY27 presentation and call; the right-hand column is GAM Research\'s judgement' } },
    { callout: '**Our view:** AI is so far a change in what the same clients buy, not new growth. We do not model a separate AI revenue line; the test is whether total US dollar revenue grows.' },
  ],
};

const people = {
  id: 'people', nav: 'People & margins', kicker: 'Operations', title: `People and margins: utilisation ${QI.utilisationPct}%, ${last(MX.offshorePct)}% of work offshore; the easy margin gains are used up`,
  blocks: [
    { exhibit: { type: 'tiles', title: 'International services, Q1FY27', tiles: [
      { k: 'Headcount', v: n0(PR.headcountInternationalQ1Fy27), d: `group ${n0(PR.headcountQ1Fy27)}; ${n0(PR.employeesGroupMar25)} at Mar-2025` },
      { k: 'Utilisation', v: `${QI.utilisationPct}%`, d: `${QI.utilisationQ4Pct}% in Q4FY26` },
      { k: 'Attrition (12 months)', v: `${QI.attritionPct}%`, d: '16% a year earlier' },
      { k: 'Offshore share', v: `${QI.offshorePct}%`, d: `${MX.offshorePct[0]}% a year earlier` },
      { k: 'Clients above US$5m', v: `${QI.clients5m}`, d: `${QI.clients10m} above US$10m` },
      { k: 'Debtor days', v: `${QI.dso}`, d: `domestic ${QD.dso}` },
    ], source: 'Q1FY27 fact sheet' } },
    { p: `Employee cost was ₹${n0(FY26.employeeCostCr)} cr in FY26 (₹${n0(FY26.employeeCostFy25Cr)} cr in FY25) and subcontracting ₹${n0(FY26.subcontractCr)} cr (₹${n0(FY26.subcontractFy25Cr)} cr): together down ${n1(Math.abs(((FY26.employeeCostCr + FY26.subcontractCr) / (FY26.employeeCostFy25Cr + FY26.subcontractFy25Cr) - 1) * 100))}% while services revenue rose ${pc1((A26.intlRevCr / A25.intlRevCr - 1) * 100)} in rupees, helped by a weaker rupee (₹${n1(A25.inrPerUsd)} to ₹${n1(A26.inrPerUsd)} per US dollar on the reported figures). FY26 pay also included a ₹28.2 cr reversal of long-term incentive provisions for key management "based on actual outcome of underlying performance linked parameters" (AR FY26, note 35; our reading: the targets were not met), and Q4FY26 a one-time compensation benefit worth about two points of margin. The levers that lifted the margin from ${HIST.intlEbitdaPct.FY25}% to ${HIST.intlEbitdaPct.FY26}% (offshoring, fewer people, a weaker rupee, incentive reversals) do not repeat at the same rate; from here the margin depends on revenue growth and utilisation. We model ${SEG.map(s => s.intlM + '%').join(', ')}.` },
  ],
};

module.exports = { international, domestic, ai, people };
