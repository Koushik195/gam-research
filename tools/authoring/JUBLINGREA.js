// Authoring source for the Jubilant Ingrevia initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; no minorities).
// Part B (JUBLINGREA.research.js + part2-6, shared JUBLINGREA.ctx.js / ctx2.js) adds the research chapters.
// JUBLINGREA.val.js first writes the derived multiples into assumptions.json. Usage: node tools/authoring/JUBLINGREA.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'JUBLINGREA', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/JUBLINGREA.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('JUBLINGREA: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR =JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar 20(2[2-6])$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'A peak in FY22, a halving by FY24, a slow climb back: EPS ₹29.9, ₹11.5, then ₹17.5 in FY26',
  blocks: [
    { p: 'Jubilant Ingrevia\'s first full year as a listed company was its best. FY22 revenue was ₹4,949 cr and the operating margin (EBITDA before other income) 17%, on high acetic-anhydride and niacinamide prices. Then prices normalised: revenue fell to ₹4,136 cr in FY24 and EPS from ₹29.9 to ₹11.5, as Chemical Intermediates lost more than half its EBITDA and avian flu cut Nutrition\'s by 72% in FY23. Since FY24 the mix has done the work: Specialty Chemicals EBITDA doubled from ₹248 cr (FY24) to ₹510 cr (FY26) on CDMO and pyridine derivatives, while revenue grew only 6%. Q1FY27 (₹1,300 cr, 15.3% operating margin) was the best quarter in 15, helped by a price spike in acetyls during the Gulf conflict.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹4,949 cr (FY22) to ₹4,136 cr (FY24), ₹4,388 cr (FY26)', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY22', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Operating margin: 17% at the FY22 peak, 10.3% in FY24, 12.9% in FY26', unit: 'EBITDA margin, excl. other income (%)', x: 'fin.labels', from: 'FY22', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 5, max: 20, source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Where the profit came from: segment EBITDA (₹ crore, company basis)', head: ['', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['Specialty Chemicals', '312', '284', '248', '422', '510', '139'],
      ['  margin', '22.4%', '15.8%', '15.6%', '23.2%', '26.3%', '26.1%'],
      ['Nutrition & Health Solutions', '164', '46', '62', '102', '100', '36'],
      ['  margin', '21.4%', '8.3%', '9.1%', '13.7%', '12.7%', '14.8%'],
      ['Chemical Intermediates', '417', '283', '202', '108', '73', '57'],
      ['  margin', '15.0%', '11.7%', '10.8%', '6.7%', '4.4%', '10.9%'],
      ['Unallocated (segment sum less operating EBITDA)', '−52', '−64', '−85', '−113', '−115', '−33'],
      { hl: true, cells: ['**Operating EBITDA (Screener, excl. other income)**', '**841**', '**549**', '**427**', '**519**', '**568**', '**199**'] },
    ], source: 'Q4FY23, Q4FY24, Q4FY26 and Q1FY27 presentations (segment EBITDA before unallocated corporate costs); Screener.in. The company\'s own EBITDA includes other income (FY26 ₹607 cr).' } },
    { callout: '**Our view:** two of the three businesses are price-takers in global commodities (acetyls, vitamin B3), and they explain most of the swing from ₹841 cr of EBITDA to ₹427 cr and back. The part that has really changed is Specialty Chemicals: a 26% margin on ₹1,937 cr of revenue, up from 16% two years ago, as CDMO and derivatives replace base pyridine. The investment case is whether that part keeps growing at 15%+ while the cyclical parts stop shrinking.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'About ₹1,950 cr of capex in five years, funded from cash flow; returns still near 10-11%',
  blocks: [
    { p: 'Between FY22 and FY26 Jubilant Ingrevia generated ₹2,377 cr of operating cash (₹453, 462, 430, 508 and 524 cr) and spent ₹1,944 cr on fixed assets (₹230, 481, 568, 366 and 299 cr; Screener), close to the ₹2,000 cr modular plan announced in May-2024. The money went into the Bharuch agro-CDMO plant (built in 14 months, first dispatch Mar-2026), a cosmetic-grade niacinamide plant, food-grade choline, diketene derivatives and renewable power. Free cash flow was positive in three of five years, net debt rose only from ₹181 cr (Mar-22) to ₹587 cr (Mar-26), and dividends stayed at ₹5 a share. Returns have not followed yet: ROCE (Screener) was 29% in FY22, 10% in FY24 and 11% in FY26. The next leg is the Gajraula multi-purpose plant (end-CY26) and ~₹500 cr a year of capex.' },
    { pair: [
      { type: 'column', title: 'Operating cash covered capex in FY22, FY25 and FY26; not in the FY23-24 build-out', unit: '₹ crore', x: 'A.labels', from: 'FY22', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'ROCE (Screener basis): 29% in FY22, 10-11% since FY24', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 35, source: 'Screener.in' },
    ] },
    { callout: '**The capital question:** we forecast ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E, rising but still below a ~12.5% cost of equity until FY29E. Management\'s Investor Day (Mar-2025) promised 17-20% ROCE by FY30 on a 20%+ hurdle for new projects. The CDMO plant and the MPP have to fill for that to happen.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'A modest balance sheet: net debt ₹587 cr, ~1x EBITDA, working capital down to 59 days',
  blocks: [
    { p: 'At Mar-2026 gross debt was ₹777 cr (₹446 cr long-term, ₹332 cr short-term) against ₹190 cr of cash: net debt ₹587 cr, 0.99x EBITDA on the company\'s definition (Q4FY26 presentation). Net working capital fell to 59 days (16% of revenue, from 18% a year earlier) as inventory days dropped from 163 to 140 (Screener). Contingent liabilities were ₹463 cr (₹331 cr a year earlier), mostly income-tax disputes (₹181 cr) and a state-excise claim that more than doubled to ₹167 cr. The FY26 annual report shows ₹16 cr paid for Remidex (incl. ₹5 cr deferred).' },
    { pair: [
      { type: 'line', title: 'Working-capital days (Screener): inventory 140, receivables 65', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Borrowings: ₹238 cr (FY22) to ₹792 cr (FY26)', unit: 'Borrowings incl. leases (₹ crore)', x: 'A.labels', from: 'FY22', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.2|num}}', '{{A.netWorth.3|num}}', '{{A.netWorth.4|num}}', '{{A.netWorth.5|num}}'],
      ['Borrowings incl. leases', '{{A.borrowings.2|num}}', '{{A.borrowings.3|num}}', '{{A.borrowings.4|num}}', '{{A.borrowings.5|num}}'],
      ['Cash and bank', '{{A.cash.2|num}}', '{{A.cash.3|num}}', '{{A.cash.4|num}}', '{{A.cash.5|num}}'],
      ['Net fixed assets (incl. intangibles)', '{{A.fixedAssets.2|num}}', '{{A.fixedAssets.3|num}}', '{{A.fixedAssets.4|num}}', '{{A.fixedAssets.5|num}}'],
      ['Capital work in progress', '{{A.cwip.2|num}}', '{{A.cwip.3|num}}', '{{A.cwip.4|num}}', '{{A.cwip.5|num}}'],
      ['Inventories', '{{A.inventories.2|num}}', '{{A.inventories.3|num}}', '{{A.inventories.4|num}}', '{{A.inventories.5|num}}'],
      ['Trade receivables', '{{A.receivables.2|num}}', '{{A.receivables.3|num}}', '{{A.receivables.4|num}}', '{{A.receivables.5|num}}'],
    ], source: SRC.co + '. Contingent liabilities: AR FY26 consolidated note 37.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Bhartia family 45.2% (unchanged since listing), funds 31%, a rising promoter pledge',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoters flat; domestic funds up from 21.8% to 25.0% in a year', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 1.26 lakh (Sep-25) to 1.11 lakh (Jun-26)', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'none', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY22–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 12 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (excl. other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 250 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 40 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 30 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (excl. other income)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 100 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  require('./JUBLINGREA.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'JUBLINGREA.research.js')) ? require('./JUBLINGREA.research') : null;
  const report = {
    symbol: 'JUBLINGREA', listing: 'NSE: JUBLINGREA · BSE: 543271', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Specialty Chemicals',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
