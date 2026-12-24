// Groww report, part 2: business, history, industry, what drives volumes. As of 30-Sep-2026.
const X = require('./GROWW.ctx');
const { C, D, n0, n1, SA, SQ, Q1, FY26, P } = X;
const R = C.regulation, IN = D.industry;

const business = {
  id: 'business', nav: 'The business', kicker: 'Business', title: 'India\'s largest broker by active clients: one app for funds, stocks, options, margin loans and credit',
  blocks: [
    { p: `Groww began in 2016 as a mutual-fund app and now runs a full retail investing platform. Clients pay a flat fee per executed order (₹20 or less), so broking revenue follows **orders**: ${n0(Q1.ordersMn)} mn in Q1FY27 at ~₹${n1(Q1.revPerOrder)} each, ₹${n0(Q1.brokingCr)} cr of broking. Most of it is **equity derivatives** (${Q1.mix.eqDeriv}% of Q1FY27 total income), then stocks (${Q1.mix.stocks}%) and commodity derivatives (${Q1.mix.commodity}%, launched in FY26). The second engine is **interest**: the margin trading facility (MTF) lends clients part of the price of approved stocks at a fixed ${P.mtfYield}% (book ₹${n0(P.mtfBookQ1Cr)} cr at Jun-2026); "float" is interest on client money placed with the exchanges (${Q1.mix.float}%); Groww Creditserv lends personal loans and loans against securities (${Q1.mix.plLas}%). Mutual funds are distributed free (direct plans), so they earn nothing directly but bring clients in: Groww's share of SIP inflows was ${P.sipShareQ1}% in Q1FY27. The rest is the AMC (Groww Mutual Fund), Fisdom (wealth, bought Oct-2025) and other fees.` },
    { exhibit: { type: 'table', title: 'Groww in numbers (Q1FY27 unless stated)', head: ['Item', 'Value', 'Source'], wide: [0], rows: [
      ['Users', `${P.transactingUsersMn} mn transacting, ${P.activeUsersMn} mn active; customer assets ~₹${n1(P.customerAssetsCr / 100000)} lakh cr; net inflows ~₹${n0(P.q1NetInflowsCr)} cr in Q1`, 'Q1FY27 letter'],
      ['NSE active clients, June 2026', `${n1(P.nseActiveJun26Cr * 100)} lakh, ${P.nseShareJun26}% (Zerodha ${P.zerodhaShareJun26}%, Angel One ${P.angelShareJun26}%)`, 'NSE data via Entrackr (9-Jul-2026)'],
      ['Share of retail options premium turnover', `${P.fnoShareQ1}% (${P.fnoShareQ1Prev}% a year earlier)`, 'Q1FY27 letter'],
      ['Share of retail stocks turnover', `${P.stocksShareQ1}% (${P.stocksShareQ1Prev}% a year earlier)`, 'Q1FY27 letter'],
      ['MTF book', `₹${n0(P.mtfBookQ1Cr)} cr (₹${n0(P.mtfBookQ1PrevCr)} cr a year earlier); ${P.mtfShareQ1}% industry share; rate ${P.mtfYield}%`, 'Q1FY27 letter and call'],
      ['SIP inflows', `₹${n0(P.sipInflowQ1Cr)} cr, ${P.sipShareQ1}% of the industry (${P.sipShareQ1Prev}% a year earlier)`, 'Q1FY27 letter'],
      ['Groww AMC', `AUM ₹${n0(P.amcAumQ1Cr)} cr (₹${n0(P.amcAumQ1PrevCr)} cr a year earlier); loss ₹${n1(P.amcLossQ1Cr)} cr in Q1`, 'Q1FY27 letter; MOSL'],
      ['Fisdom', `Bought for ₹${n0(P.fisdomCostCr)} cr (goodwill ₹${n0(P.fisdomGoodwillCr)} cr); loss ₹${n1(P.fisdomLossQ1Cr)} cr in Q1`, 'AR FY26; MOSL'],
    ], source: 'Company filings and NSE data as shown' } },
    { pair: [
      { type: 'column', title: 'Derivatives are about half of income', unit: 'Equity derivatives share of total income (%)', x: SQ.map(q => q.q), series: [{ name: 'Share', values: SQ.map(q => q.eqDerivPct), fmt: 'n1' }], labels: 'all', min: 0, source: 'Shareholders\' letters' },
      { type: 'hbar', title: 'NSE active clients, June 2026', unit: 'Share of NSE active clients (%)', x: IN.nseJun26.map(r => r[0]), series: [{ name: 'Share', values: IN.nseJun26.map(r => r[2]), fmt: 'n1' }], labels: 'all', highlight: 'Groww', source: 'NSE data via Entrackr (9-Jul-2026)' },
    ] },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'From a mutual-fund app in 2016 to India\'s largest broker in a decade; listed Nov-2025',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(h => [h[0], h[1], C.sources[h[2]] ? C.sources[h[2]].what : h[2]]), source: 'Company filings and press as shown' } },
    { callout: `**Why the history matters for the valuation.** Groww has traded for only ${n1((new Date(X.ASOF) - new Date(X.LIST)) / 30.44 / 864e5)} months. It listed at ₹100, closed day one at ₹${n0(X.listPop.day1)} and reached ₹${n0(X.listPop.peak)} on ${X.shortDate(X.listPop.peakDate)}; the first weeks reflect the listing, not a settled view. The venture funds' lock-in ended on 12-May-2026, when they sold ₹5,326 cr of shares. That is why our own-history window starts on 12-May-2026 and why the windows since listing and since January are shown as sensitivities. FY24's loss (the US-to-India move) is before any forward year we use and is not a trough under the house rule.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Retail broking: four discount brokers hold most active clients, and SEBI sets the pace',
  blocks: [
    { p: `Indian retail broking is concentrated in app-based discount brokers: Groww, Zerodha, Angel One and Upstox are the large names; bank-owned brokers and full-service houses serve older and richer clients at higher fees. In June 2026 NSE counted ${n1(IN.industryJun26Cr)} cr active clients; Groww had ${n1(IN.nseJun26[0][1] * 100)} lakh of them. Brokers compete on price (₹20 or less per order; free delivery at some), on the app and on product range. Income depends on how often clients trade, and index options are where they trade most. That makes the regulator the biggest single variable: SEBI's Oct-2024 rules cut industry options volumes, and the industry lost ${n0(-P.industryNetQ1K)}k active clients in Q1FY27 even as Groww added ${n0(P.nseNetAddQ1K)}k.` },
    { exhibit: { type: 'table', title: 'Rule changes that shaped FY25-27', head: ['When', 'What', 'Source'], wide: [1], rows: R.map(r => [r[0], r[1], C.sources[r[2]] ? C.sources[r[2]].what : r[2]]), source: 'SEBI circular, Budget and press reports as shown' } },
    { exhibit: { type: 'table', title: 'What drives Groww\'s revenue', head: ['Driver', 'Direction to 30-Sep-2026', 'Evidence'], wide: [2], rows: [
      ['Share of active clients', 'Up', `${P.nseShareJun26}% of NSE active clients in June 2026; net adds while the industry shrank`],
      ['Share of options and stocks turnover', 'Up', `Options premium ${P.fnoShareQ1Prev}% → ${P.fnoShareQ1}%; stocks ${P.stocksShareQ1Prev}% → ${P.stocksShareQ1}% (Q1FY26 → Q1FY27)`],
      ['Market activity', 'High in Q1, softer in July', 'Q1 helped by war-driven volatility (CFO); MOSL notes July F&O premium turnover fell'],
      ['Cost of trading', 'Up', 'STT on futures 0.02% → 0.05%, on options premium 0.1% → 0.15% (Budget 2026-27)'],
      ['MTF', 'Up', `Book ₹${n0(P.mtfBookMar26Cr)} cr (Mar-26) → ₹${n0(P.mtfBookQ1Cr)} cr (Jun-26); ₹600-700 cr a quarter expected`],
    ], source: 'Company letters and calls; MOSL 15-Jul-2026; Budget 2026-27 as reported' } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Growth drivers', kicker: 'Outlook', title: 'Growth from here: more products per client and a bigger MTF book, against thinner trading',
  blocks: [
    { p: `**Tailwinds.** (1) **Share gains**: Groww still adds clients and turnover share in a shrinking market. (2) **Revenue per client**: MTF (${n0(Q1.mix.mtf)}% of Q1 income, ${Q1.mixPrev.mtf}% a year earlier), commodities (${Q1.mix.commodity}%, from nil) and loans against securities lift what each client earns Groww. (3) **New products**: US stocks through GIFT City, bonds, MF Prime and W (wealth for richer clients). (4) **Operating leverage**: the CFO says margins expand if revenue grows faster than ~15% ("if it grows 30% probably the expansion will be more").` },
    { p: `**Headwinds.** (1) **Regulation**: equity and commodity derivatives were ${n0(Q1.mix.eqDeriv + Q1.mix.commodity)}% of Q1FY27 total income; one SEBI circular can cut it. (2) **Activity**: Q1 had unusual volatility; customer acquisition cost rose to ~₹${n0(P.cacQ1)} from ~₹${n0(P.cacQ4)} in Q4 on IPL spend. (3) **Competition**: Zerodha, Angel One and Upstox match on price. (4) **Credit**: unsecured personal loans (₹${n0(P.unsecuredMar26Cr)} cr at Mar-2026) and a fast-growing MTF book are new risks for an app business.` },
    { pair: [
      { type: 'column', title: 'Quarterly revenue', unit: 'Revenue from operations (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Quarterly results' },
      { type: 'column', title: 'MTF interest: four times in a year', unit: 'MTF interest by quarter (₹ crore, approx.)', x: SQ.map(q => q.q), series: [{ name: 'MTF', values: SQ.map(q => Math.round(q.mtf)), fmt: 'num' }], labels: 'all', source: 'Shareholders\' letters (mix %) × total income' },
    ] },
  ],
};

module.exports = { business, history, industry, tailwind };
