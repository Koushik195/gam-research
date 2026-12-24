// Authoring source for the Finolex Cables initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, STANDALONE: the street's basis; Finolex Industries is
// valued as a separate SOTP part). Part B (FINCABLES.research.js + part2-6, shared FINCABLES.ctx.js / ctx2.js).
// FINCABLES.sotp.js first writes the SOTP-implied multiple of standalone Sep-28E EPS into assumptions.json.
// Usage: node tools/authoring/FINCABLES.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'FINCABLES', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/FINCABLES.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('FINCABLES: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR =JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const keepR = SCR.periods.map(p => /^Mar \d{4}$/.test(p) && +p.slice(4) >= 2020 && +p.slice(4) <= 2026);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (standalone), GAM Research' };
const F26 = C.fy26, INV = F26.investments;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 2.3x since FY21, but the margin fell from 13% to 10% and EPS lagged',
  blocks: [
    { p: 'Standalone revenue rose from ₹2,768 cr in FY21 to ₹6,321 cr in FY26, about 18% a year, most of it electrical cables and copper prices. The EBITDA margin on Screener\'s definition (before other income) slid from 12.8% (FY21) to 11.0-11.6% (FY22-FY24) and 9.7-10.0% (FY25-FY26) as house-wire competition sharpened, optical-fibre prices collapsed and FMEG stayed sub-scale. It jumped to 12.3% in Q1FY27 as revenue rose 44% on copper and volume. Net profit rose from ₹283 cr (FY21) to ₹623 cr (FY26), EPS from ₹18.5 to ₹40.7, about 17% a year. Other income (treasury yield and the Finolex Industries dividend) was 29% of pre-tax profit in FY26: a large share of what the market calls "earnings" is not the cable business.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹2,768 cr in FY21, ₹6,321 cr in FY26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 12.8% (FY21) to 10.0% (FY26)', unit: 'EBITDA margin before other income (%)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 6, max: 16, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: ₹283 cr (FY21) to ₹623 cr (FY26)', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Other income: 20-35% of pre-tax profit every year', unit: 'Other income, % of profit before tax', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Share of PBT', ref: 'fin.otherIncomeShare', fmt: 'pct0' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** a steady compounder whose operating margin has been drifting down, not up, while peers scaled. FY26 and Q1FY27 show volume finally returning in electrical cables and copper lifting revenue; the forecast question is whether the 12% Q1 margin holds once copper stops rising and UltraTech and Adani push into house wires. We forecast revenue growth of {{F.salesGrowth.0|pct}} / {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}} and an EBITDA margin of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Capital allocation: cash piles up; ROE stuck at 12-15% because half the equity is a treasury',
  blocks: [
    { p: `Over FY21-FY26 Finolex Cables generated ₹1,776 cr of cash from operations, spent ₹762 cr on capex and paid ₹611 cr of dividends (Screener, standalone); the rest went into the investment book, which rose from ₹937 cr to ₹2,858 cr. Capex stepped up from ₹31-67 cr a year (FY21-FY23) to ₹219-236 cr in FY24-FY25 (optical-fibre preform, electron-beam cables, solar cables) and ₹154 cr in FY26. ${C.capex.guidance} ROE was 10-15% throughout (12.8% in FY26) although the cable business itself earns far more: core ROCE excluding cash and investments was 27% in FY26 (Screener basis). The low ROE is the cost of keeping ~₹2,700 cr in liquid investments and the Finolex Industries stake on the balance sheet.` },
    { pair: [
      { type: 'column', title: 'Operating cash flow covered capex in five of six years', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROE 10-15% vs core ROCE 16-35%', unit: '%', x: 'A.labels', from: 'FY20', series: [{ name: 'ROE', ref: 'A.roe', fmt: 'pct0' }, { name: 'Core ROCE (ex cash and investments)', ref: 'A.coreRoce', fmt: 'pct0' }], labels: 'last', source: 'Screener.in; GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash came from and went (₹ crore, standalone)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', '943', '833', '1,776'],
      ['Capex', '153', '609', '762'],
      ['Dividends paid', '260', '351', '611'],
      { hl: true, cells: ['**Operating cash after capex and dividends**', '**530**', '**−127**', '**403**'] },
      ['Memo: investments at the end', '1,713 (Mar-23)', '2,858 (Mar-26)', ''],
      ['Memo: borrowings at the end', '14 (Mar-23)', '19 (Mar-26)', ''],
    ], source: 'Screener.in cash flow and balance sheet (standalone). Investments also grow with mark-to-market gains and treasury income.' } },
    { callout: '**The capital question:** the business funds itself and still adds cash; the open question is what the cash is for. Management has not set out a use (no buyback, no large acquisition) beyond capex and a rising dividend (₹9 a share in FY26, 22% of EPS). As long as ~40% of the balance sheet earns 6-7% pre-tax, ROE stays in the low teens, and that is one reason the stock trades below its peers.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Balance sheet: debt-free with ~₹2,900 cr of investments; working capital rose with copper in FY26',
  blocks: [
    { p: `At Mar-2026 Finolex Cables had ₹${n(F26.borrowings)} cr of borrowings (leases) against ₹${n(A26('cash'))} cr of cash and ₹2,858 cr of investments (standalone). ${INV.text} Inventory rose from ₹717 cr to ₹1,023 cr in FY26 and receivables from ₹243 cr to ₹370 cr as copper prices and volumes rose; operating cash flow fell to ₹49 cr. ${F26.rating}` },
    { pair: [
      { type: 'line', title: 'Inventory 73 days, receivables 21 days at FY26', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in (standalone)' },
      { type: 'column', title: 'Cash and investments: ₹991 cr (FY21) to ₹3,026 cr (FY26)', unit: 'Cash + investments, ₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash and investments', ref: 'A.cashAndInvestments', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, standalone)', head: ['', 'Mar-21', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.6|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings (leases)', '{{A.borrowings.6|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank balances', '{{A.cash.6|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments (incl. Finolex Industries at cost)', '{{A.investments.6|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.6|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Inventories', '{{A.inventories.6|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade receivables', '{{A.receivables.6|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}', '{{A.receivables.11|num}}'],
      ['Trade payables', '{{A.payables.6|num}}', '{{A.payables.9|num}}', '{{A.payables.10|num}}', '{{A.payables.11|num}}'],
    ], source: SRC.co + '. Investments: ' + INV.src } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: promoters 35.9% (incl. Finolex Industries); funds ~26%',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs 11.1% to 9.7%; DIIs 15.9% to 16.7% since Dec-2023', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 1.25 lakh to 1.84 lakh', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (standalone)',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 100 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'interest', name: 'Interest' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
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
function n(v) { return Math.round(v).toLocaleString('en-IN'); }
function A26(k) { const M = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'FINCABLES.json'), 'utf8')); return M.annual[k].at(-1); }

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const v = require('./FINCABLES.sotp').syncSotp();
  if (v.changed) console.log('assumptions changed: run node src/model.js FINCABLES, then this script again');
  const B = fs.existsSync(path.join(__dirname, 'FINCABLES.research.js')) ? require('./FINCABLES.research') : null;
  const report = {
    symbol: 'FINCABLES', listing: 'NSE: FINCABLES · BSE: 500144', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer Durables & Electricals',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
