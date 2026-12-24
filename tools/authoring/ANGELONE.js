// Authoring source for the Angel One initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file + ANGELONE.partA2.js): chapters built on reported financials (Screener, consolidated, split-adjusted for the
// 1:10 split of Feb-2026). Part B (ANGELONE.research.js + part2-6, shared ANGELONE.ctx.js / ctx1 / ctx2) adds the research chapters.
// Usage: node src/model.js ANGELONE, node tools/authoring/ANGELONE.js, node src/model.js ANGELONE
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'ANGELONE', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/ANGELONE.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('ANGELONE: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const M = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'ANGELONE.json'), 'utf8'));
const iA = M.annual.labels.indexOf('FY21'), FINX = [...M.annual.labels.slice(iA), ...M.forecast.F.years], FINV = [...M.annual.interest.slice(iA), ...M.forecast.F.interest].map(Math.round); // fin.interest does not exist
const SRC = { co: 'Company filings (Q4FY26 and Q1FY27 decks), Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue four times FY21 by FY24, then two flat years as SEBI\'s F&O rules bit; profit peaked in FY25',
  blocks: [
    { p: 'Angel One\'s numbers fall into three periods. **FY21-24: the boom.** Cheap smartphones, flat ₹20 brokerage and the retail rush into index options took revenue from ₹1,289 cr to ₹4,272 cr and profit from ₹297 cr to ₹1,126 cr; EBITDA margin peaked at 43% in FY23. **FY25: the turn.** Revenue still rose 23% to ₹5,239 cr, but SEBI\'s index-derivative rules (first phase 20-Nov-2024) and the end of exchange-fee rebates cut F&O orders in H2, and profit grew only 4%. **FY26: the reset.** Revenue fell 2% to ₹5,138 cr, profit 22% to ₹915 cr, as F&O broking fell 13% and the company kept spending on acquisition, the IPL and new businesses (wealth, AMC). Interest on the client funding book cushioned the fall: it rose from ₹1,341 cr to ₹1,632 cr, 32% of revenue. **Finance cost** rose from ₹42 cr (FY21) to ₹438 cr (FY26) because that book is funded partly with borrowings.' },
    { pair: [
      { type: 'column', title: 'Revenue: flat for two years after the F&O rules', unit: 'Revenue from operations, consolidated (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit peaked at ₹1,172 cr in FY25', unit: 'Net profit, consolidated (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', highlight: 'FY26', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 43% in FY23, 35% in FY26', unit: 'EBITDA ÷ revenue from operations (%), Screener basis', x: 'fin.labels', from: 'FY21', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 50, source: SRC.co },
      { type: 'column', title: 'Finance cost: ten times FY21, as the funding book grew', unit: 'Finance cost (₹ crore); FY27-29E GAM', x: FINX, series: [{ name: 'Finance cost', values: FINV, fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** a cyclical, regulation-sensitive volume business with a growing interest-income cushion. We expect revenue +{{F.salesGrowth.0|pct}} in FY27E (orders fell after Q1; the funding book rose) and +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} after; EPS ₹{{F.eps.0|n2}} in FY27E (+{{F.epsGrowth.0|pct}}), then +{{F.epsGrowth.1|pct}} and +{{F.epsGrowth.2|pct}}.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: 'ROE fell from 47% (FY23) to 16% (FY26): a ₹1,500 cr QIP and lower profit; capital now goes into the client book',
  blocks: [
    { p: 'A broker needs little fixed capital (fixed assets ₹505 cr at Mar-2026) but a lot of working capital: margins deposited with the exchanges and, above all, the **client funding book** (margin trading loans and debit balances: ₹5,449 cr at Mar-2026, ₹7,153 cr at Jun-2026). Angel One raised ₹1,500 cr through a QIP in FY25 (Screener: ₹1,511 cr of share proceeds) and borrows the rest (₹7,879 cr at Mar-2026, ₹6,364 cr at Jun-2026). So equity rose from ₹3,039 cr (FY24) to ₹6,118 cr (FY26) while profit fell, and **ROE dropped from 47% in FY23 to 16% in FY26**. Dividends take about 35% of profit (FY26; a first FY27 interim of Re1 a share). Reported cash from operations is meaningless for shareholders: it swings with clients\' money and the funding book (−₹4,142 cr in FY26).' },
    { pair: [
      { type: 'column', title: 'ROE: 47% in FY23, 16% in FY26', unit: 'Net profit ÷ average net worth (%)', x: 'fin.labels', from: 'FY21', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', highlight: 'FY26', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Net worth doubled in two years', unit: 'Net worth at 31 March (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Net worth', ref: 'fin.netWorth', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**The capital question.** Each ₹100 cr of extra funding book earns ~₹18-20 cr of interest a year (MTF rates are in the high teens) against ~₹8-9 cr of funding cost (our reading of FY26: interest income ₹1,632 cr incl. FD interest, finance cost ₹437 cr). That is a good use of capital while markets are calm; it is also leverage on the stock market. ROE recovers to {{F.roe.2|pct}} by FY29E in our forecasts.' },
  ],
};

module.exports = { financials, capital, RD, SRC };
Object.assign(module.exports, require('./ANGELONE.partA2'));

if (require.main === module) {
  const P = module.exports;
  const B = fs.existsSync(path.join(__dirname, 'ANGELONE.research.js')) ? require('./ANGELONE.research') : null;
  const parts = { financials: P.financials, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const report = {
    symbol: 'ANGELONE', listing: 'NSE: ANGELONE · BSE: 543235', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financial services',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : Object.values(parts),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/Rs ?(?=\d)/g, '₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
