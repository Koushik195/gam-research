// Lloyds Metals report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./LLOYDSME.ctx');
const { C, D, n0, n1 } = X;
const Y = C.fy26, Q = C.q1fy27, H = C.history5y, I = D.industry, G = C.guidance;
const sh = (v, t) => `${Math.round(v / t * 100)}%`;
const SEGF = Y.segments;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'What LMEL does: mines iron ore in Gadchiroli, turns more of it into pellets and DRI, and has bought a mining contractor and DRC copper',
  blocks: [
    { p: `Lloyds Metals and Energy (LMEL) owns the Surjagarh iron-ore lease in Gadchiroli, eastern Maharashtra: high-grade haematite (and much larger low-grade banded haematite quartzite, BHQ), mined since FY22 under an environmental clearance (EC) that rose from 3 MT to 10 MT and, in FY26, to 26 MT a year; the lease runs to 2057. Ore is crushed at the mine and moved as slurry through an 85 km pipeline to Konsari, where two 4 MTPA pellet plants (the second commissioned in May-2026) turn it into pellets; some pellets go to the sponge-iron (DRI) kilns and captive power plant at Ghugus (Chandrapur), and from Q4FY27 into a 1.2 MTPA wire-rod mill. In Q1FY27 LMEL sold ${Q.ironOre.salesMt} MT of ore, ${Q.pellets.salesMt} MT of pellets and ${n0(Q.dri.salesKt)} kt of DRI; value-added products were 41% of standalone revenue and 40% of EBIT (13% and 2% a year earlier).` },
    { exhibit: { type: 'table', title: 'FY26 segments (consolidated, ₹ crore; AR FY26 note 54)', head: ['Segment', 'Revenue', 'Result (EBIT)', 'Margin', 'What it is'], wide: [4], rows: [
      ['Mining (iron ore)', n0(SEGF.miningRev), n0(SEGF.miningResult), sh(SEGF.miningResult, SEGF.miningRev), `${Y.volumes.ironOreProdMt} MT mined at Surjagarh; ore sold to steelmakers in central/south India and used for pellets`],
      ['Steel and related value-added products', n0(SEGF.steelVapRev), n0(SEGF.steelVapResult), sh(SEGF.steelVapResult, SEGF.steelVapRev), `Pellets (${Y.volumes.pelletProdMt} MT made), DRI (${Y.volumes.driProdKt} kt) and captive power; steel from Q4FY27`],
      ['MDO and related services (TEIPL, from 1-Jul-2025)', n0(SEGF.mdoRev), n0(SEGF.mdoResult), sh(SEGF.mdoResult, SEGF.mdoRev), 'Thriveni Earthmovers and Infra: contract mining for NTPC (coal), OMC and others in Odisha (ore), LMEL itself, gold (Geomysore), Indonesia'],
      ['Inter-segment', n0(SEGF.interSeg), '', '', 'Mostly ore sold to the pellet plants and TEIPL\'s work for LMEL'],
      { hl: true, cells: ['**Consolidated revenue from operations**', `**${n0(Y.consolidated.revenue)}**`, `**EBITDA ${n0(Y.consolidated.ebitdaExCcps)}**`, `**${n1(Y.consolidated.ebitdaExCcps / Y.consolidated.revenue * 100)}%**`, 'Segment revenue includes other income (AR basis); copper revenue starts in Q1FY27 (₹444 cr)'] },
    ], source: 'AR FY26 note 54 (segment results are after depreciation, before finance cost); Screener.in (EBITDA before the ₹64 cr CCPS fair-value loss)' } },
    { p: `Since FY26 LMEL is a group with four economic parts: **ferrous** (LMEL standalone: FY26 revenue ₹${n0(Y.standalone.revenue)} cr, EBITDA ₹${n0(Y.standalone.ebitda)} cr), **TEIPL**, 75.62% owned (FY26 full-year revenue ₹${n0(Y.teipl.revenue)} cr, EBITDA ₹${n0(Y.teipl.ebitda)} cr), **copper and cobalt in the DRC** (Surya Mines 50%, operating 12,000 TPA SX-EW plant; Chemaf 49% through the Virtus Lloyds JV, under development), and an associate, **Thriveni Pellets** (49.99%; Tata Steel owns 50.01%), which owns the BRPL beneficiation-pellet complex and slurry pipeline in Odisha on a long-term conversion contract with Tata Steel. Its consolidated accounts carry TEIPL and the copper companies at 100%, so outside shareholders own a slice of the EBITDA and the debt.` },
    { callout: '**The model in one line:** consolidated EBITDA ≈ ore sold × (price − mining, royalty and freight) + pellets, DRI and steel × their margins + TEIPL\'s contracting margin (including on LMEL\'s own mine) + copper. Prices are set by the market (NMDC\'s list prices and seaborne ore for ore; regional and export prices for pellets); LMEL\'s edge is cost: a captive mine, a pipeline instead of trucks, and a contractor it now controls.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: a dormant lease brought to life, then warrants, a related-party contractor and DRC copper',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and turning points', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['Up to FY21', 'Surjagarh lease held but barely worked; LMEL was a ₹250-1,000 cr a year sponge-iron and power company at Ghugus', 'EBITDA ₹11-21 cr in FY20-21; share price ~₹11 in Apr-2021'],
      ['FY22-FY24', 'Mining restarted with Thriveni as contractor; EC raised to 10 MT; DRI and power expanded', 'Revenue ₹692 cr (FY22) to ₹6,522 cr (FY24); FY23 ₹1,194 cr exceptional charge (arbitration award, paid in 0% OFCDs, no cash)'],
      ...C.corporate.map(e => [e.date.replace(/^(\d{4})-(\d{2})(-\d{2})?$/, (m, y, mo, d) => (d ? `${+d.slice(1)}-` : '') + ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+mo - 1] + '-' + y).replace('2025-Q3FY26', 'Q3FY26').replace('2026-Q4FY26', 'Q4FY26'), e.event, '']),
      ['FY26', 'EC raised from 10 MT to 26 MT (ore) and 55 MTPA ROM handling incl. BHQ; first pellet plant and the 85 km slurry pipeline in operation', 'Standalone EBITDA ₹1,953 cr (FY25) to ₹4,516 cr (FY26)'],
    ], source: 'AR FY23 and FY26; Q4FY26 and Q1FY27 decks' } },
    { bullets: [
      `**Share count:** ${n0(C.shares.mar25 / 1e5)} lakh shares at Mar-25 and ${n0(C.shares.mar26 / 1e5)} lakh at Mar-26 (+${n1((C.shares.mar26 / C.shares.mar25 - 1) * 100)}%): 3.68 cr warrants converted at ₹740 (₹1,770 cr) and 19.6 lakh shares issued to promoter-group Adler at ₹1,460.50 for Thriveni Pellets. No warrants were outstanding at Mar-26; the per-share figures in this report use 56.28 cr shares.`,
      '**TEIPL (Jul-2025):** LMEL took 79.82% of Thriveni Earthmovers and Infra for ₹70 cr, a related-party transaction (TEIPL\'s promoter, B. Prabhakaran, is LMEL\'s managing director and Thriveni Earthmovers owns 17.8% of LMEL). LMEL recognised ₹1,166 cr of goodwill and took on TEIPL\'s net debt (₹5,373 cr at Mar-26 incl. ₹600 cr of preference shares). Outsiders later subscribed to TEIPL shares, diluting LMEL to 75.62%. The price looks low for a business earning ₹1,900 cr of EBITDA; the reason is the debt and preference capital LMEL inherited.',
      '**Copper (FY26):** 50% of Surya Mines (Q3) and 49% of Chemaf (Q4, with US partners Virtus, backed by Orion and Trafigura; the first deal under the US-DRC minerals framework). Chemaf brought ~US$800 m of debt (accrued interest and penalties included) now being renegotiated; both are consolidated.',
    ] },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: India needs much more iron ore, and new mines cost more',
  blocks: [
    { p: I.ironOre },
    { pair: [
      { type: 'column', title: 'Auction premiums on new iron-ore mines: 86-179% of IBM prices', unit: 'Average auction premium (% of IBM notified price)', x: ['2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'], series: [{ name: 'Premium', values: [86.14, 93.62, 98.98, 85.92, 115.15, 116.58, 114.62, 178.61, 108.95, 160.67, 126.0], fmt: 'n1' }], labels: 'all', source: 'Ministry of Mines via the LMEL Q1FY27 deck (iron-ore-led leases; outliers above 200% removed)' },
      { type: 'hbar', title: 'Iron-ore capacity India needs by FY30 (EC basis)', unit: 'Million tonnes a year', x: ['EC in FY23', 'Needed FY30 (case I)', 'Needed FY30 (case II)'], series: [{ name: 'MTPA', values: [376, 525, 637], fmt: 'num' }], labels: 'all', source: 'LMEL Q1FY27 deck citing SteelMint (company-presented; treat as an upper bound)' },
    ] },
    { bullets: [`**Pellets:** ${I.pellets}`, `**Mining services:** ${I.mdo}`, `**Copper:** ${I.copper}`] },
    { callout: '**So what:** demand for ore and pellets in India grows with steel capacity (~7-8% a year), and new merchant supply from auctioned mines comes at high royalty-plus-premium costs, which supports prices and the value of an old, low-premium lease like Surjagarh. But domestic ore prices still track NMDC and seaborne prices (Nomura, Aug-2026, assumes 62% Fe China CFR at US$95-99/t for FY27-29F after US$98 in FY26): LMEL\'s volumes are secure; its prices are not.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: steel growth reaches LMEL\'s volumes, not its prices',
  blocks: [
    { exhibit: { type: 'table', title: 'Does the sector tailwind reach this company?', head: ['Tailwind', 'Reaches LMEL?', 'Evidence'], wide: [2], rows: [
      ['Indian steel capacity growth (ore and pellet demand)', 'Yes, volume', `Ore sales +58% YoY in Q1FY27; pellets at 100% utilisation within four months; ~75% domestic sales, central and south India served "more or less entirely" by LMEL (MD)`],
      ['Higher iron-ore prices', 'Partly', `Ore realisation ₹${n0(Q.ironOre.realisation)}/t in Q1FY27, flat YoY; EBITDA/t of ore sold flat (₹${n0(Q.ironOre.ebitdaPerT)}); prices softened in Jul-Aug 2026`],
      ['Scarcity of new ore (auction premiums)', 'Yes', 'Surjagarh pays royalty but no auction premium on its legacy lease; competitors\' new mines cost more'],
      ['Mining outsourcing (MDO)', 'Yes, via TEIPL', `TEIPL revenue +63% YoY in Q1FY27; new Odisha ore contracts at >40% margins (management); NTPC/OMC contracts grow 3-5%`],
      ['Critical minerals / copper', 'Not yet', 'Q1FY27 copper EBITDA −US$2.6 m; EP1 shut; Chemaf output from Q1FY28 at the earliest'],
      ['Green steel / low-carbon iron', 'Optional', 'DRI and pellets suit gas/hydrogen routes; ~100 MW of renewables; no premium pricing yet'],
    ], source: 'Q1FY27 deck and call; GAM Research' } },
    { callout: `**Verdict:** the volume tailwind is strong and LMEL is unusually well placed to capture it (EC to 26 MT, BHQ ~16-17 MT of concentrate from FY29, pellets 8 → 12 MT). The price tailwind is not LMEL's: management itself says pricing "is impossible to predict". ${G.savings}.` },
  ],
};

module.exports = { business, history, industry, tailwind };
