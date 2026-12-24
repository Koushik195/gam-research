// Authoring source for the Choice International initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file + CHOICEIN.partA2.js): chapters built on reported financials (Screener, consolidated; net profit = profit to
// Choice's owners; per-share figures on the 22.3 cr shares in issue on 30-Sep-2026, see CHOICEIN.patch.js). Part B
// (CHOICEIN.research.js + part2-6, shared CHOICEIN.ctx.js / ctx1 / ctx2) adds the research chapters.
// Usage: node src/model.js CHOICEIN, node tools/authoring/CHOICEIN.js, node src/model.js CHOICEIN
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'CHOICEIN', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/CHOICEIN.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('CHOICEIN: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const M = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'CHOICEIN.json'), 'utf8'));
const iA = M.annual.labels.indexOf('FY21'), FINX = [...M.annual.labels.slice(iA), ...M.forecast.F.years], FINV = [...M.annual.interest.slice(iA), ...M.forecast.F.interest].map(Math.round); // fin.interest does not exist
const SRC = { co: 'Company filings (AR FY26, Q4FY26 and Q1FY27 decks), Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue six times FY21, profit to owners thirteen times; then three flat quarters',
  blocks: [
    { p: 'Choice\'s numbers tell one story: fast growth from a small base. **FY21-24:** revenue rose from ₹176 cr to ₹756 cr and profit to Choice\'s owners from ₹17 cr to ₹131 cr, as the retail broking boom, government consulting mandates and a young NBFC all scaled at once. **FY25-26:** growth slowed to 22-23% a year (revenue ₹1,137 cr in FY26) but profit to owners still rose 20% and 39% (₹218 cr) as the EBITDA margin climbed from 30% to 37%. **Q3FY26-Q1FY27:** revenue has sat at ₹303-310 cr a quarter and profit at ₹55-60 cr; management says growth resumes from H2FY27 when NH Investment & Securities\' ₹900 cr reaches the broking arm. **Finance cost** rose from ₹15 cr (FY21) to ₹89 cr (FY26) because the NBFC and margin-funding books are funded partly with borrowings.' },
    { pair: [
      { type: 'column', title: 'Revenue: six times FY21 by FY26', unit: 'Revenue from operations, consolidated (₹ crore); FY27-29E GAM', x: 'fin.labels', from: 'FY21', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Profit to owners: ₹17 cr to ₹218 cr in five years', unit: 'Net profit attributable to Choice\'s shareholders (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', highlight: 'FY26', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 23% in FY21, 37% in FY26', unit: 'EBITDA ÷ revenue from operations (%), Screener basis', x: 'fin.labels', from: 'FY21', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 50, source: SRC.co },
      { type: 'column', title: 'Finance cost: six times FY21, as the loan books grew', unit: 'Finance cost (₹ crore); FY27-29E GAM', x: FINX, series: [{ name: 'Finance cost', values: FINV, fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** a fast-growing small group whose profit to shareholders will grow more slowly than its revenue for two years, because outside holders now own more of the subsidiaries. We expect revenue +{{F.salesGrowth.0|pct}} in FY27E and +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} after; EPS ₹{{F.eps.0|n2}} in FY27E (+{{F.epsGrowth.0|pct}}), then +{{F.epsGrowth.1|pct}} and +{{F.epsGrowth.2|pct}}.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: 'ROE 16% in FY26: equity from warrants grew faster than profit; no dividend; capital goes into loan books',
  blocks: [
    { p: 'Choice needs little fixed capital (fixed assets ₹373 cr at Mar-2026, mostly offices and technology) but a lot of working capital: the NBFC\'s loans (₹800 cr at Mar-2026), the **margin trading book** (₹292 cr, +37% in FY26), exchange margins and receivables from government clients (₹437 cr, 140 debtor days). It funds them with equity and borrowings (₹908 cr). Equity came mainly from **warrants**: 2.31 cr warrants at ₹300 were converted in FY26 (₹694 cr in total, ₹520 cr received in the year), taking shares from 19.97 cr to 22.28 cr. So net worth rose from ₹1,028 cr to ₹1,672 cr in FY26 while profit rose 39%, and **ROE slipped from 24% in FY24 to 16% in FY26**. No dividend has been paid since FY17. Reported cash from operations has been negative in FY24-26 (−₹153 cr, −₹294 cr, −₹267 cr) because loan growth runs through it.' },
    { pair: [
      { type: 'column', title: 'ROE: 24% in FY24, 16% in FY26', unit: 'Net profit to owners ÷ average net worth (%)', x: 'fin.labels', from: 'FY21', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', highlight: 'FY26', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Net worth: three times FY23 by FY26', unit: 'Net worth to owners at 31 March (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Net worth', ref: 'fin.netWorth', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**The capital question.** The next ₹900 cr comes from NH Investment & Securities into the broking subsidiary, not into Choice: it buys about 32% of that subsidiary (our arithmetic). It funds margin loans that earn mid-teens yields, but Choice\'s shareholders keep only ~61% of the broking arm\'s profit afterwards. Our ROE is {{F.roe.0|pct}} in FY27E and {{F.roe.2|pct}} in FY29E; the gain from selling the stake above book goes to equity, which our model does not capture (see the balance-sheet chapter).' },
  ],
};

module.exports = { financials, capital, RD, SRC };
Object.assign(module.exports, require('./CHOICEIN.partA2'));

if (require.main === module) {
  const P = module.exports;
  const B = fs.existsSync(path.join(__dirname, 'CHOICEIN.research.js')) ? require('./CHOICEIN.research') : null;
  const parts = { financials: P.financials, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const report = {
    symbol: 'CHOICEIN', listing: 'NSE: CHOICEIN · BSE: 531358', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financial services',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : Object.values(parts),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/Rs ?(?=\d)/g, '₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
