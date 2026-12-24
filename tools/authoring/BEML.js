// Authoring source for the BEML initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated).
// Part B (BEML.research.js + part2-6, shared BEML.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/BEML.js  (runs BEML.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'BEML', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'BEML.json');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/BEML.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('BEML: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./BEML.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js BEML, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const A = MOD.annual, F = MOD.forecast.F, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cg = (k, a, z) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / (ix(z) - ix(a))) - 1) * 100;
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const wc = l => A.receivables[ix(l)] + A.inventories[ix(l)] - A.payables[ix(l)];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue grew ~4% a year for a decade; the margin peaked at 12.6% in FY25, then halved on one-time provisions',
  blocks: [
    { p: `BEML's revenue was ₹${n0(A.sales[ix('FY15')])} cr in FY15 and ₹${n0(A.sales[b])} cr in FY26: ${cg('sales', 'FY15', 'FY26').toFixed(1)}% a year, slower than India's nominal GDP. Within that, the mix changed: mining and construction fell from about half of revenue to 41%, while defence and rail & metro rose to 59%. The EBITDA margin (before other income, Screener's basis) improved for five years from ${A.ebitdaMargin[ix('FY21')].toFixed(1)}% (FY21) to ${A.ebitdaMargin[ix('FY25')].toFixed(1)}% (FY25), its best in at least twelve years, and EPS rose from ₹${A.eps[ix('FY21')].toFixed(1)} to ₹${A.eps[ix('FY25')].toFixed(1)}. FY26 broke the run: revenue was a record but the margin fell to ${A.ebitdaMargin[b].toFixed(1)}% and EPS to ₹${A.eps[b].toFixed(1)}, after more than ₹257 cr of one-time provisions (onerous-contract losses on two foreign-currency metro contracts, liquidated damages, and the gratuity-ceiling change). Before them the margin was ~12.8%, close to FY25.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹2,800 cr to ₹4,350 cr in eleven years', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: up five years to 12.6%, then 6.9%', unit: 'EBITDA margin, excl. other income (%)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 15, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: ₹282-293 cr in FY24-25, ₹141 cr in FY26', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'stacked', title: 'Revenue by business group: defence and rail now 59%', unit: 'Revenue (₹ crore)', x: L5, series: [['mc', 'Mining & Construction'], ['def', 'Defence & Aerospace'], ['rm', 'Rail & Metro']].map(([k, nm]) => ({ name: nm, values: L5.map(l => JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8')).annual.find(a => a.fy === l)[k]), fmt: 'num' })), labels: 'none', source: 'Investor presentation (10-Jun-2026), slide 17' },
    ] },
    { callout: '**Our view:** the FY26 drop is mostly one-time, but it is not an accident. BEML bids fixed-price contracts years ahead of delivery; two metro contracts won in 2018-21 became loss-making when supplier prices and exchange rates moved. The underlying margin has never been above ~13%, and the 16-18% management talks about has never been reached.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Low returns: ROE of 3-11% for a decade, and capex now rising to new rail plants',
  blocks: [
    { p: `Over FY15-26 BEML generated ₹${n0(A.cumulative.cfo)} cr of operating cash flow against ₹${n0(A.cumulative.pat)} cr of net profit, spent ₹${n0(A.cumulative.capex)} cr on capex and paid ₹${n0(A.cumulative.dividends)} cr of dividends. ROE never exceeded ${Math.round(Math.max(...A.roe))}% (FY24) and averaged ~5%: a ₹${n0(A.netWorth[b])} cr equity base earned ₹${n0(A.pat[b])} cr in FY26. Capex was a modest ₹40-65 cr a year until FY23; it rose to ₹${n0(A.capex[ix('FY25')])} cr in FY25 and ₹${n0(A.capex[b])} cr in FY26 (Aditya high-speed rail complex) and the company plans ~₹600 cr in FY27 plus ~₹900 cr for the BRAHMA rolling-stock plant at Bhopal, largely debt-funded (13-Aug-2026 call).` },
    { pair: [
      { type: 'column', title: 'Operating cash flow is erratic and below profit in most years', unit: '₹ crore', x: 'A.labels', from: 'FY18', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Net profit', ref: 'A.pat', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 15-16% at the FY24-25 peak, 8% in FY26', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', min: 0, max: 20, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(sumR('cfo', 'FY21', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY21', 'FY26'))],
      ['Net profit', n0(sumR('pat', 'FY21', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY21', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY21', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY21', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'FY21', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY21', 'FY26'))],
      ['Memo: borrowings at the end', n0(A.borrowings[ix('FY23')]), n0(A.borrowings[b]), ''],
    ], source: 'Screener.in cash flow (consolidated)' } },
    { callout: `**The capital question:** a PSU dividend rule (30% of profit or 4% of net worth) and a working-capital-heavy model leave little room. In FY26 BEML paid ₹17.08 a share, all of its depressed profit. Our model assumes ₹${F.capex.map(n0).join(' / ')} cr of capex in FY27-29E; with working capital held at FY26's ${Math.round(F.owcPct)}% of revenue, free cash flow is ₹{{F.fcf.0|num}} / {{F.fcf.1|num}} / {{F.fcf.2|num}} cr and borrowing rises. Faster growth costs cash first.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Working capital of ~₹3,700 cr against ₹4,350 cr of revenue: growth is funded with debt',
  blocks: [
    { p: `At Mar-2026 BEML had receivables of ₹${n0(A.receivables[b])} cr (191 days of sales, Screener) and inventories of ₹${n0(A.inventories[b])} cr, against trade payables of ₹${n0(A.payables[b])} cr; trade working capital was ₹${n0(wc('FY26'))} cr (${Math.round(wc('FY26') / A.sales[b] * 100)}% of revenue). Q4 carried ${Math.round(1794 / 4351 * 100)}% of FY26 revenue, so receivables peak at the year-end; Ministry of Defence dues were collected in Apr-May 2026 (investor meet). Borrowings were ₹${n0(A.borrowings[b])} cr and cash ₹${n0(A.cash[b])} cr; the company has ₹5,500 cr of bank lines rated CARE AA-/Stable. Customer advances and other liabilities (₹${n0(A.otherLiab[b] - A.payables[b])} cr incl. provisions) fund part of the inventory.` },
    { pair: [
      { type: 'column', title: 'Receivables up from ₹1,237 cr (FY23) to ₹2,274 cr', unit: '₹ crore (year end)', x: 'A.labels', from: 'FY18', series: [{ name: 'Receivables', ref: 'A.receivables', fmt: 'num' }, { name: 'Inventories', ref: 'A.inventories', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'column', title: 'Borrowings: ₹832 cr (FY22) to ₹71 cr (FY24), back to ₹309 cr', unit: 'Borrowings (₹ crore)', x: 'A.labels', from: 'FY18', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      ['Cash', ...L5.map(l => n0(A.cash[ix(l)])), '', ''],
      { hl: true, cells: ['**Net cash (forecasts; negative = net debt)**', ...L5.map(l => `**${n0(A.cash[ix(l)] - A.borrowings[ix(l)])}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Inventories', ...L5.map(l => n0(A.inventories[ix(l)])), '', ''],
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
      ['Trade payables', ...L5.map(l => n0(A.payables[ix(l)])), '', ''],
    ], source: 'Screener.in (consolidated); GAM estimates for Mar-27E/28E' } },
    { callout: `**What it means:** BEML is not over-borrowed (net debt ~${Math.round((A.borrowings[b] - A.cash[b]) / A.netWorth[b] * 100)}% of equity), but every ₹100 of extra revenue needs ~₹${Math.round(F.owcPct)} of working capital on FY26's ratios. In our model net debt rises to ₹{{F.treasury.2|num}} cr by Mar-2029 (shown as negative cash) and interest triples. Management's goal of cutting working capital 20% in FY27 would change this; it is not in our base.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the government at 54.03% since at least 2017; mutual funds hold ~18%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions ~19%; foreign investors halved since 2024', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Government: 54.03% every quarter', unit: 'Promoter (President of India) holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 60, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD, A, F, n0, SCR };
Object.assign(module.exports, require('./BEML.stmts'));

if (require.main === module) {
  const B = require('./BEML.research');
  const report = {
    symbol: 'BEML', listing: 'NSE: BEML · BSE: 500048', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Defence & Aerospace',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
