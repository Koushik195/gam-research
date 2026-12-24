// Authoring source for the Cochin Shipyard initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; subsidiaries wholly owned).
// Part B (COCHINSHIP.research.js + part2-6, shared COCHINSHIP.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/COCHINSHIP.js  (runs COCHINSHIP.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'COCHINSHIP', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'COCHINSHIP.json');
// As-of guard (as in TCS.js): after a results update moves assumptions.asOf, neither re-derive the multiples nor rewrite the frozen 30-Sep text.
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('COCHINSHIP: model is past the initiation as-of; initiation.json and multiples left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./COCHINSHIP.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js COCHINSHIP, then this script again.'); process.exit(0); }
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

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'A carrier-shaped hole in FY23, then a record FY25; FY26 profit fell 13% as repair margins normalised',
  blocks: [
    { p: `Cochin Shipyard's revenue grew from ₹${n0(A.sales[ix('FY18')])} cr in FY18 to ₹${n0(A.sales[ix('FY20')])} cr in FY20 as INS Vikrant (the aircraft carrier) was fitted out, fell to ₹${n0(A.sales[ix('FY23')])} cr in FY23 after the carrier was delivered (Jul-2022) and before new work ramped up, and then more than doubled to ₹${n0(A.sales[b])} cr in FY26 (${Math.round(cg('sales', 'FY23', 'FY26'))}% a year from the trough). Profit followed with a twist: FY23 EPS halved to ₹${A.eps[ix('FY23')].toFixed(1)}, FY24-25 set records (₹${A.eps[ix('FY24')].toFixed(1)} and ₹${A.eps[ix('FY25')].toFixed(1)}) on two aircraft-carrier refits in ship repair (segment margin 36-39%), and FY26 fell back to ₹${A.eps[b].toFixed(1)} as repair revenue dropped 11% and its margin halved. The EBITDA margin (before other income) moved from ${A.ebitdaMargin[ix('FY23')].toFixed(1)}% (FY23) to ${A.ebitdaMargin[ix('FY24')].toFixed(1)}% (FY24) and ${A.ebitdaMargin[b].toFixed(1)}% (FY26).` },
    { pair: [
      { type: 'column', title: 'Revenue: the FY23 gap after Vikrant, then x2.1', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 11% to 23% and back to 16.5%', unit: 'EBITDA margin, excl. other income (%)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: record FY25, down 13% in FY26', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Other income: 25-41% of pre-tax profit', unit: 'Other income (% of profit before tax)', x: 'A.labels', from: 'FY16', series: [{ name: 'Other income share', ref: 'A.otherIncomeShare', fmt: 'pct0' }], labels: 'all', min: 0, max: 80, source: 'Screener.in; AR FY26 note 36: interest on deposits ₹164 cr and provisions written back ₹208 cr of ₹410 cr' },
    ] },
    { callout: '**Our view:** FY24-25 were not the new normal. Management itself says the higher margins came from nominated carrier work (IAC) and two carrier refits, and that all defence work is now tendered (10-Sep-2026 call). FY26 already shows the normalisation in ship repair; the next two years add a third drag: other income falls because the cash that earned it was spent on the new dry dock and ISRF.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Returns of 13-17% on equity, a ₹2,770 cr dock build behind it, and a ₹6,500 cr expansion ahead',
  blocks: [
    { p: `Cochin Shipyard spent ~₹2,770 cr of its own cash on the new 310 m dry dock (₹1,800 cr) and the International Ship Repair Facility (₹970 cr), both inaugurated in Jan-2024; the gross block rose from ₹${n0(A.grossBlock[ix('FY24')])} cr (Mar-24) to ₹${n0(A.grossBlock[b])} cr (Mar-26) as they were capitalised. Over FY15-26 Screener's operating cash flow added up to ₹${n0(A.cumulative.cfo)} cr against ₹${n0(A.cumulative.pat)} cr of net profit, and dividends took ₹${n0(A.cumulative.dividends)} cr. ROE was ${Math.round(A.roe[b])}% in FY26 (${Math.round(A.roe[ix('FY24')])}% in FY24), well below Mazagon Dock and GRSE: the docks earn little until they fill. Ahead lies a second build: ~₹6,500 cr over five years (block fabrication, Kochi infrastructure, Vadinar, Tuticorin), ~80% debt-funded, with a target ROCE of 14-15% (CMD, 10-Sep-2026).` },
    { pair: [
      { type: 'column', title: 'Operating cash flow negative for three years', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Net profit', ref: 'A.pat', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 8-21% since FY23, 16% in FY26', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: SCR.rows['ROCE %'], fmt: 'pct0' }], labels: 'all', min: 0, max: 35, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations (excl. interest received)', n0(sumR('cfo', 'FY21', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY21', 'FY26'))],
      ['Net profit', n0(sumR('pat', 'FY21', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY21', 'FY26'))],
      ['Other income (interest, write-backs)', n0(sumR('otherIncome', 'FY21', 'FY23')), n0(sumR('otherIncome', 'FY24', 'FY26')), n0(sumR('otherIncome', 'FY21', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'FY21', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY21', 'FY26'))],
      ['Memo: gross block at the end', n0(A.grossBlock[ix('FY23')]), n0(A.grossBlock[b]), ''],
      ['Memo: cash and bank at the end', n0(A.cash[ix('FY23')]), n0(A.cash[b]), ''],
    ], source: 'Screener.in cash flow and balance sheet (consolidated). Screener\'s capex line misses most of the dock spend (booked through capital work in progress), so we show the gross block instead.' } },
    { callout: `**The capital question:** dividends follow the government's rule for state companies (at least 30% of profit or 4% of net worth); CSL paid ₹9.00 a share for FY26, 33% of EPS. The next ₹6,500 cr of capex is a bigger bet than the last: it is mostly debt-funded, the 25% capex subsidy is applied for but not sanctioned, and our model (₹${F.capex.map(n0).join(' / ')} cr in FY27-29E, no subsidy) takes the group from net cash to net debt by FY28E. Free cash flow is ₹{{F.fcf.0|num}} / {{F.fcf.1|num}} / {{F.fcf.2|num}} cr in FY27-29E.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'From ₹4,758 cr of cash (FY23) to ₹1,076 cr of short-term loans: export ships tie up working capital',
  blocks: [
    { p: `At Mar-2026 CSL had ₹${n0(A.cash[b])} cr of cash and bank balances (₹105 cr of cash plus ₹2,301 cr of deposits; AR FY26 notes 16-17) and ₹${n0(A.investments[b])} cr of investments (mostly ₹111 cr of 7.72% Dredging Corporation NCDs). Against them: ₹1,076 cr of short-term bank loans (₹46 cr a year earlier: working-capital demand loans and euro packing credit), ₹23 cr of long-term debt and ₹573 cr of lease liabilities (port land for the repair units): Screener's ₹${n0(A.borrowings[b])} cr of borrowings. Net of all of it, the group's cash fell from ₹${n0(A.cash[ix('FY23')] - A.borrowings[ix('FY23')])} cr (Mar-23) to ₹${n0(A.cash[b] + A.investments[b] - A.borrowings[b])} cr. The reasons: ~₹2,770 cr spent on the docks, and working capital. Inventory rose from ₹${n0(A.inventories[ix('FY23')])} cr to ₹${n0(A.inventories[b])} cr and contract assets to ₹1,359 cr because European export ships pay ~30% during construction and ~70% on delivery (CMD), while customer advances (contract liabilities ₹4,525 cr) fell.` },
    { pair: [
      { type: 'column', title: 'Cash fell by half since FY23; borrowings tripled in FY26', unit: '₹ crore (year end)', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash and bank', ref: 'A.cash', fmt: 'num' }, { name: 'Borrowings incl. leases', ref: 'A.borrowings', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'Inventory up 6x since FY23 as export ships are built', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Inventories', ref: 'A.inventories', fmt: 'num' }, { name: 'Other liabilities (mainly customer advances)', ref: 'A.otherLiab', fmt: 'num' }], labels: 'last', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings (incl. leases)', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      { hl: true, cells: ['**Cash and investments (forecasts: net of debt and leases)**', ...L5.map(l => `**${n0(A.cashAndInvestments[ix(l)])}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Inventories', ...L5.map(l => n0(A.inventories[ix(l)])), '', ''],
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
      ['Trade payables', ...L5.map(l => n0(A.payables[ix(l)])), '', ''],
      ['Other liabilities (contract liabilities, provisions)', ...L5.map(l => n0(A.otherLiab[ix(l)] - A.payables[ix(l)])), '', ''],
    ], source: 'Screener.in (consolidated); AR FY26 notes 16-17, 20, 29, 33; GAM estimates for Mar-27E/28E' } },
    { callout: `**What it means:** CSL is no longer the cash-rich yard of FY23. Management expects operating cash flow to turn positive in FY27 as about ten vessels are delivered and the 60-70% delivery payments come in; our model, which holds working capital at FY26's ${Math.round(F.owcPct)}% of revenue, is more cautious. Every ₹1,000 cr of extra cash is ~₹45 cr of post-tax interest, ~₹1.7 a share. Two things could help that we do not model: ₹900 cr of cash from the ISRF transfer to the Drydocks World JV (approvals pending) and the 25% capex subsidy.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the government at 67.91% (Jun-2026), selling again in July; retail is the largest other holder',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions doubled after the Oct-2024 sale', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Government: 72.86% to 67.91% (Oct-2024 OFS)', unit: 'Promoter (President of India) holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 50, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD, A, F, n0, SCR };
Object.assign(module.exports, require('./COCHINSHIP.stmts'));

if (require.main === module) {
  const B = require('./COCHINSHIP.research');
  const report = {
    symbol: 'COCHINSHIP', listing: 'NSE: COCHINSHIP · BSE: 540678', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Defence & Aerospace',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
