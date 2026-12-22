// Authoring source for the CRISIL (Crisil Ltd) initiating-coverage report (as of 30-Sep-2026, Q2CY26 basis, December year-end).
// Part A (this file + CRISIL.partA2.js): chapters built on reported financials (Screener, consolidated; CRISIL.patch.js realigns
// Screener's late Tax % and payout rows). Part B (CRISIL.research.js + part2-6, shared CRISIL.ctx.js / ctx1 / ctx2) adds the
// research chapters. Usage: node tools/authoring/CRISIL.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'CRISIL', 'research');
const SRC = { co: 'Company filings (AR 2025, quarterly decks), Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue doubled and profit more than doubled since CY18; H1 CY26 sped up to +29% revenue and +36% profit',
  blocks: [
    { p: 'Crisil sells two things. **Ratings** (30% of CY25 revenue): fees from Indian companies and banks\' borrowers for rating their bonds and loans, plus analytical work done in India for S&P Global Ratings. **Research, Analytics & Solutions (RAS, 70%)**: benchmarking data for global banks (Coalition Greenwich), outsourced research, risk and lending work for global banks and asset managers (Integral IQ), and Indian research, consulting, risk software and bond valuations (Intelligence). Costs are mostly people: employee cost was 53% of revenue in CY25. Revenue grew 11% a year from CY18 (₹1,748 cr) to CY25 (₹3,649 cr), with two flat years (CY19, CY24) when global bank budgets and India\'s bond market both paused. The EBITDA margin has crept up from ~26% to ~30% as Ratings, the richer business, grew faster. Other income (₹107 cr in CY25) is mostly gains and interest on ~₹1,350 cr of cash and debt funds.' },
    { pair: [
      { type: 'column', title: 'Revenue: +11% a year since CY18', unit: 'Revenue from operations, consolidated (₹ crore)', x: 'fin.labels', from: 'CY18', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: +11% a year, faster in CY21-23', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'CY18', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: ~26% to ~30% as Ratings grew faster', unit: 'EBITDA ÷ revenue from operations (%)', x: 'fin.labels', from: 'CY18', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 20, max: 34, source: SRC.co },
      { type: 'column', title: 'Other income: returns on the cash and debt-fund book', unit: 'Other income (₹ crore)', x: 'fin.labels', from: 'CY18', series: [{ name: 'Other income', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** a steady compounder that is having an unusually good year. H1 CY26 was helped by three things that do not repeat at the same strength: an acquisition (PriceMetrix, from Nov-2025), renewals pulled into Q1, and a weaker rupee. We expect EPS of ₹{{F.eps.0|n2}} in CY26E (+{{F.epsGrowth.0|pct}}), then +{{F.epsGrowth.1|pct}} and +{{F.epsGrowth.2|pct}}.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: 'Pays out ~58% of profit, buys a business every few years, and earns 27-33% on equity',
  blocks: [
    { p: 'Crisil needs little capital: fixed assets are offices (mostly leased), computers and acquired intangibles; there is no bank debt (the ₹297 cr of "borrowings" in Screener at Dec-2025 are lease liabilities). Cash from operations has matched or beaten profit in most years (₹756 cr in CY25 against profit of ₹766 cr). Capex is small (₹73 cr in CY25; ₹173 cr in CY24, when it fitted out new offices). The surplus goes two ways: **dividends** (₹61 a share for CY25, 58% of EPS; ₹432 cr paid in the year, of which ₹288 cr to S&P) and **acquisitions** (Greenwich Associates in 2020 for ~₹251 cr; PriceMetrix in 2025 for ₹294 cr). ROE has stayed between 27% and 34% even with ~₹1,350 cr of treasury, about 45% of net worth, earning ~7%. With no acquisitions in our forecasts, cash builds to ₹{{F.treasury.2|num}} cr (net of leases) by Dec-28E.' },
    { pair: [
      { type: 'column', title: 'Cash from operations and capex', unit: '₹ crore (Screener)', x: 'A.labels', from: 'CY18', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'ROE: 27-34% with almost half of equity in cash', unit: 'Net profit ÷ average net worth (%)', x: 'fin.labels', from: 'CY18', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', highlight: 'CY25', source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**The capital question.** The parent decides how big Crisil gets: S&P owns two-thirds and runs its own analytics businesses worldwide, so the cash Crisil builds is either paid out (of which two-thirds goes to S&P) or spent on bolt-ons inside Coalition Greenwich. PriceMetrix (US$32.9 mn) was bought from McKinsey, not from S&P. We assume a 58% payout and no acquisitions; a large deal would lower other income and add amortisation.' },
  ],
};

module.exports = { financials, capital, RD, SRC };
Object.assign(module.exports, require('./CRISIL.partA2'));

if (require.main === module) {
  const P = module.exports;
  const B = fs.existsSync(path.join(__dirname, 'CRISIL.research.js')) ? require('./CRISIL.research') : null;
  const parts = { financials: P.financials, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const report = {
    symbol: 'CRISIL', listing: 'NSE: CRISIL · BSE: 500092', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financial services',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : Object.values(parts),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/Rs ?(?=\d)/g, '₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
