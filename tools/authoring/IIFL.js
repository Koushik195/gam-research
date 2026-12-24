// Authoring source for the IIFL Finance initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Lender engine (src/forecast-lender.js), consolidated: IIFL Finance standalone (gold loans, secured MSME, run-off books)
// + IIFL Home Finance (~80%) + IIFL Samasta Finance (microfinance). AUM includes off-book (assigned / co-lent) loans.
// Part A (this file): chapters built on reported financials (Screener consolidated + company presentations).
// Part B (IIFL.research.js + part2-6, shared IIFL.ctx.js) adds the research chapters.
// Usage: node tools/authoring/IIFL.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'IIFL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'IIFL.json'), 'utf8'));
const SRC = { co: 'IIFL Finance presentations (Q4FY26, Q1FY27), Screener.in (consolidated), GAM Research', est: 'Company, Screener.in; GAM Research estimates (FY27-29E)' };
const ai = l => M.annual.labels.indexOf(l), fix = l => M.fin.labels.indexOf(l);
const tA = (k, l, f = 'num') => `{{A.${k}.${ai(l)}|${f}}}`, tF = (k, l, f = 'num') => `{{fin.${k}.${fix(l)}|${f}}}`;
const BSY = ['FY22', 'FY24', 'FY25', 'FY26'].filter(l => ai(l) >= 0);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'A V-shaped record: the embargo year FY25, a record FY26, and a stronger run-rate in Q1FY27',
  blocks: [
    { p: 'IIFL Finance\'s consolidated profit (before minorities) rose from ₹1,188 cr in FY22 to ₹1,608 cr in FY23 and ₹1,974 cr in FY24, then fell 71% to ₹578 cr in FY25, the year the RBI stopped it lending against gold for six months and the microfinance arm made almost nothing. FY26 recovered to a record ₹1,817 cr as the gold book was rebuilt into a record gold price; Q1FY27 alone made ₹713 cr (₹675 cr after minorities), an annual rate above ₹2,800 cr. The record is real, but it is two years old: the franchise has not yet shown it can grow through a full year without a shock somewhere.' },
    { pair: [
      { type: 'column', title: 'Profit: the embargo year, then a record', unit: 'Consolidated net profit before minorities (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', highlight: 'FY25', source: SRC.est },
      { type: 'line', title: 'ROE: back above 15% on our forecasts', unit: 'Return on average attributable equity (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 25, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'Total income rebuilt on gold and off-book fees', unit: 'Revenue = interest income + fees & other operating income (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Total income', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'Cost-to-income: high for a lender, slowly falling', unit: 'Operating expenses ÷ net total income (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Cost-to-income', ref: 'fin.costToIncome', fmt: 'pct' }], labels: 'all', min: 20, max: 60, source: SRC.est },
    ] },
    { callout: '**Our view:** IIFL earns its money in three different ways: interest on the loans it keeps (about two-thirds of AUM), fees and gains on the loans it sells or co-lends to banks (the other third), and a branch network that costs ~3.4% of AUM to run. The gold book is the profit engine; housing is the ballast; microfinance is the swing factor. We forecast EPS of {{F.eps.0|n1}} / {{F.eps.1|n1}} / {{F.eps.2|n1}} for FY27-29E and ROE of {{F.roe.0|pct0}}-{{F.roe.2|pct0}}: inside management\'s 16-20% FY27 range and its 18-20% FY28-29 range, but with no equity raise in the base and credit cost held above the company\'s 3-year target.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹93,000 crore balance sheet carrying a ₹1.16 lakh crore loan franchise',
  blocks: [
    { p: 'At Jun-2026 the group\'s balance sheet was ₹92,853 cr: ₹76,610 cr of loans on its books, ₹4,891 cr of cash, ₹5,842 cr of investments (largely retained interests and pass-through certificates from loans sold, and treasury). It was funded by ₹14,623 cr of shareholders\' equity, ₹1,745 cr of minority interest (mainly the ~20% of IIFL Home Finance owned outside the group), and ₹73,994 cr of debt securities, bank borrowings and subordinated debt. A further ₹40,531 cr of loans it originated sit on banks\' balance sheets (assigned or co-lent), which is why AUM (₹1,15,523 cr) is much larger than the loan book.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, at March)', head: ['', ...BSY.map(l => `Mar-${l.slice(2)}`)], rows: [
      ['AUM (incl. off-book loans)', ...BSY.map(l => tF('aum', l))],
      ['Shareholders\' equity (attributable)', ...BSY.map(l => tA('netWorth', l))],
      ['Borrowings', ...BSY.map(l => tA('borrowings', l))],
      ['Total assets', ...BSY.map(l => tA('totalAssets', l))],
      ['Borrowings ÷ equity (x)', ...BSY.map(l => tF('debtEquity', l, 'n2'))],
      ['Equity ÷ AUM (%)', ...BSY.map(l => tF('equityToAum', l, 'pct'))],
    ], source: SRC.co } },
    { pair: [
      { type: 'stacked', title: 'Borrowings and equity', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'num' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'num' }], minLabel: 6, source: SRC.est },
      { type: 'line', title: 'Operating cash flow swings with loan growth', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (consolidated)' },
    ] },
    { callout: '**Read this right:** for a lender new loans are an operating outflow, so operating cash flow is negative in growth years. What matters is capital. The binding constraint is the parent: IIFL Finance standalone had a capital adequacy ratio of 17.1% in Jun-2026 against a 15% minimum, while IIFL Home Finance had 41.7%. Shareholders approved an enabling resolution to raise equity at the 24-Jul-2026 AGM. We do not put a raise in the base case (no size or timing was disclosed by 30-Sep-2026); the valuation chapter shows what a ₹3,000 cr raise would do.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: founders 25%, Fairfax 15%, and a large institutional float',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign holdings fell in Q1FY27', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters steady at ~25%', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 35, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (lender format)',
  blocks: [
    { p: 'Screener\'s NBFC layout, rebuilt into a lender income statement. Revenue = interest income + fees and other operating income (mainly income on assigned and co-lent loans); operating expenses include depreciation; provisions = impairment on financial instruments. AUM is the consolidated loan AUM reported by the company, including off-book loans, so yield, NIM and credit cost below are on total AUM (on-book loans are ~65% of it) and read lower than the company\'s on-book ratios.' },
    { statement: { title: 'Lender P&L and balance sheet', rows: [
      { key: 'aum', name: 'AUM (year-end, incl. off-book)', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'sales', name: 'Total income' },
      { key: 'interest', name: 'Interest expense' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'feeIncome', name: 'Fees & other operating income' },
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
      { key: 'creditCost', name: 'Credit cost (impairment ÷ average AUM) %', fmt: 'pct', flag: { type: 'bps', th: 40 }, inverse: true },
      { key: 'roe', name: 'ROE %', fmt: 'pct', flag: { type: 'bps', th: 400 } },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener NBFC layout)', rows: [
      { key: 'sales', name: 'Total income', yoy: true, flag: { type: 'pct', th: 40 }, hl: true },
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
  const B = fs.existsSync(path.join(__dirname, 'IIFL.research.js')) ? require('./IIFL.research') : null;
  const report = {
    symbol: 'IIFL', listing: 'NSE: IIFL · BSE: 532636', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (NBFCs)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
