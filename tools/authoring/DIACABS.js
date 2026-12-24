// Authoring source for the Diamond Power Infrastructure initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated). History starts in FY24, the first full year
// under the new owners; DIACABS.patch.js drops FY09-FY17 and restates the Mar-2026 balance sheet pro forma (QIP, bonds at present
// value, the Rs370 cr prior-period depreciation), so the balance chapter quotes the REPORTED Mar-26 figures from company.json.
// Part B (DIACABS.research.js + part2-6, shared DIACABS.ctx.js). DIACABS.val.js first syncs the derived multiples.
// Usage: node tools/authoring/DIACABS.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'DIACABS', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/DIACABS.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('DIACABS: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar \d{4}$/.test(p) && +p.slice(4) >= 2024 && +p.slice(4) <= 2026);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SH = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'DIACABS.json'), 'utf8')).shareholding;
const shp = SH.periods.slice(1), shv = k => SH.rows[k].slice(1); // Dec-2023: shares still in the lenders' demat (DIIs 57.9%); from Mar-2024
const BS = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8')).balanceSheet.mar26Reported;
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'From a restart to ₹1,910 cr of revenue in three years; the margin is back near 12%',
  blocks: [
    { p: 'Diamond Power went through insolvency from Aug-2018 to Jun-2022 and restarted production in Dec-2022 under GSEC and the Shah family. FY24 is the first full year under the new owners (revenue ₹343 cr, the plant barely running); revenue rose to ₹1,115 cr in FY25 and ₹1,910 cr in FY26 (+71%). The EBITDA margin on Screener\'s definition (before other income) was 12.5% in FY24 on a tiny base, 6.0% in FY25 as low-voltage cables and conductors were pushed to fill the plant, and 11.7% in FY26 as medium-voltage (11-33kV) cables took a larger share. Net profit was ₹17 cr, ₹34 cr and ₹158 cr; tax was nil because of losses carried forward from the insolvency years. Reported FY26 EPS was ₹3.00 on 52.7 cr shares; on the 59.8 cr shares in issue after the Jul-2026 QIP it is ₹2.64, the figure in our tables. Q1FY27 revenue was ₹690 cr (+129%), EBITDA ₹77 cr (11.2%) and profit ₹58 cr (+~250% on Screener\'s figures; the company reports +191%).' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹343 cr (FY24) to ₹1,910 cr (FY26)', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY24', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Quarterly revenue: ₹224 cr (Q1FY25) to ₹690 cr (Q1FY27)', unit: 'Revenue (₹ crore)', x: 'Q.labels', from: 'Q1FY25', series: [{ name: 'Revenue', ref: 'Q.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'Quarterly EBITDA margin: 4-5% in FY25, 10-15% since', unit: 'EBITDA margin before other income (%)', x: 'Q.labels', from: 'Q1FY25', series: [{ name: 'EBITDA margin', ref: 'Q.opm', fmt: 'pct0' }], labels: 'all', min: 0, max: 18, source: SRC.co },
      { type: 'column', title: 'Quarterly net profit: ₹4-8 cr in FY25, ₹58 cr in Q1FY27', unit: 'Net profit (₹ crore)', x: 'Q.labels', from: 'Q1FY25', series: [{ name: 'Net profit', ref: 'Q.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** the recovery is real and fast, but the record is short: three full years, one of them at a 6% margin. FY26 and Q1FY27 show what a half-empty integrated plant can earn as it fills with medium-voltage cables. The forecast question is how fast utilisation rises from 34% (cables) and 20% (conductors) in FY26. We forecast revenue growth of {{F.salesGrowth.0|pct}} / {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}} and an EBITDA margin of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'A plant bought cheaply out of insolvency, growth funded by promoter loans and now a ₹1,614 cr QIP',
  blocks: [
    { p: 'Over FY24-FY26 Diamond Power generated ₹129 cr of cash from operations and spent ₹165 cr on capex (Screener); working capital absorbed ₹379 cr as revenue grew 5.6x, ₹312 cr of it in FY26. The gap was filled by promoter-group loans (GSEC and Monarch Infraparks, ₹277 cr outstanding at Mar-2026 at 8%), a ₹151 cr bank term loan and other inter-corporate deposits. The 28-Jul-2026 QIP raised ₹1,613.97 cr (7.11 cr shares at ₹227); management plans ~₹350-400 cr to repay promoter loans, ₹204 cr for capacity and equipment, ₹325 cr general purposes and ~₹750 cr for working capital, and expects no substantial debt to Mar-2028 (Q1FY27 call). Return ratios before FY26 are not meaningful: reported net worth was negative (−₹878 cr at Mar-2025, −₹604 cr at Mar-2026) because the ₹1,899 cr of 30-year bonds issued to the old lenders sit in borrowings at face value. ROCE on Screener\'s basis was −29%, 10% and 12% in FY24-FY26.' },
    { pair: [
      { type: 'column', title: 'Working capital absorbed the operating cash in FY26', unit: '₹ crore', x: 'A.labels', from: 'FY24', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'ROCE: −29% (FY24) to 12% (FY26)', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: -35, max: 20, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash came from and went (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Three years'], rows: [
      ['Cash from operations', '16', '77', '36', '129'],
      ['of which working-capital change', '−17', '−50', '−312', '−379'],
      ['Capex', '16', '68', '81', '165'],
      { hl: true, cells: ['**Operating cash after capex**', '**0**', '**9**', '**−45**', '**−36**'] },
      ['Cash from financing (net)', '4', '−6', '136', '134'],
      ['Memo: QIP, 28-Jul-2026 (gross)', '', '', '', '1,614'],
    ], source: 'Screener.in cash flow (consolidated); QIP: GoodReturns (29-Jul-2026), Q1FY27 presentation' } },
    { callout: '**The capital question:** the plant was bought for ₹2,400 cr of claims, ₹1,899 cr of them as 0.001% bonds due after 30 years, so the cash cost of the assets was low. Capex is modest (₹300 cr in FY27E, ₹200 cr a year after) because the plant is two-thirds empty; working capital is the real call on cash (receivables 89 days in FY26). After the QIP the company has net cash, so the next two years should be self-funded. We forecast ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} in FY27-29E on the post-QIP equity, falling in FY29E as tax starts.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Negative net worth on paper at Mar-2026; net cash of ~₹1,000 cr after the QIP',
  blocks: [
    { p: `At Mar-2026 Diamond Power reported net worth of −₹${Math.abs(BS.netWorthCr)} cr and borrowings of ₹${BS.borrowingsCr.toLocaleString('en-IN')} cr. Most of that debt is not what it seems: the resolution plan issued ₹${BS.bondsFaceCr.toLocaleString('en-IN')} cr of 0.001% unsecured bonds repayable after 30 years, now held by Gomax Aviation, a promoter-group company. The accounts carry them at a present value of ₹${BS.bondsPvCr} cr plus a deferred liability of ₹${BS.bondsDeferredCr.toLocaleString('en-IN')} cr (AR FY26 note 19). The rest was a ₹${BS.bankTermLoanCr} cr bank term loan, ₹${BS.icdRelatedCr} cr of promoter-group loans and ₹${BS.icdCr} cr of other deposits; cash was ₹${BS.cashCr} cr. Our model restates Mar-2026 pro forma: bonds at present value (the deferred ₹${BS.bondsDeferredCr.toLocaleString('en-IN')} cr moved to equity), the QIP cash added, ₹400 cr of promoter loans repaid, and the ₹370 cr prior-period depreciation booked in Q1FY27 taken off fixed assets. That gives net worth of ₹{{A.netWorth.2|num}} cr and cash net of debt of ~₹1,036 cr. The company's own post-QIP net worth (₹691 cr at Jun-2026, Q1FY27 presentation) differs from ours because it keeps the bonds at face value: ₹691 cr plus ₹1,854 cr is ~₹2,545 cr, close to our figure plus Q1 profit.` },
    { pair: [
      { type: 'line', title: 'Receivables 89 days, inventory 89 days at FY26', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Working capital items rose with revenue in FY26', unit: '₹ crore', x: 'A.labels', from: 'FY24', series: [{ name: 'Inventories', ref: 'A.inventories', fmt: 'num' }, { name: 'Receivables', ref: 'A.receivables', fmt: 'num' }, { name: 'Payables', ref: 'A.payables', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet: reported and pro forma (₹ crore)', head: ['', 'Mar-24', 'Mar-25', 'Mar-26 reported', 'Mar-26 pro forma*', 'Mar-27E'], rows: [
      ['Net worth', '{{A.netWorth.0|num}}', '{{A.netWorth.1|num}}', '−' + Math.abs(BS.netWorthCr), '{{A.netWorth.2|num}}', '{{F.netWorth.0|num}}'],
      ['Borrowings', '{{A.borrowings.0|num}}', '{{A.borrowings.1|num}}', BS.borrowingsCr.toLocaleString('en-IN'), '{{A.borrowings.2|num}}', '–'],
      ['Cash and bank balances', '{{A.cash.0|num}}', '{{A.cash.1|num}}', String(BS.cashCr), '{{A.cash.2|num}}', '–'],
      ['Cash net of debt', '', '', '−' + (BS.borrowingsCr - BS.cashCr).toLocaleString('en-IN'), '~1,036', '{{F.treasury.0|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.0|num}}', '{{A.fixedAssets.1|num}}', '1,201', '{{A.fixedAssets.2|num}}', '–'],
      ['Inventories', '{{A.inventories.0|num}}', '{{A.inventories.1|num}}', String(BS.inventoryCr), '{{A.inventories.2|num}}', '–'],
      ['Trade receivables', '{{A.receivables.0|num}}', '{{A.receivables.1|num}}', String(BS.receivablesCr), '{{A.receivables.2|num}}', '–'],
      ['Trade payables', '{{A.payables.0|num}}', '{{A.payables.1|num}}', String(BS.payablesCr), '{{A.payables.2|num}}', '–'],
    ], source: SRC.co + '. *Pro forma (GAM): QIP ₹1,614 cr, ₹400 cr promoter loans repaid, bonds at present value (₹45.6 cr), ₹370 cr prior-period depreciation; see DIACABS.patch.js. At Mar-24 the bonds were in other liabilities (₹2,035 cr), so borrowings look low.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: promoters 74% after the QIP; mutual funds arrived in July 2026',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoters 94.9% (Mar-24) to 84.0% (Jun-26), 74.0% after the QIP', unit: '% of shares (quarter-end patterns)', x: shp, series: [{ name: 'Promoters', values: shv('Promoters'), fmt: 'pct' }, { name: 'Public', values: shv('Public'), fmt: 'pct' }, { name: 'FIIs', values: shv('FIIs'), fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 17,569 (Mar-24) to 64,103 (Jun-26)', unit: 'Number of shareholders', x: shp, series: [{ name: 'Shareholders', values: shv('No. of Shareholders'), fmt: 'num' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY24–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'interest', name: 'Interest' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹, post-QIP shares)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'interest', name: 'Interest' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const v = require('./DIACABS.val').sync();
  if (v.changed) console.log('assumptions changed: run node src/model.js DIACABS, then this script again');
  const B = fs.existsSync(path.join(__dirname, 'DIACABS.research.js')) ? require('./DIACABS.research') : null;
  const report = {
    symbol: 'DIACABS', listing: 'NSE: DIACABS · BSE: 522163', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Capital Goods / Cables',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
