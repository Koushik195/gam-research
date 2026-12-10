// Authoring source for the L&T Technology Services initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; attributable profit and the cover
// share count via LTTS.patch.js). Part B (LTTS.research.js + part2-4b, shared LTTS.ctx.js/ctx2.js) adds the research chapters.
// Usage: node tools/authoring/LTTS.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'LTTS', 'research');
const S = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8'));
const SCR = S.tables.ratios;
const keepR = SCR.periods.map(p => `${p.slice(-4)}-05-30` <= '2026-09-30' && +p.slice(-4) >= 2019);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'LTTS.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
const sum = (k, from, to) => A[k].slice(ix(from), ix(to) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const Y5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const v = (k, l) => A[k][ix(l)];
const gr = (l, p) => ((v('sales', l) / v('sales', p) - 1) * 100).toFixed(1);
const SWC25 = 1028; // SWC FY25 revenue, Rs cr (company filing, Mar-2026)

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Five years: revenue doubled, profit up ~90%; but the last two years were spent rebuilding the portfolio, and the EBIT margin fell from ~18% to ~14.5%',
  blocks: [
    { p: `Revenue grew from ₹${n0(v('sales', 'FY21'))} cr in FY21 to ₹${n0(v('sales', 'FY26'))} cr in FY26, ${cagr(v('sales', 'FY21'), v('sales', 'FY26'), 5).toFixed(1)}% a year, and attributable profit from ₹${n0(v('pat', 'FY21'))} cr to ₹${n0(v('pat', 'FY26'))} cr, ${cagr(v('pat', 'FY21'), v('pat', 'FY26'), 5).toFixed(1)}% a year (₹1,333 cr before the FY26 exceptional items). The series needs reading with care: FY21 was the COVID dip; FY22 (+${gr('FY22', 'FY21')}%) and FY23 (+${gr('FY23', 'FY22')}%) were the ER&D boom; FY24 (+${gr('FY24', 'FY23')}%) includes Smart World & Communication (SWC), bought from parent L&T for ₹800 cr; and FY25-26 are restated without SWC, which was sold in 2026. So the flat FY25 on Screener (₹${n0(v('sales', 'FY25'))} cr) hides ~10% reported growth: FY25 revenue with SWC was ~₹${n0(v('sales', 'FY25') + SWC25)} cr. On the continuing business FY26 grew ${gr('FY26', 'FY25')}% in rupees and 8.3% in dollars (7.7% CC), helped by Intelliswift (bought Jan-2025). The margin story is weaker: EBIT (EBITDA less depreciation) was ${M.fin.ebitMargin[M.fin.labels.indexOf('FY22')].toFixed(1)}% in FY22 and ${M.fin.ebitMargin[M.fin.labels.indexOf('FY26')].toFixed(1)}% in FY26, as SWC, Intelliswift (lower margin, US software services) and price support for stressed auto and MedTech clients diluted it.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹5,450 cr to ₹11,000 cr in five years (FY25-26 ex-SWC)', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'ends', source: SRC.co + '; FY25-26 continuing operations; GAM estimates FY27-29E' },
      { type: 'column', title: 'Net profit: ₹663 cr to ₹1,279 cr, flat for three years', unit: 'Net profit (₹ crore, attributable, reported)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + '; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: 'EBIT margin: ~18% at the FY22-23 peak, 14.5% in FY26', unit: 'EBIT margin (%), Screener basis (EBITDA − depreciation)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBIT margin', ref: 'fin.ebitMargin', fmt: 'pct' }], labels: 'all', min: 10, max: 22, source: SRC.co },
      { type: 'line', title: 'Employee cost: 56-62% of revenue (51% in FY24, with SWC)', unit: 'Employee cost (% of revenue)', x: 'A.labels', from: 'FY19', series: [{ name: 'Employee cost', ref: 'A.employeePct', fmt: 'pct0' }], labels: 'all', min: 40, max: 70, source: 'Screener.in' },
    ] },
    { callout: '**Our view:** LTTS is a good engineering-services business that has had a bad two years: profit has been flat since FY24, growth guidance was cut and then dropped, and two acquisitions in three years (SWC, Intelliswift) diluted margins before one of them was sold. FY27 is the first clean year: a smaller, ex-SWC portfolio, four quarters of rising margins, and no annual guidance to miss.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: ~45-50% of profit paid out; ~₹1,600 cr spent on two deals, one already sold at a loss',
  blocks: [
    { p: `LTTS needs little capital: capex was ₹${n0(sum('capex', 'FY22', 'FY26'))} cr over FY22-26 (~${(sum('capex', 'FY22', 'FY26') / sum('sales', 'FY22', 'FY26') * 100).toFixed(1)}% of revenue) against operating cash flow of ₹${n0(sum('cfo', 'FY22', 'FY26'))} cr. Dividends rose from ₹${n0(v('dividendsPaid', 'FY22'))} cr (FY22) to ₹${n0(v('dividendsPaid', 'FY26'))} cr (FY26; ₹58 a share, 48% payout), three-quarters of which goes to L&T. The rest went into deals: SWC from L&T (₹800 cr, FY24), Intelliswift (₹795 cr incl. deferred payments, Jan-2025; ₹736 cr paid in FY25 and ₹141 cr in FY26) and smaller tuck-ins (₹374 cr in FY22). SWC was sold three years later for ₹452 cr (completed 1-Sep-2026) after its Smart Cities business could not be taken abroad. The FY22-23 ROCE of ~${RR('ROCE %')[RL.indexOf('FY23')]}% fell to ${RR('ROCE %').at(-1)}% in FY26 (Screener).` },
    { pair: [
      { type: 'column', title: 'Cash from operations vs capex', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 45% (FY19) to 27%', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 50, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', ...Y5, 'Five years'], rows: [
      ['Cash from operations', ...Y5.map(l => n0(v('cfo', l))), n0(sum('cfo', 'FY22', 'FY26'))],
      ['Capex', ...Y5.map(l => n0(v('capex', l))), n0(sum('capex', 'FY22', 'FY26'))],
      ['Acquisitions (Screener; FY24 SWC payment sits in "other investing items", −₹908 cr)', ...Y5.map(l => n0(v('acquisitions', l) || 0)), n0(sum('acquisitions', 'FY22', 'FY26'))],
      ['Dividends paid', ...Y5.map(l => n0(v('dividendsPaid', l))), n0(sum('dividendsPaid', 'FY22', 'FY26'))],
      { hl: true, cells: ['**Dividends as % of cash from operations**', ...Y5.map(l => `**${Math.round(v('dividendsPaid', l) / v('cfo', l) * 100)}%**`), `**${Math.round(sum('dividendsPaid', 'FY22', 'FY26') / sum('cfo', 'FY22', 'FY26') * 100)}%**`] },
      ['Cash and investments at year-end', ...Y5.map(l => n0(v('cashAndInvestments', l))), ''],
    ], source: 'Screener.in cash flow and balance sheet (consolidated); AR FY26 (Intelliswift consideration); company filings (SWC purchase and sale)' } },
    { callout: '**The capital question:** with ₹3,394 cr of cash and investments at Jun-2026 (plus ₹452 cr of SWC proceeds in Sep-2026), no debt and FCF above 100% of profit in FY26, LTTS can afford more deals or a higher payout. Its record on deals (SWC bought for ₹800 cr and sold for ₹452 cr; Intelliswift diluting margins in FY26) argues for the payout.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Balance sheet: ₹3,500 cr of cash, no debt beyond leases; hedge losses are the item to watch',
  blocks: [
    { p: 'LTTS held ₹3,555 cr of cash and investments at Mar-2026 (₹3,394 cr at Jun-2026 after the ₹424 cr final dividend; ₹452 cr of SWC proceeds arrived in Sep-2026) and no borrowings other than ₹578 cr of lease liabilities. Three items need watching. **Hedges:** LTTS sells forward about a year of dollar revenue; with the rupee at ~₹95-96 against an average hedged rate of ₹92.39, hedge liabilities were ₹560 cr at Mar-2026 and the cash-flow hedge reserve swung from +₹60 cr to −₹398 cr after tax. These losses reach the P&L through other income over 12-24 months. **Receivables:** DSO incl. unbilled fell to 77 days in Q1FY27 (83 at Mar-26; 110-115 in Q3FY26 incl. SWC); guidance is 80-85. **Goodwill and intangibles:** ~₹720 cr from Intelliswift alone (goodwill ₹490 cr, intangibles ₹234 cr at acquisition).' },
    { pair: [
      { type: 'line', title: 'Debtor days: 67-95, at the low end in FY26', unit: 'Days of revenue', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Cash and investments: ₹900 cr (FY20) to ₹3,500 cr', unit: 'Cash and investments (₹ crore, Screener basis)', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash and investments', ref: 'A.cashAndInvestments', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.netWorth.${ix(l)}|num}}`)],
      ['Lease liabilities (Screener borrowings)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.borrowings.${ix(l)}|num}}`)],
      ['Cash and investments (Screener basis)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.cashAndInvestments.${ix(l)}|num}}`)],
      ['Net fixed assets (incl. goodwill, intangibles, right-of-use)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.fixedAssets.${ix(l)}|num}}`)],
      ['Trade receivables', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.receivables.${ix(l)}|num}}`)],
    ], source: SRC.co + '. AR FY26 note 35: hedge liabilities Rs560 cr, hedge assets Rs23 cr, cash-flow hedge reserve -Rs398 cr after tax. Mar-26 other assets include SWC held for sale.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: L&T holds 73.5%; domestic funds have replaced foreign ones in a thin free float',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions up, foreign investors down', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter (L&T): steady at ~73.5-74%', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD, A, ix, n0 };

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue (FY25-26 continuing operations, ex-SWC)', flag: { type: 'pct', th: 12 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 100 } },
      { key: 'dep', name: 'Depreciation and amortisation' },
      { key: 'otherIncome', name: 'Other income (incl. FX and hedge results; actuals after exceptional items and SWC profit)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (attributable)', hl: true, flag: { type: 'pct', th: 12 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex (forecasts: gross-block additions incl. leases)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue (Q4FY25 onward ex-SWC)', yoy: true, flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. FX, hedge results, exceptional items and SWC profit)' },
      { key: 'dep', name: 'Depreciation and amortisation' },
      { key: 'pat', name: 'Net profit (attributable)', hl: true },
    ] } },
  ],
};
module.exports.statements = statements;

if (require.main === module) {
  const B = require('./LTTS.research');
  const report = {
    symbol: 'LTTS', listing: 'NSE: LTTS · BSE: 540115', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — IT Services',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
