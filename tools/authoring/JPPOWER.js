// Authoring source for the Jaiprakash Power Ventures initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; JPPOWER.patch.js fixes the share
// count, the Tax % row and Q1FY27 revenue). Part B (JPPOWER.research.js + part2-6, shared JPPOWER.ctx.js) adds the
// research chapters. JPPOWER.val.js first writes the derived valuation inputs into assumptions.json.
// Templates: ADANIPOWER (EV/EBITDA one-part SOTP, turnaround window), NAVA.
// Usage: node tools/authoring/JPPOWER.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'JPPOWER', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/JPPOWER.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('JPPOWER: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'JPPOWER.json'), 'utf8')).annual;
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo1: sum('cfo', 'FY21', 'FY23'), cfo2: sum('cfo', 'FY24', 'FY26'), cx1: sum('capex', 'FY21', 'FY23'), cx2: sum('capex', 'FY24', 'FY26') };
const nd = fy => MOD.borrowings[ix(fy)] - MOD.cash[ix(fy)] - MOD.investments[ix(fy)];
const i26 = ix('FY26');

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'From losses to profit on lower interest; EBITDA doubled in FY24 on merchant prices, then gave most of it back',
  blocks: [
    { p: `Revenue was ₹${n0(MOD.sales[ix('FY21')])} cr in FY21, ₹${n0(MOD.sales[ix('FY24')])} cr in FY24 and ₹${n0(MOD.sales[i26])} cr in FY26. Two things turned losses (FY16-FY20) into profit: the 2019 debt restructuring, which cut borrowings from ₹23,194 cr (Mar-19) to ₹6,023 cr (Mar-20) and finance cost from ₹2,614 cr (FY18) to ₹${n0(MOD.interest[ix('FY21')])} cr (FY21); and high exchange prices in FY23-FY24, which lifted EBITDA from ₹${n0(MOD.ebitda[ix('FY23')])} cr to ₹${n0(MOD.ebitda[ix('FY24')])} cr. As exchange prices fell, EBITDA dropped to ₹${n0(MOD.ebitda[ix('FY25')])} cr (FY25) and ₹${n0(MOD.ebitda[i26])} cr (FY26), although units sold rose 9% in FY26. Profit was ₹${n0(MOD.pat[ix('FY24')])} cr in FY24 (after a ₹461 cr exceptional loss) and ₹${n0(MOD.pat[i26])} cr in FY26.` },
    { pair: [
      { type: 'column', title: 'EBITDA: ₹1,100 cr (FY21-23) → ₹2,236 cr (FY24) → ₹1,367 cr (FY26)', unit: 'EBITDA before other income (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY27-29E carry no one-offs.' },
      { type: 'column', title: 'Net profit: losses to FY20, profit since FY21', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 33-34% in FY24-25, 25% in FY26', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 50, source: SRC.co },
      { type: 'column', title: 'Finance cost: ₹2,614 cr (FY18) to ₹375 cr (FY26)', unit: 'Finance cost (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Finance cost', ref: 'fin.interest', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** this is a merchant-exposed generator whose profit is set by the exchange price. FY24 was the peak, FY26 a trough (with ~₹100 cr of one-off costs), and Q1FY27 (EBITDA ₹759 cr, 43% margin) a price spike. Our FY28-29E EBITDA of ~₹1,660 cr a year sits between FY25 and FY26.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Capital allocation', title: 'No growth capex for a decade: cash went to lenders, and now partly to settle the JAL guarantee',
  blocks: [
    { p: `Over FY24-FY26 the company generated ₹${n0(cash.cfo2)} cr of operating cash and spent ₹${n0(cash.cx2)} cr on fixed assets; over FY21-FY23 ₹${n0(cash.cfo1)} cr and ₹${n0(cash.cx1)} cr. The rest repaid debt (borrowings ₹${n0(MOD.borrowings[ix('FY21')])} cr at Mar-21 → ₹${n0(MOD.borrowings[i26])} cr at Mar-26) and built cash (₹${n0(MOD.cash[i26])} cr at Mar-26). No dividend has been paid. Return on capital is modest: ROCE ${RR('ROCE %').slice(-5).join('% / ')}% in FY22-FY26 (Screener). On 19-Sep-2026 the company agreed to pay NARCL ₹511 cr to settle its guarantee of JAL's loans: about a quarter of its cash.` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex: capex is maintenance only', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 5-14%, set by merchant prices', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 25, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex (fixed assets purchased)', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      { hl: true, cells: ['**Left over for lenders and cash**', `**${n0(cash.cfo1 - cash.cx1)}**`, `**${n0(cash.cfo2 - cash.cx2)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2)}**`] },
      ['Memo: borrowings at the end', `${n0(MOD.borrowings[ix('FY23')])} (Mar-23)`, `${n0(MOD.borrowings[i26])} (Mar-26)`, ''],
    ], source: 'Screener.in cash flow (consolidated)' } },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & claims', kicker: 'Balance sheet', title: `Net debt only ₹${n0(nd('FY26'))} cr, but ₹3,806 cr of convertible preference shares and large disputed claims sit outside it`,
  blocks: [
    { p: `At Mar-2026 borrowings were ₹${n0(MOD.borrowings[i26])} cr against ₹${n0(MOD.cash[i26])} cr of cash and ₹${n0(MOD.investments[i26])} cr of investments: net debt ₹${n0(nd('FY26'))} cr. Three things the net-debt line leaves out: (1) the **₹3,805.53 cr of 0.01% compulsorily convertible preference shares** (CCCPs) issued to lenders in the 2019 restructuring, shown in equity, which convert into as many shares as their face value buys at the market price of the day; (2) **₹9,126 cr of claims not acknowledged as debts** at Mar-26 (₹2,116 cr a year earlier), mostly the Andhra Pradesh sand-mining notices; (3) the lenders' **recompense claim of ₹5,697 cr**, which the company disputes and has not provided for. Receivables: debtor days ${RR('Debtor Days').slice(-5).join(' / ')} in FY22-FY26 (Screener), including ₹403 cr withheld by UPPCL.` },
    { pair: [
      { type: 'column', title: 'Net debt: ₹21,000 cr (Mar-19) to under ₹1,000 cr', unit: 'Borrowings less cash and investments (₹ crore)', x: ['FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Net debt', values: ['FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(nd), fmt: 'num' }], labels: 'all', source: 'Screener.in balance sheet (consolidated)' },
      { type: 'line', title: 'Debtor days', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (incl. ₹3,806 cr CCCPs in reserves on Screener)', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank balances', '{{A.cash.8|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments', '{{A.investments.8|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
    ], source: SRC.co + '. AR FY26 consolidated balance sheet: equity ₹6,853 cr + CCCPs ₹3,806 cr + other equity ₹2,073 cr = ₹12,732 cr.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Adani Power 24% (from JAL), lenders and institutions falling, 24 lakh retail holders',
  blocks: [
    { pair: [
      { type: 'line', title: 'Institutions fell to 11% in the June quarter; the public rose to 58%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 24 lakh shareholders', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY19–FY29E (consolidated)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (before other income)', hl: true, flag: { type: 'pct', th: 30 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 500 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items, Screener)' },
      { key: 'interest', name: 'Finance cost' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹, on 685.35 cr shares)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional)' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  require('./JPPOWER.val').syncVal();
  const B = fs.existsSync(path.join(__dirname, 'JPPOWER.research.js')) ? require('./JPPOWER.research') : null;
  const report = {
    symbol: 'JPPOWER', listing: 'NSE: JPPOWER · BSE: 532627', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Power & Utilities',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
