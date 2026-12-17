// Authoring source for the Finolex Industries initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; the associates' share of profit sits inside
// Screener's other income). Part B (FINPIPE.research.js + part2-6, shared FINPIPE.ctx.js) adds the research chapters.
// No patch: no minorities; Screener's share count (62.07 cr) is within 0.1% of the 62.05 cr in issue.
// Part A chapters (financials, capital); the writer is FINPIPE.js.
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'FINPIPE', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'FINPIPE.json'), 'utf8')).annual;
const keepR = SCR.periods.map(p => /^Mar \d{4}$/.test(p) && +p.slice(4) >= 2020 && +p.slice(4) <= 2026);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const ix = fy => MOD.labels.indexOf(fy);
const sumA = (k, from, to) => MOD[k].slice(ix(from), ix(to) + 1).reduce((s, x) => s + (x || 0), 0);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cash = [['FY21', 'FY23'], ['FY24', 'FY26'], ['FY21', 'FY26']].map(([a, z]) => ({ cfo: sumA('cfo', a, z), capex: sumA('capex', a, z), div: Math.abs(sumA('dividendsPaid', a, z)) }));
const mi = (fy, k) => `{{A.${k}.${ix(fy)}|num}}`;
const capexPct = sumA('capex', 'FY21', 'FY26') / sumA('sales', 'FY21', 'FY26') * 100;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue ₹4,000-4,650 cr for five years; profit set by the PVC spread, not by growth',
  blocks: [
    { p: 'Finolex\'s revenue was ₹3,462 cr in FY21 and ₹4,113 cr in FY26 (+3.5% a year), and has sat between ₹4,113 cr and ₹4,647 cr since FY22. Volume grew (212,060 tonnes of pipes and fittings in FY21, 332,736 in FY26) but realisations fell with PVC prices. Profit swung far more than revenue: the EBITDA margin was 28.6% in FY21 and 22.0% in FY22, when the resin plant earned ₹696-723 cr of segment profit on a PVC boom, then 6.7% in FY23 when PVC collapsed, and 11.5-16.5% since. Reported profit also carries two land deals: ₹376 cr (pre-tax) in FY22 and ₹417 cr in FY25 from transferring leasehold rights in Pune, ₹315 cr and ₹333 cr after tax. Without them EPS was ₹11.89 (FY21), ₹11.86, ₹4.04, ₹7.63, ₹7.52 and ₹9.65 (FY26). Other income (treasury income, the Finolex Cables dividend and the associates\' share) was ₹254 cr in FY26, 32% of profit before tax.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹4,113-4,647 cr since FY22', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 28.6% (FY21), 6.7% (FY23), 16.5% (FY26)', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: two land gains (FY22, FY25) inside the reported figure', unit: 'Net profit (₹ crore), reported, incl. associates', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'ROE: 29-30% in FY21-22, 6-14% since', unit: 'Return on equity (%)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 35, source: SRC.co },
    ] },
    { callout: '**Our view:** Finolex is a pipe business with a PVC plant attached, and the plant sets the profit. In good spread years (FY21-22) it earned ₹43-47 of EBITDA per kg of pipe sold; in FY23 ₹9.7; in FY24-FY26 ₹14-20. Volume growth has been slow (+4.5% a year FY20-FY26) and below peers since FY25. Low ROE is mostly the balance sheet: ₹2,600 cr of cash and a ₹1,700-3,200 cr Finolex Cables stake earn little against ₹6,215 cr of equity.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Little capex, rising cash: ₹2,636 cr of net free cash waiting for a decision',
  blocks: [
    { p: `Over FY21-FY26 Finolex generated ₹${n0(cash[2].cfo)} cr of operating cash, spent only ₹${n0(cash[2].capex)} cr on capex (${capexPct.toFixed(1)}% of revenue) and paid ₹${n0(cash[2].div)} cr of dividends (Screener). Pipe capacity went from 495,000 tonnes (FY25) to 520,000 (FY26) by debottlenecking; there is no greenfield plan, and capex is guided at ₹100-200 cr a year. The two land transfers added gains of ~₹648 cr after tax. The result is a treasury that keeps growing: net free cash of ₹2,401 cr at Jun-2024, ₹2,563 cr at Mar-2026 and ₹2,636 cr at Jun-2026 (company), plus the Finolex Cables stake. Asked what it will do with the cash, management said in May 2026 that a decision was "yet to come" and in August that "the Board has to take a call". The payout was 28% in FY25 and FY26, including special dividends.` },
    { pair: [
      { type: 'column', title: 'Operating cash flow vs capex', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 36% in FY21, 12% in FY26 (on capital incl. the cash)', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 40, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash[0].cfo), n0(cash[1].cfo), n0(cash[2].cfo)],
      ['Capex', n0(cash[0].capex), n0(cash[1].capex), n0(cash[2].capex)],
      ['Dividends paid', n0(cash[0].div), n0(cash[1].div), n0(cash[2].div)],
      { hl: true, cells: ['**Left over**', `**${n0(cash[0].cfo - cash[0].capex - cash[0].div)}**`, `**${n0(cash[1].cfo - cash[1].capex - cash[1].div)}**`, `**${n0(cash[2].cfo - cash[2].capex - cash[2].div)}**`] },
      ['Memo: land transfers, after tax (FY22, FY25)', '315', '333', '648'],
    ], source: 'Screener.in cash flow; AR FY23 and AR FY26 note 33; GAM Research (tax on the gains)' } },
    { callout: '**The capital question:** the operating business earns a high return on the capital it uses (35% pre-tax in FY26 on capital excluding cash and investments, our calculation), but almost half the balance sheet is cash and a stake in a group company. Neither is likely to be released while the Finolex Cables cross-holding is part of a family dispute (see Governance). We assume a 30% payout and no special distribution.' },
  ],
};

module.exports = { financials, capital, RD, n0, mi, SRC, RL, RR };
