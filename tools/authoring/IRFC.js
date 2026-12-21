// Authoring source for the Indian Railway Finance Corporation (IRFC) initiating-coverage report (as of 30-Sep-2026,
// Q1FY27 basis). Lender engine (src/forecast-lender.js). Part A (this file): chapters built on reported financials
// (Screener standalone; IRFC has no subsidiaries, so standalone is the whole company). Part B (IRFC.research.js +
// part2-6b, shared IRFC.ctx.js, multiples in IRFC.mult.js) adds the research chapters. Patch: IRFC.patch.js.
// Usage: node tools/authoring/IRFC.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'IRFC', 'research');
const SRC = { co: 'IRFC annual reports FY23-FY26, Q1FY27 results, Screener.in (standalone), GAM Research', est: 'Company, Screener.in; GAM Research estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit grew 59% in five years, but almost all of it came from the FY21 funding burst; ROE has slid from 15.8% to 12.8%',
  blocks: [
    { p: 'IRFC\'s net profit went from ₹4,416 cr in FY21 to ₹7,009 cr in FY26 and its AUM from ₹3.68 lakh cr to ₹4.85 lakh cr. The pattern matters more than the totals. Profit jumped 38% in FY22, when the ₹1.04 lakh cr lent to the Railways in FY21 (the Covid year, when the budget could not pay for capex) started earning. Since then the Ministry of Railways (MoR) has moved its capex back onto the budget, IRFC\'s AUM went sideways for three years, and profit grew 1-4% a year until FY26 (+7.8%), when the first loans to other public-sector companies added income. With no tax to pay and almost no costs, profit is simply the spread on a very large book.' },
    { pair: [
      { type: 'column', title: 'Net profit: a jump in FY22, then a crawl', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE: down from 15.8% to ~12.4% as equity grows faster than the book', unit: 'Return on average equity (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 18, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'AUM: ₹3.7 lakh cr to ₹4.85 lakh cr, flat for three years in between', unit: 'AUM at March (₹ lakh crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'AUM', ref: 'fin.aum', scale: 0.00001, fmt: 'n2' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'NIM on AUM: 1.4-1.6%, among the thinnest of any listed lender', unit: 'Net interest income ÷ average AUM (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'NIM', ref: 'fin.nim', fmt: 'pct' }], labels: 'all', min: 0, max: 2, source: SRC.est },
    ] },
    { callout: '**Our view:** IRFC is a utility-like lender: a 1.5% margin, costs of 0.04% of assets, no loan losses and no tax produce a 1.4% ROA and a 12-13% ROE. The business is safe; the question is growth. The old engine (funding the Railways) has stopped, and the new one (lending to other state companies at ~1% spreads) has to replace about ₹20,000-30,000 cr a year of repayments before the book can grow.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹5.2 lakh crore balance sheet funded 7.7:1 by debt, with no credit risk on 92% of it',
  blocks: [
    { p: 'At Mar-2026 IRFC had ₹5,16,676 cr of assets: ₹3,83,943 cr of lease receivables from the MoR (rolling stock and finished projects), ₹53,192 cr of advances for railway projects still under construction (in their five-year moratorium), ₹36,094 cr of loans to other companies, and accrued interest, MoR receivables and hedge assets. Against this it had ₹4,39,327 cr of borrowings and ₹56,749 cr of equity. Borrowings are 7.7 times equity; that would be alarming for a retail lender and is normal for a lender whose main borrower is the sovereign.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['AUM', '{{fin.aum.7|num}}', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}'],
      ['Shareholders\' equity (net worth)', '{{fin.netWorth.7|num}}', '{{fin.netWorth.9|num}}', '{{fin.netWorth.10|num}}', '{{fin.netWorth.11|num}}'],
      ['Borrowings', '{{fin.borrowings.7|num}}', '{{fin.borrowings.9|num}}', '{{fin.borrowings.10|num}}', '{{fin.borrowings.11|num}}'],
      ['Total assets', '{{fin.totalAssets.7|num}}', '{{fin.totalAssets.9|num}}', '{{fin.totalAssets.10|num}}', '{{fin.totalAssets.11|num}}'],
      ['Borrowings ÷ equity (x)', '{{fin.debtEquity.7|n2}}', '{{fin.debtEquity.9|n2}}', '{{fin.debtEquity.10|n2}}', '{{fin.debtEquity.11|n2}}'],
      ['Equity ÷ AUM (%)', '{{fin.equityToAum.7|pct}}', '{{fin.equityToAum.9|pct}}', '{{fin.equityToAum.10|pct}}', '{{fin.equityToAum.11|pct}}'],
    ], source: SRC.co } },
    { pair: [
      { type: 'stacked', title: 'Borrowings carry the book; equity grows by retained profit only', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'num' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'num' }], labels: 'last', source: SRC.est },
      { type: 'line', title: 'Leverage falls every year the book does not grow', unit: 'Borrowings ÷ net worth (x)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Debt ÷ equity', ref: 'fin.debtEquity', fmt: 'x' }], labels: 'all', min: 0, max: 10, source: SRC.est },
    ] },
    { callout: '**Read this right:** operating cash flow was negative in FY21-FY23 because new lending counts as an operating outflow, and positive in FY24-FY25 when the MoR repaid more than IRFC lent. It turned negative again in FY26 with the new loans. For a lender this tracks growth, not quality.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the government 82.9% after two stake sales in 2026; retail 12%, institutions only 5%',
  blocks: [
    { pair: [
      { type: 'column', title: 'Government stake: 86.4% for five years, 82.9% after two OFSs', unit: 'Promoter (President of India) holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'all', min: 70, max: 90, lines: [{ v: 75, text: '75% ceiling' }], source: 'BSE shareholding via Screener.in' },
      { type: 'line', title: 'Funds bought in the OFSs; foreign investors stayed away', unit: '% of shares', x: 'SH.periods', series: [{ name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public (retail and others)', ref: 'SH.rows.Public', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding via Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (lender format)',
  blocks: [
    { p: 'Screener\'s NBFC layout rebuilt into a lender income statement. Total income = lease income on rolling stock and projects + interest on loans and pre-commencement lease interest + other operating income (fees). Interest expense is after the interest capitalised on projects still in moratorium (₹7,690 cr in FY26). Operating expenses include CSR (₹142 cr in FY26, 71% of costs). Provisions are expected-credit-loss charges on loans outside the MoR. Tax is nil (section 115BAA, depreciation on leased assets).' },
    { statement: { title: 'Lender P&L and balance sheet, FY21–FY29E', rows: [
      { key: 'aum', name: 'AUM (year-end)', flag: { type: 'pct', th: 10 }, hl: true },
      { key: 'sales', name: 'Total income (lease + interest + fees)' },
      { key: 'interest', name: 'Interest expense (after capitalisation)' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 10 }, hl: true },
      { key: 'feeIncome', name: 'Other operating income (fees, asset sales)' },
      { key: 'opex', name: 'Operating expenses (incl. CSR and depreciation)' },
      { key: 'ppop', name: 'Pre-provision operating profit' },
      { key: 'provisions', name: 'Provisions (ECL on non-MoR loans)', inverse: true },
      { key: 'otherIncome', name: 'Other income (FX, refunds, misc.)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (no tax)', hl: true, flag: { type: 'pct', th: 15 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
      { key: 'netWorth', name: 'Net worth', flag: { type: 'pct', th: 15 } },
      { key: 'borrowings', name: 'Borrowings' },
      { key: 'nim', name: 'NIM (NII ÷ average AUM) %', fmt: 'pct', flag: { type: 'bps', th: 10 } },
      { key: 'costOfFunds', name: 'Interest ÷ average borrowings %', fmt: 'pct', flag: { type: 'bps', th: 50 } },
      { key: 'roe', name: 'ROE %', fmt: 'pct', flag: { type: 'bps', th: 150 } },
    ], source: 'Company (AUM, fees, provisions), Screener.in (standalone), GAM Research estimates FY27-29E' } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener NBFC layout)', rows: [
      { key: 'sales', name: 'Total income', yoy: true, flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'interest', name: 'Interest expense' },
      { key: 'expenses', name: 'Opex excl. depreciation + provisions', yoy: true, inverse: true },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 15 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
    ], source: 'Screener.in (standalone), company results' } },
  ],
};

module.exports = { financials, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'IRFC.research.js')) ? require('./IRFC.research') : null;
  const report = {
    symbol: 'IRFC', listing: 'NSE: IRFC · BSE: 543257', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (government financiers)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
