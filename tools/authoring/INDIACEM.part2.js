// India Cements report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./INDIACEM.ctx');
const { C, D, Q1, n0, n1, bld, EPT, yr } = X;
const CAP = C.capacity;
const A26 = yr('FY26');

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A 14.75 MTPA South India cement maker that now makes cement for its parent\'s brand',
  blocks: [
    { p: `The India Cements Ltd, founded in Chennai in 1946, makes grey cement at eight integrated plants (Sankarnagar, Sankari and Dalavoi in Tamil Nadu; Chilamkur and Yerraguntla in Andhra Pradesh; Vishnupuram and Malkapur in Telangana; Nokhla, Banswara in Rajasthan, the former Trinetra Cement) and a grinding unit at Vallur near Chennai: ${CAP.now}. In FY26 it sold ${n1(A26.salesMt)} MT of cement and clinker (+16%) for revenue of ₹${n0(A26.sales)} cr. Since 24-Dec-2024 it has been a subsidiary of UltraTech Cement (74.99%), and since Mar-2026 every bag it sells carries the UltraTech brand. UltraTech is also its biggest customer: sales of goods to UltraTech were ₹2,472.70 cr in FY26, 55% of revenue (₹144 cr in FY25).` },
    { exhibit: { type: 'table', title: 'What India Cements is made of', head: ['Part', 'What it is', 'Size'], wide: [1, 2], rows: C.business.parts, source: 'AR FY26 (factories list, AOC-1, related-party note 37.8, consolidated balance sheet); UltraTech Q4FY26 and Q1FY27 calls' } },
    { pair: [
      { type: 'column', title: 'Quarterly volume: +18.5% in Q1FY27 under the UltraTech brand', unit: 'Domestic cement volume (MT)', x: X.QS.map(q => q.q), series: [{ name: 'MT', values: X.QS.map(q => q.salesMt), fmt: 'n1' }], labels: 'all', source: 'Company presentations (Q4FY26, Q1FY27); MOFSL exhibit for other quarters (rounded)' },
      { type: 'column', title: 'Realisation net of logistics: up 8% since Q4FY25', unit: '₹ per tonne of domestic cement (company)', x: X.QS.filter(q => q.nsrNetLogistics).map(q => q.q), series: [{ name: '₹/t', values: X.QS.filter(q => q.nsrNetLogistics).map(q => q.nsrNetLogistics), fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations' },
    ] },
    { p: `**Costs decide the margin.** Per tonne in Q1FY27 (company): raw materials ₹936, fuel ₹1,013 (₹1.96 per '000 kcal; petcoke cut from 71% of the fuel mix to 22% as the West Asia war made it dear), power ₹597 (₹6.77/kWh; 78 kWh a tonne vs 85 a year earlier) and other costs ₹722 (−23% YoY on the brand change). Green power (renewable plus waste heat) was ~13% of power in Q1FY27, against UltraTech's plan of 80% by FY29. Freight has almost left the P&L: under the brand arrangement UltraTech carries marketing and distribution, and from Q1FY27 India Cements reports ex-factory sales (₹1,019 cr reported, +21% like-for-like on volume +19%, per UltraTech's CFO).` },
    { callout: '**So what:** India Cements is no longer a brand or a distribution business. It is a set of old southern kilns being modernised to supply UltraTech\'s brand, earning a margin on terms its parent sets. Its value depends on cost per tonne (where the capex goes) and on how much of the brand premium UltraTech lets it keep.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From the Srinivasan era to UltraTech: asset sales, a takeover at ₹390, an offer for sale at ₹368 and a full brand switch',
  blocks: [
    { exhibit: { type: 'table', title: 'Events that changed the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: C.history, source: 'AR FY25, AR FY26 (directors\' reports, notes); Business Today (28-Jul-2024); Business Standard (20-Aug-2025); UltraTech Q3FY26-Q1FY27 calls' } },
    { callout: `**Pattern:** under the old owners India Cements sold assets (Parli, investments, coal) to service debt while EBITDA went to zero. UltraTech paid ₹268 (Jun-2024) and ₹390 a share (promoters and open offer) for control, then sold 6.49% back to the market at a ₹368 floor in Aug-2025. A merger into UltraTech is the obvious end-state, but none had been proposed by 30-Sep-2026; the CFO tied it to finishing the capex and the land sales, "Q4 '28 or maybe a quarter earlier" (20-Jul-2026).` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian cement: demand +6-8% a year, capacity growing as fast; the South is the most crowded region',
  blocks: [
    { p: `${D.industry.demand} ${D.industry.capacity}` },
    { exhibit: { type: 'table', title: 'What drives cement earnings (status on 30-Sep-2026)', head: ['Driver', 'Where it stood', 'Direction for India Cements'], wide: [1], rows: D.industry.drivers, source: D.industry.src } },
    { p: D.competition },
    { callout: '**So what:** the South swings between price wars when capacity arrives and recoveries when costs force them. India Cements now sits inside the region\'s largest system (UltraTech, with Kesoram), which should mean more pricing discipline than the old India Cements could show; but it also means its own volumes are allocated by its parent.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Do the tailwinds reach India Cements\' minority shareholders? Volume and cost yes; brand premium only in part',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches India Cements', 'Verdict'], wide: [1], rows: [
      ['Cement demand +6-8% a year', 'Volume +16% in FY26 and +18.5% in Q1FY27; utilisation 62% (FY25) → 70% (FY26), 84% in Q4FY26', 'Reaches it: under-used capacity is filling'],
      ['UltraTech brand and network', 'Realisation net of logistics +8% since Q4FY25; other costs −23% a tonne in Q1FY27', 'Reaches it, but UltraTech keeps a mark-up per bag (~₹200/t on its CFO\'s account)'],
      ['Group buying and know-how', 'Clinker factor 1.42 → 1.53; power use 85 → 78 kWh/t; petcoke cut when it got dear', 'Reaches it directly'],
      ['Green power and modernisation (₹2,014 cr)', 'Green power ~6% (FY26) to 80% by FY29 planned; benefits from Jan-Mar 2027', 'Reaches it, paid for by India Cements\' own balance sheet'],
      ['TN limestone levy ends (22-Aug-2026)', 'Three integrated plants in Tamil Nadu; the amount paid is not disclosed', 'Helps; size unknown'],
      ['Consolidation in the South', 'UltraTech and Adani now own most of the large southern capacity', 'Should help prices; India Cements no longer sets its own'],
    ], source: 'Q4FY26 and Q1FY27 presentations; AR FY26; UltraTech Q4FY26 and Q1FY27 calls; Construction World (28-Aug-2026)' } },
    { callout: `**Verdict:** the tailwinds reach India Cements more than at any time in a decade: EBITDA per tonne went from −₹${n0(-EPT.FY25)} (FY25) to ₹${n0(EPT.FY26)} (FY26) and ₹${n0(Q1.ebitdaPerT)} (Q1FY27). The catch is the split: the brand premium is UltraTech's, and the terms are set between a 75% parent and its subsidiary. We model ₹${n0(bld[2].ept)}/t by FY29E in India Cements' own books.` },
  ],
};

module.exports = { business, history, industry, tailwind };
