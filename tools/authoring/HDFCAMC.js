// Authoring source for the HDFC AMC (HDFC Asset Management Company) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file + HDFCAMC.partA2.js): chapters built on reported financials (Screener, consolidated; HDFCAMC.patch.js restores
// the reported revenue / other-income split). Part B (HDFCAMC.research.js + part2-6, shared HDFCAMC.ctx.js / ctx1 / ctx2) adds the
// research chapters. Usage: node tools/authoring/HDFCAMC.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'HDFCAMC', 'research');
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('HDFCAMC: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Company filings (AR FY26, quarterly decks), Screener.in (consolidated; treasury income moved from revenue to other income), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit more than doubled in five years (₹1,326 cr FY21 to ₹2,858 cr FY26) as AUM and the equity mix rose; FY27 growth slows to ~11%',
  blocks: [
    { p: 'Read HDFC AMC\'s numbers in two layers. **The fee business**: revenue from operations (management fees, almost all from HDFC Mutual Fund) was ₹4,122 cr in FY26, up 18% on average AUM up 19%. Costs are mostly people, technology and marketing; mutual-fund distributor commissions come out of the schemes\' expense ratio, not out of the company\'s revenue (its own fee and commission expense, ₹8 cr in FY26, is for PMS and AIF distributors; AR FY26 MD&A), so EBITDA margins are ~80%. **Treasury income**: ₹500 cr in FY26 (13% of profit before tax), mostly mark-to-market gains on the company\'s own ~₹9,400 cr of investments in its funds. It swings with markets: ₹11.6 cr in Q4FY26, ₹262.6 cr in Q1FY27. Screener puts the treasury income inside annual revenue; we move it back to other income so revenue and margins mean what the accounts say.' },
    { pair: [
      { type: 'column', title: 'Fee revenue: +18% a year since FY23', unit: 'Revenue from operations, consolidated (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: doubled in five years', unit: 'Net profit, consolidated (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: back near 80% since FY25', unit: 'EBITDA ÷ revenue from operations (%)', x: 'fin.labels', from: 'FY21', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 60, max: 90, source: SRC.co },
      { type: 'column', title: 'Treasury income: large and volatile', unit: 'Other income (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Other income', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** a capital-light annuity on India\'s savings, geared to equity markets. FY24-26 were exceptional years (AUM +25%, +38%, +19%); we expect profit to grow ~11-12% a year in FY27-29E as AUM growth normalises and yields drift down. EPS ₹{{F.eps.0|n2}} in FY27E (+{{F.epsGrowth.0|pct}}), then +{{F.epsGrowth.1|pct}} and +{{F.epsGrowth.2|pct}}.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: 'Pays out ~80% of profit and still earns a 33% ROE',
  blocks: [
    { p: 'HDFC AMC needs almost no capital: fixed assets are ₹273 cr (mostly leased offices) and there is no debt. Cash from operations was ₹2,528 cr in FY26 against net profit of ₹2,858 cr (the gap is mostly the treasury gains, which are not cash until sold). It pays out most of its profit: ₹54 a share for FY26, 81% of EPS (78% in FY25, 77% in FY24). What it keeps goes into its own funds, partly by rule (SEBI requires AMCs to invest in their own schemes). ROE was 33% in FY26 even with ~₹9,400 cr of investments that earn ~6%; on the fee business alone, returns are far higher. We assume an 80% payout, so the investment book grows only slowly ({{F.treasury.0|num}} cr at Mar-27E).' },
    { pair: [
      { type: 'column', title: 'Cash from operations and dividends', unit: '₹ crore (Screener)', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'ROE: 33%, rising with the payout', unit: 'Net profit ÷ average net worth (%)', x: 'fin.labels', from: 'FY21', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', highlight: 'FY26', source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**The capital question.** About ₹9,400 cr of investments (₹220 a share, ~10% of the market value) sit on the balance sheet. Part is required by regulation (skin in the game) and part is a cushion. A special dividend or buyback would lift the ROE further; the company has not proposed one.' },
  ],
};

module.exports = { financials, capital, RD, SRC };
Object.assign(module.exports, require('./HDFCAMC.partA2'));

if (require.main === module) {
  const P = module.exports;
  const B = fs.existsSync(path.join(__dirname, 'HDFCAMC.research.js')) ? require('./HDFCAMC.research') : null;
  const parts = { financials: P.financials, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const report = {
    symbol: 'HDFCAMC', listing: 'NSE: HDFCAMC · BSE: 541729', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financial services',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : Object.values(parts),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/Rs ?(?=\d)/g, '₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
