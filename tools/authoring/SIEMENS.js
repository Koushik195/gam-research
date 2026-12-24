// Authoring source for the Siemens Ltd initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated, patched to March years by SIEMENS.patch.js).
// Part B (SIEMENS.research.js + part2-6, shared SIEMENS.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/SIEMENS.js  (runs SIEMENS.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'SIEMENS', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'SIEMENS.json');
if (require.main === module && JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('SIEMENS: model is past the initiation as-of; initiation.json and the multiples left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./SIEMENS.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js SIEMENS, then this script again.'); process.exit(0); }
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = MOD.annual, ix = l => A.labels.indexOf(l), b = A.labels.length - 1;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const SRC = { co: 'Company filings, Screener.in (consolidated; FY26 = Apr-2025 to Mar-2026 built from quarters), GAM Research', ar: 'Siemens Annual Report 2024-26 (18 months to 31-Mar-2026)' };
const P18 = CO.p18m, BS = CO.balanceMar26, CF = CO.cash12mSep25, BR = CO.bridge18m;
const L6 = ['Sep21', 'Sep22', 'Sep23', 'Sep24', 'Sep25', 'FY26'];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up, margins down: from 13.6% EBITDA (Sep-2024 year) to 11.4% (FY26) and 9.1% in Q1FY27',
  blocks: [
    { p: `Read the history in two halves. Up to the September-2023 year the numbers include the Energy business: revenue grew from ₹${n0(A.sales[ix('Sep15')])} cr (Sep-2015 year) to ₹${n0(A.sales[ix('Sep23')])} cr. From the Sep-2024 year Screener shows continuing operations without Energy (₹${n0(A.sales[ix('Sep24')])} cr), and FY26 is the twelve months April-2025 to March-2026 (₹${n0(A.sales[b])} cr), which we built from the four reported quarters because Siemens reported one 18-month year to March-2026. On that basis revenue grew 14-15% year on year in each of the last three quarters (Dec-2025 to Jun-2026), but the EBITDA margin (Screener basis, before other income) slid from ${n1(A.ebitdaMargin[ix('Sep24')])}% (Sep-2024 year) to ${n1(A.ebitdaMargin[ix('Sep25')])}% and ${n1(A.ebitdaMargin[b])}% in FY26, then ${n1(MOD.quarterly.opm.at(-1))}% in Q1FY27. The causes: copper and silver prices and a weaker rupee against the euro (much of what Siemens sells contains parts imported from its parent), price increases that did not fully stick, and a mix shift toward lower-margin Mobility. Net profit (₹${n0(A.pat[b])} cr in FY26, EPS ₹${n1(A.eps[b])}) also lost the interest on the ₹2,548 cr of cash that went to Siemens Energy India with the demerger.` },
    { pair: [
      { type: 'column', title: 'Revenue: Energy left in 2025; continuing business ~₹17,500 cr in FY26', unit: 'Revenue (₹ crore); Sep-years to Sep25, then FY26 (Apr-Mar)', x: 'fin.labels', from: 'Sep17', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: `${SRC.co}; Sep15-Sep23 include Energy` },
      { type: 'line', title: 'EBITDA margin: 13.6% to 11.4%; we model a partial recovery', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'Sep17', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 6, max: 16, source: `${SRC.co}; GAM estimates FY27-29E` },
    ] },
    { pair: [
      { type: 'line', title: 'Material cost: 49% of revenue with Energy, 64% without', unit: 'Material cost (% of revenue)', x: 'A.labels', from: 'Sep17', series: [{ name: 'Material cost', ref: 'A.materialPct', fmt: 'pct0' }], labels: 'all', source: 'Screener.in (whole-number percentages; FY26 sales-weighted from quarters)' },
      { type: 'column', title: 'Net profit: Sep24 includes Energy and a ₹286 cr land gain', unit: 'Net profit (₹ crore, incl. discontinued operations)', x: 'fin.labels', from: 'Sep17', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: `${SRC.co}; FY27E includes the ~₹1,800 cr LVM gain` },
    ] },
    { callout: `**Our view:** the business left after the two disposals is a growing, debt-free electrification, automation and rail company, but its margin has fallen for three years in a row and Q1FY27 (EBITDA 9.1%) was the weakest quarter in our data. We forecast revenue of ₹{{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr and EBITDA margins of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} for FY27-29E: price increases catch up with costs, but we stay below the street (11.4-12.8%) until they do.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & returns', kicker: 'Cash and returns', title: 'Cash: operating cash turned negative in the 18 months to Mar-2026 as receivables piled up',
  blocks: [
    { p: `Siemens needs little capex (₹${n0(-P18.capex)} cr in the 18 months, ~2% of revenue) but its working capital is large and moving the wrong way. In the 12 months to Sep-2025 operating cash was only ₹${n0(CF.cfo)} cr (company results) after ₹${n0(-CF.wcChange)} cr went into working capital; over the full 18 months to Mar-2026 it was **−₹${n0(-P18.cfo)} cr**: working capital absorbed ₹${n0(-P18.wcChange)} cr (receivables and contract assets up, inventory up ₹874 cr) and taxes took ₹${n0(-P18.taxPaid)} cr. So the six months Oct-2025 to Mar-2026 burned ~₹${n0(-CF.impliedCfoOct25Mar26)} cr. Part of it is the locomotive contract (milestone billing) and part is Energy's working capital before the demerger, but the trend is clear. Return on equity fell from ${n1(A.roe[ix('Sep24')])}% (Sep-2024 year, with Energy) to ${n1(A.roe[b])}% in FY26: the company holds ~₹6,100 cr of cash earning ~6% inside a ₹${n0(BS.netWorth)} cr equity base.` },
    { pair: [
      { type: 'column', title: 'Operating cash vs profit: weak since the Sep-2024 year', unit: '₹ crore (FY26 column = 18-month cash flow)', x: L6, series: [{ name: 'Net profit', values: L6.map(l => A.pat[ix(l)]), fmt: 'num' }, { name: 'Cash from operations', values: L6.map(l => A.cfo[ix(l)]), fmt: 'num' }], labels: 'none', source: 'Screener.in (consolidated). FY26 cash flow is the 18 months to Mar-2026; Screener\'s Sep25 operating cash (₹1,655 cr) differs from the company\'s ₹375 cr' },
      { type: 'line', title: 'Return on equity: 19% with Energy, 11-12% now', unit: 'ROE (%)', x: 'fin.labels', from: 'Sep17', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', source: `${SRC.co}; FY27E inflated by the LVM gain` },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went, 18 months to 31-Mar-2026 (₹ crore)', head: ['Item', '₹ crore'], rows: [
      ['Operating profit before working capital (incl. Energy to Feb-2025)', n0(P18.cfo - P18.wcChange - P18.taxPaid)], ['Working capital', n0(P18.wcChange)], ['Taxes paid', n0(P18.taxPaid)],
      { hl: true, cells: ['**Cash from operations**', `**${n0(P18.cfo)}**`] },
      ['Capex', n0(P18.capex)], ['Dividends paid', n0(P18.dividendsPaid)], ['Cash handed to Siemens Energy India under the scheme', n0(P18.cashToEnrin)],
      ['Interest received', '792'], ['Net bank deposits matured / ICDs placed', `${n0(3814)} / ${n0(-378)}`],
    ], source: `${SRC.ar} (consolidated cash flow statement)` } },
    { callout: `**The capital question:** ₹${n0(BS.netTreasury)} cr of net treasury at Mar-2026 (bank balances ₹${n0(BS.cash + BS.bankDeposits)} cr plus ₹${n0(BS.icd)} cr of inter-corporate deposits with Siemens Financial Services, less ₹${n0(BS.leases)} cr of leases), plus ~₹1,800 cr of LVM proceeds in June-2026. Payout is ~23-25%. The cash is safe but earns ~6%, below the cost of equity; our engine holds working capital at FY26's ${Math.round(MOD.forecast.F.owcPct)}% of revenue, so free cash flow is only ₹{{F.fcf.0|num}} / {{F.fcf.1|num}} / {{F.fcf.2|num}} cr in FY27-29E.` },
  ],
};

module.exports = { financials, capital, RD, SRC, MOD, CO, A, ix, b, n0, n1 };
Object.assign(module.exports, require('./SIEMENS.partA2'));

if (require.main === module) {
  const B = require('./SIEMENS.research');
  const { balance, ownershipBase, statements } = module.exports;
  const report = {
    symbol: 'SIEMENS', listing: 'NSE: SIEMENS · BSE: 500550', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Capital Goods & Electrical Equipment',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
