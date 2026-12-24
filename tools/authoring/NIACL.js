// Authoring source for The New India Assurance Company initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Basis: standalone, Indian GAAP; net worth excludes the fair value change account (NIACL.patch.js). Part A (this file): chapters on
// reported financials + the writer. Part B: NIACL.research.js (merges part2-part6). Usage: node tools/authoring/NIACL.js
const X = require('./NIACL.ctx');
const { fs, path, RD, C, A, F, K, K6, K5, Q1, BH, Q, n0, n1, n2, price, sh, nwJun26, fvJun26, bvJun26, adjJun26, SRC } = X;
const FYK = K.map(k => k.fy);
const mar = BH.filter(r => r.date.endsWith('-03-31'));

const financials = {
  id: 'trajectory', nav: 'Underwriting and profit', kicker: 'Financials', title: 'Every rupee of profit comes from the investment book: underwriting has lost ₹6,000-9,000 cr a year',
  blocks: [
    { p: `New India earns money two ways. It writes insurance (₹${n0(K6.gwp)} cr of gross premium in FY26) and it invests the premiums it holds until claims are paid. The first business loses money every year: in FY26 claims took ${n1(K6.lossRatio)}% of earned premium and commissions and expenses another ${n1(K6.expenseRatio)}% of written premium, a combined ratio of ${n1(K6.combinedRatio)}% (116.7% without the ₹3,525 cr wage and pension revision). The underwriting loss was ₹${n0(-K6.uwResult)} cr. Investment income of ₹${n0(K6.investmentIncome)} cr, of which ₹${n0(K6.capitalGains)} cr was gains from selling shares, turned that into a profit before tax of ₹${n0(K6.pbt)} cr.` },
    { pair: [
      { type: 'stacked', title: 'Profit = investment income minus the underwriting loss', unit: '₹ crore', x: [...FYK, 'Q1FY27'], series: [{ name: 'Interest, dividends, rent', values: [...K.map(k => k.interestDivRent), Q1.interestDivRent], fmt: 'num' }, { name: 'Realised capital gains', values: [...K.map(k => k.capitalGains), Q1.capitalGains], fmt: 'num' }, { name: 'Underwriting result', values: [...K.map(k => k.uwResult), Q1.uwResult], fmt: 'num', color: '#b4232a' }], labels: 'all', source: `${SRC.fy26}; FY25 deck; ${SRC.q1}` },
      { type: 'column', title: 'Profit before tax: ₹1,000-1,450 cr a year, then a Q1FY27 loss', unit: '₹ crore', x: [...FYK, 'Q1FY26', 'Q1FY27'], series: [{ name: 'PBT', values: [...K.map(k => k.pbt), Q1.q1fy26.pbt, Q1.pbt], fmt: 'num' }], labels: 'all', source: `${SRC.fy26}; ${SRC.q1}` },
    ] },
    { pair: [
      { type: 'line', title: 'The combined ratio has stayed at 117-122% for three years', unit: 'Combined ratio (%)', x: [...FYK, 'Q1FY26', 'Q1FY27'], series: [{ name: 'Combined ratio', values: [...K.map(k => k.combinedRatio), Q1.q1fy26.combinedRatio, Q1.combinedRatio], fmt: 'pct' }], labels: 'all', min: 100, max: 126, lines: [{ v: 100, text: 'Break-even underwriting' }], source: 'Company presentations' },
      { type: 'column', title: 'Realised gains: ₹2,800-5,500 cr a year, sold out of the unrealised-gains reserve', unit: '₹ crore', x: FYK, series: [{ name: 'Capital gains', values: K.map(k => k.capitalGains), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
    ] },
    { exhibit: { type: 'table', title: 'Q1FY27 against Q1FY26 (₹ crore, standalone)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Gross written premium', n0(Q1.q1fy26.gwp), n0(Q1.gwp), `+${n1(Q1.gwpGrowth)}%`], ['Net earned premium', n0(Q1.q1fy26.nep), n0(Q1.nep), `+${n1((Q1.nep / Q1.q1fy26.nep - 1) * 100)}%`],
      ['Claims ratio (%)', n1(Q1.q1fy26.lossRatio), n1(Q1.lossRatio), `+${n1(Q1.lossRatio - Q1.q1fy26.lossRatio)} pts`], ['Combined ratio (%)', n1(Q1.q1fy26.combinedRatio), n1(Q1.combinedRatio), `+${n1(Q1.combinedRatio - Q1.q1fy26.combinedRatio)} pts`],
      ['Underwriting result', n0(Q1.q1fy26.uwResult), n0(Q1.uwResult), `₹${n0(Q1.uwResult - Q1.q1fy26.uwResult)} cr`], ['Investment income', n0(Q1.q1fy26.investmentIncome), n0(Q1.investmentIncome), `${n1((Q1.investmentIncome / Q1.q1fy26.investmentIncome - 1) * 100)}%`],
      { hl: true, cells: ['**Net profit**', `**${n0(Q1.q1fy26.pat)}**`, `**${n0(Q1.pat)}**`, '**Loss**'] },
    ], source: SRC.q1 } },
    { p: `**Q1FY27 was a loss of ₹${n0(-Q1.pat)} cr.** Premium grew ${n1(Q1.gwpGrowth)}% against ${n1(Q1.industryGrowth)}% for the industry: fire premium fell 13% as property rates collapsed (industry property premium −27.8%, says the chairperson), and crop was nil. Claims rose faster than premium: motor third-party (TP) claims took 122% of earned premium (105% a year earlier) and motor own-damage 119%. Investment income fell 6% as realised gains dropped to ₹${n0(Q1.capitalGains)} cr.` },
    { callout: '**So what:** New India\'s profit is investment income less an underwriting loss that is almost as large. A two-point swing in the combined ratio moves pre-tax profit by about ₹800 cr, two-thirds of a normal year\'s profit, and realised gains depend on the stock market. That is why the market values it on book value, not earnings.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet and investments', kicker: 'Balance sheet', title: `The balance sheet: ₹${n0(Q1.aumMarket)} cr of investments, ₹${n0(nwJun26)} cr of net worth and ₹${n0(fvJun26)} cr of unrealised gains on top`,
  blocks: [
    { pair: [
      { type: 'column', title: 'Net worth has grown about 4.5% a year since FY21', unit: 'Net worth at 31 March, ₹ crore (excl. FVCA)', x: mar.map(r => `FY${r.date.slice(2, 4)}`), series: [{ name: 'Net worth', values: mar.map(r => Math.round(r.netWorth)), fmt: 'num' }], labels: 'all', source: 'Audited standalone balance sheets (annual reports FY21, FY22, FY24, FY26)' },
      { type: 'column', title: 'Unrealised gains (FVCA) swing with the market: ₹23,569 cr to ₹13,878 cr in two years', unit: 'Fair value change account at 31 March, ₹ crore', x: mar.map(r => `FY${r.date.slice(2, 4)}`), series: [{ name: 'FVCA', values: mar.map(r => Math.round(r.fvcaSh + r.fvcaPh)), fmt: 'num' }], labels: 'all', source: 'Audited standalone balance sheets; Jun-26: ₹16,054 cr (Q1FY27 deck)' },
    ] },
    { exhibit: { type: 'table', title: 'What stands behind each share (₹ per share, 30-Jun-2026)', head: ['Item', '₹ crore', '₹ / share', 'What it is'], wide: [3], rows: [
      ['Net worth (book value)', n0(nwJun26), n1(bvJun26), 'Share capital + reserves; the base of our P/B'],
      ['Fair value change account (FVCA), total', n0(fvJun26), n1(fvJun26 / sh), 'Unrealised gains on equity and fund holdings, not yet in reserves; part belongs to policyholders\' funds'],
      ['FVCA after tax at 25.17%', n0(fvJun26 * (1 - X.MU.TAX)), n1(fvJun26 * (1 - X.MU.TAX) / sh), 'What brokers who add unrealised gains would count'],
      { hl: true, cells: ['**Adjusted book**', `**${n0(nwJun26 + fvJun26 * (1 - X.MU.TAX))}**`, `**${n1(adjJun26)}**`, `Share price ₹${n0(price)} = ${n2(price / bvJun26)}x book, ${n2(price / adjJun26)}x adjusted book`] },
      ['Technical reserves', n0(Q1.technicalReserve), '—', 'Unearned premium and claim reserves: policyholders\' money, a liability'],
      ['Investment assets at market value', n0(Q1.aumMarket), '—', 'Backs the reserves and the net worth'],
    ], source: `${SRC.q1} (slide 8); GAM Research` } },
    { callout: `**Solvency is comfortable but not spare.** The solvency ratio was ${n2(K6.solvency)}x at Mar-26 (${n2(K5.solvency)}x a year earlier) and ${n2(Q1.solvency)}x at Jun-26, against IRDAI's minimum of 1.5x: available margin ₹${n0(C.solvencyDetail.fy26.available)} cr against ₹${n0(C.solvencyDetail.fy26.required)} cr required. There is no debt. The company does not need capital, but it cannot grow much faster than its profit without the ratio falling.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Dividends and capital', kicker: 'Capital allocation', title: 'Capital allocation: small dividends, no buybacks, and gains booked when the owner needs cash for wages',
  blocks: [
    { exhibit: { type: 'column', title: 'Dividend per share has fallen for two years', unit: '₹ per share (for the year)', x: C.dividends.map(d => d[0]), series: [{ name: 'DPS', values: C.dividends.map(d => d[1]), fmt: 'd2' }], labels: 'all', source: `${SRC.ar} (unclaimed-dividend table, AGM notice)` } },
    { p: `New India paid ₹1.50 a share for FY26 (₹${n0(1.5 * sh)} cr, ${n1(1.5 * sh / K6.pat * 100)}% of profit), after ₹1.80 for FY25 and ₹2.06 for FY24. At ₹${n0(price)} the yield is ${n1(1.5 / price * 100)}%. There is no buyback and no capital raise; the share count has not changed since the 2018-19 bonus issue. In FY26 the company realised ₹5,477 cr of equity gains, partly, management said on the call, to support the wage-revision payments.` },
    { callout: '**Verdict: neutral to weak.** Capital stays in the company, where it earns about 5% on book, below an 11.9% cost of equity. The dividend is small. Selling gains to fund wage arrears converts unrealised value into a one-time profit rather than building earning power.' },
  ],
};

module.exports = { financials, balance, capital, RD };
Object.assign(module.exports, require('./NIACL.statements'));

if (require.main === module) {
  const P = require('./NIACL.research'), { ownershipBase, statements } = module.exports;
  const report = { symbol: 'NIACL', listing: 'NSE: NIACL · BSE: 540769', date: '30 September 2026', rating: P.rating, analysts: 'GAM Research — Financials (Insurance)', cover: P.cover, sections: P.sections({ financials, balance, capital, ownershipBase, statements }), statementNotes: P.statementNotes };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${P.rating}`);
}
