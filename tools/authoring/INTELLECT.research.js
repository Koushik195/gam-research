// INTELLECT report, part B: cover, story in charts, and the merger of part2-4b (business, the fall, industry, revenue mix, deals,
// R&D and AI, margins, moat, guidance record, earnings quality, ownership, governance, forecasts, street, valuation, risks,
// glossary, statement notes). Shared inputs in INTELLECT.ctx.js. Forecast and valuation figures are live tokens ({{...}}) that
// follow assumptions.json. As of 30-Sep-2026.
const X = require('./INTELLECT.ctx');
const { V, n0, n1, pc1, SQ, Q1, FY26, FY25, C, price, eps, epsSep28, peMult, HB, HBRK, F5, OWN, rating, medTp, chartLong, ST, withTp, stEps, SENSV, streetMult, mv, ruDays, rdTotal26, rdPct26, A, b } = X;
const P2 = require('./INTELLECT.part2'), P3 = require('./INTELLECT.part3'), P4 = require('./INTELLECT.part4');
const gap28 = (eps[1] / stEps('FY28E') - 1) * 100, pxSep28 = price / epsSep28, dcfV = mv('dcf').value;

const cover = {
  headline: `Good products, flat profits, and a price that now expects little: ${rating} at ${peMult}x Sep-28E earnings on the house rule; the DCF (₹${n0(dcfV)}) says the margin of safety is thin`,
  lead: `Intellect Design Arena sells banking and insurance software (₹${n0(FY26.revenueCo)} cr revenue in FY26: licences, subscriptions, maintenance and implementation) to banks in 60+ countries. Revenue doubled in five years but EPS has not grown since FY22 (₹25.94 then, ₹${n1(X.EPS26ADJ)} in FY26 before the exceptional), as margins fell from 25% to 19% and amortisation of capitalised products rose. The stock fell from ₹1,188 (Jun-2025) to ₹${n0(price)} on 30-Sep-2026: all of it the multiple, since trailing EPS rose. We model revenue +${X.F.salesGrowth.map(n1).join('% / +')}% and EPS ₹${n1(eps[0])} / ₹${n1(eps[1])} / ₹${n1(eps[2])} in FY27-29E, ${n1(Math.abs(gap28))}% ${gap28 < 0 ? 'below' : 'above'} the street for FY28E. The street values Intellect on **P/E on FY28E** (Choice 22x, Sharekhan 25x; both Buy). The house rule takes its own median one-year-forward P/E since Apr-2021 (${n1(HB.med)}x, EPS before the exceptional) and applies the IT sector's ${n1(Math.abs(F5.pe))}% five-year de-rating: ${peMult}x Sep-28E EPS of ₹${n1(epsSep28)} = **{{dcf.tp|inr}}** ({{dcf.upside|chg}}).`,
  arguments: [
    { h: 'The fall was the multiple, not the business', p: `From Jun-2025 to Sep-2026 the trailing P/E roughly halved while trailing EPS (before the exceptional) rose ~12%. Mid-2025 priced a breakout in margins and profit that did not come; Q3FY26's investment-led margin dip and the Feb-2026 software sell-off reset it. At ₹${n0(price)} the stock is ${n1(price / eps[0])}x our FY27E and ${n1(price / eps[1])}x FY28E (the house one-year-forward basis), below even its post-Feb-2026 median of ${n1(HBRK.med)}x.` },
    { h: 'The products sell; the profits lag', p: `Licence-linked revenue was 54% of Q1FY27 revenue, ARR ₹${n0(FY26.arrQ4)} cr, the pipeline ₹${n0(Q1.pipeline)} cr with ${Q1.destinyInPipeline} large deals in pursuit. But FY26 growth (22%) leaned on Central 1 (near-zero margin) and a weak rupee, ₹${n0(rdTotal26)} cr (${n1(rdPct26)}% of revenue) went into development, and selling costs rose faster than revenue in Q1FY27. We assume the margin recovers only to ${X.AS.ebitdaMargin[2]}% by FY29E.` },
    { h: 'Cash comes in slowly', p: `Receivables plus unbilled revenue were ${n0(ruDays(FY26))} days of revenue at Mar-2026 (the company's 126-day DSO leaves out amounts not yet due), ₹30.6 cr was written off in FY26, and free cash flow over FY22-26 was about 70% of profit. The balance sheet is strong (₹${n0(FY26.cashCo)} cr of cash, no debt), so this limits returns rather than threatens solvency.` },
    { h: `Valuation: ${peMult}x on the rule, ~${Math.round(pxSep28)}x in the market`, p: `Every multiple row gives a ${rating} (lowest: the post-break window, ${SENSV[3].m}x, ₹${n0(SENSV[3].v)}); expensing all development raises the value, so capitalisation does not flatter the target. The street's ${streetMult}x on our FY28E EPS gives ~₹${n0(X.streetAtOurs)}; its median target is ₹${n0(medTp)}. The DCF (₹${n0(dcfV)}) is the counterweight: with ROE near the cost of equity and 27% of revenue tied up in working capital, cash flows do not support much more than today's price unless margins rise.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due in late October 2026): does the margin hold near 20% after the wage rise, and is licence revenue steady?',
    'Destiny-deal conversion: 101 large deals in the pipeline at Jun-2026; licence and platform revenue are where wins show first.',
    'Receivables and unbilled revenue at the Sep-2026 half-year balance sheet.',
    'Purple Fabric: first disclosed revenue or named customers at scale.',
    'Management\'s ₹4,000 cr revenue / ₹1,000 cr PBT aim for FY28: any restatement of it.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const L = SQ.quarters, long = chartLong;
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[b - 4])} cr (FY22) → ₹${n0(A.sales[b])} cr (FY26)`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'ends', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: 'EPS: flat from FY22 to FY26', unit: 'EPS (₹, reported; forecasts GAM)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'Licence revenue per quarter swings (₹ crore)', unit: '₹ crore', x: L, series: [{ name: 'Licence', values: SQ.license, fmt: 'num' }], labels: 'all', source: 'Choice Q1FY27 note (company mix); Q1FY27 presentation' },
      { type: 'line', title: 'and the margin swings with it (EBITDA on revenue, %)', unit: 'EBITDA margin (%)', x: L, series: [{ name: 'EBITDA margin', values: SQ.ebitdaPct, fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: 'Choice Q1FY27 note; Screener.in' },
    ] },
    { pair: [
      { type: 'column', title: `Receivables + unbilled revenue: ${n0(ruDays(FY26))} days of revenue`, unit: 'Days of revenue', x: ['Mar-24', 'Mar-25', 'Mar-26'], series: [{ name: 'Days', values: [[C.fy24, A.sales[b - 2]], [FY25, A.sales[b - 1]], [FY26, A.sales[b]]].map(([o, s]) => Math.round((o.receivables + o.contractAssets) / s * 365)), fmt: 'num' }], labels: 'all', min: 0, source: 'AR FY25 and FY26; Screener.in revenue' },
      { type: 'column', title: 'Development capitalised vs amortised (₹ crore)', unit: '₹ crore', x: C.capitalisation.years, series: [{ name: 'Capitalised', values: C.capitalisation.additions.map(Math.round), fmt: 'num' }, { name: 'Amortised', values: C.capitalisation.amortisation.map(Math.round), fmt: 'num' }], labels: 'none', source: 'AR FY25 and FY26 notes on intangibles' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E since 2019: ~10x before the turnaround, ${n1(HB.med)}x median since Apr-2021, ${n1(long.at(-1)[1])}x at the last point`, unit: 'Price ÷ next full-year EPS (x; FY26 before the exceptional)', x: long.map(x => x[0]), series: [{ name: 'Forward P/E', values: long.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median since Apr-2021: ${n1(HB.med)}x` }, { v: peMult, text: `Our multiple: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (every fifth week); actual EPS, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street and the DCF', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...withTp.map(s => s.broker), `Street median (${withTp.length})`, 'GAM DCF (cross-check)', 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), medTp, Math.round(dcfV), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Choice (1-Aug-2026) and Sharekhan (4-Aug-2026) notes; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.segments, P2.deals, P2.people, P2.margins, P3.moat, p.financials, P3.guidance, p.capital, P3.quality, p.balance, P3.ownership(p.ownershipBase), P3.governance, P3.forecasts, P4.street, P4.valuation, P4.risks, p.statements, P4.glossary],
  statementNotes: P4.statementNotes,
};
