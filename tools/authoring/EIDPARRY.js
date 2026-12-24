// Authoring source for the EID Parry (India) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener consolidated, Net Profit on the attributable basis
// via EIDPARRY.patch.js; EID standalone from the FY26 annual report). Part B (EIDPARRY.research.js, merging
// EIDPARRY.part2-6.js) adds the research chapters. Usage: node tools/authoring/EIDPARRY.js
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/EIDPARRY.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'EIDPARRY', 'research', 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('EIDPARRY: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const X = require('./EIDPARRY.ctx');
const { fs, path, RD, SA, CO, n0, n1, divs, MU } = X;
const FYS = SA.map(a => a.fy);
const MI = { FY21: 552, FY22: 667, FY23: 880, FY24: 718, FY25: 894, FY26: 811 }; // Screener "Minority share" (consolidated)
const SAM = CO.standaloneMar26;

const financials = {
  id: 'trajectory', nav: 'Consolidated financials', kicker: 'Financials', title: 'The consolidated accounts are Coromandel\'s; EID\'s own businesses lost money for two years',
  blocks: [
    { p: `EID Parry's consolidated revenue was ₹${n0(X.A26.consRev)} cr in FY26 and EBITDA ₹${n0(X.A26.consEbitda)} cr, but ${Math.round(X.A26.cilRev / X.A26.consRev * 100)}% of the revenue and ${Math.round(X.A26.cilEbitda / X.A26.consEbitda * 100)}% of the EBITDA were Coromandel International's, consolidated line by line although EID owns only 55.58% of it. Everything else (six sugar mills, five distilleries, the Parry's consumer brand, nutraceuticals and, until March 2026, a sugar refinery at Kakinada) earned only ₹${n0(X.A26.nonCilEbitda)} cr of EBITDA in FY26 and ₹${n0(X.A25.nonCilEbitda)} cr in FY25, against ₹200-250 cr in FY22-24.` },
    { pair: [
      { type: 'stacked', title: 'Revenue: Coromandel is four-fifths of it', unit: 'Revenue from operations (₹ crore)', x: FYS, series: [
        { name: 'Coromandel (100%)', values: SA.map(a => a.cilRev), fmt: 'num' }, { name: 'Sugar, distillery, cogen', values: SA.map(a => a.sugarRev), fmt: 'num' },
        { name: 'Consumer products', values: SA.map(a => a.cpdRev || 0), fmt: 'num' }, { name: 'Refinery, nutra, other', values: SA.map(a => a.othRev), fmt: 'num' }], labels: 'last', source: 'Screener.in (EID and Coromandel consolidated), AR FY26 note 46, FY25 investor presentation, GAM Research' },
      { type: 'column', title: 'Minorities took more of FY26 profit than EID kept', unit: '₹ crore', x: FYS, series: [{ name: 'Profit attributable to EID', values: SA.map(a => a.patAttr), fmt: 'num' }, { name: 'Minorities\' share (mostly Coromandel\'s other 44%)', values: FYS.map(f => MI[f]), fmt: 'num' }], labels: 'all', source: 'Screener.in (Profit for EPS, minority share)' },
    ] },
    { p: `Profit is the cleaner view. Attributable profit (after the 44% of Coromandel's profit that belongs to its other shareholders) was ₹${n0(X.A26.patAttr)} cr in FY26 (EPS ₹${n1(X.A.eps[X.A.eps.length - 1])}), after a ₹${n0(Math.abs(X.A26.patAttr - 655))} cr net exceptional charge (refinery write-downs and impairment of the Nellikuppam and Sankili mills and the Sivaganga distillery). Before exceptional items it was ₹655 cr, and ₹589 cr in FY25 (Screener "profit for P/E"). EID's 56% of Coromandel's profit was ~₹1,160 cr in FY25 and ~₹1,070 cr in FY26: EID's other businesses subtracted ~₹280 cr and ~₹500 cr after interest, depreciation and the refinery.` },
    { pair: [
      { type: 'column', title: 'EPS for EID shareholders: FY26 fell to ₹32', unit: 'EPS after minorities (₹)', x: 'fin.labels', from: 'FY19', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: 'EBITDA outside Coromandel: from ~₹250 cr to ₹56-218 cr', unit: '₹ crore (EID consolidated less Coromandel)', x: FYS, series: [{ name: 'EBITDA outside Coromandel', values: SA.map(a => a.nonCilEbitda), fmt: 'num' }], labels: 'all', source: 'Screener.in, GAM Research' },
    ] },
    { callout: '**So what:** EID\'s consolidated P/E, margins and ROE mostly describe Coromandel. The questions for an EID shareholder are: what is the Coromandel stake worth, what are the sugar, distillery and consumer businesses worth on their own, how much net debt sits on top, and what discount the market applies to the whole.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Holding-company cash', kicker: 'Capital allocation', title: 'Coromandel\'s dividends paid for the refinery\'s losses; EID shareholders got nothing for two years',
  blocks: [
    { p: `EID's standalone books show where the cash goes. Its main income is Coromandel's dividend: ₹199 cr in FY25 and ₹298 cr in FY26 (FY25 final ₹6 + FY26 interim ₹12 a share on 16.5 cr shares). Over FY25-26 and Q1FY27 EID put ₹1,015 cr into the Kakinada refinery (₹350 cr in FY26, ₹610 cr of equity and ₹55 cr of loans in Q1FY27, with ₹65 cr more committed), sold 15 lakh Coromandel shares for ₹299 cr in March 2026, and paid no dividend for FY25 or FY26 (it paid ₹11, ₹9.50 and ₹4 a share for FY22-24).` },
    { exhibit: { type: 'table', title: 'EID standalone: the main cash items (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Q1FY27', 'FY27E'], rows: [
      ['Dividends from Coromandel', '99', '199', '298', '–', n0(divs[0].cr)],
      ['Capex', '258', '416', '79', '–', '110'],
      ['Money into the refinery (PSRIPL)', '–', '–', '350', '665', '+65 committed'],
      ['Coromandel shares sold', '–', '–', '299', '–', '–'],
      ['EID dividend declared (₹/share)', '4.00', 'nil', 'nil', '–', 'nil (our estimate)'],
      { hl: true, cells: ['**Standalone net debt incl. leases, year-end**', '–', '–', `**${n0(SAM.borrowingsCr + SAM.leasesCr - SAM.cashCr - SAM.bankCr)}**`, '**~1,130 gross (call)**', '–'] },
    ], source: 'AR FY26 (other-income note 28, ten-year table, notes 4 and 62), FY25 investor presentation, Q1FY27 call; FY27E Coromandel dividends from our Coromandel model (FY26 final ₹2 + 12/14 of FY27E DPS)' } },
    { p: `From FY27 the picture should improve: the refinery is shut and its bank debt settled, consumer products losses are narrowing, and Coromandel's dividends (our estimates ₹${divs.map(d => n0(d.cr)).join(' / ')} cr for FY27-29E) roughly cover EID's standalone interest (~₹75 cr) and capex (~₹110 cr). Management has also flagged sales of non-core land and other assets in FY27, without numbers (Q1FY27 call); we assume none.` },
    { callout: '**Capital allocation verdict:** poor in FY23-26. The refinery absorbed ~₹1,650 cr of EID\'s money (its entire ₹934 cr investment, now written off, plus ₹665 cr paid in Q1FY27 to settle the refinery\'s banks and ₹65 cr more committed) while Coromandel\'s dividends, the one reliable cash flow, were recycled into it. The March 2026 sale of 0.8% of Coromandel to fund it is its first sale of Coromandel shares since FY21. The decisions to close the refinery and exit low-margin consumer lines are right, but late.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Net-debt bridge', kicker: 'Balance sheet', title: 'Net debt outside Coromandel: ~₹1,200 cr, after paying off the refinery\'s banks',
  blocks: [
    { p: `Consolidated borrowings were ₹3,528 cr at March 2026, but ₹1,506 cr were Coromandel's (which also held ₹494 cr of cash). Outside Coromandel, borrowings were ₹2,022 cr and cash ₹815 cr: net debt ₹1,207 cr, which is what our sum of the parts deducts. It includes the refinery's bank debt that EID settled in Q1FY27 with ₹610 cr of equity and a ₹55 cr loan (the ₹591 cr guarantee provision in the standalone accounts at March 2026 was reversed against it).` },
    { exhibit: { type: 'table', title: 'Net debt outside Coromandel (₹ crore, March)', head: ['', 'Mar-22', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Borrowings outside Coromandel', '864', '1,225', '1,248', '1,924', '2,022'],
      ['Less: cash outside Coromandel', '(86)', '(48)', '(172)', '(153)', '(815)'],
      { hl: true, cells: ['**Net debt outside Coromandel**', '**778**', '**1,177**', '**1,076**', '**1,771**', '**1,207**'] },
      ['Investments outside Coromandel (mainly Indian Potash)', '320', '322', '421', '422', '433'],
      ['EID standalone borrowings incl. leases', '147', '547', '1,074', '1,246', n0(SAM.borrowingsCr + SAM.leasesCr)],
    ], source: 'Screener.in (EID and Coromandel consolidated; EID standalone), AR FY26 standalone balance sheet' } },
    { p: `March is the seasonal peak (sugar stocks are highest at the end of the crushing season); by June 2026 standalone borrowings were ~₹1,130 cr (₹980 cr short term, ₹150 cr long term, Q1FY27 call) even after the ₹665 cr refinery payment. The average cost of debt is 6.4% and the long-term rating AA- (CRISIL).` },
    { callout: '**Solvency is not the issue; the Coromandel stake (₹28,827 cr at market) is twenty times the net debt outside it.** The issue is that this debt was raised to fund losses, not assets that earn a return.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Murugappa family owns 41%; domestic funds have been buying',
  blocks: [
    { pair: [
      { type: 'column', title: 'Promoter holding 41.3%, slowly drifting down', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 30, max: 50, source: 'BSE shareholding pattern, Screener.in' },
      { type: 'line', title: 'DIIs up from 5% to 17% in two and a half years', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: '*Consolidated (Coromandel 100%). Net profit and EPS are attributable to EID shareholders (after minorities). In FY27-29E the tax line also carries minorities (engine workaround, see Forecasts). Other income includes exceptional items in the reported years.*' },
    { statement: { title: 'Profit & loss, FY18–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true }, { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 200 } },
      { key: 'dep', name: 'Depreciation' }, { key: 'otherIncome', name: 'Other income (incl. exceptional items)' }, { key: 'interest', name: 'Interest' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (after minorities)', hl: true, flag: { type: 'pct', th: 40 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' }, { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA' }, { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'dep', name: 'Depreciation' }, { key: 'interest', name: 'Interest' }, { key: 'pat', name: 'Net profit (after minorities)', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'EIDPARRY.research.js')) ? require('./EIDPARRY.research') : null;
  const report = {
    symbol: 'EIDPARRY', listing: 'NSE: EIDPARRY · BSE: 500125', date: '30 September 2026', rating: B?.rating || X.rating, analysts: 'GAM Research — Agri-inputs, Sugar & Holding companies',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
