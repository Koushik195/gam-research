// Authoring source for the Zydus Wellness initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis). Part A (this file +
// ZYDUSWELL.partA2.js): chapters built on reported financials (Screener, consolidated; FY = April-March; Heinz India from
// 30-Jan-2019, RiteBite from 2-Dec-2024, Comfort Click from 29-Aug-2025; all per-share figures on 31.816 cr post-split
// shares). Part B (ZYDUSWELL.research.js + part2-6, shared ZYDUSWELL.ctx/ctx2/ctx3.js) adds the research chapters, cover,
// rating and statement notes. Usage: node tools/authoring/ZYDUSWELL.js (after node src/model.js ZYDUSWELL).
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'ZYDUSWELL', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/ZYDUSWELL.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('ZYDUSWELL: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const X = require('./ZYDUSWELL.ctx3');
const { C, SG, F, n0, n1, FY26, FY25, Q1, SA, SQ, BL, epsBase, epsAdj, AMORT, SHARES } = X;
const SRC = { co: 'Zydus Wellness annual report FY26 and results presentations; Screener.in (consolidated); GAM Research', est: 'Company, GAM Research estimates' };
const pct = (a, base) => Math.round(a / base * 1000) / 10;
const cogs = y => y.materials + y.purchases + y.inventoryChange, othEx = y => y.otherExpenses - y.adSales - y.freight - y.commission - y.fxGain;
const costRow = y => [pct(cogs(y), y.revenue), pct(y.employee, y.revenue), pct(y.adSales, y.revenue), pct(y.freight + y.commission, y.revenue), pct(othEx(y), y.revenue), pct(y.ebitda, y.revenue)];
const HY = SA.filter(a => a.epsBefore);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue doubled in five years, two-thirds of it bought; EPS before one-offs fell from ₹9.7 to ₹7.5 because margins slid and the deals brought interest and amortisation',
  blocks: [
    { p: `Zydus Wellness' revenue rose from ₹1,867 cr in FY21 to ₹${n0(FY26.revenue)} cr in FY26 (16% a year). About ₹1,400 cr of the ₹2,094 cr increase came from two purchases: RiteBite Max Protein (from 2-Dec-2024; ~₹120 cr of sales when bought, roughly double that now) and Comfort Click (from 29-Aug-2025; ₹${n0(BL.base.comfortClick)} cr in seven months). The business it owned in FY21 grew ~6-7% a year. Profit did not follow. EBITDA margin fell from 18.4% (FY21) to 13.2% (FY24) as milk, edible-oil and other input costs rose faster than prices and Complan lost ground; it recovered to 14.0% in FY25 and fell to 12.9% in FY26, when a wet summer cut the two high-margin summer brands by 18.8%. Below EBITDA, FY26 took ₹${n0(FY26.financeCost)} cr of finance cost (₹12 cr a year earlier) and ₹${n0(FY26.brandAmortisation)} cr of amortisation of acquired brands, both from the acquisitions, and ₹${n1(-FY26.exceptional)} cr of one-off costs. EPS before exceptional items went from ₹${n1(epsBase[2022])} (FY22) to ₹${n1(epsBase[2025])} (FY25) and ₹${n1(epsBase[2026])} (FY26).` },
    { pair: [
      { type: 'column', title: `Revenue: ₹1,867 cr (FY21) to ₹${n0(FY26.revenue)} cr (FY26), ₹{{F.sales.2|num}} cr in FY29E`, unit: 'Revenue from operations (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY18', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num', growth: true }], source: SRC.est },
      { type: 'line', title: 'EBITDA margin: 23% before Heinz, 12.9% in FY26; we model {{F.ebitdaMargin.0|pct}} to {{F.ebitdaMargin.2|pct}}', unit: 'EBITDA margin on revenue (%), Screener basis', x: 'fin.labels', from: 'FY16', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 8, max: 26, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: reported, before one-offs, and before brand amortisation', unit: '₹ per share on 31.816 cr post-split shares', x: HY.map(a => a.fy), series: [{ name: 'Reported', values: HY.map(a => Math.round(a.pat / SHARES * 100) / 100), fmt: 'n1' }, { name: 'Before exceptional items', values: HY.map(a => a.epsBefore), fmt: 'n1' }, { name: 'Also before brand amortisation', values: HY.map(a => Math.round((a.patBefore + (a.brandAmort || 0)) / SHARES * 100) / 100), fmt: 'n1' }], labels: 'all', source: 'AR FY26; Q4FY26 presentation slides 47-48; investor presentation Mar-2026 slide 10; Screener.in' },
      { type: 'column', title: 'Operating cash flow has not grown: ₹237 cr (FY22), ₹226 cr (FY26)', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: 'Screener.in cash-flow statement; AR FY26' },
    ] },
    { exhibit: { type: 'table', title: 'FY24 → FY26: the P&L (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Note'], wide: [4], rows: [
      ['Revenue from operations', '{{A.sales.9|num}}', '{{A.sales.10|num}}', '{{A.sales.11|num}}', `FY25 has four months of RiteBite; FY26 has seven months of Comfort Click (₹${n0(BL.base.comfortClick)} cr). Without it FY26 grew 2.4%`],
      ['EBITDA', '{{A.ebitda.9|num}}', '{{A.ebitda.10|num}}', '{{A.ebitda.11|num}}', `FY26: Comfort Click ~₹${n0(BL.fy26.comfortClickEbitda)} cr, the rest ~₹${n0(BL.fy26.coreEbitda)} cr (~12% margin; our estimate)`],
      ['Other income (before exceptional items)', '11.8', n1(FY25.otherIncome), n1(FY26.otherIncome), 'Interest and liquid-fund gains; the cash went into RiteBite'],
      ['Depreciation and amortisation', '{{A.dep.9|num}}', '{{A.dep.10|num}}', '{{A.dep.11|num}}', `Of which amortisation of acquired brands ₹${n1(FY25.brandAmortisation)} cr and ₹${n1(FY26.brandAmortisation)} cr; run-rate ~₹${n0(AMORT)} cr a year`],
      ['Finance cost', '{{A.interest.9|num}}', '{{A.interest.10|num}}', '{{A.interest.11|num}}', 'FY26: ₹84 cr on the Comfort Click acquisition loan (seven months)'],
      ['Exceptional items', '(12.1)', n1(FY25.exceptional), `(${n1(-FY26.exceptional)})`, 'FY26: Comfort Click deal costs ₹24.5 cr, RiteBite merger costs ₹9.7 cr, labour codes ₹6.6 cr. FY25: gain on a brand sold to the parent'],
      ['Tax (charge) / credit', '7', `(${n1(FY25.tax)})`, `(${n1(FY26.tax)})`, 'Tax rate −3% / 3% / 14% of profit before tax; ~26% from FY27E'],
      { hl: true, cells: ['**Net profit**', '**{{A.pat.9|num}}**', '**{{A.pat.10|num}}**', '**{{A.pat.11|num}}**', 'No minorities: every subsidiary is wholly owned'] },
      ['EPS (₹): reported / before exceptional items / also before brand amortisation', '8.39 / 8.77 / 8.77', `10.90 / ${n2(epsBase[2025])} / ${n2(epsAdj[2025])}`, `6.20 / ${n2(epsBase[2026])} / ${n2(epsAdj[2026])}`, 'The last figure is the company\'s "adjusted EPS" (₹10.92 and ₹11.17)'],
    ], source: 'Screener.in; AR FY26 consolidated statements and notes 31, 34, 36, 37; Q4FY26 presentation slide 48' } },
    { callout: '**Our view:** five years of buying growth have doubled revenue and left earnings per share lower. FY26 was the bottom: it carried the deal costs, a bridge loan at ~5% and a washed-out summer. We forecast revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} and EPS of ₹{{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}} for FY27-29E. That is a sharp recovery, but FY28E EPS is only ~26% above FY25\'s, on 2.2 times the revenue and with ₹2,700 cr of debt still to repay.' },
  ],
};
function n2(v) { return (Math.round(v * 100) / 100).toFixed(2); }

const QL = SQ.map(q => q.q);
const margins = {
  id: 'margins', nav: 'Margins & costs', kicker: 'Profitability', title: 'Margins: gross margin jumped 13 points with Comfort Click, but Amazon fees, freight and advertising took it back; the real swing factor is the summer',
  blocks: [
    { p: `Gross margin (on net sales) rose from ${FY25.grossMarginPct}% in FY25 to ${FY26.grossMarginPct}% in FY26 and ${Q1.grossMarginPct}% in Q1FY27; management guides 66-67%. Two things are at work. First, mix: Comfort Click buys finished supplements from contract makers and sells them online at a gross margin we estimate at ~80%; it then pays Amazon's commission, fulfilment and freight (commission on sales rose from ₹${n0(FY25.commission)} cr to ₹${n0(FY26.commission)} cr and freight from ₹${n0(FY25.freight)} cr to ₹${n0(FY26.freight)} cr in FY26) and spends heavily on digital advertising, so its EBITDA margin is ~14-15%, no better than the old business. Second, the old business did improve: most brands raised gross margin as dextrose, stevia and sucralose prices fell and low-margin contract manufacturing was cut, though milk (+6.8% YoY in Q1FY27) and edible oils (+7.6%) are rising again. Advertising and promotion went from ${pct(FY25.adSales, FY25.netSales)}% of net sales to ${pct(FY26.adSales, FY26.netSales)}% in FY26 and ${Q1.adSpendPctOfSales}% in Q1FY27; on the old business it is flat as a share of sales (CEO, 4-Aug-2026).` },
    { pair: [
      { type: 'hbar', title: 'Where each rupee of revenue went: FY25 vs FY26', unit: '% of revenue from operations (consolidated)', x: ['Materials and traded goods', 'Employees', 'Advertising and promotion', 'Freight and sales commission', 'Other costs', 'EBITDA'], series: [{ name: 'FY25', values: costRow(FY25), fmt: 'pct' }, { name: 'FY26', values: costRow(FY26), fmt: 'pct' }], labels: 'all', source: 'AR FY26 consolidated P&L and note 35' },
      { type: 'column', title: 'Two quarters earn the year: EBITDA by quarter', unit: 'EBITDA (₹ crore), Screener basis; Q4 and Q1 carry Glucon-D and Nycil', x: QL, series: [{ name: 'EBITDA', values: SQ.map(q => q.ebitda), fmt: 'n1' }], labels: 'all', source: 'Screener.in quarterly results (consolidated)' },
    ] },
    { pair: [
      { type: 'line', title: `Gross margin by quarter: ${SQ[0].grossMarginPct}% to ${Q1.grossMarginPct}% as Comfort Click came in`, unit: 'Gross contribution, % of net sales (company)', x: QL, series: [{ name: 'Gross margin', values: SQ.map(q => q.grossMarginPct), fmt: 'pct' }], labels: 'all', min: 40, max: 70, source: 'Q4FY26 presentation slide 45; Q1FY27 presentation slide 44' },
      { type: 'line', title: 'EBITDA margin by quarter: no higher than before', unit: 'EBITDA margin on revenue (%)', x: QL, series: [{ name: 'EBITDA margin', values: SQ.map(q => q.ebitdaMarginPct), fmt: 'pct' }], labels: 'all', min: 0, max: 25, source: 'Screener.in quarterly results (consolidated)' },
    ] },
    { callout: `**Why we model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}:** Comfort Click earned ₹${n1(BL.fy26.comfortClickPbt)} cr before tax on ₹${n0(BL.base.comfortClick)} cr of revenue in FY26 (14.1%); we give it ${BL.marginPct.comfortClick.join('% / ')}%. That leaves the old business at ~12% in FY26 (14.0% in FY25). Management wants 16-18% there "in the next couple of years" and has said so since FY23 without getting there; we take ${BL.marginPct.core.join('% / ')}%, which needs the summer brands to recover and RiteBite's margin to keep rising. Each 1pp of FY28E EBITDA margin is ~₹${n0(F.sales[1] / 100)} cr of EBITDA and ~₹${n1(F.sales[1] / 100 * (1 - X.AS.taxRate[1] / 100) / SHARES)} of EPS (~${Math.round(F.sales[1] / 100 * (1 - X.AS.taxRate[1] / 100) / SHARES / F.eps[1] * 100)}%).` },
  ],
};

module.exports = { financials, margins, SRC, pct };
if (require.main === module) require('./ZYDUSWELL.partA2').write();
