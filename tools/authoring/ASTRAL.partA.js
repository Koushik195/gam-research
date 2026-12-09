// Authoring source for the Astral initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Net Profit put on the owners' basis by
// ASTRAL.patch.js). Part B (ASTRAL.research.js + part2-6, shared ASTRAL.ctx.js) adds the research chapters.
// ASTRAL.val.js first syncs the revenue growth (business-line build) and the derived multiples into assumptions.json.
// Part A chapters (financials, capital); the writer is ASTRAL.js.
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'ASTRAL', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'ASTRAL.json'), 'utf8')).annual;
const keepR = SCR.periods.map(p => /^Mar \d{4}$/.test(p) && +p.slice(4) >= 2020 && +p.slice(4) <= 2026);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const ix = fy => MOD.labels.indexOf(fy);
const sumA = (k, from, to) => MOD[k].slice(ix(from), ix(to) + 1).reduce((s, x) => s + (x || 0), 0);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cash = [['FY21', 'FY23'], ['FY24', 'FY26'], ['FY21', 'FY26']].map(([a, z]) => ({ cfo: sumA('cfo', a, z), capex: sumA('capex', a, z), div: Math.abs(sumA('dividendsPaid', a, z)), acq: sumA('acquisitions', a, z) }));
const mi = (fy, k) => `{{A.${k}.${ix(fy)}|num}}`;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 16% a year since FY21; profit stuck at ₹520-550 cr for three years',
  blocks: [
    { p: 'Astral\'s consolidated revenue rose from ₹3,176 cr in FY21 to ₹6,569 cr in FY26 (+15.6% a year): plumbing tonnes grew 14% a year (136,590 to 263,030) and paints & adhesives 20% a year (₹758 cr to ₹1,890 cr). Profit grew fast to FY22 and then stalled: ₹404 cr in FY21, ₹484 cr in FY22, ₹457 cr in FY23, ₹546 cr in FY24, ₹524 cr in FY25 and ₹537 cr in FY26 (owners\' share). Three things held it back: PVC prices fell from their FY22 peak and took realisation per kg down from ₹225 (FY22) to ₹178 (FY26); depreciation more than doubled (₹116 cr to ₹292 cr) as new plants were built (Kanpur, Hyderabad, Dahej) and old ones expanded; and the paints and UK adhesives businesses earned little. The EBITDA margin (Screener basis, before other income) was 20.1% in the FY21 PVC boom and has sat at 15.7-17.2% since.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹3,176 cr in FY21, ₹6,569 cr in FY26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 20% in FY21, ~16% for the last three years', unit: 'EBITDA margin (%), Screener basis', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 10, max: 22, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: ₹546 cr in FY24, ₹537 cr in FY26', unit: 'Net profit to owners (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'ROE: 24% in FY21, 14% in FY26', unit: 'Return on equity (%)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: SRC.co },
    ] },
    { callout: '**Our view:** Astral grew its tonnes and its brand through a bad resin cycle and a heavy build-out, but shareholders have had three years without profit growth and a falling ROE. The bet in today\'s price, and in every broker model, is that this reverses now: plants that were built in FY24-26 fill up, resin prices stop falling, the CPVC resin plant cuts costs and paints stop losing money. Q1FY27 (EBITDA +25%, profit +52%) is the first sign.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Capex ran ahead of profit: ₹1,500 cr in five years, now slowing to ₹300-350 cr',
  blocks: [
    { p: `Over FY21-FY26 Astral generated ₹${n0(cash[2].cfo)} cr of operating cash, spent ₹${n0(cash[2].capex)} cr on capex (Screener, including work in progress), ₹${n0(cash[2].acq)} cr on acquisitions and paid ₹${n0(cash[2].div)} cr of dividends. Capex peaked at ₹554 cr in FY24 and ₹545 cr in FY25 (the Kanpur and Hyderabad pipe plants, the Dahej adhesives plant, bathware, valves). Management says it spent "almost ₹1,500 crores in capex in the last 4 to 5 years" and that "now it\'s the time to utilize the same and generate the cash flow" (Q1FY27 call). FY27 capex is guided at ₹300-350 cr, including the CPVC resin plant. ROCE (Screener) fell from 29% in FY21-22 to 19% in FY26 as capital employed grew faster than profit.` },
    { pair: [
      { type: 'column', title: 'Capex inside operating cash flow every year', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 29% in FY21-22, 19% in FY26', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 35, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash[0].cfo), n0(cash[1].cfo), n0(cash[2].cfo)],
      ['Capex', n0(cash[0].capex), n0(cash[1].capex), n0(cash[2].capex)],
      ['Acquisitions', n0(cash[0].acq), n0(cash[1].acq), n0(cash[2].acq)],
      ['Dividends paid', n0(cash[0].div), n0(cash[1].div), n0(cash[2].div)],
      { hl: true, cells: ['**Left over**', `**${n0(cash[0].cfo - cash[0].capex - cash[0].acq - cash[0].div)}**`, `**${n0(cash[1].cfo - cash[1].capex - cash[1].acq - cash[1].div)}**`, `**${n0(cash[2].cfo - cash[2].capex - cash[2].acq - cash[2].div)}**`] },
    ], source: 'Screener.in cash flow (acquisitions as Screener classifies them)' } },
    { callout: '**The capital question:** plumbing capacity rose from 290,180 t (FY23) to 417,640 t (FY26) while sales rose from 177,630 t to 263,030 t: utilisation 63% for the year, above 80% in Q4FY26. The plants are built; FY27-29 should be about filling them. That is why we forecast capex of ₹350-400 cr a year (about 4-5% of sales, half the FY24-25 rate) and free cash flow of ₹500-700 cr a year. The risk is that the cash finds a new home in paints or another acquisition rather than in returns.' },
  ],
};

module.exports = { financials, capital, RD, n0, mi, SRC, RL, RR };
