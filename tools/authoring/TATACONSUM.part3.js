// Tata Consumer report, part 3: the India Business segment and its three lines (tea & coffee, salt, growth businesses).
const X = require('./TATACONSUM.ctx2');
const { C, F, AS, n0, n1, SA, SQ, SEGF, YRS, segMargin, segCagr, IB, IBF, ibTot, growthShare, Q1, fy26 } = X;
const BL = C.businessLinesFy26, SEG = Object.fromEntries(AS.segments.map(s => [s.key, s])), L = Object.fromEntries(IB.map(l => [l.key, l]));
const em = (a, k) => Math.round(a[`${k}Ebitda`] / a[`${k}Rev`] * 1000) / 10;
const segCharts = (k, name) => ({ pair: [
  { type: 'column', title: `${name}: revenue ₹${n0(fy26[`${k}Rev`])} cr in FY26, ₹${n0(SEGF[k].revenue[2])} cr in FY29E (${n1(segCagr(k))}% a year)`, unit: '₹ crore, segment revenue (AR note 38); FY27-29E = GAM', x: [...SA.map(a => a.fy), ...YRS], series: [{ name: 'Revenue', values: [...SA.map(a => a[`${k}Rev`]), ...SEGF[k].revenue.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'AR FY24 and FY26 note 38; GAM' },
  { type: 'line', title: `${name}: segment EBITDA margin`, unit: 'Segment result + segment D&A, % of revenue; FY27-29E = GAM', x: [...SA.map(a => a.fy), ...YRS], series: [{ name: 'EBITDA margin', values: [...SA.map(a => em(a, k)), ...YRS.map((_, i) => Math.round(segMargin(k, i) * 10) / 10)], fmt: 'pct' }], labels: 'all', min: k === 'nb' ? 5 : 8, max: k === 'nb' ? 28 : 20, source: 'AR FY24 and FY26 note 38; GAM' },
] });
const segTable = k => ({ exhibit: { type: 'table', title: 'History and our assumptions', head: ['', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
  ['Revenue growth', '–', ...SA.slice(1).map((a, i) => `${n1((a[`${k}Rev`] / SA[i][`${k}Rev`] - 1) * 100)}%`), ...SEG[k].growth.map(g => g + '%')],
  ['Segment result margin (EBIT)', ...SA.map(a => `${n1(a[`${k}Res`] / a[`${k}Rev`] * 100)}%`), '–', '–', '–'],
  ['EBITDA margin (result + D&A)', ...SA.map(a => `${em(a, k)}%`), ...YRS.map((_, i) => `${n1(segMargin(k, i))}%`)],
], source: 'AR FY24 and FY26 note 38; GAM (assumptions.json)' } });

const india = {
  id: 'india', nav: 'India Business', kicker: 'Segment', title: `India Business (63% of revenue): 13% volume growth in Q1FY27, margins rebuilt after the FY25 tea spike; we model +${SEG.in.growth[0]}% in FY27E`,
  blocks: [
    { p: `The India segment (₹${n0(fy26.inRev)} cr in FY26, +13.7%) holds every branded business sold in India: tea and coffee, salt, and the growth businesses (Sampann, NourishCo, Soulfull, Capital Foods and Organic India in India). Its margin is set by tea costs and mix. In FY25 tea prices spiked and Tata absorbed much of it to defend volumes: segment EBITDA margin fell from 16.2% to 12.8% even as revenue rose 15% (Organic India joined). In FY26 tea costs fell, Tata cut prices, salt grew 14% and the segment margin recovered to 15.2%; the India EBITDA (company) grew 32% with +210bp of margin. Q1FY27 revenue rose 13% with 13% underlying volume growth and the segment result rose 36% (EBIT margin 11.1% vs 9.3%). A&P was 6.7% of India sales in FY26 and 6.1% in Q1FY27. A new route-to-market (separate distributors for salt, core and growth products in 109 cities, Dec-2025 to Feb-2026) is meant to give the growth brands their own sales effort.` },
    segCharts('in', 'India Business'),
    { pair: [
      { type: 'stacked', title: 'Our India build: growth businesses pass tea and salt by FY28E', unit: '₹ crore; FY26 bases approximate (rounded company disclosures), FY27-29E = GAM', x: ['FY26', ...YRS], series: IB.map(l => ({ name: l.name.split(' (')[0], values: [Math.round(l.base), ...IBF[l.key].map(Math.round)], fmt: 'num' })), minLabel: 1e9, source: `GAM (assumptions.json indiaBuild); sum = India segment revenue (₹${n0(ibTot[2])} cr in FY29E)` },
      { type: 'column', title: 'Growth businesses as % of the India business', unit: '% (company; incl. Capital Foods/Organic India exports); FY27-29E = GAM (domestic only)', x: [...Object.keys(BL.growthBizSharePct), 'Q1FY27', ...YRS], series: [{ name: 'Share', values: [...Object.values(BL.growthBizSharePct), Q1.growthBizShareOfIndiaPct, ...YRS.map((_, i) => Math.round(growthShare(i)))], fmt: 'pct' }], labels: 'all', source: 'Q4FY26 deck slide 15; Q1FY27 deck slide 11; GAM' },
    ] },
    segTable('in'),
    { callout: `**Our view:** +${SEG.in.growth.join('% / +')}% for FY27-29E (tea & coffee +${L.tea.growth.join('/')}%, salt +${L.salt.growth.join('/')}%, growth businesses +${L.growth.growth.join('/')}%) at an EBITDA margin of ${SEG.in.marginPct.join('% / ')}%. The FY27 margin needs tea price increases to stick (tea is 7-10% inflationary) and the growth businesses to keep scaling; management's 17-20% medium-term margin for the foods business is not in our numbers. Each 1pp of India FY28E margin is ~₹${n0(SEGF.in.revenue[1] / 100)} cr of EBITDA (~₹${n1(SEGF.in.revenue[1] / 100 * 0.73 / X.SHARES)} of EPS).` },
  ],
};

const teaCoffee = {
  id: 'tea', nav: 'India tea & coffee', kicker: 'Business line', title: 'India tea & coffee (~₹5,000 cr): volumes growing, value share slipping; coffee is the bright spot; pricing follows the tea auction',
  blocks: [
    { p: `India Packaged Beverages crossed ₹5,000 cr in FY26 with volume +3% and revenue +6%; Tata Tea Gold grew volume 10% and regional brands did well, but value market share fell ~50bp (Nielsen, MAT Mar-26). Coffee is now a meaningful line: +43% in FY26 and +24% in Q1FY27, helped by cold-coffee and filter-coffee launches. Q1FY27 tea & coffee revenue was ₹${n0(Q1.teaCoffeeRev)} cr, −4% with +2% volume: lower tea costs were passed on, an unusually long summer hurt tea drinking and LPG shortages hit roadside tea stalls. The cost cycle has turned: management saw 7-10% tea inflation in July (early in the season, with a good Assam crop), took small price increases in June and said it would price further to protect margins while targeting mid-single-digit volume growth. The company stopped quoting Nielsen shares because quick commerce and one large modern-trade chain are not measured.` },
    { exhibit: { type: 'table', title: 'The tea and coffee cost cycle and what Tata did', head: ['Period', 'Tea / coffee costs', 'What Tata did', 'Result'], wide: [1, 2, 3], rows: [
      ['FY25', 'India tea prices spiked (weather-hit crop); coffee at record highs', 'Raised tea prices late; absorbed much of the cost', 'India segment EBITDA margin 16.2% → 12.8%; plantations/solubles boomed'],
      ['FY26', 'Tea eased through the year; Arabica and Robusta stayed high, then fell in Q4', 'Passed lower tea costs through as price cuts; priced US coffee up', 'India margin back to 15.2%; US margin squeezed (International EBITDA −10% CC)'],
      ['Q1FY27', 'Tea deflation in the quarter, 7-10% inflation emerging; Robusta −26% YoY', 'Minor tea price increases in June; Tata Salt MRP ₹30 → ₹32', 'Tea revenue −4% (volume +2%); group EBITDA margin +70bp to 13.6%'],
    ], source: 'AR FY26; Q4FY26 deck (commodity slide); Q1FY27 deck and call (24-Jul-2026)' } },
    { callout: `**Our view:** +${L.tea.growth.join('% / +')}% for FY27-29E. Tea is a mature, competitive category where Tata is #2 and losing a little share to regional brands; its value is cash and reach. Coffee and premium tea are growing. A sharp tea spike (as in FY25) is the main risk to the India margin; Tata now prices faster than it did then.` },
  ],
};

const foods = {
  id: 'foods', nav: 'India foods & growth businesses', kicker: 'Business lines', title: 'Salt (~₹4,000 cr, #1) funds the growth businesses (~₹4,050 cr, +24% in FY26, +47% in Q1FY27): Sampann, water/RTD, Capital Foods, Organic India',
  blocks: [
    { p: `**Salt.** Tata Salt is India's largest salt brand with ~39% share (+100bp in FY26; ambition >40%). Revenue crossed ₹4,000 cr in FY26 (+14%, double-digit volume growth); Q1FY27 revenue and volume both rose 7% and the orange pack's MRP went from ₹30 to ₹32 on 1-Jun-2026. Value-added salts (rock salt ₹100 cr+, low-sodium) grew 13% by volume. Guidance: 5-7% growth. **Sampann** (pulses, spices, dry fruits, cold-pressed oils) grew 46% in FY26 and 58% in Q1FY27; its operating margin has moved from −5% in 2020 to ~12%. **NourishCo RTD and water** (Himalayan, Tata Copper+, Gluco+, cold coffee, kombucha) grew 10% in FY26 and 41% in Q1FY27 (volume +35%); capacity is being added. **Capital Foods** (Ching's Secret, Smith & Jones; revenue ₹${n0(BL.cfRevFy26)} cr in FY26, +5% as exports were disrupted) grew 40% in Q1FY27 to ₹${Q1.cfRev} cr; **Organic India** grew 28% in FY26 and 27% in Q1FY27 to ₹${Q1.oiRev} cr. Their combined gross margin is ~${Q1.cfOiGrossMarginPct}%. Management now calls 25-30% growth "the new normal" for these two and ~30% for the growth portfolio.` },
    { exhibit: { type: 'table', title: 'Growth businesses: what each brings', head: ['Business', 'Growth FY26 / Q1FY27', 'Margin profile', 'What to watch'], wide: [2, 3], rows: [
      ['Tata Sampann', `+${BL.sampannGrowthPct}% / +${Q1.sampannGrowthPct}%`, 'Low gross margin; operating margin ~12% and rising', 'Dry-fruit and spice inflation (West Asia); pricing'],
      ['NourishCo (water, RTD)', `+${BL.rtdGrowthPct}% / +${Q1.rtdGrowthPct}%`, 'Improving with utilisation', 'Capacity, summer weather, soft-drink promotions'],
      ['Capital Foods', `+${BL.cfGrowthPct}% / +${Q1.cfGrowthPct}%`, `Gross margin ~${Q1.cfOiGrossMarginPct}% (with Organic India)`, 'Exports, GTM restructuring, 25% buy-out'],
      ['Organic India', `+${BL.oiGrowthPct}% / +${Q1.oiGrowthPct}%`, 'High gross margin; US and India', 'US demand, herbal-supplement regulation'],
      ['Soulfull, vending, food services, pharmacy', '–', 'Small; vending ARR ~₹100 cr, food services ~₹170 cr', 'Scale'],
    ], source: 'Q4FY26 deck slides 6, 17, 26-29; Q1FY27 deck slides 6-18 and call (24-Jul-2026)' } },
    { callout: `**Our view:** we model the growth businesses at +${L.growth.growth.join('% / +')}% (domestic), below the 30% guidance after FY27, taking them to ~${Math.round(growthShare(2))}% of India revenue by FY29E. They are the reason Tata Consumer trades at a premium to staples peers. The honest caveat: most of these categories are large and fragmented with low entry barriers; Tata's edge is distribution and brand trust, not technology, and their margins are still below the core except for Capital Foods and Organic India, which were bought at ~5.5x sales.` },
  ],
};

module.exports = { india, teaCoffee, foods };
