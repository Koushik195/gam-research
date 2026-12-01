// Authoring source for the Jindal Steel initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; minorities are negligible in
// profit, so no patch). Part B (JINDALSTEL.research.js + part2-6, shared JINDALSTEL.ctx.js) adds the research chapters.
// JINDALSTEL.val.js first writes the derived multiples into assumptions.json.
// Usage: node tools/authoring/JINDALSTEL.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'JINDALSTEL', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'JINDALSTEL.json'), 'utf8')).annual;
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo1: sum('cfo', 'FY21', 'FY23'), cfo2: sum('cfo', 'FY24', 'FY26'), cx1: sum('capex', 'FY21', 'FY23'), cx2: sum('capex', 'FY24', 'FY26'), dv1: Math.abs(sum('dividendsPaid', 'FY21', 'FY23')), dv2: Math.abs(sum('dividendsPaid', 'FY24', 'FY26')) };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Four flat years: EBITDA of ₹9,500-10,200 cr since FY23 while ₹35,000 cr went into Angul',
  blocks: [
    { p: `Steel sales went from 7.64 MT in FY22 to 8.68 MT in FY26 and revenue from ₹${n0(MOD.sales[ix('FY22')])} cr to ₹${n0(MOD.sales[ix('FY26')])} cr. EBITDA peaked at ₹${n0(MOD.ebitda[ix('FY22')])} cr in FY22, when steel prices were at a record, and then sat in a narrow band: ₹${n0(MOD.ebitda[ix('FY23')])} cr (FY23), ₹${n0(MOD.ebitda[ix('FY24')])} cr, ₹${n0(MOD.ebitda[ix('FY25')])} cr and ₹${n0(MOD.ebitda[ix('FY26')])} cr (FY26). That is the problem in one line: the company spent four years building a second 6 MTPA at Angul, and the new capacity only started to sell in the second half of FY26. EBITDA per tonne fell from ~₹20,000 in FY22 to ₹10,482 in FY26 (company adjusted basis) as prices came off the peak and start-up costs, coking coal and a weak Q3FY26 (₹6,981/t) weighed. Profit was ₹${n0(MOD.pat[ix('FY26')])} cr in FY26 after a ₹871 cr exceptional charge (mainly writing off the Australian coal mine).` },
    { pair: [
      { type: 'column', title: 'EBITDA: a ₹15,600 cr peak in FY22, then flat; our FY27-29E ₹12,300-15,600 cr', unit: 'EBITDA (₹ crore, Screener basis)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Profit: exceptional write-downs in FY23, FY25 and FY26', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 30% at the FY22 peak, 18-20% since', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 40, source: SRC.co },
      { type: 'column', title: 'Revenue: flat for four years, then up with Angul volumes', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
    { callout: '**Our view:** the next three years are about volume, not price. Jindal has 15.6 MTPA of steelmaking capacity and sold 8.68 MT last year; guidance is 10.5-11.0 MT for FY27. We assume 10.5 / 12.0 / 13.0 MT for FY27-29E and EBITDA per tonne of ₹11,750 / 12,000 / 12,000: about the FY23-26 average, with cost savings (slurry pipeline, captive coal, better use of the new units) offsetting spreads that ease as the safeguard duty steps down. If Jindal fills the plant, EBITDA rises ~60% by FY29E; if it does not, the flat years continue.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'The ₹47,000 cr Angul programme is ~80% spent; returns have not followed yet (ROCE 10% in FY26)',
  blocks: [
    { p: `Over FY24-FY26 Jindal generated ₹${n0(cash.cfo2)} cr of operating cash and spent ₹${n0(cash.cx2)} cr on capex (Screener's fixed-asset line) and ₹${n0(cash.dv2)} cr on dividends; over FY21-FY23 ₹${n0(cash.cfo1)} cr, ₹${n0(cash.cx1)} cr and ₹${n0(cash.dv1)} cr, plus the proceeds of the Jindal Power and Oman sales, which cut debt. The Angul programme (₹47,043 cr) was ₹37,457 cr spent by Jun-2026; the rest (DRI-2, pellet plant 2, mines) runs through FY27-28, and management now guides ₹7,000-10,000 cr a year with "earn and invest" as the rule. Returns follow the cycle and the build: ROCE ${RR('ROCE %').slice(-6).join('% / ')}% in FY21-FY26 (Screener). The company's own project hurdle is an 18-20% pre-tax ROCE; it reported 7% in Q1FY27.` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 24% at the FY22 peak, 10% in FY26', unit: 'Return on capital employed (%), Screener basis', x: RL.slice(-6), series: [{ name: 'ROCE', values: RR('ROCE %').slice(-6), fmt: 'pct0' }], labels: 'all', min: 0, max: 30, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex (fixed assets purchased)', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      ['Dividends paid', n0(cash.dv1), n0(cash.dv2), n0(cash.dv1 + cash.dv2)],
      { hl: true, cells: ['**Left over**', `**${n0(cash.cfo1 - cash.cx1 - cash.dv1)}**`, `**${n0(cash.cfo2 - cash.cx2 - cash.dv2)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2 - cash.dv1 - cash.dv2)}**`] },
      ['Memo: borrowings incl. leases at the end', `${n0(MOD.borrowings[ix('FY23')])} (Mar-23)`, `${n0(MOD.borrowings[ix('FY26')])} (Mar-26)`, ''],
    ], source: 'Screener.in cash flow (consolidated). Screener\'s FY22 cash from operations (₹16,048 cr) is above the company\'s figure for continuing operations (₹13,391 cr, AR FY26 track record); interest paid (~₹2,000 cr a year) comes on top.' } },
    { callout: '**The capital question:** the big spend is done. From here the test is whether ~₹35,000 cr of new assets earn the 18-20% pre-tax return management promised. At our FY29E EBITDA (₹15,600 cr) ROCE recovers only to the low teens. The new management says no new commodity capacity, which is the right answer for free cash flow, but the group has signed MoUs (Jharkhand) that could change it.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: 'Net debt doubled from ₹6,950 cr to ₹16,000 cr during the build; 1.7x EBITDA, falling only if Angul fills',
  blocks: [
    { p: `At Mar-2026 consolidated borrowings were ₹${n0(MOD.borrowings[ix('FY26')])} cr including ₹572 cr of leases, against ₹${n0(MOD.cash[ix('FY26')])} cr of cash and bank balances and ₹${n0(MOD.investments[ix('FY26')])} cr of investments (mostly liquid funds). The company's own net debt (debt excluding leases, less cash and current investments) was ₹16,019 cr at Mar-26 and ₹15,927 cr at Jun-26: 1.71x LTM EBITDA and 0.41x equity, up from ₹6,953 cr (0.7x) at Mar-23. On our basis (all investments as cash, leases as debt) it was ₹${n0(MOD.netDebt[ix('FY26')])} cr. Capital acceptances (₹369 cr) sit outside. CARE upgraded the long-term rating to AA+ in Q1FY27. The target is below 1.5x through the cycle; at our numbers the ratio is ~1.1x by Mar-27E and below 0.8x by Mar-28E.` },
    { pair: [
      { type: 'column', title: 'Net debt (after investments at book): ₹15,300 cr at Mar-26', unit: 'Net debt (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Net debt', ref: 'A.netDebt', fmt: 'num' }], labels: 'all', source: SRC.co + '. Borrowings incl. leases less cash, bank balances and investments.' },
      { type: 'line', title: 'Inventory days 87-196; payables rose to 126 days at Mar-26', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank balances', '{{A.cash.8|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments (mostly liquid funds)', '{{A.investments.8|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.8|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
      ['Inventories', '{{A.inventories.8|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
    ], source: SRC.co + '. Company net debt from the Q4FY26 and Q1FY27 presentations (2-May and 24-Jul-2026).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Naveen Jindal group 62.7%, Indian institutions 19.5%, foreign funds 8.8%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Indian institutions rising, foreign funds falling', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 2.8 lakh shareholders', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (consolidated)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)', hl: true, flag: { type: 'pct', th: 30 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 400 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (Screener adds exceptional items)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } },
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
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./JINDALSTEL.val').syncVal();
  const B = fs.existsSync(path.join(__dirname, 'JINDALSTEL.research.js')) ? require('./JINDALSTEL.research') : null;
  const report = {
    symbol: 'JINDALSTEL', listing: 'NSE: JINDALSTEL · BSE: 532286', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Metals & Mining',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
