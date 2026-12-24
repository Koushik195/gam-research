// Authoring source for the SAIL initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; the group is ~99% the standalone
// company, minorities nil, so no patch). Part B (SAIL.research.js + part2-6, shared SAIL.ctx.js) adds the research chapters.
// SAIL.val.js first writes the derived EV/EBITDA and P/E multiples into assumptions.json.
// Usage: node tools/authoring/SAIL.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'SAIL', 'research');
// As-of guard (added with the Q2FY27 results update, as TCS.js): after the initiation the text and the derived multiples
// stay frozen; tools/publish.js runs this script, so it must not rewrite initiation.json or re-derive the multiples.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('SAIL: model is past the initiation as-of; initiation.json and multiples left unchanged (frozen).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'SAIL.json'), 'utf8')).annual;
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo1: sum('cfo', 'FY21', 'FY23'), cfo2: sum('cfo', 'FY24', 'FY26'), cx1: sum('capex', 'FY21', 'FY23'), cx2: sum('capex', 'FY24', 'FY26'), dv1: Math.abs(sum('dividendsPaid', 'FY21', 'FY23')), dv2: Math.abs(sum('dividendsPaid', 'FY24', 'FY26')) };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Volumes up 40% in six years; EBITDA still set by the cycle: ₹8,000-21,400 cr',
  blocks: [
    { p: `SAIL sold 14.2 MT of steel in FY20 and 19.93 MT in FY26 (about 1.1 MT of that was NMDC Steel's product, which SAIL marketed for a fee-like margin). Revenue went from ₹${n0(MOD.sales[ix('FY20')])} cr to ₹${n0(MOD.sales[ix('FY26')])} cr. EBITDA (Screener basis, before other income) did not follow a line: ₹${n0(MOD.ebitda[ix('FY21')])} cr in FY21, ₹${n0(MOD.ebitda[ix('FY22')])} cr at the FY22 peak, ₹${n0(MOD.ebitda[ix('FY23')])} cr in FY23, then ₹${n0(MOD.ebitda[ix('FY24')])} cr, ₹${n0(MOD.ebitda[ix('FY25')])} cr and ₹${n0(MOD.ebitda[ix('FY26')])} cr. Profit was ₹${n0(MOD.pat[ix('FY22')])} cr in FY22 and ₹${n0(MOD.pat[ix('FY23')])}-${n0(MOD.pat[ix('FY26')])} cr a year since. The driver is EBITDA per tonne: ₹4,962 to ₹13,187 over FY20-26 on Screener's basis, ₹9,976 in Q1FY27.` },
    { pair: [
      { type: 'column', title: 'EBITDA: ₹8,000-21,400 cr with the cycle; our FY27-29E ₹16,500-17,200 cr', unit: 'EBITDA (₹ crore, Screener basis)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: ₹12,243 cr at the FY22 peak, ₹2,200-3,400 cr since', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 8% at the trough, 21% at the peak', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 25, source: SRC.co },
      { type: 'column', title: 'Revenue follows volumes and steel prices', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
    { callout: '**Our view:** there is no "normal" steel year, so we forecast EBITDA per tonne against the cycle. On Screener\'s basis SAIL earned ₹7,228 (FY20), 8,574, 13,187 (FY22 peak), 4,962, 6,558, 5,972 and 6,081 (FY26) a tonne; ₹9,976 in Q1FY27 as prices protected by the safeguard duty met a lag in coal costs. We assume ₹8,300 for FY27E and ₹7,700 / 7,800 for FY28E / FY29E: above the FY23-26 average (~₹5,900), because the safeguard duty, cost cuts and captive coal help, but below Q1 because the pay revision due from Jan-2027 adds ~₹500/t a year and the duty steps down.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Six years of low capex repaired the balance sheet; the 35 MTPA plan means ~₹1 lakh cr in five years',
  blocks: [
    { p: `Over FY21-FY23 SAIL generated ₹${n0(cash.cfo1)} cr of operating cash (the FY21-22 boom plus inventory release), spent only ₹${n0(cash.cx1)} cr on capex and ₹${n0(cash.dv1)} cr on dividends, and cut borrowings from ₹54,127 cr (Mar-20) to ₹17,284 cr (Mar-22). Over FY24-FY26: ₹${n0(cash.cfo2)} cr, ₹${n0(cash.cx2)} cr and ₹${n0(cash.dv2)} cr. The next phase is different: ₹15,000 cr guided for FY27, more than ₹20,000 cr for FY28 and ₹25,000-26,000 cr a year after, for IISCO Burnpur (+4.5 MTPA, ~₹35,000 cr), Bokaro (+3 MTPA, ~₹18,000 cr), Bhilai (+3.5 MTPA, ~₹30,000 cr, not yet approved) and mines: ~₹1 lakh cr over FY27-31, 55-65% debt-funded (India Ratings). Returns were thin even in good years: ROCE ${RR('ROCE %').slice(-5).join('% / ')}% in FY22-FY26 (Screener).` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex: capex was 30-50% of cash flow; now it will exceed it', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 6-8% outside the FY22 peak', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 30, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex (fixed assets purchased)', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      ['Dividends paid', n0(cash.dv1), n0(cash.dv2), n0(cash.dv1 + cash.dv2)],
      { hl: true, cells: ['**Left over (mostly used to repay debt)**', `**${n0(cash.cfo1 - cash.cx1 - cash.dv1)}**`, `**${n0(cash.cfo2 - cash.cx2 - cash.dv2)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2 - cash.dv1 - cash.dv2)}**`] },
      ['Memo: borrowings incl. leases at the end', `${n0(MOD.borrowings[ix('FY23')])} (Mar-23)`, `${n0(MOD.borrowings[ix('FY26')])} (Mar-26)`, ''],
    ], source: 'Screener.in cash flow (consolidated). Interest paid (₹2,000-3,500 cr a year) comes on top.' } },
    { callout: '**The capital question:** SAIL\'s plan roughly doubles its asset base by FY31 in a market growing 7-9% a year, with capacity arriving across the industry at the same time. It has never earned its cost of capital outside a boom year, it has a record of spending less than guided and finishing late (India Ratings), and its expansion is decided with the Government as owner. The plan may well be right for India; whether it earns a return for minority shareholders is not yet visible.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: 'Net debt ₹26,900 cr including ₹10,300 cr of leases; ₹39,700 cr of contingent liabilities off the balance sheet',
  blocks: [
    { p: `At Mar-2026 consolidated borrowings were ₹${n0(MOD.borrowings[ix('FY26')])} cr, of which ₹10,258 cr were lease liabilities (long-term contracts for oxygen plants, power and logistics: up from ₹2,069 cr in Mar-21). Against them sat ₹${n0(MOD.cash[ix('FY26')])} cr of cash and ₹${n0(MOD.investments[ix('FY26')])} cr of investments (joint ventures at equity value). The company's own debt figure excludes leases: ₹21,663 cr at Mar-26 and ₹21,729 cr at Jun-26 (D/E 0.36). Inventory is the swing item: ₹33,035 cr at Mar-24, ₹23,881 cr at Mar-26 after ~0.9 MT of stock was sold. Off the balance sheet: **contingent liabilities of ₹39,723 cr** (excise and service tax ₹4,809 cr, other duties, cess and levies ₹11,095 cr, miscellaneous ₹11,128 cr, civil ₹3,488 cr; AR FY26 note 47.1), about half the market value. Most are old disputes that rarely crystallise, but they are large.` },
    { pair: [
      { type: 'column', title: 'Net debt (incl. leases, after investments): down from ₹50,000 cr in FY20', unit: 'Net debt (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Net debt', ref: 'A.netDebt', fmt: 'num' }], labels: 'all', source: SRC.co + '. Borrowings incl. leases less cash and investments.' },
      { type: 'line', title: 'Inventory days 158-222 (Screener basis); payables fund only part', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank balances', '{{A.cash.8|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments (JVs and other)', '{{A.investments.8|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.8|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
      ['Inventories', '{{A.inventories.8|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
    ], source: SRC.co + '. Lease liabilities from Screener\'s borrowings schedule; company debt from the Q1FY27 presentation (28-Jul-2026).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Government 65%, Indian institutions ~17%, foreign funds 7% and rising',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds doubled their stake in a year; promoter fixed at 65%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 15 lakh shareholders, down from 20 lakh', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (consolidated)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 400 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (Screener nets exceptional items)' },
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
  require('./SAIL.val').syncVal();
  const B = fs.existsSync(path.join(__dirname, 'SAIL.research.js')) ? require('./SAIL.research') : null;
  const report = {
    symbol: 'SAIL', listing: 'NSE: SAIL · BSE: 500113', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Metals & Mining',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
