// Authoring source for the Happy Forgings initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated = standalone in substance; FY18-20
// standalone columns). Part B (HAPPYFORGE.research.js + part2-6, shared HAPPYFORGE.ctx.js) adds the research chapters.
// Before writing, the build and the derived multiples are synced into assumptions.json (HAPPYFORGE.ctx.js).
// Usage: node tools/authoring/HAPPYFORGE.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'HAPPYFORGE', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/HAPPYFORGE.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('HAPPYFORGE: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar \d{4}/.test(p) && `${p.slice(4, 8)}-05-30` <= '2026-09-30');
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated; FY18-20 standalone), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue 2.6x and profit 3.5x in five years, with margins rising every year since FY22',
  blocks: [
    { p: 'Revenue rose from ₹585 cr in FY21 to ₹1,546 cr in FY26 (21% a year): volumes 1.8x (35,534 to 63,105 tonnes) and realisation per kg 1.5x (₹165 to ₹245) as the mix moved to fully machined parts (73% to 89% of sales). EBITDA rose 3x and net profit 3.5x (₹86 cr to ₹302 cr). Growth was uneven: +47% and +39% in FY22-23 (truck and tractor upcycle), then only +4% in FY25 and +10% in FY26 as export CV and farm markets fell, before +27% in Q1FY27.' },
    { pair: [
      { type: 'column', title: 'Revenue: three slow years (FY24-26) after the FY22-23 upcycle', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY18', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit rose every year after FY20', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY18', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 27% in FY21-22, 30.4% in FY26', unit: 'EBITDA margin (%), Screener basis', x: 'fin.labels', from: 'FY18', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 20, max: 35, source: SRC.co },
      { type: 'line', title: 'ROCE: 26% in FY23, 18% in FY26 as capacity ran ahead of demand', unit: 'Return on capital employed (%), Screener basis', x: RL, from: 'FY21', series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 35, source: 'Screener.in' },
    ] },
    { callout: '**Our view:** the margin record is the best in Indian auto components (gross margin ~60%, EBITDA ~30%) and it held through two years of weak export markets. Returns are the weak spot: forging utilisation has been 57-59% for three years while ₹1,000 cr+ went into presses and machining, and the IPO cash sits in the balance sheet, so ROE fell from 23.5% (FY23) to 15.2% (FY26).' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Self-funded growth: ₹1,393 cr of capex in FY21-26 against ₹1,277 cr of operating cash flow',
  blocks: [
    { p: 'Happy Forgings has funded its build-out mostly from its own cash. Over FY21-FY26 operating cash flow was ₹1,277 cr (64% of EBITDA) and capex ₹1,393 cr; forging capacity went from 67,000 to 1,48,000 tonnes and machining from 29,500 to 68,000 tonnes. The IPO\'s ₹400 cr of fresh money (Dec-2023) is still largely in liquid assets (~₹421 cr at Mar-2026). FY26 was the best year for cash: operating cash flow ₹445 cr (94% of EBITDA) as working capital was released. The next round is bigger: ₹450-500 cr in FY27 and ~₹800 cr over FY27-28, including the ~₹650 cr heavy-forging line and a ₹170 cr captive solar plant.' },
    { pair: [
      { type: 'column', title: 'Operating cash flow vs capex', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Working capital: receivables 93-110 days; Screener inventory days ~134 (on materials cost)', unit: 'Days', x: RL, from: 'FY21', series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Capacity built and how much of it is used', head: ['', 'FY21', 'FY23', 'FY25', 'FY26', 'Jun-26'], rows: [
      ['Forging capacity (tonnes a year)', '67,000', '1,07,000', '1,27,000', '1,48,000', '1,52,000'],
      ['  utilisation', '60%', '63%', '57%', '59%', '59%'],
      ['Machining capacity (tonnes a year)', '29,500', '46,100', '57,000', '68,000', '75,200'],
      ['  utilisation', '71%', '79%', '83%', '82%', '78%'],
      ['Finished-goods volume (tonnes)', '35,534', '50,656', '56,906', '63,105', '17,793 (Q1)'],
    ], source: 'Q1FY27 investor presentation (capacity at period end; utilisation on average available capacity)' } },
    { callout: '**The capital question:** forging presses are bought in big steps and run part-empty for years; Happy Forgings has done this before and margins held. The test now is the heavy line: parts of up to 3 tonnes (today ~250 kg) at ₹700-800 per kg for gensets, data-centre engines, wind and mining, with revenue from FY28. Until it fills, depreciation rises faster than revenue and ROCE stays below its FY21-23 levels.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net cash ~₹90 cr at Mar-2026; AA/Stable ratings',
  blocks: [
    { p: 'At Mar-2026 the company held ~₹421 cr of liquid assets (cash ₹53 cr, mutual funds ₹237 cr and ~₹131 cr of deposits) against ₹330 cr of borrowings, almost all short-term export credit: net cash ~₹91 cr (net debt/EBITDA −0.19x on the company\'s measure). Net worth was ₹2,128 cr. CRISIL and ICRA rate it AA/Stable (company presentation). Our model keeps the deposits in treasury (otherTreasury) so net cash matches the company\'s figure.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.4|num}}', '{{A.netWorth.6|num}}', '{{A.netWorth.7|num}}', '{{A.netWorth.8|num}}'],
      ['Borrowings', '{{A.borrowings.4|num}}', '{{A.borrowings.6|num}}', '{{A.borrowings.7|num}}', '{{A.borrowings.8|num}}'],
      ['Cash and investments (Screener; excl. ~₹131 cr of deposits at Mar-26)', '{{A.cashAndInvestments.4|num}}', '{{A.cashAndInvestments.6|num}}', '{{A.cashAndInvestments.7|num}}', '{{A.cashAndInvestments.8|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.4|num}}', '{{A.fixedAssets.6|num}}', '{{A.fixedAssets.7|num}}', '{{A.fixedAssets.8|num}}'],
      ['Capital work in progress', '{{A.cwip.4|num}}', '{{A.cwip.6|num}}', '{{A.cwip.7|num}}', '{{A.cwip.8|num}}'],
      ['Inventories', '{{A.inventories.4|num}}', '{{A.inventories.6|num}}', '{{A.inventories.7|num}}', '{{A.inventories.8|num}}'],
      ['Trade receivables', '{{A.receivables.4|num}}', '{{A.receivables.6|num}}', '{{A.receivables.7|num}}', '{{A.receivables.8|num}}'],
      ['Trade payables', '{{A.payables.4|num}}', '{{A.payables.6|num}}', '{{A.payables.7|num}}', '{{A.payables.8|num}}'],
    ], source: SRC.co + '. Mar-24 includes the IPO\'s ₹400 cr of fresh money (Dec-2023).' } },
    { pair: [
      { type: 'column', title: 'Borrowings: short-term export credit, not growth debt', unit: 'Borrowings (₹ crore)', x: 'A.labels', from: 'FY18', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Debt to equity: 1.6x in FY18, 0.16x now', unit: 'Gross debt ÷ net worth (x)', x: 'A.labels', from: 'FY18', series: [{ name: 'Debt / equity', ref: 'A.debtEquity', fmt: 'x' }], labels: 'all', source: SRC.co },
    ] },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Garg family at 78.5%, Indian funds ~15.5%, free float ~22%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions ~16-17% since the IPO; foreign funds ~2%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters 78.5%: above the 75% public-float limit', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 70, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY18–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income' },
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
  { const X = require('./HAPPYFORGE.ctx'); if (X.syncBuild() | X.syncMultiples()) { console.log('assumptions.json changed: run node src/model.js HAPPYFORGE and this script again.'); process.exit(1); } X.assertBuild(); X.assertOi(); }
  const B = fs.existsSync(path.join(__dirname, 'HAPPYFORGE.research.js')) ? require('./HAPPYFORGE.research') : null;
  const report = {
    symbol: 'HAPPYFORGE', listing: 'NSE: HAPPYFORGE · BSE: 544057', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Auto Components',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
