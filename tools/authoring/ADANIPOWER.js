// Authoring source for the Adani Power initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; ADANIPOWER.patch.js puts profit on
// the owners' basis). Part B (ADANIPOWER.research.js + part2-6, shared ADANIPOWER.ctx.js) adds the research chapters.
// ADANIPOWER.val.js first writes the derived valuation inputs into assumptions.json.
// Templates: JSWSTEEL / JINDALSAW (EV/EBITDA as a one-part SOTP less net debt) for structure, MARUTI for depth.
// Usage: node tools/authoring/ADANIPOWER.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'ADANIPOWER', 'research');
// As-of guard (as in TCS.js): after a results update moves the as-of, the 30-Sep-2026 initiation text and valuation inputs stay frozen.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('ADANIPOWER: model is past the initiation as-of; initiation.json and val inputs left unchanged (frozen).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'ADANIPOWER.json'), 'utf8')).annual;
const SEG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8')).annual;
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo1: sum('cfo', 'FY21', 'FY23'), cfo2: sum('cfo', 'FY24', 'FY26'), cx1: sum('capex', 'FY21', 'FY23'), cx2: sum('capex', 'FY24', 'FY26') };
const sg = fy => SEG.find(a => a.fy === fy);
const yrs = ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Continuing EBITDA tripled from FY20 to FY24, then went flat; regulatory one-offs inflated profit for six years',
  blocks: [
    { p: `Revenue rose from ₹${n0(MOD.sales[ix('FY20')])} cr in FY20 to ₹${n0(MOD.sales[ix('FY26')])} cr in FY26 as capacity went from ~12,450 MW (FY22) to 18,150 MW and Godda (1,600 MW, for Bangladesh) started in 2023. The company's continuing EBITDA, which strips out prior-period regulatory income, was ₹5,774 cr in FY20, ₹8,540 cr in FY23, ₹18,789 cr in FY24, ₹21,575 cr in FY25 and ₹21,285 cr in FY26: a step change in FY24, then flat as merchant prices fell. On top came ₹30,500 cr of one-time income over FY20-FY26 (₹9,322 cr in FY24 alone), as regulators and courts settled old change-in-law and coal-shortfall claims with carrying cost. Profit to owners was ₹${n0(MOD.pat[ix('FY24')])} cr in FY24 and ₹${n0(MOD.pat[ix('FY26')])} cr in FY26; about ₹1,800 cr of FY26 profit was one-off.` },
    { pair: [
      { type: 'stacked', title: 'Continuing vs one-time EBITDA: one-offs were 40-50% of EBITDA in FY21-FY23', unit: 'EBITDA (₹ crore, company basis incl. other income)', x: yrs, series: [{ name: 'Continuing', values: yrs.map(f => sg(f).contEbitda), fmt: 'num' }, { name: 'One-time (prior-period)', values: yrs.map(f => sg(f).oneTime), fmt: 'num' }], labels: 'none', source: 'Company presentations (Q4FY26, Aug-2026)' },
      { type: 'column', title: 'Profit to owners: FY24 peak was half one-offs', unit: 'Net profit, owners (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY27-29E carry no one-time income.' },
    ] },
    { pair: [
      { type: 'column', title: 'Operating EBITDA (Screener basis, before other income)', unit: 'EBITDA (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY21-FY26 include one-time revenue; forecasts do not.' },
      { type: 'line', title: 'EBITDA margin: 33-36% reported; our FY27-29E 36-38%', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 50, source: SRC.co },
    ] },
    { callout: '**Our view:** the business to value is the continuing one: ~99 BU sold in FY26 at ₹1.97 of operating EBITDA per kWh (before other income). That is what Q1FY27 lifted to ₹2.29 (peak-season demand, merchant prices up after the Middle East disruption) and what the 23.7 GW pipeline is supposed to double by FY32. One-off regulatory income has mostly run its course: ₹9,322 cr in FY24, ₹2,433 cr in FY25, ₹2,146 cr in FY26, ₹1,386 cr in Q1FY27. We forecast none.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Capex went from ₹2,600 cr (FY24) to ₹23,350 cr (FY26); the plan needs ₹25,000-35,000 cr+ a year',
  blocks: [
    { p: `Over FY24-FY26 Adani Power generated ₹${n0(cash.cfo2)} cr of operating cash and spent ₹${n0(cash.cx2)} cr on capex, plus ₹9,546 cr on acquisitions in FY25-FY26 (Korba, Tuticorin, Butibori; Screener cash flow), and paid no dividend; ₹7,315 cr of promoter-held perpetual securities were redeemed. Over FY21-FY23 it generated ₹${n0(cash.cfo1)} cr and spent only ₹${n0(cash.cx1)} cr on capex: cash then went to cutting debt (net debt ₹50,600 cr in FY21 → ₹26,545 cr in FY24). The new plan is of another order: ~₹25,000 cr in FY27, ~₹33,000 cr in FY28 and above ₹35,000 cr a year after that, over ₹2 lakh cr in seven years, of which ~₹60,000 cr is to be borrowed. Returns are high today on a depreciated fleet: ROCE ${RR('ROCE %').slice(-5).join('% / ')}% in FY22-FY26 (Screener, including one-offs).` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex: the build-out has started', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: lifted by one-offs in FY23-FY24', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 40, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex (fixed assets purchased)', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      { hl: true, cells: ['**Left over before acquisitions and interest**', `**${n0(cash.cfo1 - cash.cx1)}**`, `**${n0(cash.cfo2 - cash.cx2)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2)}**`] },
      ['Memo: borrowings at the end', `${n0(MOD.borrowings[ix('FY23')])} (Mar-23)`, `${n0(MOD.borrowings[ix('FY26')])} (Mar-26)`, ''],
    ], source: 'Screener.in cash flow (consolidated). Acquisitions FY25 ₹5,581 cr, FY26 ₹3,965 cr; perpetual securities redeemed FY25 ₹4,258 cr, FY26 ₹3,057 cr (AR FY26).' } },
    { callout: '**The capital question:** each new 800 MW unit costs ~₹8,000 cr and earns its return through a 25-year capacity charge of ₹3.6-4.3/kWh, paid if the plant is available. That is a regulated-utility return (low-to-mid teens on equity), bought with debt, and paid for upfront. The acquired plants (₹3.5 cr/MW) were the cheap growth; the next 24 GW is full-price growth.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: 'Net debt ₹47,643 cr at Jun-26 (2.1x EBITDA), up from ₹26,545 cr in FY24; we see ~₹91,000 cr by FY29E',
  blocks: [
    { p: `At Mar-2026 borrowings were ₹${n0(MOD.borrowings[ix('FY26')])} cr against ₹${n0(MOD.cash[ix('FY26')])} cr of cash and ₹${n0(MOD.investments[ix('FY26')])} cr of investments: net debt ₹${n0(MOD.borrowings[ix('FY26')] - MOD.cash[ix('FY26')] - MOD.investments[ix('FY26')])} cr on Screener's basis, ₹45,022 cr on the company's (senior loans ₹44,228 cr, working capital ₹9,066 cr). At Jun-2026 net debt was ₹47,643 cr, 2.12x trailing continuing EBITDA; management's ceiling is 3x. Trade receivables are large: debtor days ${RR('Debtor Days').slice(-5).join(' / ')} in FY22-FY26 (Screener), 85% of them from state discoms and Bangladesh's BPDB, secured by ₹3,037 cr of letters of credit and, for Godda, a Bangladesh sovereign guarantee.` },
    { pair: [
      { type: 'column', title: 'Net debt: falling to FY24, rising again with the build-out', unit: 'Net debt (₹ crore, company basis)', x: ['FY19', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'Jun-26'], series: [{ name: 'Net debt', values: [45957, 50600, 45800, 39400, 26545, 31024, 45022, 47643], fmt: 'num' }], labels: 'all', source: 'Company presentations (Q4FY26, Q1FY27, Aug-2026)' },
      { type: 'line', title: 'Debtor days: 126 (FY22) → 79 (FY26)', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (owners, incl. perpetual securities to FY25)', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Perpetual securities inside net worth', '13,215', '7,315', '3,057', '0'],
      ['Borrowings', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank balances', '{{A.cash.8|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments', '{{A.investments.8|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.8|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
    ], source: SRC.co + '. Perpetual securities (promoter-held, AR FY26 note 20) are equity in the accounts; we treat them as debt-like in EV.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: promoters 74.96%, at the 75% ceiling; foreign funds down to 11.8%, Indian institutions up to 4.1%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds selling, Indian institutions buying', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 21 lakh shareholders', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY19–FY29E (consolidated; profit and EPS to owners)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis, before other income)', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 400 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. prior-period LPS/carrying cost)' },
      { key: 'interest', name: 'Finance cost' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (owners)', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹, post-split)', fmt: 'n2' },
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
  require('./ADANIPOWER.val').syncVal();
  const B = fs.existsSync(path.join(__dirname, 'ADANIPOWER.research.js')) ? require('./ADANIPOWER.research') : null;
  const report = {
    symbol: 'ADANIPOWER', listing: 'NSE: ADANIPOWER · BSE: 533096', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Power & Utilities',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
