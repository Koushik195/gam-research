// Authoring source for the Manappuram Finance initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Lender engine (src/forecast-lender.js), consolidated: the standalone gold-loan NBFC (plus vehicle, MSME and
// on-lending books), Asirvad Micro Finance (98.97%), Manappuram Home Finance and smaller subsidiaries.
// Part A (this file): chapters built on reported financials (Screener consolidated + company history).
// Part B (MANAPPURAM.research.js + part2-6, shared MANAPPURAM.ctx.js) adds the research chapters.
// Usage: node tools/authoring/MANAPPURAM.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'MANAPPURAM', 'research');
const SRC = { co: 'Company presentations (Q4FY21-Q1FY27), Annual Reports FY22 and FY26, Screener.in (consolidated), GAM Research', est: 'Company, Screener.in; GAM Research estimates (FY27-29E, gold price flat at the 30-Sep-2026 level)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit fell for two years while the gold book doubled; FY27 is the rebound year',
  blocks: [
    { p: 'Manappuram grew consolidated net profit from ₹271 cr in FY15 to a peak of ₹2,197 cr in FY24, then lost more than half of it in two years: ₹1,204 cr in FY25 and ₹993 cr in FY26. The gold business did not cause the fall. The standalone company (mostly gold loans) earned ₹1,783 cr and ₹1,525 cr in those years; the microfinance subsidiary Asirvad lost ₹639 cr and ₹579 cr, and the vehicle-loan book went bad. Q1FY27 showed the rebound: profit ₹585 cr (+341% on a year earlier, when Asirvad lost ₹269 cr), with Asirvad back in profit and the gold book up 12% in the quarter.' },
    { pair: [
      { type: 'column', title: 'Net profit: peak in FY24, trough in FY26, rebound forecast', unit: 'Consolidated net profit (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE: 7% in FY26, back to ~14% on our numbers', unit: 'Return on average equity (%), attributable', x: 'fin.labels', from: 'FY16', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 32, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'NII fell in FY26 as high-yield microfinance shrank', unit: 'Net interest income (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'NII', ref: 'fin.nii', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'Credit cost: 4.7% of AUM in FY25, ~1% from FY27E', unit: 'Impairment ÷ average AUM (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', min: 0, max: 5, source: SRC.est },
    ] },
    { callout: '**Our view:** Manappuram is two businesses with one share price. The standalone gold lender is solid (ROE of ~16% in FY25 and ~11% in FY26 even as the gold yield was cut from 22.5% to 17.3%, credit losses small); the non-gold books destroyed about ₹1,200 cr of profit in FY25-26. With vehicle lending stopped, microfinance capped at 8-10% of AUM and gold at 82% of the book, FY27 should look like the gold business again. We forecast EPS of ₹{{F.eps.0|n2}} in FY27E (FY26: ₹{{A.eps.11|n2}} on the year-end share count) and ROE of {{F.roe.0|pct}}-{{F.roe.1|pct}}: a recovery, but to below the 17-28% the company earned in FY19-FY24.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹74,600 crore balance sheet, with Bain\'s ₹2,741 crore arriving in the last week of FY26',
  blocks: [
    { p: 'At Mar-2026 the group had ₹74,559 cr of assets: ₹62,844 cr of loans, ₹6,149 cr of cash and ₹2,051 cr of investments (the cash was high because Bain\'s money arrived on 27-Mar). It was funded by ₹16,051 cr of equity, ₹57,837 cr of borrowings (Screener, incl. lease liabilities) and ₹672 cr of other liabilities. Borrowings rose 60% in the year as the gold book doubled; equity rose 29%, three-quarters of that from the Bain issue. By June cash was back to ₹3,316 cr and borrowings were ₹60,171 cr.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['AUM (consolidated)', '{{fin.aum.7|num}}', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}'],
      ['Shareholders\' equity (net worth)', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Total assets', '{{A.totalAssets.7|num}}', '{{A.totalAssets.9|num}}', '{{A.totalAssets.10|num}}', '{{A.totalAssets.11|num}}'],
      ['Borrowings ÷ equity (x)', '{{fin.debtEquity.7|n2}}', '{{fin.debtEquity.9|n2}}', '{{fin.debtEquity.10|n2}}', '{{fin.debtEquity.11|n2}}'],
      ['Equity ÷ AUM (%)', '{{fin.equityToAum.7|pct}}', '{{fin.equityToAum.9|pct}}', '{{fin.equityToAum.10|pct}}', '{{fin.equityToAum.11|pct}}'],
    ], source: SRC.co } },
    { pair: [
      { type: 'stacked', title: 'Borrowings jumped in FY26 with the gold book', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'Borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'num' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'num' }], minLabel: 8, source: SRC.est },
      { type: 'line', title: 'Operating cash flow is negative whenever the book grows', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (consolidated)' },
    ] },
    { callout: '**Read this right:** for a lender, new loans are an operating outflow, so cash from operations was −₹20,238 cr in FY26, the year the book grew ₹20,764 cr. What matters is whether equity keeps pace. Equity was 25% of AUM in Mar-2026 (29% a year earlier) and the standalone capital adequacy ratio 21.3%, against a 15% minimum. Bain still owes ₹1,644 cr on its warrants (due on exercise by ~Sep-2027), which we put into FY28E book.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Nandakumar family and Bain Capital now control 41.7% together',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds sold through the Bain deal; domestic funds bought', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter group: 35% → 32% (issue) → 42% (Bain joins)', unit: 'Promoter group holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 25, max: 45, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (lender format)',
  blocks: [
    { p: 'Screener\'s NBFC layout, rebuilt into a lender income statement. Total income = revenue from operations (interest plus ~3% of fees and other operating income, which we do not split out); operating expenses include depreciation; provisions = impairment of financial instruments. AUM is the consolidated loan book reported by the company (FY23-FY24 rounded to ₹100 cr). Ratios start in FY20 because our provision history starts there. EPS is Screener\'s, on the year-end share count (FY26 ₹10.68; the company reports ₹11.7 on the weighted average).' },
    { statement: { title: 'Lender P&L and balance sheet, FY15–FY29E', rows: [
      { key: 'aum', name: 'AUM (year-end)', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'sales', name: 'Total income' },
      { key: 'interest', name: 'Interest expense' },
      { key: 'nii', name: 'Net interest income (incl. fees)', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'opex', name: 'Operating expenses (incl. depreciation)' },
      { key: 'ppop', name: 'Pre-provision operating profit' },
      { key: 'provisions', name: 'Impairment (loan losses & provisions)', flag: { type: 'pct', th: 50 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (before minorities)', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
      { key: 'netWorth', name: 'Net worth' },
      { key: 'borrowings', name: 'Borrowings' },
      { key: 'nim', name: 'NIM (NII ÷ average AUM) %', fmt: 'pct', flag: { type: 'bps', th: 100 } },
      { key: 'creditCost', name: 'Credit cost (impairment ÷ average AUM) %', fmt: 'pct', flag: { type: 'bps', th: 50 }, inverse: true },
      { key: 'roe', name: 'ROE %', fmt: 'pct', flag: { type: 'bps', th: 400 } },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener NBFC layout)', rows: [
      { key: 'sales', name: 'Total income', yoy: true, flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'interest', name: 'Interest expense' },
      { key: 'expenses', name: 'Opex excl. depreciation + impairment', yoy: true, flag: { type: 'pct', th: 30 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
    ] } },
  ],
};

module.exports = { financials, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'MANAPPURAM.research.js')) ? require('./MANAPPURAM.research') : null;
  const report = {
    symbol: 'MANAPPURAM', listing: 'NSE: MANAPPURAM · BSE: 531213', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (NBFCs)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
