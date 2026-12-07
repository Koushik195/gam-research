// Authoring source for the Shree Cement initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Net Profit put on the owners' basis
// by SHREECEM.patch.js for Union Cement's 1.56% minority). Part B (SHREECEM.research.js + part2-6, shared SHREECEM.ctx.js)
// adds the research chapters. SHREECEM.val.js first syncs the build into the segment drivers and writes the derived
// EV/EBITDA and P/E multiples into assumptions.json.
// Usage: node tools/authoring/SHREECEM.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'SHREECEM', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'SHREECEM.json'), 'utf8')).annual;
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p) && p >= 'Mar 2017');
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo1: sum('cfo', 'FY21', 'FY23'), cfo2: sum('cfo', 'FY24', 'FY26'), cx1: sum('capex', 'FY21', 'FY23'), cx2: sum('capex', 'FY24', 'FY26'), dv1: Math.abs(sum('dividendsPaid', 'FY21', 'FY23')), dv2: Math.abs(sum('dividendsPaid', 'FY24', 'FY26')) };
const bi = ['FY23', 'FY24', 'FY25', 'FY26'].map(ix);
const tk = (k, i) => `{{A.${k}.${i}|num}}`;
const depPct = fy => Math.round(MOD.dep[ix(fy)] / MOD.ebitda[ix(fy)] * 100);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 54% in five years; EBITDA flat-to-up in a cycle, and depreciation eats 60% of it',
  blocks: [
    { p: `Consolidated revenue went from ₹${n0(MOD.sales[ix('FY21')])} cr (FY21) to ₹${n0(MOD.sales[ix('FY26')])} cr (FY26), mostly on volume: India cement and clinker sales rose from 26.8 MT to 37.8 MT (standalone). EBITDA (Screener basis, before other income) did not follow: ₹${n0(MOD.ebitda[ix('FY21')])} cr in FY21, ₹${n0(MOD.ebitda[ix('FY23')])} cr in the FY23 fuel spike, ₹${n0(MOD.ebitda[ix('FY24')])} cr in FY24, ₹${n0(MOD.ebitda[ix('FY25')])} cr in FY25 (weak prices; Shree chose price over volume) and ₹${n0(MOD.ebitda[ix('FY26')])} cr in FY26. Profit to owners swings more than EBITDA because Shree depreciates on the written-down-value method: depreciation was ${depPct('FY21')}% of EBITDA in FY21 and ${depPct('FY25')}% in FY25 as new plants came in. Profit to owners: ₹${n0(MOD.pat[ix('FY22')])} cr (FY22), ₹${n0(MOD.pat[ix('FY23')])} cr, ₹${n0(MOD.pat[ix('FY24')])} cr, ₹${n0(MOD.pat[ix('FY25')])} cr and ₹${n0(MOD.pat[ix('FY26')])} cr (FY26).` },
    { pair: [
      { type: 'column', title: 'EBITDA: ₹3,000-4,600 cr for six years; our FY27-29E ₹4,900-6,300 cr', unit: 'EBITDA (₹ crore, Screener basis)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit to owners: halved twice (FY23, FY25)', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 30% at the FY21 peak, 17-22% since', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 35, source: SRC.co },
      { type: 'column', title: 'Depreciation: written-down value front-loads the charge on new plants', unit: 'Depreciation (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Depreciation', ref: 'fin.dep', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** Shree\'s earnings are a volume business with a cost cycle, plus a power business and a treasury. On a consolidated basis (incl. the UAE and power) it earned ₹985 a tonne of EBITDA in FY25 and ₹1,094 in FY26 (Screener basis), ₹1,111 in Q1FY27 through the fuel shock; on the standalone India basis ₹925-1,483 over FY21-26. We assume ₹1,060 in FY27E, ₹1,150 in FY28E and ₹1,175 in FY29E: back to the FY26 level and a little above, not back to FY21.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Self-funded growth for 15 years: capacity 46 → 69 MTPA since FY22, no debt, but returns of 7-17%',
  blocks: [
    { p: `Over FY21-FY23 Shree generated ₹${n0(cash.cfo1)} cr of operating cash, spent ₹${n0(cash.cx1)} cr on capex and ₹${n0(cash.dv1)} cr on dividends. Over FY24-FY26: ₹${n0(cash.cfo2)} cr, ₹${n0(cash.cx2)} cr and ₹${n0(cash.dv2)} cr. Capacity in India went from 46.4 MTPA (Mar-22) to 69.3 MTPA (Mar-26) without borrowing for it; cash and investments grew from ₹9,323 cr to ₹10,614 cr. Management has slowed capex to ~₹1,500 cr in FY27 (India) because utilisation is ~62%, and says it is 'not in the inorganic game'. The cost of this caution is returns: ROCE ${RR('ROCE %').slice(-5).join('% / ')}% in FY22-FY26 (Screener), held down by idle capacity and ~₹10,000 cr of treasury earning ~6-7%.` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex: capex took 27-129% of cash flow', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 7-20%, falling as cash and new capacity pile up', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 25, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex (fixed assets purchased)', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      ['Dividends paid', n0(cash.dv1), n0(cash.dv2), n0(cash.dv1 + cash.dv2)],
      { hl: true, cells: ['**Left over (went to treasury)**', `**${n0(cash.cfo1 - cash.cx1 - cash.dv1)}**`, `**${n0(cash.cfo2 - cash.cx2 - cash.dv2)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2 - cash.dv1 - cash.dv2)}**`] },
      ['Memo: cash and investments at the end', `${n0(MOD.cash[ix('FY23')] + MOD.investments[ix('FY23')])} (Mar-23)`, `${n0(MOD.cash[ix('FY26')] + MOD.investments[ix('FY26')])} (Mar-26)`, ''],
    ], source: 'Screener.in cash flow (consolidated). Interest paid (~₹200-260 cr a year) comes on top; treasury income adds to cash.' } },
    { callout: '**The capital question:** Shree builds cheaply and fast (a brownfield plant in 14 months, management) and never overpays for acquisitions. But since FY22 it has added 23 MTPA while selling only 10 MT more, and kept net cash worth ~11% of its market value. ROE of 5.6-12.1% over FY23-26 (standalone, AR) is below the ~11.6% cost of equity in three of four years. Better use of the cash (higher utilisation, a bigger dividend or a buyback) is the cheapest lever on returns.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net cash ₹8,746 cr at Mar-26 (~11% of the market value); AAA-rated',
  blocks: [
    { p: `At Mar-2026 consolidated borrowings were ₹${n0(MOD.borrowings[ix('FY26')])} cr (₹274 cr of leases; ₹700 cr of NCDs at 7.8%; the rest short-term working-capital loans) against ₹${n0(MOD.cash[ix('FY26')])} cr of cash and ₹${n0(MOD.investments[ix('FY26')])} cr of investments (bonds and debt mutual funds; ₹1,919 cr non-current, ₹8,353 cr current): net cash of ₹${n0(-MOD.netDebt[ix('FY26')])} cr (Crisil: 'over ₹8,700 cr'; management ₹8,348 cr at Jun-26). Minorities are tiny (₹47 cr, Union Cement's 1.56%). Off the balance sheet: the 2016 Competition Commission penalty of ₹397.51 cr (10% deposited, stayed, at NCLAT), a ₹18.44 cr CCI penalty from 2017, and a Rajasthan investment-subsidy dispute in the Supreme Court (₹317.54 cr accounted but not received, not provided) (AR FY26 note 34).` },
    { pair: [
      { type: 'column', title: 'Net cash: ₹6,100-8,700 cr through the expansion', unit: 'Net cash (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Net cash', values: MOD.netDebt.slice(ix('FY20')).map(v => -v), fmt: 'num' }], labels: 'all', source: SRC.co + '. Cash and investments less borrowings incl. leases.' },
      { type: 'line', title: 'Working capital is small: payables fund receivables', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Working capital days', values: RR('Working Capital Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', ...bi.map(i => tk('netWorth', i))],
      ['Borrowings incl. leases', ...bi.map(i => tk('borrowings', i))],
      ['Cash and bank balances', ...bi.map(i => tk('cash', i))],
      ['Investments (bonds, debt funds)', ...bi.map(i => tk('investments', i))],
      ['Net fixed assets', ...bi.map(i => tk('fixedAssets', i))],
      ['Capital work in progress', ...bi.map(i => tk('cwip', i))],
      ['Inventories', ...bi.map(i => tk('inventories', i))],
    ], source: SRC.co + '. AR FY26 consolidated balance sheet and notes 10, 12, 34.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Bangur family 62.6%; Indian funds have replaced foreign ones; only ~27,000 shareholders',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions up, foreign investors down; promoter steady', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 27,000 shareholders: a closely held, high-priced share', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY17–FY29E (consolidated)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)', hl: true, flag: { type: 'pct', th: 20 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation (written-down value)' },
      { key: 'otherIncome', name: 'Other income (treasury; Screener nets exceptional items)' },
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
  const vr = require('./SHREECEM.val').syncVal();
  if (vr.changed && !fs.existsSync(path.join(RD, 'initiation.json'))) console.log('(valuation inputs changed: rebuild the model and rerun)');
  const B = fs.existsSync(path.join(__dirname, 'SHREECEM.research.js')) ? require('./SHREECEM.research') : null;
  const report = {
    symbol: 'SHREECEM', listing: 'NSE: SHREECEM · BSE: 500387', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Cement & Building Materials',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
