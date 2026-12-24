// Authoring source for the Chalet Hotels initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file + CHALET.partA2.js): chapters built on reported financials (Screener, consolidated; no patch is needed:
// FY26 profit / EPS = 21.89 cr shares, the actual count). Part B (CHALET.research.js + part2-6, ctx / ctx2) adds the research.
// Usage: node tools/authoring/CHALET.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'CHALET', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/CHALET.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('CHALET: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Core revenue has doubled since FY20, but the FY26 profit of ₹645 cr is not a base: flats and tax credits made much of it',
  blocks: [
    { p: 'Chalet earned ₹981 cr of revenue and ₹100 cr of profit in FY20, then lost ₹139 cr and ₹81 cr in the two Covid years. Revenue recovered to ₹1,128 cr in FY23 and ₹1,718 cr in FY25. FY26 shows ₹2,770 cr, but **₹738 cr of that is flats in Bengaluru handed over once**; hotels and offices together made ₹2,037 cr (+19%). The reported profits need two repairs. FY25 (₹142 cr) carries a one-time, non-cash deferred-tax charge of ₹202 cr after the law on indexation changed; without it profit was about ₹345 cr (₹15.8 a share). FY26 (₹645 cr) includes ₹273 cr of flat EBITDA and a 21% tax rate helped by tax credits; PL Capital puts the core EPS at **₹17.6 against the reported ₹29.5**.' },
    { pair: [
      { type: 'column', title: 'Revenue: the FY26 jump is mostly flats', unit: 'Revenue from operations, consolidated (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num', growth: true }], source: SRC.co },
      { type: 'column', title: 'Reported profit: distorted in both FY25 and FY26', unit: 'Net profit, reported (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY25 after a ₹202 cr deferred-tax charge; FY26 with ₹273 cr of flat EBITDA' },
    ] },
    { pair: [
      { type: 'line', title: 'Margin: 40-43% for four years', unit: 'Operating EBITDA margin, consolidated (%)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'EPS before one-offs grew much more slowly than reported', unit: '₹ per share', x: ['FY24', 'FY25', 'FY26'], series: [{ name: 'Reported', values: [13.5, 6.5, 29.5], fmt: 'n1' }, { name: 'Before one-offs', values: [13.5, 15.8, 17.6], fmt: 'n1' }], labels: 'all', source: 'Screener.in; AR FY26 (deferred tax); PL Capital 30-Jul-2026 (FY26 ex-residential). FY24 tax was close to nil' },
    ] },
    { callout: '**Our view:** the core business is sound and growing: EBITDA without flats went from ₹468 cr in FY23 to ₹915 cr in FY26, about 25% a year, helped by new offices and two acquired resorts. But nobody should value the share on FY26 earnings. At ₹845 the "low" trailing P/E is an artefact; on core FY26 EPS the stock trades at about 48 times.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: '₹3,000 cr of building in three years will absorb nearly all the cash; the payoff comes in two waves, FY28 and FY30',
  blocks: [
    { p: 'An owner of hotels has to keep building to grow. Chalet spent ₹969 cr on fixed assets in FY25 (including the Rishikesh resort) and ₹338 cr in FY26. Management now plans **about ₹3,000 cr over FY27-29**, "largely funded through internal accruals"; ICRA expects ₹800-850 cr a year and more than ₹4,000 cr over five years. We model ₹2,750 cr. At Jun-2026 ₹1,091 cr of the ₹2,041 cr of net debt sat in assets that do not yet earn. The first wave (Taj at Delhi airport, the CIGNUS II offices) opens from Q4FY27; the second (Ritz-Carlton Hyderabad, Hyatt Airoli) in Q4FY29, after our valuation year.' },
    { pair: [
      { type: 'column', title: 'Operating cash has covered capex in most years', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co + '. Operating cash in FY24-26 includes advances from flat buyers' },
      { type: 'stacked', title: 'Half of net debt funds assets that do not earn yet', unit: 'Company net debt by use (₹ crore)', x: ['Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Operating assets', values: [1177, 1149, 1311, 1095, 949], fmt: 'num' }, { name: 'Under construction', values: [1260, 1360, 680, 826, 1091], fmt: 'num' }], source: 'AR FY26 (capital structure table); Q1FY27 call (30-Jul-2026)' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26'], rows: [
      ['Cash from operations', '{{A.cfo.9|num}}', '{{A.cfo.10|num}}', '{{A.cfo.11|num}}'], ['Capex (fixed assets)', '{{A.capex.9|num}}', '{{A.capex.10|num}}', '{{A.capex.11|num}}'],
      { hl: true, cells: ['**Free cash flow (operations less capex)**', '{{A.fcfCalc.9|num}}', '{{A.fcfCalc.10|num}}', '{{A.fcfCalc.11|num}}'] },
      ['Borrowings incl. leases at year end', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'], ['Memo: equity raised (3-Apr-2024)', '–', '~1,000', '–'],
    ], source: 'Screener.in; AR FY25' } },
    { callout: '**The capital question:** returns. Core EBITDA of ₹915 cr on about ₹6,000 cr of capital employed is a pre-depreciation return of ~15%. New hotels usually need three years to reach normal occupancy, so spending ₹3,000 cr now lowers returns until FY29-30. The one clear plus: offices built on land the company already owned (Powai, Sahar, Whitefield) cost little land money and let quickly.' },
  ],
};

module.exports = { financials, capital, RD, SRC };
Object.assign(module.exports, require('./CHALET.partA2'));

if (require.main === module) {
  const P = module.exports, B = require('./CHALET.research');
  const parts = { financials: P.financials, capital: P.capital, balance: P.balance, ownershipBase: P.ownershipBase, statements: P.statements };
  const report = { symbol: 'CHALET', listing: 'NSE: CHALET · BSE: 542399', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Consumer services', cover: B.cover, sections: B.sections(parts), statementNotes: B.statementNotes };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/\bRs ?(?=\d)/g, '₹')); // research JSONs use Rs; the report uses ₹
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
