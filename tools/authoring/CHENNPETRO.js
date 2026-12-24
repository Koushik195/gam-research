// Authoring source for the Chennai Petroleum (CPCL) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated = standalone + JVs; no minorities, no
// patch needed: 14.89 cr shares unchanged). Part B (CHENNPETRO.research.js + part2-6, shared CHENNPETRO.ctx.js) adds the
// research chapters. CHENNPETRO.val.js first writes the derived SOTP inputs into assumptions.json.
// Usage: node tools/authoring/CHENNPETRO.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'CHENNPETRO', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/CHENNPETRO.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('CHENNPETRO: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'CHENNPETRO.json'), 'utf8')).annual;
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo1: sum('cfo', 'FY21', 'FY23'), cfo2: sum('cfo', 'FY24', 'FY26'), cx1: sum('capex', 'FY21', 'FY23'), cx2: sum('capex', 'FY24', 'FY26'), dv1: Math.abs(sum('dividendsPaid', 'FY21', 'FY23')), dv2: Math.abs(sum('dividendsPaid', 'FY24', 'FY26')) };
const E = fy => n0(MOD.ebitda[ix(fy)]), PAT = fy => n0(MOD.pat[ix(fy)]);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Loss, boom, good, bust, good: EBITDA of ₹1,000-5,700 cr in the last five years',
  blocks: [
    { p: `CPCL's revenue follows crude (₹22,222 cr in FY21, ₹76,271 cr in FY23, ₹63,148 cr in FY26, net of excise), so revenue growth tells you little. Profit depends on one number: the gross refining margin (GRM), the difference between what products sell for and what the crude cost, per barrel. EBITDA was ₹${E('FY21')} cr in FY21, ₹${E('FY22')} cr in FY22, ₹${E('FY23')} cr in FY23 (the 2022 war boom, GRM US$11.91), ₹${E('FY24')} cr in FY24 (US$8.64), ₹${E('FY25')} cr in FY25 (US$4.22) and ₹${E('FY26')} cr in FY26 (US$9.28). Net profit went ₹${PAT('FY22')} → ${PAT('FY23')} → ${PAT('FY24')} → ${PAT('FY25')} → ${PAT('FY26')} cr; FY20 was a ₹2,056 cr loss. There is no trend here, only the cycle.` },
    { pair: [
      { type: 'column', title: 'EBITDA swings five-fold with the refining margin', unit: 'EBITDA (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: two losses and a ₹214 cr year since FY19', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: −6% to +9%; we forecast ~5%', unit: 'EBITDA margin (%), on net sales', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Revenue tracks crude, not volumes', unit: 'Net sales (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
    { callout: '**Our view:** CPCL has no "normal" year. The right base is a mid-cycle GRM. Over FY22-FY26 it averaged US$8.6/bbl, but that includes the 2022 boom; FY24 (US$8.64) is the closest thing to an ordinary year. We forecast US$9.0 for FY27E (Q1 was US$8.78 after export duties), then US$8.0 and US$7.5, which gives EBITDA of ~₹4,200 cr and ~₹3,800 cr in FY28E-FY29E.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Small capex, debt repaid, dividends restored: a cash machine in good years',
  blocks: [
    { p: `Over FY24-FY26 CPCL generated ₹${n0(cash.cfo2)} cr of operating cash, spent ₹${n0(cash.cx2)} cr on capex and paid ₹${n0(cash.dv2)} cr of dividends; over FY21-FY23 the figures were ₹${n0(cash.cfo1)} cr, ₹${n0(cash.cx1)} cr and ₹${n0(cash.dv1)} cr. The surplus repaid debt: borrowings fell from ₹9,238 cr (Mar-22) to ₹1,964 cr (Mar-26), including the last ₹500 cr of preference shares held by IOC (redeemed Sep-2025). Capex is modest because the big upgrade (the resid upgradation project with its delayed coker, completed around 2019 per the AR timeline) is done: ~₹500 cr a year of maintenance plus ₹2,000 cr over 2-3 years for a Group II/III lube base-stock plant and 300 fuel stations. Returns follow the margin: ROE ${n0(MOD.roe[ix('FY23')])}% in FY23, ${n0(MOD.roe[ix('FY25')])}% in FY25, ${n0(MOD.roe[ix('FY26')])}% in FY26.` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex: capex is small, cash follows the GRM', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: negative in FY20, 45% in FY23, 4% in FY25', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      ['Dividends paid', n0(cash.dv1), n0(cash.dv2), n0(cash.dv1 + cash.dv2)],
      { hl: true, cells: ['**Left over (mostly used to repay debt)**', `**${n0(cash.cfo1 - cash.cx1 - cash.dv1)}**`, `**${n0(cash.cfo2 - cash.cx2 - cash.dv2)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2 - cash.dv1 - cash.dv2)}**`] },
      ['Memo: borrowings at the end', '4,260 (Mar-23)', '1,964 (Mar-26)', ''],
    ], source: 'Screener.in cash flow (consolidated); AR FY26 ten-year profile.' } },
    { callout: '**The capital question is Nagapattinam.** CPCL\'s own spending is small, but it has signed up for ~25% of the equity of a 9 MMTPA refinery-cum-petrochemical JV (CBRPL) whose cost has risen from ₹29,361 cr to ₹36,400 cr and which is being redesigned because the returns did not work. ₹1,438 cr is already sunk (land, design and pre-project costs) and the AR shows a further ₹2,272 cr capital commitment. Until the Government approves a configuration, nobody knows the final cheque.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'From ₹9,000 cr of net debt to a small net-debt position in four years; working capital follows crude',
  blocks: [
    { p: 'At Mar-2026 borrowings were ₹1,964 cr (₹1,626 cr short term, ₹325 cr long term incl. a 0.1% SIPCOT soft loan, ₹13 cr leases) against ₹1,257 cr of cash and ₹491 cr of investments (mostly the 50% JV Indian Additives at equity value and ₹85 cr of CBRPL warrants): net debt ₹216 cr. On top sits ₹1,438 cr of CBRPL project assets "held for transfer" (land, licensor fees, construction-period costs), which we count at book in net cash for the valuation. Working capital swings with crude: inventories were ₹8,199 cr at Mar-26, and borrowings rose in Q1FY27 as crude hit US$100 (finance cost ₹52 cr vs ₹16 cr in Q4FY26). Liquidity is ample: ~₹4,935 cr of unused bank limits at Jun-2026 (ICRA) and an IOC parent rated AAA.' },
    { pair: [
      { type: 'column', title: 'Net debt: ₹9,000 cr in FY22, ₹216 cr in FY26', unit: 'Net debt (₹ crore)', x: 'A.labels', from: 'FY19', series: [{ name: 'Net debt', ref: 'A.netDebt', fmt: 'num' }], labels: 'all', source: SRC.co + '. Borrowings less cash and investments (CBRPL assets excluded).' },
      { type: 'line', title: 'Inventory days 23-87: working capital follows crude', unit: 'Days (of revenue)', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings (incl. preference shares, leases)', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and equivalents', '{{A.cash.8|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments (JVs at equity, CBRPL warrants)', '{{A.investments.8|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['CBRPL assets held for transfer (net, inside other assets)', '857', '1,036', '1,305', '1,438'],
      ['Net fixed assets', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Inventories', '{{A.inventories.8|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
    ], source: SRC.co + '. CBRPL: AR FY26 ten-year profile and note 44.1; liquidity: ICRA (14-Sep-2026).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Indian Oil 51.9%, Iran\'s Naftiran 15.4%, foreign funds 15%; free float ~33%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds 0.7% (Mar-21) → 15.9% (Mar-24) → 15.0% (Jun-26)', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Retail holders: ~207,000 at the FY25 peak, ~150,000 now', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY19–FY29E (consolidated)', rows: [
      { key: 'sales', name: 'Revenue (net of excise)', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 250 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. JV share)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹, 14.89 cr shares)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. JV share)' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./CHENNPETRO.val').syncVal();
  const B = fs.existsSync(path.join(__dirname, 'CHENNPETRO.research.js')) ? require('./CHENNPETRO.research') : null;
  const report = {
    symbol: 'CHENNPETRO', listing: 'NSE: CHENNPETRO · BSE: 500110', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Oil, Gas & Consumable Fuels',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
