// Authoring source for the SBI Funds Management (SBIFUNDS) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file + SBIFUNDS.partA2.js): chapters built on reported financials (Screener, consolidated; SBIFUNDS.patch.js restores the
// reported revenue / other-income split and drops FY15-18). Part B (SBIFUNDS.research.js + part2-6, shared SBIFUNDS.ctx.js / ctx1 / ctx2)
// adds the research chapters. Usage: node tools/authoring/SBIFUNDS.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'SBIFUNDS', 'research');
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('SBIFUNDS: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Company filings (RHP Jul-2026, AR FY26, Q1FY27 deck), Screener.in (consolidated; treasury income moved from revenue to other income), MOSL (FY21-23 revenue), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit 3.6x in five years (₹863 cr FY21 to ₹3,067 cr FY26) on fee revenue up 25% a year; we expect ~11% EPS growth',
  blocks: [
    { p: 'Read SBI Funds Management\'s numbers in two layers. **The fee business**: revenue from operations was ₹4,389 cr in FY26 (+22%), almost all asset-management fees from SBI Mutual Fund, with PMS, advisory, offshore and AIF fees ~8% (call). Average mutual-fund AUM rose 13% and the revenue yield rose from 33.7 to 36.3 bps as equity grew and low-fee passives shrank in the mix. Costs are people (₹441 cr), other expenses (₹405 cr, incl. the SBI brand royalty of ₹50.6 cr, 2% of profit after tax) and scheme expenses (₹72 cr). Mutual-fund distributor commissions come out of the schemes\' expense ratio, not the company\'s revenue, so the EBITDA margin was 79.1% in FY26, the highest of the large AMCs, on opex of only ~7.6 bps of AUM. **Treasury income**: ₹587 cr in FY26 (15% of profit before tax) on ₹5,800-8,200 cr of the company\'s own investments, mostly its own debt and liquid schemes and SEBI\'s "skin in the game" holdings. It swings with markets: −₹38 cr in Q4FY26, ₹236 cr in Q1FY27 (standalone). Screener puts it inside annual revenue; we move it back to other income so revenue and margins mean what the accounts say.' },
    { pair: [
      { type: 'column', title: 'Fee revenue: +25% a year since FY21, +22% in FY26', unit: 'Revenue from operations (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: 3.6x in five years', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 69% to 79% on scale', unit: 'EBITDA ÷ revenue from operations (%)', x: 'fin.labels', from: 'FY21', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 60, max: 85, source: SRC.co },
      { type: 'column', title: 'Treasury income: 12-28% of profit before tax', unit: 'Other income (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Other income', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** the largest and lowest-cost AMC in India, with an 80% margin and an ROE that jumped to 43% after the FY26 special dividend shrank its equity. But its yield is the lowest of the large AMCs because a third of its AUM is passive, it has lost MF market share for three years, and growth slowed to +11% in MF QAAUM in the year to Jun-2026 against the industry\'s +15%. We expect EPS ₹{{F.eps.0|n2}} in FY27E ({{F.epsGrowth.0|chg}}), then {{F.epsGrowth.1|chg}} and {{F.epsGrowth.2|chg}}.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: 'Paid out ₹5,517 cr in FY26 (180% of profit) before the IPO; from here we assume a 60% payout and an ROE near 50%',
  blocks: [
    { p: 'SBI Funds Management needs little capital: net fixed assets (incl. leased offices) were ~₹390 cr at Mar-2026 and there are no borrowings (finance cost ₹9.1 cr in FY26, lease interest). Cash from operations was ₹2,488 cr in FY26 (Screener; RHP ₹2,488 cr) against profit of ₹3,067 cr; the gap is mostly fair-value gains booked in profit but not received in cash. Until FY24 it paid out little (9.8% of profit in FY24), so investments piled up to ₹8,111 cr at Mar-2025. Before the IPO it paid a **one-time special interim dividend of ₹70 a pre-bonus share (₹3,562 cr, Nov-2025)** and an interim of ₹9.60 a post-bonus share (₹1,955 cr, Mar-2026): ₹5,517 cr, 180% of FY26 profit (RHP PDF p.326), most of it to SBI and Amundi. Investments fell to ₹5,704 cr. The board\'s dividend policy (Mar-2025) sets no ratio; we assume 60% from FY27E, as MOSL, so the investment book rebuilds to {{F.treasury.0|num}} cr at Mar-27E. ROE was 43% in FY26 (company), up from 34% in FY25, because the special dividend shrank equity.' },
    { pair: [
      { type: 'column', title: 'Cash from operations', unit: '₹ crore (Screener)', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'ROE: 32-38%, then 43% after the special dividend', unit: 'Net profit ÷ average net worth (%)', x: 'fin.labels', from: 'FY21', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', highlight: 'FY26', source: 'Screener.in (consolidated); GAM estimates' },
    ] },
    { callout: '**The capital question.** About ₹5,800 cr of cash and investments (₹29 a share, ~5.5% of the market value) sat on the balance sheet at Mar-2026 and ₹6,498 cr of investments at Jun-2026. Part is required (SEBI makes AMCs invest in their own schemes) and part seeds alternates. With a 60% payout the book grows again by ~₹1,300-1,700 cr a year; a higher payout (ICICI Prudential and HDFC AMC pay ~75-80%) would lift ROE further but cut treasury income. The ROE is high because the business needs almost no capital, not because of leverage.' },
  ],
};

module.exports = { financials, capital, RD, SRC };
Object.assign(module.exports, require('./SBIFUNDS.partA2'));

if (require.main === module) {
  const P = module.exports;
  const B = fs.existsSync(path.join(__dirname, 'SBIFUNDS.research.js')) ? require('./SBIFUNDS.research') : null;
  const parts = { financials: P.financials, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const report = {
    symbol: 'SBIFUNDS', listing: 'NSE: SBIFUNDS · BSE: 544829', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financial services',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : Object.values(parts),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/Rs ?(?=\d)/g, '₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
