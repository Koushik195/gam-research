// NEWGEN report, part B: cover, story in charts, and the merger of part2-4b (business, the fall, industry, revenue streams,
// regions, AI, margins, moat, management record, earnings quality, ownership, governance, forecasts, street, valuation, risks,
// glossary, statement notes). Shared inputs in NEWGEN.ctx.js. Forecast and valuation figures are live tokens ({{...}}) that
// follow assumptions.json. As of 30-Sep-2026.
const X = require('./NEWGEN.ctx');
const { V, F, n0, n1, pc1, SQ, Q1, FY26, FY25, REC, HIST, price, eps, epsSep28, peMult, HB, HPRE, HPOST, HBRK, F5, OWN, rating, medTp, medTpCore, chartLong, ST, ICI, SENSV, streetMult, streetAtOurs, mv, A, b, AS, mcap, EPS26ADJ, unroundedTp, unroundedUp, shortDate, recDays, BS, esopSwingPp, fcf5 } = X;
const P2 = require('./NEWGEN.part2'), P3 = require('./NEWGEN.part3'), P4 = require('./NEWGEN.part4');
const gap28 = (eps[1] / ICI.eps.FY28E - 1) * 100, pxSep28 = price / epsSep28, dcfV = mv('dcf').value, evV = mv('ev').value;
const hy = Object.keys(HIST.annuityCr), annPct = hy.map(y => Math.round(HIST.annuityCr[y] / HIST.revenueCr[y] * 100));
const dq = Object.keys(REC.debtorDaysQ);

const cover = {
  headline: `Sticky software, stalled growth, and a price that already sits on the rule's multiple: ${rating} at ${peMult}x Sep-28E earnings`,
  lead: `Newgen Software sells its own workflow and document-management platform to banks, insurers and governments in about 79 countries (₹${n0(FY26.revenueCr)} cr revenue in FY26; ${FY26.annuityPct}% recurring). Revenue doubled in four years, then growth fell from 28% (FY24) to 5.9% (FY26) as large licence deals in India and the Gulf stopped closing, and the stock fell 72% from ₹1,690 (Jan-2025) to ₹${n0(price)} on 30-Sep-2026. Earnings did not fall: the multiple did. We model revenue +${F.salesGrowth.map(n1).join('% / +')}% and EPS ₹${n1(eps[0])} / ₹${n1(eps[1])} / ₹${n1(eps[2])} in FY27-29E, ${n1(Math.abs(gap28))}% ${gap28 < 0 ? 'below' : 'above'} the one broker estimate we could read for FY28E. The house rule (own forward P/E since Apr-2021, ${n1(HB.med)}x, marked down by the IT sector's ${pc1(F5.pe)} five-year de-rating) gives ${peMult}x and a target of {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}.`,
  arguments: [
    { h: 'The fall was the multiple, not the earnings', p: `EPS before exceptional items rose from ₹${n1(A.eps[b - 1])} in FY25 to ₹${n1(EPS26ADJ)} in FY26 while the share price fell 72% from its peak. In Jan-2025 the market paid about 70x forward earnings for 25%+ growth; by FY26 growth was 5.9% and licence revenue was down 18%. The forward P/E has been ${n1(HPRE.med)}x (median, Apr-2021 to Jun-2023), ${n1(HPOST.med)}x (Jul-2023 on) and ${n1(HBRK.med)}x since 21-Jan-2026: three regimes in five years.` },
    { h: 'The base is sticky; new sales are lumpy', p: `Recurring revenue (maintenance, support and SaaS) was ₹${n0(FY26.annuityCr)} cr, ${FY26.annuityPct}% of FY26 revenue, and grew 16% in a year new licences fell. SaaS grew ${FY26.saasGrowthPct}%. Q1FY27 revenue was back to +${n1(Q1.revenueYoyPct)}% with licences +${n0(Q1.productsYoyPct)}% on a weak base. Management gives no guidance beyond being "hopeful" of double-digit growth; we model ${n1(F.salesGrowth[0])}%, and ${AS.ebitdaMargin[0].toFixed(1)}% EBITDA margin against FY26's ${n1(A.ebitdaMargin[b])}%, which had a ${n1(esopSwingPp)}-point lift from a share-based-pay credit.` },
    { h: 'Cash-rich, but customers pay slowly', p: `₹${n0(FY26.cashCo)} cr of cash and no debt: ${Math.round(FY26.cashCo / mcap * 100)}% of market value, earning about 5% and holding ROE near 18%. Against that, debtor days rose to ${REC.debtorDays['Mar-26']} at Mar-2026 (${REC.debtorDays['Mar-25']} a year earlier), ₹${n0(REC.over12mGrossCr)} cr of receivables is over a year old, and operating cash flow was ${Math.round(fcf5.cfo / fcf5.pat * 100)}% of profit over five years. A buyback has been suggested and passed to the board; nothing is decided.` },
    { h: `Valuation: the rule lands on the market price`, p: `${n1(HB.med)}x × ${(1 + F5.pe / 100).toFixed(3)} = ${peMult}x on Sep-28E EPS of ₹${n1(epsSep28)} gives ₹${n1(unroundedTp)} before rounding (${pc1(unroundedUp)}); the stock trades at ${n1(pxSep28)}x. The post-break and twelve-month windows give ${SENSV[2].m}x (₹${n0(SENSV[2].v)}), also HOLD; EV/EBITDA (₹${n0(evV)}) and DCF (₹${n0(dcfV)}) are 11-14% higher and still HOLD. The street (median ₹${n0(medTp)}, ₹${n0(medTpCore)} without one outlier) pays ${streetMult}x for faster growth: on our EPS that is ₹${n0(streetAtOurs)}. Bull {{scen.bull.tp|inr}}, bear {{scen.bear.tp|inr}}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Governance', v: 'AMBER' },
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (not yet out on our as-of date): does revenue growth stay in double digits, and do licences grow again?',
    'The board\'s answer on a buyback, or any other use of ₹1,233 cr of cash.',
    'Debtor days at the Sep-2026 half-year balance sheet (164 at Mar-2026, 145 at Jun-2026).',
    'Large-deal closures in India and the Gulf, the two regions that stalled in FY26.',
    'The first results calls under the new CEO (from 1-Aug-2026): any guidance, order-book disclosure or pricing of AI modules.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const L = SQ.map(q => q.q), long = chartLong;
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[b - 4])} cr (FY22) → ₹${n0(A.sales[b])} cr (FY26), then slower`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'ends', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: 'EPS: nearly doubled FY22-FY25, flat in FY26 (reported, after exceptional items)', unit: 'EPS (₹, reported; forecasts GAM)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: `Screener.in; GAM estimates FY27-29E. FY26 before exceptional items: Rs${n1(EPS26ADJ)}` },
    ] },
    { pair: [
      { type: 'column', title: 'Licence revenue per quarter: the line that stalled (₹ crore, approximate)', unit: '₹ crore', x: L, series: [{ name: 'Products (licences)', values: SQ.map(q => Math.round(q.productsCr)), fmt: 'num' }], labels: 'all', source: 'Company presentations (stream percentages applied to revenue); ICICI Direct Q1FY27 note' },
      { type: 'column', title: `Recurring revenue: ${annPct[0]}% of revenue in FY22, ${annPct.at(-1)}% in FY26`, unit: 'Annuity revenue ÷ revenue (%)', x: hy, series: [{ name: 'Recurring share', values: annPct, fmt: 'pct' }], labels: 'all', min: 0, max: 80, source: 'Q1FY27 presentation (five-year charts)' },
    ] },
    { pair: [
      { type: 'line', title: `Debtor days: ${REC.debtorDaysQ[dq.at(-2)]} at Mar-2026, ${REC.debtorDaysQ[dq.at(-1)]} at Jun-2026`, unit: 'Debtor days (company, net debtors)', x: dq, series: [{ name: 'Debtor days', values: dq.map(q => REC.debtorDaysQ[q]), fmt: 'num' }], labels: 'all', min: 0, source: 'Company quarterly presentations' },
      { type: 'line', title: 'EBITDA margin: 22-26% for five years', unit: 'EBITDA margin (%, before other income)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 35, source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E since listing: ${n1(HB.med)}x median since Apr-2021, ~70x at the Jan-2025 peak, ${n1(long.at(-1)[1])}x at the last point`, unit: 'Price ÷ next full-year EPS (x; FY26 before exceptional items)', x: long.map(x => x[0]), series: [{ name: 'Forward P/E', values: long.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median since Apr-2021: ${n1(HB.med)}x` }, { v: peMult, text: `Our multiple: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (every fifth week); actual EPS, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street and our cross-checks', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => `${s.broker.replace(/ \(.*/, '')} (${shortDate(s.date)})`), 'Street median (5)', 'GAM EV/EBITDA (cross-check)', 'GAM DCF (cross-check)', 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), medTp, Math.round(evV), Math.round(dcfV), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker targets standing on 30-Sep-2026 (ICICI Direct read in full; others from listings); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.segments, P2.geography, P2.tailwind, P2.margins, P3.moat, p.financials, P3.guidance, p.capital, P3.quality, p.balance, P3.ownership(p.ownershipBase), P3.governance, P3.forecasts, P4.street, P4.valuation, P4.risks, p.statements, P4.glossary],
  statementNotes: P4.statementNotes,
};
