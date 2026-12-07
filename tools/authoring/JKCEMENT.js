// Authoring source for the JK Cement initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Net Profit put on the attributable
// basis by JKCEMENT.patch.js because Saifco's 40% minorities sit inside consolidated profit). Part B
// (JKCEMENT.research.js + part2-6, shared JKCEMENT.ctx.js) adds the research chapters. JKCEMENT.val.js first syncs the
// business-line build into the segment drivers and writes the derived EV/EBITDA and P/E multiples into assumptions.json.
// Usage: node tools/authoring/JKCEMENT.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'JKCEMENT', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'JKCEMENT.json'), 'utf8')).annual;
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo1: sum('cfo', 'FY21', 'FY23'), cfo2: sum('cfo', 'FY24', 'FY26'), cx1: sum('capex', 'FY21', 'FY23'), cx2: sum('capex', 'FY24', 'FY26'), dv1: Math.abs(sum('dividendsPaid', 'FY21', 'FY23')), dv2: Math.abs(sum('dividendsPaid', 'FY24', 'FY26')) };
const bi = ['FY23', 'FY24', 'FY25', 'FY26'].map(ix);
const tk = (k, i) => `{{A.${k}.${i}|num}}`;
const ND = CO.netDebtHistory, NDY = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue doubled in five years; EBITDA grew more slowly, with a deep dip in FY23',
  blocks: [
    { p: `JK Cement's consolidated revenue went from ₹${n0(MOD.sales[ix('FY21')])} cr in FY21 to ₹${n0(MOD.sales[ix('FY26')])} cr in FY26 as grey capacity more than doubled (14.7 MTPA at Mar-21 to 32.3 MTPA at Mar-26). EBITDA (Screener basis, before other income) did not keep up: ₹${n0(MOD.ebitda[ix('FY21')])} cr in FY21, down to ₹${n0(MOD.ebitda[ix('FY23')])} cr in FY23 when petcoke and coal prices spiked, back to ₹${n0(MOD.ebitda[ix('FY24')])} cr in FY24, flat in FY25 (₹${n0(MOD.ebitda[ix('FY25')])} cr, weak prices) and ₹${n0(MOD.ebitda[ix('FY26')])} cr in FY26. Profit to owners was ₹${n0(MOD.pat[ix('FY21')])} cr in FY21, ₹${n0(MOD.pat[ix('FY23')])} cr in FY23 and ₹${n0(MOD.pat[ix('FY26')])} cr in FY26.` },
    { pair: [
      { type: 'column', title: 'EBITDA: ₹1,600 cr (FY21) to ₹2,400 cr (FY26); our FY27-29E ₹2,600-3,600 cr', unit: 'EBITDA (₹ crore, Screener basis)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit to owners: a deep FY23 dip, then a steady climb', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 24% at the FY21 peak, 14% in FY23, 17% since', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: SRC.co },
      { type: 'column', title: 'Revenue follows capacity', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
    { callout: '**Our view:** JK Cement is a volume story with a margin that swings with fuel and regional prices. On our basis (Screener operating profit ÷ consolidated grey + white volume) it earned ₹1,006 a tonne in FY25 and ₹1,015 in FY26, against ~₹1,425 in FY21 and ~₹860 in FY23 on standalone volume. We assume ₹1,000 in FY27E (Q2 cost spike), ₹1,080 in FY28E and ₹1,130 in FY29E: better than FY25-26, well short of FY21 and of the street\'s ~₹1,190 for FY28E.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Capacity more than doubled since 2021, mostly organic; returns stayed at 10-20%',
  blocks: [
    { p: `Over FY21-FY23 JK Cement generated ₹${n0(cash.cfo1)} cr of operating cash, spent ₹${n0(cash.cx1)} cr on capex and ₹${n0(cash.dv1)} cr on dividends. Over FY24-FY26: ₹${n0(cash.cfo2)} cr, ₹${n0(cash.cx2)} cr and ₹${n0(cash.dv2)} cr, plus ₹150 cr for 60% of Saifco (Jun-2025) and the Toshali purchase (FY24). Capex ran ahead of cash flow, so net debt (AR basis, incl. deposits) rose from ₹${n0(ND.FY21)} cr (Mar-21) to ₹${n0(ND.FY26)} cr (Mar-26). Management now guides ~₹3,500 cr of capex in FY27 and ₹1,200 cr committed for FY28, with the next leg to 50 MTPA (₹5,000-6,000 cr over two years, Q1FY27 presentation) still to be approved. Returns are respectable, not high: ROCE ${RR('ROCE %').slice(-6).join('% / ')}% in FY21-FY26 (Screener).` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex: capex took ~50% to ~180% of operating cash flow', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 20% (FY21), 10% (FY23), 14-16% since', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 25, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex (fixed assets purchased)', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      ['Dividends paid', n0(cash.dv1), n0(cash.dv2), n0(cash.dv1 + cash.dv2)],
      { hl: true, cells: ['**Left over before acquisitions**', `**${n0(cash.cfo1 - cash.cx1 - cash.dv1)}**`, `**${n0(cash.cfo2 - cash.cx2 - cash.dv2)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2 - cash.dv1 - cash.dv2)}**`] },
      ['Memo: net debt at the end (AR basis)', `${n0(ND.FY23)} (Mar-23)`, `${n0(ND.FY26)} (Mar-26)`, ''],
    ], source: 'Screener.in cash flow (consolidated); net debt from the AR capital-management notes (FY22, FY24, FY26). Interest paid comes on top.' } },
    { callout: '**The capital question:** JK Cement went from 14.7 MTPA (Mar-21) to 32.3 MTPA (Mar-26) almost entirely by building (Saifco added 0.42 MTPA), and is building to 40 MTPA by FY28 and 50 MTPA by FY30. At ~₹1,000 of EBITDA per tonne and ~65-75% utilisation of new plants, ROCE has been 14-16% since FY24: a little above the cost of capital. Growth is real; it is expensive, and it keeps net debt near 1.5-2x EBITDA.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: `Net debt ₹${n0(ND.FY26)} cr (1.8x EBITDA) at Mar-26; it rises again with the FY27 capex`,
  blocks: [
    { p: `At Mar-2026 consolidated borrowings were ₹6,074 cr plus ₹109 cr of leases, against ₹119 cr of cash, ₹1,451 cr of fixed deposits and ₹341 cr of current and quoted investments: net debt ₹${n0(ND.FY26)} cr on the AR's own definition, 1.8x FY26 EBITDA (the company's presentation quotes ₹3,370 cr and 1.45x on a narrower basis; ₹3,864 cr and 1.69x at Jun-2026). Screener puts ₹1,101 cr of the deposits in other assets, so its borrowings less cash and investments overstate net debt at ₹${n0(MOD.netDebt[ix('FY26')])} cr; our model adds them back. Minorities (40% of Saifco) are ₹53 cr. Off the balance sheet: standalone contingent liabilities of ₹334 cr and the 2016 Competition Commission penalty of ₹128.5 cr (stayed by the Supreme Court since 2018; the auditor flags it as an emphasis of matter).` },
    { pair: [
      { type: 'column', title: 'Net debt (AR basis): ₹1,660 cr (Mar-21) → ₹4,270 cr (Mar-26)', unit: 'Net debt (₹ crore)', x: NDY.map(f => 'Mar-' + f.slice(2)), series: [{ name: 'Net debt', values: NDY.map(f => Math.round(ND[f])), fmt: 'num' }], labels: 'all', source: 'AR FY22, FY24, FY26 capital-management notes (borrowings + leases − cash − fixed deposits − current/quoted investments)' },
      { type: 'line', title: 'Working capital is small: payables roughly fund inventory (Screener basis)', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, Screener)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', ...bi.map(i => tk('netWorth', i))],
      ['Borrowings incl. leases', ...bi.map(i => tk('borrowings', i))],
      ['Cash and bank balances (excl. most deposits)', ...bi.map(i => tk('cash', i))],
      ['Investments', ...bi.map(i => tk('investments', i))],
      ['Net fixed assets', ...bi.map(i => tk('fixedAssets', i))],
      ['Capital work in progress', ...bi.map(i => tk('cwip', i))],
      ['Inventories', ...bi.map(i => tk('inventories', i))],
    ], source: SRC.co + '. AR FY26 consolidated balance sheet, capital-management note and note 37A.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Singhania family 45.7%; Indian funds and foreign investors split the rest of the institutional float',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoter steady at ~45.7%; FIIs and DIIs trade places', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 80,000 shareholders', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (consolidated)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)', hl: true, flag: { type: 'pct', th: 20 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (Screener nets exceptional items)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit to owners', hl: true, flag: { type: 'pct', th: 25 } },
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
      { key: 'pat', name: 'Net profit to owners', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  const vr = require('./JKCEMENT.val').syncVal();
  if (vr.changed && !fs.existsSync(path.join(RD, 'initiation.json'))) console.log('(valuation inputs changed: rebuild the model and rerun)');
  const B = fs.existsSync(path.join(__dirname, 'JKCEMENT.research.js')) ? require('./JKCEMENT.research') : null;
  const report = {
    symbol: 'JKCEMENT', listing: 'NSE: JKCEMENT · BSE: 532644', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Cement & Building Materials',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
