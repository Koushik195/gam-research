// SONATSOFTW report, part B: cover, story in charts, and the merger of part2-4b (business, history, industry and tailwinds,
// the two businesses, AI, people, moat, guidance record, earnings quality, ownership, governance, forecasts, street,
// valuation, risks, glossary, statement notes). Shared inputs in SONATSOFTW.ctx.js. Forecast and valuation figures are live
// tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./SONATSOFTW.ctx');
const { V, A, n0, n1, pc1, SQ, Q1, QI, QD, FY26, HIST, price, eps, epsSep28, peMult, HB, F5, OWN, rating, medTp, usdGrowth, chartLong, withTp, stEps, streetMult, mcap, buyBelow, sellAbove, SEG, SB, A24, A25, A26, EX, EPS26ADJ, EPS24ADJ, PRE } = X;
const P2 = require('./SONATSOFTW.part2'), P3 = require('./SONATSOFTW.part3'), P4 = require('./SONATSOFTW.part4');
const gap28 = (eps[1] / stEps('FY28E') - 1) * 100, pxSep28 = price / epsSep28, BS = FY26.balance;
const SQE = SQ.filter(q => q.intlEbitdaPct != null);

const cover = {
  headline: `Sonata's services arm has stopped growing and its reselling arm depends on Microsoft's terms; the house rule gives a marginal ${rating} at ${peMult}x Sep-28E earnings after a 19% fall in seven weeks`,
  lead: `Sonata Software is two businesses. International IT services (US$${HIST.usdRevM.FY26}m in FY26; ${X.C.profile.mixFy26.internationalPatPct}% of profit) modernises and runs software for US and European clients, much of it on Microsoft's platforms. The domestic business resells Microsoft and other cloud licences in India: ₹${n0(A26.domRevCr)} cr of billing that leaves ₹${n0(A26.domGcCr)} cr of gross contribution. After buying Quant in FY23, services revenue has been flat in dollars for two years (US$${HIST.usdRevM.FY24}m in FY24) and its EBITDA margin has gone from ${HIST.intlEbitdaPct.FY22}% (FY22) to ${QI.ebitdaPct}% (Q1FY27). FY26 brought a CEO exit, ₹${n0(Math.abs(FY26.exceptionalNetCr))} cr of net exceptional charges, missed loan covenants (waived) and Microsoft billing some large customers directly. The stock fell from ₹318 on the Q1FY27 results day to ₹${price}, ${n1(pxSep28)}x our Sep-28E EPS. Our target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating} by about one point, on valuation alone.`,
  arguments: [
    { h: 'Services: two years without growth, and a margin that keeps surprising', p: `US$ revenue was US$${HIST.usdRevM.FY24}m (FY24), US$${HIST.usdRevM.FY25}m and US$${HIST.usdRevM.FY26}m (FY26, ${pc1(X.INT.fy26.usdGrowthPct)}); Q1FY27 was ${pc1(QI.ccYoyPct)} YoY in constant currency. A large BFSI client was lost and a large retail client ramped down in FY26; the top ten clients fell from 56% to ${QI.top10Pct}% of revenue in a year. On 11-May-2026 management said the margin would stay near Q4's ${QI.ebitdaPctQ4}%; Q1FY27 came in at ${QI.ebitdaPct}%. We model US$ growth of ${usdGrowth.map(g => pc1(g)).join(' / ')} and margins of ${SEG.map(s => s.intlM).join('% / ')}% for FY27-29E.` },
    { h: 'Domestic: a cash machine on someone else\'s terms', p: `Billing grew from ₹${n0(X.C.domestic.fy.FY20.rev)} cr (FY20) to ₹${n0(A26.domRevCr)} cr (FY26) with ${X.C.profile.headcountDomesticQ1Fy27} people and almost no capital, and earned ₹${n0(A26.domPatCr)} cr of profit in FY26. But when Microsoft began billing some large customers directly in FY26, gross contribution fell 3.5% although billing rose 5.9%. Q1FY27 recovered (${pc1(QD.gcYoyPct)} YoY). We model gross contribution growth of ${SB.domGcGrowthPct.join('% / ')}%.` },
    { h: 'Earnings quality and governance: amber, all of it disclosed', p: `Exceptional items hit FY24 (₹175 cr after tax) and FY26 (₹${n1(Math.abs(FY26.exceptionalNetCr))} cr net, including a ₹${n0(Math.abs(EX.receivableImpairmentCr))} cr allowance for a customer now in litigation, partly offset by ₹${n0(EX.contingentReversalCr)} cr of Quant earn-out written back). FY26 other income of ₹${n1(FY26.otherIncomeCr)} cr was mostly forex gain. Loan covenants were not met at Mar-2026 and were waived; the CEO left in May-2026. Goodwill is ₹${n0(BS.goodwillCr)} cr, ${Math.round(BS.goodwillCr / BS.netWorthCr * 100)}% of net worth. On EPS before exceptional items FY26 was ₹${EPS26ADJ}; we forecast ₹${n1(eps[0])} for FY27E, a fall.` },
    { h: `Valuation: the rule gives ${peMult}x; the market pays ~${n1(pxSep28)}x`, p: `Sonata's forward P/E has a ${n1(HB.med)}x median since Apr-2021 (on EPS before exceptional items); the nine IT peers trade ${Math.abs(F5.pe).toFixed(1)}% below their own five-year medians, so the rule gives ${n1(HB.med)}x × ${(1 + F5.pe / 100).toFixed(3)} = ${peMult}x on Sep-28E EPS of ₹${n1(epsSep28)}: {{dcf.tp|inr}}. The call is close: a BUY below ~₹${n0(buyBelow)}, a SELL above ~₹${n0(sellAbove)}. The median includes FY24-25, when the stock traded at 30x and more on growth that did not come; on the last six months' history alone it is a HOLD, and on FY17-21 history (${n1(PRE.med)}x) a SELL. Our EPS is ${n1(Math.abs(gap28))}% ${gap28 < 0 ? 'below' : 'above'} the median of the two notes we read for FY28E; their ${streetMult}x on our EPS gives ₹${n0(X.streetAtOurs)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether the international EBITDA margin recovers from 15.4% as the delayed large-deal ramp-up completes.',
    'International US dollar revenue: any quarter-on-quarter growth, and whether the top five clients stay stable as management says.',
    'Domestic gross contribution: a second quarter of double-digit growth after Microsoft\'s direct-billing change.',
    'Repayment of the dollar term loans (due by Mar-2028) and the covenant tests after the Mar-2026 waiver.',
    'The new CEO\'s plan for the international business, and any acquisition.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const long = chartLong.filter(x => x[0] >= '2016-04-01');
const ey = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], ei = ey.map(y => A.labels.indexOf(y));
const epsRep = ei.map(i => A.eps[i]), epsAdj = epsRep.map((v, j) => (ey[j] === 'FY24' ? Math.round(EPS24ADJ * 10) / 10 : ey[j] === 'FY26' ? EPS26ADJ : v));
const by = [A24, A25, A26];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `International revenue: US$81-87m a quarter for nine quarters; US$${QI.usdM}m in Q1FY27`, unit: 'Revenue per quarter (US$ m)', x: SQ.map(q => q.q), series: [{ name: 'International US$ revenue', values: SQ.map(q => q.intlUsdM), fmt: 'n1' }], labels: 'all', source: 'Company fact sheets; Q1-Q2FY25 derived from YoY growth rates' },
      { type: 'line', title: `International EBITDA margin: ${QI.ebitdaPctQ4}% in Q4FY26, ${QI.ebitdaPct}% in Q1FY27`, unit: 'EBITDA before forex and other income (%)', x: SQE.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQE.map(q => q.intlEbitdaPct), fmt: 'pct' }], labels: 'all', min: 10, max: 24, source: 'Company fact sheets' },
    ] },
    { pair: [
      { type: 'column', title: `Domestic gross contribution: FY26 fell 3.5%; Q1FY27 ${pc1(QD.gcYoyPct)} YoY`, unit: 'Gross contribution per quarter (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Gross contribution', values: SQ.map(q => q.domGcCr), fmt: 'n1' }], labels: 'all', source: 'Company fact sheets; Q1-Q2FY25 derived from YoY growth rates' },
      { type: 'column', title: `EBITDA by business: services ₹${n0(A24.intlEbitdaCr)} cr in FY24, ₹${n0(SEG[0].intlE)} cr in FY27E`, unit: 'EBITDA before forex and other income (₹ crore)', x: ['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'International IT services', values: [...by.map(a => a.intlEbitdaCr), ...SEG.map(s => Math.round(s.intlE))], fmt: 'num' }, { name: 'Domestic products and services', values: [...by.map(a => a.domEbitdaCr), ...SEG.map(s => Math.round(s.domE))], fmt: 'num' }], labels: 'all', source: 'Company presentations; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: `EPS: ₹${n1(epsRep[1])} in FY23, ₹${n1(eps[0])} in FY27E; no growth in four years`, unit: 'EPS (₹; restated for bonus issues)', x: [...ey, 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Reported', values: [...epsRep, ...eps], fmt: 'n1' }, { name: 'Before exceptional items', values: [...epsAdj, ...eps], fmt: 'n1' }], labels: 'all', source: 'Screener.in; AR FY26 and Q4FY25 presentation (exceptional items; FY26 tax effect is our estimate); GAM estimates FY27-29E' },
      { type: 'column', title: `Paying for Quant: earn-out liability ₹990 cr (Mar-24) to ₹${n0(BS.deferredConsiderationCr)} cr (Mar-26)`, unit: '₹ crore at year-end', x: ['Mar-24', 'Mar-25', 'Mar-26'], series: [{ name: 'Quant earn-out liability', values: [989.5, BS.deferredConsiderationFy25Cr, BS.deferredConsiderationCr], fmt: 'num' }, { name: 'Borrowings incl. leases (Screener)', values: ['FY24', 'FY25', 'FY26'].map(y => A.borrowings[A.labels.indexOf(y)]), fmt: 'num' }], labels: 'all', source: 'AR FY26 note 29; Screener.in' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E since FY17: ${n1(PRE.med)}x median before Apr-2021, ${n1(HB.med)}x since; ${n1(long.at(-1)[1])}x at the last point`, unit: 'Price ÷ next full-year EPS before exceptional items (x)', x: long.map(x => x[0]), series: [{ name: 'Forward P/E', values: long.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 2, lines: [{ v: HB.med, text: `Median since Apr-2021: ${n1(HB.med)}x` }, { v: peMult, text: `Our multiple: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; company EPS; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (to 30-Sep-2026)', unit: `₹ per share; CMP ₹${price}`, x: [...withTp.map(s => s.broker.replace(/ \(.*\)$/, '') + (s.verified ? '' : ' *')), `Street median (${withTp.length})`, 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), medTp, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and listings (May-Aug 2026); * listing only, not verified against the note' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.international, P2.domestic, P2.ai, P2.people, P3.moat, p.financials, P3.guidance, p.capital, P3.quality, p.balance, P3.ownership(p.ownershipBase), P3.governance, P3.forecasts, P4.street, P4.valuation, P4.risks, p.statements, P4.glossary],
  statementNotes: P4.statementNotes,
};
