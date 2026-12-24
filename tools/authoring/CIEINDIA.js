// Authoring source for the CIE Automotive India initiating-coverage report (as of 30-Sep-2026, Q2CY26 basis; December
// year-end, PLAYBOOK §7d). Part A (this file): chapters built on reported financials (Screener, consolidated; history from
// CY16, see CIEINDIA.patch.js). Part B (CIEINDIA.research.js + part2-6, shared CIEINDIA.ctx.js) adds the research chapters.
// Before writing, the build and the derived multiples are synced into assumptions.json. Usage: node tools/authoring/CIEINDIA.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'CIEINDIA', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/CIEINDIA.update-Q3CY26.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('CIEINDIA: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR =require('./CIEINDIA.patch').patchRaw(JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8'))).tables.ratios;
const keepR = SCR.periods.map(p => /^Dec \d{4}$/.test(p) && `${p.slice(-4)}-12-31` <= '2026-09-30');
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'CY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const KP = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8')).annualKpis;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Ten years: margins up from 10% to 15%, but profit has been flat at ~₹820 cr for three years',
  blocks: [
    { p: 'Consolidated revenue rose from ₹5,320 cr in CY16 to ₹9,406 cr in CY25. The years before CY21 include the German truck forgings that were sold in 2023 (~₹1,600-2,000 cr a year of revenue at thin margins); on the continuing business revenue grew from ₹6,765 cr in CY21 to ₹9,406 cr in CY25, 8.6% a year, almost all of it in 2022. Since then it has been flat at ₹9,000-9,400 cr: India grew ~4% a year while Europe shrank in euros and the rupee did the rest. The real progress was in margins: EBITDA (Screener basis, before other income) went from 10.0% in CY16 and 8.3% in the Covid year to 15.3% in CY23, 14.5% in CY25 and 15.1% in H1 CY26, as the German business left and Europe was restructured.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹9,000-9,400 cr for three years before H1 CY26\'s +13%', unit: 'Revenue (₹ crore); CY16-CY20 include the German forgings', x: 'fin.labels', from: 'CY16', to: 'CY25', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 10% to 15% in a decade', unit: 'EBITDA margin (%), Screener basis (before other income)', x: 'fin.labels', from: 'CY16', to: 'CY25', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 6, max: 18, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Profit: a CY22 loss and a CY23 gain from the German sale; ~₹820 cr underneath', unit: 'Net profit (₹ crore)', x: KP.map(k => k.fy), series: [{ name: 'Reported', values: [106, 393, -136, 1125, 828, 828], fmt: 'num' }, { name: 'Recurring (continuing, before one-offs)', values: KP.map(k => Math.round(k.recurringPat)), fmt: 'num' }], labels: 'all', source: 'Screener.in; company recurring PAT (Q4CY25 presentation)' },
      { type: 'line', title: 'ROCE: 15-18% since CY22, held back by cash and goodwill', unit: 'Return on capital employed (%), Screener basis', x: RL, from: 'CY16', series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 22, source: 'Screener.in' },
    ] },
    { callout: '**Our view:** CIE India is a steady, cash-generating business that stopped growing its profit after CY23. EPS before one-offs was ₹21.0 in CY23, ₹21.6 in CY24 and ₹21.7 in CY25. H1 CY26 changed that (net profit ₹485 cr, +18%), helped by a weak Europe base (restructuring costs a year earlier) and a 13% stronger euro. Whether India can grow at 12%+ while Europe merely holds its margin is the question the stock price is asking.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Capital discipline: capex ~4-6% of sales, no acquisition since 2019, cash piles up (and some goes to the parent\'s pool)',
  blocks: [
    { p: 'CIE runs a tight capital policy set by its Spanish parent: capex below ~5% of sales, payback-driven projects, no large acquisitions at high prices (the last deals were Bill Forge in 2016 and Aurangabad Electricals in 2019). Over CY21-CY25 the group generated ₹5,691 cr of operating cash flow and spent ₹2,322 cr on capex. The rest went to debt repayment (borrowings ₹1,648 cr at Dec-20 to ₹426 cr, partly the German debt that left with the sale), dividends (₹645 cr paid in CY22-CY25), cash and mutual funds (₹472 cr to ₹1,713 cr) and, increasingly, loans into CIE Automotive S.A.\'s group cash pool (₹522 cr at Dec-25, ₹865 cr at Jun-26).' },
    { pair: [
      { type: 'column', title: 'Operating cash flow vs capex: free cash every year', unit: '₹ crore', x: 'A.labels', from: 'CY16', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'Negative working capital: suppliers fund the business', unit: 'Days', x: RL, from: 'CY16', series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in (December year-end balances, after factoring)' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went, CY21-CY25 (₹ crore)', head: ['', 'CY21-23', 'CY24-25', 'Five years'], rows: [
      ['Cash from operations', '3,552', '2,139', '5,691'],
      ['Capex (Screener basis)', '1,558', '764', '2,322'],
      ['Dividends paid (₹2.5, ₹2.5, ₹5, ₹7 a share)', '190', '455', '645'],
      ['Change in borrowings (incl. German debt sold)', '−793', '−429', '−1,222'],
      ['Change in cash and investments', '+588', '+653', '+1,241'],
      ['Loans to CIE group companies at year-end (cash pool)', '–', '522 (Dec-25)', '865 at Jun-26'],
    ], source: 'Screener.in cash flow and balance sheet (consolidated; CY21-22 include German forgings until their sale); dividends from the dividend history; loans to related parties from AR CY25 and the Jun-2026 results.' } },
    { callout: '**The capital question:** management is raising capex (H1 CY26 ₹245 cr, H2 "significantly higher": new forging presses, an iron-casting export line, gears, composites, a robotic stamping line and two or three greenfield projects). That is welcome after years below depreciation. The harder question is the cash that is not spent: ₹865 cr lent into the parent\'s pool at ~4% earns less than the business does, and minority shareholders do not control it. A higher payout or a buyback would use it better.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net cash ~₹1,290 cr at Dec-25 on our basis; ₹3,000 cr of goodwill; parent-pool loans and factoring flatter the year-end',
  blocks: [
    { p: 'At Dec-2025 borrowings were ₹426 cr (Screener) against cash and current investments of ₹1,713 cr: net cash of ~₹1,290 cr, which is what our model carries. The company\'s own "net financial debt" is −₹1,881 cr because it also counts the ₹522 cr lent into the CIE group cash pool. By Jun-2026 that measure had fallen to −₹1,416 cr: the ₹266 cr dividend, a seasonal ₹700 cr working-capital outflow (receivables ₹609 cr to ₹1,341 cr as year-end factoring of ₹478 cr unwound) and more pool lending (₹865 cr). Net worth of ₹7,459 cr includes ~₹3,000 cr of goodwill from the 2014 combination and Bill Forge, which is why the ROE (11.8% in CY25) looks modest for a 15%-margin business.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, December year-ends)', head: ['', 'Dec-21', 'Dec-23', 'Dec-24', 'Dec-25'], rows: [
      ['Net worth', '{{A.netWorth.5|num}}', '{{A.netWorth.7|num}}', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}'],
      ['Borrowings (incl. leases)', '{{A.borrowings.5|num}}', '{{A.borrowings.7|num}}', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}'],
      ['Cash and investments', '{{A.cashAndInvestments.5|num}}', '{{A.cashAndInvestments.7|num}}', '{{A.cashAndInvestments.8|num}}', '{{A.cashAndInvestments.9|num}}'],
      ['Net fixed assets (incl. goodwill)', '{{A.fixedAssets.5|num}}', '{{A.fixedAssets.7|num}}', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}'],
      ['Inventories', '{{A.inventories.5|num}}', '{{A.inventories.7|num}}', '{{A.inventories.8|num}}', '{{A.inventories.9|num}}'],
      ['Trade receivables (after factoring)', '{{A.receivables.5|num}}', '{{A.receivables.7|num}}', '{{A.receivables.8|num}}', '{{A.receivables.9|num}}'],
      ['Trade payables', '{{A.payables.5|num}}', '{{A.payables.7|num}}', '{{A.payables.8|num}}', '{{A.payables.9|num}}'],
    ], source: SRC.co + '. Dec-21 includes the German forgings (sold 2023). Jun-26 (results): borrowings ₹475 cr, cash and current investments ₹946 cr, loans to related parties ₹865 cr, goodwill ₹3,068 cr.' } },
    { pair: [
      { type: 'column', title: 'Borrowings down from ₹1,650 cr (CY20) to ₹426 cr', unit: 'Borrowings incl. leases (₹ crore)', x: 'A.labels', from: 'CY16', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Cash and investments up 3x since CY21', unit: 'Cash and investments (₹ crore), December', x: 'A.labels', from: 'CY16', series: [{ name: 'Cash and investments', ref: 'A.cashAndInvestments', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: CIE Automotive (Spain) 65.7%, Indian funds 21%, foreign funds only 5%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Indian funds up from 16% to 21%; foreign funds ~5%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'CIE Automotive S.A. at 65.7%, unchanged', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 60, max: 70, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, CY16–CY28E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (before other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 200 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items and discontinued operations)' },
      { key: 'interest', name: 'Interest' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  { const X = require('./CIEINDIA.ctx'); X.assertBuild(); X.assertOi(); if (X.syncBuild() | X.syncMultiples()) { console.log('assumptions.json changed: run node src/model.js CIEINDIA and this script again.'); process.exit(1); } }
  const B = fs.existsSync(path.join(__dirname, 'CIEINDIA.research.js')) ? require('./CIEINDIA.research') : null;
  const report = {
    symbol: 'CIEINDIA', listing: 'NSE: CIEINDIA · BSE: 532756', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Auto Components',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
