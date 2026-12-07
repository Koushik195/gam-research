// Kajaria Ceramics report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./KAJARIACER.ctx');
const { C, D, SA, SQ, QL, sa, n0, n1 } = X;
const f26 = sa('FY26'), f25 = sa('FY25');
const mix = [['Tiles: own plants', f26.revOwn], ['Tiles: bought in', f26.revOut], ['Tiles: subsidiaries', f26.revSubs], ['Sanitaryware & faucets', f26.bathRev], ['Adhesives', f26.adhRev]];
const CS = C.segmentsFy;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A tile brand with three ways to make a tile, and two small add-ons',
  blocks: [
    { p: `Kajaria sells ceramic wall and floor tiles, polished vitrified tiles (PVT) and glazed vitrified tiles (GVT, the fastest-growing type) to homes, shops and offices across India, mainly through ~1,800 dealers (~450 of them exclusive). In FY26 tiles were ₹${n0(f26.tilesRev)} cr of the ₹4,830 cr revenue (89%); sanitaryware and faucets (brand Kerovit) ₹${n0(f26.bathRev)} cr and tile adhesives ₹${n0(f26.adhRev)} cr. It sold ${n1(f26.vol)} million square metres (MSM) of tiles: ${n1(f26.volOwn)} MSM from its own plants, ${n1(f26.volSubs)} from Morbi subsidiaries it controls and ${n1(f26.volOut)} bought in from other makers and sold under the Kajaria brand. Exports are under 1% of revenue: "We are a domestic consumption story" (Q1FY27 call). The Kajaria family (Ashok Kajaria, chairman, and his sons Chetan and Rishi) owns 47.7%.` },
    { pair: [
      { type: 'hbar', title: 'FY26 revenue: own-plant tiles are half; bathware and adhesives 11%', unit: 'FY26 revenue (₹ crore, company deck)', x: mix.map(m => m[0]), series: [{ name: 'Revenue', values: mix.map(m => Math.round(m[1])), fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 investor updates' },
      { type: 'stacked', title: 'Tile volume by source: bought-in tiles 25% of the total', unit: 'Tile sales (million sq m)', x: ['FY24', 'FY25', 'FY26'], series: [{ name: 'Own plants', values: ['FY24', 'FY25', 'FY26'].map(y => sa(y).volOwn), fmt: 'n1' }, { name: 'Subsidiaries', values: ['FY24', 'FY25', 'FY26'].map(y => sa(y).volSubs), fmt: 'n1' }, { name: 'Bought in', values: ['FY24', 'FY25', 'FY26'].map(y => sa(y).volOut), fmt: 'n1' }], minLabel: 10, source: 'Q4FY25 and Q4FY26 investor updates' },
    ] },
    { exhibit: { type: 'table', title: 'Segments and plants at a glance (FY26, consolidated)', head: ['Line', 'Products / plants', 'FY26 revenue (₹ cr)', 'Segment EBIT margin', 'What drives it'], wide: [1, 4], rows: [
      ['Tiles', 'Ceramic, PVT, GVT. Own: Sikandrabad 8.8, Gailpur 35.95, Malootana 6.5, Srikalahasti 8.8 MSM; subsidiaries: Morbi 17.9, Balanagar 4.75 MSM; Nepal JV 5.1 MSM', n0(CS.FY26.tilesRev), n1(CS.FY26.tilesRes / CS.FY26.tilesRev * 100) + '%', 'Housing and renovation, gas cost vs Morbi, price gap to unbranded tiles'],
      ['Others: bathware', 'Sanitaryware (Morbi, 7.5 + 4.5 lakh pieces), faucets (Gailpur, 1.6 mn pieces); brand Kerovit', n0(f26.bathRev), 'with adhesives: ' + n1(CS.FY26.othersRes / CS.FY26.othersRev * 100) + '%', 'Scale, distribution through tile dealers'],
      ['Others: adhesives', 'Tile adhesives, Gailpur and Erode (from May-2026), 9,000 MT a month each', n0(f26.adhRev), '(in Others)', 'Shift from cement-sand mortar to adhesives'],
    ], source: 'AR FY26 note 41 (segments); Q1FY27 investor update (plants, capacities)' } },
    { callout: `**So what:** tiles make all the money. The tiles segment earned ₹${n0(CS.FY26.tilesRes)} cr of segment profit in FY26 (${n1(CS.FY26.tilesRes / CS.FY26.tilesRev * 100)}% margin, up from ${n1(CS.FY25.tilesRes / CS.FY25.tilesRev * 100)}% in FY25); bathware and adhesives together earned ₹${n0(CS.FY26.othersRes)} cr on ₹${n0(CS.FY26.othersRev)} cr. Kajaria is three businesses inside one brand: a manufacturer (own plants), a Morbi consolidator (subsidiaries) and a branded trader (bought-in tiles, ~25% of tile revenue).` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From one Sikandrabad kiln in 1988 to India\'s largest tile maker; the side bets mostly failed',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Impact'], wide: [1, 2], rows: C.history.map(h => [h.year, h.event,
      h.year === 'FY25' ? '₹48.3 cr loss from discontinued plywood; reported EPS ₹18.48 vs ₹21.51 from continuing operations' :
      h.year === 'FY26' ? '₹44.0 cr of exceptional items (labour code ₹19.4 cr, fraud ₹19.8 cr, JV loan ₹4.8 cr); margin up 430 bp' :
      h.year === 'FY27' ? 'Share count 15.93 cr → 15.71 cr; ~₹347 cr of cash out; capacity +25% from FY28' :
      h.year === '2012' || h.year === 'FY22-23' ? 'Subsidiary capacity now 22.65 MSM; minorities small (₹1.6 cr of FY26 profit)' : '–']), source: 'Analyst presentation (Mar-2024); AR FY26 notes 60 and 63; Q1FY27 investor update; post-buyback announcement' } },
    { callout: '**Corporate actions:** no bonus or split in the period we cover. The share count (face value ₹1) moved only through small employee-option allotments (20,760 shares in Jun-2026) until the July-2026 buyback of 21.5 lakh shares (1.35%). Dividends: ₹9 a share for FY25, ₹14 for FY26 (₹8 interim + ₹6 final).' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: big, slow, fragmented, and run on Morbi\'s gas',
  blocks: [
    { p: D.industry.size + ' ' + D.industry.morbi },
    { p: D.industry.demand + ' ' + D.industry.exports },
    { exhibit: { type: 'table', title: 'Gas prices: Kajaria\'s plants vs Morbi (₹ per standard cubic metre)', head: ['Period', 'Kajaria North', 'Kajaria South', 'Kajaria West (Morbi)', 'Morbi cluster (landed)'], rows: [
      ['Q4FY26 (Jan-Mar 2026)', '55.5', '49.6', '46.6', '~47-48 before the war'],
      ['April 2026', '62.5', '81', '79', '~84-88'],
      ['Q1FY27 average', '~64', '72-73', '85', '86-88'],
    ], source: 'Q4FY26 call (30-Apr-2026); Q1FY27 call (31-Jul-2026); PL Capital (31-Jul-2026: Kajaria average ₹71)' } },
    { p: `${D.industry.costs} Competition: ${D.industry.competition}` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach Kajaria? The gas shock does; the housing boom barely has',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches revenue?', 'Reaches profit?', 'Evidence'], wide: [3], rows: [
      ['Housing and real-estate cycle (2022-26)', 'Weakly', 'Weakly', 'Tile volume +6% (FY25), +3% (FY26); flat in 9MFY26; Q4FY26 +11% partly pre-buying ahead of price rises'],
      ['Shift from unbranded to branded', 'Yes, since Mar-2026', 'Yes', 'Price gap to Morbi narrowed from ~40% to under 20%; Q1FY27 realisation +11%, margin 19.6%; two big builder orders'],
      ['Gas cost advantage (multi-location plants, GAIL supply, biofuel)', 'Indirectly', 'Yes', 'Kajaria raised prices 10-11% against Morbi\'s 40-45%; FY26 margin +430 bp'],
      ['Renovation and premiumisation (GVT, large slabs)', 'Yes', 'Some', 'A 9.1 MSM Gailpur line converted from ceramic floor to GVT in FY26; both new lines are GVT'],
      ['Bathware and adhesives adjacency', 'Yes', 'Not yet', 'Others segment ₹550 cr revenue, ₹44 cr segment profit (8%) in FY26'],
      ['Tile exports (India the No.2 producer)', 'No', 'No', 'Exports <1% of revenue; when exports fall, Morbi sells more at home'],
    ], source: 'Company filings and calls; GAM Research' } },
    { callout: '**Verdict:** the 2026 tailwind is a cost shock to Kajaria\'s competitors, not a demand boom. It reaches both revenue and profit today. It lasts only as long as Morbi\'s gas stays dearer than Kajaria\'s fuel, which neither we nor management can forecast ("one day there is a war, next day there is no war", Q1FY27 call).' },
  ],
};

module.exports = { business, history, industry, tailwind };
