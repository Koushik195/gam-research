// Authoring source for the Amber Enterprises India initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Net Profit = profit to owners via
// AMBER.patch.js). Part B (AMBER.research.js + part2-6, shared AMBER.ctx.js) adds the research chapters.
// AMBER.val.js first writes the derived multiples into assumptions.json. Usage: node tools/authoring/AMBER.js
const fs = require('fs');
const path = require('path');
// As-of guard (TCS.js precedent; Team A, 24-Dec-2026): tools/publish.js runs this script before it records a results update.
// Past the 30-Sep-2026 initiation as-of it must not rewrite initiation.json or let AMBER.val.js re-derive the multiples
// (that re-derivation put a target different from the Q2FY27 note into the history event on 22-Dec-2026).
if (require.main === module && JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'AMBER', 'research', 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('AMBER: model is past the initiation as-of; initiation.json and the multiples left unchanged (frozen text).'); process.exit(0); }
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'AMBER', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated; net profit attributable to owners), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue tripled since FY20; margin and profit per share did not follow',
  blocks: [
    { p: 'Amber\'s revenue grew from ₹3,963 cr in FY20 to ₹12,186 cr in FY26, about 21% a year, in steps that follow Indian summers: −24% in the Covid year FY21, +65% in FY23, −3% in FY24, +48% in the hot FY25 and +22% in FY26 when room-AC demand was flat but electronics grew 49%. Operating (EBITDA) margin on the Screener basis stayed in a 6-8% band (7.9% in FY20, 7.1% in FY26); the company\'s own operating EBITDA, before ESOP cost and JV results, was 8.0% in FY25 and FY26. Profit per share is where the story is weak: EPS was ₹50.4 in FY20 and ₹50.5 in FY26. FY26 carried ₹112 cr of one-off losses on the Shivaliks joint venture (Titagarh Firema, Italy) and ₹49 cr went to minorities; before the one-offs, profit to owners was ₹289 cr (₹82 a share).' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹3,963 cr in FY20, ₹12,186 cr in FY26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: stuck in a 6-8% band', unit: 'EBITDA margin, Screener basis (%)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 4, max: 10, source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Reported vs adjusted profit (₹ crore)', head: ['', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['Reported PAT (before minorities)', '251', '226', '3'],
      ['add: Shivaliks JV loss and loan write-off', '26', '112', '–'],
      ['add: exceptional loss on the Ascent Circuits put liability', '–', '–', '123'],
      { hl: true, cells: ['**Adjusted PAT (company, before minorities)**', '**277**', '**338**', '**126**'] },
      ['Minorities (non-controlling interests), reported', '8', '49', '−19'],
      ['Profit to owners, reported', '244', '178', '22'],
      ['Profit to owners before one-offs (GAM)', '269', '289', '~96-100'],
      ['EPS before one-offs (₹)', '79.6', '82.2', '~28'],
    ], source: 'Q4FY26 presentation (18-May-2026), Q1FY27 presentation (14-Aug-2026); AR FY26 consolidated P&L and notes 63, 69. Q1FY27 owners\' share of the exceptional loss is our estimate (the loss sat in IL JIN, ~40% minority).' } },
    { callout: '**Our view:** Amber is a scale business that has not yet turned scale into returns. Revenue tripled in six years, but the extra profit went to depreciation (₹85 cr to ₹323 cr), interest (₹43 cr to ₹284 cr), a failed Italian railway venture and minority partners. The FY27-29 plan (PCBs, Oppo phones, railway parts) adds more of all four. Trailing P/E on reported EPS was 245x at the 30-Sep-2026 close; on FY26 EPS before one-offs, 81x.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Capital allocation: ₹6,000 cr+ raised and spent in two years; returns still single-digit',
  blocks: [
    { p: 'Over FY21-FY26 Amber generated ₹2,699 cr of operating cash and spent ₹3,543 cr on capex, before acquisitions. FY26 was the big year: a ₹1,000 cr QIP (12.58 lakh shares at ₹7,950, Sep-2025), ₹1,750 cr of private-equity money into IL JIN Electronics at ₹6,508 a share (Sep-2025), and ~₹3,074 cr of investing outflow, including Unitronics (Israel, 50.4%), Power-One (60%), Shogini (80%) and a larger stake in Ascent Circuits. Goodwill rose from ₹361 cr to ₹1,678 cr. Next come bare-PCB plants: Ascent at Hosur (₹991 cr, trial from Sep/Oct-2026), Ascent-K Circuit at Jewar with Korea Circuit (₹3,200 cr over the scheme tenure) and Shogini (₹500 cr), with ECMS and state subsidies that arrive over five to six years. Management guides ₹1,800-2,000 cr of capex in FY27. PCB plants turn assets only ~0.8-1x a year (management).' },
    { pair: [
      { type: 'column', title: 'Capex outran operating cash in FY26', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE (Screener basis): 8-14% over FY21-FY26', unit: 'Return on capital employed (%)', x: RL.slice(-6), series: [{ name: 'ROCE', values: RR('ROCE %').slice(-6), fmt: 'pct0' }], labels: 'all', min: 0, max: 20, source: 'Screener.in' },
    ] },
    { callout: '**The capital question:** each new business has been bought or built with partners or new equity: IL JIN is now ~60% Amber on a diluted basis, Unitronics ~50%, Power-One 60%. Owners therefore keep a shrinking share of the profit the group reports. ROE to owners was 5-11% in FY24-FY26 (Screener) against a ~13% cost of equity. The plan only works if the PCB plants fill and margins reach the mid-teens management talks about. No dividend has been paid since FY18.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net debt modest at March, rising with capex; minorities are now a quarter of equity',
  blocks: [
    { p: 'At Mar-2026 Amber had ₹2,306 cr of borrowings (₹861 cr long-term, ₹1,445 cr short-term) plus ₹396 cr of lease liabilities, against ₹466 cr of cash and ₹1,329 cr of bank deposits held under other financial assets: company net debt ₹511 cr (₹780 cr a year earlier). By Jun-2026 net debt was ₹1,225 cr after capex and the Ascent stake. Equity to owners was ₹4,372 cr and non-controlling interests ₹1,430 cr (₹25 cr a year earlier), mostly IL JIN\'s private-equity investors. Put liabilities to buy out minorities were ₹432 cr. Net working capital was 29 days at Mar-2026 (9 days a year earlier) after Amber stocked compressors and copper ahead of supply disruption. Contingent liabilities are small (~₹103 cr, mostly GST demands).' },
    { pair: [
      { type: 'line', title: 'Working-capital days: inventory up in FY26', unit: 'Days (of revenue)', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Net worth (to owners) nearly doubled in FY26 on the QIP', unit: 'Net worth (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Net worth', ref: 'A.netWorth', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (owners)', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases (Screener)', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank', '{{A.cash.8|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments', '{{A.investments.8|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets (incl. goodwill)', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.8|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
    ], source: SRC.co + '. Screener cash excludes ₹1,329 cr of bank deposits shown under other financial assets at Mar-2026 (AR FY26 notes 10 and 18); non-controlling interests (₹1,430 cr) sit in other liabilities.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: founders 38%, Indian funds bought what foreign funds sold',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds out, Indian funds in', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 0.78 lakh (Dec-23) to 1.20 lakh (Jun-26)', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'none', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY20–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 80 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 60 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (owners)', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 200 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit (owners)', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  require('./AMBER.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'AMBER.research.js')) ? require('./AMBER.research') : null;
  const report = {
    symbol: 'AMBER', listing: 'NSE: AMBER · BSE: 540902', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer Durables',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
