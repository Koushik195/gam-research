// Authoring source for the Titagarh Rail Systems initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated).
// Part B (TITAGARH.research.js + part2-6, shared TITAGARH.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/TITAGARH.js  (runs TITAGARH.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'TITAGARH', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'TITAGARH.json');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/TITAGARH.update-Q2FY27.js instead, and initiation.json is left as published.
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('TITAGARH: model is past the initiation as-of; initiation.json and multiples left unchanged (frozen).'); process.exit(0); }
if (require.main === module && require('./TITAGARH.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js TITAGARH, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const A = MOD.annual, F = MOD.forecast.F, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const wc = l => A.receivables[ix(l)] + A.inventories[ix(l)] - A.payables[ix(l)];
const SEG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8')).annual;
const L3 = ['FY24', 'FY25', 'FY26'], sg = (fy, k) => SEG.find(a => a.fy === fy)[k];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'A turnaround in FY23-24, then two years of freight slump and Firema write-offs',
  blocks: [
    { p: `Titagarh's revenue was ₹${n0(A.sales[ix('FY15')])} cr in FY15 and ₹${n0(A.sales[ix('FY22')])} cr in FY22, with losses in seven of those eight years (FY22 about zero): the wagon business was small and Firema, the Italian passenger-train maker bought in 2015, lost money. Then Indian Railways ordered wagons at scale and revenue jumped to ₹${n0(A.sales[ix('FY23')])} cr (FY23) and ₹${n0(A.sales[ix('FY24')])} cr (FY24); EPS went from about zero to ₹${n1(A.eps[ix('FY23')])} and ₹${n1(A.eps[ix('FY24')])}. FY25 revenue was flat at ₹${n0(A.sales[ix('FY25')])} cr and FY26 fell to ₹${n0(A.sales[b])} cr as wagon output dropped (wheelset and West Asia supply problems, no new Railways tender). Reported EPS fell to ₹${n1(A.eps[ix('FY25')])} and ₹${n1(A.eps[b])}, but most of that is Firema: ₹157.5 cr of exceptional provisions and a ₹74.6 cr restated share of loss in FY25 and ₹64.8 cr in FY26. Before them EPS was ₹20.4 (FY25, as first reported) and ₹13.9 (FY26).` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹1,468 cr (FY22) to ₹3,868 cr (FY25), then ₹3,186 cr', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: ~11-12% in good years; FY25 hit by Firema', unit: 'EBITDA margin, excl. other income (%)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: -10, max: 15, source: `${SRC.co}. Screener books the share of JV results in expenses (FY25: ₹98.5 cr Firema loss).` },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: losses to FY22, ₹21 in FY24, ₹7-9 after Firema', unit: 'EPS (₹)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in (FY25 restated)' },
      { type: 'stacked', title: 'Segment revenue: freight shrinks, passenger doubles', unit: 'Standalone segment revenue (₹ crore)', x: L3, series: [['frs', 'Freight Rail Systems'], ['prs', 'Passenger Rail Systems']].map(([k, nm]) => ({ name: nm, values: L3.map(l => Math.round(sg(l, k))), fmt: 'num' })), labels: 'all', source: 'Q4FY26 investor presentation, slide 17 (FY24-25 restated)' },
    ] },
    { callout: '**Our view:** two businesses sit in these numbers. Freight is a ~12% EBIT, volume-driven business whose revenue follows the Railways\' tender calendar; it carried the FY23-24 boom and the FY26 slump. Passenger was small and thinly profitable until FY26 and is now the growth engine (Q1FY27: 31% of revenue). Firema was a third, loss-making one; it is gone, so reported EPS should now track the two Indian businesses.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Raised ₹1,000 cr of equity in FY24, spent it on passenger capacity, JVs and Firema; ROE is still single-digit',
  blocks: [
    { p: `Over FY15-26 Titagarh generated ₹${n0(A.cumulative.cfo)} cr of operating cash flow against ₹${n0(A.cumulative.pat)} cr of net profit, spent ₹${n0(A.cumulative.capex)} cr on capex and paid ₹${n0(A.cumulative.dividends)} cr of dividends; the gap was filled with equity: a ₹289 cr preferential issue to Smallcap World Fund (76 lakh shares at ₹380) and a ₹700 cr QIP at ₹933 (Dec-2023), plus ₹50 cr received on promoter warrants in FY26. ROE was ${n1(A.roe[ix('FY23')])}% in FY23 and ${n1(A.roe[ix('FY24')])}% in FY24, then ${n1(A.roe[ix('FY25')])}% and ${n1(A.roe[b])}% after Firema. Capex rose from ₹${n0(A.capex[ix('FY23')])} cr (FY23) to ₹${n0(A.capex[b])} cr (FY26) for the passenger plant at Uttarpara, foundry upgrades and the Falta shipyard; the 49% forged-wheel JV and the Firema exposure took more.` },
    { pair: [
      { type: 'column', title: 'Operating cash flow trails profit in most years', unit: '₹ crore', x: 'A.labels', from: 'FY18', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Net profit', ref: 'A.pat', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 18-25% in FY23-24, 11% in FY26', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', min: -10, max: 30, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(sumR('cfo', 'FY21', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY21', 'FY26'))],
      ['Net profit', n0(sumR('pat', 'FY21', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY21', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY21', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY21', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'FY21', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY21', 'FY26'))],
      ['Memo: borrowings at the end (incl. leases)', n0(A.borrowings[ix('FY23')]), n0(A.borrowings[b]), ''],
    ], source: 'Screener.in cash flow (consolidated)' } },
    { callout: `**The capital question:** the equity raised in FY24 has been spent, and the next leg (Uttarpara expansion toward 850+ cars a year, aluminium line, Falta shipyard, wheel-JV equity) needs more. Our model assumes ₹${F.capex.map(n0).join(' / ')} cr of capex in FY27-29E; with working capital held at FY26's ${Math.round(F.owcPct)}% of revenue, free cash flow is negative every year (−₹${F.fcf.map(v => n0(-v)).join(' / ')} cr) and borrowing rises. Conversion of the promoter warrants (₹150 cr still due by May-2027) would help at the margin.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Modest debt today, but passenger growth will consume working capital',
  blocks: [
    { p: `At Mar-2026 Titagarh had receivables of ₹${n0(A.receivables[b])} cr (${SCR.rows['Debtor Days'].at(-1)} days of sales), inventories of ₹${n0(A.inventories[b])} cr and trade payables of ₹${n0(A.payables[b])} cr; trade working capital was ₹${n0(wc('FY26'))} cr (${Math.round(wc('FY26') / A.sales[b] * 100)}% of revenue), plus ₹341 cr of contract assets against ₹345 cr of contract liabilities (customer advances; AR FY26). Borrowings were ₹${n0(A.borrowings[b])} cr including ₹101 cr of leases, against ₹${n0(A.cash[b])} cr of cash and bank balances: net debt ~₹${n0(A.borrowings[b] - A.cash[b])} cr on Screener's basis (the company reports ₹93 cr). Net working capital was ~107 days (84 in FY25) because supply bottlenecks left part-built wagons in stock; management's normal is ~30 days for freight and ~75 days for passenger.` },
    { pair: [
      { type: 'column', title: 'Receivables and inventory: ₹1,218 cr at Mar-2026', unit: '₹ crore (year end)', x: 'A.labels', from: 'FY18', series: [{ name: 'Receivables', ref: 'A.receivables', fmt: 'num' }, { name: 'Inventories', ref: 'A.inventories', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'column', title: 'Borrowings: ₹920 cr (FY22) to ₹166 cr (FY24), back to ₹623 cr', unit: 'Borrowings incl. leases (₹ crore)', x: 'A.labels', from: 'FY18', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings (incl. leases)', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      ['Cash and bank balances', ...L5.map(l => n0(A.cash[ix(l)])), '', ''],
      { hl: true, cells: ['**Net cash (forecasts; negative = net debt)**', ...L5.map(l => `**${n0(A.cash[ix(l)] - A.borrowings[ix(l)])}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Inventories', ...L5.map(l => n0(A.inventories[ix(l)])), '', ''],
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
      ['Trade payables', ...L5.map(l => n0(A.payables[ix(l)])), '', ''],
    ], source: 'Screener.in (consolidated); GAM estimates for Mar-27E/28E' } },
    { callout: `**What it means:** the balance sheet is not stretched (net debt ~${Math.round((A.borrowings[b] - A.cash[b]) / A.netWorth[b] * 100)}% of equity), but every ₹100 of extra revenue needs ~₹${Math.round(F.owcPct)} of working capital on FY26's ratios. In our model net debt rises to ~₹${n0(-F.treasury[2])} cr by Mar-2029. If working capital returns to management's 30/75-day norms, much of that debt is not needed; that is upside, not our base.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Chowdhary family 40.5%, institutions ~26%, and 5 lakh individual shareholders',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign investors halved since 2023; domestic funds rising', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters: 42.5% to 40.5% in the Jun-2024 quarter, flat since', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 30, max: 50, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD, A, F, n0, SCR };
Object.assign(module.exports, require('./TITAGARH.stmts'));

if (require.main === module) {
  const B = require('./TITAGARH.research');
  const report = {
    symbol: 'TITAGARH', listing: 'NSE: TITAGARH · BSE: 532966', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Capital Goods (Railways)',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
