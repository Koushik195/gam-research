// Swan Corp report, part B-3: industry, tailwind test, the shipyard, the LNG terminal, trading and the small businesses.
const X = require('./SWANCORP.ctx');
const { C, D, SA, SQ, n0, n1, now, PEERS, SHIP, evSales, pbOf, shipEvSalesMed, sdhiEvSales, sdhiPbOwn, F, yi, AS } = X;
const S = C.sdhi, Q = C.q1fy27;
const blk = k => AS.segments.find(s => s.key === k);

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Three industries, three different cycles',
  blocks: [
    { h: 'Shipbuilding: the policy wind is strong' },
    { p: D.industry.shipbuilding.replace(/Rs(?=[0-9])/g, '₹') + ' India builds well under 1% of the world\'s ships by tonnage; the government wants that to change, and Indian yards now win export orders that used to go to Korea and China, helped by long waiting lists at those yards.' },
    { h: 'LNG regasification: capacity is not the constraint' },
    { p: D.industry.lng.replace(/Rs(?=[0-9])/g, '₹') + ` A terminal earns a fixed regasification fee per unit of capacity booked; Petronet, the listed leader, makes a ${PEERS.PETRONET.ebitdaMargin}% EBITDA margin on ₹${n0(PEERS.PETRONET.revenue)} cr of revenue and trades at ${n1(PEERS.PETRONET.evEbitda)}x EV/EBITDA. The risk for a new terminal is utilisation: booked capacity is only valuable if customers actually ship LNG through it.` },
    { h: 'Petroleum and petrochemical trading: a volume business' },
    { p: D.industry.trading.replace(/Rs(?=[0-9])/g, '₹') + ' Margins depend on freight, inventory timing and credit; scale and working capital matter more than any asset.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach Swan? Shipbuilding yes, LNG not yet, trading no',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Business', 'Sector tailwind', 'Does it reach Swan?', 'Evidence by 30-Sep-2026'], wide: [3], rows: [
      ['Shipyard (SDHI)', 'Strong: subsidies, PSU fleet orders, export demand', '**Yes, partly**', `Stenersen tankers (US$227 mn), Energy ONE ammonia carriers (₹1,501-3,000 cr band), Oman training ship; FY26 revenue ₹${n0(S.fy26Revenue)} cr. Defence (Indian Navy) orders still go mainly to the PSU yards.`],
      ['LNG terminal', 'Moderate: gas demand grows, but regas capacity is under-used', '**Not yet**', '4.5 MMTPA regas agreements with GSPC, BPCL, IOCL and ONGC exist on paper; no FSRU since Oct-2024, no revenue in FY26 or Q1FY27.'],
      ['Trading', 'None: commoditised', '**No**', `Revenue fell 13% in FY26 and ${Math.round((1 - Q.segRevenue.distribution / Q.segRevenueQ1fy26.distribution) * 100)}% in Q1FY27 (Distribution & Development) as Swan cut inventory risk.`],
      ['Real estate, textiles', 'Mixed', '**Marginal**', 'Combined FY26 revenue ₹333 cr; real-estate subsidiaries lost ₹29.5 cr before tax.'],
    ], source: 'AR FY26 MD&A; SDHI AR FY26; Q1FY27 results; press on the ammonia-carrier order (Apr-2026)' } },
  ],
};

const shipyard = {
  id: 'shipyard', nav: 'Swan Defence (shipyard)', kicker: 'Segment: shipyard', title: 'Swan Defence: a world-class dry dock, a first order book, and a price that runs ahead of both',
  blocks: [
    { p: `SDHI is the former Pipavav Defence / Reliance Naval and Engineering yard in Gujarat. It went through insolvency; the Hazel Mercantile-Swan consortium's resolution plan was approved by the NCLT on 23-Dec-2022, Swan took control in FY25, and the yard restarted with repairs and refits. ${S.yard.replace(/Rs(?=[0-9])/g, '₹')}. In FY26 it delivered ~20 repair and refit jobs, prepaid its insolvency-plan creditors (₹1,020 cr paid for ₹1,144 cr due) and took a ₹1,020 cr NaBFID term loan.` },
    { exhibit: { type: 'table', title: 'SDHI in numbers', head: ['', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['Revenue (₹ cr)', '7', n0(S.fy26Revenue), n0(S.q1fy27Revenue)], ['EBITDA (₹ cr)', '−108', n0(S.fy26Ebitda), n0(S.q1fy27Ebitda)], ['Net profit (₹ cr)', '−181', n0(S.fy26Pat), n0(S.q1fy27Pat)],
      ['Borrowings, Mar (₹ cr)', '2,432 (₹1,144 cr plan creditors + ₹1,100 cr Hazel + ₹188 cr short-term)', '2,725 (NaBFID ₹1,014 cr + Hazel ₹1,711 cr)', '–'],
      ['Promoter (Hazel Infra) holding', '94.91%', '89.90%', '89.90%'],
    ], source: 'SDHI AR FY26 (note 14, directors\' report); Screener.in (SWANDEF consolidated)' } },
    { p: `**Orders.** ${S.orders.replace(/Rs(?=[0-9])/g, '₹')}. SDHI had not published a total order-book figure or revenue guidance by 30-Sep-2026. Our forecast assumes revenue of {{F.seg.ship.revenue.0|num}} / {{F.seg.ship.revenue.1|num}} / {{F.seg.ship.revenue.2|num}} cr in FY27-29E with EBITDA margins of ${blk('ship').marginPct.join('% / ')}%.` },
    { exhibit: { type: 'table', title: 'SDHI against listed Indian shipbuilders (30-Sep-2026)', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'EV/sales (x)', 'P/B (x)', 'ROE'], rows: [...SHIP, 'SWANDEF'].map(s => [PEERS[s].name.replace(/ Ltd$/, ''), n0(PEERS[s].mcapCr), n0(PEERS[s].revenue), PEERS[s].ebitdaMargin + '%', n1(evSales(s)), n1(pbOf(s)), PEERS[s].roe + '%']), source: 'Screener.in; multiples at the NSE close on 30-Sep-2026, Mar-26 balance sheets' } },
    { callout: `**Our view:** the yard is real and the orders are real, but the price is not anchored by earnings. At ₹${n0(now.sdhi)} SDHI is valued at ~${Math.round(sdhiEvSales)}x FY26 EV/sales and ~${Math.round(sdhiPbOwn)}x its own book; the PSU yards that already earn 11-17% margins trade at ${n1(shipEvSalesMed)}x (median). Only ~10% of SDHI's shares trade, and Hazel must sell ~15% more to reach the 25% public-float rule, which is a supply overhang. We use SDHI's market price because that is the house rule for listed stakes, and we show what Swan is worth if SDHI fell to its peers' multiple.` },
  ],
};

const lng = {
  id: 'lng', nav: 'Jafrabad LNG', kicker: 'Segment: energy', title: 'Jafrabad LNG: 93% built, no FSRU, no revenue',
  blocks: [
    { p: 'Swan LNG (63% Swan; GSPL, Gujarat Maritime Board and FSRU Venture India One have nominee directors and hold the rest; the split is not disclosed) is building a port-based terminal at Jafrabad, Amreli district, for up to 10 MMTPA (5 MMTPA in phase 1), designed around a floating storage and regasification unit (FSRU). The jetty and marine works are done and the breakwater nearly so (92.86% overall progress at Mar-26; over ₹3,500 cr spent of ~₹4,500 cr committed). In October 2024 Swan sold the FSRU it had bought for the project, Vasant-1, for ~US$399 mn, booking a ₹1,808 cr gain. Management is now "finalising chartering arrangements" for a replacement FSRU; none had been announced by 30-Sep-2026.' },
    { exhibit: { type: 'table', title: 'Swan LNG and Triumph Offshore, FY26 (₹ crore)', head: ['', 'Swan LNG', 'Triumph Offshore'], rows: [['Total income', '2.1', '59.6'], ['Profit after tax', '−96.5', '41.3'], ['Net worth', '2,055.5', '1,671.1'], ['Total assets', '3,563.3', '2,283.2'], ['Swan\'s holding', '63% equity + ₹130 cr preference + ₹2,210 cr 0.001% debentures', '100% (merged into SDHI, Aug-2026)']], source: 'AR FY26 AOC-1 and standalone note 5' } },
    { callout: '**Our view:** we put no revenue in the forecast until an FSRU charter is signed, and value the terminal at book inside "other businesses"; the bear case halves Swan\'s share of it. The regas agreements (4.5 MMTPA with GSPC, BPCL, IOCL, ONGC) are the asset\'s best argument, but they have existed since before the FSRU was sold and have not yet produced a rupee of revenue.' },
  ],
};

const trading = {
  id: 'trading', nav: 'Trading, real estate, textiles', kicker: 'Other segments', title: 'Trading is most of the revenue and little of the value',
  blocks: [
    { p: `Distribution & Development and Warehousing (Veritas and Ignivis) produced ₹${n0(SA[2].tradeRev)} cr of revenue in FY26, ~86% of the group, but Veritas' EBITDA margin was 2.7% and Ignivis earned ₹17 cr. Veritas itself trades at ₹${n0(now.verV / 0.5501)} cr of market value against a ₹2,864 cr book: the market treats its terminal and trading assets as worth a fraction of their cost. Real estate (₹126 cr revenue) and textiles (₹207 cr) are small and roughly break-even.` },
    { exhibit: { type: 'table', title: 'Forecast drivers: trading, real estate, textiles', head: ['Block', 'Revenue growth FY27-29E', 'EBITDA margin FY27-29E', 'Why'], wide: [3], rows: ['trade', 're', 'tex'].map(k => { const b = blk(k); return [`**${b.name}**`, b.growth.map(g => g + '%').join(' / '), b.marginPct.map(m => m + '%').join(' / '), (b._why.split('. ').slice(0, 2).join('. ') + '.').replace(/Rs(?=[0-9])/g, '₹')]; }), source: 'GAM Research' } },
  ],
};

module.exports = { industry, tailwind, shipyard, lng, trading };
