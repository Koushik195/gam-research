// Authoring source for the Hindustan Aeronautics (HAL) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated).
// Part B (HAL.research.js + part2-6, shared HAL.ctx.js / ctx2.js) adds the research chapters.
// HAL.val.js first writes the derived multiples into assumptions.json. Usage: node tools/authoring/HAL.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'HAL', 'research');
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('HAL: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar 20(1[6-9]|2[0-6])$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Ten years of 7% growth, a margin that doubled, and interest income that now makes a quarter of profit',
  blocks: [
    { p: 'HAL\'s revenue grew from ₹16,758 cr in FY16 to ₹33,089 cr in FY26, about 7% a year. Growth was slow because the big new-aircraft programmes of the last decade (Su-30MKI, the first Tejas jets, ALH) had mostly been delivered, and the next wave (Tejas Mk1A, LCH Prachand, HTT-40) was signed only in 2021-2025. Profit grew much faster, from ₹2,004 cr to ₹9,116 cr (about 16% a year), for two reasons. First, the EBITDA margin (before other income) rose from 15% to 30-32% as repair and overhaul, which earns more than new-build, became ~70% of revenue, and as manpower cost fell from ~20% to ~18% of revenue. Second, other income rose from ₹365 cr in FY21 to ₹3,743 cr in FY26 as customer advances piled up as cash: in FY26 interest on deposits alone was ₹2,968 cr, a quarter of pre-tax profit.' },
    { pair: [
      { type: 'column', title: 'Revenue: about 7% a year for a decade', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin doubled, from 15% to 30%', unit: 'EBITDA margin, excl. other income (%)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 10, max: 35, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: four and a half times FY16', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Other income: ₹365 cr (FY21) to ₹3,743 cr (FY26)', unit: 'Other income (₹ crore)', x: 'A.labels', from: 'FY16', series: [{ name: 'Other income', ref: 'A.otherIncome', fmt: 'num' }], labels: 'all', source: 'Screener.in (includes share of JV profit); AR FY26 note 37: interest on deposits ₹2,968 cr' },
    ] },
    { callout: '**Our view:** HAL\'s profit growth since FY21 was margin and interest income, not volume. Both are now near their limits: management guides a 30-31% margin while manufacturing (lower margin than repair work) rises from 28% to ~50% of revenue, and interest income depends on deposit rates and on customers continuing to pay ahead of delivery. FY27-29 growth has to come from deliveries: Tejas Mk1A, HTT-40, LCH Prachand and engines.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Customers fund the business: ₹43,500 cr of free cash in twelve years, a third paid out',
  blocks: [
    { p: 'HAL needs little capital of its own. Over FY15-26 it generated ₹59,713 cr of operating cash and spent ₹16,204 cr on capex (₹1,300-2,550 cr a year), leaving ₹43,509 cr of free cash flow, of which ₹16,408 cr went in dividends; the rest is in the bank. The pattern is lumpy: operating cash was negative in FY17-19, when the government paid late and HAL borrowed up to ₹5,886 cr, then ₹15,263 cr in FY21 when arrears were cleared. Capex is rising: ₹2,465 cr in FY26 (AR), and management plans ~₹12,000 cr by 2030 for Tejas Mk2, GE F414 engine production, the IMRH helicopter engine and SSLV rockets. ROE was 24% in FY26 (Screener), lower than 29% in FY22/FY24 only because the cash pile keeps growing.' },
    { pair: [
      { type: 'column', title: 'Operating cash swings with government payments', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE above 30% since FY22', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 45, source: 'Screener.in' },
    ] },
    { callout: '**The capital question:** dividends follow the government\'s rule for state-owned companies (at least 30% of profit or 4% of net worth), so roughly two-thirds of profit stays in the company, and most of that becomes bank deposits. We forecast a 33% payout. A higher payout or a special dividend would help minority shareholders; a large self-funded programme (engines, AMCA-related capacity) would use the cash instead. Neither is announced.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: '₹46,197 cr of cash, but ₹73,936 cr of customer money: the balance sheet runs on advances',
  blocks: [
    { p: 'At Mar-2026 HAL had no debt and ₹46,197 cr of cash and bank deposits (₹3,768 cr of cash and short deposits plus ₹42,429 cr of 3-12 month term deposits; AR notes 16-17), about ₹690 a share. It also owed customers ₹73,936 cr in contract liabilities: advances and milestone payments received for aircraft not yet delivered (₹44,689 cr non-current, ₹29,247 cr current), up from ₹52,219 cr a year earlier as the LCH, Su-30 and Tejas Mk1A orders paid their first instalments. Against those advances HAL holds ₹32,831 cr of inventory, most of it work in progress (₹10,027 cr was added in FY26 alone; ~₹8,100 cr is Tejas Mk1A airframes waiting for engines), and ₹19,130 cr of contract assets (work done but not yet billed). Operating working capital is therefore negative: −₹17,610 cr, or −53% of revenue.' },
    { pair: [
      { type: 'column', title: 'Cash and bank: ₹7,177 cr (FY21) to ₹46,197 cr (FY26)', unit: 'Cash and bank balances (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash', ref: 'A.cash', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Inventory and liabilities both jumped in FY25-26', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Inventories', ref: 'A.inventories', fmt: 'num' }, { name: 'Other liabilities (mainly customer advances)', ref: 'A.otherLiab', fmt: 'num' }], labels: 'last', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings (incl. leases)', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank deposits', '{{A.cash.8|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Inventories (incl. work in progress)', '{{A.inventories.8|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade receivables', '{{A.receivables.8|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}', '{{A.receivables.11|num}}'],
      ['Other liabilities (customer advances, provisions, payables)', '{{A.otherLiab.8|num}}', '{{A.otherLiab.9|num}}', '{{A.otherLiab.10|num}}', '{{A.otherLiab.11|num}}'],
    ], source: SRC.co + '. AR FY26: contract liabilities ₹73,936 cr (₹52,219 cr at Mar-25); contract assets ₹19,130 cr; provisions for liquidated damages ₹1,814 cr and warranty ₹1,435 cr.' } },
    { callout: '**What the cash is worth:** the cash is real and earns interest, but it is not free. It exists because the armed forces pay ahead of delivery; as Tejas Mk1A, LCH and Su-30 jets are delivered, advances are used up and inventory turns into revenue. Our model holds working capital at FY26\'s −53% of revenue, so new orders keep funding growth. If advances on new orders slowed, cash would stop growing and interest income with it. We count the cash in the valuation (as the street does), but note that roughly a fifth of FY26 profit came from it.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the government at 71.64%, Indian funds now ahead of foreign funds',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds sold, Indian institutions bought', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Government stake unchanged at 71.64% since 2023', unit: 'Promoter (Government of India) holding (%)', x: 'SH.periods', series: [{ name: 'Government of India', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 50, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 12 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (excl. other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 40 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (excl. other income)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  require('./HAL.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'HAL.research.js')) ? require('./HAL.research') : null;
  const report = {
    symbol: 'HAL', listing: 'NSE: HAL · BSE: 541154', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Defence & Aerospace',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
