// Authoring source for the SBI Life Insurance initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Basis: standalone (no subsidiaries); Tax % and payout rows re-aligned (SBILIFE.patch.js).
// Part A (this file): chapters on reported financials. Part B: SBILIFE.research.js. Usage: node tools/authoring/SBILIFE.js
const X = require('./SBILIFE.ctx');
const { fs, path, RD, C, A, SA, SQ, n0, n1, sh, price, K, Q1, EVS, evJun26 } = X;
const F6 = C.fy26, FYS = SA.map(a => a.fy), W = C.evWalkFY26;
const SRC = 'Screener.in (standalone); SBI Life results filings; GAM Research';
const evMar = EVS.filter(r => r.date.endsWith('-03-31') && r.date >= '2021-03-31');

const financials = {
  id: 'trajectory', nav: 'Income and profit', kicker: 'Financials', title: 'Reported profit grows slowly; embedded value has compounded at 17% a year, and that is what the market prices',
  blocks: [
    { p: `SBI Life\'s revenue on Screener (₹${n0(SA.at(-1).revenue)} cr in FY26) is net premium plus the investment income on policyholders\' funds. Almost all of it goes back out as claims, maturities and additions to policy reserves, so operating profit is a thin residual (₹${n0(SA.at(-1).opProfit)} cr, 0.8% of revenue). Net profit was ₹${n0(SA.at(-1).pat)} cr in FY26 (EPS ₹${n1(SA.at(-1).eps)}), up only 2%: the loss of GST input-tax credit, the labour codes and heavier new-business strain all hit the year. A life insurer books costs when it sells a policy and earns profit over the following decades, so reported profit lags the value it creates.` },
    { pair: [
      { type: 'column', title: 'Net profit: ₹1,456 cr in FY21 to ₹2,470 cr in FY26', unit: '₹ crore', x: FYS, series: [{ name: 'Net profit', values: SA.map(a => Math.round(a.pat)), fmt: 'num' }], labels: 'all', source: SRC },
      { type: 'column', title: 'Embedded value: ₹36,402 cr to ₹80,790 cr in five years', unit: 'IEV at 31 March (₹ crore)', x: evMar.map(r => 'Mar-' + r.date.slice(2, 4)), series: [{ name: 'EV', values: evMar.map(r => r.ev), fmt: 'num' }], labels: 'all', source: 'SBI Life annual reports and results releases (IEV, effective-tax basis; Mar-21 restated)' },
    ] },
    { pair: [
      { type: 'column', title: 'Value of new business (VNB) 2.5x in five years', unit: 'VNB (₹ crore)', x: K.map(k => k.fy), series: [{ name: 'VNB', values: K.map(k => k.vnb), fmt: 'num' }], labels: 'all', source: 'SBI Life annual reports and results releases FY21-FY26' },
      { type: 'line', title: 'But the margin peaked at 30.1% in FY23', unit: 'VNB margin (% of APE)', x: K.map(k => k.fy), series: [{ name: 'VNB margin', values: K.map(k => k.vnbMargin), fmt: 'pct' }], labels: 'all', min: 15, max: 35, source: 'SBI Life annual reports and results releases' },
    ] },
    { exhibit: { type: 'table', title: 'Quarterly results (₹ crore, standalone, as filed)', head: ['', ...SQ.map(q => q.q)], rows: [
      ['Revenue', ...SQ.map(q => n0(q.revenue))], ['Operating profit', ...SQ.map(q => n0(q.opProfit))], ['Other income', ...SQ.map(q => n0(q.otherIncome))], ['Profit before tax', ...SQ.map(q => n0(q.pbt))], { hl: true, cells: ['**Net profit**', ...SQ.map(q => `**${n0(q.pat)}**`)] },
    ], source: 'Screener.in standalone quarterly results. Revenue swings with mark-to-market investment income (Q4FY26 ₹4,071 cr)' } },
    { p: `**Q1FY27 (June 2026).** APE (annualised new premium) rose ${Q1.apeYoY}% to ₹${n0(Q1.ape)} cr, lifted by a one-off jump in group protection (₹${n0(Q1.groupProtectionApe)} cr against ₹${n0(Q1.groupProtectionPrev)} cr); individual rated premium grew ${Q1.irpYoY}%. VNB rose ${Q1.vnbYoY}% to ₹${n0(Q1.vnb)} cr at a ${Q1.vnbMargin}% margin (${Q1.vnbMarginPrev}% a year earlier: lower-margin group business and a 1.1-point GST hit). Profit was ₹${n0(Q1.pat)} cr (+${Q1.patYoY}%), EV ₹${n0(evJun26)} cr (+${Q1.evYoY}%), solvency ${Q1.solvency}%. The total cost ratio rose to ${Q1.totalCostRatio}% from ${Q1.totalCostRatioPrev}% (GST, stamp duty, labour codes).` },
    { callout: '**So what:** P/E is the wrong yardstick (about ${n1(X.peNow)}x our FY27E EPS at the price; profit rose only 2% in FY26 while EV rose 15%). The market and every broker value SBI Life on embedded value, which grows each year by the value of new business plus the unwinding of the discount on business already written.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital and returns', kicker: 'Capital allocation', title: `Capital and returns: no debt, no new equity since listing, a ~20% operating return on EV and a small dividend`,
  blocks: [
    { p: `SBI Life funds its growth from its own profit: no borrowings, no capital raised since the 2017 listing (shares in issue moved from 100.0 to 100.3 crore through employee options only). It pays a small dividend (about 11% of EPS, roughly ₹2.7 a share in FY25 and FY26). The right return measure for a life insurer is the operating return on embedded value (RoEV): what new business and the in-force book add to EV in a year, as a % of opening EV.` },
    { exhibit: { type: 'table', title: 'How embedded value grew in FY26 (₹ crore)', head: ['Step', '₹ crore', 'What it is'], wide: [2], rows: [
      ['EV at 31-Mar-2025', n0(W.opening), ''], ['+ Value of new business', n0(W.vnb), 'Policies sold in FY26'], ['+ Unwinding', n0(W.unwind), 'Expected return on the in-force book'], ['+ Operating variances and assumption changes', n0(W.operatingVariance + W.assumptionChangeOperating), 'Experience better than assumed'],
      { hl: true, cells: ['**= EV operating profit**', `**${n0(W.evop)}**`, `**Operating RoEV ${W.opRoev}%**`] }, ['− Economic variances', n0(W.economicVariance), 'Markets and rates in FY26'], ['− Dividends, capital, ESOPs', n0(W.capitalDividendsEsop), ''], ['− GST and labour codes', n0(W.gstLabourCode), 'One-off regulatory hit'],
      { hl: true, cells: ['**EV at 31-Mar-2026**', `**${n0(W.closing)}**`, '+15.0%'] },
    ], source: 'SBI Life FY26 investor presentation (filed 22-Apr-2026), EV movement slide' } },
    { exhibit: { type: 'table', title: 'Returns and capital, FY21-FY26', head: ['', ...K.map(k => k.fy)], rows: [
      ['Operating RoEV', ...K.map(k => `${n1(k.opRoev)}%`)], ['Solvency ratio (minimum 150%)', ...K.map(k => `${k.solvency}%`)], ['Return on equity (reported)', ...FYS.slice(1).map((f, i) => `${n1(A.roe ? A.roe[A.labels.indexOf(f)] : 0)}%`)],
    ], source: 'SBI Life releases; Motilal Oswal (24-Jul-2026) table for FY21-FY25 operating RoEV and solvency; Screener.in' } },
    { callout: '**Verdict on capital allocation: good.** A 20%-ish operating return on EV with no new equity, solvency held at 190-215%, and a dividend small enough not to strain growth. The solvency ratio has drifted down from 215% (FY21) to 190-196% as growth used capital; it is comfortable, but it is not unlimited.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: `The balance sheet: ₹${n0(F6.aum)} cr of assets under management, ₹${n0(F6.netWorth)} cr of net worth, no debt (Mar-2026)`,
  blocks: [
    { exhibit: { type: 'table', title: 'SBI Life balance sheet, 31-Mar-2026 (₹ crore)', head: ['Item', '₹ crore', 'What it is'], wide: [2], rows: [
      ['Policy liabilities (non-linked)', n0(212510), 'Owed to holders of savings, protection and annuity policies; backed by ₹2,10,710 cr of policyholders\' investments'],
      ['Linked liabilities (incl. discontinued policies)', n0(242570 + 16380), 'Unit-linked funds; backed by ₹2,58,940 cr of assets held to cover them'], ['Funds for future appropriation', n0(1720), 'Undistributed surplus of participating policies'],
      ['Shareholders\' investments', n0(16710), 'Back net worth and solvency'], ['Net worth', n0(F6.netWorth), `₹${n0(F6.netWorth / sh)} a share`], ['Borrowings', '0', 'Zero-debt company'],
    ], source: 'SBI Life Q1FY27 investor presentation, balance-sheet slide (FY26 column; 24-Jul-2026)' } },
    { p: `Book value (₹${n0(F6.netWorth / sh)} a share at March 2026) understates what SBI Life is worth. Embedded value adds the present value of future profit on the policies already sold: ₹${n0(evJun26)} cr at 30-Jun-2026, ₹${n0(evJun26 / C.shares.crore)} a share, so the price of ₹${n0(price)} is ${X.n2(X.pevNow)} times EV and about ${n1(price / (Q1.netWorth / C.shares.crore))} times June net worth. Three-quarters of EV is the value of in-force business (Motilal Oswal: VIF 75% of EV in FY26).` },
    { callout: '**Market risk sits mostly with policyholders.** Unit-linked funds (about half of assets) belong to policyholders; for the rest, debt is 94% AAA and sovereign (Q1FY27). EV is still sensitive to rates and lapses: the company\'s own sensitivities show VNB down 4.4% for 10% more lapses and 9.6% if tax rose to 25%.' },
  ],
};

module.exports = { financials, capital, balance, RD };
Object.assign(module.exports, require('./SBILIFE.statements'));

if (require.main === module) {
  const B = require('./SBILIFE.research'), { ownershipBase, statements } = module.exports;
  const report = { symbol: 'SBILIFE', listing: 'NSE: SBILIFE · BSE: 540719', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Financials & Insurance', cover: B.cover, sections: B.sections({ financials, capital, balance, ownershipBase, statements }), statementNotes: B.statementNotes };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${B.rating}`);
}
