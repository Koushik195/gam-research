// Authoring source for the Aether Industries initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; no minorities, no patch). Part B
// (AETHER.research.js + part2-6; shared AETHER.ctx.js / AETHER.val.js) adds the research chapters, cover, rating and statement
// notes. Usage: node tools/authoring/AETHER.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'AETHER', 'research');
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('AETHER: model is past the initiation as-of; initiation.json and multiples left unchanged (frozen text).'); process.exit(0); }
const X =fs.existsSync(path.join(__dirname, 'AETHER.val.js')) ? require('./AETHER.val') : null;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const FYS = ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const financials = X && (() => {
  const { A, epsRep, epsU, epsEx, n1, ai } = X;
  const at = (k, y) => A[k][ai(y)];
  return {
    id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue ×3.8 and EPS ×4.8 in six years, a fire-hit FY24 in between; but equity is ×6 since Mar-22 and ROE only ~9%',
    blocks: [
      { p: `Aether grew revenue from ₹302 cr in FY20 to ₹1,160 cr in FY26, ${n1(X.cagr(at('sales', 'FY20'), at('sales', 'FY26'), 6))}% a year. The path was not smooth. FY23 grew only 10% as Chinese competition cut prices of its large-scale products after COVID; FY24 fell 8% when a fire on 29-Nov-2023 shut Site 2 for months (EBITDA margin 22%, EPS ₹6.22). FY25 (+41%) and FY26 (+38%) were driven by contract manufacturing for Baker Hughes, Milliken and others, which rose from ₹154 cr to ₹524 cr in two years. The EBITDA margin is back above 30%. But the IPO (₹627 cr of new money in Jun-2022) and the QIP (₹750 cr, Jun-2023) multiplied equity six-fold, so return on equity is only ~9%: the money is in plants and inventory that have not yet earned their keep.` },
      { pair: [
        { type: 'column', title: 'Revenue: ₹302 cr to ₹1,160 cr; a dip in FY24 (fire)', unit: 'Revenue (₹ crore)', x: FYS, series: [{ name: 'Revenue', values: FYS.map(y => at('sales', y)), fmt: 'num' }], labels: 'all', highlight: 'FY26', source: 'Screener.in (consolidated from FY22; standalone before)' },
        { type: 'line', title: 'EBITDA margin: 22% in the fire year, 31% in FY26', unit: 'EBITDA margin (%), before other income', x: FYS, series: [{ name: 'EBITDA margin', values: FYS.map(y => Math.round(at('ebitdaMargin', y) * 10) / 10), fmt: 'pct' }], labels: 'all', min: 0, max: 40, source: 'Screener.in (exceptional items excluded)' },
      ] },
      { pair: [
        { type: 'column', title: 'EPS: ₹10.5 (FY23) → ₹6.2 (fire) → ₹16.5 (FY26)', unit: 'EPS (₹), reported', x: FYS, series: [{ name: 'EPS', values: FYS.map(y => epsRep[2000 + +y.slice(2)]), fmt: 'n1' }], labels: 'all', source: 'Screener.in (FY21 and earlier standalone)' },
        { type: 'line', title: 'Return on equity: 39% before the IPO, 5-9% since', unit: 'Return on equity (%)', x: FYS, series: [{ name: 'ROE', values: FYS.map(y => Math.round(at('roe', y) * 10) / 10), fmt: 'pct' }], labels: 'all', min: 0, max: 50, source: 'Screener.in (profit ÷ average equity)' },
      ] },
      { exhibit: { type: 'table', title: 'FY24 → FY26: where the profit came from (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Note'], wide: [4], rows: [
        ['Revenue', '{{A.sales.6|num}}', '{{A.sales.7|num}}', '{{A.sales.8|num}}', 'CEM ₹154 → 263 → 524 cr; LSM ₹357 → 462 → 489 cr; FY26 incl. ₹25.8 cr loss-of-profit claim'],
        ['Gross margin (100 − material cost)', '46.3%', '46.9%', '48.2%', 'Contract work and services (₹281 cr in FY26)'],
        ['EBITDA before other income', '{{A.ebitda.6|num}}', '{{A.ebitda.7|num}}', '{{A.ebitda.8|num}}', 'Screener basis (exceptional items excluded)'],
        ['Other income (net of exceptional items)', '{{A.otherIncome.6|num}}', '{{A.otherIncome.7|num}}', '{{A.otherIncome.8|num}}', 'QIP deposit interest ₹34 cr in FY25, ₹4 cr in FY26; forex ₹16 cr in FY26; fire costs −₹14 / −12 / −9 cr'],
        ['Depreciation', '{{A.dep.6|num}}', '{{A.dep.7|num}}', '{{A.dep.8|num}}', 'Sites 3++, 4 and the first Magnum blocks'],
        ['Interest', '{{A.interest.6|num}}', '{{A.interest.7|num}}', '{{A.interest.8|num}}', 'FY26 after ₹10.5 cr capitalised'],
        { hl: true, cells: ['**Net profit**', '**{{A.pat.6|num}}**', '**{{A.pat.7|num}}**', '**{{A.pat.8|num}}**', 'No minority interests'] },
        ['EPS (₹)', String(epsRep[2024]), String(epsRep[2025]), String(epsRep[2026]), `Before fire-related items: ₹${n1(epsEx(2024))} / ${n1(epsEx(2025))} / ${n1(epsEx(2026))}`],
      ], source: 'Screener.in; AR FY26 (notes 30, 31, 33, 38, 53); Q4FY25 results note 4; quarterly decks' } },
      { callout: `**Our view:** the recovery is real (FY26 EPS before fire items ₹${n1(epsEx(2026))}, +33%), and contract manufacturing has turned Aether from a seller of commodity-like intermediates into a contract partner of global majors. But the company has spent ~₹1,500 cr on capex in six years and its return on equity is still under 10%. We forecast EPS of ₹${n1(epsU[0])} / ${n1(epsU[1])} / ${n1(epsU[2])} for FY27-29E: Magnum adds revenue, but also depreciation and interest on new debt.` },
    ],
  };
})();

const seasons = X && {
  id: 'seasons', nav: 'Quarterly pattern', kicker: 'Quarters', title: 'Quarters: contract manufacturing has grown five-fold in nine quarters; large-scale products have gone sideways',
  blocks: [
    { p: 'Aether is not a seasonal business; the quarterly pattern is driven by contract ramp-ups and one-offs. CEM rose from ₹33 cr in Q1FY25 to ₹166 cr in Q1FY27 as Baker Hughes (Site 4) and Milliken (Site 3++) scaled. LSM stayed at ₹110-130 cr a quarter: prices fell after COVID, then rose ~20% after the Middle East conflict of early 2026, while lines were moved to CEM. Q3FY26 included a ₹20.8 cr loss-of-profit insurance claim; Q4FY26 a ₹7 cr inventory loss in a warehouse fire.' },
    { pair: [
      { type: 'stacked', title: 'Revenue by business model, quarterly (₹ cr)', unit: 'Revenue (₹ crore)', x: X.SQ.map(q => q.q), series: [{ name: 'CEM', values: X.SQ.map(q => q.cem), fmt: 'num' }, { name: 'LSM', values: X.SQ.map(q => q.lsm), fmt: 'num' }, { name: 'CRAMS', values: X.SQ.map(q => q.crams), fmt: 'num' }], minLabel: 20, source: 'Company decks and results notes' },
      { type: 'line', title: 'Quarterly EBITDA margin: 24% to 35%', unit: 'EBITDA margin (%)', x: 'Q.labels', series: [{ name: 'EBITDA margin', ref: 'Q.opm', fmt: 'pct0' }], labels: 'all', min: 0, max: 45, source: 'Screener.in' },
    ] },
    { callout: '**What to watch:** our FY27 forecast needs ~₹1,074 cr from Q2-Q4, ~₹358 cr a quarter, against ₹327 cr in Q1FY27. Q2FY27 results (due by mid-November 2026) should show the first Magnum LSM revenue.' },
  ],
};

const balance = X && (() => {
  const { cashPath, FY26: f, Q1 } = X;
  return {
    id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `From ₹373 cr of net cash (Mar-24) to ₹${n0(-cashPath[0])} cr of net debt (Mar-26): capex and inventory ate the QIP`,
    blocks: [
      { p: `Aether raised ₹1,377 cr of equity in 2022-23 and spent it. Bank balances of ₹556 cr at Mar-24 were ₹6 cr at Mar-26; borrowings (working-capital loans, partly used for capex) rose to ₹${n0(f.borrowings)} cr plus ₹${n0(f.leases)} cr of leases, and to ₹${n0(Q1.borrowings)} cr by Jun-26 (₹100 cr of it a new term loan). Working capital is the main problem: inventory of ₹${n0(f.inventories)} cr (345 days of material cost on Screener's basis) and receivables of ₹${n0(f.receivables)} cr. The company counts 179 days of working capital at Mar-26 (194 a year earlier) and targets ~160 days by Mar-27. Operating cash flow was ₹142 cr in FY26 against EBITDA of ₹364 cr; free cash flow was −₹481 cr. CRISIL (AA-/Stable, 23-Sep-2026) expects gearing to stay below 0.5x.` },
      { pair: [
        { type: 'column', title: 'Net cash turned to net debt as the QIP money was spent', unit: 'Net cash (₹ crore), year-end', x: ['Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Net cash', values: [87, 373, 39, Math.round(cashPath[0]), -516], fmt: 'num' }], labels: 'all', highlight: 'Jun-26', source: 'Screener.in (incl. leases); Jun-26: Q1FY27 FAQ borrowings less ~₹5 cr cash (GAM estimate)' },
        { type: 'line', title: 'Inventory and receivable days: very high', unit: 'Days', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Inventory days', values: X.A.inventoryDays.slice(X.ai('FY22')), fmt: 'num' }, { name: 'Receivable days', values: X.A.debtorDays.slice(X.ai('FY22')), fmt: 'num' }], labels: 'last', source: 'Screener.in (inventory days on material cost)' },
      ] },
      { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
        ['Net worth', '{{A.netWorth.5|num}}', '{{A.netWorth.6|num}}', '{{A.netWorth.7|num}}', '{{A.netWorth.8|num}}'],
        ['Borrowings (incl. leases)', '{{A.borrowings.5|num}}', '{{A.borrowings.6|num}}', '{{A.borrowings.7|num}}', '{{A.borrowings.8|num}}'],
        ['Cash and bank balances', '{{A.cashAndInvestments.5|num}}', '{{A.cashAndInvestments.6|num}}', '{{A.cashAndInvestments.7|num}}', '{{A.cashAndInvestments.8|num}}'],
        ['Inventories', '{{A.inventories.5|num}}', '{{A.inventories.6|num}}', '{{A.inventories.7|num}}', '{{A.inventories.8|num}}'],
        ['Trade receivables', '{{A.receivables.5|num}}', '{{A.receivables.6|num}}', '{{A.receivables.7|num}}', '{{A.receivables.8|num}}'],
        ['Trade payables', '{{A.payables.5|num}}', '{{A.payables.6|num}}', '{{A.payables.7|num}}', '{{A.payables.8|num}}'],
        ['Net fixed assets (incl. right-of-use)', '{{A.fixedAssets.5|num}}', '{{A.fixedAssets.6|num}}', '{{A.fixedAssets.7|num}}', '{{A.fixedAssets.8|num}}'],
        ['Capital work in progress', '{{A.cwip.5|num}}', '{{A.cwip.6|num}}', '{{A.cwip.7|num}}', '{{A.cwip.8|num}}'],
      ], source: 'Screener.in (consolidated). Capital commitments ₹335 cr at Mar-26 (AR note 54)' } },
      { callout: `**Cash in the model.** The engine holds working capital at Screener's Mar-26 ratio (~${Math.round(X.F.owcPct)}% of sales, including tax and other current assets) and so needs ~₹190-300 cr a year of extra working capital as revenue grows. With capex of ₹330-350 cr a year, net debt rises to ₹${n0(-cashPath[1])} / ${n0(-cashPath[2])} / ${n0(-cashPath[3])} cr by Mar-27/28/29E (management: +₹200-250 cr of debt in FY27). If the company reaches its 160-day target, the debt would be several hundred crore lower.` },
    ],
  };
})();

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Desai family owns 74.9% after selling 6.8% in Jun-2025; foreign investors have added ~6 points since 2023',
  blocks: [
    { pair: [
      { type: 'line', title: 'Institutions hold ~18% of the shares', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters: 81.8% → 75.0% (minimum public shareholding)', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'all', min: 60, max: 90, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated from FY22 (standalone FY18-21; Screener\'s FY15-17 shell years are left out). EBITDA is before other income; Screener moves the fire-related exceptional items (₹13.8 / 11.9 / 9.0 cr in FY24-26) into other income. Forecast other income is small (no treasury cash, no forex gains); interest is built on average net debt.' },
    { statement: { title: 'Profit & loss, FY18–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 25 }, hl: true }, { key: 'ebitda', name: 'EBITDA (before other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (history net of exceptional items)' }, { key: 'interest', name: 'Interest' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 30 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income (net of exceptional)' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

const statementNotes = {};
module.exports = { financials, seasons, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'AETHER.research.js')) ? require('./AETHER.research') : null;
  const report = {
    symbol: 'AETHER', listing: 'NSE: AETHER · BSE: 543534', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Specialty Chemicals',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, seasons, balance, ownershipBase, statements }) : [financials, seasons, balance, ownershipBase, statements].filter(Boolean),
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
