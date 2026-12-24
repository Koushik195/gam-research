// Authoring source for the ICICI Prudential Life Insurance (ICICI Life Insurance) initiating-coverage report (as of 30-Sep-2026,
// Q1FY27 basis). Basis: standalone; Tax % and payout rows re-aligned and the 30-Sep NSE close added (ICICILIFE.patch.js).
// Part A (this file): chapters on reported financials. Part B: ICICILIFE.research.js. Usage: node tools/authoring/ICICILIFE.js
const X = require('./ICICILIFE.ctx');
const { fs, path, RD, C, A, SA, SQ, n0, n1, n2, sh, price, K, Q1, F6, W, EVS, evMar26 } = X;
const FYS = SA.map(a => a.fy);
const SRC = 'Screener.in (standalone); ICICI Pru Life results filings; GAM Research';
const evMar = EVS.filter(r => r.date.endsWith('-03-31') && r.date >= '2021-03-31');
const EL = 'Elara Capital, ICICI Prudential Life result update (16-Jul-2026), balance sheet FY26 column';

const financials = {
  id: 'trajectory', nav: 'Income and profit', kicker: 'Financials', title: 'Reported profit is noisy; embedded value has compounded at 12.7% a year, and that is what the market prices',
  blocks: [
    { p: `ICICI Pru Life\'s revenue on Screener (₹${n0(SA.at(-1).revenue)} cr in FY26) is net premium plus the investment income on policyholders\' funds. Because about half the book is unit-linked, that investment income swings with the stock market: revenue fell 10% in FY26 although total premium rose 8.5% to ₹${n0(F6.totalPremium)} cr. Almost all of it goes back out as claims, maturities and additions to policy reserves, so operating profit is a thin residual (₹${n0(SA.at(-1).opProfit)} cr, 2.3% of revenue). Net profit was ₹${n0(SA.at(-1).pat)} cr in FY26 (EPS ₹${n1(SA.at(-1).eps)}), up ${F6.patYoY}%, helped by a deferred-tax credit in Q4 (tax was −3% of profit before tax). A life insurer books costs when it sells a policy and earns profit over the following decades, so reported profit lags the value it creates.` },
    { pair: [
      { type: 'column', title: 'Net profit: ₹754-1,189 cr in FY22-FY25, ₹1,600 cr in FY26', unit: '₹ crore', x: FYS, series: [{ name: 'Net profit', values: SA.map(a => Math.round(a.pat)), fmt: 'num' }], labels: 'all', source: SRC },
      { type: 'column', title: `Embedded value: ₹${n0(evMar[0].ev)} cr to ₹${n0(evMar26)} cr in five years`, unit: 'IEV at 31 March (₹ crore)', x: evMar.map(r => 'Mar-' + r.date.slice(2, 4)), series: [{ name: 'EV', values: evMar.map(r => r.ev), fmt: 'num' }], labels: 'all', source: 'ICICI Pru Life annual reports and results decks (Indian embedded value)' },
    ] },
    { pair: [
      { type: 'column', title: 'Value of new business (VNB) up 62% since FY21, still below its FY23 peak', unit: 'VNB (₹ crore)', x: K.map(k => k.fy), series: [{ name: 'VNB', values: K.map(k => k.vnb), fmt: 'num' }], labels: 'all', source: 'ICICI Pru Life annual reports and results decks FY21-FY26' },
      { type: 'line', title: 'The margin peaked at 32.0% in FY23 and is climbing back', unit: 'VNB margin (% of APE)', x: K.map(k => k.fy), series: [{ name: 'VNB margin', values: K.map(k => k.vnbMargin), fmt: 'pct' }], labels: 'all', min: 15, max: 35, source: 'ICICI Pru Life annual reports and results decks' },
    ] },
    { exhibit: { type: 'table', title: 'Quarterly results (₹ crore, standalone, as filed)', head: ['', ...SQ.map(q => q.q)], rows: [
      ['Revenue', ...SQ.map(q => n0(q.revenue))], ['Operating profit', ...SQ.map(q => n0(q.opProfit))], ['Other income', ...SQ.map(q => n0(q.otherIncome))], ['Profit before tax', ...SQ.map(q => n0(q.pbt))], { hl: true, cells: ['**Net profit**', ...SQ.map(q => `**${n0(q.pat)}**`)] },
    ], source: 'Screener.in standalone quarterly results. Revenue swings with mark-to-market income on unit-linked funds (Q3FY25 ₹4,536 cr, Q4FY26 ₹3,299 cr)' } },
    { p: `**Q1FY27 (June 2026).** APE (annualised new premium) rose ${Q1.apeYoY}% to ₹${n0(Q1.ape)} cr, led by protection (+${Q1.protectionYoY}%; retail protection +${Q1.retailProtectionYoY}%, helped by the GST exemption); unit-linked grew only 6.4% and non-linked savings fell 9.5%. VNB rose ${Q1.vnbYoY}% to ₹${n0(Q1.vnb)} cr at a ${Q1.vnbMargin}% margin (${Q1.vnbMarginPrev}% a year earlier), "largely being explained by the product mix". Profit was ₹${n0(Q1.pat)} cr (+${Q1.patYoY}%), solvency ${Q1.solvency}%, assets under management ₹${n0(Q1.aum)} cr (+2.9%). 13-month persistency slipped to ${Q1.persist13}% (${Q1.persist13Prev}% a year earlier) and 25-month to ${Q1.persist25}% (83.4%). The cost ratio rose to ${Q1.costRatio}% of premium from ${Q1.costRatioPrev}% (no GST input-tax credit). No EV is disclosed for June.` },
    { callout: `**So what:** P/E is the wrong yardstick (about ${n1(X.peNow)}x our FY27E EPS at the price). The market and every broker value ICICI Pru Life on embedded value, which grows each year by the value of new business plus the unwinding of the discount on business already written; its operating return on EV fell from 14.1% (FY24) to 11.9% (FY26).` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital and returns', kicker: 'Capital allocation', title: 'Capital and returns: a 12-14% operating return on EV, a 225% solvency ratio and a small dividend',
  blocks: [
    { p: `ICICI Pru Life funds its growth from its own profit plus subordinated debt (₹${n0(2595)} cr on Screener at March 2026; about ₹1,200 cr re-raised in November 2025). Shares in issue moved only from 143.6 to 144.9 crore in five years (employee options). It pays a small dividend (10-15% of EPS). The right return measure for a life insurer is the operating return on embedded value (RoEV): what new business and the in-force book add to EV in a year, as a % of opening EV. ICICI Pru\'s is the lowest of the three large private insurers (SBI Life 19.7% in FY26).` },
    { exhibit: { type: 'table', title: 'How embedded value grew in FY26 (₹ crore)', head: ['Step', '₹ crore', 'What it is'], wide: [2], rows: [
      ['EV at 31-Mar-2025', n0(W.opening), ''], ['+ Unwinding', n0(W.unwind), 'Expected return on the in-force book'], ['+ Value of new business', n0(W.vnb), 'Policies sold in FY26'], ['− Operating assumption changes', n0(W.operatingAssumptions), ''],
      ['− Persistency variance', n0(W.persistencyVariance), 'More policies lapsed than assumed'], ['+ Mortality, expense and other variances', n0(W.mortalityVariance + W.expenseOtherVariance), ''],
      { hl: true, cells: ['**= EV operating profit**', `**${n0(W.evop)}**`, `**Operating RoEV ${W.opRoev}%**`] }, ['− Economic assumption change and investment variance', n0(W.economic), 'Markets and rates in FY26'], ['+ Net capital injection', n0(W.netCapital), ''],
      { hl: true, cells: ['**EV at 31-Mar-2026**', `**${n0(W.closing)}**`, '+10.5%'] },
    ], source: 'ICICI Pru Life FY26 investor presentation (filed 14-Apr-2026), analysis of movement in EV (p. 17); IEV reviewed by Milliman Advisors' } },
    { exhibit: { type: 'table', title: 'Returns and capital, FY21-FY26', head: ['', ...K.map(k => k.fy)], rows: [
      ['Operating RoEV', ...K.map(k => (k.opRoev == null ? 'n/a' : `${n1(k.opRoev)}%`))], ['Solvency ratio (minimum 150%)', ...K.map(k => (k.solvency == null ? 'n/a' : `${n1(k.solvency)}%`))], ['Return on equity (reported)', ...FYS.slice(1).map(f => `${n1(A.roe ? A.roe[A.labels.indexOf(f)] : 0)}%`)],
    ], source: 'ICICI Pru Life annual reports and results decks (n/a: not on file); Screener.in' } },
    { callout: '**Verdict on capital allocation: safe but lazy.** Solvency of 225-227% is far above the 150% minimum and the highest of the three large private insurers; it protects policyholders but holds down the return on EV. A larger dividend or faster profitable growth would lift returns; neither is guided.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: `The balance sheet: ₹${n0(F6.aum)} cr of assets under management, zero bad assets, ₹2,595 cr of sub-debt (Mar-2026)`,
  blocks: [
    { exhibit: { type: 'table', title: 'ICICI Pru Life balance sheet, 31-Mar-2026 (₹ crore)', head: ['Item', '₹ crore', 'What it is'], wide: [2], rows: [
      ['Policyholders\' liabilities', n0(297154), 'Owed to holders of savings, unit-linked, protection and annuity policies'],
      ['Linked investments', n0(151052), 'Unit-linked funds: market risk sits with policyholders'], ['Policyholders\' investments (non-linked)', n0(141300), 'Back guaranteed and participating policies'],
      ['Funds for future appropriation', n0(1940), 'Undistributed surplus of participating policies'], ['Shareholders\' investments', n0(15728), 'Back net worth and solvency'], ['Shareholders\' equity', n0(13631), `₹${n0(13631 / sh)} a share`],
    ], source: `${EL}. Screener's equity plus reserves (₹15,533 cr) is higher; we have not reconciled the two` } },
    { p: `Book value (about ₹${n0(13631 / sh)} a share at March 2026) understates what ICICI Pru Life is worth. Embedded value adds the present value of future profit on the policies already sold: ₹${n0(evMar26)} cr at 31-Mar-2026, ₹${n0(X.evps)} a share, so the price of ₹${n1(price)} is ${n2(X.pevNow)} times EV. Three-quarters of EV is the value of in-force business (VIF ₹${n0(W.vif)} cr, adjusted net worth ₹${n0(W.anw)} cr).` },
    { callout: '**Market risk sits mostly with policyholders.** Unit-linked funds are about half of assets; in the rest, 95% of fixed income is sovereign or AAA and there has been no bad investment since inception (Q1FY27 deck). EV is still sensitive to lapses, mortality and tax: the company\'s own FY26 sensitivities show the VNB margin moving by −4.6 for 10% higher mortality and EV down 6.6% if tax rose to 25%.' },
  ],
};

module.exports = { financials, capital, balance, RD };
Object.assign(module.exports, require('./ICICILIFE.statements'));

if (require.main === module) {
  const B = require('./ICICILIFE.research'), { ownershipBase, statements } = module.exports;
  const report = { symbol: 'ICICILIFE', listing: 'NSE: ICICIPRULI · BSE: 540133', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Financials & Insurance', cover: B.cover, sections: B.sections({ financials, capital, balance, ownershipBase, statements }), statementNotes: B.statementNotes };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${B.rating}`);
}
