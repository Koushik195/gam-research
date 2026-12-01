// Authoring source for the JSW Steel initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; JSWSTEEL.patch.js puts profit on
// the owners' basis). Part B (JSWSTEEL.research.js + part2-6, shared JSWSTEEL.ctx.js) adds the research chapters.
// JSWSTEEL.val.js first writes the derived SOTP inputs into assumptions.json.
// Usage: node tools/authoring/JSWSTEEL.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'JSWSTEEL', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'JSWSTEEL.json'), 'utf8')).annual;
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo1: sum('cfo', 'FY21', 'FY23'), cfo2: sum('cfo', 'FY24', 'FY26'), cx1: sum('capex', 'FY21', 'FY23'), cx2: sum('capex', 'FY24', 'FY26'), dv1: Math.abs(sum('dividendsPaid', 'FY21', 'FY23')), dv2: Math.abs(sum('dividendsPaid', 'FY24', 'FY26')) };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Volumes doubled in six years; EBITDA did not: ₹18,000-39,000 cr, set by the steel cycle',
  blocks: [
    { p: `Consolidated steel sales went from 14.9 MT in FY20 to 29.6 MT in FY26 (BPSL added ~3 MT from FY22) and revenue from ₹${n0(MOD.sales[ix('FY20')])} cr to ₹${n0(MOD.sales[ix('FY26')])} cr. EBITDA did not follow a line: ₹${n0(MOD.ebitda[ix('FY21')])} cr in FY21, ₹${n0(MOD.ebitda[ix('FY22')])} cr at the FY22 peak, ₹${n0(MOD.ebitda[ix('FY23')])} cr in FY23, ₹${n0(MOD.ebitda[ix('FY24')])} cr, ₹${n0(MOD.ebitda[ix('FY25')])} cr and ₹${n0(MOD.ebitda[ix('FY26')])} cr in FY26. The driver is EBITDA per tonne, which ranged from ₹8,000 to ₹21,500 (company adjusted basis). FY26 profit to owners of ₹${n0(MOD.pat[ix('FY26')])} cr includes the ₹18,051 cr gain on moving BPSL into the JFE joint venture; before exceptional items it was ₹8,698 cr.` },
    { pair: [
      { type: 'column', title: 'EBITDA: ₹12,000-39,000 cr with the cycle; our FY27-29E ₹39,000-41,000 cr', unit: 'EBITDA (₹ crore, Screener basis)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Profit to owners: FY26 inflated by the ₹18,051 cr BPSL gain', unit: 'Net profit, owners (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 11% at the trough, 27% at the peak', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: SRC.co },
      { type: 'column', title: 'Revenue follows volumes and steel prices', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
    { callout: '**Our view:** there is no "normal" steel year, so we forecast EBITDA per tonne against the cycle. Company adjusted EBITDA per tonne was ₹7,968 (FY20), 13,356, 21,456 (FY22 peak), 8,284, 11,395, 8,682 and 10,834 (FY26); ₹10,881 pro forma without BPSL; ₹14,997 in Q1FY27 as prices protected by the safeguard duty met a lag in costs. We assume ₹14,000 for FY27E (Q1 plus ~₹13,700 for the rest of the year, with HRC at a multi-year high in Sep-2026) and ₹12,500 / 12,000 for FY28E / FY29E: above the FY23-FY26 average (~₹9,800), because the safeguard duty (to Apr-2028), a richer product mix and new low-cost capacity help, but below Q1 as the duty steps down and new capacity arrives.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Capex of ₹12,700-15,800 cr a year has absorbed most of the cash; the next phase is twice as large',
  blocks: [
    { p: `Over FY24-FY26 JSW Steel generated ₹${n0(cash.cfo2)} cr of operating cash and spent ₹${n0(cash.cx2)} cr on capex (Screener's fixed-asset line; the company reports ₹15,595 cr for FY26) and ₹${n0(cash.dv2)} cr on dividends; over FY21-FY23 ₹${n0(cash.cfo1)} cr, ₹${n0(cash.cx1)} cr and ₹${n0(cash.dv1)} cr, plus the ₹19,700 cr BPSL resolution plan, outside these numbers. The next phase is bigger: ₹22,000-24,000 cr in FY27 and a run-rate of ₹20,000-35,000 cr a year after that for Dolvi Phase-III (10→15 MTPA by Sep-2027), JVML Phase-II and Utkal (5 MTPA each by FY30), Kadapa, mines and downstream lines: ₹1.3 lakh cr approved, ~₹2.2 lakh cr for the 62 MTPA plan. Returns follow the cycle: ROCE ${RR('ROCE %').slice(-5).join('% / ')}% in FY22-FY26 (Screener).` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 8-9% in trough years, 28% at the FY22 peak', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 35, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex (fixed assets purchased)', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      ['Dividends paid', n0(cash.dv1), n0(cash.dv2), n0(cash.dv1 + cash.dv2)],
      { hl: true, cells: ['**Left over**', `**${n0(cash.cfo1 - cash.cx1 - cash.dv1)}**`, `**${n0(cash.cfo2 - cash.cx2 - cash.dv2)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2 - cash.dv1 - cash.dv2)}**`] },
      ['Memo: borrowings incl. leases at the end', `${n0(MOD.borrowings[ix('FY23')])} (Mar-23)`, `${n0(MOD.borrowings[ix('FY26')])} (Mar-26)`, ''],
    ], source: 'Screener.in cash flow (consolidated). Interest paid (₹7,000-9,000 cr a year) and acquisitions (BPSL, Ispat, overseas coal) come on top.' } },
    { callout: '**The capital question:** management targets 50 MTPA in India (excl. JVs) by FY30-31 and 62 MTPA by FY32, plus equity for the JFE and POSCO joint ventures and coal mines in Mozambique and India. Each step adds capacity in a market growing 7-9% a year, but the returns depend on spreads JSW does not control. The BPSL deal (₹37,000 cr of deleveraging) buys room; it does not change the fact that free cash flow stays thin while the build-out runs.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: 'Net debt fell to ~₹46,000 cr after the JFE deal; leverage 1.5x EBITDA, the lowest in five years',
  blocks: [
    { p: `At Mar-2026 consolidated borrowings were ₹${n0(MOD.borrowings[ix('FY26')])} cr including ₹3,778 cr of leases, against ₹${n0(MOD.cash[ix('FY26')])} cr of cash and bank balances and ₹${n0(MOD.investments[ix('FY26')])} cr of investments (JSW Energy shares at fair value ₹4,792 cr, joint ventures and associates ₹4,577 cr, other). A further ₹7,875 cr sat in other financial assets: CCDs of the JFE joint venture that JFE bought on 30-Jun-2026. The company's own net debt (excluding leases and investments) fell from ₹79,850 cr at Jun-2025 to ₹53,870 cr at Mar-2026 and ₹46,157 cr at Jun-2026: 0.42x equity and 1.46x LTM EBITDA. Off the debt line: US$2 bn of revenue acceptances (supplier credit), and corporate guarantees for subsidiaries and the joint venture.` },
    { pair: [
      { type: 'column', title: 'Net debt (after investments at book): ₹48,100 cr at Mar-26', unit: 'Net debt (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Net debt', ref: 'A.netDebt', fmt: 'num' }], labels: 'all', source: SRC.co + '. Borrowings incl. leases less cash and investments; before the ₹7,875 cr CCD receivable.' },
      { type: 'line', title: 'Inventory days 124-208 (Screener basis); payables fund most of it', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (owners)', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank balances', '{{A.cash.8|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments (JSW Energy, JVs, other)', '{{A.investments.8|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.8|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
      ['Inventories', '{{A.inventories.8|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
    ], source: SRC.co + '. Mar-26 is after BPSL left the group (27-Mar-2026). Company net debt from the Q1FY27 presentation (17-Jul-2026).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Jindal family 44.3%, JFE 15%, foreign funds ~11%, Indian institutions 11.5%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign holders ~25-26% (incl. JFE\'s 15%); Indian institutions rising', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 6.1 lakh shareholders', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY19–FY29E (consolidated; profit and EPS to owners)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 400 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (Screener adds exceptional items)' },
      { key: 'interest', name: 'Finance cost' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (owners)', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit (owners)', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./JSWSTEEL.val').syncVal();
  const B = fs.existsSync(path.join(__dirname, 'JSWSTEEL.research.js')) ? require('./JSWSTEEL.research') : null;
  const report = {
    symbol: 'JSWSTEEL', listing: 'NSE: JSWSTEEL · BSE: 500228', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Metals & Mining',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
