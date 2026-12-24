// Authoring source for the ICICI Prudential AMC (ICICIAMC) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file + ICICIAMC.partA2.js): chapters built on reported financials (Screener, standalone, the company's only accounts;
// ICICIAMC.patch.js restores the reported revenue / other-income split and the bonus-adjusted EPS). Part B (ICICIAMC.research.js +
// part2-6, shared ICICIAMC.ctx.js / ctx1 / ctx2) adds the research chapters. Usage: node tools/authoring/ICICIAMC.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'ICICIAMC', 'research');
// As-of guard (as tools/authoring/TCS.js): after a results update moves assumptions.asOf past 30-Sep-2026, leave the initiation text frozen.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('ICICIAMC: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Company filings (AR FY26, Q1FY27 deck), Screener.in (standalone; treasury income moved from revenue to other income; EPS adjusted for the 2025 bonus), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit 2.6x in five years (₹1,245 cr FY21 to ₹3,298 cr FY26) on fee revenue up 24% a year; we expect ~13% EPS growth',
  blocks: [
    { p: 'Read ICICI Prudential AMC\'s numbers in two layers. **The fee business**: revenue from operations was ₹5,765 cr in FY26 (+23%): management fees from ICICI Prudential Mutual Fund ₹4,841 cr, PMS and AIF fees ₹820 cr and offshore advisory fees ₹104 cr (AR note 21). Average mutual-fund AUM rose 24% and the revenue yield held at ~56 bps. Costs are people (₹638 cr, incl. ₹15 cr of share-based pay), other expenses (₹414 cr, of which technology ₹88 cr, CSR ₹52 cr, business promotion ₹43 cr and the ICICI trademark licence ₹27 cr) and ₹419 cr of fees and commission, mostly paid to distributors of the PMS and AIF products. Mutual-fund distributor commissions come out of the schemes\' expense ratio, not the company\'s revenue, so the EBITDA margin was 74.5% in FY26. **Treasury income**: ₹236 cr in FY26 (5% of profit before tax): interest ₹53 cr, realised gains ₹84 cr and unrealised gains ₹96 cr on ~₹4,000 cr of the company\'s own investments (AR note 22). It swings with markets: −₹89.9 cr in Q4FY26, ₹180.8 cr in Q1FY27. Screener puts it inside annual revenue; we move it back to other income so revenue and margins mean what the accounts say.' },
    { pair: [
      { type: 'column', title: 'Fee revenue: +24% a year since FY21, +23% in FY26', unit: 'Revenue from operations (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: 2.6x in five years', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 71-75%, among the highest of any AMC', unit: 'EBITDA ÷ revenue from operations (%)', x: 'fin.labels', from: 'FY21', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 60, max: 80, source: SRC.co },
      { type: 'column', title: 'Treasury income: small and volatile', unit: 'Other income (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Other income', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** the best-run large AMC in India on the numbers: the highest active market share, a 74% margin and an ROE above 80%. Its earnings are mostly fees, not treasury. But FY25-26 growth (+38% and +23% in fee revenue) was lifted by strong equity markets, and Q1FY27 reset costs higher (ESOS 2025). We expect EPS ₹{{F.eps.0|n2}} in FY27E ({{F.epsGrowth.0|chg}}), then {{F.epsGrowth.1|chg}} and {{F.epsGrowth.2|chg}}.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: 'Pays out ~80% of profit and earns an ROE above 80%: almost all the cash goes back to the two parents and the market',
  blocks: [
    { p: 'ICICI Prudential AMC needs little capital: fixed assets (incl. leased offices) are ₹634 cr and there are no borrowings beyond lease liabilities (finance cost ₹17.8 cr in FY26). Cash from operations was ₹3,282 cr in FY26 against net profit of ₹3,298 cr. It pays out most of its profit: 84% for FY23, 76% for FY24, 81% for FY25 and 81% for FY26 (₹54.0 a share incl. the ₹12.4 final; AR p.30). In FY26 ICICI Bank received ₹1,361 cr and Prudential ₹1,188 cr of dividends (related-party note). What it keeps goes into seed capital in its own schemes and AIFs (about half the investment book; call) and commitments to its own alternates (₹230 cr uncalled at Mar-2026). ROE was 85.8% in FY26 (company), up from 70% in FY23. We assume an 80% payout, as MOSL does, so the investment book grows to {{F.treasury.0|num}} cr at Mar-27E.' },
    { pair: [
      { type: 'column', title: 'Cash from operations tracks profit', unit: '₹ crore (Screener)', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'ROE: 70% to 86%', unit: 'Net profit ÷ average net worth (%)', x: 'fin.labels', from: 'FY21', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', highlight: 'FY26', source: 'Screener.in (standalone); GAM estimates' },
    ] },
    { callout: '**The capital question.** About ₹4,004 cr of cash and investments (₹81 a share, ~2.6% of the market value) sat on the balance sheet at Mar-2026, ₹4,225 cr of investments at Jun-2026. Part is required (SEBI makes AMCs invest in their own schemes) and part seeds alternates. The payout is already ~80%, so there is little left to return; the ROE is high because the business needs almost no capital, not because of leverage.' },
  ],
};

module.exports = { financials, capital, RD, SRC };
Object.assign(module.exports, require('./ICICIAMC.partA2'));

if (require.main === module) {
  const P = module.exports;
  const B = fs.existsSync(path.join(__dirname, 'ICICIAMC.research.js')) ? require('./ICICIAMC.research') : null;
  const parts = { financials: P.financials, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const report = {
    symbol: 'ICICIAMC', listing: 'NSE: ICICIAMC · BSE: 544658', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financial services',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : Object.values(parts),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/Rs ?(?=\d)/g, '₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
