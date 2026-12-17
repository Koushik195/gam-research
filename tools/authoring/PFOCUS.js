// Authoring source for the Prime Focus initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file + PFOCUS.partA2.js): chapters built on reported financials (Screener, consolidated, with PFOCUS.patch.js:
// Net Profit = profit attributable to owners; FY26 EPS on the 77.877 cr shares in issue on 30-Sep-2026).
// Part B (PFOCUS.research.js + part2-6, ctx / ctx2) adds the research. PFOCUS.val.js writes the derived multiples first.
// Usage: node src/model.js PFOCUS && node tools/authoring/PFOCUS.js && node src/model.js PFOCUS
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'PFOCUS', 'research');
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue has grown 8% a year since FY20, but shareholders earned a profit in only three of the last eleven years',
  blocks: [
    { p: 'Revenue was ₹2,928 cr in FY20 and ₹4,676 cr in FY26, growth of 8% a year, but the path was rough: +37% in FY23, then −15% and −9% in FY24 and FY25 after the Hollywood writers\' and actors\' strikes of 2023 stopped film production, then +30% in FY26. Operating EBITDA followed: ₹975 cr in FY23, ₹253 cr in FY24, ₹787 cr in FY25 and a record **₹1,424 cr (30.4% of revenue) in FY26**. Much less reached shareholders. Depreciation (₹658 cr) and finance costs (₹515 cr) took four-fifths of FY26 EBITDA, and outside holders of DNEG took ₹83 cr. **Profit attributable to owners was ₹219 cr in FY26; it was positive in only three of the eleven years since FY16, and the eleven years together add up to a loss of about ₹1,040 cr.**' },
    { pair: [
      { type: 'column', title: 'Revenue: two strike years, then a record', unit: 'Revenue from operations, consolidated (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num', growth: true }], source: SRC.co },
      { type: 'column', title: 'Profit for shareholders: three good years in eleven', unit: 'Profit attributable to owners (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + '. After minorities and exceptional items' },
    ] },
    { pair: [
      { type: 'line', title: 'Margin: 21-24% in normal years, 6% in the strike year, 30% in FY26', unit: 'Operating EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', source: SRC.co },
      { type: 'waterfall', title: 'Where FY26 EBITDA went', unit: '₹ crore, FY26', x: ['EBITDA', 'Depreciation', 'Finance costs', 'Other income, FX, one-offs', 'Tax', 'Outside holders', 'Shareholders'], series: [{ name: '₹ crore', values: [1424, -658, -515, 84, -33, -83, 219] }], fmt: 'num', totalFmt: 'num', source: 'AR FY26 consolidated P&L. Other income ₹34 cr and foreign-exchange gain ₹75 cr, less exceptional items ₹25 cr' },
    ] },
    { callout: '**Our view:** FY26 was the best year in the company\'s history, and it still earned only ₹2.81 a share on today\'s share count. The business makes a good operating margin; the balance sheet and the equipment and software it must keep replacing take most of it. Whether FY26\'s 30% margin is the new normal or a peak is the main forecasting question; Q1FY27 came in at 23.8%, level with a year earlier.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Cash: working capital has absorbed about ₹3,600 cr in six years, more than the debt the company added',
  blocks: [
    { p: 'Three things use the cash. **Working capital** is the largest: in every year from FY21 to FY26 it took money, ₹3,594 cr in all, as unbilled revenue, advances to film productions and "line production" balances grew. **Capital spending** was ₹305 cr, ₹365 cr and ₹532 cr in FY24-FY26 (11% of FY26 revenue); ₹319 cr of the FY26 figure was software the group wrote and capitalised, the rest mostly computers for rendering. **Lease payments** were ₹190 cr in FY26. Against this, cash from operations before interest was ₹1,024 cr in FY26, the most the company has ever generated, and interest paid was ₹445 cr. The company has never paid a dividend in the years we can see.' },
    { pair: [
      { type: 'column', title: 'Operating cash against capital spending', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co + '. Cash from operations is before interest paid' },
      { type: 'column', title: 'Working capital has taken cash every year', unit: 'Change in working capital in the cash-flow statement (₹ crore)', x: 'A.labels', from: 'FY19', series: [{ name: 'Working-capital change', ref: 'A.wcChange', fmt: 'num' }], labels: 'all', source: 'Screener.in cash-flow schedule' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26'], rows: [
      ['Cash from operations (before interest)', '{{A.cfo.9|num}}', '{{A.cfo.10|num}}', '{{A.cfo.11|num}}'], ['of which working-capital change', '{{A.wcChange.9|num}}', '{{A.wcChange.10|num}}', '{{A.wcChange.11|num}}'],
      ['Capex (fixed assets and software)', '{{A.capex.9|num}}', '{{A.capex.10|num}}', '{{A.capex.11|num}}'],
      { hl: true, cells: ['**Free cash flow before interest and leases**', '{{A.fcfCalc.9|num}}', '{{A.fcfCalc.10|num}}', '{{A.fcfCalc.11|num}}'] },
      ['Lease payments', '–', '225', '190'], ['Finance costs (P&L)', '{{A.interest.9|num}}', '{{A.interest.10|num}}', '{{A.interest.11|num}}'],
      ['Borrowings incl. leases at year end', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'], ['Memo: equity raised', '–', '911 (in DNEG)', '389 (preferential issue)'],
    ], source: 'Screener.in; AR FY26 cash-flow statement (PDF p310). FY24 lease payments not taken from the filings' } },
    { callout: '**The capital question:** after interest and leases, even the record FY26 left almost nothing: ₹492 cr of free cash flow against ₹445 cr of interest paid and ₹190 cr of lease payments. The company says the working-capital build "is primarily towards content investments" and "is expected to significantly come down over the next twelve months driven by the release and monetisation of such key projects" (Q4FY26 presentation, 29-May-2026). That would change the picture, and it has not happened yet: net debt on the company\'s measure rose from ₹4,017 cr in March 2026 to ₹4,376 cr in June 2026.' },
  ],
};

module.exports = { financials, capital, RD, SRC };
Object.assign(module.exports, require('./PFOCUS.partA2'));

if (require.main === module) {
  require('./PFOCUS.val').syncValuation();
  const P = module.exports, B = require('./PFOCUS.research');
  const parts = { financials: P.financials, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const report = { symbol: 'PFOCUS', listing: 'NSE: PFOCUS · BSE: 532748', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Media', cover: B.cover, sections: B.sections(parts), statementNotes: B.statementNotes };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/\bRs ?(?=\d)/g, '₹')); // research JSONs use Rs; the report uses ₹
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
