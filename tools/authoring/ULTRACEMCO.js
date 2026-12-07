// Authoring source for the UltraTech Cement initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Net Profit put on the attributable
// basis by ULTRACEMCO.patch.js because India Cements' 25% minorities sit inside consolidated profit). Part B
// (ULTRACEMCO.research.js + part2-6, shared ULTRACEMCO.ctx.js) adds the research chapters. ULTRACEMCO.val.js first syncs
// the cement build into the segment drivers and writes the derived EV/EBITDA and P/E multiples into assumptions.json.
// Usage: node tools/authoring/ULTRACEMCO.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'ULTRACEMCO', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'ULTRACEMCO.json'), 'utf8')).annual;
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

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue doubled in five years; EBITDA per tonne stayed in a ₹924-1,339 band',
  blocks: [
    { p: `UltraTech sold 86.4 MT of cement in FY21 and 154.3 MT in FY26 (consolidated, incl. India Cements from Dec-2024 and Kesoram from FY25). Revenue went from ₹${n0(MOD.sales[ix('FY21')])} cr to ₹${n0(MOD.sales[ix('FY26')])} cr. EBITDA (Screener basis, before other income) rose from ₹${n0(MOD.ebitda[ix('FY21')])} cr to ₹${n0(MOD.ebitda[ix('FY26')])} cr, but not in a line: it fell in FY23 (₹${n0(MOD.ebitda[ix('FY23')])} cr) when petcoke and coal prices spiked, and again in FY25 (₹${n0(MOD.ebitda[ix('FY25')])} cr) when cement prices fell and the acquired plants were loss-making. Profit to owners was ₹${n0(MOD.pat[ix('FY22')])} cr in FY22, ₹${n0(MOD.pat[ix('FY23')])} cr in FY23 and ₹${n0(MOD.pat[ix('FY26')])} cr in FY26.` },
    { pair: [
      { type: 'column', title: 'EBITDA: ₹11,600 cr (FY21) to ₹17,000 cr (FY26); our FY27-29E ₹19,700-26,200 cr', unit: 'EBITDA (₹ crore, Screener basis)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit to owners: two dips (FY23, FY25), then a record FY26', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 17-26%; the cycle is in costs and prices, not volumes', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: SRC.co },
      { type: 'column', title: 'Revenue follows volumes; prices add little over time', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
    { callout: '**Our view:** cement is a volume business with a cost cycle. On Screener\'s basis (operating profit ÷ consolidated sales volume) UltraTech earned ₹1,339 a tonne (FY21), 1,225, 1,005 (FY23 fuel spike), 1,090, 924 (FY25: weak prices, acquired plants) and 1,102 (FY26). We assume ₹1,150 in FY27E (West Asia fuel costs in H1), ₹1,250 in FY28E and ₹1,300 in FY29E as India Cements and Kesoram reach group costs. That is above any year since FY22 but below FY21 and management\'s ₹1,400 aspiration for Q4FY28.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Capacity up 76% since 2020, over a quarter of it bought; returns on capital stayed at 11-15%',
  blocks: [
    { p: `Over FY21-FY23 UltraTech generated ₹${n0(cash.cfo1)} cr of operating cash, spent ₹${n0(cash.cx1)} cr on capex and ₹${n0(cash.dv1)} cr on dividends, and cut borrowings from ₹23,019 cr (Mar-20) to ₹11,058 cr (Mar-23). Over FY24-FY26: ₹${n0(cash.cfo2)} cr, ₹${n0(cash.cx2)} cr and ₹${n0(cash.dv2)} cr, plus ₹9,726 cr for 81.49% of India Cements (Ind AS 103 consideration; 6.49% later sold for ₹789 cr) and 59.74 lakh new UltraTech shares for Kesoram's cement business (Mar-2025). Management now guides ~₹10,000 cr of capex a year for four to five years and a dividend set as a share of profit (₹240 a share for FY26, ₹7,072 cr, paid in Aug-2026). Returns are steady but not high: ROCE ${RR('ROCE %').slice(-5).join('% / ')}% in FY22-FY26 (Screener), because each tonne of new capacity costs far more than the tonne earns in a year.` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex: capex took 60-85% of cash flow', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 11-15% through the expansion', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 25, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex (fixed assets purchased)', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      ['Dividends paid', n0(cash.dv1), n0(cash.dv2), n0(cash.dv1 + cash.dv2)],
      { hl: true, cells: ['**Left over before acquisitions**', `**${n0(cash.cfo1 - cash.cx1 - cash.dv1)}**`, `**${n0(cash.cfo2 - cash.cx2 - cash.dv2)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2 - cash.dv1 - cash.dv2)}**`] },
      ['Memo: acquisitions paid in cash (Screener)', '847 (FY23)', '10,450 (FY24-26, mostly India Cements)', ''],
      ['Memo: borrowings incl. leases at the end', `${n0(MOD.borrowings[ix('FY23')])} (Mar-23)`, `${n0(MOD.borrowings[ix('FY26')])} (Mar-26)`, ''],
    ], source: 'Screener.in cash flow (consolidated). Interest paid (₹800-1,900 cr a year) comes on top. Kesoram was paid in UltraTech shares, not cash.' } },
    { callout: '**The capital question:** UltraTech went from 116.8 MTPA (2020) to 205.5 MTPA (Apr-2026), about 28% of it by acquisition (India Cements 14.45 MTPA, Kesoram 10.75 MTPA), and plans ~37 MTPA more by FY28 at a time when the whole industry is adding capacity. At ₹1,100-1,300 of EBITDA per tonne and ~80% utilisation, ROCE has stayed at 11-15% (Screener): only a little above the cost of capital. Scale protects the franchise; it does not by itself lift returns.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: 'Net debt ₹15,600 cr (0.9x EBITDA) at Mar-26; the ₹7,072 cr FY26 dividend lifts it in FY27',
  blocks: [
    { p: `At Mar-2026 consolidated borrowings were ₹${n0(MOD.borrowings[ix('FY26')])} cr (₹974 cr of leases), against ₹${n0(MOD.cash[ix('FY26')])} cr of cash and ₹${n0(MOD.investments[ix('FY26')])} cr of investments (liquid funds, the Star Cement stake at ₹692 cr, renewable-power SPVs): net debt ~₹15,600 cr on Screener's figures (the company quotes 0.94x net debt to EBITDA). Borrowings doubled in FY25 (₹11,403 cr to ₹24,102 cr) to pay for India Cements and to take over its debt. Minorities (India Cements' public shareholders) were ₹4,089 cr at book. Off the balance sheet: contingent claims of ~₹6,070 cr (GST and sales tax ₹2,489 cr, excise and service tax ₹1,039 cr, others) and the 2016 Competition Commission penalty of ₹1,804 cr (10% deposited; stayed by the Supreme Court since 2018), plus ₹6,213 cr of capital commitments (AR FY26 notes 37-38).` },
    { pair: [
      { type: 'column', title: 'Net debt: ~₹2,500 cr in FY23-24, up with India Cements in FY25', unit: 'Net debt (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Net debt', ref: 'A.netDebt', fmt: 'num' }], labels: 'all', source: SRC.co + '. Borrowings incl. leases less cash and investments.' },
      { type: 'line', title: 'Working capital is small: payables roughly fund inventory (Screener basis)', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', ...bi.map(i => tk('netWorth', i))],
      ['Borrowings incl. leases', ...bi.map(i => tk('borrowings', i))],
      ['Cash and bank balances', ...bi.map(i => tk('cash', i))],
      ['Investments (liquid funds, Star Cement, other)', ...bi.map(i => tk('investments', i))],
      ['Net fixed assets', ...bi.map(i => tk('fixedAssets', i))],
      ['Capital work in progress', ...bi.map(i => tk('cwip', i))],
      ['Inventories', ...bi.map(i => tk('inventories', i))],
    ], source: SRC.co + '. AR FY26 consolidated balance sheet and notes 5, 37, 38.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Grasim 56%, the Birla promoter group 59%; Indian funds have replaced foreign ones',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions up, foreign investors down; promoter steady', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 4.2 lakh shareholders', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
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
  const vr = require('./ULTRACEMCO.val').syncVal();
  if (vr.changed && !fs.existsSync(path.join(RD, 'initiation.json'))) console.log('(valuation inputs changed: rebuild the model and rerun)');
  const B = fs.existsSync(path.join(__dirname, 'ULTRACEMCO.research.js')) ? require('./ULTRACEMCO.research') : null;
  const report = {
    symbol: 'ULTRACEMCO', listing: 'NSE: ULTRACEMCO · BSE: 532538', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Cement & Building Materials',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
