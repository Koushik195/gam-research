// Authoring source for the Apar Industries initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; FY26 EPS pro forma on post-QIP shares via
// APARINDS.patch.js). Part B (APARINDS.research.js + part2-6, shared APARINDS.ctx.js) adds the research chapters.
// APARINDS.val.js first syncs the derived multiples into assumptions.json.
// Usage: node tools/authoring/APARINDS.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'APARINDS', 'research');
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('APARINDS: model is past the initiation as-of; initiation.json and multiples left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar \d{4}$/.test(p) && +p.slice(4) >= 2020 && +p.slice(4) <= 2026);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue 3.6x in five years; the margin jumped in FY23 and has drifted since',
  blocks: [
    { p: 'Apar\'s consolidated revenue rose from ₹6,388 cr in FY21 (a Covid year) to ₹22,902 cr in FY26, about 29% a year: conductor volumes nearly doubled (1.28 lakh MT to 2.42 lakh MT), aluminium and copper prices rose (passed on), cables grew five-fold and the premium share of conductors rose to 46%. Profit moved in one big step: the EBITDA margin (Screener basis) was 6-7% in FY21-FY22, jumped to 8.8% in FY23 when export conductors and cables earned post-Covid premiums, peaked at 9.7% in FY24 and slipped to 8.6% and 8.4% as US tariffs and Chinese competition hit conductor exports. EPS went from ₹42 (FY21) and ₹67 (FY22) to ₹167 (FY23), then ₹205, ₹204 and ₹243 (FY26 reported; ₹233 on post-QIP shares). Q1FY27 broke the pattern: EBITDA +68% and EPS ₹116 in one quarter, mostly an oil-inventory gain.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹6,388 cr in FY21, ₹22,902 cr in FY26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 6-7% to FY22, 8.4-9.7% since', unit: 'EBITDA margin (%), Screener basis', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 4, max: 12, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: ₹160 cr (FY21) to ₹977 cr (FY26), one big step in FY23', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'ROE: 12-17% before FY23, ~20% since FY25', unit: 'Return on equity (%)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 40, source: SRC.co },
    ] },
    { callout: '**Our view:** a strong growth record, but not a smooth one. Most of the profit step-up happened in a single year (FY23) on export conditions that have since faded, and FY24-FY26 EPS grew only ~10% a year (₹205 to ₹243) while revenue grew 18% a year. Margins are thin (8-10%) because most of the revenue is metal and base oil passed through, so small changes in spread swing profit. FY26 also carried ₹33 cr of one-off labour-code charges.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Growth funded by suppliers, two QIPs and rising capex',
  blocks: [
    { p: 'Over FY21-FY26 Apar generated ₹3,199 cr of cash from operations, spent ₹2,012 cr on capex and paid ₹656 cr of dividends (Screener). Cash from operations was only 50% of EBITDA in FY26 and negative in FY24 (-₹283 cr): working capital grows with metal prices and export lead times. The gap was bridged by suppliers (LC-backed acceptances, ₹5,014 cr at Mar-2026) and by equity: a ₹1,000 cr QIP at ₹5,264 in Nov-2023 and a ₹2,500 cr QIP at ₹14,805 in Aug-2026. Capex was ₹500-740 cr a year in FY25-FY26 and is guided to ₹1,500 cr in FY27 (cables ₹850 cr, conductors ₹400 cr, oils ₹200 cr). ROE has been ~20% and Screener ROCE 32-51% since FY23 (ROCE excludes acceptances from capital; CARE puts ROCE including acceptances at 18.2% in FY26).' },
    { pair: [
      { type: 'column', title: 'Operating cash flow is lumpy; capex is rising', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 51% in FY23, 32% in FY26 (acceptances excluded)', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 60, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', '1,223', '1,976', '3,199'],
      ['Capex', '434', '1,578', '2,012'],
      ['Dividends paid', '93', '563', '656'],
      ['Equity raised (QIP, Nov-2023)', '–', '~1,000', '~1,000'],
      { hl: true, cells: ['**Supplier acceptances at the end (memo)**', '–', '**5,014 (Mar-26)**', ''] },
    ], source: 'Screener.in cash flow (consolidated); AR FY26 note 28; NSE circular (QIP)' } },
    { callout: '**The capital question:** the business needs more working capital every year it grows and every time metal prices rise. Until now suppliers\' credit (acceptances) carried most of it, at a cost of ₹253 cr of interest in FY26. The Aug-2026 QIP (₹1,875 cr earmarked for working capital, CARE 9-Sep-2026) swaps part of that for equity: cheaper and safer, but it dilutes shareholders by 4.2% at a price below today\'s. Our model holds working capital at the FY26 share of revenue, so the engine shows net debt of ~₹{{F.treasury.0|num}} cr at Mar-2027 before adding the QIP cash (an engine gap we correct in the cross-checks).' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Low borrowings, ₹5,014 cr of acceptances: the real leverage is in trade payables',
  blocks: [
    { p: 'At Mar-2026 Apar had ₹956 cr of borrowings (incl. ₹115 cr of leases) against ₹787 cr of cash and investments on Screener (₹713 cr cash and liquid investments on CARE\'s definition). That looks almost debt-free, but trade payables of ₹6,856 cr include ₹5,014 cr of supplier-finance arrangements (acceptances: imports of aluminium, copper and base oil paid through bank letters of credit; AR FY26 note 28), up from ₹4,080 cr a year earlier; non-fund limits were 88% used in the year to May-2026 (CARE). Working capital was ₹8,520 cr (~37% of revenue, CARE): receivables ₹5,334 cr and inventories ₹4,153 cr. Counting acceptances, CARE\'s gearing was 1.11x and TOL/TNW 1.54x; after the QIP it expects 0.59x and 0.83x for FY27.' },
    { pair: [
      { type: 'line', title: 'Receivables 80-106 days; payables down from 231 to 138 days', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Trade payables (incl. acceptances): ₹3,038 cr (FY21) to ₹6,856 cr (FY26)', unit: 'Trade payables, ₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Trade payables', ref: 'A.payables', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-21', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.6|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings (incl. leases)', '{{A.borrowings.6|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank balances', '{{A.cash.6|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments', '{{A.investments.6|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.6|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.6|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
      ['Inventories', '{{A.inventories.6|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade receivables', '{{A.receivables.6|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}', '{{A.receivables.11|num}}'],
      ['Trade payables incl. acceptances (FY26: ₹5,014 cr acceptances)', '{{A.payables.6|num}}', '{{A.payables.9|num}}', '{{A.payables.10|num}}', '{{A.payables.11|num}}'],
    ], source: SRC.co + '. Acceptances: AR FY26 note 28. The Aug-2026 QIP (₹2,472 cr net) is after these dates.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Desai family 57.8%, mutual funds ~22%, foreign funds 11%',
  blocks: [
    { pair: [
      { type: 'line', title: 'DIIs up from 19% to 23%; FIIs ~9-11%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: ~95,000', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY20–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 100 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'interest', name: 'Interest' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹; FY26 on post-QIP shares)', fmt: 'n2' },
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

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const v = require('./APARINDS.val').sync();
  if (v.changed) console.log('assumptions changed: run node src/model.js APARINDS, then this script again');
  const B = fs.existsSync(path.join(__dirname, 'APARINDS.research.js')) ? require('./APARINDS.research') : null;
  const report = {
    symbol: 'APARINDS', listing: 'NSE: APARINDS · BSE: 532259', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Capital Goods & Electricals',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
