// Authoring source for the K.P.R. Mill initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated). Part B (KPRMILL.research.js + part2-6,
// shared KPRMILL.ctx.js / KPRMILL.ctx2.js) adds the research chapters. KPRMILL.val.js first syncs the revenue growth
// (product-line build) and the derived multiples into assumptions.json. KPRMILL.patch.js re-aligns Screener's tax and payout rows.
// Usage: node tools/authoring/KPRMILL.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'KPRMILL', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'KPRMILL.json'), 'utf8')).annual;
const keepR = SCR.periods.map(p => /^Mar \d{4}$/.test(p) && +p.slice(4) >= 2020 && +p.slice(4) <= 2026);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const ix = fy => MOD.labels.indexOf(fy);
const sumA = (k, from, to) => MOD[k].slice(ix(from), ix(to) + 1).reduce((s, x) => s + (x || 0), 0);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cash = [['FY21', 'FY23'], ['FY24', 'FY26'], ['FY21', 'FY26']].map(([a, z]) => ({ cfo: sumA('cfo', a, z), capex: sumA('capex', a, z), div: Math.abs(sumA('dividendsPaid', a, z)) }));
const BUYBACK = 221; // FY22 buyback (Q4FY26 presentation: Rs220.76 cr)
const mi = (fy, k) => `{{A.${k}.${ix(fy)}|num}}`;
const left = (c, bb) => n0(c.cfo - c.capex - c.div - bb);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue has nearly doubled since FY21; profit has been flat since FY22',
  blocks: [
    { p: 'KPR Mill\'s revenue rose from ₹3,527 cr in FY21 to ₹6,650 cr in FY26, about 13.5% a year. Almost all of it came in two years: FY22 (+37%, the post-Covid surge in yarn prices and garment orders) and FY23 (+28%, the second sugar and ethanol complex and a new garment factory). Since then revenue has grown 2.4% a year. Profit tells the same story more sharply. Net profit jumped from ₹515 cr in FY21 to ₹842 cr in FY22, when the EBITDA margin (before other income) reached 25.3% on an unusually wide yarn spread. It was ₹814 cr, ₹805 cr, ₹815 cr and ₹866 cr in the four years after. EPS was ₹24.47 in FY22 and ₹25.35 in FY26: a rise of 3.6% in four years.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹3,527 cr in FY21, ₹6,650 cr in FY26; +2.4% a year since FY23', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 25.3% in FY22, 19.1% in FY26', unit: 'EBITDA margin before other income (%)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 15, max: 28, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: ₹842 cr in FY22, ₹866 cr in FY26', unit: 'Net profit (₹ crore), reported', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'ROE: 30% in FY22, 16% in FY26', unit: 'Return on equity (%)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 35, source: SRC.co },
    ] },
    { callout: '**Our view:** FY22 was a peak, not a base, and the ₹1,594 cr of capex in FY22-FY24 has so far bought revenue, not profit: the margin fell every year from 25.3% to 19.1% as the yarn spread normalised, sugar earned little and staff costs rose. FY27 has started better (Q1 margin 19.4% against 17.6%, profit +22%). Our forecasts take the margin to 20-20.6% and profit growth to 9-12% a year: better than the last four years, less than the 13-20% the street expects.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Good returns that have fallen for four years; the debt is repaid and the next ₹1,225 cr is funded',
  blocks: [
    { p: `Over FY21-FY26 KPR Mill generated ₹${n0(cash[2].cfo)} cr of operating cash, spent ₹${n0(cash[2].capex)} cr on capex and paid ₹${n0(cash[2].div)} cr of dividends and ₹${BUYBACK} cr in a buyback (Screener; Q4FY26 presentation). ROCE on Screener's basis was 31% in FY22 and 20% in FY25 and FY26: still well above the cost of capital, but a third lower than the peak. Two things pulled it down: the sugar business (26% of segment assets, 9% of segment profit in FY26) and working capital. Inventory, mostly cotton bought in season, was ₹1,844 cr at Mar-2026, or 167 days of sales; the whole business needs about 100 days of working capital against 63 days in FY20. The last two years were used to repair the balance sheet: borrowings fell from ₹1,348 cr (Mar-2023) to ₹596 cr and the company ended FY26 with ₹835 cr of net cash.` },
    { pair: [
      { type: 'column', title: 'Capex peaked at ₹892 cr in FY22; operating cash was ₹1,401 cr in FY25', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 31% in FY22, 20% in FY26', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 35, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash[0].cfo), n0(cash[1].cfo), n0(cash[2].cfo)],
      ['Capex', n0(cash[0].capex), n0(cash[1].capex), n0(cash[2].capex)],
      ['Dividends paid', n0(cash[0].div), n0(cash[1].div), n0(cash[2].div)],
      ['Buyback (FY22)', n0(BUYBACK), '0', n0(BUYBACK)],
      { hl: true, cells: ['**Left over (to repay debt and build cash)**', `**${left(cash[0], BUYBACK)}**`, `**${left(cash[1], 0)}**`, `**${left(cash[2], BUYBACK)}**`] },
    ], source: 'Screener.in cash flow; Q4FY26 investor presentation (buyback ₹220.76 cr in FY22). A negative figure means the gap was borrowed.' } },
    { callout: '**The capital question:** the next round is ₹1,225 cr, announced in August 2026: ₹775 cr on new garment, sweater and processing plants and ₹450 cr on modernising knitting and spinning. Management expects about ₹2,000 cr of revenue from it, or ₹1.6 of sales per rupee invested, against 2.7 times for the existing fixed assets (Nuvama, as quoted by Business Today on 11-Aug-2026). It is funded from cash, so the risk is not the balance sheet; it is whether Odisha fills as quickly as the earlier factories did, in a market where volumes have just fallen for two quarters.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net cash of ₹835 cr; working capital is where the money sits',
  blocks: [
    { p: 'At Mar-2026 the group held ₹1,303 cr of deposits with banks and NBFCs and ₹128 cr of cash and mutual funds, against ₹596 cr of borrowings, almost all short-term working-capital and export-credit lines: net cash of ₹835 cr, against net debt of ₹1,108 cr three years earlier (company presentation). By Jun-2026 cash and equivalents were ₹1,813 cr on the company\'s measure. The company borrows short and holds deposits at the same time; export credit is cheap, and the deposits earned about 8% on their average balance in FY26. The other large asset is working capital: ₹1,844 cr of inventories and ₹640 cr of receivables against ₹233 cr of payables. CARE rates the bank facilities AA+ with a stable outlook.' },
    { pair: [
      { type: 'line', title: 'Inventory days: 131 in FY20, 193 in FY24, 167 in FY26', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Borrowings: ₹1,348 cr at Mar-2023, ₹596 cr at Mar-2026', unit: 'Borrowings (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-21', 'Mar-23', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', mi('FY21', 'netWorth'), mi('FY23', 'netWorth'), mi('FY25', 'netWorth'), mi('FY26', 'netWorth')],
      ['Borrowings', mi('FY21', 'borrowings'), mi('FY23', 'borrowings'), mi('FY25', 'borrowings'), mi('FY26', 'borrowings')],
      ['Cash and bank deposits', mi('FY21', 'cash'), mi('FY23', 'cash'), mi('FY25', 'cash'), mi('FY26', 'cash')],
      ['Investments (mutual funds)', mi('FY21', 'investments'), mi('FY23', 'investments'), mi('FY25', 'investments'), mi('FY26', 'investments')],
      ['Net fixed assets', mi('FY21', 'fixedAssets'), mi('FY23', 'fixedAssets'), mi('FY25', 'fixedAssets'), mi('FY26', 'fixedAssets')],
      ['Inventories', mi('FY21', 'inventories'), mi('FY23', 'inventories'), mi('FY25', 'inventories'), mi('FY26', 'inventories')],
      ['Trade receivables', mi('FY21', 'receivables'), mi('FY23', 'receivables'), mi('FY25', 'receivables'), mi('FY26', 'receivables')],
      ['Trade payables', mi('FY21', 'payables'), mi('FY23', 'payables'), mi('FY25', 'payables'), mi('FY26', 'payables')],
    ], source: SRC.co + '. Off balance sheet: ₹60 cr of discounted sales invoices and ₹18 cr of disputed tax claims at Mar-2026 (AR FY26 note 36).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: three founder brothers 67.5%, down from 73.75% in two years; domestic funds took the shares',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoters 73.75% to 67.52%; DIIs 15% to 19%; FIIs 4% to 7%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 94,000 in Jun-2024, 1.12 lakh in Jun-2026', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY20–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (before other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 15 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 10 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (before other income)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const v = require('./KPRMILL.val').sync();
  if (v.changed) console.log('assumptions changed: run node src/model.js KPRMILL, then this script again');
  const B = fs.existsSync(path.join(__dirname, 'KPRMILL.research.js')) ? require('./KPRMILL.research') : null;
  const report = {
    symbol: 'KPRMILL', listing: 'NSE: KPRMILL · BSE: 532889', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Textiles',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
