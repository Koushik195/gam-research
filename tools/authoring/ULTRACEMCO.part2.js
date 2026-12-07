// UltraTech report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./ULTRACEMCO.ctx');
const { C, D, SA, Q1, n0, n1, bld, EPT } = X;
const EV = D.events, CAP = C.capacity;
const yrs = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'India\'s largest cement maker: 200 MTPA in India, about 28-30% of the market, sold mostly in bags to home-builders',
  blocks: [
    { p: `UltraTech Cement is the Aditya Birla Group's cement company (Grasim owns 56.1%). It mines limestone, burns it into clinker in kilns and grinds clinker with fly ash, slag or gypsum into cement, which it sells mostly in 50 kg bags through ~1.5 lakh channel partners and 5,000+ UltraTech Building Solutions stores (Q1FY27 call). In FY26 it sold ${n1(yr('FY26').salesMt)} MT of cement (consolidated: 145.5 MT of grey cement in India, 6.1 MT overseas, 3.2 MT of white cement), and ready-mix concrete from 477 plants (RMC is ~3.5% of volume). Revenue was ₹${n0(yr('FY26').sales)} cr. Domestic grey capacity crossed 200 MTPA in Apr-2026 (${CAP.now}); with its overseas plants (UAE, Sri Lanka) the group has ${CAP.total}. About 65% of sales are retail (individual home-builders), ~35% institutional (Q1FY27 call).` },
    { exhibit: { type: 'table', title: 'Where the volume comes from', head: ['Part', 'What it is', 'Size'], wide: [1, 2], rows: C.business.parts, source: 'AR FY26; Q4FY26 call (27-Apr-2026); Q1FY27 call (20-Jul-2026)' } },
    { pair: [
      { type: 'column', title: 'Sales volume: 86.4 MT (FY21) → 154.3 MT (FY26)', unit: 'Consolidated sales volume (MT, grey + white)', x: [...yrs, 'FY27E'], series: [{ name: 'Sales volume', values: [...yrs.map(f => yr(f).salesMt), bld[0].vol], fmt: 'n1' }], labels: 'all', source: 'AR FY22, FY24, FY26 (MD&A sales volume); GAM estimate FY27E' },
      { type: 'column', title: 'Capacity: 205.5 MTPA today, >242.5 MTPA planned by FY28', unit: 'Grey cement capacity (MTPA, group)', x: CAP.path.map(p => p[0]), series: [{ name: 'MTPA', values: CAP.path.map(p => p[1]), fmt: 'n1' }], labels: 'all', source: 'AR FY26 "Our story" (capacity milestones); Q4FY26 and Q1FY27 calls' },
    ] },
    { p: `**Costs decide the margin.** Per tonne in FY26 (standalone): energy ₹1,229 (FY25 ₹1,322), raw materials ₹653 (₹624), freight ₹1,146 (₹1,195), with employee costs and other overheads on top (AR FY26 MD&A). Energy depends on imported petcoke and coal (US$134/t blended in Q1FY27; ₹1.9 per kcal) and on green power, now 47% of UltraTech's power at the end of Q1FY27 from 1,897 MW of renewables and waste-heat recovery. Freight depends on lead distance (360 km in Q1FY27, 367 km in Q4FY26). Cement prices are local and set by supply and demand in each region.` },
    { callout: '**So what:** UltraTech is the scale player in a regional, fragmented, capital-heavy commodity. It grows volume faster than the market by adding capacity everywhere and by selling a trusted brand at a premium; its margin moves with fuel costs and regional prices that it does not control.' },
  ],
};
function yr(f) { return SA.find(a => a.fy === f); }

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Built by mergers and acquisitions: from 31 MTPA in 2004 to 205.5 MTPA in 2026',
  blocks: [
    { exhibit: { type: 'table', title: 'Events that changed the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: C.history, source: 'AR FY26 ("Our story", notes 5, 15, 45-47 and the AGM notice); AR FY22; Screener.in; Q4FY26 and Q1FY27 calls' } },
    { callout: `**Pattern:** UltraTech buys distressed or sub-scale capacity (Jaypee, Binani, Century, India Cements, Kesoram), rebrands it and lifts it towards group costs over two to three years. The FY25 dip in EBITDA per tonne (₹${n0(EPT.FY25)}, Screener basis) was partly that: India Cements earned ₹386 a tonne in Q2FY26 and ₹603 in Q1FY27 against a ₹1,000 target by Q4FY28. Kesoram's 59.74 lakh new shares (2.1% dilution; 1 UltraTech share per 52 Kesoram shares) are already in our share count; India Cements' 25% public holding is deducted as a minority.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian cement: demand +6-8% a year, capacity growing as fast, and a top-two that now sells close to half the market',
  blocks: [
    { p: `${D.industry.demand} ${D.industry.capacity}` },
    { exhibit: { type: 'table', title: 'What drives cement earnings (status on 30-Sep-2026)', head: ['Driver', 'Where it stood', 'Direction for UltraTech'], wide: [1], rows: D.industry.drivers, source: D.industry.src } },
    { p: D.competition },
    { callout: '**So what:** demand is good and broad, but capacity is being added at about the same pace, so prices rise only when costs force them. Consolidation helps pricing discipline at the margin; it has not yet produced lasting price increases (prices moved 0-5% in FY26, management).' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Do India\'s construction tailwinds reach UltraTech\'s shareholders? Volumes yes; prices only partly',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches UltraTech', 'Verdict'], wide: [1], rows: [
      ['Housing (55-60% of cement demand)', 'Retail ~65% of sales; brand grew 21.3% YoY in Q1FY27 incl. converted India Cements and Kesoram volumes (Q1FY27 call)', 'Reaches it'],
      ['Infrastructure (roads, metros, ports, data centres)', 'Institutional ~35% of sales; RMC network of 477 plants', 'Reaches it, at lower prices than retail'],
      ['Demand growth 6-8% a year', `Domestic grey volume +13.1% in Q1FY27 vs industry ~7-8%; double-digit growth targeted for FY27`, 'Reaches it, and more, through share gains'],
      ['Consolidation', 'Top two (UltraTech, Adani) bought most stressed capacity in 2022-25', 'Partly: fragmentation still caps price rises (management, Q4FY26 call)'],
      ['GST cut on cement (28% to 18%, Sep-2025)', 'Lower price to the buyer; industry kept most of it as volume, not price', 'Helps volume, neutral for margin'],
      ['Lower energy costs and green power', `Energy cost/t −7% in FY26; green power 47% of the mix; but West Asia fuel shock in Q1-Q2FY27`, 'Reaches it with a lag'],
    ], source: 'Q4FY26 call (27-Apr-2026); Q1FY27 call (20-Jul-2026); AR FY26 MD&A; GAM' } },
    { callout: `**Verdict:** the volume tailwind reaches UltraTech in full and then some. The price tailwind does not: in a market where capacity grows as fast as demand, EBITDA per tonne has stayed in a ₹924-1,339 band (Screener basis) for six years. Our forecasts take the volume and assume only part of management's ₹1,400 per tonne aspiration.` },
  ],
};

module.exports = { business, history, industry, tailwind };
