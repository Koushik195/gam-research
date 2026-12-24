// Authoring source for the Aditya Birla Sun Life AMC (ABSLAMC) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file + ABSLAMC.partA2.js): chapters built on reported financials (Screener, consolidated; ABSLAMC.patch.js restores the
// reported revenue / other-income split). Part B (ABSLAMC.research.js + part2-6, shared ABSLAMC.ctx.js / ctx1 / ctx2) adds the research
// chapters. Usage: node tools/authoring/ABSLAMC.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'ABSLAMC', 'research');
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('ABSLAMC: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Company filings (AR FY26, quarterly decks), Screener.in (consolidated; treasury income moved from revenue to other income), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit nearly doubled in five years (₹526 cr FY21 to ₹975 cr FY26), but fee revenue grew only 11% a year; we expect ~7% EPS growth',
  blocks: [
    { p: 'Read Aditya Birla Sun Life AMC\'s numbers in two layers. **The fee business**: revenue from operations (management and advisory fees from Aditya Birla Sun Life Mutual Fund ₹1,730 cr, plus ₹115 cr from PMS, AIF and other mandates) was ₹1,845 cr in FY26, up 9.5% on average mutual-fund AUM up 13.7%; the yield fell from 44.9 to 43.2 bps. Costs are people (₹397 cr, incl. ₹18 cr of share-based pay), other expenses (₹284 cr, of which business promotion ₹68 cr and legal and professional ₹38 cr) and a ₹60 cr fee and commission line (mostly distributors of the PMS and AIF products). Mutual-fund distributor commissions come out of the schemes\' expense ratio, not the company\'s revenue, so the EBITDA margin was 60% in FY26, from 56% in FY21. **Treasury income**: ₹214 cr in FY26 (17% of profit before tax), realised and unrealised gains of ₹148 cr and interest of ₹63 cr on the company\'s own ~₹4,000 cr of investments. It swings with markets: −₹32.9 cr in Q4FY26, ₹162.4 cr in Q1FY27. Screener puts the treasury income inside annual revenue; we move it back to other income so revenue and margins mean what the accounts say.' },
    { pair: [
      { type: 'column', title: 'Fee revenue: +11% a year since FY21, +9.5% in FY26', unit: 'Revenue from operations, consolidated (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: 1.9x in five years', unit: 'Net profit, consolidated (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 56-63%, no clear trend', unit: 'EBITDA ÷ revenue from operations (%)', x: 'fin.labels', from: 'FY21', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 40, max: 70, source: SRC.co },
      { type: 'column', title: 'Treasury income: large and volatile', unit: 'Other income (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Other income', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** a capital-light annuity on India\'s savings, but one growing slower than its industry. ABSL\'s 60% margin is below Nippon\'s 66% (FY26, same basis), and the share losses of FY24-26 mean revenue has lagged AUM growth in the industry. Q1FY27 added a new ESOP cost (~₹10 cr a quarter). We expect EPS ₹{{F.eps.0|n2}} in FY27E ({{F.epsGrowth.0|chg}}, helped by ₹162 cr of Q1 treasury income), then {{F.epsGrowth.1|chg}} and {{F.epsGrowth.2|chg}}.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: 'Pays out 75% of profit and earns a 25% ROE; a ₹100 cr loan to its parent is the one oddity',
  blocks: [
    { p: 'Aditya Birla Sun Life AMC needs little capital: fixed assets are ₹116 cr and borrowings are only lease liabilities (₹64 cr). Cash from operations was ₹812 cr in FY26 against net profit of ₹975 cr (the gap is mostly treasury gains, which are not cash until sold). It raised its payout from 50% (FY22-24) to 75%: ₹24.00 a share for FY25 and ₹25.50 for FY26 (deck p.25). What it keeps goes into its own funds (SEBI requires AMCs to invest in their schemes), seed capital for its AIFs (management will fund up to 10% of each fund) and, in FY26, ₹100 cr of NCDs issued by its promoter, Aditya Birla Capital (AR related-party note). ROE was 25% in FY26, down from 35% in FY21-22, because the investment book has grown faster than profit. We assume a 75% payout, so the book grows to {{F.treasury.0|num}} cr at Mar-27E.' },
    { pair: [
      { type: 'column', title: 'Cash from operations', unit: '₹ crore (Screener)', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'ROE: 25%, down from 35%', unit: 'Net profit ÷ average net worth (%)', x: 'fin.labels', from: 'FY21', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', highlight: 'FY26', source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**The capital question.** About ₹4,085 cr of cash and investments (₹141 a share, ~14% of the market value) sat on the balance sheet at Mar-2026, ₹4,300 cr of investments at Jun-2026. Part is required (seed capital in its own schemes) and part funds the alternates push (₹248 cr of investment commitments at Mar-2026). A higher payout or a buyback would lift ROE; the company has proposed neither. Lending ₹100 cr to the promoter is small, but it is the kind of transaction minority holders should watch (our view).' },
  ],
};

module.exports = { financials, capital, RD, SRC };
Object.assign(module.exports, require('./ABSLAMC.partA2'));

if (require.main === module) {
  const P = module.exports;
  const B = fs.existsSync(path.join(__dirname, 'ABSLAMC.research.js')) ? require('./ABSLAMC.research') : null;
  const parts = { financials: P.financials, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const report = {
    symbol: 'ABSLAMC', listing: 'NSE: ABSLAMC · BSE: 543374', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financial services',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : Object.values(parts),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/Rs ?(?=\d)/g, '₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
