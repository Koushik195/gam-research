// Authoring source for the Varun Beverages initiating-coverage report (as of 30-Sep-2026; results basis Q2CY26 = Apr-Jun 2026).
// Part A (this file): chapters built on reported financials (Screener consolidated, patched by VBL.patch.js: Net Profit after
// minorities, Sep-25/Jun-26 quarters as first reported, CY24 EPS on weighted shares). Part B (VBL.research.js + part2-7, shared
// VBL.ctx.js / VBL.mult.js) adds the research chapters. VBL.val.js first syncs the derived multiples into assumptions.json.
// VBL reports January-December: our exhibits relabel the engine's Dec21...Dec25 as CY21...CY25.
// Usage: node tools/authoring/VBL.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'VBL', 'research');
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('VBL: model is past the initiation as-of; initiation.json and the multiples left unchanged (frozen).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keep = SCR.periods.map(p => /^Dec 20(1[6-9]|2[0-5])$/.test(p));
const RL = SCR.periods.filter((_, i) => keep[i]).map(p => 'CY' + p.slice(-2)), RR = k => SCR.rows[k].filter((_, i) => keep[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated; Net Profit after minorities), GAM Research' };

function partA() {
  const X = require('./VBL.ctx');
  const { A, M, F, fin, n0, n1, b, Y25, Q2, H1 } = X;
  const f = (k, from = 'CY16', to = 'CY25') => { const s = fin(k, from), j = s.x.indexOf(to); return { x: s.x.slice(0, j + 1), v: s.v.slice(0, j + 1) }; };
  const S = f('sales'), P = f('pat'), E = f('ebitdaMargin'), CF = f('cfo', 'CY17'), CX = f('capex', 'CY17'), TR = f('treasury', 'CY17');
  const AL = A.labels.map(X.cy), ai = l => AL.indexOf(l), sum = (k, a, z) => A[k].slice(ai(a), ai(z) + 1).reduce((s, v) => s + (v || 0), 0);
  const financials = {
    id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'A decade of 20%+ compounding, bought partly with acquisitions and capital',
    blocks: [
      { p: `Revenue grew from ₹${n0(A.sales[ai('CY16')])} cr in CY16 to ₹${n0(A.sales[b])} cr in CY25 (about ${Math.round((Math.pow(A.sales[b] / A.sales[ai('CY16')], 1 / 9) - 1) * 100)}% a year) and attributable profit from ₹${n0(A.pat[ai('CY16')])} cr to ₹${n0(A.pat[b])} cr. Three things drove it: PepsiCo handing VBL more Indian territory (the 2019 South and West deal took CY19 revenue up 40%), the shift from a debt-heavy regional bottler to a scale operator with 53 plants, and Africa (South Africa's BevCo in 2024, Twizza in 2026). The path had two breaks: Covid (CY20 revenue −10%) and the rain-soaked summer of 2025, when India volumes grew only 2.2% and revenue 8.4%. EBITDA margin rose from ~19% in CY20-21 to 22.5-23.5% since CY23, the payoff of scale and backward integration.` },
      { pair: [
        { type: 'column', title: 'Revenue: ₹3,861 cr (CY16) to ₹21,685 cr (CY25)', unit: 'Net revenue (₹ crore)', x: S.x, series: [{ name: 'Revenue', values: S.v, fmt: 'num' }], labels: 'ends', source: SRC.co },
        { type: 'column', title: 'Attributable profit: flat in CY20, then up 9x in five years', unit: 'Net profit after minorities (₹ crore)', x: P.x, series: [{ name: 'Net profit', values: P.v, fmt: 'num' }], labels: 'all', source: SRC.co },
      ] },
      { pair: [
        { type: 'line', title: 'EBITDA margin: ~19% in CY20-21, 22.5-23.5% since CY23', unit: 'EBITDA margin (%)', x: E.x, series: [{ name: 'EBITDA margin', values: E.v, fmt: 'pct' }], labels: 'all', min: 10, max: 30, source: SRC.co },
        { type: 'line', title: 'ROCE peaked at 29% in CY23 and fell to 20% in CY25', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 35, source: 'Screener.in' },
      ] },
      { callout: `**Our view:** VBL's growth has been real and fast, but it has not been free. Capital employed roughly tripled from CY21 to CY25 (QIP, four greenfield plants, BevCo), so ROCE fell from 29% to 20% even as profit doubled. CY25's profit growth (+${n1(A.patGrowth[b])}%) was also flattered by other income of ₹${n0(Y25.otherIncome)} cr, of which ₹${n0(Y25.otherIncomeNote.forexGain)} cr was a foreign-exchange gain; before it, profit grew about 10%. The swing factor is the Indian summer: one wet season cuts a year's growth to low single digits.` },
    ],
  };
  const capital = {
    id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Heavy capex, an equity raise, and returns that have come down',
    blocks: [
      { p: `Bottling is capital-hungry: plants, PET-preform and closure lines, coolers, glass bottles, crates and trucks. In CY21-25 VBL generated ₹${n0(sum('cfo', 'CY21', 'CY25'))} cr of operating cash and spent ₹${n0(sum('capex', 'CY21', 'CY25'))} cr on fixed assets, plus ~₹200 cr on acquisitions in the cash-flow statement (BevCo's consideration largely sits in other investing flows). Free cash flow was negative in CY23-24 and debt rose to ₹${n0(A.borrowings[ai('CY23')])} cr; the ₹7,500 cr QIP of Nov-2024 (132.7 mn shares at ~₹565) repaid most of it. CY25 capex fell to ₹${n0(A.capex[b])} cr and free cash flow turned positive (₹${n0(A.fcfCalc[b])} cr). Management says new plants pay back in 3-4 years at ~30% ROCE; at group level ROCE was ${RR('ROCE %').at(-1)}% in CY25.` },
      { pair: [
        { type: 'column', title: 'Capex ran ahead of operating cash in CY22-24', unit: '₹ crore', x: CF.x, series: [{ name: 'Cash from operations', values: CF.v, fmt: 'num' }, { name: 'Capex', values: CX.v, fmt: 'num' }], labels: 'none', source: SRC.co },
        { type: 'column', title: 'Cash and investments: the QIP refilled them in CY24', unit: 'Cash and investments (₹ crore)', x: TR.x, series: [{ name: 'Cash and investments', values: TR.v, fmt: 'num' }], labels: 'all', source: SRC.co },
      ] },
      { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'CY21-23', 'CY24-25', 'Five years'], rows: [
        ['Cash from operations', n0(sum('cfo', 'CY21', 'CY23')), n0(sum('cfo', 'CY24', 'CY25')), n0(sum('cfo', 'CY21', 'CY25'))],
        ['Capex (fixed assets purchased)', n0(sum('capex', 'CY21', 'CY23')), n0(sum('capex', 'CY24', 'CY25')), n0(sum('capex', 'CY21', 'CY25'))],
        ['Dividends paid', n0(sum('dividendsPaid', 'CY21', 'CY23')), n0(sum('dividendsPaid', 'CY24', 'CY25')), n0(sum('dividendsPaid', 'CY21', 'CY25'))],
        { hl: true, cells: ['**Left over before acquisitions and equity**', n0(sum('cfo', 'CY21', 'CY23') - sum('capex', 'CY21', 'CY23') - sum('dividendsPaid', 'CY21', 'CY23')), n0(sum('cfo', 'CY24', 'CY25') - sum('capex', 'CY24', 'CY25') - sum('dividendsPaid', 'CY24', 'CY25')), n0(sum('cfo', 'CY21', 'CY25') - sum('capex', 'CY21', 'CY25') - sum('dividendsPaid', 'CY21', 'CY25'))] },
        ['Memo: QIP proceeds (CY24)', '–', '7,512', '7,512'],
      ], source: 'Screener.in cash flow (consolidated). BevCo (2024) and Twizza (2026) payments are not in the capex line.' } },
      { callout: `**The capital question:** with India capacity 50% ahead of CY25 volume, CY26 organic capex is low (India < ₹500-600 cr), but the cash is going to Africa instead: Twizza (₹1,131 cr), Crickley Dairy, a Kenya line, snacks plants and a Carlsberg brewery. The PepsiCo agreement now allows non-Pepsi businesses, and alcoholic beverages are in the objects clause. Diversification is the main capital-allocation risk; dividends are only ~16% of profit.` },
    ],
  };
  return { financials, capital, f, ai, AL, sum };
}
module.exports = { RD, RL, RR, SRC, partA };

if (require.main === module) {
  require('./VBL.val').syncMultiples();
  const pa = partA(), pb = require('./VBL.partA2')(pa);
  const B = fs.existsSync(path.join(__dirname, 'VBL.research.js')) ? require('./VBL.research') : null;
  const parts = { financials: pa.financials, capital: pa.capital, ...pb };
  const report = {
    symbol: 'VBL', listing: 'NSE: VBL · BSE: 540180', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer (FMCG & beverages)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections(parts) : Object.values(parts),
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  // research JSONs write rupees as 'Rs'; show them as ₹ in the report
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1).replace(/(^|[^A-Za-z])Rs ?(?=[0-9~])/g, '$1₹'));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
