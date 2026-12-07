// Authoring source for the Dalmia Bharat initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Net Profit put on the attributable
// basis by DALBHARAT.patch.js because Dalmia Cement (North East)'s ~5% minorities sit inside consolidated profit). Part B
// (DALBHARAT.research.js + part2-6, shared DALBHARAT.ctx.js) adds the research chapters. DALBHARAT.val.js first syncs the
// cement build into the segment drivers and writes the derived EV/EBITDA and P/E multiples and the listed-stake values into
// assumptions.json.
// Usage: node tools/authoring/DALBHARAT.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'DALBHARAT', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'DALBHARAT.json'), 'utf8')).annual;
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p) && p >= 'Mar 2019');
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo1: sum('cfo', 'FY21', 'FY23'), cfo2: sum('cfo', 'FY24', 'FY26'), cx1: sum('capex', 'FY21', 'FY23'), cx2: sum('capex', 'FY24', 'FY26'), dv1: Math.abs(sum('dividendsPaid', 'FY21', 'FY23')), dv2: Math.abs(sum('dividendsPaid', 'FY24', 'FY26')) };
const bi = ['FY23', 'FY24', 'FY25', 'FY26'].map(ix);
const tk = (k, i) => `{{A.${k}.${i}|num}}`;
const NDY = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const F26 = CO.fy26;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 46% in five years; EBITDA went sideways until FY26',
  blocks: [
    { p: `Dalmia's consolidated revenue went from ₹${n0(MOD.sales[ix('FY21')])} cr in FY21 to ₹${n0(MOD.sales[ix('FY26')])} cr in FY26 as volume rose from 20.7 MT to 30.0 MT. EBITDA (Screener basis, before other income) did not follow: ₹${n0(MOD.ebitda[ix('FY21')])} cr in FY21 (a Covid-year peak, 27% margin), ₹${n0(MOD.ebitda[ix('FY23')])} cr in FY23 when fuel spiked, ₹${n0(MOD.ebitda[ix('FY25')])} cr in FY25 when prices fell, and a record ₹${n0(MOD.ebitda[ix('FY26')])} cr in FY26 on price, a ₹100/t cost take-out and a better mix. Profit to owners was ₹${n0(MOD.pat[ix('FY21')])} cr in FY21, ₹${n0(MOD.pat[ix('FY25')])} cr in FY25 and ₹${n0(MOD.pat[ix('FY26')])} cr in FY26. Depreciation is heavy (~9% of revenue), partly from ~₹5,700 cr of intangibles created by the 2019 group restructuring.` },
    { pair: [
      { type: 'column', title: 'EBITDA: ₹2,770 cr (FY21) to ₹3,083 cr (FY26); our FY27-29E ₹3,150-4,430 cr', unit: 'EBITDA (₹ crore, Screener basis)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit to owners: no trend for five years', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 27% in FY21, 17% in FY23-25, 21% in FY26', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: SRC.co },
      { type: 'column', title: 'Revenue follows volume', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
    { callout: '**Our view:** Dalmia is a volume-and-cost story in the two most competitive regions of India. EBITDA per tonne (Screener basis) was ₹1,338 in FY21, ₹906-916 in FY23-24, ₹819 in FY25 and ₹1,028 in FY26. We assume ₹960 in FY27E (Q2 cost spike, central India start-up losses), ₹1,040 in FY28E and ₹1,060 in FY29E: about FY26 levels, not a return to FY21.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Capacity up ~50% since 2022, and now an acquisition; returns stayed in single digits',
  blocks: [
    { p: `Over FY21-FY23 Dalmia generated ₹${n0(cash.cfo1)} cr of operating cash, spent ₹${n0(cash.cx1)} cr on capex and ₹${n0(cash.dv1)} cr on dividends. Over FY24-FY26: ₹${n0(cash.cfo2)} cr, ₹${n0(cash.cx2)} cr and ₹${n0(cash.dv2)} cr. Capex has run at or above operating cash flow since FY23; the gap was filled by selling non-core holdings (the refractory stake for ₹800 cr in 2023, IEX shares for ₹742 cr in FY26) and by borrowing. On top came the central India plants (EV ₹2,850 cr, 29-May-2026). Management guides ₹3,200-3,400 cr of capex in FY27 and ₹3,000-3,500 cr a year after that before any new announcement. Returns are low: Screener ROCE ${RR('ROCE %').slice(-6).join('% / ')}% in FY21-FY26; the company's own 'core cement' ROCE was 12.1% in FY26 (9.9% in FY25), the group's 8.2%.` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex: capex took all the operating cash from FY24', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 6-10% since FY21 (Screener basis)', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 15, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex (fixed assets purchased)', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      ['Dividends paid', n0(cash.dv1), n0(cash.dv2), n0(cash.dv1 + cash.dv2)],
      { hl: true, cells: ['**Left over before investments and acquisitions**', `**${n0(cash.cfo1 - cash.cx1 - cash.dv1)}**`, `**${n0(cash.cfo2 - cash.cx2 - cash.dv2)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2 - cash.dv1 - cash.dv2)}**`] },
      ['Memo: net debt at the end (Screener basis)', `${n0(MOD.netDebt[ix('FY23')])} (Mar-23)`, `${n0(MOD.netDebt[ix('FY26')])} (Mar-26)`, ''],
    ], source: 'Screener.in cash flow (consolidated). Interest paid comes on top; stake sales (refractories ₹800 cr, IEX ₹742 cr in FY26) came in.' } },
    { callout: '**The capital question:** Dalmia has added capacity by buying distressed plants (Bokaro, Kalyanpur, Murli, now Rewa and the UP grinding units) and by building in its home regions. The plants come cheap (the central assets at ~₹5,500 a tonne of cement capacity: EV ₹2,850 cr for 5.2 MTPA, "close to replacement cost", management), but they have not lifted returns: ROCE has stayed at 6-10% on Screener\'s basis, below a ~11-12% cost of capital. The 110-130 MTPA ambition would need far more capital; management now calls it "directional".' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: `From net cash to ~1.5x EBITDA: the central India deal moved net debt to ₹4,431 cr (Jun-26)`,
  blocks: [
    { p: `At Mar-2026 consolidated borrowings were ₹6,752 cr plus ₹654 cr of leases, against ₹224 cr of cash and ₹5,878 cr of investments (₹3,846 cr in debt mutual funds, ₹125 cr of bonds, the IEX stake at ₹${n0(F26.iexFairValue)} cr and the Dalmia Bharat Sugar stake at ₹${n0(F26.dalmiaSugarFairValue)} cr): net debt ₹${n0(MOD.netDebt[ix('FY26')])} cr on Screener's basis, ₹1,413 cr in the AR's capital-management note and ₹1,428 cr (0.46x EBITDA) in the company's presentation. Then the acquisition: gross debt rose to ₹9,108 cr and net debt to ₹4,431 cr (1.47x trailing EBITDA) at Jun-2026, with IEX (₹1,225 cr) counted as cash. Management's ceiling is 2x. Minorities are ₹${n0(144)} cr. Off the balance sheet: contingent liabilities of ~6% of equity (company) and incentive receivables of ₹822 cr from state governments (Jun-26).` },
    { pair: [
      { type: 'column', title: 'Net debt (Screener basis): net cash in FY22-24, ₹1,304 cr at Mar-26, more after the deal', unit: 'Net debt (₹ crore; negative = net cash)', x: NDY.map(f => 'Mar-' + f.slice(2)), series: [{ name: 'Net debt', values: NDY.map(f => Math.round(MOD.netDebt[ix(f)])), fmt: 'num' }], labels: 'all', source: 'Screener.in: borrowings incl. leases − cash − investments (IEX and other stakes at fair value)' },
      { type: 'line', title: 'Working capital is small: payables roughly fund inventory', unit: 'Days (Screener basis)', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, Screener)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (to owners)', ...bi.map(i => tk('netWorth', i))],
      ['Borrowings incl. leases', ...bi.map(i => tk('borrowings', i))],
      ['Cash and bank balances', ...bi.map(i => tk('cash', i))],
      ['Investments (treasury, IEX, Dalmia Sugar)', ...bi.map(i => tk('investments', i))],
      ['Net fixed assets (incl. restructuring intangibles)', ...bi.map(i => tk('fixedAssets', i))],
      ['Capital work in progress', ...bi.map(i => tk('cwip', i))],
      ['Inventories', ...bi.map(i => tk('inventories', i))],
    ], source: SRC.co + '. AR FY26 notes 5, 9 and 42; Q1FY27 presentation (Jun-26 debt).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Dalmia family 55.8%; Indian funds have replaced foreign investors',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoter steady at 55.8%; DIIs up, FIIs down', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 73,000 shareholders', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY19–FY29E (consolidated)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)', hl: true, flag: { type: 'pct', th: 20 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation and amortisation' },
      { key: 'otherIncome', name: 'Other income (Screener nets exceptional items)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit to owners', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex (FY27E incl. the central India acquisition)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (net of exceptional items)' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit to owners', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  const vr = require('./DALBHARAT.val').syncVal();
  if (vr.changed && !fs.existsSync(path.join(RD, 'initiation.json'))) console.log('(valuation inputs changed: rebuild the model and rerun)');
  const B = fs.existsSync(path.join(__dirname, 'DALBHARAT.research.js')) ? require('./DALBHARAT.research') : null;
  const report = {
    symbol: 'DALBHARAT', listing: 'NSE: DALBHARAT · BSE: 542216', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Cement & Building Materials',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
