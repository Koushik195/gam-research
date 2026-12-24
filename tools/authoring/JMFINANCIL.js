// Authoring source for the JM Financial initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis), on the `lender` engine
// (src/forecast-lender.js). 'AUM' = consolidated balance-sheet loans; all non-interest revenue (fees, brokerage, ARC and fair-value
// gains) is the engine's fee line, calibrated to our segment build (note in assumptions.json). Valuation = sum of the parts,
// carried as an implied multiple of Sep-28E book (JMFINANCIL.sotp.js). Part A (this file): chapters on reported financials.
// Part B: JMFINANCIL.research.js + part2-6. Usage: node tools/authoring/JMFINANCIL.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'JMFINANCIL', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/JMFINANCIL.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('JMFINANCIL: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Annual reports FY25-FY26 (consolidated), Screener.in (consolidated), GAM Research', est: 'Company, GAM Research estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit recovered from the FY24 write-down to a record FY26, but ROE has never reached the cost of equity',
  blocks: [
    { p: 'Attributable profit was ₹773 cr in FY22, ₹597 cr in FY23 and only ₹410 cr in FY24, when the ARC took an ₹847 cr fair-value loss and impairment as an exceptional item (₹379 cr of it fell on minority holders). It recovered to ₹821 cr in FY25 and a record ₹1,202 cr in FY26. But FY26 was helped by ₹237 cr of impairment write-backs on resolved loans and ₹113 cr of interest on an income-tax refund: operating PAT was ₹1,133 cr and ROE 11.7% on the company\'s measure ({{fin.roe.11|pct}} on ours). Revenue has gone sideways for five years (₹3.2-4.8k cr) while the loan book halved from ₹15,063 cr (FY24) to ₹9,832 cr (FY26).' },
    { pair: [
      { type: 'column', title: 'Attributable profit: the FY24 hole, a record FY26, a softer FY27E', unit: 'Profit attributable to shareholders (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Attributable profit', ref: 'fin.patAttrib', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE has stayed below a 13.7% cost of equity', unit: 'Return on average equity (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 16, lines: [{ v: 13.7, text: 'Cost of equity 13.7%', color: '#b4232a' }], source: SRC.est },
    ] },
    { pair: [
      { type: 'stacked', title: 'Revenue: interest income shrinks with the loan book, fees carry the group', unit: '₹ crore', x: 'fin.labels', from: 'FY24', to: 'FY29E', series: [{ name: 'Interest income', ref: 'fin.interestIncome', fmt: 'num' }, { name: 'Fees, brokerage, ARC and other', ref: 'fin.feeIncome', fmt: 'num' }], minLabel: 300, source: SRC.est },
      { type: 'line', title: 'Credit cost: ₹577 cr and ₹425 cr in FY24-25, a write-back in FY26', unit: 'Impairment ÷ average loans (%)', x: 'fin.labels', from: 'FY25', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', source: SRC.est },
    ] },
    { callout: '**Our view:** we forecast EPS of ₹{{F.eps.0|n2}} / {{F.eps.1|n2}} / {{F.eps.2|n2}} for FY27-29E and ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}}. FY27E is lower than FY26 because FY26 carried ~₹300 cr of one-offs and write-backs, and investment banking had a weak first quarter. Growth after that comes from capital-market fees, wealth and home loans. On these numbers JM earns about 10-11% on equity, below our 13.7% cost of equity: that is why the stock sits near book.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹26,500 cr balance sheet: only ₹9,800 cr is loans; ₹10,700 cr of equity; gross debt about 1.1x equity',
  blocks: [
    { p: 'At Mar-2026 the group had ₹26,537 cr of assets: ₹9,832 cr of loans, ₹6,209 cr of investments (mostly security receipts of the distressed-credit business, plus funds, REITs and AIFs), ₹4,868 cr of cash and bank balances, ₹1,431 cr of receivables and ₹2,727 cr of other financial assets (AR FY26 p.157). It was funded by ₹8,831 cr of debt securities, ₹2,691 cr of other borrowings, ₹10,657 cr of shareholders\' equity, ₹293 cr of minority interest and ₹408 cr belonging to other holders of the ARC\'s security receipts. In the engine, borrowings balance the sheet.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot, consolidated (₹ crore)', head: ['', 'Mar-24', 'Mar-25', 'Mar-26', 'Mar-27E', 'Mar-29E'], rows: [
      ['Loans (net)', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}', '{{F.aum.0|num}}', '{{F.aum.2|num}}'],
      ['Borrowings', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}', '{{F.borrowings.0|num}}', '{{F.borrowings.2|num}}'],
      ['Net worth', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}', '{{F.netWorth.0|num}}', '{{F.netWorth.2|num}}'],
      ['Total assets', '{{A.totalAssets.9|num}}', '{{A.totalAssets.10|num}}', '{{A.totalAssets.11|num}}', '{{F.totalAssets.0|num}}', '{{F.totalAssets.2|num}}'],
      ['Borrowings ÷ net worth (x)', '{{fin.debtEquity.9|n2}}', '{{fin.debtEquity.10|n2}}', '{{fin.debtEquity.11|n2}}', '{{F.debtEquity.0|n2}}', '{{F.debtEquity.2|n2}}'],
    ], source: SRC.co } },
    { pair: [
      { type: 'stacked', title: 'Borrowings fell by a third after FY24 as the wholesale book ran down', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'n1' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'n1' }], minLabel: 2, source: SRC.est },
      { type: 'line', title: 'Operating cash flow swings with lending and recoveries', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (consolidated)' },
    ] },
    { callout: '**Read this right:** for a lender, loans made and repaid run through operating cash flow: FY25\'s ₹5,569 cr inflow was the wholesale book being repaid, not profit. What matters is leverage and liquidity: gross debt to equity fell from ~1.9x in Private Markets at FY24 to 0.8x at Jun-2026 (Q1FY27 deck p.14), and the group held ₹3,814 cr of cash and equivalents at Jun-2026 (press release p.2).' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Kampani family controls 57%; foreign funds 17%, domestic funds only 5.5%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoters edged up; domestic institutions have been selling', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Retail and other holders: about a fifth', unit: 'Public (non-institutional) holding (%)', x: 'SH.periods', series: [{ name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'ends', min: 0, max: 25, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (lender format)',
  blocks: [
    { p: 'Screener\'s consolidated rows rebuilt into a lender income statement. "Interest income" is the P&L interest line (loans, bank deposits, bonds). "Fees and other operating income" is everything else in revenue: investment-banking fees, brokerage, wealth and fund fees, fair-value and ARC gains. Operating expenses include fee and commission expense, employee costs, other costs and depreciation. FY24 profit is after the ₹847 cr exceptional ARC loss (in other income on Screener).' },
    { statement: { title: 'Lender P&L and balance sheet, FY15-FY29E', rows: [
      { key: 'aum', name: 'Loans (year-end, consolidated)', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'interestIncome', name: 'Interest income' },
      { key: 'feeIncome', name: 'Fees and other operating income', flag: { type: 'pct', th: 20 } },
      { key: 'sales', name: 'Total revenue', hl: true },
      { key: 'interest', name: 'Finance cost' },
      { key: 'opex', name: 'Operating expenses (incl. depreciation)' },
      { key: 'ppop', name: 'Pre-provision operating profit' },
      { key: 'provisions', name: 'Impairment on financial instruments', flag: { type: 'pct', th: 50 }, inverse: true },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (before minorities)', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'patAttrib', name: 'Attributable profit' },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
      { key: 'netWorth', name: 'Net worth' },
      { key: 'borrowings', name: 'Borrowings' },
      { key: 'roe', name: 'ROE %', fmt: 'pct', flag: { type: 'bps', th: 250 } },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener layout, consolidated; net profit before minorities)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'interest', name: 'Finance cost' },
      { key: 'expenses', name: 'Expenses (incl. impairment)', yoy: true, flag: { type: 'pct', th: 25 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹, attributable)', fmt: 'n2' },
    ] } },
  ],
};

module.exports = { financials, balance, ownershipBase, statements, RD };

if (require.main === module) {
  require('./JMFINANCIL.sotp').syncSotp();
  const B = fs.existsSync(path.join(__dirname, 'JMFINANCIL.research.js')) ? require('./JMFINANCIL.research') : null;
  const report = {
    symbol: 'JMFINANCIL', listing: 'NSE: JMFINANCIL · BSE: 523405', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (Diversified)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
