// Patanjali Foods report, Part A2: capital allocation, balance sheet, ownership base, annotated statements, and the writer.
const fs = require('fs');
const path = require('path');
const { financials, margins, RD, C, n } = require('./PATANJALI');
const MJ = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'PATANJALI.json'), 'utf8')), AA = MJ.annual;
const TR = C.treasury, NW = C.nonWc, DV = C.dividends.rows;
const iY = fy => AA.labels.indexOf(fy);
const ND = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(fy => [`Mar-${fy.slice(2)}`, Math.round(AA.borrowings[iY(fy)] - AA.cash[iY(fy)] - AA.investments[iY(fy)])]); // Screener basis: borrowings (incl. leases) - cash & bank - investments

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: a ₹4,300 cr FPO repaid the insolvency-era debt; since then cash has gone into buying the promoter\'s businesses and plants, and into working capital',
  blocks: [
    { p: `Patanjali Foods' biggest capital decisions have all involved its promoter. The ₹4,300 cr FPO (Apr-2022, 6.62 cr shares at ₹650 pre-bonus) repaid the debentures, preference shares and loans left from the insolvency purchase, and lifted the public float from ~1% to 19%. Since then the company has bought three businesses from Patanjali Ayurved on a slump-sale basis: biscuits (₹60 cr, 2021), the foods retail business (₹690 cr, Jul-2022) and home & personal care (₹1,100 cr, Nov-2024). In FY26 it paid a ₹600 cr capital advance to Patanjali Ayurved for a biscuit plant on the Yamuna Expressway (total ₹750 cr; the deal lapses and the advance is refunded with interest if the YEIDA authority's approval is not obtained within six months). Ordinary capex is small: segment capex ₹159 cr in FY25 and ₹242 cr in FY26 (~0.6% of revenue). The rest of the cash goes into working capital: inventories rose from ₹6,210 cr to ₹7,282 cr and receivables from ₹1,585 cr to ₹2,407 cr in FY26, so operating cash flow was −₹333 cr. Dividends (post-bonus) rose from ₹1.67 a share for FY22 to ₹${DV.at(-1)[2].toFixed(2)} for FY26.` },
    { pair: [
      { type: 'column', title: `Dividend per share: ₹1.67 (FY22) to ₹${DV.at(-1)[2].toFixed(2)} (FY26), post-bonus`, unit: '₹ per share, by year earned, post-bonus basis (pre-bonus ÷ 3)', x: DV.map(r => r[0]), series: [{ name: 'Dividend', values: DV.map(r => r[2]), fmt: 'n1' }], labels: 'all', source: 'AR FY23, FY25, FY26; Q1FY27 board outcome' },
      { type: 'column', title: 'Operating cash flow vs capex: working capital eats the cash', unit: '₹ crore (FY26 capex includes the ₹600 cr YEIDA plant advance)', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: 'Screener.in cash-flow statements' },
    ] },
    { exhibit: { type: 'table', title: 'Deals with the promoter group (₹ crore)', head: ['Date', 'What', 'Consideration', 'Revenue bought', 'Terms'], wide: [4], rows: [
      ['May-2021', 'Biscuits, cookies and rusk business (Patanjali Natural Biscuits)', '60', 'Biscuits ₹906 cr in FY22, ₹1,908 cr in FY26', 'Slump sale'],
      ['Jul-2022', 'Foods retail business: 21 products (ghee, honey, spices, juices, atta), Padartha and Newasa plants', '690', 'Food portfolio ₹3,791 cr in FY23 (9 months)', 'Slump sale; royalty ~1% of turnover reported at the time'],
      ['Nov-2024', 'Home & personal care: dental, skin, hair, home care and plants', '1,100', '₹2,661 cr in FY26 (company: ~₹2,800-2,900 cr when bought)', 'Slump sale; assets ₹1,140 cr incl. inventories ₹435 cr; licence at 3% of gross sales of licensed products, minimum ₹83 cr a year'],
      ['FY26-27', 'Biscuit plant at Yamuna Expressway (YEIDA)', '750 (600 paid)', 'Capacity, not revenue', 'Refundable with interest if YEIDA approval not obtained within six months'],
      { hl: true, cells: ['**Total**', '', '**2,600**', '', 'Plus ₹123 cr a year of royalty and licence fees to Patanjali Ayurved (FY26)'] },
    ], source: 'AR FY23 timeline and directors\' report; AR FY26 notes 6(b), 36, 45; Q1FY27 call; Upstox (2-Jul-2024) and Business Standard (18-May-2022) for licence terms' } },
    { callout: '**The capital question.** On management\'s numbers the purchases were cheap: HPC came with ~₹600 cr of EBITDA (CEO, Q1FY27 call; its Q1FY27 EBITDA was ₹122 cr, ~₹490 cr annualised) for ₹1,100 cr, against ~₹1,140 cr of assets at fair value, much of it inventory. Our concern is not the price paid so far but the pattern: each deal is decided by a board the promoter controls, priced on a slump-sale basis without an independent valuation being disclosed to us, and followed by a royalty or licence fee. The ₹600 cr YEIDA advance was paid before the regulator\'s approval, and a subsidiary\'s ₹20 cr advance to Patanjali Ayurved in Jan-2026 skipped audit-committee approval (now before SEBI for settlement). We assume no new acquisitions, capex of ₹350-450 cr a year and net debt of ~₹{{F.treasury.2|num}} cr (negative = net debt) by FY29E as working capital keeps growing with revenue.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: net debt back to ₹${n(TR.mar26.netDebtAll)} cr, all short-term trade finance; inventory of ~80 days is the big asset`,
  blocks: [
    { p: `At Mar-26 Patanjali Foods had ₹${n(TR.mar26.borrowings)} cr of borrowings (all short-term working-capital and import finance, up from ₹${n(TR.mar25.borrowings)} cr) against ₹${n(TR.mar26.cash)} cr of cash, ₹${n(TR.mar26.otherBank)} cr of other bank balances, ₹${n(TR.mar26.fdLien)} cr of deposits held as margin money and ₹${n(TR.mar26.investments)} cr of investments: net debt ₹${n(TR.mar26.netDebtAll)} cr (₹${n(TR.mar26.netDebtCompany)} cr on the company's own definition, which counts only cash and cash equivalents). Net debt/equity is ~0.14x and debt is short-dated and self-liquidating against oil stocks, so the balance sheet is not stretched, but it is no longer the net-cash balance sheet of Mar-24. The assets are mostly inventory (₹7,282 cr, 79 days of sales) and receivables (₹2,407 cr). Four items are not working capital: ₹${n(NW.capitalAdvances)} cr of capital advances (₹600 cr to Patanjali Ayurved), ₹${n(NW.incomeTaxAssets)} cr of income-tax assets (mostly refunds due after the FY26 assessments), ₹${n(NW.deferredTaxAsset)} cr of deferred tax assets and ₹${n(NW.heldForSale)} cr held for sale. Brands of ₹1,537 cr (Nutrela, Mahakosh, Ruchi Gold, valued at the 2019 takeover; not amortised) sit in fixed assets. Behind the deferred tax asset is a ~₹1,370 cr provision for doubtful debts and advances, mostly old Ruchi Soya receivables; FY26 added ₹150 cr of new provisions (₹77 cr in FY25).` },
    { pair: [
      { type: 'column', title: 'Net debt: ₹3,243 cr (Mar-21) to net cash after the FPO, ₹1,988 cr again by Mar-26', unit: '₹ crore; Screener basis (borrowings incl. leases − cash and bank − investments; excludes margin-money deposits)', x: ND.map(x => x[0]), series: [{ name: 'Net debt', values: ND.map(x => x[1]), fmt: 'num' }], labels: 'all', source: 'Screener.in balance sheets' },
      { type: 'line', title: 'Working capital: inventory days rose to ~80 after HPC and oil stock-building', unit: 'Days (Screener)', x: 'A.labels', from: 'FY20', series: [{ name: 'Inventory days', ref: 'A.inventoryDays', fmt: 'num' }, { name: 'Receivable days', ref: 'A.debtorDays', fmt: 'num' }, { name: 'Payable days', ref: 'A.payableDays', fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { callout: `**Modelling note.** We take the ₹${n(C.nonWc.capitalAdvances + NW.incomeTaxAssets + NW.deferredTaxAsset + NW.heldForSale)} cr of non-operating assets out of working capital (PATANJALI.patch.js), so the model's working capital is 20.2% of sales (trade working capital ~18%) rather than 23.7%, and count the margin-money deposits as cash. The ₹387 cr of tax assets would add ~₹3.6 a share if refunded; we leave them out of the DCF as a memo.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Patanjali group 68.25%, LIC ~9%, foreign funds 8.5% and falling',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds selling since Sep-2024, Indian institutions buying', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter group: 73.8% (Dec-23) to 68.25% (Jun-26), still well above 25% public-float needs', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 60, max: 76, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'FY15-FY24 are standalone (no consolidated accounts were published then); FY25-FY26 consolidated (two small wholly owned subsidiaries). FY15-FY19 are Ruchi Soya before the insolvency resolution; FY20 includes a ₹7,443 cr write-back of debt. Screener\'s "other income" line includes exceptional items. EPS is on the post-bonus basis (2:1, Sep-2025). Forecast years (FY27-29E) are GAM estimates.' },
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } }, { key: 'dep', name: 'Depreciation & amortisation', flag: { type: 'pct', th: 40 } },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items, Screener)', flag: { type: 'pct', th: 60 } }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 20 } }, { key: 'eps', name: 'EPS (₹, post-bonus)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 8 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 20 } },
    ] } },
  ],
};

function write() {
  const B = fs.existsSync(path.join(__dirname, 'PATANJALI.research.js')) ? require('./PATANJALI.research') : null;
  const p = { financials, margins, capital, balance, ownershipBase, statements };
  const report = {
    symbol: 'PATANJALI', listing: 'NSE: PATANJALI · BSE: 500368', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(p) : Object.values(p),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${JSON.stringify(report).match(/"type":/g).length} chart/table exhibits`);
}
module.exports = { capital, balance, ownershipBase, statements, write };
