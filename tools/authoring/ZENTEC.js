// Authoring source for the Zen Technologies initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener consolidated; profit after minorities via ZENTEC.patch.js).
// Part B (ZENTEC.research.js + part2-6, shared ZENTEC.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/ZENTEC.js  (runs ZENTEC.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'ZENTEC', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'ZENTEC.json');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/ZENTEC.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('ZENTEC: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./ZENTEC.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js ZENTEC, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RI = SCR.periods.map((p, i) => [p, i]).filter(([p]) => +p.slice(-4) >= 2019);
const RL = RI.map(([p]) => 'FY' + p.slice(-2)), rr = k => RI.map(([, i]) => SCR.rows[k][i]);
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const C = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = MOD.annual, F = MOD.forecast.F, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in, GAM Research' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const F26 = C.fy26, QIP = C.corporateActions.qip;
const roce = rr('ROCE %');

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'From near-zero profit in FY21-22 to ₹280 cr in FY25, then a 31% fall in FY26: a lumpy, order-driven business',
  blocks: [
    { p: `Zen's revenue was ₹${n0(A.sales[ix('FY21')])} cr in FY21 and ₹${n0(A.sales[ix('FY22')])} cr in FY22, with net profit of ₹${n0(A.pat[ix('FY21')])} cr and ₹${n0(A.pat[ix('FY22')])} cr: the business had almost no orders. It then broke out: ₹${n0(A.sales[ix('FY23')])} cr in FY23, ₹${n0(A.sales[ix('FY24')])} cr in FY24 and ₹${n0(A.sales[ix('FY25')])} cr in FY25 (net profit ₹${n0(A.pat[ix('FY25')])} cr, EPS ₹${A.eps[ix('FY25')]}), driven by counter-drone and simulator orders and one large export order (exports ₹364 cr in FY25). FY25's order inflow was only ₹221 cr, so FY26 revenue fell ${Math.round((1 - A.sales[b] / A.sales[ix('FY25')]) * 100)}% to ₹${n0(A.sales[b])} cr and EPS fell to ₹${A.eps[b]}. The margin is high whenever volumes are: EBITDA ${Math.round(A.ebitdaMargin[ix('FY24')])}% in FY24, ${Math.round(A.ebitdaMargin[ix('FY25')])}% in FY25 and ${Math.round(A.ebitdaMargin[b])}% in FY26, because Zen sells its own designs and software-heavy simulators (gross margin ~73% in Q1FY27). It falls fast when revenue drops: 28.6% in Q4FY26 and 27.3% in Q1FY27 (company operational basis).` },
    { pair: [
      { type: 'column', title: 'Revenue: ₹55 cr (FY21) to ₹974 cr (FY25), then ₹688 cr', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit after minorities: ₹2-3 cr to ₹280 cr in three years', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 33-41% once volumes came', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 50, source: SRC.co },
      { type: 'line', title: 'Staff and other costs are largely fixed', unit: '% of revenue', x: 'A.labels', from: 'FY19', series: [{ name: 'Employee cost', ref: 'A.employeePct', fmt: 'pct0' }, { name: 'Material cost', ref: 'A.materialPct', fmt: 'pct0' }], labels: 'last', min: 0, max: 50, source: 'Screener.in' },
    ] },
    { callout: '**Our view:** the margin is structural when revenue is there (own IP, ~73% gross margin), but operating leverage cuts both ways: staff cost went from 9% of revenue in FY25 to 18% in FY26. We assume {{F.ebitdaMargin.0|pct}} for FY27E (Q1 27%; management guides "mid-30s") and {{F.ebitdaMargin.1|pct}} for FY28-29E, at management\'s 35% long-term guide and a little below Motilal Oswal\'s ~36%.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'A ₹1,000 cr QIP turned a 46% ROCE business into a 16% one: most of the capital is cash',
  blocks: [
    { p: `In August 2024 Zen raised ₹${n0(QIP.amount)} cr in a QIP (${QIP.shares.toFixed(2)} lakh shares at ₹${QIP.price}; shares ${QIP.sharesBefore.toFixed(2)} cr → ${QIP.sharesAfter.toFixed(2)} cr). By Mar-2026 it had used ₹410 cr for working capital, ₹171 cr of the ₹350 cr earmarked for acquisitions (ARI, Vector Technics, TISA, Anawave and others) and ₹122 cr for general purposes; ₹${n0(QIP.unspentMar26)} cr was unspent (AR FY26). Net worth went from ₹${n0(A.netWorth[ix('FY24')])} cr to ₹${n0(A.netWorth[b])} cr, and ROCE from ${roce[RL.indexOf('FY24')]}% (FY24) to ${roce.at(-1)}% (FY26). Operating cash was weak in the boom years (₹${n0(A.cfo[ix('FY24')])} cr in FY24 and ₹${n0(A.cfo[ix('FY25')])} cr in FY25 against ₹${n0(A.pat[ix('FY24')])} cr and ₹${n0(A.pat[ix('FY25')])} cr of profit) and recovered to ₹${n0(A.cfo[b])} cr in FY26 as receivables were collected. Dividends are token: ₹1 a share for FY26.` },
    { pair: [
      { type: 'column', title: 'Operating cash lagged profit in FY24-25, caught up in FY26', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Net profit', ref: 'A.pat', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 46% in FY24, 16% after the QIP and a weak year', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: roce, fmt: 'pct0' }], labels: 'all', min: 0, max: 50, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY22-23', 'FY24-26', 'Five years'], rows: [
      ['Cash from operations', n0(sumR('cfo', 'FY22', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY22', 'FY26'))],
      ['Net profit (after minorities)', n0(sumR('pat', 'FY22', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY22', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY22', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY22', 'FY26'))],
      ['Acquisitions (Screener cash flow)', n0(sumR('acquisitions', 'FY22', 'FY23')), n0(sumR('acquisitions', 'FY24', 'FY26')), n0(sumR('acquisitions', 'FY22', 'FY26'))],
      ['Equity raised (CCD Nov-2021, QIP Aug-2024)', '87', '1,000', '1,087'],
      ['Memo: cash, deposits and investments at the end (company basis)', '~169', n0(F26.cashAndBank), ''],
    ], source: 'Screener.in cash flow; AR FY25-26 (CCD, QIP, deposits); Q4FY26 call (cash and bank ₹1,308 cr)' } },
    { callout: `**The capital question:** ~₹1,300 cr of cash earns ~6% while the operating business earned well above 30% on its capital in FY24-25. Management wants to spend it on acquisitions ("we will be acquiring and we are looking around for companies", CMD, 27-Jul-2026). Small deals so far have been sensible in theme but several targets lose money (Vector Technics, the US subsidiary). Our model keeps the cash (net ₹{{F.treasury.0|num}} cr at Mar-27E) and holds operating working capital at FY26's ${Math.round(F.owcPct)}% of revenue, which absorbs most of the profit as revenue grows.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Debt-free with ~₹${n0(F26.cashAndBank)} cr of cash and deposits; working capital swings with deliveries`,
  blocks: [
    { p: `At Mar-2026 Zen had ₹${n0(A.borrowings[b])} cr of borrowings and leases, ₹${n0(A.cash[b])} cr of cash and bank balances on Screener's basis and another ₹${n0(F26.deposits)} cr of bank deposits with original maturity over 12 months held in "other financial assets" (AR notes 6A/6B): ₹${n0(F26.cashAndBank)} cr in the company's definition (₹${n0(C.q1fy27.cashAndBank)} cr at Jun-26). We count the deposits as treasury (assumptions: otherTreasury). Receivables fell from ₹${n0(A.receivables[ix('FY25')])} cr to ₹${n0(A.receivables[b])} cr (DSO 161 days in Dec-25 to 119 at Mar-26; 122 at Jun-26), while inventory and advances to suppliers rose for FY27 deliveries; working-capital days went from 196 (Mar-26) to 257 (Jun-26). Goodwill was ₹${n0(F26.goodwill)} cr after the acquisitions; minorities hold ₹${n0(F26.nci)} cr of equity.` },
    { pair: [
      { type: 'column', title: 'Receivables doubled in FY25, then halved', unit: '₹ crore (year end)', x: L5, series: [{ name: 'Trade receivables', values: L5.map(l => A.receivables[ix(l)]), fmt: 'num' }, { name: 'Inventories', values: L5.map(l => A.inventories[ix(l)]), fmt: 'num' }, { name: 'Trade payables', values: L5.map(l => A.payables[ix(l)]), fmt: 'num' }], labels: 'all', source: 'Screener.in (balance-sheet schedules)' },
      { type: 'line', title: 'Working-capital days swing with the delivery cycle', unit: 'Days (of revenue)', x: RL, series: [{ name: 'Inventory days', values: rr('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: rr('Debtor Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth (incl. minorities)', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings (incl. leases)', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      { hl: true, cells: ['**Cash and investments (Screener; forecasts: net, incl. deposits)**', ...L5.map(l => `**${n0(A.cashAndInvestments[ix(l)])}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Bank deposits in other financial assets (AR)', '–', '–', '23', '781', '952', '', ''],
      ['Inventories', ...L5.map(l => n0(A.inventories[ix(l)])), '', ''],
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
    ], source: 'Screener.in; AR FY25-26 (deposits); GAM estimates for Mar-27E/28E' } },
    { callout: 'Balance-sheet risk is low: no debt, customers are the Ministry of Defence, the forces and state police, and the Mar-26 receivables were collected quickly. The risk is in how the cash is used: acquisitions of small, early-stage companies, and inventory built ahead of orders.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Atluri family at 48.5%, institutions ~17%, individuals a third',
  blocks: [
    { pair: [
      { type: 'line', title: 'Funds bought in after the QIP', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters diluted from 60% to 48.5% since FY23', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 62, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY19–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 30 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 400 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (after minorities)', hl: true, flag: { type: 'pct', th: 35 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 40 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' }, { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const B = require('./ZENTEC.research');
  const report = {
    symbol: 'ZENTEC', listing: 'NSE: ZENTEC · BSE: 533339', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Defence & Industrials',
    cover: B.cover, sections: B.sections({ financials, capital, balance, ownershipBase, statements }), statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
