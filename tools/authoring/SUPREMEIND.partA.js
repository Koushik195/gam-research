// Authoring source for the Supreme Industries initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Supreme Petrochem's share of profit is inside
// Screener's other income). Part B (SUPREMEIND.research.js + part2-6, shared SUPREMEIND.ctx.js) adds the research chapters.
// SUPREMEIND.val.js first syncs the revenue growth (business-line build), the associate line in other income and the derived
// multiples into assumptions.json. No patch: no minorities, no share-count change.
// Part A chapters (financials, capital); the writer is SUPREMEIND.js.
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'SUPREMEIND', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'SUPREMEIND.json'), 'utf8')).annual;
const keepR = SCR.periods.map(p => /^Mar \d{4}$/.test(p) && +p.slice(4) >= 2020 && +p.slice(4) <= 2026);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const ix = fy => MOD.labels.indexOf(fy);
const sumA = (k, from, to) => MOD[k].slice(ix(from), ix(to) + 1).reduce((s, x) => s + (x || 0), 0);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cash = [['FY21', 'FY23'], ['FY24', 'FY26'], ['FY21', 'FY26']].map(([a, z]) => ({ cfo: sumA('cfo', a, z), capex: sumA('capex', a, z), div: Math.abs(sumA('dividendsPaid', a, z)) }));
const mi = (fy, k) => `{{A.${k}.${ix(fy)}|num}}`;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 12% a year since FY21; profit flat at ₹950-1,070 cr as PVC swung the margin',
  blocks: [
    { p: 'Supreme\'s revenue rose from ₹6,355 cr in FY21 to ₹11,218 cr in FY26 (+12% a year) and volume from ~409,000 to 753,907 tonnes (+13% a year). Profit did not follow: ₹978 cr in FY21, ₹865 cr in FY23, ₹1,070 cr in FY24, ₹961 cr in FY25 and ₹954 cr in FY26. The EBITDA margin peaked at 20% in FY21, when PVC prices soared and inventory gains flowed through, and has since moved between 13% and 15%, falling in years when PVC fell (FY23; FY25, when the inventory loss was at least ₹150 cr). Depreciation doubled from ₹213 cr to ₹428 cr as capacity grew. Profit includes Supreme Petrochem\'s share (₹101-120 cr in FY25-26), which Screener shows inside other income.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹6,355 cr in FY21, ₹11,218 cr in FY26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 20% in the FY21 PVC boom, 13-15% since', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 10, max: 22, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: no growth since FY21 (₹978 cr then, ₹954 cr in FY26)', unit: 'Net profit (₹ crore), incl. associate share', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'ROE: 36% in FY21, 16% in FY26', unit: 'Return on equity (%)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 40, source: SRC.co },
    ] },
    { callout: '**Our view:** Supreme is a volume-growth company whose profit is set by the polymer cycle. It nearly doubled its tonnes in five years and kept a 21%+ ROCE, but EBITDA per kg fell from ~₹31 to ~₹21 as the mix moved to plain pipe and prices were kept sharp. Our forecasts assume a 14.3-14.5% margin (the FY22-FY26 average) and no inventory gains or losses.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Self-funded growth: ₹1,402 cr of capex incl. Wavin in FY26, ₹1,000 cr more in FY27, still debt-free',
  blocks: [
    { p: `Over FY21-FY26 Supreme generated ₹${n0(cash[2].cfo)} cr of operating cash, spent ₹${n0(cash[2].capex)} cr on capex and paid ₹${n0(cash[2].div)} cr of dividends (Screener). Capex stepped up from ₹227 cr in FY21 to ₹890 cr in FY25 and ₹815 cr in FY26, plus ₹302 cr for Wavin's India pipes business (three plants, 71,000 tonnes, effective 1-Aug-2025). FY27 capex is guided at ~₹1,000 cr, mostly for ~100,000 tonnes of new piping capacity (Bihar, Jammu) and a material-handling plant at Malanpur. The company says it invests only where the return on capital employed exceeds 25%; ROCE (Screener) was 42% in FY21, 26-35% in FY22-FY24 and 21-22% in FY25-26.` },
    { pair: [
      { type: 'column', title: 'Capex inside operating cash flow every year', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 42% in FY21, 21% in FY26', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 45, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash[0].cfo), n0(cash[1].cfo), n0(cash[2].cfo)],
      ['Capex', n0(cash[0].capex), n0(cash[1].capex), n0(cash[2].capex)],
      ['Dividends paid', n0(cash[0].div), n0(cash[1].div), n0(cash[2].div)],
      { hl: true, cells: ['**Left over**', `**${n0(cash[0].cfo - cash[0].capex - cash[0].div)}**`, `**${n0(cash[1].cfo - cash[1].capex - cash[1].div)}**`, `**${n0(cash[2].cfo - cash[2].capex - cash[2].div)}**`] },
      ['Memo: Wavin India purchase (FY26, in investing cash flow)', '', '302', ''],
    ], source: 'Screener.in cash flow; AR FY26 note 42' } },
    { callout: '**The capital question:** cash surplus fell from ₹944 cr (Mar-2025) to ₹648 cr (Mar-2026) and ₹542 cr (Jun-2026) as capex and Wavin outran free cash flow. Capacity is rising faster than demand: piping capacity ~1 mn tonnes at Mar-2026 against 607,487 tonnes sold, ~65% utilisation, with another 100,000 tonnes coming. The 25% ROCE hurdle is the right rule; FY25-26 returns (21-22%) were below it.' },
  ],
};

module.exports = { financials, capital, RD, n0, mi, SRC, RL, RR };
