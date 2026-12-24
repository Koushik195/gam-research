// Authoring source for the Great Eastern Shipping initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Tax % / payout re-aligned and FY26 EPS
// put on the post-buyback share count by GESHIP.patch.js). Part B (GESHIP.research.js + part2-5, shared GESHIP.ctx.js)
// adds the research chapters. GESHIP.val.js first writes the derived multiples (GESHIP.mult.js) into assumptions.json.
// Usage: node tools/authoring/GESHIP.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'GESHIP', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/GESHIP.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('GESHIP: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const S = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8'));
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'GESHIP.json'), 'utf8')).annual;
const SCR = S.tables.ratios;
const keepR = SCR.periods.map(p => /^Mar \d{4}$/.test(p) && `${p.slice(4, 8)}-05-30` <= '2026-09-30');
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo1: sum('cfo', 'FY21', 'FY23'), cfo2: sum('cfo', 'FY24', 'FY26'), cx1: sum('capex', 'FY21', 'FY23'), cx2: sum('capex', 'FY24', 'FY26'), dv1: Math.abs(sum('dividendsPaid', 'FY21', 'FY23')), dv2: Math.abs(sum('dividendsPaid', 'FY24', 'FY26')) };
const bi = ['FY23', 'FY24', 'FY25', 'FY26'].map(ix);
const tk = (k, i) => `{{A.${k}.${i}|num}}`;
const nc = fy => (MOD.cash[ix(fy)] || 0) + (MOD.investments[ix(fy)] || 0) - MOD.borrowings[ix(fy)];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'A cycle, not a trend: profit swung from a loss in FY18-19 to a record in FY26 and a doubling in Q1FY27, on roughly the same fleet',
  blocks: [
    { p: `Revenue was ₹${n0(MOD.sales[ix('FY18')])} cr in FY18 and ₹${n0(MOD.sales[ix('FY26')])} cr in FY26 (consolidated); the fleet is of a similar size today (40 ships and 23 offshore assets at Aug-2026). What changed was the daily rate. EBITDA (before other income) went from ₹${n0(MOD.ebitda[ix('FY19')])} cr in FY19 (a ${Math.round(MOD.ebitdaMargin[ix('FY19')])}% margin) to ₹${n0(MOD.ebitda[ix('FY23')])} cr in FY23 and ₹${n0(MOD.ebitda[ix('FY26')])} cr in FY26 (${Math.round(MOD.ebitdaMargin[ix('FY26')])}%). Net profit went from a loss of ₹${n0(-MOD.pat[ix('FY18')])} cr (FY18) to ₹${n0(MOD.pat[ix('FY26')])} cr (FY26), and Q1FY27 alone made ₹1,309 cr. Costs are mostly fixed (crew, maintenance, depreciation), so almost every extra dollar of charter rate becomes profit: that is the operating leverage of a shipowner, in both directions.` },
    { pair: [
      { type: 'column', title: 'Revenue: flat for a decade, then a step up with the tanker boom; our FY27-29E fade it back', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: losses in FY18-19, a record ₹2,943 cr in FY26; our FY27E peak, then lower', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 30% at the FY19 trough, 58-63% now', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 80, source: SRC.co },
      { type: 'column', title: 'Other income: treasury income and ship-sale gains now ~20-30% of profit', unit: '₹ crore', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Other income', ref: 'fin.otherIncome', fmt: 'num' }, { name: 'Depreciation', ref: 'fin.dep', fmt: 'num' }], labels: 'none', source: SRC.co + '. Screener books profit on sale of ships as exceptional income (FY25 ₹490 cr, FY26 ₹441 cr).' },
    ] },
    { callout: '**Our view:** FY26 and especially Q1FY27 are the top of a cycle made by a war: the Strait of Hormuz disruption stretched oil and LPG voyages just as ship supply was tight. We model FY27E as the peak year (EPS ~₹300, Q1 plus a modest easing), then revenue down 15% and 8% as order books of 20-35% start to deliver. That still leaves FY29E profit far above any year before FY23. The risk to our numbers is two-sided and large.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: debt repaid, cash hoarded, ships replaced rather than added; first open-market buyback in 2026',
  blocks: [
    { p: `Over FY21-FY23 GE Shipping generated ₹${n0(cash.cfo1)} cr of operating cash, spent ₹${n0(cash.cx1)} cr on ships and rigs and paid ₹${n0(cash.dv1)} cr of dividends; over FY24-FY26 ₹${n0(cash.cfo2)} cr, ₹${n0(cash.cx2)} cr and ₹${n0(cash.dv2)} cr. The rest went to repaying debt and building cash: borrowings fell from ₹${n0(MOD.borrowings[ix('FY21')])} cr (Mar-21) to ₹${n0(MOD.borrowings[ix('FY26')])} cr (Mar-26). Capex is "switch" trades: selling 15-20-year-old ships and buying 5-12-year-old ones of similar size. Management says it will not grow the fleet at today's ship prices. Shareholders got dividends every quarter (FY26 ₹35.10 a share) and, from 4-Sep-2026, an open-market buyback of up to ₹900 cr at up to ₹1,530 a share.` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex: capex took ~45% of cash flow over six years', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 4% at the FY18-20 trough, 14-21% since FY23', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 25, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex (ships, rigs; gross of ship sales)', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      ['Dividends paid', n0(cash.dv1), n0(cash.dv2), n0(cash.dv1 + cash.dv2)],
      { hl: true, cells: ['**Left over (before ship-sale proceeds)**', `**${n0(cash.cfo1 - cash.cx1 - cash.dv1)}**`, `**${n0(cash.cfo2 - cash.cx2 - cash.dv2)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2 - cash.dv1 - cash.dv2)}**`] },
      ['Memo: net cash (cash and investments less borrowings) at the end', `${n0(nc('FY23'))} (Mar-23)`, `${n0(nc('FY26'))} (Mar-26)`, ''],
    ], source: 'Screener.in cash flow (consolidated). The FY22 tender buyback (41,99,323 shares) sits in financing cash flow. Ship-sale proceeds are in investing cash flow.' } },
    { callout: '**The capital question:** GE Shipping\'s discipline is real (it sold into the 2022-26 boom and repaid debt), but it now holds net cash of ₹8,056 cr (Jun-2026), about 36% of its market value before the buyback, earning ~6-7% before tax. Until ship prices fall, that cash dilutes returns. The buyback is the first sign management sees its own shares as cheaper than ships; at an average of ~₹1,413 a share to 30-Sep-2026 (₹262.72 cr for 18.59 lakh shares) it bought at ~0.75x its own consolidated NAV.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Balance sheet: net cash of ₹8,056 cr at Jun-2026; the last loan is repaid by Nov-2028',
  blocks: [
    { p: `At Mar-2026 consolidated borrowings were ₹${n0(MOD.borrowings[ix('FY26')])} cr on Screener against ₹${n0(MOD.cash[ix('FY26')])} cr of cash and bank balances and ₹${n0(MOD.investments[ix('FY26')])} cr of investments (mostly debt mutual funds): net cash ₹${n0(nc('FY26'))} cr on this basis, ₹7,402 cr on the company's (which counts other treasury items). By Jun-2026 the company reports net cash of ₹8,056 cr (USD593 mn), gross debt ₹799 cr; the parent's remaining USD119 mn of loans amortise to Nov-2028. The parent is rated AAA. Book value was ₹${n0(MOD.netWorth[ix('FY26')])} cr (Mar-26) and ₹18,099 cr (Jun-26), against a fleet the company values at market at roughly ₹18,900 cr more than cash (our reading of its NAV).` },
    { pair: [
      { type: 'column', title: 'From net debt to net cash: ₹6,816 cr at Mar-26 on Screener\'s lines', unit: 'Net cash (₹ crore; negative = net debt)', x: RL.slice(-8), series: [{ name: 'Net cash', values: RL.slice(-8).map(nc), fmt: 'num' }], labels: 'all', source: SRC.co + '. Cash and bank balances plus investments less borrowings (Screener).' },
      { type: 'line', title: 'Receivable days: 30-45', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', ...bi.map(i => tk('netWorth', i))],
      ['Borrowings', ...bi.map(i => tk('borrowings', i))],
      ['Cash and bank balances', ...bi.map(i => tk('cash', i))],
      ['Investments (mostly debt funds)', ...bi.map(i => tk('investments', i))],
      ['Net fixed assets (fleet, rigs)', ...bi.map(i => tk('fixedAssets', i))],
    ], source: SRC.co + '. AR FY26 consolidated balance sheet.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Ownership & governance', kicker: 'Ownership', title: 'Ownership',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign investors up to 31% by Jun-2026; promoters flat at 30.08%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 1.7 lakh shareholders, double the count before the boom', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (consolidated)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (before other income)', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 800 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. ship-sale gains)' },
      { key: 'interest', name: 'Finance cost' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 30 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (before other income)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const vr = require('./GESHIP.val').syncVal();
  if (vr.changed) console.log('(valuation inputs changed: rebuild the model and rerun)');
  const B = fs.existsSync(path.join(__dirname, 'GESHIP.research.js')) ? require('./GESHIP.research') : null;
  const report = {
    symbol: 'GESHIP', listing: 'NSE: GESHIP · BSE: 500620', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Infrastructure & Transport',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
