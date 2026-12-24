// Authoring source for the SPR Auto Technologies (formerly Shriram Pistons & Rings) initiating-coverage report
// (as of 30-Sep-2026, Q1FY27 basis). Part A (this file): chapters built on reported financials (Screener, consolidated;
// net profit attributable to owners; FY26 per-share figures on the post-QIP count with the Aug-2026 QIP money added to
// Mar-26 cash and equity, see SHRIPISTON.patch.js). Part B (SHRIPISTON.research.js + part2-6, shared SHRIPISTON.ctx.js)
// adds the research chapters. SHRIPISTON.val.js first syncs the derived multiples into assumptions.json.
// Usage: node tools/authoring/SHRIPISTON.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'SHRIPISTON', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/SHRIPISTON.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('SHRIPISTON: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar 20(1[6-9]|2\d)$/.test(p) && `${p.slice(-4)}-05-30` <= '2026-09-30');
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated; net profit attributable to owners), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue 2.8x and EPS 6x since FY21: a piston maker that became a margin story, then an acquirer',
  blocks: [
    { p: 'Shriram Pistons\' revenue was ₹1,393 cr in FY16 and ₹1,597 cr in FY21: flat for five years. Since then it has grown 23% a year to ₹4,459 cr in FY26, of which the standalone engine-parts business grew 17% a year (₹3,527 cr in FY26) and acquisitions added the rest (₹932 cr in FY26, including ₹346 cr from the Antolin interiors companies for under three months). The EBITDA margin went from 13.5% (FY21) to 20.8% (FY24) as volumes recovered and costs were held, then eased to 19.6% in FY26 as lower-margin acquired businesses were added. Owners\' EPS rose from ₹19.9 (FY21) to ₹125.4 reported in FY26 (₹119.0 on the post-QIP share count we use). Owners\' profit grew only 9% in FY26 because the Antolin purchase was debt-funded.' },
    { pair: [
      { type: 'column', title: 'Revenue: flat to FY21, then 23% a year', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY26 includes the Antolin interiors companies from 8-Jan-2026.' },
      { type: 'column', title: 'Owners\' profit: ₹89 cr (FY21) to ₹552 cr (FY26)', unit: 'Net profit attributable to owners (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY26 after a ₹27 cr exceptional charge (pre-tax).' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 13.5% to 20.8% in three years, then diluted by acquisitions', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 8, max: 24, source: SRC.co },
      { type: 'line', title: 'ROE: 21-26% in FY23-25, 17.5% in FY26 on QIP-adjusted equity', unit: 'Return on equity (%), owners', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: SRC.co + '. FY26 equity is pro forma for the ₹1,000 cr QIP of Aug-2026 (SHRIPISTON.patch.js).' },
    ] },
    { callout: '**Our view:** the legacy business is excellent: India\'s largest maker of pistons, rings and valves, earning ~21% EBITDA margins and growing faster than engine production. Since 2023 management has been using that cash to buy businesses that do not depend on combustion engines (moulding, EV motors, and in Jan-2026 the Indian interiors and lighting companies of Grupo Antolin for ~₹1,708 cr). The acquired businesses earn lower margins (early teens for interiors), so group margins and returns are falling even as revenue jumps.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Capital allocation: the cash went from capex to acquisitions, funded by ₹1,000 cr of NCDs and a ₹1,000 cr QIP',
  blocks: [
    { p: 'Over FY21-26 the company generated ₹2,350 cr of operating cash and spent ₹738 cr on capex, so the core business funds itself several times over. Through FY23 the surplus piled up as cash and investments (₹719 cr at Mar-23). From FY24 it went into acquisitions: Takahata Precision (62%, Oct-2023), EMF Innovations (EV motors, now 72.58%), TGPEL Precision (Dec-2024) and Karna Intertech (Apr-2025), and then the three Antolin India companies (₹1,708 cr, Jan-2026), which were paid for with ₹1,000 cr of listed NCDs and cash. In Aug-2026 the company raised ₹1,000 cr through a QIP at ₹4,280 a share, partly for further acquisitions. Management guides capex of ~₹200 cr a year "more than less"; we model ₹300 cr a year including the acquired businesses.' },
    { pair: [
      { type: 'column', title: 'Operating cash has covered capex every year', unit: '₹ crore', x: 'A.labels', from: 'FY16', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 28% at the FY24 peak, 21% in FY26 after the acquisitions', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 35, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', '804', '1,546', '2,350'],
      ['Capex (cash)', '236', '502', '738'],
      ['Acquisitions and other investing, net (incl. Antolin ₹1,708 cr and treasury moves)', '39', '2,120', '2,159'],
      ['Dividends paid', '57', '121', '178'],
      { hl: true, cells: ['**Left before borrowing and equity**', '**+472**', '**−1,197**', '**−725**'] },
      ['Memo: NCDs issued (Jan-2026); QIP (Aug-2026, FY27)', '', '+1,000', '+1,000; +1,000'],
    ], source: 'Screener.in cash flow (consolidated; investing cash less capex shown as acquisitions and other investing); AR FY26 note 48 (Antolin consideration); Q4FY26 call (NCDs); QIP filing (20-Aug-2026).' } },
    { callout: '**The capital question:** the legacy business earns far more than its cost of capital, but shareholders now own a group where ~₹1,323 cr of the balance sheet is goodwill from acquisitions that earn early-teens margins. The Antolin companies made ₹8.6 cr of profit on ₹1,314 cr of pro forma FY26 revenue (AR FY26 note 48) and were bought for ~1.3x that revenue. They have to reach mid-teens margins for the deal to pay back. The ₹1,000 cr QIP adds cash for more deals: the returns on what is bought next will decide whether group ROCE stabilises near 20% or keeps falling.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'From net cash to ~₹550 cr of net debt (Jun-26) and back to net cash after the QIP',
  blocks: [
    { p: 'Until FY25 the company had more cash and investments than borrowings (Screener definition, including leases). The Antolin purchase changed that: at Mar-2026 borrowings were ₹1,968 cr (including the ₹1,000 cr of NCDs, repayable ₹500 cr after 18 months and ₹500 cr after 24 months; rated AA+/Stable by India Ratings) and cash and investments ₹1,171 cr. The company put net debt at ~₹550 cr in June 2026. The ₹1,000 cr QIP of 20-Aug-2026 turns that into net cash of roughly ₹450 cr; we add it to Mar-26 cash and equity in the model (pro forma). Goodwill of ₹1,323 cr sits in fixed assets. Working capital lengthened with Antolin: receivables 68 days (60 in FY25), inventory 111 days, payables 121 days.' },
    { pair: [
      { type: 'line', title: 'Inventory days down from 175 (FY21) to ~111', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Net cash (+) / net debt (−): the Antolin dip and the QIP refill', unit: 'Cash and investments less borrowings incl. leases (₹ crore)', x: ['Mar-24', 'Mar-25', 'Mar-26', 'Mar-26 pro forma QIP'], series: [{ name: 'Net cash', values: [490, 580, -797, 203], fmt: 'num' }], labels: 'all', source: 'Screener.in balance sheet (Screener definition); pro forma for the ₹1,000 cr QIP (GAM). Company net debt ~₹550 cr at Jun-26 (Q1FY27 call).' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26 (pro forma)'], rows: [
      ['Net worth (owners)', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and investments', '{{A.cashAndInvestments.7|num}}', '{{A.cashAndInvestments.9|num}}', '{{A.cashAndInvestments.10|num}}', '{{A.cashAndInvestments.11|num}}'],
      ['Net fixed assets (incl. goodwill)', '{{A.fixedAssets.7|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Inventories', '{{A.inventories.7|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade receivables', '{{A.receivables.7|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}', '{{A.receivables.11|num}}'],
      ['Trade payables', '{{A.payables.7|num}}', '{{A.payables.9|num}}', '{{A.payables.10|num}}', '{{A.payables.11|num}}'],
    ], source: SRC.co + '. Mar-26 net worth and cash include the ₹1,000 cr QIP of Aug-2026 (pro forma; reported net worth ~₹2,901 cr, cash and investments ~₹1,171 cr).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Shriram family 43.75% (~41.5% after the QIP); foreign funds up from 1% to 8%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds up from 1.1% to 8.2% since Dec-2023', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter stake: 46.75% to 43.75% in Sep-2024', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 35, max: 55, source: 'BSE shareholding pattern, Screener.in. We have not found the disclosure behind the Sep-2024 change.' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income incl. exceptional items (forecast: net of minorities, grossed up for tax)', flag: { type: 'pct', th: 40 } },
      { key: 'interest', name: 'Finance cost' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (owners)', hl: true, flag: { type: 'pct', th: 30 } },
      { key: 'eps', name: 'EPS (₹; FY26 onwards on post-QIP shares)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income incl. exceptional items' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit (owners)', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./SHRIPISTON.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'SHRIPISTON.research.js')) ? require('./SHRIPISTON.research') : null;
  const report = {
    symbol: 'SHRIPISTON', listing: 'NSE: SHRIPISTON · BSE: 544344', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Automobiles & components',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  // research JSONs write rupees as 'Rs'; show them as ₹ in the report
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/(^|[^A-Za-z])Rs ?(?=[0-9~])/g, '$1₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
