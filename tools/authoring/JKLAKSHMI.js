// Authoring source for the JK Lakshmi Cement initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Net Profit put on the attributable
// basis and the Tax % / payout rows re-aligned by JKLAKSHMI.patch.js). Part B (JKLAKSHMI.research.js + part2-6, shared
// JKLAKSHMI.ctx.js) adds the research chapters. JKLAKSHMI.val.js first syncs the business-line build into the segment
// drivers and writes the derived EV/EBITDA and P/E multiples into assumptions.json.
// Usage: node tools/authoring/JKLAKSHMI.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'JKLAKSHMI', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'JKLAKSHMI.json'), 'utf8')).annual;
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
const NDY = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], ND = Object.fromEntries(NDY.map(f => [f, MOD.netDebt[ix(f)]]));
const BS = CO.balanceSheet, e = f => MOD.ebitda[ix(f)];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 43% in five years; EBITDA and profit are no higher than in FY21-22',
  blocks: [
    { p: `JK Lakshmi's consolidated revenue went from ₹${n0(MOD.sales[ix('FY21')])} cr in FY21 to ₹${n0(MOD.sales[ix('FY26')])} cr in FY26 as cement capacity rose from 13.9 to 18.0 MTPA. EBITDA (Screener basis, before other income) did not follow: ₹${n0(e('FY21'))} cr in FY21, ₹${n0(e('FY22'))} cr in FY22, ₹${n0(e('FY23'))} cr in FY23 when fuel prices spiked, a record ₹${n0(e('FY24'))} cr in FY24, ₹${n0(e('FY25'))} cr in FY25 when prices fell about 10% (revenue per tonne ₹5,662 to ₹5,106) and ₹${n0(e('FY26'))} cr in FY26. Profit to owners was ₹${n0(MOD.pat[ix('FY21')])} cr in FY21, ₹${n0(MOD.pat[ix('FY24')])} cr in FY24, ₹${n0(MOD.pat[ix('FY25')])} cr in FY25 and ₹${n0(MOD.pat[ix('FY26')])} cr in FY26: EPS of ₹33.2 in FY26 is below FY21's ₹34.5, on 5.5% more shares after the UCWL merger.` },
    { pair: [
      { type: 'column', title: 'EBITDA: ₹800-1,050 cr for seven years; our FY27-29E ₹1,040-1,390 cr', unit: 'EBITDA (₹ crore, Screener basis)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit to owners: FY26 below FY21, FY22 and FY24', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 20% at the FY21 peak, 13-15% since FY23', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 25, source: SRC.co },
      { type: 'column', title: 'Revenue follows capacity and price', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
    { callout: '**Our view:** this is a volume story whose margin has not grown. On our basis (Screener operating profit ÷ cement and clinker volume) JK Lakshmi earned ₹877 a tonne in FY24, ₹712 in FY25 and ₹749 in FY26, and ₹720 in Q1FY27. We assume ₹725 in FY27E (Q2 cost spike), ₹785 in FY28E and ₹825 in FY29E: a recovery, but only to below the FY24 level, and close to the street\'s ₹775-826 for FY28E.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'A cautious decade ends: capex triples to ₹1,500-2,000 cr a year, on returns that only match the cost of capital',
  blocks: [
    { p: `Over FY21-FY23 JK Lakshmi generated ₹${n0(cash.cfo1)} cr of operating cash, spent ₹${n0(cash.cx1)} cr on capex and ₹${n0(cash.dv1)} cr on dividends. Over FY24-FY26: ₹${n0(cash.cfo2)} cr, ₹${n0(cash.cx2)} cr and ₹${n0(cash.dv2)} cr, plus ₹130 cr paid for the Assam mining contract that was later cancelled. Cash flow covered capex, so net debt (Screener basis, incl. leases) was ₹${n0(ND.FY21)} cr at Mar-21 and ₹${n0(ND.FY26)} cr at Mar-26. That changes now: management guides ~₹1,500 cr of capex in FY27, ~₹2,000 cr in FY28 and ~₹1,500 cr in FY29 (Q1FY27 call), against operating cash of ₹800-1,100 cr a year, and says it would not like net debt to pass 2.5x EBITDA, "at best 2.75x". Returns do not make the case easy: ROCE ${RR('ROCE %').slice(-6).join('% / ')}% in FY21-FY26 (Screener).` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex: covered until FY26; capex will be 1.5-2x cash flow in FY27-28E', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 20% (FY21), 10-12% in FY25-26', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 25, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex (fixed assets purchased)', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      ['Dividends paid', n0(cash.dv1), n0(cash.dv2), n0(cash.dv1 + cash.dv2)],
      { hl: true, cells: ['**Left over before acquisitions and interest**', `**${n0(cash.cfo1 - cash.cx1 - cash.dv1)}**`, `**${n0(cash.cfo2 - cash.cx2 - cash.dv2)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2 - cash.dv1 - cash.dv2)}**`] },
      ['Memo: net debt at the end (Screener basis)', `${n0(ND.FY23)} (Mar-23)`, `${n0(ND.FY26)} (Mar-26)`, ''],
    ], source: 'Screener.in cash flow and balance sheet (consolidated). Interest paid comes on top.' } },
    { callout: '**The capital question:** JK Lakshmi added only 4 MTPA in five years and kept debt low. It now plans 12 MTPA in four years (18 → 30 MTPA by FY30), starting with ₹3,000 cr at Durg for 4.6 MTPA of cement (about ₹6,500 a tonne, brownfield). At ~₹750-800 of EBITDA a tonne and a ROCE of 10-12%, the new capacity has to earn more per tonne than the old to add value; the first proof arrives only in FY29.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: `Net debt ₹${n0(BS.netDebtARMar26)} cr (1.3x EBITDA) at Mar-26; we see it near ₹3,300 cr by Mar-28`,
  blocks: [
    { p: `At Mar-2026 consolidated borrowings were ₹${n0(BS.borrowingsMar26)} cr plus ₹${n0(BS.leasesMar26)} cr of leases, against ₹${n0(BS.cashMar26)} cr of cash, ₹${n0(BS.bankBalancesMar26)} cr of bank balances and ₹${n0(BS.currentInvestmentsMar26)} cr of mutual funds: net debt ₹${n0(BS.netDebtARMar26)} cr on the AR's definition (excluding leases), 1.3x FY26 EBITDA. The company quotes ₹1,225 cr and 1.12x at Mar-26 and ₹1,515 cr and 1.38x at Jun-2026, after ₹300 cr of capex in the quarter. Our model uses Screener's basis (₹${n0(MOD.netDebt[ix('FY26')])} cr incl. leases and all investments at book). There are no material minorities after the UCWL merger (−₹2.5 cr). Off the balance sheet: contingent liabilities of only ₹${n0(BS.contingent)} cr, and capital commitments of ₹${n0(BS.capitalCommitments)} cr. One asset needs watching: ₹130 cr paid for the cancelled Assam mining contract is carried as a claim recoverable while in arbitration.` },
    { pair: [
      { type: 'column', title: 'Net debt (Screener basis): low for five years, about to rise', unit: 'Net debt (₹ crore)', x: NDY.map(f => 'Mar-' + f.slice(2)), series: [{ name: 'Net debt', values: NDY.map(f => Math.round(ND[f])), fmt: 'num' }], labels: 'all', source: 'Screener.in (borrowings incl. leases − cash − investments), consolidated' },
      { type: 'line', title: 'Working capital is small: payables roughly fund inventory (Screener basis)', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, Screener)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', ...bi.map(i => tk('netWorth', i))],
      ['Borrowings incl. leases', ...bi.map(i => tk('borrowings', i))],
      ['Cash and bank balances', ...bi.map(i => tk('cash', i))],
      ['Investments', ...bi.map(i => tk('investments', i))],
      ['Net fixed assets', ...bi.map(i => tk('fixedAssets', i))],
      ['Capital work in progress', ...bi.map(i => tk('cwip', i))],
      ['Inventories', ...bi.map(i => tk('inventories', i))],
    ], source: SRC.co + '. AR FY26 consolidated balance sheet and notes 46, 56, 63, 64. FY25 is as restated for the merger.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the promoter group 45.1%, mostly through Bengal & Assam Company; Indian funds 27%; foreign investors down to 8.6%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoter 45.1% after the merger dilution; FIIs fell and DIIs rose in the Jun-2026 quarter', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 1.65 lakh shareholders after UCWL holders received shares', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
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
  const vr = require('./JKLAKSHMI.val').syncVal();
  if (vr.changed && !fs.existsSync(path.join(RD, 'initiation.json'))) console.log('(valuation inputs changed: rebuild the model and rerun)');
  const B = fs.existsSync(path.join(__dirname, 'JKLAKSHMI.research.js')) ? require('./JKLAKSHMI.research') : null;
  const report = {
    symbol: 'JKLAKSHMI', listing: 'NSE: JKLAKSHMI · BSE: 500380', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Cement & Building Materials',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
