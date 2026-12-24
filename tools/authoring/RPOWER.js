// Authoring source for the Reliance Power initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; RPOWER.patch.js sets the audited FY26
// profit and the 413.58 cr share count). Part B (RPOWER.research.js + part2-6, shared RPOWER.ctx.js) adds the research
// chapters. RPOWER.val.js first writes the derived valuation inputs into assumptions.json.
// Templates: ADANIPOWER (EV/EBITDA one-part SOTP less net debt), NAVA (no broker coverage), INOXWIND (turnaround checks).
// Usage: node tools/authoring/RPOWER.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'RPOWER', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MODEL = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'RPOWER.json'), 'utf8'));
const MOD = MODEL.annual, FF = MODEL.forecast.F, NDF = FF.treasury.map(t => Math.round(-t));
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const v = (k, fy) => MOD[k][ix(fy)];
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo1: sum('cfo', 'FY21', 'FY23'), cfo2: sum('cfo', 'FY24', 'FY26'), cx1: sum('capex', 'FY21', 'FY23'), cx2: sum('capex', 'FY24', 'FY26') };
const nd = fy => v('borrowings', fy) - v('cash', fy) - v('investments', fy);

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Flat revenue for ten years; EBITDA halved FY21-FY24 and recovered; losses came from interest, write-offs and impairments',
  blocks: [
    { p: `Revenue has hardly moved since Sasan reached full capacity: ₹${n0(v('sales', 'FY17'))} cr in FY17, ₹${n0(v('sales', 'FY21'))} cr in FY21, ₹${n0(v('sales', 'FY26'))} cr in FY26. EBITDA (before other income) fell from ₹${n0(v('ebitda', 'FY21'))} cr in FY21 to ₹${n0(v('ebitda', 'FY24'))} cr in FY24, as fuel costs rose and provisions were charged inside expenses (the Dec-2023 quarter showed an operating loss of ₹364 cr; our sources do not split out the items), then recovered to ₹${n0(v('ebitda', 'FY26'))} cr in FY26 (31% margin) after Butibori (VIPL) left the group. Net profit has been a loss in five of the last seven years: ₹${n0(v('pat', 'FY24'))} cr in FY24, a ₹${n0(v('pat', 'FY25'))} cr profit in FY25 that was all the ₹3,230 cr gain on giving VIPL to its lenders, and ₹${n0(v('pat', 'FY26'))} cr in FY26 after a ₹382 cr impairment of the CSP plant. Before exceptional items FY26 made a small profit before tax (₹237 cr) and a loss after tax, because tax is paid by Sasan and Rosa while the loss-making subsidiaries cannot offset it.` },
    { pair: [
      { type: 'column', title: 'EBITDA: ₹3,575 cr (FY21) → ₹1,160 cr (FY24) → ₹2,365 cr (FY26); flat ahead', unit: 'EBITDA (₹ crore; FY27-29E GAM)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY19-FY24 include VIPL (Butibori); FY24 includes provisions inside expenses (Q3FY24 operating loss).' },
      { type: 'column', title: 'Net profit: exceptional items decide the sign', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co + '. FY25: ₹3,230 cr VIPL deconsolidation gain; FY26: ₹382 cr CSP impairment. Forecasts carry none.' },
    ] },
    { pair: [
      { type: 'column', title: 'Finance cost: ₹3,206 cr (FY19) to ₹1,666 cr (FY26)', unit: 'Finance cost (₹ crore)', x: 'A.labels', from: 'FY19', series: [{ name: 'Finance cost', ref: 'A.interest', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 45% (FY21), 15% (FY24), 31% (FY26)', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 60, source: SRC.co },
    ] },
    { callout: '**Our view:** the operating business is one very good plant (Sasan) and one ordinary one (Rosa); together they earn ~₹2,300-2,400 cr of EBITDA a year and will keep doing so while their contracts run. What has moved the profit line is everything around them: interest on old project debt, money lent to and written off against group companies, failed projects (Samalkot, the CSP plant, Butibori) and their settlements. Our forecasts assume none of that recurs, which is itself a judgement.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Cash & capital', kicker: 'Capital allocation', title: `Operating cash has gone to lenders: borrowings down from ₹${n0(v('borrowings', 'FY21'))} cr (FY21) to ₹${n0(v('borrowings', 'FY26'))} cr (FY26)`,
  blocks: [
    { p: `Over FY21-FY23 Reliance Power generated ₹${n0(cash.cfo1)} cr of operating cash and spent ₹${n0(cash.cx1)} cr on capex; over FY24-FY26 ₹${n0(cash.cfo2)} cr and ₹${n0(cash.cx2)} cr. Almost all of the rest went to interest and debt repayment; no dividend has been paid since FY17. Equity came in through preferential issues and warrants (shares went from 280.5 cr to 413.6 cr between Jul-2021 and May-2025, ₹543.6 cr received on the FY25 warrants alone), and some debt was settled by handing assets to lenders (VIPL in Sep-2024). ROCE (Screener) was ${RR('ROCE %').slice(-5).join('% / ')}% in FY22-FY26, below any reasonable cost of capital.` },
    { pair: [
      { type: 'column', title: 'Operating cash vs capex: almost no reinvestment', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 1-7%, below the cost of capital', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 15, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex (fixed assets purchased)', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      { hl: true, cells: ['**Left over for interest and lenders**', `**${n0(cash.cfo1 - cash.cx1)}**`, `**${n0(cash.cfo2 - cash.cx2)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2)}**`] },
      ['Memo: borrowings at the end', `${n0(v('borrowings', 'FY23'))} (Mar-23)`, `${n0(v('borrowings', 'FY26'))} (Mar-26)`, ''],
    ], source: 'Screener.in cash flow (consolidated); AR FY26 share-capital history' } },
    { callout: '**The capital question:** the company now wants to build ~1.9 GW of contracted solar capacity (~3.2 GWp of panels) with ~5,900 MWh of batteries (SECI and SJVN awards) and has shareholder approval for up to ₹6,000 cr of equity and ₹3,000 cr of NCDs. That is more than three years of operating cash. Until a funding plan is announced we value the projects at nil and do not model the capex; if they are funded mostly with new equity at today\'s price, dilution would be large (₹6,000 cr at ₹19.69 is ~305 cr new shares, +74%).' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: `Net debt ₹${n0(nd('FY26'))} cr at Mar-26 (5.5x EBITDA), with ~₹3,600 cr sitting in two defaulted subsidiaries`,
  blocks: [
    { p: `At Mar-2026 borrowings were ₹${n0(v('borrowings', 'FY26'))} cr against ₹${n0(v('cash', 'FY26'))} cr of cash and ₹${n0(v('investments', 'FY26'))} cr of investments. By subsidiary: Sasan ₹7,022 cr, Rosa ₹2,106 cr, Samalkot (SMPL, a stranded gas project) ₹1,750 cr owed to US Exim, the CSP plant (RSTEPL) ₹1,815 cr owed to ADB, FMO and others, Dhursar solar ₹390 cr, the parent ₹353 cr (NCDs and ICDs due from 2031), deferred interest on statutory dues ₹702 cr and cash credit ₹392 cr. ₹3,232 cr of principal and ₹981 cr of interest were overdue at Mar-26 (note 34), almost all at SMPL and RSTEPL. US Exim has invoked the parent's guarantee for SMPL's loan and filed an insolvency application against Reliance Power (Apr-2026, not admitted); the company disputes that any debt is due. We see ${['Mar-27E', 'Mar-28E', 'Mar-29E'].map((d, i) => `net debt of ₹${n0(NDF[i])} cr at ${d}`).join(', ')} as Sasan and Rosa amortise, before any project capex.` },
    { pair: [
      { type: 'column', title: 'Net debt: halved since FY19; still 5.5x EBITDA', unit: '₹ crore, Screener basis; forecasts = model', x: ['FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Net debt', values: [...['FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(f => Math.round(nd(f))), ...NDF], fmt: 'num' }], labels: 'all', source: SRC.co + '. Borrowings less cash and investments; excludes overdue interest (₹981 cr at Mar-26).' },
      { type: 'line', title: 'Debtor days: 156 (FY22) to 63 (FY26)', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ...[['Net worth', 'netWorth'], ['Borrowings', 'borrowings'], ['Cash and bank balances', 'cash'], ['Investments', 'investments'], ['Trade receivables', 'receivables'], ['Net fixed assets', 'fixedAssets'], ['Capital work in progress', 'cwip']].map(([l, k]) => [l, ...['FY23', 'FY24', 'FY25', 'FY26'].map(f => n0(v(k, f)))]),
      ['Finance-lease receivable (Rosa PPA)', '–', '–', '3,278', '3,217'],
    ], source: SRC.co + '. Rosa accounts for its 25-year PPA as a finance lease (AR FY26 note 11).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: promoters 24.98% (all through Reliance Infrastructure); 43 lakh retail shareholders hold 58.6%',
  blocks: [
    { pair: [
      { type: 'line', title: 'A retail stock: public 58-62% for three years', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'About 43 lakh shareholders', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', values: MODEL.shareholding.rows['No. of Shareholders'], fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (consolidated)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (before other income)', hl: true, flag: { type: 'pct', th: 30 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 500 } },
      { key: 'dep', name: 'Depreciation' }, { key: 'otherIncome', name: 'Other income (incl. exceptional items)' }, { name: 'Finance cost', fn: "i < 12 ? g('A.interest')[i] : g('F.interest')[i - 12]" },
      { key: 'pbt', name: 'Profit before tax' }, { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 50 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' }, { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA' }, { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional)' }, { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  require('./RPOWER.val').syncVal();
  const B = fs.existsSync(path.join(__dirname, 'RPOWER.research.js')) ? require('./RPOWER.research') : null;
  const report = {
    symbol: 'RPOWER', listing: 'NSE: RPOWER · BSE: 532939', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Power & Utilities',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
