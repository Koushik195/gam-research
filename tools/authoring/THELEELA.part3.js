// Leela Palaces report, part 3: owned hotels, fees and the brand, the joint ventures (Dubai, Mumbai BKC, Srinagar) and the pipeline.
const X = require('./THELEELA.ctx');
const { C, F, n0, n1, Q1, FY26, SA, SQ, stream, feeShare, YRS, AS, JV, jvBook } = X;
const PF = C.portfolio, ann = fy => SA.find(a => a.fy === fy), BL = (k, i) => AS.businessLines.hotel.growth[k][i], DU = C.jointVentures.dubai, BK = C.jointVentures.bkc;

const hotels = {
  id: 'hotels', nav: 'Owned hotels', kicker: 'Segment: owned hotels', title: `Owned hotels: RevPAR ₹${n0(FY26.revpar)} in FY26 (+${FY26.revparGrowthPct}%), led by price, with ~49% margins`,
  blocks: [
    { p: `RevPAR (revenue per available room: occupancy times average room rate) is the number that drives this company. It rose from ₹11,475 in FY23 to ₹${n0(FY26.revpar)} in FY26, mostly through price: occupancy went from 67% to ${FY26.occPct}%, the average rate from ₹17,248 to ₹${n0(FY26.adr)}. Q1FY27, the quietest quarter, was again strong: RevPAR ₹${n0(Q1.revpar)} (+${Q1.revparGrowthPct}%; same hotels +${Q1.sameStoreRevparGrowthPct}%), city hotels +${Q1.cityRevparGrowthPct}%, resorts +${Q1.resortRevparGrowthPct}%. Because most hotel costs are fixed, extra revenue drops through: more than 60% of it reached EBITDA in Q1FY27 outside Coorg, and the margin rose ${Q1.marginChangeBps} basis points to ${n1(Q1.marginPct)}%. Management guides to double-digit RevPAR growth and occupancy in the early 70s; we read that as growth led mostly by price.` },
    { pair: [
      { type: 'column', title: 'Average room rate and RevPAR', unit: '₹, owned hotels', x: ['FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Average room rate', values: [17248, 20966, 22545, 25375], fmt: 'num' }, { name: 'RevPAR', values: [11475, 14030, 15306, 17460], fmt: 'num' }], labels: 'all', source: 'RHP p.41 and KPI tables; Q4FY26 deck' },
      { type: 'line', title: 'Occupancy has little left to give in the peak season', unit: 'Occupancy, owned hotels (%)', x: SQ.map(q => q.q), series: [{ name: 'Occupancy', values: SQ.map(q => q.occPct), fmt: 'pct' }], labels: 'all', min: 50, max: 85, source: 'Q1FY27 deck p.37' },
    ] },
    { callout: `**Coorg is the next test.** Leela paid ₹560 cr for 71 keys (~₹7.9 cr a key) in March 2026, rebranded the resort on 8-Jul-2026 and says it broke even in Q1FY27. It expects ₹65-70 cr of revenue in the first year and ₹165-175 cr in year four, with 19 more villas and a 50-55% margin: ~₹85-90 cr of EBITDA, a ~15% return on ~₹600 cr. Good, but four years away. We forecast group room revenue +${BL('room', 0)}% / +${BL('room', 1)}% / +${BL('room', 2)}% (FY27-29E), incl. Coorg and, in FY29E, part-years of Agra, Ayodhya, Ranthambore and Bandhavgarh.` },
  ],
};

const fees = {
  id: 'managed', nav: 'Fees & the brand', kicker: 'Segment: management fees', title: `Fees: ₹${n0(FY26.streams.fees)} cr in FY26 (+36%), lumpy, and the real step-up waits for Dubai in 2028`,
  blocks: [
    { p: `${C.brand.text} Under its management contracts (average remaining term 16-19 years) Leela earns a fixed share of a hotel's revenue plus a share of its operating profit. FY26 fees were ₹${n0(FY26.streams.fees)} cr, but ₹43 cr of that came in Q4 alone (our arithmetic from the annual and nine-month figures); the CFO said contract terms, including past key-money payments to owners, add extra fees in some quarters. Q1FY27 was ₹${n1(Q1.streams.fees)} cr. Asked on the Q1 call whether ~₹100 cr is right for the full year, the CFO did not give a number. We use ₹${n0(stream.fees[0])} cr for FY27E.` },
    { pair: [
      { type: 'column', title: 'Fees almost double by FY29E as Dubai opens', unit: 'Management and other operating fees (₹ crore); FY27E-29E GAM', x: ['FY25', 'FY26', ...YRS], series: [{ name: 'Fees', values: [ann('FY25').fees, ann('FY26').fees, ...stream.fees].map(Math.round), fmt: 'num' }], labels: 'all', highlight: 'FY26', source: 'AR FY26; GAM estimates' },
      { type: 'column', title: 'Fees by quarter: lumpy', unit: '₹ crore', x: ['Q1FY25', 'Q2FY25', 'Q3FY25', 'Q4FY25', 'Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'Fees', values: [11.7, 15.1, 20.4, 22.6, 14.1, 16.3, 21.9, 42.8, 26.2], fmt: 'n1' }], labels: 'all', source: 'Elara 16-Jan-2026; AR FY26; Q1FY27 deck (Q4 figures = year less nine months)' },
    ] },
    { callout: `**Keep it in proportion:** fees reach ${n1(feeShare[2])}% of our FY29E revenue. At a margin of, say, 80% they would be about ${Math.round(stream.fees[2] * 0.8 / F.ebitda[2] * 100)}% of EBITDA. The owned palaces remain the business.` },
  ],
};

const ventures = {
  id: 'ventures', nav: 'Dubai, BKC & pipeline', kicker: 'Joint ventures and pipeline', title: 'Ten hotels to come and three ventures, two of them with Brookfield: large promises, small stakes, losses first',
  blocks: [
    { exhibit: { type: 'table', title: 'What is coming', head: ['Project', 'Keys', 'Leela\'s role', 'Company timeline'], rows: PF.pipeline.map(r => [r[0], n0(r[1]), r[2], r[3]]), source: `${PF.pipelineSrc}. Plus 38 keys at Udaipur and 19 at Coorg` } },
    { p: `**Dubai (25%; Brookfield 75%).** In November 2025 the two bought Sofitel Dubai The Palm (546 keys) at an enterprise value of about US$503 million. Leela's total commitment is US$70 million (~₹640 cr per Elara), of which ₹444 cr was on the books at Mar-2026. The plan: take over on 1-Jan-2027, renovate for a year, reopen as a Leela in 2028, recover the equity by selling branded residences in two to three years, and earn fees of ${DU.fees}. For now it costs money: the hotel's debt interest and depreciation run at ~₹350 cr a year, a quarter of it Leela's. Its share of venture losses was ₹15.6 cr in Q1FY27. We assume ₹${JV.loss.join(' / ')} cr for FY27-29E and no residence profits. Asked about a write-off on the April call, the CEO said "we don't see any such possibility"; the auditors made the value of the ventures a key audit matter (AR FY26). **Mumbai BKC (50%).** A 250-key hotel on 80-year leased land, opening in 2030. Leela's share is ~₹${BK.share} cr over about four years; it expects ~₹150 cr a year of EBITDA and fees when stable. **Srinagar (50%).** 170 keys, due in late 2027.` },
    { pair: [
      { type: 'column', title: 'Money in the ventures grows to ~₹1,050 cr by FY29E', unit: 'Book value of the three stakes (₹ crore); FY27E-29E GAM', x: ['Mar-25', 'Mar-26', ...YRS.map(y => 'Mar-' + y.slice(2, 4) + 'E')], series: [{ name: 'Stakes at cost less losses', values: [14, 646, ...jvBook].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 note 43; GAM estimates (₹180-190 cr a year of new money less our share of losses)' },
      { type: 'hbar', title: 'The FY30 EBITDA goal leans on things not yet there', unit: 'Company\'s bridge to ~₹2,000 cr in FY30 (₹ crore, Oct-2025)', x: ['Existing owned hotels', 'Upgrades and signed hotels', 'Dubai and BKC', 'Deals not yet signed'], series: [{ name: 'EBITDA', values: [1200, 250, 300, 200], fmt: 'num' }], labels: 'all', highlight: 'Deals not yet signed', source: 'Q2FY26 call (rounded; parts add to ~₹1,950-2,000 cr); FY26 EBITDA incl. other income ₹813 cr' },
    ] },
    { callout: '**How we value the ventures:** at what Leela paid for them (1.0x book, as ICICI Securities does), because they do not earn yet. In the bear case we cut 30%. At zero the target would fall by ~₹29 a share; at 1.5x cost it would rise by ~₹15. Neither changes the rating. BKC opens in CY30, after our forecast years; the company\'s FY30 goal already counts it, which looks early to us.' },
  ],
};

module.exports = { hotels, fees, ventures };
