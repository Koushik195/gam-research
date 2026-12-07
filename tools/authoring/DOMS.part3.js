// DOMS report, part 3: the business lines (scholastic core; office supplies & Reynolds; hygiene), capacity & distribution,
// and the F.I.L.A. partnership.
const X = require('./DOMS.ctx');
const { C, A, F, n0, n1, pc, FY26, FY25, Q1, Q4, SA, SB, CAP, DI, FI, RY, GU, AS0, YRS, b } = X;
const CT = FY26.categories, CL = FY25.categories, gr = k => pc((CT[k] / CL[k] - 1) * 100), sh = k => `${n1(CT[k] / FY26.gps * 100)}%`;
const CATS = [['scholastic', 'Scholastic stationery', 'Pencils, erasers, sharpeners, geometry boxes; pencil lines full'], ['art', 'Scholastic art', 'Crayons, sketch pens, colour pencils, paints'], ['kits', 'Kits & combos', 'Gift and school kits; strong new launches'], ['paper', 'Paper stationery', 'Notebooks (Pioneer, Super Treads)'], ['hobby', 'Hobby & craft', 'Clay, craft sets; nearly tripled'], ['fineArt', 'Fine art', 'Artists\' colours, brushes, canvases'], ['bts', 'Back to school', 'Bags (Skido), bottles, pencil boxes'], ['others', 'Others', 'By-products and other materials']];
const HYS = AS0.segmentBuild.hygiene, STS = AS0.segmentBuild.stationery;
const reyFY29 = SB[2].rev * 0.10;

const categories = {
  id: 'categories', nav: 'Scholastic core', kicker: 'Business line 1', title: `The scholastic core (pencils, art, paper, kits): ₹${n0(CT.scholastic + CT.art + CT.kits + CT.paper)} cr of FY26 sales; scholastic stationery grew just ${gr('scholastic')} because pencil lines were full, art grew ${gr('art')}, kits ${gr('kits')}`,
  blocks: [
    { p: `Scholastic stationery (pencils, erasers, sharpeners, geometry boxes) is where DOMS made its name: it was 47% of sales in FY22 and is ${sh('scholastic')} now, not because it shrank but because DOMS could not make more. JM Financial put core-category utilisation at ~90% in June 2025; management says growth in categories without new capacity came only from mix and price. Wood-pencil capacity is ~5.8 mn pieces a day and goes to ~8 mn once the new plant is complete; 25-30% of wood pencils are exported. Scholastic art (crayons, sketch pens, colour pencils, water colours) grew ${gr('art')} to ₹${n0(CT.art)} cr. Paper stationery (₹${n0(CT.paper)} cr, ${gr('paper')}) runs through Pioneer (64%) and, since June 2025, Super Treads (51%) for East India; Pioneer's own revenue fell 1% in FY26 and its operating profit 22%, so paper is the weak spot. Kits and combos (${gr('kits')}) and hobby and craft (${gr('hobby')}, from a small base) show what new SKUs do when capacity allows.` },
    { exhibit: { type: 'table', title: 'Category sales, FY25 → FY26 (gross product sales, ₹ crore)', head: ['Category', 'FY25', 'FY26', 'Growth', 'Share of FY26', 'What drives it'], wide: [5], rows: [
      ...CATS.slice(0, 4).map(([k, nm, w]) => [nm, n0(CL[k]), n0(CT[k]), gr(k), sh(k), w]),
      ['Office supplies', n0(CL.office), n0(CT.office), gr('office'), sh('office'), 'Pens, markers, adhesives, stamp pads (next chapter)'],
      ['Hygiene', n0(CL.hygiene), n0(CT.hygiene), gr('hygiene'), sh('hygiene'), 'Uniclan, consolidated from 16-Sep-2024 (part year in FY25)'],
      ...CATS.slice(4).map(([k, nm, w]) => [nm, n1(CL[k]), n1(CT[k]), gr(k), sh(k), w]),
      { hl: true, cells: ['**Total**', `**${n0(FY25.gps)}**`, `**${n0(FY26.gps)}**`, `**${pc((FY26.gps / FY25.gps - 1) * 100)}**`, '**100%**', '**Revenue after trade schemes: ₹2,326 cr**'] },
    ], source: 'AR FY26 Board\'s report' } },
    { pair: [
      { type: 'line', title: 'Scholastic stationery\'s share of sales: 47% (FY22) to 31% (FY26) as other categories outgrew it', unit: '% of gross product sales', x: SA.map(r => r.fy), series: [{ name: 'Scholastic stationery', values: SA.map(r => r.scholasticShare), fmt: 'pct' }, { name: 'Scholastic art', values: SA.map(r => r.artShare), fmt: 'pct' }], labels: 'all', min: 0, max: 55, source: 'AR FY26 (category share chart)' },
      { type: 'column', title: `Stationery segment revenue: ₹${n0(FY25.segments.stationery)} cr (FY25) to ₹${n0(SB[2].st)} cr (FY29E)`, unit: '₹ crore; segment revenue (all non-hygiene categories); FY27-29E = GAM', x: ['FY25', 'FY26', ...YRS], series: [{ name: 'Stationery', values: [FY25.segments.stationery, FY26.segments.stationery, ...SB.map(r => r.st)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 note 41; GAM estimates' },
    ] },
  ],
};

const office = {
  id: 'office', nav: 'Office supplies & Reynolds', kicker: 'Business line 2', title: `Office supplies (pens, markers, adhesives): +${Math.round((CT.office / CL.office - 1) * 100)}% to ₹${n0(CT.office)} cr in FY26, now DOMS's third-largest category; Reynolds adds a known pen brand for US$${RY.considerationUsdMn} mn`,
  blocks: [
    { p: `Office supplies grew from ₹${n0(CL.office)} cr to ₹${n0(CT.office)} cr in FY26 (${sh('office')} of sales) on new pen lines (JM Financial: pen capacity from 2.2 mn to 3.2-3.5 mn a day by March 2026), mechanical pencils, stamp pads and an adhesives plant. Pens are where DOMS is weakest on cost: it buys most pen tips. A first Swiss tip line is being installed, and more machines over 2026-27 should make 30-40% of tips in-house. **Reynolds.** On 1-Jul-2026 DOMS bought the Reynolds brand, designs, moulds, machinery, inventory, contracts and sales team from the Newell group for US$${RY.considerationUsdMn} mn plus inventory; Newell kept its tip-making business and plant. Reynolds sold ~₹130-140 cr in FY26 under Newell at low margins. DOMS will run it as a parallel brand for office users in the ₹10-100 pen range and plans diaries and paper products under it, aiming for ~10% of group revenue by FY29 (~₹${n0(reyFY29)} cr on our FY29E). The catch, in management's words: Reynolds adds no capacity; its pens will be made on lines that would otherwise make DOMS pens, so it lifts price points more than volume, and its costs weigh on margins until volumes build.` },
    { exhibit: { type: 'table', title: 'Reynolds: what DOMS bought and what it did not', head: ['Item', 'Detail'], wide: [1], rows: [
      ['Price', `US$${RY.considerationUsdMn} mn plus inventory; completed 1-Jul-2026; inside FY27 capex in our model`],
      ['Assets', 'Trademarks and sub-brands, patents, designs and moulds, machinery (moved to Umbergaon), stock, key contracts, the sales and marketing team'],
      ['Not included', 'The tip (nib) business and plant, which Newell keeps for its global brands'],
      ['Sales base', `~₹130-140 cr in FY26 under Newell; goal ~10% of DOMS revenue by FY29`],
      ['Margin plan', 'Low under Newell; DOMS targets its own ~16% EBITDA once production moves in-house'],
      ['Our model', 'No separate line: Reynolds is part of Stationery growth (+19-19.5% a year); no extra volume beyond planned capacity'],
    ], source: 'AR FY26 Board\'s report (material events); Q1FY27 presentation p6; Q1FY27 call (4-Aug-2026)' } },
    { callout: '**So what:** office supplies is DOMS\'s best growth line and its least integrated one. Reynolds is a cheap option on a brand most Indians know; the value depends on DOMS getting the new pen lines running, not on the purchase itself. We do not add Reynolds on top of capacity-led growth.' },
  ],
};

const hygiene = {
  id: 'hygiene', nav: 'Hygiene (Uniclan)', kicker: 'Business line 3', title: `Hygiene (51.77% of Uniclan, baby diapers and wipes): ₹${n0(FY26.segments.hygiene)} cr of FY26 revenue at an 8.6% margin, earning ~5% pre-tax on its assets; a distribution play more than a profit pool so far`,
  blocks: [
    { p: `DOMS bought 51.77% of Uniclan Healthcare in September 2024. Uniclan makes baby diapers and wipes (brand Wowper) and sells through general trade, modern trade and online. FY26 revenue was ₹${n0(FY26.segments.hygiene)} cr (+22% on Uniclan's own FY25 of ₹166 cr) at an 8.6% EBITDA margin, up from the 4-5% at purchase; Q4FY26 slipped to ${Q4.uniclanMargin}% and Q1FY27 was ₹${n1(Q1.hygiene)} cr (+${Q1.hygieneGrowth}%) at ${Q1.hygieneMargin}% (summer is the slow season). Its inputs (superabsorbent polymer, non-woven fabric) are oil-based and imported on long-term orders, so the 2026 cost spike hits from Q2. Uniclan commissioned a third diaper line in FY26. Management targets ~20% growth and ~10% margin, and wants Uniclan's kirana network to carry DOMS stationery later. The Indian diaper market was ~₹13,800 cr in FY25 (company-cited estimate). **The honest numbers:** hygiene earned ₹7.1 cr of profit before interest and tax on ₹155 cr of segment assets in FY26, and DOMS keeps only 51.77% of it. It also pulls the group margin down.` },
    { exhibit: { type: 'table', title: 'Hygiene segment: actual and our forecasts', head: ['', 'FY25 (part year)', 'FY26', 'Q1FY27', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Revenue (₹ cr)', n0(FY25.segments.hygiene), n0(FY26.segments.hygiene), n1(Q1.hygiene), ...SB.map(r => n0(r.hy))],
      ['Growth', '–', '+22% (like-for-like)', `+${Q1.hygieneGrowth}%`, ...HYS.growth.map(g => `+${g}%`)],
      ['EBITDA margin', '~9% (incl. other income)', `${HYS.baseMargin}%`, `${Q1.hygieneMargin}%`, ...HYS.margin.map(m => `${n1(m)}%`)],
      ['Share of group revenue', `${n1(FY25.segments.hygiene / FY25.revenue * 100)}%`, `${n1(FY26.segments.hygiene / FY26.revenue * 100)}%`, `${n1(Q1.hygiene / Q1.revenue * 100)}%`, ...SB.map(r => `${n1(r.hyShare)}%`)],
    ], source: 'AR FY26 note 41 and Board\'s report; Q4FY26 call; PL Capital 4-Aug-2026 (Q1); GAM estimates' } },
  ],
};

const capacity = {
  id: 'capacity', nav: 'Capacity & distribution', kicker: 'Growth engine', title: `Capacity and distribution: a ~50-acre greenfield site (₹850-1,000 cr in all) that roughly doubles DOMS's 2 mn sq ft; outlets stuck at ~1.45 lakh since early 2025 because there was nothing more to sell`,
  blocks: [
    { p: `DOMS operates ${CAP.facilities} facilities with ~2 mn sq ft of built-up area. In January 2023 it bought ~44-45 acres at Umbergaon for a greenfield plant (the IPO's main object), since enlarged to ~50 acres; it also bought ~11 acres next to its flagship plant and a building in Jammu. The first ~3 lakh sq ft (pencils, pens, erasers) starts commercial production at the end of Q2FY27 and takes 18-24 months to reach full use; the whole site, built over ~3 more years at ₹250-275 cr of capex a year, adds ~2 mn sq ft. The rule DOMS uses: ₹3 of sales for each ₹1 of capex at maturity (2.7x in FY26). **Distribution** grew with capacity: retail reach went from 1.225 lakh outlets (Q3FY24) to 1.45 lakh (Q4FY25) and has not moved since; SKUs went from ~3,800 to ${DI.skus.toLocaleString('en-IN')}. Management says it prefers deeper shelves in existing stores to new stores while supply is short; the directly serviceable universe is ~2.25 lakh stores, and Uniclan's kirana network is the next channel.` },
    { exhibit: { type: 'table', title: 'The capacity plan', head: ['Item', 'Now', 'Plan', 'Source'], wide: [2], rows: [
      ['Built-up area', '~2 mn sq ft, 18 facilities', '+~2 mn sq ft over ~3 years (greenfield)', 'Q4FY26 call'],
      ['First new building', 'Possession taken in Q1FY27', '~3 lakh sq ft; production from end-Q2FY27', 'Q1FY27 presentation and call'],
      ['Wood pencils', '~5.8 mn a day', '~8 mn a day', 'Q4FY26 call'],
      ['Pens', '2.2 mn a day (mid-2025)', '3.2-3.5 mn a day', 'JM Financial (Jun-2025)'],
      ['Pen tips', 'Mostly bought', '30-40% in-house over CY26-27', 'Q1FY27 call'],
      ['Capex', `₹${n0(FY26.capex)} cr (FY26); ~₹100 cr in Q1FY27`, '₹250-275 cr in FY27; similar after', 'Q4FY26 and Q1FY27 calls'],
      ['Outlets / SKUs', `${(DI.retailOutlets / 1e5).toFixed(2)} lakh / ${DI.skus.toLocaleString('en-IN')}`, 'Grow with capacity; ~2.25 lakh serviceable', 'Q1FY27 presentation; PL Capital'],
    ], source: 'Company presentations and calls; JM Financial; PL Capital' } },
  ],
};

const fila = {
  id: 'fila', nav: 'The F.I.L.A. partnership', kicker: 'Partner', title: `The F.I.L.A. partnership: know-how, exports (₹${n0(FI.salesToFilaFy26)} cr to its group in FY26) and three board seats; but F.I.L.A. has sold 11.6% since December 2024 and its orders have been flat`,
  blocks: [
    { p: `F.I.L.A. (Fabbrica Italiana Lapis ed Affini, Italy; owner of Dixon Ticonderoga, Lyra, Canson, Daler-Rowney; ~€${FI.revenueEurMn} mn of revenue in 2025, 150+ countries) became DOMS's strategic partner and co-promoter in 2012. The deal gives DOMS exclusive export rights for its products in F.I.L.A.'s markets, exclusive marketing rights for F.I.L.A. brands in seven countries, access to product know-how and OEM orders. DOMS sold ₹${n0(FI.salesToFilaFy26)} cr to the F.I.L.A. group in FY26 (₹${n0(FI.salesToFilaFy25)} cr in FY25; ₹${n0(FI.dixonFy26)} cr to Dixon Ticonderoga in the US) and bought ₹${n1(FI.purchasesFromFilaFy26)} cr from it (mostly Canson paper). Management says intercompany exports were held back by US tariffs and weak European demand and should pick up with new pencil capacity. F.I.L.A.'s chief executive, Massimo Candela, chairs DOMS's board; two more F.I.L.A. executives sit on it. A 50:50 joint venture with Seven SpA (F.I.L.A. group; school bags) was approved in January 2026. **But the partner is selling:** F.I.L.A. held ~30.6% after the IPO, sold ~4.6% in December 2024-January 2025 and 7.00% on 17-Jun-2026 at ~₹2,200 (₹935 cr), and holds ${n1(FI.stakeJun26)}%.` },
    { callout: '**What it means:** the operating link (exports, know-how, sourcing) looks intact and is approved as related-party business by the audit committee, but sales to F.I.L.A. are only ~7.5% of revenue and have stopped growing. The bigger issue is the stock: F.I.L.A. has twice sold large blocks at a discount and still owns 19%. We do not change our numbers for it, but it is a supply overhang and a question mark over the partnership\'s long-term shape.' },
  ],
};

module.exports = { categories, office, hygiene, capacity, fila };
