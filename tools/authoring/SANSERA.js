// Authoring source for the Sansera Engineering initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated, attributable profit via SANSERA.patch.js).
// Part B (SANSERA.research.js + part2-6, shared SANSERA.ctx.js) adds the research chapters. SANSERA.ctx.js first syncs the
// end-use build and the derived multiples into assumptions.json. Usage: node tools/authoring/SANSERA.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'SANSERA', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8'));
const RT = SCR.tables.ratios;
const keepR = RT.periods.map(p => /^Mar 20(19|2[0-6])$/.test(p));
const RL = RT.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => RT.rows[k].filter((_, i) => keepR[i]);
const CF = SCR.schedules['cash-flow'];
const cf = (par, item, yrs) => yrs.reduce((s, y) => s + (CF[par][item]?.[`Mar ${y}`] || 0), 0);
const Y1 = [2021, 2022, 2023], Y2 = [2024, 2025, 2026];
const cash = yrs => { const cfo = cf('Cash from Operating Activity', 'Profit from operations', yrs) + cf('Cash from Operating Activity', 'Working capital changes', yrs) + cf('Cash from Operating Activity', 'Direct taxes', yrs);
  const capex = -cf('Cash from Investing Activity', 'Fixed assets purchased', yrs) - cf('Cash from Investing Activity', 'Fixed assets sold', yrs), inv = -(cf('Cash from Investing Activity', 'Investments purchased', yrs) + cf('Cash from Investing Activity', 'Investments sold', yrs) + cf('Cash from Investing Activity', 'Investment in group cos', yrs) + cf('Cash from Investing Activity', 'Other investing items', yrs) + cf('Cash from Investing Activity', 'Interest received', yrs));
  const div = -cf('Cash from Financing Activity', 'Dividends paid', yrs), int = -cf('Cash from Financing Activity', 'Interest paid fin', yrs), lease = -cf('Cash from Financing Activity', 'Financial liabilities', yrs);
  const eq = cf('Cash from Financing Activity', 'Proceeds from shares', yrs), debt = cf('Cash from Financing Activity', 'Proceeds from borrowings', yrs) + cf('Cash from Financing Activity', 'Repayment of borrowings', yrs);
  return { cfo, capex, inv, div, int, lease, left: cfo - capex - div - int - lease, eq, debt }; };
const c1 = cash(Y1), c2 = cash(Y2);
const f0 = v => Math.round(v).toLocaleString('en-IN');
const SRC = { co: 'Company filings, Screener.in (consolidated; attributable profit), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 2.2x in five years, EBITDA margin held at 15.6-18.4%, profit up 3x; FY26 was the break-out year',
  blocks: [
    { p: 'Sansera\'s consolidated revenue rose from ₹1,549 cr in FY21 to ₹3,498 cr in FY26 (Screener basis): 18% a year. Most of the growth came from the core engine-parts business (connecting rods, crankshafts, rocker arms for Indian and global two-wheeler and car makers) and, since FY24, from tech-agnostic and xEV parts and the aerospace, defence and semiconductor (ADS) business. The EBITDA margin has been unusually stable for an auto supplier: between 15.6% (FY20) and 18.4% (FY26) in every year since FY19 (steel is passed through to customers). Attributable net profit rose from ₹108 cr to ₹324 cr; FY26 (+51%) was the break-out, as revenue grew 16%, the margin rose to 18.4%, other income doubled on forex gains and deposit interest from the QIP, and interest fell by half after the QIP repaid debt. FY25 EPS was flat (₹34.75 vs ₹34.65) because the Oct-2024 QIP added 14% to the share count.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹1,549 cr (FY21) to ₹3,498 cr (FY26)', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit tripled in five years; +51% in FY26', unit: 'Net profit, attributable (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 15.6-18.4% for eight years', unit: 'EBITDA margin (%), Screener basis', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 10, max: 25, source: SRC.co },
      { type: 'line', title: 'Gross margin 57-59%: value is added in machining, not metal', unit: 'Gross margin (%)', x: 'A.labels', from: 'FY19', series: [{ name: 'Gross margin', ref: 'A.grossMargin', fmt: 'pct' }], labels: 'all', min: 40, max: 70, source: SRC.co },
    ] },
    { callout: '**Our view:** Sansera has been a steady, mid-margin engine-parts maker that grew roughly with its customers. What changed in FY26-Q1FY27 is the mix: ADS went from 4% to 14% of revenue in a year and exports from 22% to 32%, and these earn 25-30% EBITDA (management). That is why profit grew three times as fast as revenue in Q1FY27. The question for the valuation is how far and how fast that mix shift goes.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: '₹1,445 cr of capex in three years and a ₹1,200 cr QIP; returns are only now rising',
  blocks: [
    { p: `Sansera spends 15-20% of revenue on capex: ₹${f0(c2.capex)} cr in FY24-26 (₹339 cr, ₹596 cr including land, and ₹510 cr) against ₹${f0(c1.capex)} cr in FY21-23. Cash from operations of ₹${f0(c2.cfo)} cr over the three years did not cover it, because inventory and receivables grew with ADS (inventory days 126 in FY24, 169 in FY26). The ₹1,200 cr QIP of Oct-2024 (₹${f0(c2.eq)} cr of share proceeds in FY24-26 including ESOPs) paid off most of the term debt (net repayments ₹${f0(-c2.debt)} cr) and left ~₹289 cr in fixed deposits at Jun-2026. Screener's ROCE has been 13-16% since FY22; the company reports 18.0% for FY26 (EBIT on average capital employed excluding CWIP) and ROE of 11.1%, depressed by the QIP cash.` },
    { pair: [
      { type: 'column', title: 'Operating cash flow vs capex: capex ran ahead in FY25-26', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 13-16% since FY22 (Screener basis)', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 25, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26'], rows: [
      ['Cash from operations (before interest)', f0(c1.cfo), f0(c2.cfo)],
      ['Capex (net of disposals)', f0(c1.capex), f0(c2.capex)],
      ['Interest paid', f0(c1.int), f0(c2.int)],
      ['Lease payments', f0(c1.lease), f0(c2.lease)],
      ['Dividends paid', f0(c1.div), f0(c2.div)],
      { hl: true, cells: ['**Left over before financing and investments**', `**${f0(c1.left)}**`, `**${f0(c2.left)}**`] },
      ['Investments, deposits and other investing (net, incl. MMRFIC)', f0(c1.inv), f0(c2.inv)],
      ['Funded by: net borrowing', f0(c1.debt), f0(c2.debt)],
      ['Funded by: share issues (QIP Oct-2024, ESOPs)', f0(c1.eq), f0(c2.eq)],
    ], source: 'Screener.in cash flow schedules (consolidated). FY24-26 "investments" include the QIP money placed in fixed deposits and the MMRFIC stake (₹10 cr FY25, ₹25 cr FY26).' } },
    { callout: '**The capital question:** management builds capacity ahead of demand ("we are committed to building capacity ahead of strong demand") and says ADS turns its assets 2-2.25x a year at 25-30% EBITDA, far better than the auto business. If that holds, returns rise as ADS grows. Our model has ROE rising from 11% to ~{{F.roe.2|pct}} by FY29E: better, but only around the cost of equity.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Nearly debt-free after the QIP: net debt ~₹100 cr including leases at Mar-26',
  blocks: [
    { p: 'At Mar-2026 Sansera had ₹591 cr of borrowings on Screener\'s basis (long-term ₹96 cr, short-term ₹362 cr, leases ₹134 cr) against ₹397 cr of cash and bank deposits and ₹90 cr of investments (of which ₹57 cr is the equity-accounted MMRFIC stake): net debt ~₹104 cr, or ~₹59 cr excluding leases (company net debt / equity 0.02x). Short-term borrowing rose from ₹128 cr to ₹362 cr in FY26 to fund working capital as ADS grew. Net worth was ₹3,087 cr. Our model keeps net debt near zero through FY29E as operating cash flow roughly matches ₹520-560 cr of capex a year.' },
    { pair: [
      { type: 'line', title: 'Inventory days rose to 169 in FY26 as ADS grew', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Borrowings fell from ₹891 cr (FY24) to ₹407 cr after the QIP', unit: 'Borrowings incl. leases (₹ crore)', x: 'A.labels', from: 'FY19', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.3|num}}', '{{A.netWorth.5|num}}', '{{A.netWorth.6|num}}', '{{A.netWorth.7|num}}'],
      ['Borrowings (incl. leases)', '{{A.borrowings.3|num}}', '{{A.borrowings.5|num}}', '{{A.borrowings.6|num}}', '{{A.borrowings.7|num}}'],
      ['Cash and investments', '{{A.cashAndInvestments.3|num}}', '{{A.cashAndInvestments.5|num}}', '{{A.cashAndInvestments.6|num}}', '{{A.cashAndInvestments.7|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.3|num}}', '{{A.fixedAssets.5|num}}', '{{A.fixedAssets.6|num}}', '{{A.fixedAssets.7|num}}'],
      ['Inventories', '{{A.inventories.3|num}}', '{{A.inventories.5|num}}', '{{A.inventories.6|num}}', '{{A.inventories.7|num}}'],
      ['Trade receivables', '{{A.receivables.3|num}}', '{{A.receivables.5|num}}', '{{A.receivables.6|num}}', '{{A.receivables.7|num}}'],
      ['Trade payables', '{{A.payables.3|num}}', '{{A.payables.5|num}}', '{{A.payables.6|num}}', '{{A.payables.7|num}}'],
    ], source: SRC.co + '. Cash and investments include the equity-accounted MMRFIC stake.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: founders 29%, Indian funds 31%, foreign funds 22%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Indian institutions 28% → 31%, foreign funds 16-23%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters: 35% (Dec-23) to 29.2% (Jun-26), mostly QIP dilution', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 40, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY19–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 100 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items in actual years)', flag: { type: 'pct', th: 50 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (attributable)', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items)' },
      { key: 'interest', name: 'Interest' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit (attributable)', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD, c1, c2 };

if (require.main === module) {
  const X = require('./SANSERA.ctx');
  if (X.syncBuild() || X.syncMultiples()) { console.log('Assumptions changed: run node src/model.js SANSERA, then this script again.'); process.exit(0); }
  const B = fs.existsSync(path.join(__dirname, 'SANSERA.research.js')) ? require('./SANSERA.research') : null;
  const report = {
    symbol: 'SANSERA', listing: 'NSE: SANSERA · BSE: 543358', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Automobiles & components',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
