// Authoring source for the LTM Ltd (LTIMindtree) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated, Net Profit on the attributable
// basis via LTM.patch.js). Part B (LTM.research.js + part2-4b, shared LTM.ctx.js/LTM.ctx2.js) adds the research
// chapters. Usage: node tools/authoring/LTM.js
// Note on history: Screener's FY22 onwards is the combined LTI + Mindtree company (FY22 restated); FY21 and earlier
// is LTI alone. Charts here start at FY22 for that reason; FY22 EPS (Rs225) is on LTI's old share count and is not used.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'LTM', 'research');
// As-of guard (as in TCS.js): after a results update moves assumptions.asOf, the 30-Sep-2026 initiation text stays frozen.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('LTM: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const S = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8'));
const SCR = S.tables.ratios;
const keepR = SCR.periods.map(p => `${p.slice(-4)}-05-30` <= '2026-09-30' && +p.slice(-4) >= 2022);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'LTM.json'), 'utf8'));
const A = M.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const cagr = (a, z, y) => (Math.pow(z / a, 1 / y) - 1) * 100;
const sum = (k, from, to) => A[k].slice(ix(from), ix(to) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated; FY22 restated for the merger; Net Profit attributable to owners), GAM Research' };
const Y5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Since the merger: revenue up 13% a year in rupees, profit only 6%, as margins fell three years running until FY26',
  blocks: [
    { p: `On the combined basis (FY22 restated for the merger), revenue grew from ₹${n0(A.sales[ix('FY22')])} cr in FY22 to ₹${n0(A.sales[ix('FY26')])} cr in FY26, ${cagr(A.sales[ix('FY22')], A.sales[ix('FY26')], 4).toFixed(1)}% a year, while attributable profit rose from ₹${n0(A.pat[ix('FY22')])} cr to ₹${n0(A.pat[ix('FY26')])} cr, only ${cagr(A.pat[ix('FY22')], A.pat[ix('FY26')], 4).toFixed(1)}% a year (₹5,404 cr before the FY26 Labour Codes charge, ${cagr(A.pat[ix('FY22')], 5404, 4).toFixed(1)}%). In US dollars the combined company grew 17.2% in FY23, then 4.4%, 4.8% and 6.0% (FY24-26): faster than TCS, Infosys or Wipro over FY24-26, but well below the double-digit growth LTI and Mindtree each delivered in most years before the merger. Profit lagged because the EBITDA margin fell from ${A.ebitdaMargin[ix('FY22')].toFixed(1)}% in FY22 to ${A.ebitdaMargin[ix('FY25')].toFixed(1)}% in FY25: wage inflation, a costly integration and pricing pressure at the largest clients. FY26 was the first year of recovery (${A.ebitdaMargin[ix('FY26')].toFixed(1)}%; EBIT 15.4% vs 14.5%) under the Fit for Future programme. Before the merger (FY16-21) LTI alone grew revenue ${cagr(A.sales[ix('FY16')], A.sales[ix('FY21')], 5).toFixed(1)}% a year in rupees.` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹26,100 cr to ₹42,300 cr since the merger', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'ends', source: SRC.co + '; GAM estimates FY27-29E' },
      { type: 'column', title: 'Profit: flat FY23-25, up in FY26 despite a ₹386 cr one-off', unit: 'Net profit attributable (₹ crore, reported)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + '; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: down from 20% to 17%, recovering', unit: 'EBITDA margin (%), Screener basis (EBIT + depreciation)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 14, max: 22, source: SRC.co },
      { type: 'line', title: 'Employee cost: 61% to 65% of revenue, then 62%', unit: 'Employee cost (% of revenue)', x: 'A.labels', from: 'FY22', series: [{ name: 'Employee cost', ref: 'A.employeePct', fmt: 'pct0' }], labels: 'all', min: 50, max: 70, source: 'Screener.in' },
    ] },
    { callout: '**Our view:** the merger delivered scale (US$4.8 bn of revenue, ~740 clients) but not the margin story it promised: EBIT fell from 17.8% in FY22 to 14.5% in FY25 while TCS, Infosys and HCLTech held 18-25%. FY26\'s recovery (+90 bp to 15.4%) and Q1FY27\'s 15.5% are real, helped by a 7% weaker rupee. The question for the stock is whether LTM can keep growing faster than the tier-1 firms while it rebuilds margin in a market where AI makes every renewal cheaper.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: ~40% of profit paid out, the rest piled up as cash; Randstad is the first sizeable deal',
  blocks: [
    { p: `LTM needs little capital: capex was ₹${n0(sum('capex', 'FY22', 'FY26'))} cr over FY22-26 (~2.4% of revenue) against operating cash flow of ₹${n0(sum('cfo', 'FY22', 'FY26'))} cr. It paid ₹${n0(sum('dividendsPaid', 'FY22', 'FY26'))} cr in dividends (₹75 a share for FY26, ~41% of EPS before the one-off) and has never bought back shares. The rest accumulated: cash and investments rose from ₹${n0(A.cashAndInvestments[ix('FY22')])} cr to ₹${n0(A.cashAndInvestments[ix('FY26')])} cr (Screener basis; ₹15,021 cr per LTM at Jun-26), ~12% of market value. ROCE fell from 48% (FY22) to 28% (FY25) and recovered to 30%. LTM has made no sizeable acquisition since the merger; the Randstad 360 deal (EV up to EUR160 m, ~₹1,750 cr) agreed in Jul-2026 would use about a tenth of the cash.` },
    { pair: [
      { type: 'column', title: 'Cash from operations vs capex', unit: '₹ crore', x: 'A.labels', from: 'FY22', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: from 48% to ~30%', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 60, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', ...Y5, 'Five years'], rows: [
      ['Cash from operations', ...Y5.map(l => n0(A.cfo[ix(l)])), n0(sum('cfo', 'FY22', 'FY26'))],
      ['Capex', ...Y5.map(l => n0(A.capex[ix(l)])), n0(sum('capex', 'FY22', 'FY26'))],
      ['Dividends paid', ...Y5.map(l => n0(A.dividendsPaid[ix(l)])), n0(sum('dividendsPaid', 'FY22', 'FY26'))],
      { hl: true, cells: ['**Dividends as % of cash from operations**', ...Y5.map(l => `**${Math.round(A.dividendsPaid[ix(l)] / A.cfo[ix(l)] * 100)}%**`), `**${Math.round(sum('dividendsPaid', 'FY22', 'FY26') / sum('cfo', 'FY22', 'FY26') * 100)}%**`] },
      ['Cash and investments at year-end', ...Y5.map(l => n0(A.cashAndInvestments[ix(l)])), ''],
    ], source: 'Screener.in cash flow and balance sheet (consolidated); LTM dividend history (AR FY26)' } },
    { callout: '**The capital question:** LTM pays out ~40-45% of earnings while TCS and Infosys return 85-100%. With ₹15,000 cr of cash and no debt, either the payout rises or the cash funds acquisitions. Randstad 360 (low-margin onsite staffing-led IT, bought for a large services contract alongside) shows management prefers deals that buy revenue; we model a 45% payout and no acquisitions in the base case.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net cash of ~₹12,500 cr after leases; a ₹2,300 cr hedge loss sits in reserves',
  blocks: [
    { p: 'LTM has no borrowings other than lease liabilities (₹2,310 cr at Mar-26). It held ₹14,828 cr of cash and treasury investments at Mar-26 (mutual funds ₹3,989 cr, corporate bonds ₹4,649 cr, government securities ₹1,216 cr, InvITs/REITs ₹934 cr, commercial paper ₹774 cr, cash and bank ₹2,792 cr), so net cash after leases was ~₹12,500 cr, ~10% of its market value at the 30-Sep-2026 price. Two items need watching. Receivables: debtor days rose from 56 (FY25) to 64 (FY26) on Screener, and DSO was 85 days in Q1FY27. And the hedge reserve: the cash-flow hedge reserve in equity swung from a ₹224 cr gain (Mar-25) to a ₹1,746 cr loss after tax (Mar-26) as the rupee fell against LTM\'s US$4.7 bn of hedges; that loss reaches the P&L, through other income, as hedged revenue is billed.' },
    { pair: [
      { type: 'line', title: 'Debtor days: 56 to 64 in FY26', unit: 'Days of revenue (incl. unbilled)', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'column', title: 'Cash and investments: doubled since the merger', unit: 'Cash and investments (₹ crore, Screener basis)', x: 'A.labels', from: 'FY22', series: [{ name: 'Cash and investments', ref: 'A.cashAndInvestments', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.netWorth.${ix(l)}|num}}`)],
      ['Lease liabilities (only "borrowings")', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.borrowings.${ix(l)}|num}}`)],
      ['Cash and investments (Screener basis)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.cashAndInvestments.${ix(l)}|num}}`)],
      ['Net fixed assets (incl. goodwill)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.fixedAssets.${ix(l)}|num}}`)],
      ['Trade receivables (billed + unbilled)', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.receivables.${ix(l)}|num}}`)],
      ['Trade payables', ...['FY23', 'FY24', 'FY25', 'FY26'].map(l => `{{A.payables.${ix(l)}|num}}`)],
    ], source: SRC.co + '. Screener investments include ~Rs552 cr of strategic stakes (Uniphore, Voicing.AI and others) outside LTM\'s Rs14,828 cr treasury.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: L&T 68.5%, LIC ~10%; foreign investors hold only ~6%',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs ~6.3%, domestic institutions ~16.7%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter (L&T) steady at ~68.5%', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 60, max: 75, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD, A, ix, n0 };

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (FY21 and earlier: LTI alone; FY22 onwards: combined)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (after exceptional items and FX in actuals)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (attributable)', hl: true, flag: { type: 'pct', th: 15 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 10 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (net of FX and exceptional items)' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit (attributable)', hl: true },
    ] } },
  ],
};
module.exports.statements = statements;

if (require.main === module) {
  const B = require('./LTM.research');
  const report = {
    symbol: 'LTM', listing: 'NSE: LTM · BSE: 540005', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — IT Services',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
