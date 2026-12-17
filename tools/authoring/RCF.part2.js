// RCF report, part B-2: the story in charts, business, history.
const X = require('./RCF.ctx');
const { F, V, C, SC, A, SA, SQ, QL, FYS, A26, A25, Q1, BS, n0, n1, price, SRC, FM, fwdPe, peMult, epsSep28, b, ix, netDebtExTfl26, mcap, ttmEps } = X;

const fwdChart = fwdPe.filter(x => x[0] >= '2018-04-01');
const r = v => Math.round(v);
const ammX = ['Aug-25', 'Oct-25', 'Dec-25', 'Mar-26', 'Apr-26', 'May-26', 'Jun-26', 'End-Jul-26'];
const ammV = [330, 430, 528, 545, 707, 801, 777, 600];
const pending = 1494 + 1308 + 865 + 1068;

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Where the profit comes from: chemicals swing, fertilisers earn little', unit: 'Segment result, EBIT (₹ crore)', x: FYS, series: [{ name: 'Industrial chemicals', values: SA.map(a => r(a.icEbit)), fmt: 'num' }, { name: 'Fertilisers', values: SA.map(a => r(a.fertEbit)), fmt: 'num' }, { name: 'Trading', values: SA.map(a => r(a.tradEbit)), fmt: 'num' }], labels: 'none', source: SRC },
      { type: 'column', title: 'Chemicals result by quarter: ₹300 cr in Q1FY27, ₹42-115 cr before', unit: 'Industrial chemicals segment result (₹ crore)', x: QL, series: [{ name: 'Industrial chemicals EBIT', values: SQ.map(q => r(q.icEbit)), fmt: 'num' }], labels: 'all', source: SRC },
    ] },
    { pair: [
      { type: 'column', title: 'Ammonia: US$330 a tonne to US$800 and back to ~US$600', unit: 'Ammonia, Middle East FOB (US$ a tonne)', x: ammX, series: [{ name: 'Ammonia', values: ammV, fmt: 'num' }], labels: 'all', source: 'Deepak Fertilisers Q1FY27 presentation and call (Aug-2026), as recorded in GAM Research\'s fact base; approximate monthly levels' },
      { type: 'column', title: 'Fertiliser result by quarter: a loss in Q1FY27 after the norm cut', unit: 'Fertiliser segment result (₹ crore)', x: QL, series: [{ name: 'Fertilisers EBIT', values: SQ.map(q => r(q.fertEbit)), fmt: 'num' }], labels: 'all', source: SRC },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹17.5 at the FY23 peak; ₹3.6-4.0 after this spike', unit: 'EPS (₹)', x: 'fin.labels', from: 'FY20', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Company, GAM Research estimates (FY27-29E)' },
      { type: 'hbar', title: `₹${n0(pending)} cr of bills ahead vs a ₹${n0(mcap)} cr market value`, unit: '₹ crore', x: ['Thal NPK plant (due Mar-2027)', 'Thal ammonia revamp (due Jun-2029)', 'Talcher equity still to pay', 'Phosphoric acid plant (not yet approved)', 'Net debt, Mar-2026', 'Market value, 30-Sep-2026'], series: [{ name: '₹ crore', values: [1494, 1308, 1068, 865, r(netDebtExTfl26), r(mcap)], fmt: 'num' }], labels: 'all', highlight: 'Market value, 30-Sep-2026', source: 'Annual Report FY26 (project costs incl. taxes; part of the NPK cost is already spent), audited FY26 balance sheet' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(X.fwdNow)}x on FY28E against a ${n1(FM.median)}x ex-trough median`, unit: 'Price ÷ next full-year EPS (x)', x: fwdChart.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 2, min: 0, lines: [{ v: peMult, text: `Our multiple: ${peMult}x` }], source: 'Screener.in prices; reported EPS and GAM estimates' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} target vs the price', unit: '₹ per share', x: ['Bull case', 'Share price (30-Sep-26)', 'Book value per share (Mar-26)', 'GAM target', 'Bear case'], series: [{ name: '₹/share', values: [SC.bull.tp, price, r(X.bvps26), V.tp, SC.bear.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM target', source: 'GAM Research' },
    ] },
  ],
};

// ---------------------------------------------------------------- Business
const business = {
  id: 'business', nav: 'What RCF does', kicker: 'The business', title: 'A government urea maker with a small chemicals business that earns the profit',
  blocks: [
    { p: `Rashtriya Chemicals and Fertilizers is a central-government company (the President of India holds 75%) with two gas-based complexes in Maharashtra. **Thal** (Raigad) makes ammonia, urea and most of the industrial chemicals, and is building an NPK plant. **Trombay** (Mumbai) makes ammonia, urea, the complex fertiliser Suphala 15:15:15, nitric acid and ammonium nitrate. In FY26 RCF made ${A26.ureaProdLmt} lakh tonnes of urea and ${A26.suphalaProdLmt} lakh tonnes of Suphala, and sold ${A26.fertSalesLmt} lakh tonnes of fertiliser in all, of which ${A26.tradedSalesLmt} lakh tonnes were imported products it trades (DAP, MOP, TSP, NPK). It also imports urea for the Government as a State Trading Enterprise, which passes through the balance sheet, not the profit. It has 1,424 permanent employees and sells mainly in about ten states of western, central and southern India under the Ujjwala (urea) and Suphala brands.` },
    { exhibit: { type: 'table', title: 'The three segments in FY26 (₹ crore)', head: ['Segment', 'What it is', 'Revenue', 'Segment result (EBIT)', 'Margin', 'How prices are set'], wide: [1, 5], rows: [
      ['**Fertilisers**', 'Own urea (Thal, Trombay) and Suphala', n0(A26.fertRev), n0(A26.fertEbit), `${n1(A26.fertMargin)}%`, 'Urea: farm price fixed; the Government pays the gap to a normative cost (gas passed through, energy at a plant norm, fixed costs at old rates). Suphala: per-kg nutrient subsidy, company sets the price'],
      ['**Industrial chemicals**', 'Ammonia, nitric acid, ammonium nitrate, methylamines, ammonium bicarbonate, argon and others', n0(A26.icRev), n0(A26.icEbit), `${n1(A26.icMargin)}%`, 'Market prices, set by imports; gas for chemicals is not a pass-through'],
      ['**Trading**', 'Imported DAP, MOP, TSP, NPK sold through RCF\'s dealers', n0(A26.tradRev), n0(A26.tradEbit), `${n1(A26.tradMargin)}%`, 'Nutrient subsidy plus special compensation on DAP/TSP; margin depends on import prices'],
      { hl: true, cells: ['**Total**', '', n0(A26.consRev), n0(A26.segEbit), `${n1(A26.segEbit / A26.consRev * 100)}%`, `Chemicals capital employed ₹${n0(A26.icCapEmp)} cr (${Math.round(A26.icRoce)}% pre-tax return); fertilisers ₹${n0(A26.fertCapEmp)} cr (${n1(A26.fertEbit / A26.fertCapEmp * 100)}%)`] },
    ], source: 'Audited FY26 results (segment table), Annual Report FY26. Total revenue includes ₹15 cr of other unallocated revenue' } },
    { pair: [
      { type: 'stacked', title: 'Revenue: fertilisers and trading are 93%', unit: 'Revenue (₹ crore)', x: FYS, series: [{ name: 'Fertilisers', values: SA.map(a => r(a.fertRev)), fmt: 'num' }, { name: 'Trading', values: SA.map(a => r(a.tradRev)), fmt: 'num' }, { name: 'Industrial chemicals', values: SA.map(a => r(a.icRev)), fmt: 'num' }], labels: 'none', source: SRC },
      { type: 'line', title: 'Segment margins: chemicals 12-27%, fertilisers 1-5%', unit: 'Segment result (% of revenue)', x: FYS, series: [{ name: 'Industrial chemicals', values: SA.map(a => a.icMargin), fmt: 'pct' }, { name: 'Fertilisers', values: SA.map(a => a.fertMargin), fmt: 'pct' }, { name: 'Trading', values: SA.map(a => a.tradMargin), fmt: 'pct' }], labels: 'last', min: -10, max: 30, source: SRC },
    ] },
    { callout: `**So what:** industrial chemicals were ${n1(A26.icRev / A26.consRev * 100)}% of FY26 revenue and ${n1(A26.icShareOfSeg)}% of segment profit (50-65% in FY22-25). They earn that on ₹${n0(A26.icCapEmp)} cr of capital because the ammonia plants are shared with urea. The fertiliser business ties up ₹${n0(A26.fertCapEmp)} cr and earned ${n1(A26.fertEbit / A26.fertCapEmp * 100)}% on it in a good year. RCF's value is therefore a call on (1) chemical prices, which it does not control, and (2) how the Government sets urea norms, which it controls even less.` },
  ],
};

// ---------------------------------------------------------------- History
const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: three government share sales, two chemical booms, one clean-up of subsidy arrears',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['1978', 'Formed on 6 March 1978 when the Government reorganised Fertilizer Corporation of India; the Trombay works came to RCF', 'Old plants: building records "date back to more than 45 years" and the plants "need significant investment for upkeep and upgradation" (Q1FY27 notes; Annual Report FY26)'],
      ['2013', 'Government sold 12.5% through an offer for sale at a floor price of ₹45 (~₹310 cr)', 'Government stake 92.5% → 80%'],
      ['2015', 'New Urea Policy and gas pooling (1-Jun-2015); Talcher Fertilizers joint venture formed', 'Gas became a pass-through for urea; energy norms tightened in steps since'],
      ['Jun-2017', 'Government sold 5% through an offer for sale', 'Stake 75%, unchanged since'],
      ['Jan-2021', 'The disinvestment department invited bankers for a sale of up to 10%', 'No sale followed; at 75% the Government is not required to sell'],
      ['FY21', 'Subsidy arrears cleared under the ₹65,000 cr Aatmanirbhar Bharat 3.0 package', `Cash from operations ₹${n0(A.cfo[ix('FY21')])} cr; borrowings fell from ₹${n0(A.borrowings[ix('FY20')])} cr to ₹${n0(A.borrowings[ix('FY21')])} cr`],
      ['FY22-23', 'Chemical and fertiliser prices spiked after COVID and the Russia-Ukraine war', 'FY23: chemicals result ₹885 cr, EPS ₹17.5; trading lost ₹172 cr'],
      ['FY24-25', 'Prices normalised', `EPS ₹${n1(A.eps[ix('FY24')])} and ₹${n1(A.eps[ix('FY25')])}; the stock still reached ₹228 in July 2024 in the re-rating of government companies`],
      ['Oct-2024', '₹1,494 cr Thal NPK plant ordered from Larsen & Toubro', 'Capex ₹827 cr (FY25) and ₹1,076 cr (FY26)'],
      ['Dec-2025 to Feb-2026', 'Bombay High Court order in a gas-turbine contract dispute (RCF refunded ₹218 cr with interest and has appealed); CMD S. C. Mudgerikar left; new CMD from 13-Feb-2026', '~₹32 cr one-off interest in FY26'],
      ['Mar-2026 onwards', 'West Asia conflict: gas and ammonia prices spike; gas supply cut at times', `FY26 EPS ₹${n1(A.eps[b])}; Q1FY27 chemicals result ₹300 cr`],
      ['30-Jul-2026', 'Thal urea energy norm cut from 6.200 to 5.984 Gcal a tonne, backdated to 1-Apr-2025', '₹171.54 cr charge in Q1FY27 (₹132.52 cr of it for FY26)'],
    ], source: 'Annual Report FY26, results filings, ICRA (17-Jul-2026), Business Standard (2013, 2017, 2021)' } },
    { callout: `**Corporate actions:** no bonus, split, buyback or fresh equity in the last decade; the share count is 55.17 crore. The only changes in ownership were the Government's sales in 2013 and 2017. Dividends follow the Government's 30%-of-profit guideline: ₹2.98 (FY21), ₹3.85 (FY22), ₹5.30 (FY23), ₹1.24 (FY24), ₹1.32 (FY25) and ₹2.34 (FY26), a ${n1(2.34 / price * 100)}% yield at ₹${n0(price)}.` },
  ],
};

module.exports = { narrative, business, history };
