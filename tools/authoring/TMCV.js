// Authoring source for the Tata Motors Ltd (TMCV, commercial vehicles) initiating-coverage report (as of 30-Sep-2026,
// Q1FY27 basis). Part A (this file): chapters built on reported financials (Screener, standalone incl. the Tata
// Cummins joint operation). Screener's FY25 column is a nine-month year (Jul-2024 to Mar-2025; TMCV.patch.js fixes
// the label). Part B (TMCV.research.js + part2-6, shared TMCV.ctx.js) adds the research chapters. TMCV.mult.js first
// syncs the derived multiples into assumptions.json. Usage: node tools/authoring/TMCV.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'TMCV', 'research');
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('TMCV: model is past the initiation as-of; initiation.json and multiples left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Company filings, Screener.in (standalone incl. Tata Cummins joint operation; FY25 = nine months, Jul-2024 to Mar-2025), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Two years of history, both good ones: revenue ₹77K cr and a 12.9% margin in FY26',
  blocks: [
    { p: 'TMCV has only two statutory years. The company was incorporated on 23-Jun-2024 and the accounts were re-presented as if the demerger had applied from then, so **FY25 covers only nine months (Jul-2024 to Mar-2025)**: Screener\'s FY25 revenue of ₹52,557 cr is three quarters, and FY26 "growth" of 47% is not real. On the company\'s 12-month pro forma basis, revenue was ₹73.3K cr in FY24, ₹69.4K cr in FY25 (HCV volumes fell) and ₹77.4K cr in FY26 (+11%), with EBITDA margins of ~10.7%, 12.0% and 13.2% (company basis incl. grants; 12.9% on Screener\'s basis). FY26 reported profit (₹3,362 cr) is after ₹3,700 cr of exceptional charges, mostly an impairment of the TMF Holdings investment (Tata Capital\'s listing price) and stamp duty on the demerger; before them profit was ₹5,859 cr.' },
    { pair: [
      { type: 'column', title: 'Revenue: FY25 is nine months; FY27E-29E grow 12%, 9%, 5%', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY25', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 12.9% in FY26, 12.3-12.9% in our forecasts', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'FY25', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 8, max: 15, source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'The comparable history: company pro forma, standalone incl. Tata Cummins (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['Wholesales (units)', '–', '3,76,800', '4,28,100', '1,08,700'],
      ['Revenue', '73,303', '69,419', '77,399', '19,329'],
      ['EBITDA (Screener basis)', '7,870', '8,082', '9,978', '2,176'],
      ['EBITDA margin (company basis, incl. grants)', '~10.7%', '12.0%', '13.2%', '11.7%'],
      ['Profit before tax and exceptional items', '–', '–', '8,682', '2,057'],
      ['Net cash, company definition (year-end)', '–', '1,614', '7,451', '7,100'],
    ], source: 'Q4FY26 and Q1FY27 presentations; AR FY26; Emkay (14-May-2026) for FY24-FY25 pro forma revenue and EBITDA' } },
    { callout: '**Our view:** FY26 is a good-cycle year, not a normal one. The margin rose 2-3 points in two years on price discipline, cost cuts and mix, and volumes rose 14% with a GST cut behind them. Q1FY27 showed the other side: commodities took 340bp of margin before price rises and volume clawed most of it back. We forecast margins flat-to-up from here, not a new step up.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'A cash machine at home: capex ~3% of sales, ROCE above 60%; then a €3.8 bn acquisition',
  blocks: [
    { p: 'The Indian CV business needs little capital: investment spending (capex plus expensed R&D) is guided at 2-4% of revenue (₹515 cr, 2.7%, in Q1FY27) and suppliers fund working capital (payables ~19% of revenue). Free cash flow was ₹9.2K cr in FY26 (12% of revenue) and ₹1.1K cr in Q1FY27, helped by an advance on the Indonesia order. The company\'s auto ROCE was 72% in FY26. We model capex of ₹2,600 / 2,900 / 3,100 cr and ROE of {{fin.roe.2|pct}} / {{fin.roe.3|pct}} / {{fin.roe.4|pct}} in FY27-29E, falling only because cash piles up. The capital question is Iveco: the company has guaranteed a ~€3.8 bn (₹41.7K cr) acquisition facility and plans ~€1 bn of new equity, so returns on the enlarged group will be far lower (management targets 30-35% ROCE after integration).' },
    { pair: [
      { type: 'column', title: 'Cash from operations vs capex: capex is a fraction of operating cash', unit: '₹ crore', x: 'fin.labels', from: 'FY25', to: 'FY29E', series: [{ name: 'Cash from operations', ref: 'fin.cfo', fmt: 'num' }, { name: 'Capex', ref: 'fin.capex', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'ROE stays high but dilutes as net cash builds (before Iveco)', unit: 'Return on equity (%)', x: 'fin.labels', from: 'FY26', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct0' }], labels: 'all', source: SRC.co + '. FY26 ROE is on profit after ₹3,700 cr of exceptional items.' },
    ] },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net cash ₹7.1K cr at Jun-2026, plus a Tata Capital stake worth ₹6.2K cr',
  blocks: [
    { p: 'Standalone net cash (company definition) went from ₹1.6K cr at Mar-25 to a ₹0.6K cr net debt at Sep-25 (Q1FY26 alone absorbed ₹3.5K cr of working capital), ₹3.9K cr at Dec-25, ₹7.5K cr at Mar-26 and ₹7.1K cr at Jun-26 after the ₹1,473 cr dividend. Screener\'s treasury (cash + all investments − borrowings incl. leases, ₹14.7K cr at Mar-26) is larger because it also counts ~₹9.8K cr of strategic investments at cost: the GBP300 mn (₹3,510 cr) equity already put into the Iveco bid vehicle, TMF Holdings (net of a ₹2,313 cr impairment), Smart City Mobility, Tata Hitachi and others. Separately, 190.6 mn Tata Capital shares (186.2 mn via TMF Holdings, 4.3 mn direct) were worth ₹6,249 cr at the 30-Sep-2026 close (₹327.95).' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, Screener standalone basis)', head: ['', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.0|num}}', '{{A.netWorth.1|num}}'],
      ['Borrowings incl. leases', '{{A.borrowings.0|num}}', '{{A.borrowings.1|num}}'],
      ['Cash and investments (incl. strategic stakes at cost)', '{{A.cashAndInvestments.0|num}}', '{{A.cashAndInvestments.1|num}}'],
      ['Net fixed assets + CWIP', '{{A.fixedAssets.0|num}} + {{A.cwip.0|num}}', '{{A.fixedAssets.1|num}} + {{A.cwip.1|num}}'],
      ['Inventories', '{{A.inventories.0|num}}', '{{A.inventories.1|num}}'],
      ['Trade payables', '{{A.payables.0|num}}', '{{A.payables.1|num}}'],
    ], source: SRC.co } },
    { callout: '**In the model:** the engine carries Screener\'s treasury (net cash plus strategic investments at book) and adds free cash flow after dividends; our valuation adds the Tata Capital stake\'s market value above book separately. **Off balance sheet:** the guarantee and letter of comfort for the €3.8 bn Iveco facility (₹41,691 cr at Mar-26 rates). Once the tender closes (expected early November 2026) the group takes on acquisition debt of up to ~€3.8 bn against standalone net cash of ₹7.1K cr, before the planned ~€1 bn equity raise and before Iveco\'s own balance sheet.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Tata group 42.6%, Indian institutions 18%, foreign funds 19%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions bought steadily after listing', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters steady at 42.6%', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 30, max: 50, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY25 (nine months) – FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA (Screener basis, excl. grants)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. grants; exceptional items in actuals)' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 30 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' }, { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (standalone incl. Tata Cummins)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA (Screener basis)' }, { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items)' }, { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  require('./TMCV.mult').syncMult();
  const B = fs.existsSync(path.join(__dirname, 'TMCV.research.js')) ? require('./TMCV.research') : null;
  const report = {
    symbol: 'TMCV', listing: 'NSE: TMCV · BSE: 544569', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Automobiles',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
