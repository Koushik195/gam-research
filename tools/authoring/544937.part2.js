// NSE (544937) report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./544937.ctx');
const { C, n0, n1, FY26, Q1, SA, SQ, ann } = X;
const P = C.profile, L = C.listing;
const pctOf = (a, z) => Math.round(a / z * 1000) / 10;
const nonTxn26 = FY26.listing + FY26.racks + FY26.connectivity + FY26.dataFeed + FY26.licensing + FY26.clearing + FY26.incomeOnInvestments + FY26.othersOp;

const business = {
  id: 'business', nav: 'What NSE does', kicker: 'The business', title: 'India\'s main stock exchange: a toll on almost every trade, with index options as the main earner',
  blocks: [
    { p: `National Stock Exchange of India runs India's largest stock exchange and its clearing house (NSE Clearing, "NCL"). It is vertically integrated: trading, clearing and settlement, listing, indices (Nifty, through NSE Indices), market data, colocation for high-frequency traders, and an international exchange in GIFT City (NSE IX). It has **no promoter**: LIC, state banks, insurers and global investors own it, and SEBI regulates it as market infrastructure. In FY26 NSE handled **${FY26.share.cash}% of India's cash-equity turnover, ${FY26.share.fut}% of equity futures and ${FY26.share.optPremium}% of equity-options premium** (${Q1.share.optPremium}% in Q1FY27). It earned ₹${n0(FY26.revenue)} cr of revenue and ₹${n0(FY26.pat)} cr of profit in FY26.` },
    { exhibit: { type: 'table', title: 'Where the money comes from, FY26 and Q1FY27 (₹ crore)', head: ['Line', 'FY26', 'Share', 'Q1FY27', 'YoY', 'What drives it'], wide: [5], rows: [
      ['Transaction charges: equity options', n0(FY26.opt), `${pctOf(FY26.opt, FY26.revenue)}%`, n0(Q1.opt), `+${Math.round((Q1.opt / C.q1fy26.opt - 1) * 100)}%`, 'Premium traded × ~₹70 per ₹1 lakh of premium (both sides); weekly index expiries'],
      ['Transaction charges: cash market', n0(FY26.cash), `${pctOf(FY26.cash, FY26.revenue)}%`, n0(Q1.cash), `+${Math.round((Q1.cash / C.q1fy26.cash - 1) * 100)}%`, 'Value traded × ~₹6 per ₹1 lakh'],
      ['Transaction charges: equity futures', n0(FY26.fut), `${pctOf(FY26.fut, FY26.revenue)}%`, n0(Q1.fut), `${Math.round((Q1.fut / C.q1fy26.fut - 1) * 100)}%`, 'Value traded × ~₹4 per ₹1 lakh; STT on futures raised to 0.05% from Apr-2026'],
      ['Connectivity and colocation racks', n0(FY26.connectivity + FY26.racks), `${pctOf(FY26.connectivity + FY26.racks, FY26.revenue)}%`, n0(Q1.connectivity + Q1.racks), `${Math.round(((Q1.connectivity + Q1.racks) / (288.13 + 45.82) - 1) * 100)}%`, `${P.racks} racks (full-rack equivalents) at Jun-2026, from ${P.racksPrev}; connectivity charges were cut`],
      ['Income on operating investments', n0(FY26.incomeOnInvestments), `${pctOf(FY26.incomeOnInvestments, FY26.revenue)}%`, n0(Q1.incomeOnInvestments), `${Math.round((Q1.incomeOnInvestments / 240.87 - 1) * 100)}%`, 'Interest on funds tied to operations (inside revenue)'],
      ['Data feed and terminals; index licensing', n0(FY26.dataFeed + FY26.licensing), `${pctOf(FY26.dataFeed + FY26.licensing, FY26.revenue)}%`, n0(Q1.dataFeed + Q1.licensing), `+${Math.round(((Q1.dataFeed + Q1.licensing) / (106.38 + 37.80) - 1) * 100)}%`, `Real-time data; Nifty licences (₹${P.passiveAumLakhCr} lakh cr of passive funds track Nifty indices)`],
      ['Listing; clearing for other exchanges; other', n0(FY26.listing + FY26.clearing + FY26.othersOp + FY26.txn - FY26.opt - FY26.cash - FY26.fut), `${pctOf(FY26.listing + FY26.clearing + FY26.othersOp + 24.70, FY26.revenue)}%`, n0(Q1.listing + Q1.clearing + Q1.othersOp + 8.92), '', `${P.listedEntities} listed entities; NCL clears trades for other exchanges`],
      { hl: true, cells: ['**Revenue from operations**', `**${n0(FY26.revenue)}**`, '100%', `**${n0(Q1.revenue)}**`, `+${Q1.revenueGrowth}%`, `Top 10 trading members = ${P.top10Share}% of Q1FY27 revenue`] },
    ], source: 'Abridged prospectus pp.8-11 (KPIs); RHP MD&A pp.407-411; GAM arithmetic. Q1FY26 comparatives from the same tables' } },
    { callout: `**So what:** one product line, equity options, is ${pctOf(FY26.opt, FY26.revenue)}% of revenue and transaction charges are ${P.txnShare}% (Q1FY27). The rest (₹${n0(nonTxn26)} cr in FY26, ${pctOf(nonTxn26, FY26.revenue)}%) grows steadily but cannot offset a fall in options. Understanding NSE means understanding how SEBI's derivatives rules and BSE's competition move options volumes.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From the 1992 reform exchange to a 2026 listing on its rival\'s platform, via a decade of regulatory cases',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(h => [h.date, h.what, h.src]), source: 'RHP (10-Sep-2026); abridged prospectus; Business Today, HDFC Sky (Sep-2026)' } },
    { callout: `**The IPO in one line.** ${n1(L.offerShares)} cr shares (5.1%) sold by existing holders at ₹${L.issuePrice} (band ₹${L.band}), ₹${n0(L.offerSizeCr)} cr, subscribed ${L.subscription}x (QIBs ${L.qib}x, retail ${L.retail}x). NSE received no money. Because an exchange cannot list on itself, the shares trade on BSE only (scrip ${L.bseCode}); listed ${X.shortDate(L.listed)} at ₹${L.listingPrice}, closed ₹${L.close30Sep} on ${X.ASOF_TXT}, ${n1((L.close30Sep / L.issuePrice - 1) * 100)}% against the issue price.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian capital markets: 13 crore investors and still under-owned, but derivatives growth is now rationed by the regulator',
  blocks: [
    { p: `India had ${P.investorsMn} million unique registered investors at Jun-2026 (${n1(C.annualKpis[0].investorsMn)} mn at Mar-2024), ${P.listedEntities} entities listed on NSE with a market value of ₹${P.mcapListedLakhCr} lakh crore, and raised ₹20.3 trillion of equity and debt in FY26 through NSE (RHP KPIs). The RHP's industry report (Redseer) puts India's market value at 119% of GDP in FY26 against 224% in the US. Two forces pull in opposite directions. **Participation** keeps rising (new investors, SIP flows, passive funds tracking Nifty). **Regulation** has deliberately cooled retail options trading: one weekly expiry per exchange (Nov-2024), different expiry days for NSE and BSE (Sep-2025) and higher STT on futures and options from Apr-2026.` },
    { pair: [
      { type: 'column', title: 'Options premium per day: flat FY24-26, up in Q1FY27', unit: 'NSE equity-options ADTV, premium (₹ crore a day)', x: [...SA.map(a => a.fy), 'Q1FY27'], series: [{ name: 'Premium ADTV', values: [...SA.map(a => Math.round(a.premAdtv)), Math.round(SQ[1].premAdtv)], fmt: 'num' }], labels: 'all', source: 'Abridged prospectus p.10' },
      { type: 'line', title: 'NSE\'s share of options premium: 97% to 68%', unit: 'NSE share of equity-options premium turnover (%)', x: [...SA.map(a => a.fy), 'Q1FY27'], series: [{ name: 'Share', values: [...SA.map(a => a.optShare), SQ[1].optShare], fmt: 'pct' }], labels: 'all', min: 50, max: 100, source: 'RHP pp.57, 182-189 (SEBI data)' },
    ] },
    { callout: '**So what:** the market is growing, but in options it is now shared. Volumes in cash equities set records in Q1FY27 (ADTV ₹1.36 lakh cr, +25% YoY) while the options market is reshaped by rules NSE does not control.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Does the tailwind reach NSE?', kicker: 'Tailwind test', title: 'Tailwind test: cash, data and listings flow through to NSE; options growth now leaks to BSE',
  blocks: [
    { exhibit: { type: 'table', title: 'Does each tailwind reach NSE?', head: ['Tailwind', 'Reaches NSE?', 'Evidence'], wide: [2], rows: [
      ['More investors and cash trading', 'Yes', `Cash ADTV ₹${n0(Q1.adtv.cash)} cr in Q1FY27 (+${Math.round((Q1.adtv.cash / Q1.adtvPrev.cash - 1) * 100)}%); share ${Q1.share.cash}%`],
      ['Passive investing on Nifty indices', 'Yes', `Licensing +${Math.round((Q1.licensing / 37.80 - 1) * 100)}% in Q1FY27; ₹${P.passiveAumLakhCr} lakh cr tracks Nifty indices`],
      ['High-frequency and institutional trading', 'Yes', `Colocation racks ${P.racksPrev} → ${P.racks} in a year; rack revenue +${Math.round((Q1.racks / 45.82 - 1) * 100)}%`],
      ['Retail options trading', 'Partly', `Industry premium grew, but NSE's share fell to ${Q1.share.optPremium}% (Q1FY27) from ${FY26.share.optPremium}% (FY26) as BSE's Thursday expiry gained`],
      ['IPOs and fund raising', 'Yes, small', `Listing revenue ₹${n0(FY26.listing)} cr in FY26, ~2% of revenue`],
      ['Futures', 'No', `ADTV −${Math.round((1 - Q1.adtv.fut / Q1.adtvPrev.fut) * 100)}% in Q1FY27 after the STT rise`],
    ], source: 'RHP and abridged prospectus (KPIs, MD&A); GAM Research' } },
  ],
};

module.exports = { business, history, industry, tailwind };
