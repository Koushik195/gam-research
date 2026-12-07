// Authoring source for the DOMS Industries initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file + DOMS.partA2.js): chapters built on reported financials (Screener consolidated; DOMS.patch.js puts net
// profit on the attributable basis and restates the cover's share count) plus the main writer. Part B (DOMS.research.js +
// part2-6, shared DOMS.ctx.js) adds the research chapters, cover, rating and statement notes. Usage: node tools/authoring/DOMS.js
const fs = require('fs');
const path = require('path');
const X = require('./DOMS.ctx');
const { F, A, AS0, n0, n1, pc, SA, SQ, sa, ix, FY26, FY25, Q1, RD, b, SB, YRS } = X;
const SRC = { co: 'DOMS annual reports and investor presentations; Screener.in (consolidated); GAM Research', est: 'Company, GAM Research estimates' };
const rv = FY26.revenue, cp = v => Math.round(v / rv * 1000) / 10;
const cost = [['Materials and bought-in goods', cp(FY26.consumption)], ['Staff (incl. ₹6.9 cr of ESOP cost)', cp(FY26.employee)], ['Other expenses', cp(FY26.otherExpenses)], ['EBITDA', cp(FY26.ebitda)]];
const tk = (k, i) => `{{A.${k}.${i}|num}}`, i24 = ix('FY24'), i25 = ix('FY25');
const STM = AS0.segmentBuild.stationery, HYM = AS0.segmentBuild.hygiene;
const q = k => SQ.map(r => r[k]);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Revenue grew 3.4x from FY22 to FY26 (₹${n0(A.sales[ix('FY22')])} cr to ₹${n0(A.sales[b])} cr) and profit 16x; then Q1FY27 broke the pattern: sales +19%, profit −22%, as crude-linked input costs jumped`,
  blocks: [
    { p: `DOMS's revenue went from ₹${n0(A.sales[ix('FY21')])} cr in FY21 (schools shut by Covid) to ₹${n0(A.sales[ix('FY22')])} cr, ₹${n0(A.sales[ix('FY23')])} cr (+77%), ₹${n0(A.sales[i24])} cr (+27%), ₹${n0(A.sales[i25])} cr (+24%) and ₹${n0(A.sales[b])} cr in FY26 (+22%). About 6pp of FY25-26 growth was bought: Uniclan (baby diapers) joined in September 2024 and added ₹112 cr in FY25 and ₹203 cr in FY26. The stationery business alone grew ${pc((FY26.segments.stationery / FY25.segments.stationery - 1) * 100)} in FY26 to ₹${n0(FY26.segments.stationery)} cr. EBITDA margin rose from ${n1(sa('FY22').ebitdaMargin)}% (FY22) to ${n1(sa('FY23').ebitdaMargin)}%, ${n1(sa('FY24').ebitdaMargin)}% and a peak of ${n1(sa('FY25').ebitdaMargin)}% in FY25 as the 2022 price increases stuck and polymer prices fell, then slipped to ${n1(sa('FY26').ebitdaMargin)}% as the lower-margin diaper business grew. Profit attributable to shareholders: ₹14 cr, ₹96 cr, ₹153 cr, ₹${n0(A.pat[i25])} cr and ₹${n0(A.pat[b])} cr. **Then Q1FY27:** revenue +${Q1.growth}% to ₹${n1(Q1.revenue)} cr, but gross margin fell from ${Q1.grossMarginLy}% to ${Q1.grossMargin}% after a ~20% jump in raw-material prices linked to the West Asia war, EBITDA fell 16% to ₹${n1(Q1.ebitda)} cr (${Q1.ebitdaMargin}%) and profit 22% to ₹${n1(Q1.patOwners)} cr. Management chose volume and market share over price: it raised prices by only 4-5%.` },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[ix('FY22')])} cr (FY22) to ₹${n0(A.sales[b])} cr (FY26); ₹{{F.sales.2|num}} cr in FY29E`, unit: 'Revenue from operations (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY22', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num', growth: true }], source: SRC.est },
      { type: 'line', title: 'EBITDA margin: 10% (FY22) to 18% (FY25), 17% in FY26; we model {{F.ebitdaMargin.0|pct}} in FY27E, then a recovery', unit: 'EBITDA before other income, % of revenue', x: 'fin.labels', from: 'FY22', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 22, source: SRC.est },
    ] },
    { pair: [
      { type: 'hbar', title: 'Where each rupee of FY26 revenue went: 56 paise to materials, 14 to staff', unit: 'FY26, % of revenue (consolidated)', x: cost.map(c => c[0]), series: [{ name: 'Share', values: cost.map(c => c[1]), fmt: 'pct' }], labels: 'all', highlight: 'EBITDA', source: 'Q1FY27 presentation p7 (FY26 P&L)' },
      { type: 'column', title: `EPS: ₹25.2 (FY24) to ₹${A.eps[b]} (FY26); a dip to ₹{{F.eps.0|n1}} in FY27E, ₹{{F.eps.2|n1}} in FY29E`, unit: 'EPS (₹, attributable); FY27-29E = GAM', x: 'fin.labels', from: 'FY24', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: SRC.est },
    ] },
    { exhibit: { type: 'table', title: 'FY24 → FY26: the P&L (₹ crore, consolidated)', head: ['', 'FY24', 'FY25', 'FY26', 'Note'], wide: [4], rows: [
      ['Revenue from operations', tk('sales', i24), tk('sales', i25), tk('sales', b), `Gross product sales ₹${n0(FY26.gps)} cr before ~4% of trade schemes; ₹${n0(FY26.outsideIndia)} cr outside India`],
      ['Gross margin', `${sa('FY24').grossMargin}%`, `${sa('FY25').grossMargin}%`, `${sa('FY26').grossMargin}%`, 'Flat for three years as price increases matched input costs'],
      ['Staff cost (% of revenue)', `${n1(sa('FY24').employee / sa('FY24').revenue * 100)}%`, `${n1(FY25.employee / FY25.revenue * 100)}%`, `${n1(FY26.employee / FY26.revenue * 100)}%`, 'Workforce of 14,000+ (Jun-2026); the plants are labour-intensive'],
      ['EBITDA (before other income)', tk('ebitda', i24), tk('ebitda', i25), tk('ebitda', b), `Stationery ~₹${n0(SA.at(-1).stationeryEbitda)} cr (18.1%), Hygiene ₹${n1(SA.at(-1).hygieneEbitda)} cr (8.6%)`],
      ['Other income', tk('otherIncome', i24), tk('otherIncome', i25), tk('otherIncome', b), `Deposit interest fell from ₹${n1(FY25.otherIncomeNote.depositInterest)} cr to ₹${n1(FY26.otherIncomeNote.depositInterest)} cr as IPO cash went into capex`],
      ['Depreciation and amortisation', tk('dep', i24), tk('dep', i25), tk('dep', b), 'Up 72% in two years with the capacity build'],
      ['Finance cost', tk('interest', i24), tk('interest', i25), tk('interest', b), `Includes ₹${n1(X.G.directorInterestFy26)} cr paid to promoter-directors on their loans (FY26)`],
      ['Profit before tax', tk('pbt', i24), tk('pbt', i25), tk('pbt', b), 'Tax ~25.7% every year'],
      { hl: true, cells: ['**Net profit (attributable)**', `**${tk('pat', i24)}**`, `**${tk('pat', i25)}**`, `**${tk('pat', b)}**`, `**Minorities ₹${n1(FY25.nci)} cr (FY25), ₹${n1(FY26.nci)} cr (FY26)**`] },
      ['EPS (₹)', '25.23', '33.34', String(A.eps[b]), `Diluted ₹${FY26.epsDiluted}; dividend ₹${FY26.dps} a share for FY26 (~10% payout)`],
    ], source: 'Screener.in (net profit attributable, DOMS.patch.js); AR FY26 consolidated statements and notes 27-35, 41' } },
    { callout: `**Our view:** DOMS has compounded like a consumer company, but it earns its margin like a manufacturer: almost every rupee of growth needed a new machine, and the margin swings with polymer and wood prices. We forecast revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} and EPS of ₹{{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}} for FY27-29E (${n1(X.epsCagr)}% a year from FY26's ₹${A.eps[b]}). FY27E EPS falls ${pc((F.eps[0] / A.eps[b] - 1) * 100)}: the cost shock, a new plant running below capacity and lower interest income. Our FY27E and FY28E sit ${pc((F.eps[0] / X.pl.eps.FY27E - 1) * 100)} and ${pc((F.eps[1] / X.pl.eps.FY28E - 1) * 100)} against PL Capital's ₹${X.pl.eps.FY27E} / ${X.pl.eps.FY28E}, closer to Axis (₹${X.axis.eps.FY27E} / ${X.axis.eps.FY28E}).` },
  ],
};

const margins = {
  id: 'margins', nav: 'Margins & costs', kicker: 'Profitability', title: `Margins: ~70% of the raw-material basket is linked to crude; Q1FY27 gross margin fell ${n1(Q1.grossMarginLy - Q1.grossMargin)}pp. We model ${STM.margin[0]}% / ${STM.margin[1]}% / ${STM.margin[2]}% stationery EBITDA margin for FY27-29E against 18.1% in FY26`,
  blocks: [
    { p: `**What DOMS buys.** About 40% of the raw-material basket is directly crude-linked (polymers, the main input for pens, sharpeners, scales and boxes) and another ~30% indirectly (crude derivatives are used in making them), on management's split; the rest includes plantation wood slats, graphite, paper and pigments. Uniclan's diapers use superabsorbent polymer and non-woven fabric, also oil derivatives. **What happened.** Raw-material prices rose 15-20% from March 2026 as the West Asia conflict lifted oil and shipping costs; in Q1FY27 the average increase was ~20%, which added 10-11% to the cost of goods. DOMS took a 4-5% price increase (mostly by cutting trade schemes and channel margins), leaving a ~500bp gap at spot prices, and says it will not raise prices again in Q2. Staff cost rose with a new ESOP tranche (+0.2pp) and hiring for the new plant; a channel-partner meet and the ceremony for the first new building cost 0.4pp. Management calls Q1 "probably the bottom" and aims to be back at ~16-17% by FY28. It has done this before: after the 2022 crude spike, 4-5% phased price increases and easing input costs took the margin from 10% (FY22) to 18% (FY25).` },
    { pair: [
      { type: 'line', title: `Quarterly gross margin: 42-44% for two years, ${Q1.grossMargin}% in Q1FY27`, unit: 'Gross margin, % of revenue (presentations; Screener material cost % for other quarters)', x: q('q'), series: [{ name: 'Gross margin', values: q('grossMargin'), fmt: 'pct' }], labels: 'all', min: 34, max: 48, source: 'Investor presentations; Screener.in' },
      { type: 'line', title: `Quarterly EBITDA margin: 17-19% until Q4FY26, ${Q1.ebitdaMargin}% in Q1FY27`, unit: 'EBITDA ÷ revenue (%)', x: q('q'), series: [{ name: 'EBITDA margin', values: SQ.map(r => Math.round(r.ebitda / r.revenue * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 8, max: 22, source: 'Screener.in; investor presentations' },
    ] },
    { exhibit: { type: 'table', title: 'EBITDA margin by segment: actual and our forecasts (before other income)', head: ['', 'FY26', 'Q1FY27', 'FY27E', 'FY28E', 'FY29E', 'Basis'], wide: [6], rows: [
      ['Stationery (₹ cr revenue)', n0(FY26.segments.stationery), n1(Q1.stationery), ...SB.map(r => n0(r.st)), `+${STM.growth.join('% / +')}%: guidance 18-20%, new capacity from end-Q2FY27`],
      ['Stationery margin', `${STM.baseMargin}%`, '~12.8%', ...STM.margin.map(v => `${n1(v)}%`), 'Price catch-up and cheaper inputs; new plant below optimal use until FY29'],
      ['Hygiene (₹ cr revenue)', n0(FY26.segments.hygiene), n1(Q1.hygiene), ...SB.map(r => n0(r.hy)), `+${HYM.growth.join('% / +')}%: management ~20%`],
      ['Hygiene margin', `${HYM.baseMargin}%`, '~6.7%', ...HYM.margin.map(v => `${n1(v)}%`), 'Management target ~10% long term'],
      { hl: true, cells: ['**Consolidated EBITDA margin**', `**${n1(A.ebitdaMargin[b])}%**`, `**${Q1.ebitdaMargin}%**`, '**{{F.ebitdaMargin.0|pct}}**', '**{{F.ebitdaMargin.1|pct}}**', '**{{F.ebitdaMargin.2|pct}}**', '**Pre-war guidance band 16.5-17.5%; PL Capital 14.2% / 16.8%**'] },
    ], source: 'AR FY26 note 41; PL Capital 4-Aug-2026 (Q1FY27 segments, incl. other income); GAM estimates (assumptions.json segmentBuild)' } },
    { callout: `**Why we sit at the bottom of management's 16-17% in FY28E, and below FY26 for good.** FY27E ${n1(F.ebitdaMargin[0])}% means ~14% for the last nine months after Q1's 12.3%; it needs input prices to stop rising, not to fall. FY28E ${n1(F.ebitdaMargin[1])}% assumes a further price round once costs settle (management's stated plan) but carries the fixed costs of a new plant still filling up. We do not return to FY25's 18.2%: Hygiene is a growing share (~${n1(SB[2].hyShare)}% of FY29E revenue) at half the margin. Each 1pp of FY28E margin is ~₹${n0(F.sales[1] / 100)} cr of EBITDA and ~₹${n1(F.sales[1] / 100 * (1 - AS0.taxRate[1] / 100) / X.SHARES)} of EPS (~${Math.round(F.sales[1] / 100 * (1 - AS0.taxRate[1] / 100) / X.SHARES / F.eps[1] * 100)}%).` },
  ],
};

module.exports = { financials, margins, RD, SRC };
if (require.main === module) {
  const P2 = require('./DOMS.partA2');
  const B = require('./DOMS.research');
  const p = { financials, margins, ...P2 };
  const report = {
    symbol: 'DOMS', listing: 'NSE: DOMS · BSE: 544045', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Consumer',
    cover: B.cover, sections: B.sections(p), statementNotes: { ...B.statementNotes },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${JSON.stringify(report).match(/"type":/g).length} chart/table exhibits`);
}
