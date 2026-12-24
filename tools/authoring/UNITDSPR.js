// Authoring source for the United Spirits initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis). Part A (this file):
// chapters built on reported financials (Screener consolidated, patched by UNITDSPR.patch.js: attributable profit; FY25 on the
// continuing basis without RCB; non-operating balances out of working capital) plus the main writer. Part B
// (UNITDSPR.research.js + part2-6, shared UNITDSPR.ctx.js) adds the research chapters, cover, rating and statement notes.
// Usage: node tools/authoring/UNITDSPR.js
const fs = require('fs');
const path = require('path');
if (require.main === module && JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'UNITDSPR', 'research', 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('UNITDSPR: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const X = require('./UNITDSPR.ctx');
const { C, F, A, n0, n1, pc, SA, SQ, sa, FY26, FY25, RD, core26, core25, und26, RCB_PS, netCash26 } = X;
const SRC = { co: 'United Spirits annual reports and results releases; Screener.in (consolidated); GAM Research', est: 'Company, GAM Research estimates' };
const CE = X.X.core, GE = X.X.group, ix = fy => A.labels.indexOf(fy);
const s26 = FY26.standalone, cost = [['Cost of goods', 100 - s26.grossMargin], ['Advertising & promotion', s26.apPct], ['Staff', 5.0], ['Other overheads', 12.6], ['EBITDA', s26.ebitdaMargin]];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Three years of premiumisation: net sales +${n1(X.cagr(SA[0].nsv, sa('FY26').nsv, 3))}% a year since FY23, EBITDA margin from 13.5% to 18.4%, core EPS (before one-offs, without RCB) from ₹${n1(CE[2023])} to ₹${n1(core26)}`,
  blocks: [
    { p: `United Spirits sells ~65 million cases a year, about the same as in FY23 (60 million). Growth has come almost entirely from **mix and price**: Prestige & Above (P&A) rose from 79% of volume and 86% of net sales in FY23 to 84% and 90% in FY26, while the company sold 32 popular brands (FY23-24) and let the rest shrink. Standalone net sales grew from ₹${n0(sa('FY23').nsv)} cr to ₹${n0(sa('FY26').nsv)} cr (${n1(X.cagr(sa('FY23').nsv, sa('FY26').nsv, 3))}% a year) on volume of only ${n1(X.cagr(sa('FY23').vol, sa('FY26').vol, 3))}% a year. Gross margin rose from 42.1% to 46.4% and EBITDA margin from 13.5% to 18.4%. Core EPS (before exceptional items and without RCB, on 72.7 cr shares) rose from ₹${n1(CE[2023])} in FY23 to ₹${n1(core26)} in FY26, ${n1(X.epsCagrHist)}% a year. FY26 was slowed by Maharashtra's new liquor policy (from Q2FY26) and flattered below EBITDA by ₹241 cr of interest on tax refunds; on an underlying basis core EPS was ~₹${n1(und26)}.` },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[ix('FY23')])} cr (FY23) to ₹${n0(A.sales[ix('FY26')])} cr (FY26), ₹{{F.sales.2|num}} cr in FY29E`, unit: 'Net revenue after excise (₹ crore); FY24 and earlier include RCB (FY24 ₹635 cr), FY25-26 continuing; FY27-29E = GAM', x: 'fin.labels', from: 'FY19', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num', growth: true }], source: SRC.est },
      { type: 'line', title: 'EBITDA margin: 13% (FY23) to 18% (FY26); we model 18.5-19.5%', unit: 'EBITDA margin on net revenue (%)', x: 'fin.labels', from: 'FY19', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 8, max: 22, source: SRC.est },
    ] },
    { pair: [
      { type: 'hbar', title: 'Where each rupee of FY26 net sales went (standalone)', unit: 'FY26, % of net sales', x: cost.map(c => c[0]), series: [{ name: 'Share', values: cost.map(c => Math.round(c[1] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'EBITDA', source: 'Q4FY26 press release (standalone summary financial information)' },
      { type: 'column', title: `Core EPS before one-offs: ₹${n1(CE[2023])} (FY23) to ₹${n1(core26)} (FY26); reported EPS also carries RCB and exceptional items`, unit: 'EPS (₹, on 72.7 cr shares); core = before exceptional items, without RCB', x: ['FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Reported', values: [2023, 2024, 2025, 2026].map(y => Math.round(X.X.groupRep[y] * 100) / 100), fmt: 'n1' }, { name: 'Core before one-offs', values: [2023, 2024, 2025, 2026].map(y => Math.round(CE[y] * 100) / 100), fmt: 'n1' }], labels: 'all', source: 'AR FY24 and FY26; Screener EPS; GAM (UNITDSPR.mult.js)' },
    ] },
    { exhibit: { type: 'table', title: 'FY25 → FY26 on the continuing basis (₹ crore, consolidated, RCB excluded)', head: ['', 'FY25', 'FY26', 'Change', 'Note'], wide: [4], rows: [
      ['Net revenue', n0(FY25.netRevenue), n0(FY26.netRevenue), pc((FY26.netRevenue / FY25.netRevenue - 1) * 100), `P&A ₹${n0(FY26.paNsv)} cr (+8.6%), Popular ₹${n0(FY26.popNsv)} cr (−0.3%); ex-Maharashtra and Andhra the business grew 10.9%`],
      ['EBITDA (company)', n0(FY25.ebitda), n0(FY26.ebitdaCompany), pc((FY26.ebitdaCompany / FY25.ebitda - 1) * 100), `Margin ${n1(FY25.ebitda / FY25.netRevenue * 100)}% → ${n1(FY26.ebitdaCompany / FY26.netRevenue * 100)}%; underlying ₹${n0(FY26.ebitdaUnderlying)} cr (one-offs ₹57 cr)`],
      ['Other income', n0(FY25.otherIncome), n0(FY26.otherIncome), pc((FY26.otherIncome / FY25.otherIncome - 1) * 100), `FY26 incl. ₹${FY26.oiTaxRefundInterest} cr interest on tax refunds (one-off); treasury ₹${X.treas26} cr`],
      ['Finance cost', n0(FY25.finance), n0(FY26.finance), pc((FY26.finance / FY25.finance - 1) * 100), 'No debt: leases and interest on old litigation/excise provisions (~₹76 cr one-off in FY26)'],
      ['Exceptional items', n0(FY25.exceptional), n0(FY26.exceptional), '', 'Supply-agility programme, new labour code, severance, net of asset-sale gains'],
      ['PAT, continuing', n0(FY25.patContinuing), n0(FY26.patContinuing), pc((FY26.patContinuing / FY25.patContinuing - 1) * 100), 'Tax 25.9% → 23.0% (deferred tax on capital losses)'],
      ['RCB (discontinued) PAT', n0(FY25.rcbPat), n0(FY26.rcbPat), '', `RCB revenue ₹${FY25.rcbRevenue} → ${FY26.rcbRevenue} cr; IPL champions in 2025`],
      { hl: true, cells: ['**Net profit (attributable)**', `**${n0(FY25.patTotal)}**`, `**${n0(FY26.patTotal)}**`, `**${pc((FY26.patTotal / FY25.patTotal - 1) * 100)}**`, `**Core EPS before one-offs ₹${n1(core25)} → ₹${n1(core26)}**`] },
    ], source: 'AR FY26 consolidated statements and notes 22, 26, 28, 29, 42; Q4FY26 press release' } },
    { callout: `**Our view:** this is a mix story, not a volume story, and the mix shift is now mostly done (P&A is 90% of sales). From here growth needs P&A volumes. We forecast revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} and core EPS of ₹{{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}} for FY27-29E. FY27E is roughly flat on FY26's underlying ₹${n1(und26)} because FY26 enjoyed a 23% tax rate and one-off income; FY28-29E grow 13-14% a year as Maharashtra laps, Karnataka and the UK FTA help and margins edge up.` },
  ],
};

const margins = {
  id: 'margins', nav: 'Margins & costs', kicker: 'Profitability', title: 'Margins: gross margin up 4.3pp in three years on mix and productivity; the next leg (FTA duty savings) is partly spent on A&P and absorbed by glass and the rupee',
  blocks: [
    { p: `USL's cost of goods (53.6% of FY26 standalone net sales) is grain-based extra-neutral alcohol (ENA) and molasses spirit, malt and Scotch (much of it bought from Diageo: ₹1,424 cr of raw materials and finished goods from Diageo Brands BV in FY26), glass bottles, cartons and closures (packing materials ₹2,156 cr, 17% of net sales). Excise is not a cost line: states collect it on top (₹15,349 cr in FY26, 55% of gross revenue). Gross margin rose from 42.1% (FY23) to 46.4% (FY26) through mix, price increases in FY24-26, the supply-agility programme (fewer, bigger plants; franchise bottlers) and a benign ENA market. A&P rose from 9.5% to 10.4% of sales and is guided at 10.5-11% for FY27. In Q1FY27 gross margin was 46.1% (+212bp) but EBITDA margin fell 30bp to 16.0% as A&P jumped to 11.5% (IPL, FIFA World Cup, McDowell's No.1 relaunch) and the West Asia crisis added ~₹30 cr of glass, energy, packaging and freight costs.` },
    { pair: [
      { type: 'line', title: 'Standalone gross margin and A&P by quarter: gross margin 44-47%, A&P 7-14%', unit: '% of net sales (standalone)', x: SQ.map(q => q.q), series: [{ name: 'Gross margin', values: SQ.map(q => q.grossMargin), fmt: 'pct' }, { name: 'A&P', values: SQ.map(q => q.apPct), fmt: 'pct' }], labels: 'last', min: 0, max: 50, source: 'Company results releases Q1FY25-Q1FY27' },
      { type: 'line', title: 'Standalone EBITDA margin by quarter: 16.0% in Q1FY27 (seasonal low, IPL-heavy A&P)', unit: 'EBITDA margin (%), standalone', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => Math.round(q.ebitda / q.nsv * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 10, max: 24, source: 'Company results releases' },
    ] },
    { callout: `**Why we model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}:** gross margin keeps rising (mix, the FTA's lower duty on imported Scotch and malt from ~October, ENA stable), but A&P goes to the top of its 10.5-11% range, the rupee has fallen 12-13% and glass follows crude. Management promises profit growth "a little ahead of revenue", not a step-change. Each 1pp of FY28E margin is ~₹${n0(F.sales[1] / 100)} cr of EBITDA, ~₹${n1(F.sales[1] / 100 * 0.745 / X.SHARES)} of EPS (~${Math.round(F.sales[1] / 100 * 0.745 / X.SHARES / F.eps[1] * 100)}%).` },
  ],
};

module.exports = { financials, margins, RD, SRC };
if (require.main === module) {
  const P2 = require('./UNITDSPR.partA2');
  const B = require('./UNITDSPR.research');
  const p = { financials, margins, ...P2 };
  const report = {
    symbol: 'UNITDSPR', listing: 'NSE: UNITDSPR · BSE: 532432', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Consumer',
    cover: B.cover, sections: B.sections(p), statementNotes: { ...B.statementNotes },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${JSON.stringify(report).match(/"type":/g).length} chart/table exhibits`);
}
