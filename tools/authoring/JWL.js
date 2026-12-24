// Authoring source for the Jupiter Wagons initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; JWL.patch.js drops the pre-merger CEBBCO years).
// Part B (JWL.research.js + part2-6, shared JWL.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/JWL.js  (runs JWL.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'JWL', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'JWL.json');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/JWL.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('JWL: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./JWL.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js JWL, then this script again.'); process.exit(0); }
const RAT = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const ki = RAT.periods.map((p, i) => i).filter(i => !/\(S\)/.test(RAT.periods[i]));
const SCR = { periods: ki.map(i => RAT.periods[i]), rows: Object.fromEntries(Object.entries(RAT.rows).map(([k, v]) => [k, ki.map(i => v[i])])) };
const RL = SCR.periods.map(p => 'FY' + p.slice(-2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const A = MOD.annual, F = MOD.forecast.F, ix = l => A.labels.indexOf(l), b = A.labels.length - 1;
const n0 = v => Math.round(v).toLocaleString('en-IN'), sg = v => (v < 0 ? `−₹${n0(-v)}` : `₹${n0(v)}`), neg = v => (v < 0 ? `−${n0(-v)}` : n0(v));
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const SEG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8')).annual, last = SEG.at(-1), prev = SEG.at(-2);
const wagRs = a => a.wagRev / a.wagons * 100; // Rs lakh a wagon
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8')), FY = CO.fy26;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Four years of wagon boom, then a 26% fall in revenue and half the profit gone',
  blocks: [
    { p: `Revenue rose from ₹${n0(A.sales[ix('FY21')])} cr (FY21) to ₹${n0(A.sales[ix('FY25')])} cr (FY25) as Indian Railways placed its largest wagon order in years, and EPS went from ₹${n1(A.eps[0])} to ₹${n1(A.eps[ix('FY25')])}. In FY26 revenue fell 26% to ₹${n0(A.sales[b])} cr and EPS to ₹${n1(A.eps[b])}. Earlier years are not shown: until the May-2022 merger the listed company was Commercial Engineers & Body Builders, a small loss-making truck-body maker.` },
    { h: 'Why FY26 profit halved' },
    { bullets: [
      `**Volume.** Wagons sold fell from ${n0(prev.wagons)} to ${n0(last.wagons)} (−37%). Management blames a shortage of wheelsets in the first half, above all for 25-tonne axle-load wagons, and material supply problems in Q4. There was also no new Railways tender. Wagon revenue fell from ₹${n0(prev.wagRev)} cr to ₹${n0(last.wagRev)} cr.`,
      `**Fixed costs.** With fewer wagons the standalone EBITDA margin fell from ${n1(FY.standalone.ebitdaMarginFY25)}% to ${n1(FY.standalone.ebitda / FY.standalone.revenue * 100)}%.`,
      `**New businesses.** Jupiter Electric Mobility lost ₹24.6 cr and Stone India ₹29.3 cr. Depreciation rose by ₹13 cr and interest by ₹10 cr.`,
      `**One-offs were small.** The ₹${n1(-FY.exceptional)} cr port-rent charge at Stone India is ~₹0.4 of EPS; without it FY26 EPS would have been ~₹4.4. So FY26 is a real trough, not an accounting one.`,
      `**What went right.** The wheelset subsidiary (JTRWF) grew turnover 57% to ₹${n0(last.whlRev)} cr and profit to ₹${n1(last.whlPat)} cr. Without it the fall would have been worse.`,
    ] },
    { pair: [
      { type: 'column', title: 'Revenue: ₹996 cr (FY21) to ₹3,963 cr (FY25), then ₹2,916 cr', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 14.3% at the FY25 peak, 12.1% in FY26', unit: 'EBITDA margin, excl. other income (%)', x: 'fin.labels', from: 'FY21', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 6, max: 16, source: `${SRC.co}. Screener books the share of JV losses in expenses.` },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹1.4 to ₹9.0 in four years, then ₹4.0', unit: 'EPS (₹); FY21-22 on post-merger shares', x: 'fin.labels', from: 'FY21', to: 'FY26', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM Research (FY21-22 restated to 38.74 cr shares)' },
      { type: 'column', title: 'Wagons sold: 8,718 in FY25, 5,498 in FY26', unit: 'Wagons sold (number)', x: SEG.map(a => a.fy), series: [{ name: 'Wagons', values: SEG.map(a => a.wagons), fmt: 'num' }], labels: 'all', source: 'Annual reports FY22-FY26 (MD&A product tables)' },
    ] },
    { callout: `**Our view:** this is still a wagon company. Wagons were ${Math.round(last.wagRev / FY.standalone.revenue * 100)}% of standalone revenue in FY26, at ~₹${n1(wagRs(last))} lakh each (₹${n1(wagRs(prev))} lakh in FY25). Profit follows how many it builds, and that follows the Railways' tender calendar and the supply of wheels.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: `${sg(A.cumulative.cfo)} cr of operating cash in six years against ₹${n0(A.cumulative.capex)} cr of capex: shareholders paid the difference`,
  blocks: [
    { p: `Over FY21-26 Jupiter earned ₹${n0(A.cumulative.pat)} cr of profit but only ₹${n0(A.cumulative.cfo)} cr of operating cash flow, because inventories and receivables grew with sales. Capex took ₹${n0(A.cumulative.capex)} cr and dividends ₹${n0(A.cumulative.dividends)} cr. The gap was filled by new shares (QIPs of ₹125 cr, ₹403 cr and ₹800 cr at ₹103.75, ₹315 and ₹655.50, and ₹135 cr from Tatravagonka's warrants at ₹470) and, in FY26, by debt. ROE was ${n1(A.roe[ix('FY24')])}% in FY24 and ${n1(A.roe[b])}% in FY26, below our ${n1(MOD.forecast.dcf.ke)}% cost of equity.` },
    { pair: [
      { type: 'column', title: 'Operating cash flow trails profit since the boom began', unit: '₹ crore', x: 'A.labels', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Net profit', ref: 'A.pat', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 31% in FY24, 9% in FY26', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', min: -5, max: 35, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ...[['Cash from operations', 'cfo'], ['Net profit', 'pat'], ['Capex', 'capex'], ['Dividends paid', 'dividendsPaid']].map(([t, key]) => [t, neg(sumR(key, 'FY21', 'FY23')), neg(sumR(key, 'FY24', 'FY26')), neg(sumR(key, 'FY21', 'FY26'))]),
      ['Memo: borrowings at the end (incl. leases)', n0(A.borrowings[ix('FY23')]), n0(A.borrowings[b]), ''],
    ], source: 'Screener.in cash flow (consolidated)' } },
    { h: 'The big bet: a ₹2,600 cr wheel and axle plant in Odisha' },
    { exhibit: { type: 'table', title: 'Odisha (Khurda) plant, owned by JTRWF', head: ['Item', 'Detail'], wide: [1], rows: CO.odisha.map(([a, t]) => [a, t.replace(/Rs ?/g, '₹')]), source: CO.odishaSrc } },
    { callout: `**What it does to the numbers:** the plant costs almost as much as Jupiter's whole net worth (₹${n0(A.netWorth[b])} cr). ~₹750 cr was already paid by Mar-2026. We model ₹${F.capex.map(n0).join(' / ')} cr of group capex in FY27-29E; ₹516 cr of the FY27E figure is supplier advances already paid, so new cash spending that year is ₹${n0(F.capex[0] - 516)} cr. Net debt rises from ₹${n0(A.borrowings[b] - A.cash[b] - A.investments[b])} cr to ~₹${n0(-F.treasury[2])} cr by Mar-2029. In its first full year (FY29E) we estimate ~₹300 cr of EBITDA at JTRWF, of which depreciation and interest take nearly all. The plant pays only when it is well filled.` },
  ],
};

const wc = l => A.receivables[ix(l)] + A.inventories[ix(l)] - A.payables[ix(l)];
const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Borrowings doubled in FY26 while stock piled up; the heavy borrowing is still ahead',
  blocks: [
    { p: `At Mar-2026 inventories were ₹${n0(A.inventories[b])} cr (${SCR.rows['Inventory Days'].at(-1)} days of cost, from ${SCR.rows['Inventory Days'].at(-2)}), receivables ₹${n0(A.receivables[b])} cr (${SCR.rows['Debtor Days'].at(-1)} days) and payables ₹${n0(A.payables[b])} cr. Trade working capital was ₹${n0(wc('FY26'))} cr, ${Math.round(wc('FY26') / A.sales[b] * 100)}% of revenue against ${Math.round(wc('FY25') / A.sales[b - 1] * 100)}% a year earlier (in our reading, largely material for wagons that were waiting for wheels). Borrowings rose from ₹${n0(A.borrowings[b - 1])} cr to ₹${n0(A.borrowings[b])} cr, including ₹194 cr drawn on the Odisha project loan. Cash and deposits were ₹${n0(A.cash[b])} cr. CRISIL rates the debt AA−/Stable and Acuité AA/Stable.` },
    { pair: [
      { type: 'column', title: 'Receivables and inventory: ₹1,836 cr at Mar-2026', unit: '₹ crore (year end)', x: 'A.labels', series: [{ name: 'Receivables', ref: 'A.receivables', fmt: 'num' }, { name: 'Inventories', ref: 'A.inventories', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'column', title: 'Borrowings: ₹502 cr to ₹996 cr in one year', unit: 'Borrowings incl. leases (₹ crore)', x: 'A.labels', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings (incl. leases)', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      ['Cash, deposits and investments', ...L5.map(l => n0(A.cash[ix(l)] + A.investments[ix(l)])), '', ''],
      { hl: true, cells: ['**Net cash (negative = net debt)**', ...L5.map(l => `**${neg(A.cash[ix(l)] + A.investments[ix(l)] - A.borrowings[ix(l)])}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Inventories', ...L5.map(l => n0(A.inventories[ix(l)])), '', ''],
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
      ['Trade payables', ...L5.map(l => n0(A.payables[ix(l)])), '', ''],
      ['Customer advances', ...L5.map(l => n0(A.customerAdvances[ix(l)])), '', ''],
    ], source: 'Screener.in (consolidated); GAM estimates for Mar-27E/28E' } },
    { callout: `**What it means:** our forecast holds working capital at ${n1(F.owcPct)}% of revenue, the FY26 level after taking out ₹516 cr of capital advances for Odisha (Screener lists them as "other assets"). At FY25's ~28% the group would need ~₹${n0(Math.round((F.owcPct - 28) / 100 * F.sales[2] / 100) * 100)} cr less debt by Mar-2029. The ~₹290 cr Lucchini and SIMEST have agreed to pay into JTRWF is not in our numbers either; it would cut net debt by that amount.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: promoters 68%, institutions only ~4%, and 3.8 lakh small shareholders',
  blocks: [
    { pair: [
      { type: 'line', title: 'Institutions hold little: foreign 3.5%, domestic 0.8%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters: 70.1% to 68.3% through new shares, not sales', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 60, max: 75, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD, A, F, n0, SCR };
Object.assign(module.exports, require('./JWL.stmts'));

if (require.main === module) {
  const B = require('./JWL.research');
  const report = {
    symbol: 'JWL', listing: 'NSE: JWL · BSE: 533272', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Capital Goods (Railways)',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
