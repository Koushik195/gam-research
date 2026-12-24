// Authoring source for the Tata Elxsi initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener.in; standalone, which is the whole company: Tata Elxsi
// has no subsidiaries). TATAELXSI.patch.js sets the cover share count to the 6.2297 cr in issue. Part B
// (TATAELXSI.research.js + part2-4b, shared TATAELXSI.ctx.js / TATAELXSI.mult.js) adds the research chapters.
// TATAELXSI.val.js first syncs the derived multiples into assumptions.json.
// Usage: node tools/authoring/TATAELXSI.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TATAELXSI', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/TATAELXSI.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('TATAELXSI: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const S = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8'));
const SCR = S.tables.ratios;
const keepR = SCR.periods.map(p => `${p.slice(-4)}-05-30` <= '2026-09-30' && +p.slice(-4) >= 2017);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]).map(v => (v === '' ? null : +v));
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TATAELXSI.json'), 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
const sum = (k, from, to) => A[k].slice(ix(from), ix(to) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (standalone = whole company; no subsidiaries), GAM Research' };
const Y5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const v = (k, l) => A[k][ix(l)];
const gr = (l, p) => ((v('sales', l) / v('sales', p) - 1) * 100).toFixed(1);
const em = l => v('ebitdaMargin', l).toFixed(1);
const F26 = C.fy26, tre26 = F26.cashCr + F26.otherBankCr + F26.ncDepositsCr;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Twelve years: a 31% margin boom in FY22-23, then two years without growth and a margin back at ~22%',
  blocks: [
    { p: `Revenue grew from ₹${n0(v('sales', 'FY15'))} cr in FY15 to ₹${n0(v('sales', 'FY26'))} cr in FY26 (${cagr(v('sales', 'FY15'), v('sales', 'FY26'), 11).toFixed(1)}% a year) and profit from ₹${n0(v('pat', 'FY15'))} cr to ₹${n0(v('pat', 'FY26'))} cr (₹${n0(F26.patPreExcCr)} cr before the Labour Codes charge). The path had three phases. **FY15-FY21** was steady: ~13% a year growth, EBITDA margin 21-29%. **FY22-FY24** was the boom: revenue +${gr('FY22', 'FY21')}% and +${gr('FY23', 'FY22')}% as carmakers spent on electric and software-defined vehicles and media companies on streaming, with the EBITDA margin at ${em('FY22')}% in FY22, well above other listed Indian engineering-services firms. **FY25-FY26** went flat: revenue +${gr('FY25', 'FY24')}% and +${gr('FY26', 'FY25')}% (−5.5% in constant currency in FY26) as the largest client (JLR) paused programs, media clients cut and merged, and healthcare programs ran off; the margin fell to ${em('FY26')}% because Tata Elxsi kept its people while revenue shrank. Profit before one-offs fell from ₹${n0(v('pat', 'FY24'))} cr (FY24) to ₹${n0(F26.patPreExcCr)} cr.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹849 cr (FY15) to ₹3,757 cr (FY26); flat for FY24-26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'ends', source: SRC.co + '; GAM estimates FY27-29E' },
      { type: 'column', title: 'Net profit: peaked at ₹792 cr in FY24; ₹628 cr in FY26 after the Labour Codes charge', unit: 'Net profit (₹ crore, reported)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'ends', source: SRC.co + '; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 31% at the FY22 peak, 22.6% in FY26', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 15, max: 35, source: SRC.co + '; GAM estimates FY27-29E' },
      { type: 'line', title: 'Employee cost: 51-52% of revenue in the boom, 58% in FY26', unit: 'Employee cost (% of revenue)', x: 'A.labels', from: 'FY15', series: [{ name: 'Employee cost', ref: 'A.employeePct', fmt: 'pct0' }], labels: 'all', min: 40, max: 65, source: 'Screener.in' },
    ] },
    { callout: '**Our view:** the FY22-23 margins were the top of a cycle, not a new normal: high utilisation, few freshers, fast-growing clients and a weak rupee all at once. Management\'s own aim is now a 27-28% PBT band (with other income), not the 29-31% EBITDA of FY22-24. We model the EBITDA margin back to {{F.ebitdaMargin.2|pct}} by FY29E, below FY24\'s 29.5%.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: no debt, no acquisitions, capex under 2% of revenue, and ~60-75% of profit paid out',
  blocks: [
    { p: `Tata Elxsi needs almost no capital: capex was ₹${n0(sum('capex', 'FY22', 'FY26'))} cr over FY22-26 (${(sum('capex', 'FY22', 'FY26') / sum('sales', 'FY22', 'FY26') * 100).toFixed(1)}% of revenue; ₹${F26.capexPpeCr} cr of property and equipment in FY26) against operating cash flow of ₹${n0(sum('cfo', 'FY22', 'FY26'))} cr. It has never made a sizeable acquisition and has no borrowings (the ₹${n0(F26.leaseLiabCr)} cr Screener shows as debt is office leases). Dividends paid were ₹${n0(sum('dividendsPaid', 'FY22', 'FY26'))} cr over five years (${Math.round(sum('dividendsPaid', 'FY22', 'FY26') / sum('cfo', 'FY22', 'FY26') * 100)}% of operating cash flow): ₹70 a share for FY24, ₹75 for FY25 and ₹${F26.dps} for FY26 (proposed 21-Apr-2026, approved at the 24-Jun-2026 AGM), held flat while EPS fell. About 44% of every dividend goes to Tata Sons and Tata Investment Corporation. The rest of the cash sits in bank deposits (₹${n0(tre26)} cr at Mar-2026), earning ~${F26.treasuryReturnPct}% (company treasury return). ROCE fell from ${RR('ROCE %')[RL.indexOf('FY22')]}-${RR('ROCE %')[RL.indexOf('FY23')]}% (FY22-23) to ${RR('ROCE %').at(-1)}% (FY26) as margins fell and cash piled up.` },
    { pair: [
      { type: 'column', title: 'Cash from operations vs dividends paid', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Dividends paid', ref: 'A.dividendsPaid', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 56-57% (FY17-18) to 30% (FY26)', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 75, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', ...Y5, 'Five years'], rows: [
      ['Cash from operations', ...Y5.map(l => n0(v('cfo', l))), n0(sum('cfo', 'FY22', 'FY26'))],
      ['Capex', ...Y5.map(l => n0(v('capex', l))), n0(sum('capex', 'FY22', 'FY26'))],
      ['Dividends paid', ...Y5.map(l => n0(v('dividendsPaid', l))), n0(sum('dividendsPaid', 'FY22', 'FY26'))],
      { hl: true, cells: ['**Dividends as % of cash from operations**', ...Y5.map(l => `**${Math.round(v('dividendsPaid', l) / v('cfo', l) * 100)}%**`), `**${Math.round(sum('dividendsPaid', 'FY22', 'FY26') / sum('cfo', 'FY22', 'FY26') * 100)}%**`] },
      ['Cash and bank balances at year-end (Screener; excl. >12-month deposits)', ...Y5.map(l => n0(v('cashAndInvestments', l))), ''],
    ], source: 'Screener.in cash flow and balance sheet; AR FY26 (deposits over 12 months: Rs358 cr Mar-25, Rs558 cr Mar-26, in other assets). Dividends paid in a year are the previous year\'s final dividend.' } },
    { callout: '**The capital question:** a business that needs no capital and pays out most of its profit is easy to own. The open question is the ~₹2,200 cr of deposits (~12% of market value): it earns ~6-7% before tax and dilutes ROE (21% in FY26), but management has shown no interest in buybacks or acquisitions.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: ₹${n0(tre26)} cr of cash and deposits, no debt; receivables at ~105 days are the item to watch`,
  blocks: [
    { p: `At Mar-2026 Tata Elxsi held ₹${n0(F26.cashCr)} cr of cash, ₹${n0(F26.otherBankCr)} cr of bank deposits under 12 months (incl. ₹${n0(F26.unclaimedDivCr)} cr of unclaimed dividends) and ₹${n0(F26.ncDepositsCr)} cr of deposits over 12 months (in other assets): ₹${n0(tre26)} cr in all, against ₹${n0(F26.leaseLiabCr)} cr of lease liabilities and no borrowings. The ₹${F26.dps} final dividend (~₹467 cr) was paid after the AGM in Jun-2026. Two items deserve attention. **Receivables:** debtor days rose to ${RR('Debtor Days').at(-1)} (Screener, FY26) from ${RR('Debtor Days')[RL.indexOf('FY25')]}; amounts due from Tata group companies (mainly JLR) rose to ₹${n0(F26.tataGroupReceivablesCr)} cr from ₹237 cr. **Foreign currency:** ₹${n0(F26.fcReceivablesCr)} cr of receivables are in foreign currency, and the hedge book at Mar-2026 (US$${F26.hedges.usdM} m, £${F26.hedges.gbpM} m, €${F26.hedges.eurM} m, ¥${F26.hedges.jpyM} m) had a fair value of −₹${Math.abs(F26.hedges.fairValueCr)} cr.` },
    { pair: [
      { type: 'line', title: 'Debtor days: 72 (FY17) to 113 (FY23); 105 in FY26', unit: 'Days of revenue', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Cash and bank balances (excl. >12-month deposits)', unit: '₹ crore, Screener basis', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash and bank balances', ref: 'A.cashAndInvestments', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.netWorth.${ix(l)}|num}}`)],
      ['Borrowings (lease liabilities only)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.borrowings.${ix(l)}|num}}`)],
      ['Cash and bank balances (Screener basis)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.cashAndInvestments.${ix(l)}|num}}`)],
      ['Bank deposits over 12 months (AR; in other assets)', 'n.c.', 'n.c.', n0(C.fy25.ncDepositsCr), n0(F26.ncDepositsCr)],
      ['Net fixed assets (incl. right-of-use)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.fixedAssets.${ix(l)}|num}}`)],
      ['Trade receivables', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.receivables.${ix(l)}|num}}`)],
    ], source: SRC.co + '; AR FY26 notes 8 and 11. n.c. = not compiled.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Tata Sons 42.2% (43.9% with Tata Investment); foreign investors have halved since 2023; retail holds a third',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs down from ~15% (2023) to ~10%; domestic institutions up to ~11%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter (Tata Sons and Tata Investment): ~44% for years', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 60, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD, A, ix, n0 };
module.exports.statements = require('./TATAELXSI.partA2').statements;

if (require.main === module) {
  require('./TATAELXSI.val').syncMultiples();
  const B = require('./TATAELXSI.research');
  const report = { symbol: 'TATAELXSI', listing: 'NSE: TATAELXSI · BSE: 500408', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — IT Services',
    cover: B.cover, sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }), statementNotes: B.statementNotes };
  const txt = JSON.stringify(report, null, 1).replace(/\bRs ?(?=[0-9])/g, '₹');
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), txt);
  console.log(`wrote initiation.json: ${report.sections.length} sections; rating ${report.rating}`);
}
