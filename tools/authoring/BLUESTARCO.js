// Authoring source for the Blue Star initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; minorities negligible: NCI Rs2.45 cr).
// Part B (BLUESTARCO.research.js + part2-6, shared BLUESTARCO.ctx.js) adds the research chapters. BLUESTARCO.val.js first
// writes the derived multiples into assumptions.json. Usage: node tools/authoring/BLUESTARCO.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'BLUESTARCO', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p) && +p.slice(4, 8) >= 2020);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue nearly tripled in five years; margins rose from 5.6% to 7.5% but remain thin',
  blocks: [
    { p: 'Blue Star\'s revenue grew from ₹4,264 cr in FY21 (a Covid year) to ₹12,402 cr in FY26, about 24% a year. Growth came in two engines: projects and commercial air conditioning (Segment 1, ₹2,219 cr to ₹6,763 cr) and room air conditioners and refrigeration (Segment 2, ₹1,868 cr to ₹5,332 cr). EBITDA margin climbed every year, from 5.6% to 7.5%, as scale, own factories and data-centre projects helped. FY26 broke the pattern for products: a short, wet summer and the GST-cut deferral cut Unitary Products revenue by 5%, and only projects (+12.8%) kept the group growing (+3.6%). Net profit of ₹527 cr in FY26 was below FY25\'s ₹591 cr; FY23\'s ₹401 cr included a ₹171 cr land-sale gain.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹4,264 cr in FY21, ₹12,402 cr in FY26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: FY23 includes a ₹171 cr land-sale gain', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: up every year since FY20, but only to 7.5%', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 4, max: 9, source: SRC.co },
      { type: 'column', title: 'Other income: large only in one-off years (FY21, FY23)', unit: 'Other income, % of profit before tax', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Share of PBT', ref: 'fin.otherIncomeShare', fmt: 'pct0' }], labels: 'all', source: 'Screener.in (its other income includes exceptional items: FY23 land gain, FY26 Labour-Code charge)' },
    ] },
    { callout: '**Our view:** Blue Star is a fast-growing but thin-margin business. Ninety-seven of every hundred rupees of FY26 revenue came from either contracting (where 6.5-7% EBIT is the norm) or room ACs (where competition took the Q1FY27 EBIT margin to 2.9%). Growth is not in doubt; the margin is what the market must decide to pay for.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Growth has used all the cash it made: six years of free cash flow add up to almost nothing',
  blocks: [
    { p: 'Over FY21-FY26 Blue Star generated ₹1,815 cr of cash from operations and spent ₹1,784 cr on capex (Sri City, Wada and Himachal room-AC capacity, chillers, R&D and IT). Dividends took ₹581 cr. The ₹1,000 cr QIP of September 2023 and the FY23 land sale filled the gap. Working capital is the swing factor: projects tie up receivables and contract assets, and room-AC inventory piles up after a poor summer. In FY26 operating cash flow fell to ₹154 cr and the company moved from ₹640 cr of net cash to ₹176 cr; by June 2026 it was back to ₹900 cr as summer stock was sold. ROCE (Screener basis) rose from 13% in FY21 to 26% in FY24-FY25, then fell to 21% in FY26.' },
    { pair: [
      { type: 'column', title: 'Capex has matched operating cash flow since FY22', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 26% in FY24-FY25, 21% in FY26', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 30, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', '684', '1,131', '1,815'],
      ['Capex', '642', '1,142', '1,784'],
      ['Dividends', '136', '445', '581'],
      { hl: true, cells: ['**Left over before equity raised**', '**−94**', '**−456**', '**−550**'] },
      ['Equity raised (QIP, Sep-2023)', '–', '1,000', '1,000'],
      ['Memo: land-sale gain (FY23, exceptional)', '171', '–', '171'],
    ], source: 'Screener.in cash flow; AR FY24 (QIP, land sale)' } },
    { callout: '**The capital question:** management guides normal capex of ₹250-350 cr a year and FY27 growth spending of ₹300-350 cr. We model ₹{{as.capex.0|num}} / ₹{{as.capex.1|num}} / ₹{{as.capex.2|num}} cr and a one-third payout; free cash flow then turns positive (₹{{F.fcf.0|num}} / ₹{{F.fcf.1|num}} / ₹{{F.fcf.2|num}} cr) only because we assume working capital stops absorbing cash. ROE stays in the mid-to-high teens ({{F.roe.0|pct0}} / {{F.roe.1|pct0}} / {{F.roe.2|pct0}}), well below the 21% of FY24-FY25.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Modest net cash that swings with the season; projects tie up ₹2,900 cr of receivables and contract assets',
  blocks: [
    { p: 'At Mar-2026 Blue Star had ₹627 cr of borrowings (plus lease liabilities; ₹810 cr in all on Screener) against ₹402 cr of cash and bank balances and ₹435 cr of liquid mutual funds: net cash of ₹176 cr on the company\'s definition. Finance cost rose from ₹49 cr to ₹72 cr in FY26 as working capital grew. Trade receivables were ₹2,140 cr and contract assets ₹724 cr; inventories ₹2,166 cr (131 days on Screener\'s basis, high because of the AC season). Contingent liabilities are small (₹179 cr, mostly income tax), but one claim is not in that total: WJT of Oman seeks about ₹462 cr in ICC arbitration over a 2015 project; the company calls the claim frivolous and the award was pending at Mar-2026.' },
    { pair: [
      { type: 'line', title: 'Inventory 131 days, receivables 63 days, payables 177 days', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Borrowings rose to ₹810 cr in FY26 (incl. leases)', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }, { name: 'Cash and investments', ref: 'A.cashAndInvestments', fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-21', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.6|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases (Screener)', '{{A.borrowings.6|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank', '{{A.cash.6|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments (mostly liquid funds)', '{{A.investments.6|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.6|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Inventories', '{{A.inventories.6|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade receivables', '{{A.receivables.6|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}', '{{A.receivables.11|num}}'],
      ['Trade payables', '{{A.payables.6|num}}', '{{A.payables.9|num}}', '{{A.payables.10|num}}', '{{A.payables.11|num}}'],
    ], source: SRC.co + '. Contingent liabilities and the WJT arbitration: AR FY26 note 38.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Advani family 36.5%; Indian funds are buying what foreign funds sell',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds down from 16% to 13% in a year; Indian institutions up to 28%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 1.5 lakh in Jun-2025, 1.2 lakh in Jun-2026', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY20–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 80 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items in actuals)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 10 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional)' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./BLUESTARCO.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'BLUESTARCO.research.js')) ? require('./BLUESTARCO.research') : null;
  const report = {
    symbol: 'BLUESTARCO', listing: 'NSE: BLUESTARCO · BSE: 500067', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer Durables',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
