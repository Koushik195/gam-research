// Authoring source for the Thangamayil Jewellery initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, standalone = whole company). Part B (THANGAMAYL.research.js
// + part2-6, shared THANGAMAYL.ctx.js) adds the research chapters. THANGAMAYL.val.js first syncs the derived multiples into
// assumptions.json. Usage: node src/model.js THANGAMAYL && node tools/authoring/THANGAMAYL.js && node src/model.js THANGAMAYL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'THANGAMAYL', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/THANGAMAYL.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('THANGAMAYL: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR =JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'THANGAMAYL.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const keepR = SCR.periods.map(p => /^Mar 20(1[7-9]|2\d)$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (standalone = whole company), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const cagr = (k, a, z, y) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / y) - 1) * 100;
const BS = C.balanceMar26, FY = C.fy26, FC = FY.fcBreak;
const YRS = ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: `Revenue ${(A.sales[ix('FY26')] / A.sales[ix('FY21')]).toFixed(1)}x in five years and profit ${(A.pat[ix('FY26')] / A.pat[ix('FY21')]).toFixed(1)}x, but on a 4-7% EBITDA margin that swings with gold`,
  blocks: [
    { p: `Revenue was flat at ₹1,270-1,440 cr from FY15 to FY19, then grew ${n1(cagr('sales', 'FY21', 'FY26', 5))}% a year from ₹${n0(A.sales[ix('FY21')])} cr (FY21) to ₹${n0(A.sales[ix('FY26')])} cr (FY26). FY26 alone was +${Math.round((A.sales[ix('FY26')] / A.sales[ix('FY25')] - 1) * 100)}%: gold volume +${FY.goldVolumeGrowthPct}% while the gold price rose ~${FY.goldPriceRisePct}% (AR FY26). Net profit has been lumpy: ₹${n0(A.pat[ix('FY21')])} cr in FY21 (Covid-year inventory gains, as the AR notes), ₹${n0(A.pat[ix('FY22')])} cr in FY22, ₹${n0(A.pat[ix('FY24')])} cr in FY24, ₹${n0(A.pat[ix('FY25')])} cr in FY25 and ₹${n0(A.pat[ix('FY26')])} cr in FY26. EPS (adjusted by Screener for the 2023 bonus and the 2025 rights issue) went from ₹${n1(A.eps[ix('FY25')])} to ₹${n1(A.eps[ix('FY26')])}.` },
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[ix('FY26')])} cr in FY26, +73%`, unit: 'Revenue from operations (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit tripled in FY26 after two flat years', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 4-6% in normal years, 8% and 6.6% in gold-rally years', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 10, source: SRC.co },
      { type: 'column', title: 'Finance cost and depreciation both rose with the Chennai stores', unit: '₹ crore', x: YRS, series: [{ name: 'Finance cost', values: YRS.map(y => A.interest[ix(y)]), fmt: 'num' }, { name: 'Depreciation', values: YRS.map(y => A.dep[ix(y)]), fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: `**Our view:** Thangamayil keeps about 10-11 paise of gross profit per rupee of sales and about 4 paise of net profit. Volume growth is real (gold kg +62% FY22-26), but in FY21 and FY26 the margin jumped when gold rose, and in FY22 and FY25 it fell back. FY26's ${n1(A.ebitdaMargin[ix('FY26')])}% margin should be read as a good year, not the new normal: Q1FY27 was ${C.q1fy27.adjEbitdaMarginPct}% before ₹${C.q1fy27.inventoryGainCr} cr of inventory gains (BOBCAPS).` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital & returns', kicker: 'Capital allocation', title: 'Growth eats cash: every new store is ~₹100 cr of gold, so operating cash flow swings with expansion',
  blocks: [
    { p: `Capex is small (₹${n0(FY.capex)} cr in FY26; stores are leased) but stock is not. Inventory rose from ₹${n0(A.inventories[ix('FY22')])} cr (Mar-22) to ₹${n0(BS.inventories)} cr (Mar-26). The money came from three places, as management's 'one-third' rule intends: equity (a ₹${n0(C.cashflow.FY25.rights)} cr rights issue in Feb-Mar 2025 plus retained profit), customer advances under savings schemes (₹${n0(BS.customerAdvancesMar25)} cr to ₹${n0(BS.customerAdvances)} cr in FY26) and bank funding (cash credit ₹${n0(BS.cashCredit)} cr, gold metal loans ₹${n0(BS.goldMetalLoan)} cr). Operating cash flow was −₹${n0(-C.cashflow.FY25.cfo)} cr in FY25 (stocking new stores) and +₹${n0(C.cashflow.FY26.cfo)} cr in FY26 (advances jumped). Return on equity was ${FY.roePct}% in FY26 on the company's measure.` },
    { pair: [
      { type: 'line', title: 'ROCE: 14-25% since FY23', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 30, source: 'Screener.in' },
      { type: 'column', title: 'Operating cash flow: negative in expansion years', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY18', series: [{ name: 'CFO', ref: 'A.cfo', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'How the stock is funded (₹ crore, March)', head: ['', 'Mar-25', 'Mar-26', 'Comment'], wide: [3], rows: [
      ['Inventories', n0(BS.inventoriesMar25), n0(BS.inventories), `Turns ${FY.inventoryTurns}x in FY26; ~${FY.hedgedPct}% of gold hedged`],
      ['Net worth', n0(BS.netWorthMar25), n0(BS.netWorth), 'Incl. the FY25 rights-issue premium'],
      ['Customer advances (schemes)', n0(BS.customerAdvancesMar25), n0(BS.customerAdvances), `Incl. ${n0(BS.schemeGoldKg)} kg of customers' gold (${n0(BS.schemeGoldKgMar25)} kg)`],
      ['Gold metal loans', n0(BS.goldMetalLoanMar25), n0(BS.goldMetalLoan), `At ${BS.gmlRatePct}%, against FDs and SBLCs`],
      ['Cash credit and other borrowings (excl. leases)', n0(678.60 + 71.98 - BS.goldMetalLoanMar25), n0(BS.borrowingsTotal - BS.goldMetalLoan), `Cash credit at ${BS.ccRatePct}%; public deposits, directors' loans, term loans`],
      ['Cash and bank (incl. FDs under lien)', '242', n0(BS.cash + BS.otherBank), `₹${n0(BS.otherBank)} cr is margin for gold loans`],
    ], source: 'AR FY26 notes 17-18 and 39, MD&A; Screener.in. Mar-25 borrowings from AR FY26 comparatives.' } },
    { callout: '**So what:** this is a working-capital business. On our forecasts the company needs roughly 14-15 paise of net working capital for every extra rupee of sales (after gold loans and advances), so 20% growth absorbs most of the cash it earns. That is why the DCF is far below the P/E-based values, and why customer advances, which are cheap but regulated, matter so much.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & funding', kicker: 'Balance sheet', title: `₹${n0(BS.inventories)} cr of stock against ₹${n0(BS.netWorth)} cr of equity and ₹${n0(BS.customerAdvances)} cr of customers' money`,
  blocks: [
    { p: `Screener shows borrowings of ₹${n0(A.borrowings[ix('FY26')])} cr at Mar-26: gold metal loans ₹${n0(BS.goldMetalLoan)} cr, cash credit ₹${n0(BS.cashCredit)} cr, public fixed deposits ₹${n0(BS.publicDeposits)} cr, loans from directors ₹${n0(BS.directorsLoans)} cr, term and vehicle loans ₹${n0(BS.termAndVehicle)} cr and lease liabilities ₹${n0(BS.leaseLiabilities)} cr. Cash was ₹${n0(BS.cash)} cr plus ₹${n0(BS.otherBank)} cr of deposits under lien for gold loans. We treat gold metal loans as working-capital funding (repaid in gold, hedging the stock they fund), as in our Titan and Kalyan models; financial debt net of cash and deposits was then ₹${n0(C.balanceMar26.borrowingsTotal + BS.leaseLiabilities - BS.goldMetalLoan - BS.cash - BS.otherBank)} cr. Undrawn drawing power was ₹${n0(BS.drawingPowerSurplusCr)} cr and rated limits were raised to ₹${n0(BS.sanctionedLimitsCr)} cr in Jun-2026 (ICRA).` },
    { pair: [
      { type: 'line', title: 'Inventory days: 127-164 since FY22', unit: 'Inventory days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Customer advances: ₹143 cr (FY22) to ₹1,421 cr (FY26)', unit: 'Advances from customers (₹ crore)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Advances', values: [142.6, 249.6, 419.2, 607.4, 1421.2], fmt: 'num' }], labels: 'all', source: 'AR FY26 (MD&A and note 39)' },
    ] },
    { callout: `**How the hedge works.** Thangamayil hedged ~${FY.hedgedPct}% of its gold inventory in FY26 (FY25 96%, FY22 72%) through gold metal loans (owed in gold), customer advances fixed in grams and MCX futures (AR FY26). When gold rises, a hedged jeweller gives up most of the paper gain; when it falls, it is protected, but MCX margin calls need cash. The unhedged slice and silver (only partly hedged) still produce gains such as the ₹${C.q1fy27.inventoryGainCr} cr in Q1FY27, and would produce losses in a fall.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: three promoter brothers ~53%, small-cap funds ~16%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic funds up from 11% to 16% since 2023', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter group 61.6%', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY16–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 120 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 50 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 50 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'interest', name: 'Finance cost' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes: {}, RD };

if (require.main === module) {
  require('./THANGAMAYL.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'THANGAMAYL.research.js')) ? require('./THANGAMAYL.research') : null;
  const report = {
    symbol: 'THANGAMAYL', listing: 'NSE: THANGAMAYL · BSE: 533158', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer durables (jewellery)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
