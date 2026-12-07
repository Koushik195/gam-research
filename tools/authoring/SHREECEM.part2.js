// Shree Cement report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./SHREECEM.ctx');
const { C, D, SA, n0, n1, bld } = X;
const CAP = C.capacity;
const yr = f => SA.find(a => a.fy === f);

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'India\'s third-largest cement group: 69.3 MTPA in India, 4 MTPA in the UAE, 1.1 GW of power and ₹10,600 cr of treasury',
  blocks: [
    { p: `Shree Cement is the Bangur family's cement company (promoter group 62.6%). It mines limestone, burns it into clinker in kilns in Rajasthan, Chhattisgarh, Karnataka and elsewhere, and grinds it with fly ash, slag or gypsum into cement at plants close to the market (split grinding), mostly sold in bags under the single master brand 'Bangur' (premium: Bangur Magna). In FY26 it sold ${n1(yr('FY26').saVolume)} MT of cement and clinker in India (standalone) and ${n1(yr('FY26').uaeMt)} MT in the UAE: ${n1(yr('FY26').salesMt)} MT consolidated. Consolidated revenue was ₹${n0(yr('FY26').sales)} cr, of which ₹${n0(yr('FY26').powerSales)} cr was electricity sold to the grid. Capacity in India is 69.3 MTPA after 12.9 MTPA was added in FY26; 44% in the North, 30% East, 14% South, 7% Central, 4% West (Crisil, 24-Sep-2026).` },
    { exhibit: { type: 'table', title: 'The parts of the business', head: ['Part', 'What it is', 'Size'], wide: [1, 2], rows: C.business.parts, source: 'AR FY26; Q4FY26 call (6-May-2026); Q1FY27 call (31-Jul-2026); Crisil (24-Sep-2026)' } },
    { pair: [
      { type: 'column', title: 'India cement + clinker sales: 26.8 MT (FY21) → 37.8 MT (FY26)', unit: 'Standalone sales volume (MT)', x: [...SA.map(a => a.fy)], series: [{ name: 'Sales volume', values: SA.map(a => a.saVolume), fmt: 'n1' }], labels: 'all', source: 'AR FY22, FY24, FY26 (five-year highlights)' },
      { type: 'column', title: 'India capacity: 46.4 MTPA (Mar-22) → 69.3 MTPA (Mar-26)', unit: 'Cement capacity in India (MTPA, incl. Shree Cement East)', x: CAP.india.map(p => p[0]), series: [{ name: 'MTPA', values: CAP.india.map(p => p[1]), fmt: 'n1' }], labels: 'all', source: 'AR FY22, FY24, FY26; Meghalaya plan (AR FY26, Q1FY27 call)' },
    ] },
    { p: `**Costs decide the margin.** Shree's edge is cost: 62% of its electricity was green in FY26 (66% in Q1FY27) from 634.5 MW of solar, wind and waste-heat recovery; it burns mostly petcoke (54% of fuel in Q4FY26) and alternative fuels; its kilns use 726-751 kcal per kg of clinker and 65 kWh per tonne of cement (AR FY26). Power and fuel cost ₹4,398 cr and freight ₹4,400 cr in FY26 (standalone), the two largest costs. Lead distance is ~445-460 km. Its thermal power plants (503 MW) can run for the grid when merchant tariffs pay, or shut down: the power business is a hedge as much as a business.` },
    { callout: '**So what:** Shree is the low-cost producer of a regional commodity, with a power business and a treasury on the side. Its margin moves with fuel and regional prices it does not control; its choices are how fast to add capacity and whether to chase volume or price. In FY24-25 it chose price; since Q4FY26 it has chosen volume.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Built organically: from 0.6 MTPA in 1985 to 69.3 MTPA, one bolt-on acquisition (UAE, 2018)',
  blocks: [
    { exhibit: { type: 'table', title: 'Events that changed the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: C.history, source: 'AR FY26 (standalone performance highlights since 1985), AR FY22, AR FY24; Crisil (24-Sep-2026); Q4FY26 and Q1FY27 calls' } },
    { callout: '**Pattern:** Shree builds rather than buys: every Indian tonne was built by the company, mostly as split grinding units fed from big clinker plants. The one acquisition, Union Cement in the UAE (2018), is now being expanded with its own cash. The cost of building is low (management), but the pace of building has run ahead of sales since FY22: utilisation fell to ~60% and depreciation, charged on written-down value, rose from ₹1,146 cr (FY22) to ₹3,007 cr (FY25).' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian cement: demand +6-8% a year, capacity growing as fast, and two groups that own ~43% of it',
  blocks: [
    { p: `${D.industry.demand} ${D.industry.capacity}` },
    { exhibit: { type: 'table', title: 'What drives cement earnings (status on 30-Sep-2026)', head: ['Driver', 'Where it stood', 'Direction for Shree'], wide: [1], rows: D.industry.drivers, source: D.industry.src } },
    { p: D.competition },
    { callout: '**So what:** demand is good, but capacity is being added at about the same pace, so prices rise only when costs force them. For a mid-sized player without the two leaders\' reach, the defence is cost; Shree has it, but cannot set prices.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Do India\'s construction tailwinds reach Shree\'s shareholders? Volumes now; prices barely; the UAE is a separate bet',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches Shree', 'Verdict'], wide: [1], rows: [
      ['Housing (55-60% of cement demand)', 'Trade (retail) sales 71% of volume in Q1FY26, 62% in Q1FY27 (fuel shock); premium products 20.8% of trade sales in FY26 (14.9% in FY25)', 'Reaches it'],
      ['Infrastructure (roads, railways, metros)', 'Non-trade sales rose in Q1FY27; RMC from 19 to 33 plants', 'Reaches it, at lower prices'],
      ['Demand growth 6-8% a year', 'India volume +17% in Q1FY27 on new capacity; FY27 guidance ~10%', 'Reaches it, now that Shree chases volume'],
      ['South and West India', 'Kodla (Karnataka, Mar-2026) took South volume +50% and sells into Maharashtra and Gujarat', 'Reaches it; new market, utilisation 57%'],
      ['GST cut on cement (28% → 18%, Sep-2025)', 'Benefit passed on in full through price cuts (AR FY26)', 'Helps volume, neutral for margin'],
      ['Green power and energy transition', 'Green electricity 62% (FY26) → 66% (Q1FY27); 634.5 MW green capacity; BESS trials', 'Reaches it: the core of its cost lead'],
      ['Gulf reconstruction', 'UAE plant ran at ~110% in FY26; capacity to ~6.5-7 MTPA; sales stopped in Apr-May 2026 (war)', 'A bet, not a tailwind yet'],
    ], source: 'AR FY26 (board\'s report); Q4FY26 call (6-May-2026); Q1FY27 call (31-Jul-2026); PL (1-Aug-2026); GAM' } },
    { callout: `**Verdict:** the volume tailwind reaches Shree because it has spare capacity: we model ${bld.map(r => n1(r.vol)).join(' / ')} MT consolidated. The price tailwind largely does not: Shree narrowed its discount to the leader by ₹15-20 a bag in FY26 by giving up volume, and could not widen it in Q1FY27. Our per-tonne margin assumptions recover to the FY26 level and a little above, not to the FY21 peak.` },
  ],
};

module.exports = { business, history, industry, tailwind };
