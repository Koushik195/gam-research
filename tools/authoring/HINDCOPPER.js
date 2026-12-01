// Authoring source for the Hindustan Copper initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; no patch needed: there are no
// minorities, so Net Profit = profit for EPS and the engine's share count, FY26 profit ÷ EPS = 96.74 cr, is within 0.05% of
// the actual 96.70 cr). Part B (HINDCOPPER.research.js + part2-6, shared HINDCOPPER.ctx.js) adds the research chapters.
// HINDCOPPER.val.js first syncs the build-implied revenue and margin paths and the derived multiples into assumptions.json.
// Usage: node tools/authoring/HINDCOPPER.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'HINDCOPPER', 'research');
const M = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'HINDCOPPER.json'), 'utf8'));
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar 20(1[6-9]|2\d)$/.test(p) && `${p.slice(-4)}-05-30` <= '2026-09-30');
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const A = M.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sum = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const cfo = sum('cfo', 'FY21', 'FY26'), capex = sum('capex', 'FY21', 'FY26'), divs = sum('dividendsPaid', 'FY21', 'FY26');
const tre = i => (A.cash[i] || 0) + (A.investments[i] || 0) - (A.borrowings[i] || 0);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Earnings follow the copper price: EBITDA ₹−242 cr in FY20, ₹547 cr in FY24, ₹1,463 cr in FY26',
  blocks: [
    { p: 'Hindustan Copper sells one thing, copper in concentrate (MIC), at a price set off the LME. Volume has barely moved: it sold 25,630 t of MIC in FY24, 24,457 t in FY25 and 27,369 t in FY26. So profit follows the price. FY20, the year the Ghatsila and Dahej smelters were suspended, was a loss (EBITDA ₹−242 cr, net loss ₹569 cr). From FY21 HCL stopped smelting and sold concentrate, and EBITDA stayed at ₹410-550 cr a year in FY21-24 while the LME moved between ~$7,000 and ~$9,700 (fiscal-year averages). FY25 (LME $9,369) gave ₹738 cr; FY26 (LME $10,817, rising every quarter, with smelters paying miners above LME) ₹1,463 cr, a 47.5% margin, net profit ₹919 cr (EPS ₹9.5) after a ₹96 cr one-off provision for retirees\' medical benefits. Q1FY27, at LME $13,349, gave EBITDA ₹508 cr (54% margin).' },
    { pair: [
      { type: 'column', title: 'EBITDA: doubled in FY26 on price, not volume', unit: 'EBITDA (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: a ₹569 cr loss in FY20, ₹919 cr in FY26', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY26 after a ₹95.75 cr exceptional provision (₹68 cr after tax).' },
    ] },
    { pair: [
      { type: 'column', title: 'Revenue: ₹3,078 cr in FY26, +49% on +12% volume', unit: 'Revenue from operations (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: −29% in FY20, 48% in FY26', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct0' }], labels: 'all', source: SRC.co + '. HCL\'s own "EBITDA" includes other income (₹1,534 cr in FY26).' },
    ] },
    { callout: '**Our view:** HCL\'s costs are mostly fixed in rupees (contract mining, wages, power) and its price is in dollars, so a 10% move in the LME moves EBITDA by ~15-20%. That leverage worked in its favour in FY26-Q1FY27. Volume, which management controls, has gone sideways for five years. The question for the valuation is how much of today\'s profit is price, and whether the 12.2 Mtpa expansion arrives before the price cycle turns.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: `From survival to expansion: ₹${n0(cfo)} cr of operating cash in FY21-26; a ₹7,189 cr plan for the next five years`,
  blocks: [
    { p: `Over FY21-26 HCL generated ₹${n0(cfo)} cr of operating cash (Screener basis), spent ₹${n0(capex)} cr on fixed assets (mostly underground mine development) and paid ₹${n0(divs)} cr of dividends (a 30% payout). It used the rest, plus ₹500 cr from the Apr-2021 QIP, to cut borrowings from ₹1,564 cr (Mar-2020) to ₹111 cr (Mar-2026). Company capex has been ₹381-481 cr a year (FY22-26), below its annual MoU targets. The plan now is ₹7,189 cr over FY26-30 (₹1,422 cr in FY27, ₹1,994 cr in FY28, ₹2,227 cr in FY29) to lift ore output from ~4.2 Mtpa to 12.2 Mtpa: winders and a crusher for the Malanjkhand shafts, new concentrators at Malanjkhand and Khetri, and Khetri, Kolihan and ICC mine expansion; Rakha (3 Mtpa) is funded by its MDO. The AGM of 23-Sep-2026 was also asked to approve a QIP of up to 9.70 cr shares (~10% of capital).` },
    { pair: [
      { type: 'column', title: 'Operating cash flow vs capex: cash finally piled up in FY26', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: −18% (FY20) to 42% (FY26)', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore, Screener cash-flow basis)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(sum('cfo', 'FY21', 'FY23')), n0(sum('cfo', 'FY24', 'FY26')), n0(cfo)],
      ['Capex (fixed assets purchased)', n0(sum('capex', 'FY21', 'FY23')), n0(sum('capex', 'FY24', 'FY26')), n0(capex)],
      ['Dividends paid', n0(sum('dividendsPaid', 'FY21', 'FY23')), n0(sum('dividendsPaid', 'FY24', 'FY26')), n0(divs)],
      { hl: true, cells: ['**Left over**', `**${n0(sum('cfo', 'FY21', 'FY23') - sum('capex', 'FY21', 'FY23') - sum('dividendsPaid', 'FY21', 'FY23'))}**`, `**${n0(sum('cfo', 'FY24', 'FY26') - sum('capex', 'FY24', 'FY26') - sum('dividendsPaid', 'FY24', 'FY26'))}**`, `**${n0(cfo - capex - divs)}**`] },
      ['Memo: company capex (Aug-2026 deck)', 'FY22 ₹428 cr; FY23 ₹381 cr', 'FY24 ₹481 cr; FY25 ₹410 cr; FY26 ₹465 cr', ''],
      ['Memo: five-year plan', '', 'FY27 ₹1,422 cr; FY28 ₹1,994 cr; FY29 ₹2,227 cr; FY30 ₹1,095 cr', '₹7,189 cr'],
    ], source: 'Screener.in cash flow (consolidated); Aug-2026 corporate presentation p19; PSUWatch (10-Aug-2026)' } },
    { callout: '**The capital question:** the plan is sensible on paper (the shafts at Malanjkhand are already sunk; Rakha costs HCL nothing), and the money is there today. But HCL has never spent more than ~₹500 cr in a year, its targets have slipped every year, and the imported winders that gate the Malanjkhand ramp were still being tendered in Sep-2025. We model ₹1,000 / 1,600 / 2,000 cr of capex and only modest volume growth to FY29E, and we credit part of the plan in the DCF.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `From ₹1,564 cr of debt (FY20) to ₹${n0(tre(ix('FY26')))} cr of net cash at Mar-2026`,
  blocks: [
    { p: 'At Mar-2026 HCL held ₹810 cr of cash and deposits and ₹25 cr of investments against ₹111 cr of borrowings (₹90 cr by Jul-2026). Its largest current asset is inventory (₹604 cr), almost all of it ore and concentrate in process (₹527 cr of semi-finished stock), which HCL values at cost. Capital work in progress (₹741 cr) is mine development and the expansion. Customers pay by letter of credit or in advance, so receivables are small (₹133 cr). Other liabilities (₹1,179 cr) include employee provisions, which rose after the post-retirement medical scheme was introduced in Q3FY26.' },
    { pair: [
      { type: 'column', title: 'Net cash (debt): from ₹−1,548 cr (FY20) to ₹724 cr (FY26)', unit: 'Cash + investments − borrowings (₹ crore)', x: 'A.labels', from: 'FY19', series: [{ name: 'Net cash', values: A.labels.map((_, i) => Math.round(tre(i))), fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Capital work in progress: ₹741 cr, mostly mine development', unit: 'CWIP (₹ crore)', x: 'A.labels', from: 'FY19', series: [{ name: 'CWIP', ref: 'A.cwip', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, consolidated)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank balances', '{{A.cash.7|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Net fixed assets (incl. mining properties)', '{{A.fixedAssets.7|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.7|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
      ['Inventories (ore and concentrate in process)', '{{A.inventories.7|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade receivables', '{{A.receivables.7|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}', '{{A.receivables.11|num}}'],
      ['Other liabilities (payables, provisions)', '{{A.otherLiab.7|num}}', '{{A.otherLiab.9|num}}', '{{A.otherLiab.10|num}}', '{{A.otherLiab.11|num}}'],
    ], source: SRC.co + '; AR FY26 notes 35 (inventories) and 36A (exceptional item); Aug-2026 deck p18 (loans at Jul-2026).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Government 66.14% at Jun-2026, ~60% after the August OFS; retail holders up 3.6x in two years',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions sold; foreign funds bought', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Government: 66.14% since the Oct-2021 OFS', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter (Government)', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 50, max: 70, source: 'BSE shareholding pattern, Screener.in (to Jun-2026)' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (before other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 500 } },
      { key: 'dep', name: 'Depreciation and amortisation' },
      { key: 'otherIncome', name: 'Other income (FY26 net of the exceptional item)', flag: { type: 'pct', th: 50 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 30 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  const VAL = require('./HINDCOPPER.val'); if (VAL.syncPaths()) console.log('paths changed: rebuild the model first'); VAL.syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'HINDCOPPER.research.js')) ? require('./HINDCOPPER.research') : null;
  const report = {
    symbol: 'HINDCOPPER', listing: 'NSE: HINDCOPPER · BSE: 513599', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Metals & mining',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
