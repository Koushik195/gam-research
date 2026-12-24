// Authoring source for the Grasim Industries initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported STANDALONE financials (Screener --standalone; the consolidated fetch is kept
// in research/screener-consolidated.json). Part B (GRASIM.research.js + part2-6, shared GRASIM.ctx.js) adds the research
// chapters. GRASIM.val.js first derives the segment multiple, marks the listed stakes and writes the SOTP parts.
// Usage: node tools/authoring/GRASIM.js
if (require.main === module && JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'GRASIM', 'research', 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('GRASIM: model is past the initiation as-of; initiation.json and the 30-Sep SOTP left unchanged (frozen).'); process.exit(0); }
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'GRASIM', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'GRASIM.json'), 'utf8')).annual;
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => (SCR.rows[k] || []).filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (standalone), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo1: sum('cfo', 'FY21', 'FY23'), cfo2: sum('cfo', 'FY24', 'FY26'), cx1: sum('capex', 'FY21', 'FY23'), cx2: sum('capex', 'FY24', 'FY26'), dv1: Math.abs(sum('dividendsPaid', 'FY21', 'FY23')), dv2: Math.abs(sum('dividendsPaid', 'FY24', 'FY26')) };
const bi = ['FY23', 'FY24', 'FY25', 'FY26'].map(ix);
const tk = (k, i) => `{{A.${k}.${i}|num}}`;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials (standalone)', title: 'Standalone revenue doubled in four years; operating profit fell as paints and B2B were built',
  blocks: [
    { p: `Grasim's own businesses (standalone) grew revenue from ₹${n0(MOD.sales[ix('FY22')])} cr in FY22 to ₹${n0(MOD.sales[ix('FY26')])} cr in FY26, but most of the growth was Birla Pivot (B2B trading, ~₹8,000 cr) and Birla Opus (paints, ~₹4,800 cr). Operating profit before other income (Screener basis) fell from ₹${n0(MOD.ebitda[ix('FY22')])} cr to ₹${n0(MOD.ebitda[ix('FY25')])} cr in FY25 and ₹${n0(MOD.ebitda[ix('FY26')])} cr in FY26: fibre and chemicals earned ~₹3,150 cr in FY26 and the new businesses lost ~₹1,500 cr. Net profit (₹${n0(MOD.pat[ix('FY26')])} cr in FY26) was held up by the UltraTech dividend (₹1,281 cr). Q1FY27 turned: operating profit ₹950 cr, the best quarter since FY23, as losses in the new businesses roughly halved.` },
    { pair: [
      { type: 'column', title: 'Operating profit: ₹3,200 cr (FY22-23) → ₹1,160 cr (FY25); our FY27-29E recovery', unit: 'Operating profit before other income (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit swings with the UltraTech dividend (₹3,968 cr in FY27E)', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'Margin fell from 15% to 4% as low-margin B2B trading and paints losses grew', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 25, source: SRC.co },
      { type: 'column', title: 'Revenue: the new businesses drive the growth', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
    { callout: '**Our view:** the standalone P&L is three stories added together: a cyclical fibre-and-chemicals business that earns ₹2,500-4,000 cr of EBITDA through the cycle, two start-ups that lost ~₹1,500 cr in FY26, and dividend income from UltraTech that swings with UltraTech\'s payout. None of it is valued on standalone EPS; we value each piece separately.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Six years of capex and investment: ~₹10,000 cr into paints, ~₹2,900 cr into ABCL; returns on standalone capital ~2%',
  blocks: [
    { p: `Over FY21-FY23 the standalone business generated ₹${n0(cash.cfo1)} cr of operating cash, spent ₹${n0(cash.cx1)} cr on capex and ₹${n0(cash.dv1)} cr on dividends. Over FY24-FY26: ₹${n0(cash.cfo2)} cr, ₹${n0(cash.cx2)} cr and ₹${n0(cash.dv2)} cr. The gap was funded by the ₹4,000 cr rights issue (Jan-2024; calls completed Jan-2025) and borrowings (₹${n0(MOD.borrowings[ix('FY23')])} cr at Mar-23 to ₹${n0(MOD.borrowings[ix('FY26')])} cr at Mar-26). Then in Jun-2026 Grasim put ₹2,880 cr into Aditya Birla Capital's ₹4,000 cr preferential issue to hold its stake. Standalone ROCE was ${RR('ROCE %').slice(-3).join('% / ')}% in FY24-FY26 (Screener): the paints and B2B capital earns nothing yet, and the stakes at cost earn only dividends.` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex: capex exceeded cash flow in FY24-FY25', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'Standalone ROCE: from 6-7% to ~2%', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 12, source: 'Screener.in (standalone)' },
    ] },
    { exhibit: { type: 'table', title: 'Where the standalone cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex (fixed assets purchased)', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      ['Dividends paid', n0(cash.dv1), n0(cash.dv2), n0(cash.dv1 + cash.dv2)],
      { hl: true, cells: ['**Left over before investments in subsidiaries**', `**${n0(cash.cfo1 - cash.cx1 - cash.dv1)}**`, `**${n0(cash.cfo2 - cash.cx2 - cash.dv2)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2 - cash.dv1 - cash.dv2)}**`] },
      ['Memo: rights issue (Jan-2024, calls to Jan-2025)', '', '4,000', ''],
      ['Memo: borrowings at the end', `${n0(MOD.borrowings[ix('FY23')])} (Mar-23)`, `${n0(MOD.borrowings[ix('FY26')])} (Mar-26)`, ''],
    ], source: 'Screener.in cash flow (standalone); AR FY26. Investments in ABCL (₹2,880 cr, Jun-2026) and Aditya Birla Renewables come on top.' } },
    { callout: '**The capital question:** Grasim\'s minority shareholders have received ₹10 a share a year for six years while the company invested its cash and new debt in paints, B2B, ABCL and renewables. If paints earns a normal return the choice will look right; until then the holding company is a funding channel for group businesses.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: 'Standalone net debt ₹9,899 cr at Jun-26 (ABCL top-up); the UltraTech dividend pays down ~₹4,000 cr in Aug-2026',
  blocks: [
    { p: `At Mar-2026 standalone borrowings were ₹${n0(MOD.borrowings[ix('FY26')])} cr (incl. ₹774 cr of leases) against ₹4,837 cr of liquid investments: net debt ₹6,879 cr (company). By Jun-2026 it was ₹9,899 cr after the ₹2,880 cr ABCL investment; the company said the UltraTech dividend received in Aug-2026 (₹3,968 cr) reverses most of that. Investments of ₹${n0(MOD.investments[ix('FY26')])} cr at book are mostly the strategic stakes: UltraTech and ABCL at cost (₹2,636 cr and ₹18,847 cr), Hindalco, Vodafone Idea, ABFRL and ABLBL at fair value (₹12,004 cr), Aditya Birla Renewables at cost (₹1,180 cr), plus JVs. Their market value was ₹2.18 lakh cr at Mar-26 (AR FY26 note 2.4.1). Management targets net debt below 2x EBITDA.` },
    { pair: [
      { type: 'column', title: 'Borrowings: ₹5,400 cr (Mar-23) → ₹12,500 cr (Mar-26)', unit: 'Borrowings incl. leases (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Working capital: inventory days fell as B2B trading grew', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in (standalone)' },
    ] },
    { exhibit: { type: 'table', title: 'Standalone balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', ...bi.map(i => tk('netWorth', i))],
      ['Borrowings incl. leases', ...bi.map(i => tk('borrowings', i))],
      ['Investments (stakes at cost or fair value, liquid funds)', ...bi.map(i => tk('investments', i))],
      ['Net fixed assets', ...bi.map(i => tk('fixedAssets', i))],
      ['Capital work in progress', ...bi.map(i => tk('cwip', i))],
    ], source: SRC.co + '. AR FY26 standalone notes 2.4, 2.5; Q1FY27 deck p.38-40.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Birla promoter group 43.7% and rising; Indian funds and retail hold most of the rest',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoter stake creeping up; FIIs and DIIs ~15-16% each', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 2.4 lakh shareholders', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (standalone)',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (standalone)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'Operating profit before other income (Screener)', hl: true, flag: { type: 'pct', th: 30 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (dividends; Screener nets exceptional items)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (standalone)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const vr = require('./GRASIM.val').syncVal();
  if (vr.changed) console.log('(valuation inputs changed: rebuild the model and rerun)');
  const B = fs.existsSync(path.join(__dirname, 'GRASIM.research.js')) ? require('./GRASIM.research') : null;
  const report = {
    symbol: 'GRASIM', listing: 'NSE: GRASIM · BSE: 500300', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Diversified & Holding Companies',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
