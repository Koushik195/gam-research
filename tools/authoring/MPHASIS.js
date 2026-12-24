// Authoring source for the Mphasis initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; cover share count via
// MPHASIS.patch.js). Part B (MPHASIS.research.js + part2-4b, shared MPHASIS.ctx.js/ctx2.js) adds the research chapters.
// Usage: node tools/authoring/MPHASIS.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MPHASIS', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update is written by
// tools/authoring/MPHASIS.update-<Q>.js instead, and initiation.json is left as published (guard added 22-Dec-2026, as in TCS.js).
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('MPHASIS: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const S = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8'));
const SCR = S.tables.ratios;
const keepR = SCR.periods.map(p => `${p.slice(-4)}-05-30` <= '2026-09-30' && +p.slice(-4) >= 2019);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MPHASIS.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
const sum = (k, from, to) => A[k].slice(ix(from), ix(to) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const Y5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const v = (k, l) => A[k][ix(l)];
const ACQ = { FY22: 522, FY23: null, FY24: null, FY25: 280, FY26: 432 }; // company cash-flow statements (AR FY26, MD&A); FY23-24 not extracted

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Five years: revenue +63%, profit +53%; steady 15% EBIT, but a lost FY24 and slower growth than the mid-tier leaders',
  blocks: [
    { p: `Revenue grew from ₹${n0(v('sales', 'FY21'))} cr in FY21 to ₹${n0(v('sales', 'FY26'))} cr in FY26, ${cagr(v('sales', 'FY21'), v('sales', 'FY26'), 5).toFixed(1)}% a year, and net profit from ₹${n0(v('pat', 'FY21'))} cr to ₹${n0(v('pat', 'FY26'))} cr, ${cagr(v('pat', 'FY21'), v('pat', 'FY26'), 5).toFixed(1)}% a year (₹1,889 cr before the FY26 Labour Codes charge). The path was not smooth: after +23% in FY22 and +15% in FY23, revenue fell ${Math.abs((v('sales', 'FY24') / v('sales', 'FY23') - 1) * 100).toFixed(1)}% in FY24 in the post-2022 slowdown in US banking and mortgage technology spending, with the legacy DXC channel still shrinking; it took until FY26 (+${((v('sales', 'FY26') / v('sales', 'FY25') - 1) * 100).toFixed(1)}%, US$1,796 m, +6.7% in constant currency) for growth to return on large BFS and insurance deals. Margins are Mphasis\'s most reliable feature: company EBIT was 15.1-15.3% in each of FY24-26, inside a 14.75-15.75% band, and Screener EBIT (EBITDA less depreciation) at ${M.fin.ebitMargin[M.fin.labels.indexOf('FY26')].toFixed(1)}% in FY26 vs ${M.fin.ebitMargin[M.fin.labels.indexOf('FY21')].toFixed(1)}% in FY21. The price of the stable margin is that hedge losses, deal ramp-ups and acquisitions are absorbed inside the band rather than passed through.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹9,700 cr to ₹15,900 cr in five years, with a dip in FY24', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'ends', source: SRC.co + '; GAM estimates FY27-29E' },
      { type: 'column', title: 'Net profit: ₹1,217 cr to ₹1,863 cr', unit: 'Net profit (₹ crore, reported)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + '; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: 'EBIT margin: ~16% to FY21, ~15.3% since', unit: 'EBIT margin (%), Screener basis (EBITDA − depreciation)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBIT margin', ref: 'fin.ebitMargin', fmt: 'pct' }], labels: 'all', min: 10, max: 20, source: SRC.co },
      { type: 'line', title: 'Employee cost: ~56-60% of revenue', unit: 'Employee cost (% of revenue)', x: 'A.labels', from: 'FY19', series: [{ name: 'Employee cost', ref: 'A.employeePct', fmt: 'pct0' }], labels: 'all', min: 40, max: 70, source: 'Screener.in' },
    ] },
    { callout: '**Our view:** Mphasis is a dependable, cash-generative 15%-margin business that compounds at high single digits in dollars, with spurts when a large BFS deal lands. FY26 was its best growth year since FY23, but over FY23-26 its rupee revenue grew only ~5% a year, a third of Persistent\'s or Coforge\'s pace. It is a mid-tier firm with mid-tier growth, not a growth leader.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: ~60-65% of profit paid out, small contract purchases instead of big deals',
  blocks: [
    { p: `Mphasis needs little capital: capex was ₹${n0(sum('capex', 'FY22', 'FY26'))} cr over FY22-26 (~${(sum('capex', 'FY22', 'FY26') / sum('sales', 'FY22', 'FY26') * 100).toFixed(1)}% of revenue) against operating cash flow of ₹${n0(sum('cfo', 'FY22', 'FY26'))} cr. Its owner, Blackstone, has taken its return mostly through dividends and, since 2024, share sales: dividends paid rose from ₹${n0(v('dividendsPaid', 'FY23'))} cr (FY23) to ₹${n0(v('dividendsPaid', 'FY26'))} cr (FY26; ₹62 a share, 63% of EPS), plus a ₹27 special dividend in FY22. The only large acquisition in the window was Blink UX (FY22, ~₹522 cr). Since FY25 Mphasis has used a different tool: buying customer contracts from clients\' smaller vendors (EDZ, tsQs, Locate, OKIN, Red Oak; US$5-28 m each, at ~1-1.2x revenue), with staff transferred and part of the price contingent on milestones; acquisition payments were ₹280 cr in FY25 and ₹432 cr in FY26. ROCE was ${RR('ROCE %')[RL.indexOf('FY21')]}% in FY21 and ${RR('ROCE %').at(-1)}% in FY26 (Screener).` },
    { pair: [
      { type: 'column', title: 'Cash from operations vs capex: cash conversion fell in FY26', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: from 29% (FY23) to 22%', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 40, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', ...Y5, 'Five years'], rows: [
      ['Cash from operations', ...Y5.map(l => n0(v('cfo', l))), n0(sum('cfo', 'FY22', 'FY26'))],
      ['Capex', ...Y5.map(l => n0(v('capex', l))), n0(sum('capex', 'FY22', 'FY26'))],
      ['Acquisitions and contract purchases (company cash flow)', ...Y5.map(l => (ACQ[l] == null ? 'n.a.' : n0(ACQ[l]))), ''],
      ['Dividends paid', ...Y5.map(l => n0(v('dividendsPaid', l))), n0(sum('dividendsPaid', 'FY22', 'FY26'))],
      { hl: true, cells: ['**Dividends as % of cash from operations**', ...Y5.map(l => `**${Math.round(v('dividendsPaid', l) / v('cfo', l) * 100)}%**`), `**${Math.round(sum('dividendsPaid', 'FY22', 'FY26') / sum('cfo', 'FY22', 'FY26') * 100)}%**`] },
      ['Cash and investments at year-end', ...Y5.map(l => n0(v('cashAndInvestments', l))), ''],
    ], source: 'Screener.in cash flow and balance sheet (consolidated); AR FY26 cash flow (acquisitions FY25-26), AR FY22 (Blink); FY23-24 acquisition payments not extracted' } },
    { callout: '**The capital question:** in FY26 dividends (₹1,084 cr) were 87% of operating cash flow (₹1,253 cr) because receivables jumped; Mphasis borrowed more in the US (short-term loans ₹1,116 cr to ₹1,793 cr) rather than cut the payout. Management targets operating cash flow of ~80% of profit in FY27; at a 63% payout that still covers dividends, but leaves less for contract purchases than in the past.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Balance sheet: net cash ~₹900 cr after leases; receivables and goodwill are the items to watch',
  blocks: [
    { p: 'Mphasis holds ₹3,522 cr of cash and investments (Mar-26, Screener) but also ₹1,793 cr of short-term US-dollar loans (Citibank and JPMorgan, SOFR + 1.2-1.4%, taken by a US subsidiary and rolled over) and ₹827 cr of lease liabilities, so net cash is ~₹1,730 cr before leases and ~₹900 cr after (Screener "borrowings" of ₹2,620 cr include both). Three items need watching. **Receivables:** debtor days rose from 73 (FY25) to 96 (FY26) and DSO incl. contract assets from 75 (Q4FY25) to 95 days (Q1FY27); large deals with "year-one savings" for clients are funded by Mphasis, and a new ₹486 cr "amount payable to customers" appeared in FY26. **Goodwill:** ₹4,768 cr (44% of net worth) from the Digital Risk, Blink, Wyde, Stelligent, Datalytyx and other deals, now tested by vertical. **Hedges:** FX derivative liabilities were ₹426 cr at Mar-26 as the rupee fell below hedged rates; they flow through revenue over about four quarters.' },
    { pair: [
      { type: 'line', title: 'Debtor days: 67 to 96 in two years', unit: 'Days of revenue', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Cash and investments: ₹3,900 cr (FY24) to ₹3,500 cr', unit: 'Cash and investments (₹ crore, Screener basis)', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash and investments', ref: 'A.cashAndInvestments', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.netWorth.${ix(l)}|num}}`)],
      ['Borrowings incl. leases (Screener)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.borrowings.${ix(l)}|num}}`)],
      ['Cash and investments (Screener basis)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.cashAndInvestments.${ix(l)}|num}}`)],
      ['Net fixed assets (incl. goodwill, intangibles, right-of-use)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.fixedAssets.${ix(l)}|num}}`)],
      ['Trade receivables', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.receivables.${ix(l)}|num}}`)],
    ], source: SRC.co + '. AR FY26: short-term loans Rs1,793 cr, lease liabilities Rs827 cr, goodwill Rs4,768 cr, FX derivative liabilities Rs426 cr.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Blackstone down from 55% to 30.5% in two blocks; domestic funds bought both',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions up from ~25% to ~45%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter (Blackstone): 55.5% to 30.5%', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 60, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD, A, ix, n0 };

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue (net of hedge results)', flag: { type: 'pct', th: 12 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 100 } },
      { key: 'dep', name: 'Depreciation and amortisation' },
      { key: 'otherIncome', name: 'Other income (after exceptional items in actuals; FX in Q1FY27E only)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 12 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex (forecasts: gross-block additions incl. leases and contract purchases)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue (net of hedge results)', yoy: true, flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. FX gains and exceptional items)' },
      { key: 'dep', name: 'Depreciation and amortisation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};
module.exports.statements = statements;

if (require.main === module) {
  const B = require('./MPHASIS.research');
  const report = {
    symbol: 'MPHASIS', listing: 'NSE: MPHASIS · BSE: 526299', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — IT Services',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
