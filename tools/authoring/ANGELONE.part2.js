// Angel One report, part 2: business, history, industry, what drives volumes. As of 30-Sep-2026.
const X = require('./ANGELONE.ctx');
const { C, n0, n1, SA, SQ, Q1, FY26 } = X;
const P = C.profile;
const R = C.regulation;

const business = {
  id: 'business', nav: 'The business', kicker: 'Business', title: 'One of India\'s largest retail brokers: flat-fee trading, a client funding book, and a young wealth and AMC arm',
  blocks: [
    { p: `Angel One runs an app-first retail broking business. Clients pay a flat fee per executed order, so revenue follows the **number of orders**, not their value; in Q1FY27 it handled ${P.ordersQ1Mn} mn orders, ${P.adoQ1Mn} mn a trading day, and earned ~₹${n1(Q1.grossBroking / P.ordersQ1Mn * 10)} of gross broking per order. F&O orders are most of it: F&O broking was ₹${n0(Q1.fnoBroking)} cr of ₹${n0(Q1.grossBroking)} cr gross broking in Q1FY27. The second engine is **interest**: the margin trading facility (MTF) lends clients part of the price of approved stocks, secured on the shares bought (average book ₹${n0(P.fundBookAvgQ1)} cr in Q1FY27, ₹${n0(P.fundBookAvgAug26)} cr in August 2026), and client money parked with exchanges earns interest on fixed deposits under lien. Interest was ₹${n0(FY26.interestIncome)} cr of FY26 revenue of ₹${n0(FY26.revenue)} cr. The rest is depository charges, mutual-fund and insurance distribution, and fees from the wealth arm (Ionic Wealth) and the AMC.` },
    { exhibit: { type: 'table', title: 'Angel One in numbers (Q1FY27 unless stated)', head: ['Item', 'Value', 'Source'], wide: [0], rows: [
      ['Clients', `${P.clientsMn} mn at Jun-2026; ${P.clientsAug26Mn} mn at Aug-2026; ${P.grossAcqQ1Mn} mn gross additions in Q1`, 'Q1FY27 deck; business update 4-Sep-2026'],
      ['Share of India\'s demat accounts', `${P.dematShare}%`, 'Q1FY27 deck'],
      ['Retail turnover share', `${P.msOverall}% overall; F&O ${P.msFno}%, cash ${P.msCash}%`, 'Q1FY27 deck'],
      ['Orders', `${P.ordersQ1Mn} mn (${P.adoQ1Mn} mn a day); Q4FY26 ${P.ordersQ4Mn} mn; August 2026 ${P.adoAug26Mn} mn a day`, 'Q1FY27 deck p.33; business update 4-Sep-2026'],
      ['Client funding (MTF) book', `Average ₹${n0(P.fundBookAvgQ1)} cr; ₹${n0(P.fundBookEndQ1)} cr at 30-Jun-2026; ${P.mtfUsersK}k users; ${P.bookUnder1Lakh}% of exposure under ₹1 lakh a client`, 'Q1FY27 deck'],
      ['Mutual funds distributed', `${P.uniqueSipsQ1Mn} mn unique SIPs in Q1; ${P.mfEverUsersMn} mn users have ever bought a fund`, 'Q1FY27 deck'],
      ['Ionic Wealth', `AUM ₹${n0(P.wealthAumCr)} cr; ~${n0(P.wealthClients)} clients incl. ${P.uhniFamilies} UHNI families`, 'Q1FY27 deck'],
      ['Angel One AMC', `AUM ₹${n0(P.amcAumCr)} cr; ${P.amcSchemes} passive schemes; ~${n0(P.amcFolios / 1000)}k folios`, 'Q1FY27 deck'],
      ['Authorised persons (sub-brokers)', `~${n0(P.aps)}`, 'Q1FY27 deck'],
    ], source: P.src } },
    { pair: [
      { type: 'column', title: 'Clients: quadrupled in four years', unit: 'Clients at year-end (mn)', x: SA.map(a => a.fy).concat('Jun-26'), series: [{ name: 'Clients', values: SA.map(a => a.clientsMn).concat(P.clientsMn), fmt: 'n1' }], labels: 'all', source: 'Company decks' },
      { type: 'column', title: 'F&O broking: down in FY26 for the first time', unit: 'F&O gross broking (₹ crore)', x: SA.filter(a => a.fnoBroking).map(a => a.fy), series: [{ name: 'F&O broking', values: SA.filter(a => a.fnoBroking).map(a => Math.round(a.fnoBroking)), fmt: 'num' }], labels: 'all', source: 'Company decks; MOSL 16-Jul-2026' },
    ] },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'From a Mumbai sub-broker network to a digital broker; the F&O rules ended the growth run',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(h => [h[0], h[1], h[2]]), source: 'Company filings and press as shown' } },
    { callout: `**Why the history matters for the valuation.** From FY21 to FY25 revenue grew from ₹${n0(SA[0].rev)} cr (FY22) to ₹${n0(SA[3].rev)} cr on retail options trading; SEBI's index-derivative rules (Nov-2024 to Apr-2025) then cut F&O broking ${n0((1 - SA[4].fnoBroking / SA[3].fnoBroking) * 100)}% and profit ${n0((1 - SA[4].pat / SA[3].pat) * 100)}% in FY26. Angel One's own forward P/E before Dec-2024 (median ${n1(X.HPEpre.med)}x) belongs to a faster-growing, more F&O-heavy business than the one after (${n1(X.HPEbrk.med)}x). That is a regime break, and the valuation chapter shows the post-break window separately. No year qualifies as a trough under the house rule (EPS never fell below half of the prior year's).` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Retail broking: four discount brokers hold most active clients, and SEBI sets the pace',
  blocks: [
    { p: 'Indian retail broking is concentrated in a handful of app-based discount brokers: Angel One, Groww, Zerodha and Upstox are the large names, with bank-owned brokers and full-service houses (Motilal Oswal, IIFL Capital, Kotak, ICICI) serving richer and older clients at higher fees. Discount brokers compete on price (₹20 or less per order, free delivery at some), on the app and on reach outside the big cities. Income depends on how often clients trade, and options are where they trade most: index options on NSE and BSE are a large share of every discount broker\'s orders. That makes the regulator the biggest single variable.' },
    { exhibit: { type: 'table', title: 'Rule changes that shaped FY25-27', head: ['When', 'What', 'Source'], wide: [1], rows: R.map(r => [r[0], r[1], r[2]]), source: 'SEBI circular and press reports as shown' } },
    { exhibit: { type: 'table', title: 'What drives Angel One\'s revenue', head: ['Driver', 'Direction to 30-Sep-2026', 'Evidence'], wide: [2], rows: [
      ['Orders per client', 'Down after Q1FY27', `${P.adoQ1Mn} mn a day in Q1FY27, ${P.adoAug26Mn} mn in August (${P.adoAugMoM}% MoM, ${P.adoAugYoY}% YoY)`],
      ['New clients', 'Up, slower', `${P.grossAcqQ1Mn} mn gross additions in Q1FY27; ${P.clientsAug26Mn} mn clients in August`],
      ['Cost of trading', 'Up', 'STT on futures 0.02% → 0.05% and on options premium 0.1% → 0.15% (Budget 2026-27)'],
      ['Client funding', 'Up', `Average MTF book ₹${n0(P.fundBookAvgQ1)} cr in Q1 → ₹${n0(P.fundBookAvgAug26)} cr in August`],
      ['Market mood', 'Weak in July-August', 'Analysts on the Q1 call: July "started on quite a weak note"'],
    ], source: 'Company decks, business updates and the Q1FY27 call; Budget 2026-27 as reported' } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Growth drivers', kicker: 'Outlook', title: 'Growth from here: more clients, a bigger funding book and wealth, against thinner trading',
  blocks: [
    { p: `**Tailwinds.** (1) **Under-penetration**: ${P.clientsMn} mn clients is still a fraction of India's adults, and Angel One added ${P.grossAcqQ1Mn} mn gross in Q1FY27 alone. (2) **Client funding**: the average MTF book grew from ₹${n0(P.fundBookEndMar26)} cr at Mar-2026 (period end) to ₹${n0(P.fundBookAvgAug26)} cr in August; interest income rose every quarter through FY26 (${SQ.map(q => n0(q.interest)).join(', ')} ₹ cr, Q1FY26 to Q1FY27). (3) **Beyond trading**: distribution (${P.uniqueSipsQ1Mn} mn SIPs), Ionic Wealth (₹${n0(P.wealthAumCr)} cr AUM) and the AMC; management sees "about 3 to 4 years" to visible breakeven in wealth (Q1FY27 call). (4) **Operating leverage**: core margin rose sharply in Q1FY27 (normalised EBDAT margin ${Q1.ebdatNormMarginCo}% on the company's basis, excluding IPL).` },
    { p: `**Headwinds.** (1) **Regulation**: SEBI could tighten retail options again; it reported on 4-Sep-2026 that it would review the derivatives settlement price. Higher STT from April 2026 raises clients' cost per trade. (2) **Activity**: orders fell to ${P.adoAug26Mn} mn a day in August, down ${-P.adoAugYoY}% on August 2025. (3) **Competition**: Groww (listed Nov-2025) and Zerodha compete on price and product; a zero-fee move by a large rival would hit the per-order fee. (4) **Credit**: the MTF book is lending against shares; a sharp market fall tests collateral.` },
    { pair: [
      { type: 'column', title: 'Quarterly revenue', unit: 'Revenue from operations (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Quarterly results' },
      { type: 'column', title: 'Retail turnover share', unit: 'Angel One share of retail equity turnover (%)', x: SQ.map(q => q.q), series: [{ name: 'Share', values: SQ.map(q => q.msOverall), fmt: 'n1' }], labels: 'all', source: 'Company decks' },
    ] },
  ],
};

module.exports = { business, history, industry, tailwind };
