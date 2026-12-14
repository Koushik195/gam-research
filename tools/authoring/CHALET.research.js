// Chalet report, part B: cover, story in charts, merger of part2-6. Shared inputs in CHALET.ctx.js / ctx2.js. Forecast and valuation
// figures are live tokens that follow assumptions.json. As of 30-Sep-2026.
const X = require('./CHALET.ctx');
const { C, F, V, n0, n1, pc, Q1, FY26, price, mv, hm, CRE, HEV, evNow, rating, sectorDrEv, drEv, CORE, shortName, impliedWacc, impliedHotelX, fwdEvChart, shortDate, medAll, ST, S, K = C.kpis, SEG, SA, SQ, perTurn, coreCagrFwd, epsCagr } = X;
const P2 = require('./CHALET.part2'), P3 = require('./CHALET.part3'), P4 = require('./CHALET.part4'), P5 = require('./CHALET.part5'), P6 = require('./CHALET.part6');
const win = S('window'), FYS = ['FY24', 'FY25', 'FY26'];

const cover = {
  headline: 'Good hotels and good offices in the right places, at a fair price; a pledged promoter holding and three years of heavy building argue against paying more',
  lead: `Chalet, part of the K Raheja Corp group, has 11 hotels (3,389 rooms, eight run by Marriott) and 2.4 million sq ft of offices, mostly in Mumbai, Hyderabad and Bengaluru. Core EBITDA, without the one-off flats in Bengaluru, grew 21% in FY26, but the growth comes from rates and new assets: occupancy fell to ${K.FY26.occ}% in FY26 and ${Q1.occ}% in Q1FY27. The street values Chalet by **sum of the parts** (median target ₹${n0(medAll)}) and so do we. The hotels have traded at a median ${n1(HEV.med)}x next-year EBITDA since April 2023; the hotel peers sit a median ${Math.abs(Math.round(sectorDrEv))}% below their own medians, which gives **${hm.base}x Sep-28E EBITDA**. With the offices at ${CRE}x, less corporate costs and net debt, the value is **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The rating is sensitive to the start of the history: from April 2022, as in our other hotel reports, the target would be ₹${n0(win.tp)} (${win.rating}). We forecast EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} (FY27E includes flats). Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Assets that are hard to copy', p: `Hotels and offices share the same land at Powai, Sahar and Whitefield. Room rates rose from ₹${n0(K.FY23.adr)} in FY23 to ₹${n0(K.FY26.adr)} in FY26, and hotel margins (${n1(FY26.hotelEbitda / FY26.hotelRev * 100)}%) have held near 44-45% for three years even after paying operators' fees.` },
    { h: 'Offices add a second, steadier engine', p: `Office EBITDA was ₹${n0(FY26.rentalEbitda)} cr in FY26 (+65%) and ₹${n0(Q1.rentalEbitda)} cr in Q1FY27; 91% of the space is committed. A second Powai tower (0.9 million sq ft) is due in Q4FY27. We value the offices at about ₹${n0(X.part(/^Offices/).perShare)} a share, nearly a quarter of the target.` },
    { h: 'But heavy spending, and profits that flatter', p: `About ₹3,000 cr of capex over FY27-29 takes nearly all the cash. FY26 EPS of ₹29.5 includes one-off flats; before one-offs it was ₹17.6, so the stock trades at ${n0(price / C.epsAdj.FY26.v)} times core FY26 earnings and ${n1(X.peNow)} times our FY28E.` },
    { h: 'Governance needs a discount in your own mind', p: `${n1(C.governance.pledge.pctOfPromoter)}% of the promoters' shares are pledged (the disclosures we read name loans to group companies); the auditor flags an unresolved Supreme Court case over the Vashi hotel's land; two new hotels will sit in buildings leased from the promoters' REIT at rents the company will not disclose. We do not change the multiple for this, but we say so.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [{ k: 'Governance', v: 'AMBER' }, { k: 'Accounting', v: 'AMBER' }, { k: 'Predictability', v: 'AMBER' }, { k: 'Earnings momentum', v: 'AMBER' }, { k: 'Competitive position', v: 'GREEN' }, { k: 'Valuation', v: 'AMBER' }],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): does occupancy recover? Management gave no guidance for the quarter on 30-Jul-2026.',
    'Taj at Delhi airport: first 70 rooms in Q4FY27, the other ~310 from Q1FY28; the date has already slipped once.',
    'CIGNUS Powai II: completion in Q4FY27 and the first leases.',
    'Terms of the minority sale in the Delhi airport hotel company (board approval 14-May-2026).',
    'Supreme Court: the Vashi land appeals after CIDCO agreed to regularise the allotment in February 2026.',
  ],
};

const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Hotels are the bulk; offices the fastest grower', unit: 'EBITDA before corporate costs, without flats (₹ crore)', x: [...FYS, ...F.years], series: [{ name: 'Hotels', values: [...FYS.map(y => X.ann(y).hotelEbitda), ...SEG.hotel.adjEbitda.map(Math.round)], fmt: 'num' }, { name: 'Offices', values: [...FYS.map(y => X.ann(y).rentEbitda), ...SEG.rent.adjEbitda.map(Math.round)], fmt: 'num' }], source: 'Company; PL Capital segment tables; GAM estimates' },
      { type: 'hbar', title: 'Nine of every twenty rooms are in Mumbai', unit: 'Operating rooms by city (Jun-2026)', x: ['Mumbai region', 'Hyderabad', 'Bengaluru', 'Pune', 'NCR', 'Khandala', 'Rishikesh'], series: [{ name: 'Rooms', values: [1517, 595, 520, 311, 158, 147, 141], fmt: 'num' }], labels: 'all', highlight: 'Mumbai region', source: 'AR FY26; Q1FY27 deck' },
    ] },
    { pair: [
      { type: 'column', title: 'Room rates have carried the growth', unit: 'Average room rate (₹)', x: ['FY19', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27'], series: [{ name: 'Room rate', values: [K.FY19.adr, K.FY23.adr, K.FY24.adr, K.FY25.adr, K.FY26.adr, Q1.adrPy, Q1.adr], fmt: 'num' }], labels: 'all', source: 'Q1FY27 deck slide 38; AR FY23' },
      { type: 'line', title: 'Occupancy is going the wrong way', unit: 'Occupancy (%)', x: ['FY19', 'FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Occupancy', values: [77, 71, 30, 51, 72, 73, 73, 67, 65], fmt: 'pct' }], labels: 'all', min: 20, max: 90, source: 'Q1FY27 deck slide 38; AR FY23. New rooms in Bengaluru and the resorts lower the recent figures' },
    ] },
    { pair: [
      { type: 'column', title: 'Reported EPS jumps about; core EPS climbs slowly', unit: 'EPS before one-offs (₹); FY27E without flats', x: ['FY25', 'FY26', ...F.years], series: [{ name: 'Core EPS', values: [15.8, 17.6, Math.round(X.coreEps27 * 10) / 10, Math.round(F.eps[1] * 10) / 10, Math.round(F.eps[2] * 10) / 10], fmt: 'n1' }], labels: 'all', source: 'AR FY26; PL Capital (FY26); GAM estimates' },
      { type: 'hbar', title: 'Hotel stocks de-rated; Chalet and Lemon Tree the most', unit: `Trailing EV/EBITDA on ${X.ASOF_TXT} vs median since Apr-2023 (ITC Hotels since Apr-2025) (%)`, x: X.PEER_SYMS.map(shortName), series: [{ name: 'Move', values: X.PEER_SYMS.map(s => Math.round(drEv[s] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Chalet', source: 'Screener.in. Chalet\'s trailing EBITDA still includes flats, so its own fall is overstated' },
    ] },
    { pair: [
      { type: 'line', title: `Hotels: median ${n1(HEV.med)}x since April 2023, ${n1(evNow.hotel)}x now`, unit: 'Hotel EV (offices taken out at 12x) ÷ next full-year hotel EBITDA after corporate costs (x)', x: fwdEvChart.map(x => x[0]), series: [{ name: 'Hotel EV/EBITDA', values: fwdEvChart.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HEV.med, text: `Median: ${n1(HEV.med)}x` }, { v: hm.base, text: `Our target: ${hm.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and balance sheets; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} against the street and our cases', unit: `₹ per share; price ₹${n0(price)}`, x: [...ST.map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM bull', 'GAM (base)', 'GAM bear'], series: [{ name: 'Value', values: [...ST.map(s => s.tp), X.SC.bull.tp, V.tp, X.SC.bear.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'Price', color: '#b4232a' }], source: 'Broker notes and Trendlyne (May-Sep 2026); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.hotels, P3.offices, P3.flats, P3.pipeline, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P5.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
