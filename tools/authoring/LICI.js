// Authoring source for the Life Insurance Corporation of India initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Basis: Screener consolidated for the statements; EV and KPIs standalone as LIC reports them. Tax % and payout rows re-aligned
// (LICI.patch.js). Part A (this file): chapters on reported financials. Part B: LICI.research.js. Usage: node tools/authoring/LICI.js
const X = require('./LICI.ctx');
const { fs, path, RD, C, A, SA, SQ, n0, n1, n2, sh, price, K, Q1, F6, W, EVS, evMar26 } = X;
const FYS = SA.map(a => a.fy);
const SRC = 'Screener.in (consolidated); LIC results filings; GAM Research';
const evMar = EVS.filter(r => r.date.endsWith('-03-31'));
const cagr = (Math.pow(evMar26 / evMar[0].ev, 1 / (evMar.length - 1)) - 1) * 100;
const nw26 = 6325 + 170280;

const financials = {
  id: 'trajectory', nav: 'Income and profit', kicker: 'Financials', title: `Profit has risen to ₹${n0(F6.pat)} cr; embedded value has grown only ${n1(cagr)}% a year since 2022, and that is what the market prices`,
  blocks: [
    { p: `LIC\'s revenue on Screener (₹${n0(SA.at(-1).revenue)} cr in FY26, +9.9%) is net premium plus the investment income on policyholders\' funds. Almost all of it goes back out as claims, maturities and additions to policy reserves, so operating profit is a thin residual (₹${n0(SA.at(-1).opProfit)} cr, 5.0% of revenue). Reported profit has climbed since listing because LIC began transferring the surplus on non-participating business to shareholders (a policy change of September 2022, FY24 deck): ₹${n0(SA[0].pat)} cr in FY22 to ₹${n0(F6.pat)} cr in FY26 (standalone, +${n1(F6.patYoY)}%), helped in FY26 by a deferred-tax credit in Q4 (Screener tax rate −7% for the year). A life insurer earns its profit over decades on policies sold today, so reported profit is a poor guide to value.` },
    { pair: [
      { type: 'column', title: `Net profit: ₹${n0(SA[0].pat)} cr in FY22, ₹${n0(SA.at(-1).pat)} cr in FY26`, unit: '₹ crore (consolidated)', x: FYS, series: [{ name: 'Net profit', values: SA.map(a => Math.round(a.pat)), fmt: 'num' }], labels: 'all', source: SRC },
      { type: 'column', title: `Embedded value: ₹${n0(evMar[0].ev)} cr to ₹${n0(evMar26)} cr in four years`, unit: 'IEV at 31 March (₹ crore)', x: evMar.map(r => 'Mar-' + r.date.slice(2, 4)), series: [{ name: 'EV', values: evMar.map(r => r.ev), fmt: 'num' }], labels: 'all', source: 'LIC results decks (Indian embedded value; FY26 deck p. 15)' },
    ] },
    { pair: [
      { type: 'column', title: 'Value of new business (VNB) up 55% since FY23, 42% in FY26 alone', unit: 'VNB (₹ crore, net)', x: K.map(k => k.fy), series: [{ name: 'VNB', values: K.map(k => k.vnb), fmt: 'num' }], labels: 'all', source: 'LIC results decks FY24 and FY26' },
      { type: 'line', title: `The margin rose from 16.2% to 21.2%, and ${n1(Q1.vnbMargin)}% in Q1FY27`, unit: 'VNB margin (% of APE)', x: [...K.map(k => k.fy), 'Q1FY27'], series: [{ name: 'VNB margin', values: [...K.map(k => k.vnbMargin), Q1.vnbMargin], fmt: 'pct' }], labels: 'all', min: 10, max: 25, source: 'LIC results decks; Q1FY27 press release (6-Aug-2026)' },
    ] },
    { exhibit: { type: 'table', title: 'Quarterly results (₹ crore, consolidated, as filed)', head: ['', ...SQ.map(q => q.q)], rows: [
      ['Revenue', ...SQ.map(q => n0(q.revenue))], ['Operating profit', ...SQ.map(q => n0(q.opProfit))], ['Other income', ...SQ.map(q => n0(q.otherIncome))], ['Profit before tax', ...SQ.map(q => n0(q.pbt))], { hl: true, cells: ['**Net profit**', ...SQ.map(q => `**${n0(q.pat)}**`)] },
    ], source: 'Screener.in consolidated quarterly results. Q4 is seasonally the largest quarter; Q4FY26 includes a tax credit (Screener tax rate −63% for the quarter)' } },
    { p: `**Q1FY27 (June 2026).** APE (annualised new premium) rose ${Q1.apeYoY}% to ₹${n0(Q1.ape)} cr: individual ₹${n0(Q1.apeInd)} cr, group ₹${n0(Q1.apeGroup)} cr (+${Q1.apeGroupYoY}%). Non-par APE rose ${Q1.apeNonParYoY}% to ₹${n0(Q1.apeNonPar)} cr, ${Q1.nonParShare}% of individual APE (${Q1.nonParSharePrev}%). VNB rose ${Q1.vnbYoY}% to ₹${n0(Q1.vnb)} cr at a ${Q1.vnbMargin}% margin (${Q1.vnbMarginPrev}%). Standalone profit ₹${n0(Q1.pat)} cr (+${Q1.patYoY}%), solvency ${Q1.solvency}% (${Q1.solvencyPrev}%), AUM ₹${n0(Q1.aum)} cr (+${Q1.aumYoY}%). 13-month persistency (premium basis) ${Q1.persist13}% (${Q1.persist13Prev}%), 61-month ${Q1.persist61}% (${Q1.persist61Prev}%). Market share of first-year premium ${Q1.fypiShare}%. No EV is disclosed for June.` },
    { callout: `**So what:** P/E is the wrong yardstick (${n1(X.peNow)}x our FY27E EPS at the price). The market and every broker value LIC on embedded value. Its operating return on EV is 11-12%, and in FY26 a ₹${n0(-W.economic)} cr economic variance (equities and rates) cut EV growth to ${n1(F6.evYoY)}%.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital and returns', kicker: 'Capital allocation', title: 'Capital and returns: an 11-12% operating return on EV, solvency of 242% and a rising dividend',
  blocks: [
    { p: `LIC has no borrowings and funds growth from its own surplus. Its share count doubled to ${n0(C.shares.crore)} crore with the 1:1 bonus (record date 29-May-2026), which capitalised ₹${n0(C.bonus.capitalised)} cr of reserves and changed nothing else. It paid ₹12 a (pre-bonus) share for FY25 (₹${n0(-W.dividends)} cr) and ₹10 a share for FY26. The right return measure is the operating return on embedded value (RoEV): what new business and the in-force book add to EV in a year, as a % of opening EV. LIC\'s is 11-12%, below SBI Life\'s 19.7% in FY26, because most of its book is participating business whose surplus belongs largely to policyholders.` },
    { exhibit: { type: 'table', title: 'How embedded value grew in FY26 (₹ crore)', head: ['Step', '₹ crore', 'What it is'], wide: [2], rows: [
      ['EV at 31-Mar-2025', n0(W.opening), ''], ['+ Expected return on existing business', n0(W.unwind), 'Unwinding of the in-force book'], ['+ Value of new business', n0(W.vnb), 'Policies sold in FY26'], ['− Operating assumption changes', n0(W.operatingAssumptions), ''],
      ['+ Persistency, expense and other variances', n0(W.persistencyVariance + W.expenseVariance + W.mortalityVariance + W.otherVariance), 'Persistency +₹' + n0(W.persistencyVariance) + ' cr'],
      { hl: true, cells: ['**= EV operating profit**', `**${n0(W.evop)}**`, `**Operating RoEV ${W.opRoev}%**`] }, ['− Economic assumption changes and variances', n0(W.economic), 'Markets and rates in FY26'], ['− Dividends paid', n0(W.dividends), 'FY25 dividend'],
      { hl: true, cells: ['**EV at 31-Mar-2026**', `**${n0(W.closing)}**`, `+${n1(F6.evYoY)}%`] },
    ], source: 'LIC FY26 investor presentation (21-May-2026), analysis of movement in IEV (p. 18)' } },
    { exhibit: { type: 'table', title: 'Returns and capital, FY23-FY26', head: ['', ...K.map(k => k.fy)], rows: [
      ['Operating RoEV', ...K.map(k => (k.opRoev == null ? 'n/a' : `${n1(k.opRoev)}%`))], ['Solvency ratio (minimum 150%)', ...K.map(k => `${n0(k.solvency)}%`)], ['Return on equity (reported)', ...K.map(k => `${n1(A.roe ? A.roe[A.labels.indexOf(k.fy)] : 0)}%`)],
    ], source: `LIC results decks; ${C.kpiNote}; Screener.in` } },
    { callout: '**Verdict on capital allocation: conservative, improving.** Solvency has risen from 187% (FY23) to 242% (Q1FY27), far above the 150% minimum. The dividend has grown, and the bonus issue widened the share base before the government\'s August-2026 sale. A low RoEV is the price of a mostly participating book.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: `The balance sheet: ₹${n0(F6.aum)} cr of assets under management and no debt (Mar-2026)`,
  blocks: [
    { exhibit: { type: 'table', title: 'LIC balance sheet, 31-Mar-2026 (₹ crore, consolidated)', head: ['Item', '₹ crore', 'What it is'], wide: [2], rows: [
      ['Investments', n0(5556359), 'Government bonds, corporate debt, equities, loans: backing policy liabilities'], ['Policy and other liabilities', n0(5771951), 'Owed mainly to policyholders (participating, non-par, unit-linked, group)'],
      ['Cash and equivalents', n0(72013), ''], ['Borrowings', '0', ''], ['Shareholders\' equity', n0(nw26), `₹${n0(nw26 / sh)} a share (${n0(C.shares.crore)} crore shares)`],
    ], source: 'Screener.in consolidated balance sheet and schedules (Mar-2026). AUM ₹' + n0(F6.aum) + ' cr (FY26 deck p. 12)' } },
    { p: `Book value (about ₹${n0(nw26 / sh)} a share) understates what LIC is worth. Embedded value adds the present value of future profit on the policies in force: ₹${n0(evMar26)} cr at 31-Mar-2026, ₹${n0(X.evps)} a share, so the price of ₹${n1(price)} is ${n2(X.pevNow)} times EV. Most of EV is the value of in-force business (VIF ₹${n0(W.vif)} cr; adjusted net worth ₹${n0(W.anw)} cr, up from ₹${n0(W.anwPrev)} cr as surplus moved to shareholders).` },
    { callout: '**Market risk sits largely with LIC.** Unlike the private insurers, little of LIC\'s book is unit-linked: equity markets and interest rates move EV directly. The company\'s FY26 sensitivities: a 10% fall in equities cuts EV 6.2%; a 25% tax rate would cut it 9.6% (FY26 deck p. 19).' },
  ],
};

module.exports = { financials, capital, balance, RD };
Object.assign(module.exports, require('./LICI.statements'));

if (require.main === module) {
  const B = require('./LICI.research'), { ownershipBase, statements } = module.exports;
  const report = { symbol: 'LICI', listing: 'NSE: LICI · BSE: 543526', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Financials & Insurance', cover: B.cover, sections: B.sections({ financials, capital, balance, ownershipBase, statements }), statementNotes: B.statementNotes };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${B.rating}`);
}
