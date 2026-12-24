// Authoring source for the Persistent Systems initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; cover share count via
// PERSISTENT.patch.js). Part B (PERSISTENT.research.js + part2-4b, shared PERSISTENT.ctx.js/ctx2.js) adds the research
// chapters. Usage: node tools/authoring/PERSISTENT.js
// Per-share history is on the post-split Rs5 basis (2-for-1 split, Mar-2024; Screener restates prices and EPS).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PERSISTENT', 'research');
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('PERSISTENT: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const S = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8'));
const SCR = S.tables.ratios;
const keepR = SCR.periods.map(p => `${p.slice(-4)}-05-30` <= '2026-09-30' && +p.slice(-4) >= 2019);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PERSISTENT.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
const sum = (k, from, to) => A[k].slice(ix(from), ix(to) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const Y5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const v = (k, l) => A[k][ix(l)];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Five years of compounding: revenue 3.5x and profit 4x since FY21, with margins up, not down',
  blocks: [
    { p: `Revenue grew from ₹${n0(v('sales', 'FY21'))} cr in FY21 to ₹${n0(v('sales', 'FY26'))} cr in FY26, ${cagr(v('sales', 'FY21'), v('sales', 'FY26'), 5).toFixed(1)}% a year, and net profit from ₹${n0(v('pat', 'FY21'))} cr to ₹${n0(v('pat', 'FY26'))} cr, ${cagr(v('pat', 'FY21'), v('pat', 'FY26'), 5).toFixed(1)}% a year (₹1,928 cr before the FY26 Labour Codes charge). In US dollars Persistent grew from US$566 m to US$1,654 m (23.9% a year), among the fastest of the listed Indian IT firms (only Coforge grew faster in FY23-26), and it has grown revenue sequentially for 25 quarters in a row to Q1FY27. Two acquisition-heavy years (FY22-23: ~₹1,050 cr spent) added capabilities in Salesforce, data and healthcare; since FY24 growth has been organic. Unlike most peers, margins rose while it grew: EBIT (Screener basis, EBITDA less depreciation) went from ${M.fin.ebitMargin[M.fin.labels.indexOf('FY21')].toFixed(1)}% in FY21 to ${M.fin.ebitMargin[M.fin.labels.indexOf('FY26')].toFixed(1)}% in FY26 (company-reported EBIT 15.6%, 16.2% before the Labour Codes charge), on utilisation (82% in Q1FY25 to 88% in FY26), pricing on large deals and a lower employee-cost share. Before the 2020-21 turn (FY15-20) revenue grew only ${cagr(v('sales', 'FY15'), v('sales', 'FY20'), 5).toFixed(1)}% a year and EPS barely moved.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹4,200 cr to ₹14,700 cr in five years', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'ends', source: SRC.co + '; GAM estimates FY27-29E (organic, Nagarro excluded)' },
      { type: 'column', title: 'Net profit: ₹450 cr to ₹1,865 cr', unit: 'Net profit (₹ crore, reported)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + '; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: 'EBIT margin: from ~12% to ~16%', unit: 'EBIT margin (%), Screener basis (EBITDA − depreciation)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBIT margin', ref: 'fin.ebitMargin', fmt: 'pct' }], labels: 'all', min: 8, max: 20, source: SRC.co },
      { type: 'line', title: 'Employee cost: 60% to 54% of revenue (subcontracting rose)', unit: 'Employee cost (% of revenue, excl. subcontractors)', x: 'A.labels', from: 'FY19', series: [{ name: 'Employee cost', ref: 'A.employeePct', fmt: 'pct0' }], labels: 'all', min: 40, max: 70, source: 'Screener.in' },
    ] },
    { callout: '**Our view:** few IT firms have compounded like this: ~24% a year in dollars for five years with margins up, against 5-10% for the large caps. The record is real and mostly organic since FY24. But it was built in a market that rewarded product-engineering and data work, and it is now three things at once: a US$1.7 bn firm whose next leg depends on fewer, bigger deals; a Hi-Tech-heavy book exposed to AI deflation; and the buyer of a company (Nagarro) almost as large as itself. The stock is priced for the record to continue.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: tuck-ins, a rising dividend and cash on hand, until a EUR1.27 bn bet on Nagarro',
  blocks: [
    { p: `Persistent needs little capital: capex was ₹${n0(sum('capex', 'FY22', 'FY26'))} cr over FY22-26 (~${(sum('capex', 'FY22', 'FY26') / sum('sales', 'FY22', 'FY26') * 100).toFixed(1)}% of revenue) against operating cash flow of ₹${n0(sum('cfo', 'FY22', 'FY26'))} cr. It spent ₹${n0(sum('acquisitions', 'FY22', 'FY26'))} cr on acquisitions in FY22-23 (Capiot, Data Glove, SCI, MediaAgility, Starfish and others) and has since paid earn-outs down (₹107 cr in FY26) while reversing ₹160 cr of them as targets fell short (FY25-26). Dividends rose from ₹${n0(v('dividendsPaid', 'FY22'))} cr to ₹${n0(v('dividendsPaid', 'FY26'))} cr (₹40 a share for FY26, ~39% payout); there have been no buybacks. Cash and investments rose to ₹${n0(v('cashAndInvestments', 'FY26'))} cr (Screener; ₹2,762 cr per the company). ROCE went from ${RR('ROCE %')[RL.indexOf('FY21')]}% (FY21) to ${RR('ROCE %').at(-1)}% (FY26). The Nagarro offer (EUR81 a share; enterprise value ~EUR1.27 bn, ~₹14,000 cr) changes this picture: it is ~5x Persistent's cash, funded by a EUR1.4 bn Barclays bridge, with an equity raise of up to US$450 m put to shareholders for October 2026.` },
    { pair: [
      { type: 'column', title: 'Cash from operations vs capex', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: from 18% to 34%', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 40, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', ...Y5, 'Five years'], rows: [
      ['Cash from operations', ...Y5.map(l => n0(v('cfo', l))), n0(sum('cfo', 'FY22', 'FY26'))],
      ['Capex', ...Y5.map(l => n0(v('capex', l))), n0(sum('capex', 'FY22', 'FY26'))],
      ['Acquisitions', ...Y5.map(l => n0(v('acquisitions', l))), n0(sum('acquisitions', 'FY22', 'FY26'))],
      ['Dividends paid', ...Y5.map(l => n0(v('dividendsPaid', l))), n0(sum('dividendsPaid', 'FY22', 'FY26'))],
      { hl: true, cells: ['**Dividends as % of cash from operations**', ...Y5.map(l => `**${Math.round(v('dividendsPaid', l) / v('cfo', l) * 100)}%**`), `**${Math.round(sum('dividendsPaid', 'FY22', 'FY26') / sum('cfo', 'FY22', 'FY26') * 100)}%**`] },
      ['Cash and investments at year-end', ...Y5.map(l => n0(v('cashAndInvestments', l))), ''],
    ], source: 'Screener.in cash flow and balance sheet (consolidated); AR FY26 (earn-outs, dividend)' } },
    { callout: '**The capital question:** for five years management bought small and grew organically; Nagarro is a different kind of bet: EUR1.0 bn of equity for a slower-growing (CY25 +2.8%), lower-margin (13.8% adjusted EBITDA), Germany-centred firm with 18,000 staff, paid at ~140% over the undisturbed price. We leave it out of the base (not closed at 30-Sep-2026) and show what it does to EPS and leverage in the valuation chapter.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net cash ~₹2,350 cr after leases today; Nagarro would turn it into ~2x net debt to EBITDA',
  blocks: [
    { p: 'Persistent has no bank debt: Screener "borrowings" of ₹477 cr at Mar-26 are lease liabilities. Cash and investments were ₹2,762 cr at Mar-26 and ₹2,704 cr at Jun-26 (company), so net cash after leases is ~₹2,300 cr, under 3% of market value. Three items need watching. **Receivables:** debtor days rose from 62 (FY24) to 83 (FY26); Q1FY27 DSO was 61 days billed plus 25 unbilled, and operating cash flow was only 24% of profit in the quarter (US$23 m of delayed collections). **The hedge reserve:** the cash-flow hedge reserve fell from −₹0.2 cr to −₹168 cr after tax in FY26 as the rupee slid below the hedged rates; it flows into revenue as hedged dollars are billed. **Goodwill and intangibles** from the FY22-23 acquisitions (net intangibles ₹1,360 cr in Screener fixed assets). After Nagarro closes, the balance sheet carries EUR1.27 bn of new debt and goodwill; management guides net debt at 1.9-2.5x combined EBITDA, falling to ~1x by FY2030.' },
    { pair: [
      { type: 'line', title: 'Debtor days: 62 to 83 in two years', unit: 'Days of revenue (incl. unbilled)', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Cash and investments: ₹2,800 cr', unit: 'Cash and investments (₹ crore, Screener basis)', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash and investments', ref: 'A.cashAndInvestments', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.netWorth.${ix(l)}|num}}`)],
      ['Lease liabilities (only "borrowings")', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.borrowings.${ix(l)}|num}}`)],
      ['Cash and investments (Screener basis)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.cashAndInvestments.${ix(l)}|num}}`)],
      ['Net fixed assets (incl. intangibles and right-of-use)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.fixedAssets.${ix(l)}|num}}`)],
      ['Trade receivables (billed + unbilled)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.receivables.${ix(l)}|num}}`)],
    ], source: SRC.co + '. Company cash and investments Rs2,762 cr at Mar-26; hedge reserve -Rs168 cr after tax (AR FY26).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: founders ~30%, institutions ~51%, a widening retail base',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions up to ~30%; foreign investors down to ~21%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters edging down: 31.0% to 30.3%', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 25, max: 35, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD, A, ix, n0 };

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (per-share data on the post-split ₹5 basis)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } },
      { key: 'dep', name: 'Depreciation and amortisation' },
      { key: 'otherIncome', name: 'Other income (after exceptional items in actuals; FX in forecasts)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 20 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex (forecasts: gross-block additions incl. leases)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis; FX loss inside in loss quarters)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. FX gains and exceptional items)' },
      { key: 'dep', name: 'Depreciation and amortisation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};
module.exports.statements = statements;

if (require.main === module) {
  const B = require('./PERSISTENT.research');
  const report = {
    symbol: 'PERSISTENT', listing: 'NSE: PERSISTENT · BSE: 533179', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — IT Services',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
