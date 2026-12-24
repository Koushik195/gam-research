// Authoring source for the Max Financial Services initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Basis: consolidated (Axis Max Life ~80% subsidiary); profit after minorities, FY15-FY16 dropped (MFSL.patch.js).
// Part A (this file): chapters on reported financials. Part B: MFSL.research.js. Usage: node tools/authoring/MFSL.js
const X = require('./MFSL.ctx');
const { fs, path, RD, C, A, SA, SQ, n0, n1, sh, price, ps, EV, evJun26, sNow, now } = X;
const F6 = C.fy26, K = C.annualKpis, FYS = SA.map(a => a.fy), Q1 = C.q1fy27;
const SRC = 'Screener.in (consolidated, profit after minorities); MFSL results filings; GAM Research';
const evMar = EV.filter(([d]) => d.endsWith('-03-31') && d >= '2021-03-31');
const aevPs = Math.round(sNow * evJun26 / sh);

const financials = {
  id: 'trajectory', nav: 'Income and profit', kicker: 'Financials', title: 'Reported profit is small and noisy; the value is in embedded value, which has compounded at about 18% a year',
  blocks: [
    { p: `MFSL\'s consolidated accounts are Axis Max Life\'s accounts plus a small holding company. Revenue (₹${n0(SA.at(-1).revenue)} cr in FY26) is premiums plus investment income; almost all of it goes back out as claims, maturities and additions to policy reserves. What is left, profit attributable to MFSL, was ₹${n0(F6.patOwners)} cr in FY26 (EPS ₹${n1(F6.patOwners / sh)}), down from ₹327 cr in FY25: the loss of GST input-tax credit, new labour codes and the cost of writing more new business all hit the year. A life insurer books its costs when it sells a policy and its profit over the following decades, so faster growth depresses reported profit.` },
    { pair: [
      { type: 'column', title: 'Profit attributable to MFSL: ₹84 cr in FY26', unit: '₹ crore', x: FYS, series: [{ name: 'Net profit after minorities', values: SA.map(a => Math.round(a.pat)), fmt: 'num' }], labels: 'all', source: SRC },
      { type: 'column', title: 'Axis Max Life\'s embedded value: ₹11,834 cr to ₹28,871 cr in five years', unit: 'EV at 31 March (₹ crore)', x: evMar.map(([d]) => 'Mar-' + d.slice(2, 4)), series: [{ name: 'EV', values: evMar.map(([, v]) => v), fmt: 'num' }], labels: 'all', source: 'MFSL investor presentations (market-consistent EV, after dividends; Mar-25 and Mar-26 include Axis\'s ₹1,612 cr capital)' },
    ] },
    { pair: [
      { type: 'column', title: 'New-business value (VNB) has doubled since FY21', unit: 'VNB (₹ crore)', x: K.map(k => k.fy), series: [{ name: 'VNB', values: K.map(k => k.vnb), fmt: 'num' }], labels: 'all', source: 'MFSL investor presentations FY20-FY26' },
      { type: 'line', title: 'But the margin peaked in FY23', unit: 'VNB margin (% of APE)', x: K.map(k => k.fy), series: [{ name: 'VNB margin', values: K.map(k => k.vnbMargin), fmt: 'pct' }], labels: 'all', min: 15, max: 35, source: 'MFSL investor presentations; margin after cost overruns' },
    ] },
    { exhibit: { type: 'table', title: 'Quarterly results (₹ crore, consolidated, as filed)', head: ['', ...SQ.map(q => q.q)], rows: [
      ['Revenue', ...SQ.map(q => n0(q.revenue))], ['Operating profit', ...SQ.map(q => n0(q.opProfit))], ['Interest (sub-debt)', ...SQ.map(q => n0(q.interest))], ['Profit before tax', ...SQ.map(q => n0(q.pbt))], { hl: true, cells: ['**Net profit (after minorities)**', ...SQ.map(q => `**${n0(q.pat)}**`)] },
    ], source: 'Screener.in consolidated quarterly results; net profit = profit for EPS (MFSL.patch.js)' } },
    { p: `**Q1FY27 (June 2026).** Axis Max Life\'s APE (annualised new premium) rose 15% to ₹${n0(1922)} cr and VNB 33% to ₹446 cr, a 23.2% margin (20.1% a year earlier). The company says about 70% of the margin gain came from the yield curve, which may reverse in Q2. EV reached ₹${n0(evJun26)} cr (+15% on a year), solvency 198%. MFSL\'s consolidated profit was ₹118 cr before minorities, ₹96 cr after.` },
    { callout: '**So what:** do not value MFSL on its profit (P/E above 500x on FY26). The market and every broker value the insurer on its embedded value: what its existing policies and capital are worth today. Embedded value grows each year by roughly the value of new business written plus the unwinding of the discount on existing business.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Where the capital goes', kicker: 'Capital allocation', title: 'Where the capital goes: no dividends, Axis buys in, MFSL is slowly diluted',
  blocks: [
    { p: 'MFSL has no business of its own to fund. Its cash comes from rare sales of Axis Max Life shares and an occasional dividend from the insurer (₹14 cr in FY26); it pays no dividend itself. Axis Max Life funds its growth from its own profit, subordinated debt and new equity, and since 2024 that new equity has come from Axis Bank, which lowers MFSL\'s share.' },
    { exhibit: { type: 'table', title: 'The capital moves since 2020', head: ['When', 'Move', 'Amount (₹ cr)', 'MFSL stake after'], wide: [1], rows: [
      ['Dec-2020', 'Mitsui Sumitomo swaps its Max Life shares for 7.55 crore new MFSL shares at ₹565', '—', 'MSI owns 21.9% of MFSL'],
      ['Mar/Apr-2021', 'Axis Bank, Axis Capital and Axis Securities buy 12% of Max Life from MFSL at ₹31.5-32.1 a share', '736', '81.83%'],
      ['Nov-2022', 'MFSL buys Mitsui Sumitomo\'s last 5.17% at ₹85 a share', '843', '87.0%'],
      ['Apr-2024', 'Axis Bank subscribes for new Axis Max Life shares at ~₹113', '1,612', '80.98%'],
      ['Q1FY27', 'Axis Bank subscribes again at ₹151.90 (approved 10-May-2026)', '381', '80.01%'],
      ['May-2026', 'MFSL shareholders approve raising up to ₹1,600 cr (QIP), valid to May-2027', 'Not used', '—'],
    ], source: 'MFSL results filings FY21-FY26 and investor presentations (Q1FY22, Q3FY23, Q1FY25, Q1FY27); FY26 results notes 5-8' } },
    { callout: '**Verdict on capital allocation: neutral for minorities.** The 2021 sale to Axis was at ₹32 a share, far below the ₹85 MFSL paid MSI 19 months later and the ₹113 and ₹152 Axis paid in 2024 and 2026. Since then Axis has bought in at a fair-value price set by a DCF. MFSL\'s share has fallen 7 points in two years, and Axis says it would like 30%.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: `The balance sheet: a debt-free holdco on top of an insurer with ₹${n0(202621)} cr of assets under management (Jun-2026)`,
  blocks: [
    { exhibit: { type: 'table', title: 'MFSL consolidated balance sheet, 31-Mar-2026 (₹ crore)', head: ['Item', '₹ crore', 'What it is'], wide: [2], rows: [
      ['Policyholders\' funds', n0(F6.policyholdersFund), 'What Axis Max Life owes its policyholders; matched by investments'], ['Debt securities', n0(F6.debtSecurities), 'Axis Max Life\'s subordinated debt; MFSL itself owes nothing'],
      ['Equity attributable to MFSL', n0(F6.equityOwners), `₹${n0(F6.equityOwners / sh)} a share`], ['Non-controlling interest (Axis)', n0(F6.nciEquity), 'Axis\'s share of Axis Max Life\'s book'],
    ], source: 'MFSL FY26 consolidated results (12-May-2026), balance sheet' } },
    { p: `Book value (₹${n0(F6.equityOwners / sh)} a share) understates what MFSL owns. Embedded value adds the present value of future profit on the policies already sold. MFSL\'s 80.01% of the ₹${n0(evJun26)} cr EV at 30-Jun-2026 is ₹${n0(aevPs)} a share, so the share price of ₹${n0(price)} is ${n1(price / aevPs)} times attributable EV.` },
    { callout: '**Solvency is not the issue; capital is a watch item.** Axis Max Life\'s solvency ratio was 198% at June 2026 against a regulatory minimum of 150% and an internal comfort level of about 180%. Management said it could stay above that for two or three quarters without new equity; the QIP approval and Axis\'s wish to reach 30% are the likely sources. Risk-based capital rules (expected) and Ind AS 117 (from April 2027) could change the numbers.' },
  ],
};

module.exports = { financials, capital, balance, RD };
Object.assign(module.exports, require('./MFSL.statements'));

if (require.main === module) {
  const B = require('./MFSL.research'), { ownershipBase, statements } = module.exports;
  const report = { symbol: 'MFSL', listing: 'NSE: MFSL · BSE: 500271', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Financials & Holding companies', cover: B.cover, sections: B.sections({ financials, capital, balance, ownershipBase, statements }), statementNotes: B.statementNotes };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${B.rating}`);
}
