// Triveni Turbine report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./TRITURBINE.ctx');
const { C, D, A, n0, n1, b, A26, Q1, OWN, OWNC, OWNP, OWNPRE } = X;
const HSRC = C.src;
const rup = t => String(t).replace(/Rs ?(?=\d)/g, '₹');
const pct = (v, t) => Math.round(v / t * 100);

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: `One product, two ways to earn: new turbines (${pct(A26.product, A26.rev)}% of FY26 revenue) and aftermarket (${pct(A26.aftermarket, A26.rev)}%)`,
  blocks: [
    { p: `**Products** (₹${n0(A26.product)} cr in FY26) are steam turbines up to 100 MW for industrial power and heat: back-pressure and condensing turbines for sugar and distillery co-generation, steel and cement waste-heat recovery, biomass and waste-to-energy plants, independent power producers and process industries, plus API-standard drive turbines for refineries and petrochemicals. Each order is engineered to the site; small turbines (<15 MW) take 7-8 months to deliver, 100 MW units ~18 months (Q1FY27 call). New lines are early: CO2-based heat pumps and energy storage (with technology partner Energy Dome), Organic Rankine Cycle turbines for low-grade heat, geothermal turbines (first order in FY26).` },
    { p: `**Aftermarket** (₹${n0(A26.aftermarket)} cr) is spares and service for Triveni's own 6,000+ turbines, plus refurbishment of other makers' rotating equipment up to 1,000 MW: steam and gas turbines, compressors, utility units, with workshops in India, the US (Texas) and South Africa (Q1FY27 presentation). Aftermarket carries higher margins than new turbines (management: "more Aftermarket as a percentage of sales, your margins are higher", Q4FY26 call). **Geography:** exports were ₹${n0(A26.exports)} cr (${pct(A26.exports, A26.rev)}%) and India ₹${n0(A26.domestic)} cr in FY26; export margins are higher too.` },
    { exhibit: { type: 'table', title: 'Revenue and orders by line, FY26 and Q1FY27 (consolidated, ₹ crore)', head: ['', 'FY26 revenue', 'Share', 'FY26 orders', 'Q1FY27 orders (YoY)', 'Order book Jun-26'], rows: [
      ['Product', n0(A26.product), pct(A26.product, A26.rev) + '%', n0(A26.orders - A26.aftermarketOrders), `${n0(Q1.productOrders)} (−12%)`, n0(Q1.orderBook - Q1.aftermarketBook)],
      ['Aftermarket', n0(A26.aftermarket), pct(A26.aftermarket, A26.rev) + '%', n0(A26.aftermarketOrders), `${n0(Q1.aftermarketOrders)} (+53%)`, n0(Q1.aftermarketBook)],
      ['Exports (of total)', n0(A26.exports), pct(A26.exports, A26.rev) + '%', n0(A26.exportOrders), `${n0(Q1.exportOrders)} (+53%)`, '57%'],
      { hl: true, cells: ['**Total**', `**${n0(A26.rev)}**`, '100%', `**${n0(A26.orders)}**`, `**${n0(Q1.orderBooking)} (+6%)**`, `**${n0(Q1.orderBook)}**`] },
    ], source: 'AR FY26 MD&A; Q1FY27 presentation; PL Q1FY27 result update (order split)' } },
    { callout: `**So what:** Triveni is a single-product company (the CMD's words: "We are a single product company", Q1FY27 call) whose profit depends on mix. Exports and aftermarket lift margins; domestic product orders and strategic one-offs (the NTPC CO2-storage project) dilute them. FY26 shows both: exports +30% but aftermarket −7% and the NTPC order, so EBITDA margin slipped ${n1(A.ebitdaMargin[b - 1] - A.ebitdaMargin[b])} points.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'The GE split in 2021 freed Triveni to sell up to 100 MW; profits and the multiple followed',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(([w, t, s]) => [w, rup(t), `${HSRC[s]?.what || s} (${HSRC[s]?.published || ''})`]), source: 'Company filings and press reports as cited' } },
    { p: `**Impact on the numbers.** (1) The GE settlement (6-Sep-2021) brought a ₹198 cr pre-tax exceptional gain in FY22 (₹208 cr settlement consideration, net of expenses and inventory write-offs, plus a ₹5.6 cr gain on re-measuring the old JV stake; AR FY22 note 44): FY22 EPS of ₹8.36 is ~₹3.8 before it, so FY23 (₹6.06) was growth, not a fall. (2) The Dec-2022 buyback cut the share count 1.7% to 31.79 cr. (3) FY21 (₹18.5 cr VRS) and FY26 (₹15.7 cr labour codes) carry small charges. Screener books all of them in other income. On the window we use (since Apr-2021) the forward years are FY23 onward, so the one-offs barely touch the multiple: the median is ${n1(OWN.med)}x on reported EPS and ${n1(OWNC.med)}x before one-offs.` },
    { callout: `**Why it matters for valuation:** the market re-rated Triveni in 2023-24 as exports, aftermarket and the US story took off: the one-year-forward P/E had a median of ${n1(OWNPRE.med)}x from Apr-2021 to Mar-2023 and ${n1(OWNP.med)}x since Apr-2023, peaking at ~73x. Our base uses the whole window since Apr-2021 (house rule); the post-break window is a sensitivity, flagged on the valuation page.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'A flat niche market; growth comes from share, exports, new fuels and service',
  blocks: [
    { p: rup(D.industry.market) },
    { p: rup(D.industry.position) + ' ' + rup(D.industry.demand) },
    { p: rup(D.industry.dataCentres) },
    { p: rup(D.industry.aftermarket) + ' ' + rup(D.industry.cost) },
    { callout: '**Our read:** Triveni\'s home market does not grow by itself: sub-100 MW orders outside China and Japan were about the same in 2025 as in 2021. Triveni grew 3x anyway by taking share (selling the full range up to 100 MW on its own after the GE split), going abroad and building aftermarket. That can continue, but it is a share-gain story, so order intake is the number to watch.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach Triveni?', title: 'Yes for renewable thermal power abroad and for refurbishment; not yet for US data centres; India has paused',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches Triveni', 'Verdict'], wide: [1], rows: [
      ['Renewable thermal power (biomass, waste-to-energy) abroad', 'Export order booking +174% in Q4FY26 and +53% in Q1FY27 (Southeast Asia, Africa, Europe); exports 58% of FY26 revenue', '**Strong**'],
      ['Refurbishment of the global rotating-equipment base', 'Aftermarket order book ₹624 cr (+115%); geothermal, utility and gas-turbine overhaul wins', '**Strong**'],
      ['Indian industrial capex and thermal power', 'Enquiry book ~7 GW (+~100%) at Mar-2026, but domestic enquiry generation fell in Q1FY27 and domestic orders −35%', '**Paused**'],
      ['US data centres (combined-cycle, bottoming cycles)', '~3 GW of enquiries; conversion >12 months; no product order yet; US subsidiary loss-making', '**Option, not yet in numbers**'],
      ['New technologies (CO2 storage, heat pumps, ORC)', 'NTPC CO2-storage pilot at near-zero margin; first commercial CO2 heat pump; ORC enquiries rising', '**Cost now, option later**'],
    ], source: 'Q4FY26 and Q1FY27 presentations and calls; AR FY26' } },
  ],
};

module.exports = { business, history, industry, tailwind };
