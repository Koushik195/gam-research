// Authoring source for the Nippon Life India Asset Management (NAM-INDIA) initiating-coverage report (as of 30-Sep-2026, Q1FY27
// basis). Part A (this file + NAM-INDIA.partA2.js): chapters built on reported financials (Screener, consolidated; NAM-INDIA.patch.js
// restores the reported revenue / other-income split). Part B (NAM-INDIA.research.js + part2-6, shared NAM-INDIA.ctx.js / ctx1 / ctx2)
// adds the research chapters. Usage: node tools/authoring/NAM-INDIA.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'NAM-INDIA', 'research');
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('NAM-INDIA: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Company filings (AR FY26, quarterly decks), Screener.in (consolidated; treasury income moved from revenue to other income), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit more than doubled in five years (₹680 cr FY21 to ₹1,529 cr FY26) as average AUM grew ~3.3x; we expect ~11% a year from here',
  blocks: [
    { p: 'Read Nippon Life India AMC\'s numbers in two layers. **The fee business**: revenue from operations (management fees from Nippon India Mutual Fund, plus ~₹29 cr of PMS and advisory fees) was ₹2,709 cr in FY26, up 21% on average mutual-fund AUM up 25% (the yield fell from 41.3 to 40.2 bps). Costs are people (₹505 cr incl. ₹43 cr of ESOP charge), technology, marketing and a ₹78 cr fee and commission line; mutual-fund distributor commissions come out of the schemes\' expense ratio, not the company\'s revenue, so the EBITDA margin was 66% in FY26, up from 53% in FY21. **Treasury income**: ₹224 cr in FY26 (11% of profit before tax), mostly mark-to-market gains on the company\'s own ~₹4,050 cr of investments in its funds. It swings with markets: −₹33.5 cr in Q4FY26, +₹170.2 cr in Q1FY27. Screener puts the treasury income inside annual revenue; we move it back to other income so revenue and margins mean what the accounts say.' },
    { pair: [
      { type: 'column', title: 'Fee revenue: +26% a year since FY23', unit: 'Revenue from operations, consolidated (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: 2.2x in five years', unit: 'Net profit, consolidated (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 53% to 66% in five years', unit: 'EBITDA ÷ revenue from operations (%)', x: 'fin.labels', from: 'FY21', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 40, max: 75, source: SRC.co },
      { type: 'column', title: 'Treasury income: large and volatile', unit: 'Other income (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Other income', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** a capital-light annuity on India\'s savings, with more operating leverage left than the leader had: its margin is ~14 points below HDFC AMC\'s. FY24-26 were exceptional years (average AUM +29%, +46%, +25%); we expect profit to grow ~11% a year in FY27-29E as AUM growth normalises, yields fall 1-2 bps a year and costs grow at the guided 18-20%. EPS ₹{{F.eps.0|n2}} in FY27E (+{{F.epsGrowth.0|pct}}), then +{{F.epsGrowth.1|pct}} and +{{F.epsGrowth.2|pct}}.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: 'Pays out ~90% of profit and earns a 34% ROE',
  blocks: [
    { p: 'Nippon Life India AMC needs little capital: fixed assets are ₹916 cr, most of it the new corporate office bought in FY25 (a ₹517 cr building; AR FY26 fixed-asset note), and borrowings are only lease liabilities (₹75 cr). Cash from operations was ₹1,466 cr in FY26 against net profit of ₹1,529 cr (the gap is mostly treasury gains, which are not cash until sold). It pays out almost all of its profit: ₹21.5 a share for FY26 (₹9 interim, ₹12.5 final), 90% of EPS (89% in FY25, 94% in FY24). What it keeps goes into its own funds, partly by rule (SEBI requires AMCs to invest in their own schemes). ROE was 34% in FY26 even with ~₹4,050 cr of investments that earn 6-9%; on the fee business alone, returns are far higher. We assume a 90% payout, so the investment book grows slowly ({{F.treasury.0|num}} cr at Mar-27E).' },
    { pair: [
      { type: 'column', title: 'Cash from operations', unit: '₹ crore (Screener)', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'ROE: 34%, rising with margins', unit: 'Net profit ÷ average net worth (%)', x: 'fin.labels', from: 'FY21', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', highlight: 'FY26', source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**The capital question.** About ₹4,050 cr of investments (₹64 a share, ~6% of the market value) sit on the balance sheet at Mar-2026, ₹4,527 cr at Jun-2026 before the final dividend. Part is required by regulation (seed capital in its own schemes) and part is a cushion. With a 90% payout already, there is little left to return; the company has not proposed a buyback.' },
  ],
};

module.exports = { financials, capital, RD, SRC };
Object.assign(module.exports, require('./NAM-INDIA.partA2'));

if (require.main === module) {
  const P = module.exports;
  const B = fs.existsSync(path.join(__dirname, 'NAM-INDIA.research.js')) ? require('./NAM-INDIA.research') : null;
  const parts = { financials: P.financials, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const report = {
    symbol: 'NAM-INDIA', listing: 'NSE: NAM-INDIA · BSE: 540767', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financial services',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : Object.values(parts),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/Rs ?(?=\d)/g, '₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
