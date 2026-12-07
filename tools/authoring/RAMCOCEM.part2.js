// Ramco Cements report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./RAMCOCEM.ctx');
const { C, D, Q1, n0, n1, bld, EPT, yr } = X;
const CAP = C.capacity;
const yrs = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const A26 = yr('FY26');

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A South India cement maker (26.4 MTPA) with a growing East business, a dry-mix range and its own wind power',
  blocks: [
    { p: `The Ramco Cements is the cement company of the Ramco group of Rajapalayam, Tamil Nadu: the group's two listed companies Ramco Industries (21.82%) and Rajapalayam Mills (13.61%) are its largest shareholders, and the MD, P.R. Venketrama Raja, is the promoter. It makes clinker at five integrated plants (Ramasamy Raja Nagar, Alathiyur and Govindapuram in Tamil Nadu; Jayanthipuram and Kolimigundla in Andhra Pradesh) and grinds cement there and at six grinding units (Uthiramerur and Salem in Tamil Nadu, Vizag, Mathodu in Karnataka, Kolaghat in West Bengal, Haridaspur in Odisha). FY26 consolidated revenue was ₹${n0(A26.sales)} cr on ${n1(A26.cementMt)} MT of cement and ${n1(A26.ccMt)} MT of construction chemicals; cement revenue was ₹8,663 cr and construction chemicals ₹349 cr (standalone). Capacity: ${CAP.now}. The South took 73% of Q1FY27 volume and the East 27%; premium products were 28% of southern volume (Q1FY27 update).` },
    { exhibit: { type: 'table', title: 'Where the revenue comes from', head: ['Part', 'What it is', 'Size'], wide: [1, 2], rows: C.business.parts, source: 'AR FY26 (plant locations, AOC-1, note 12); Q4FY26 and Q1FY27 investor updates (22-May and 7-Aug-2026); ICICI Direct (10-Aug-2026) for the state split of capacity' } },
    { pair: [
      { type: 'column', title: 'Sales volume: 10.0 MT (FY21) → 18.8 MT (FY26)', unit: 'Sales volume, cement + construction chemicals (MT)', x: [...yrs, 'FY27E'], series: [{ name: 'Sales volume', values: [...yrs.map(f => yr(f).salesMt), Math.round(bld[0].vol * 100) / 100], fmt: 'n1' }], labels: 'all', source: 'AR FY26 fifteen-year table; GAM estimate FY27E' },
      { type: 'column', title: 'Cement capacity: 19.4 MTPA (Mar-21) → 26.4 MTPA (Mar-26) → ~31.1 MTPA (FY27)', unit: 'Cement capacity (MTPA)', x: CAP.path.map(p => p[0]), series: [{ name: 'MTPA', values: CAP.path.map(p => p[1]), fmt: 'n1' }], labels: 'all', source: 'AR FY26 fifteen-year table and directors\' report (31.14 MTPA by 2026-27)' },
    ] },
    { p: `**Costs decide the margin.** Per tonne in Q1FY27 (company): raw materials ₹1,013 (incl. ₹84 of Tamil Nadu limestone tax), logistics ₹1,061 (lead distance 264 km; 9% by rail), power and fuel ₹1,326 (blended fuel ₹1.85 per '000 kcal against ₹1.55 a year earlier, with a shift from petcoke towards coal), employees ₹329 and other expenses ₹634 (packing +30% on polymer prices). Green power (wind and waste-heat recovery) met 37% of power needs (40% in FY26). Ramco owns 166 MW of wind farms and 193 MW of thermal captive power. Unlike Central Indian plants on domestic coal, the southern plants depend on imported coal and petcoke, which is where the West Asia shock and the weak rupee hit.` },
    { callout: '**So what:** Ramco is a regional grey cement maker with a strong Tamil Nadu and Kerala brand, now leaning more on the East for growth. Its margin moves with southern prices, imported fuel and state levies it does not control. Construction chemicals are growing fast but are ~4% of revenue.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'A capex cycle that arrived into a southern price slump, then a balance sheet repaired by selling land and group shares',
  blocks: [
    { exhibit: { type: 'table', title: 'Events that changed the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: C.history, source: 'AR FY26 (fifteen-year table, directors\' report, note 65); AR FY25 (directors\' report, related-party note); Q4FY26 and Q1FY27 updates; Construction World (28-Aug-2026)' } },
    { callout: `**Pattern:** Ramco grows by building (Kolimigundla, Jayanthipuram, Vizag, Haridaspur) rather than buying, and the share count (23.63 cr) has barely moved. The FY21-24 build-out was financed with debt; the repair in FY25-26 came from ₹1,098 cr of land sales and ₹327 cr from Ramco Industries shares sold inside the promoter group. The capacity target has slipped once: 30 MTPA 'by FY26' (AR FY25) became 31.14 MTPA by FY27 (AR FY26).` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian cement: demand +6-8% a year, capacity growing as fast; the South is the most crowded region',
  blocks: [
    { p: `${D.industry.demand} ${D.industry.capacity}` },
    { exhibit: { type: 'table', title: 'What drives cement earnings (status on 30-Sep-2026)', head: ['Driver', 'Where it stood', 'Direction for Ramco'], wide: [1], rows: D.industry.drivers, source: D.industry.src } },
    { p: D.competition },
    { callout: '**So what:** the South swings between price wars when capacity arrives and sharp recoveries when costs force them. Ramco\'s own record shows it: trade prices fell 8% between Sep-25 and Dec-25 and rose 5% after Mar-26. The two national leaders now own large southern capacity (UltraTech with India Cements, Adani with Penna), which could mean more discipline or more share-taking; the evidence so far is mixed.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Do India\'s construction tailwinds reach Ramco\'s shareholders? Volumes yes; margins only through cost relief so far',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches Ramco', 'Verdict'], wide: [1], rows: [
      ['Housing and trade demand', 'B2C (trade) volumes grew in both regions in Q1FY27; premium share 28% in the South', 'Reaches it'],
      ['Infrastructure', 'B2B grew in Q1FY27 but fell in Q4FY26 as eastern projects finished (AR FY26)', 'Reaches it unevenly'],
      ['Demand growth 6-8% a year', 'Volume +12% in Q1FY27; capacity +18% to ~31 MTPA by Mar-27', 'Reaches it through new capacity'],
      ['Removal of the TN limestone levy (22-Aug-2026)', '₹160/t of limestone, ~₹150 cr a year, ₹84 per tonne of cement in Q1FY27', 'Reaches it directly: the biggest single cost relief in years'],
      ['GST cut on cement (28% → 18%, Sep-2025)', 'Passed on to buyers; southern prices then fell 8% in Q3FY26', 'Helps volume, not margin'],
      ['Green power', '40% of FY26 power from wind and WHRS; record wind generation (+19%)', 'Reaches it: lower power cost'],
    ], source: 'Q4FY26 and Q1FY27 investor updates; AR FY26; Construction World (28-Aug-2026); Centrum via Business Today (29-Sep-2026)' } },
    { callout: `**Verdict:** the volume tailwind reaches Ramco through its new plants. The margin tailwind has not: EBITDA per tonne was ₹${n0(EPT.FY25)} in FY25, ₹${n0(EPT.FY26)} in FY26 and ₹${n0(Q1.ebitdaPerT)} in Q1FY27 (Screener basis), against ₹${n0(EPT.FY21)} in FY21. The levy's end is real money (~₹85/t); whether southern prices hold is the open question.` },
  ],
};

module.exports = { business, history, industry, tailwind };
