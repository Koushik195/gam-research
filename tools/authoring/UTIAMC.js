// Authoring source for the UTI Asset Management Company (UTIAMC) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file + UTIAMC.partA2.js): chapters built on reported financials (Screener, consolidated; UTIAMC.patch.js restores the
// reported sale-of-services / treasury split, uses profit attributable to owners, and moves the FY26 exceptional items out of costs).
// Part B (UTIAMC.research.js + part2-6, shared UTIAMC.ctx.js / ctx1 / ctx2) adds the research chapters.
// Usage: node tools/authoring/UTIAMC.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'UTIAMC', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/UTIAMC.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('UTIAMC: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Company filings (AR FY26, quarterly decks), Screener.in (consolidated; treasury income moved from revenue to other income; profit attributable to owners), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Fee revenue grew ~14% a year in FY21-26 (₹807 cr to ₹1,539 cr); reported profit swings with treasury, from ₹766 cr in FY24 to ₹404 cr in FY26',
  blocks: [
    { p: 'Read UTI AMC\'s numbers in two layers. **The fee business**: sale of services (management fees from UTI Mutual Fund, plus the pension fund, UTI International, PMS and alternatives) was ₹1,539 cr in FY26, up 6.5%, of which mutual-fund fees were ₹1,229 cr (Q4FY26 deck p.13). Costs are mainly people: employee cost was ₹553 cr in FY26 (incl. a one-off ₹25 cr family-pension revision; ₹528 cr normalised, CFO on the Q4FY26 call), 36% of revenue against ~19% at Nippon Life India AMC, a legacy of UTI\'s public-sector past. EBITDA margin was 42% in FY26 (48% in FY25). **Treasury income**: UTI reports mark-to-market gains on its own investments inside "revenue from operations"; we move them to other income. They were ₹350 cr in FY25 and only ₹99 cr in FY26 (a ₹176 cr loss in Q4FY26), then ₹187 cr in Q1FY27. **Two more adjustments**: until Q3FY26 UTI consolidated two of its own AIF schemes, so part of the gains belonged to outside investors (minority interest ₹68 cr in FY26, ₹81 cr in FY25); we show profit attributable to UTI\'s shareholders. And FY26 carries ₹109 cr of exceptional items (mainly a ₹85 cr voluntary retirement scheme), which we keep out of EBITDA.' },
    { pair: [
      { type: 'column', title: 'Sale of services: +14% a year since FY21', unit: 'Revenue from operations excl. treasury, consolidated (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: set by treasury income', unit: 'Net profit attributable to owners (₹ crore)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 35% to 42-48%, well below peers', unit: 'EBITDA ÷ sale of services (%)', x: 'fin.labels', from: 'FY21', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 20, max: 60, source: SRC.co },
      { type: 'column', title: 'Other income: treasury, large and volatile', unit: 'Other income (₹ crore; FY26 after ₹109 cr of exceptional items)', x: 'fin.labels', from: 'FY21', series: [{ name: 'Other income', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** a fee business growing high single digits to low teens, with a large investment book that sets reported profit. Core profit (operating profit after tax, no treasury) was ₹492 cr in FY25 and ₹452 cr in FY26 (company\'s normalised figures). We expect fee revenue to grow ~{{fcRevCagr}}% a year in FY27-29E: only ~2% in FY27E (the mutual-fund yield resets from 32.3 to ~31 bps, UTI International and PMS fees fall), ~10% after as AUM grows ~12% and the yield slips ~0.5 bps a year; margins to recover to ~45% as the post-VRS cost base holds. Reported EPS ₹{{F.eps.0|n2}} in FY27E (doubling on a weak FY26 base), then {{F.epsGrowth.1|pct}} and +{{F.epsGrowth.2|pct}}, because we assume a normal 7.5% treasury return after Q1FY27\'s strong start.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: 'Pays out ~95% of standalone profit; a ~₹4,700 cr investment book holds ROE to 16-18%',
  blocks: [
    { p: 'UTI AMC needs little capital: fixed assets are ~₹405 cr (offices, many owned since the Unit Trust of India days, and leases), and borrowings are only lease liabilities (₹141 cr). Cash from operations was ₹407 cr in FY26 against reported profit of ₹404 cr. It pays out almost all of its standalone profit: ₹40 a share for FY26 (₹48 for FY25, ₹47 for FY24), and the CFO said the payout will stay "in excess of 95%" of standalone profit, with no buyback "on the table" (Q1FY27 call). Because the dividend follows standalone profit and our EPS is consolidated (including treasury gains on subsidiaries\' books), we assume 85% of consolidated EPS. What it keeps goes into its own funds, partly by rule (SEBI requires AMCs to invest in their own schemes). ROE was 16-19% in FY24-25 and 9% in FY26; on the fee business alone (core profit over net worth less investments), returns are far higher.' },
    { pair: [
      { type: 'column', title: 'Cash from operations', unit: '₹ crore (Screener)', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'ROE: low for an AMC, held down by the investment book', unit: 'Net profit ÷ average net worth (%)', x: 'fin.labels', from: 'FY21', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', highlight: 'FY27E', source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**The capital question.** About ₹4,670 cr of investments (₹{{trPsNow}} a share, ~{{trPctNow}}% of the market value at ₹{{price|n1}}) sat on the balance sheet at Jun-2026. Part is required by regulation (seed capital in its own schemes) and ₹603 cr is in UTI International\'s offshore funds. With a payout of ~95% of standalone profit there is little left to return; a special dividend or buyback from the book would be the obvious lever, and management has ruled out a buyback for now.' },
  ],
};

module.exports = { financials, capital, RD, SRC };
Object.assign(module.exports, require('./UTIAMC.partA2'));

if (require.main === module) {
  const P = module.exports;
  const B = fs.existsSync(path.join(__dirname, 'UTIAMC.research.js')) ? require('./UTIAMC.research') : null;
  const parts = { financials: P.financials, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const fill = B?.fillA || (s => s);
  const report = {
    symbol: 'UTIAMC', listing: 'NSE: UTIAMC · BSE: 543238', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financial services',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : Object.values(parts),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), fill(JSON.stringify(report, null, 1)).replace(/Rs ?(?=\d)/g, '₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
