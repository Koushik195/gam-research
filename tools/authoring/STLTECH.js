// Authoring source for the Sterlite Technologies initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated, continuing operations from FY24).
// Part B (STLTECH.research.js + part2-6, shared STLTECH.ctx.js / ctx2.js) adds the research chapters.
// STLTECH.val.js first writes the derived multiples into assumptions.json. Usage: node tools/authoring/STLTECH.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'STLTECH', 'research');
// As-of guard (Q2FY27 update, 26-Oct-2026): once the model moves past the initiation date, neither the initiation text nor the
// derived multiples (STLTECH.val.js) may be regenerated; tools/publish.js runs this script on every publish.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('STLTECH: model is past the initiation as-of; initiation.json and multiples left unchanged (frozen).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar 20(19|2[0-6])$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const { roeAdj } = require('./STLTECH.ctx');
const pc0 = v => Math.round(v) + '%';
const SRC = { co: 'Company filings, Screener.in (consolidated; FY24 onward continuing operations after the 2025 demerger), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'From a ₹6,925 cr group to a ₹4,000 cr fibre maker in losses, then the best quarter in its history',
  blocks: [
    { p: 'The numbers before FY24 are a different company. Until March 2025 STL also ran a global services business (network integration and IT services), which was demerged into STL Networks Ltd; FY24 and FY25 were restated without it. On the comparable basis, revenue was ₹4,083 cr in FY24, ₹3,996 cr in FY25 and ₹4,745 cr in FY26, and the operating margin (EBITDA before other income) was 11.5%, 10.4% and 12.0%. Interest of ₹224-293 cr a year and depreciation of ~₹315 cr ate the rest: STL lost ₹57 cr in FY24 and ₹123 cr in FY25 (Screener) and made ₹56 cr in FY26, including a ₹16 cr exceptional gain. Then Q1FY27: revenue ₹1,910 cr (+87%), operating margin 20.2% and profit ₹197 cr, 3.5x the whole of FY26.' },
    { pair: [
      { type: 'column', title: 'Revenue: the demerger cut the base; FY26 +19%', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY19-FY23 include the demerged services business.' },
      { type: 'line', title: 'Operating margin: 22% in FY19, 10-12% in FY22-26 (20.2% in Q1FY27)', unit: 'EBITDA margin, excl. other income (%)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 25, source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Where the profit came from: segment EBITDA (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27'], rows: [
      ['Optical Networking revenue', '3,830', '3,741', '4,486', '961', '1,842'],
      ['Optical Networking EBITDA', '619', '464', '606', '137', '401'],
      ['  margin', '16.2%', '12.4%', '13.5%', '14.3%', '21.8%'],
      ['Digital & Technology revenue', '298', '290', '284', '64', '72'],
      ['Digital & Technology EBITDA', '−83', '−23', '3', '1', '2'],
      ['Unallocated (incl. part of other income)', '−9', '11', '19', '2', '−6'],
      { hl: true, cells: ['**Company EBITDA (incl. other income)**', '**527**', '**452**', '**628**', '**140**', '**397**'] },
      { hl: true, cells: ['**Operating EBITDA (Screener, excl. other income)**', '**471**', '**416**', '**569**', '**132**', '**385**'] },
    ], source: 'AR FY25 and AR FY26 consolidated segment notes (note 43); Q1FY27 results segment note (24-Jul-2026); Screener.in. Quarterly company EBITDA = Screener operating EBITDA + other income; unallocated is the residual.' } },
    { callout: '**Our view:** STL is now one business: optical fibre, cable and connectivity, 95% of revenue. For three years that business earned 12-16% segment margins on ~₹4,000 cr of sales, not enough to cover interest and depreciation. Q1FY27\'s 21.8% came from fuller plants, US data-centre demand and higher fibre prices at the same time. The question for the valuation is how much of that is structural (connectivity attach, hyperscaler contracts) and how much is the price cycle.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Returns were poor for five years; now ₹3,000 cr of capex, funded by equity',
  blocks: [
    { p: 'STL spent heavily in FY19-FY22 (₹2,401 cr of capex in four years, Screener) on fibre, cable and the services business, and ROCE fell from 30% in FY19 to 3% in FY24-25 (8% in FY26). Since then capex has been modest (₹137 cr in FY25; in FY26 ₹427 cr gross per the annual report, ₹193 cr on the Screener basis). The next wave is larger: about ₹1,000 cr a year for FY27-29 (₹3,000 cr approved) to add ~50% to preform, fibre and cable capacity and build a greenfield connectivity plant in India, plus US$100 mn over five years for a US connectivity plant. It is funded by the ₹1,500 cr QIP (Jul-2026), ₹374 cr due on promoter warrants and internal cash.' },
    { pair: [
      { type: 'column', title: 'Operating cash flow and capex', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'ROCE (Screener basis): 30% in FY19, 3% in FY24-25, 8% in FY26', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 35, source: 'Screener.in' },
    ] },
    { callout: `**The capital question:** we forecast ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E. These are flattered because the engine's book value excludes the ₹1,874 cr of new equity (QIP and warrants); on a book that includes it ROE would be ~${roeAdj.map(pc0).join(' / ')}, still well above a ~13.7% cost of equity. Whether it lasts depends on fibre prices, not on STL alone.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'From ₹3,834 cr of debt to net cash: the demerger and the QIP did the work',
  blocks: [
    { p: 'Borrowings were ₹3,834 cr at Mar-2023 and ₹3,376 cr at Mar-2024. The demerger moved debt and working capital to STL Networks, and at Mar-2026 gross debt was ₹1,827 cr against ₹699 cr of cash and investments (₹372 cr of it earmarked), net debt ₹1,128 cr, 0.5x equity (AR FY26). At 30-Jun-2026 the company reported net cash of ₹483 cr, but that includes ~₹1,500 cr of QIP money not yet used and ~₹391 cr restricted for the US legal matter (presentation p29): excluding the QIP money, net debt was ~₹1,017 cr. 75% of the QIP goes to repay debt. ICRA (6-Jul-2026) upgraded STL to AA (Stable).' },
    { pair: [
      { type: 'line', title: 'Working-capital days (Screener)', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Working-capital days', values: RR('Working Capital Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Borrowings: ₹3,834 cr (FY23) to ₹1,942 cr (FY26)', unit: 'Borrowings incl. leases (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank', '{{A.cash.8|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments (incl. earmarked)', '{{A.investments.8|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Inventories', '{{A.inventories.8|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade receivables', '{{A.receivables.8|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}', '{{A.receivables.11|num}}'],
    ], source: SRC.co + '. Mar-23 includes the demerged services business. The ₹1,500 cr QIP (Jul-2026) and ₹374 cr due on warrants are not in these figures.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: promoters 44.5% (42.3% after the Jul-2026 QIP); foreign funds 11.5% to 18.2% in one quarter',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds bought the re-rating; new equity in Q1FY25 cut the promoters to 44%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 2.1-2.6 lakh (2.3 lakh at Jun-26)', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'none', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY21–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (excl. other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 100 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 40 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (excl. other income)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 200 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  require('./STLTECH.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'STLTECH.research.js')) ? require('./STLTECH.research') : null;
  const report = {
    symbol: 'STLTECH', listing: 'NSE: STLTECH · BSE: 532374', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Telecom Equipment',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
