// Authoring source for the Fine Organic Industries initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; subsidiaries wholly owned, JVs equity-
// accounted, so no minorities). Part B (FINEORG.research.js + part2-6, shared FINEORG.ctx.js / ctx2.js) adds the research
// chapters. FINEORG.val.js first writes the derived multiples into assumptions.json. Usage: node tools/authoring/FINEORG.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'FINEORG', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/FINEORG.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('FINEORG: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar 20(1[9]|2[0-6])$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'One boom year, then three flat ones: revenue ₹3,023 cr in FY23 and ₹2,366 cr in FY26; EPS ₹202 then ₹136',
  blocks: [
    { p: 'Fine Organic\'s revenue grew from ₹1,038 cr in FY20 to ₹1,876 cr in FY22 as the Patalganga plant came on stream, then jumped 61% to ₹3,023 cr in FY23. That year was exceptional: after Covid, Western rivals ran short of raw materials while Fine had stocked up, so it sold more at much higher prices; the EBITDA margin (before other income) reached 27% and EPS ₹202. The chairman calls it "not a normal year" and "not a benchmark". Prices then fell back: revenue dropped 30% in FY24 and has crept up only 7% and 4% since, because every plant has been full. EBITDA fell from ₹829 cr (FY23) to ₹480 cr (FY26) and the margin to 20%, the top of the 18-20% range management calls sustainable. Profit held up better than EBITDA (₹410-417 cr in FY24-26) because interest on a growing cash pile lifted other income from ₹33 cr (FY22) to ₹124 cr (FY26), 23% of pre-tax profit.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹3,023 cr in FY23, ₹2,366 cr in FY26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: ₹618 cr peak (FY23), ₹410-417 cr since', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 27% in FY23, 20% in FY26 (management: 18-20% sustainable)', unit: 'EBITDA margin, excl. other income (%)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 10, max: 30, source: SRC.co },
      { type: 'column', title: 'Other income ₹33 cr (FY22) to ₹124 cr (FY26): interest on cash', unit: 'Other income (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Other income', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY26 includes the ₹7 cr insurance exceptional item (Screener).' },
    ] },
    { callout: '**Our view:** Fine is a high-quality, debt-free additive maker whose earnings have not grown for three years because it has had no room to grow. FY27 profit will rise on prices (Q1FY27: revenue +18%, EBITDA +42%), but volume growth waits for the SEZ plant in the second half of FY28. Until then, the earnings line is set by vegetable-oil prices and how fast Fine passes them on.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Five years of light capex and cash hoarding; now ₹700-750 cr for the SEZ and a US plant still to be priced',
  blocks: [
    { p: 'Over FY22-FY26 Fine generated ₹1,821 cr of operating cash and spent only ₹498 cr on capex (Screener basis) and ₹127 cr on dividends. The rest built cash and bank deposits of ~₹1,450 cr by March 2026 (more than half of net worth). That is why return on capital (Screener ROCE) fell from 65% in FY23 to 21% in FY26: the plants still earn well, but a growing share of capital is cash earning ~6-7%. The next five years look very different: the JNPA SEZ plant (₹700-750 cr, mostly phase 1), a "world-scale" US plant on 160 acres in South Carolina in three phases (cost not yet announced), an 80% stake in Oleofine Organics in Malaysia (~₹83 cr) and a Thailand JV expansion. Consolidated capital work in progress was still only ₹62.5 cr at March 2026: the CFO said the SEZ spending would show "in the coming quarters".' },
    { pair: [
      { type: 'column', title: 'Operating cash ₹1,821 cr vs capex ₹498 cr in FY22-FY26', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 65% in FY23, 21% in FY26 as cash piled up', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 70, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went, FY22-FY26 (₹ crore)', head: ['', 'FY22-FY23', 'FY24-FY26', 'Five years'], rows: [
      ['Cash from operations', '552', '1,269', '1,821'],
      ['Capex (Screener: CFO less free cash flow)', '142', '356', '498'],
      ['Dividends paid', '62', '65', '127'],
      { hl: true, cells: ['**Left over (into cash and deposits)**', '**348**', '**848**', '**1,196**'] },
      ['Memo: investment in the SEZ subsidiary to May-2026', '', '', '~192.5'],
    ], source: 'Screener.in cash flow (consolidated); Q4FY26 call (SEZ subsidiary)' } },
    { callout: '**The capital question:** we model capex of ₹{{as.capex.0|num}} / ₹{{as.capex.1|num}} / ₹{{as.capex.2|num}} cr (SEZ plus maintenance; no US plant until its cost is known) and an 8% payout. Free cash flow is ₹{{F.fcf.0|num}} / ₹{{F.fcf.1|num}} / ₹{{F.fcf.2|num}} cr and net cash stays above ₹1,300 cr, so funding is not the issue. Execution is: the same small promoter-led team is building the SEZ, planning the US plant and taking over Malaysia. ROE drifts to {{F.roe.1|pct0}} in FY28E before the SEZ earns.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'No real debt, ~₹1,450 cr of cash and deposits, and inventory that rose to 104 days',
  blocks: [
    { p: 'At March 2026 Fine had ₹2,664 cr of net worth, ₹1,449 cr of cash and bank balances (₹188 cr cash and ₹1,261 cr bank deposits, AR FY26) and another ₹67 cr of long-dated deposits in other financial assets. Borrowings of ₹68 cr on Screener are mostly lease liabilities after new leases in FY26 (right-of-use assets rose from ₹2.6 cr to ₹22.6 cr). Working capital is heavy and getting heavier: inventory days rose from 72 (FY22) to 104 (FY26) because Fine keeps safety stocks of vegetable oils and finished goods for 110+ countries; receivables are steady at ~54 days. Contingent liabilities are small (₹8.9 cr of tax matters, standalone) and capital commitments ₹43.5 cr (standalone, AR FY26 note 41).' },
    { pair: [
      { type: 'line', title: 'Inventory 104 days, receivables 54 days, payables 45 days', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Cash and investments ~₹1,490 cr; borrowings (leases) ₹68 cr', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash and investments', ref: 'A.cashAndInvestments', fmt: 'num' }, { name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings (mostly leases)', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank balances', '{{A.cash.7|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments (mostly JV equity)', '{{A.investments.7|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.7|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.7|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
      ['Inventories', '{{A.inventories.7|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade receivables', '{{A.receivables.7|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}', '{{A.receivables.11|num}}'],
    ], source: SRC.co + '. FY25 cash excludes ₹219 cr of long-dated deposits held in other financial assets (AR FY26).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the founding families hold 75%, mutual funds ~11%; a thin free float',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoters: 75.0% every quarter (the legal maximum)', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'all', min: 60, max: 80, source: 'BSE shareholding pattern, Screener.in' },
      { type: 'line', title: 'Institutions: DIIs ~12%, FIIs ~4-5%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY20–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation', flag: { type: 'pct', th: 30 } },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 15 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 10 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  require('./FINEORG.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'FINEORG.research.js')) ? require('./FINEORG.research') : null;
  const report = {
    symbol: 'FINEORG', listing: 'NSE: FINEORG · BSE: 541557', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Specialty Chemicals',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
