// Tata Consumer report, part 2: what the company does, history & corporate actions, industry, tailwind test.
const X = require('./TATACONSUM.ctx2');
const { C, F, n0, n1, fy26, fy25, SNAME, Q1, P, SET, shortName, derate, ASOF_TXT } = X;
const BL = C.businessLinesFy26, CH = C.channels;
const share = k => Math.round(fy26[`${k}Rev`] / fy26.totRev * 1000) / 10;
const em = (a, k) => Math.round(a[`${k}Ebitda`] / a[`${k}Rev`] * 1000) / 10;

const business = {
  id: 'business', nav: 'What Tata Consumer does', kicker: 'The business', title: 'India\'s #1 salt and #2 tea brand, Tetley abroad, and a fast-growing set of packaged foods: a tea company turning itself into a food and beverage company',
  blocks: [
    { p: `Tata Consumer Products (TCPL) sells packaged food and beverages. In India (63% of FY26 revenue) it owns Tata Salt (the largest salt brand, ~39% share), Tata Tea and Tetley (the #2 tea business), Tata Coffee, Tata Sampann (pulses, spices, dry fruits, cold-pressed oils), Tata Soulfull (millet foods), NourishCo (Himalayan mineral water, Tata Copper+ water, Tata Gluco+), Ching's Secret and Smith & Jones (Capital Foods, bought 2024) and Organic India (herbal teas and supplements, bought 2024). Abroad (26%) it sells Tetley tea in the UK, Canada and elsewhere and Eight O'Clock coffee and Good Earth tea in the US. The non-branded business (12%) is coffee and tea plantations and instant-coffee (solubles) plants in India and Vietnam that also supply third parties. It also owns half of Tata Starbucks (502 cafés, equity-accounted). Products reach 4.5 mn outlets in India (1.8 mn served directly) and, on the company's count, 290 mn households. Tata Sons owns 28.7% (the Tata group 33.8%).` },
    { pair: [
      { type: 'hbar', title: 'FY26 revenue by segment: India is the engine', unit: '% of FY26 revenue (segment note; eliminations not shown); EBITDA margin in labels', x: ['in', 'intl', 'nb'].map(k => `${SNAME[k]} (EBITDA ${em(fy26, k)}%)`), series: [{ name: 'Share of revenue', values: ['in', 'intl', 'nb'].map(share), fmt: 'pct' }], labels: 'all', source: 'AR FY26 note 38' },
      { type: 'hbar', title: 'FY26 by business line (company deck classification)', unit: '₹ crore, FY26 revenue', x: ['India Foods (salt, Sampann, Soulfull, Capital Foods)', 'India Beverages (tea, coffee, RTD, Organic India)', 'International (tea, US coffee)', 'Non-branded (plantations, solubles)'], series: [{ name: 'Revenue', values: [BL.indiaFoods, BL.indiaBeverages, BL.international, BL.nonBranded], fmt: 'num' }], labels: 'all', source: 'Q4FY26 deck slide 9 (deck classification differs from the segment note: Capital Foods and Organic India exports sit in India here)' },
    ] },
    { exhibit: { type: 'table', title: 'The businesses at a glance', head: ['Business', 'FY26 revenue (₹ cr)', 'Growth FY26 / Q1FY27', 'Main brands', 'Position'], wide: [3, 4], rows: [
      ['India tea & coffee', '~5,000 (packaged beverages)', `+6% / ${Q1.teaCoffeeGrowthPct}% (coffee +43% / +${Q1.coffeeGrowthPct}%)`, 'Tata Tea (Gold, Agni and regional brands), Tetley, Tata Coffee', '#2 in tea; value share −50bp in FY26'],
      ['India salt', '~4,000+', `+14% / +${Q1.saltGrowthPct}%`, 'Tata Salt, rock salt (₹100+ cr), other value-added salts', '#1, ~39% share, +100bp in FY26'],
      ['Growth businesses', '~4,050 (31% of India)', `+24% / +${Q1.growthBizGrowthPct}%`, 'Sampann, NourishCo (Himalayan, Copper+, Gluco+), Soulfull, Capital Foods, Organic India, vending', 'Small shares in large, fragmented categories'],
      ['International', n0(fy26.intlRev), `+15% (+9% CC) / +17% (+${Q1.intlCcPct}% CC)`, 'Tetley, Teapigs, Good Earth, Eight O\'Clock', '#1 tea in Canada, #3 in the UK, #4 bagged R&G coffee in the US'],
      ['Non-branded', n0(fy26.nbRev), `+25% / ${Q1.nbGrowthPct}%`, 'Coffee and tea plantations; solubles (India, Vietnam)', 'Largely made-to-order, pass-through'],
      ['Tata Starbucks (50% JV)', 'Equity-accounted', `+7% / +${Q1.starbucksGrowthPct}%`, 'Starbucks', '502 cafés in 80 cities (Mar-26); loss-making'],
    ], source: 'AR FY26 note 38; Q4FY26 deck slides 6, 8-9, 26-32; Q1FY27 deck (24-Jul-2026); Q1FY27 call. India line sizes are rounded company disclosures.' } },
    { callout: '**So what:** Tata Consumer is three businesses with different economics. Salt and tea are mature, cash-generative brands with modest growth; their margins swing with tea prices. The growth businesses are where the revenue growth comes from (+47% in Q1FY27, 36% of India sales) and where margins have to rise for the plan to work. International is a slow-growing, cash-generating tea and coffee franchise whose rupee numbers move with currencies. The equity story is the shift in mix from the first and third towards the second.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: from a tea company to "Tata Consumer" in 2020; three corporate actions in 2024 changed the share count, the minorities and the earnings mix',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions that change the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: C.corporateActions.map(a => [a.date.length === 10 ? X.shortDate(a.date) : a.date, a.what, a.impact]), source: 'AR FY24 and FY26 (Board\'s report; notes 6, 7, 14, 16, 35); Screener.in' } },
    { callout: `**Why it matters for valuation:** (1) the rights issue was priced at a discount, so Screener scales every price before the 26-Jul-2024 ex-date by ${X.RF} (checked against NSE closes); we put pre-rights EPS on the same basis. (2) Capital Foods and Organic India add ~₹250 cr a year of brand amortisation; the company now also reports an "adjusted EPS" without it (FY26 ₹17.30 vs ₹15.59 reported). We value on reported EPS, the basis of our forecasts, in both the multiple's history and the target. (3) Before Jan-2024 minorities (mostly Tata Coffee's outside shareholders) took ₹65-116 cr a year; after the share-for-share scheme that profit is attributable, so EPS is comparable but the share count is ~2.5% higher.` },
  ],
};

const PS = SET.map(s => P[s]).filter(p => p && p.revenue).sort((a, c) => c.mcapCr - a.mcapCr);
const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian FMCG: a policy-led recovery in FY26, an oil and commodity shock in 2026; the listed sector trades ~29% below its five-year P/E',
  blocks: [
    { p: X.D.industry.summary },
    { p: `Tea and coffee are commodities with their own cycles. In India, tea auction prices jumped in FY25 (weather-hit crops), then eased through FY26, and Tata passed the fall through as price cuts (India tea revenue −4% on +2% volume in Q1FY27). By July 2026 tea was 7-10% inflationary again, early in the season. Coffee went the other way: record Arabica and Robusta prices in 2024-25 lifted the plantations and solubles business but squeezed Eight O'Clock's margins in the US; prices corrected in 2026 (Robusta −26% YoY in Q1FY27), which management says is a net positive for the group because the US branded business is bigger than plantations and solubles together.` },
    { exhibit: { type: 'table', title: `Listed FMCG peers at the ${ASOF_TXT} close (trailing)`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr median P/E', 'ROE'], rows: [
      ['**Tata Consumer**', n0(P.TATACONSUM.mcapCr), n0(P.TATACONSUM.revenue), P.TATACONSUM.ebitdaMargin + '%', n1(P.TATACONSUM.pe), X.pc(derate.TATACONSUM), P.TATACONSUM.roe + '%'],
      ...PS.map(p => [shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), X.pc(derate[p.symbol]), p.roe + '%']),
      [`${shortName('NESTLEIND')} (excluded from the set)`, n0(P.NESTLEIND.mcapCr), n0(P.NESTLEIND.revenue), P.NESTLEIND.ebitdaMargin + '%', n1(P.NESTLEIND.pe), '–', P.NESTLEIND.roe + '%'],
    ], source: `Screener.in, trailing multiples scaled to the NSE close on ${ASOF_TXT} (asof-peers.js); five-year medians Sep-2021 to Sep-2026 (sector-factor.js)` } },
    { callout: `**So what:** Tata Consumer has the highest P/E in the set and the lowest return on equity (${P.TATACONSUM.roe}%), because its book carries ~₹19,000 cr of goodwill and brands and because investors pay for the growth businesses, not today's earnings. It is ${Math.abs(Math.round(derate.TATACONSUM))}% below its own five-year median on Screener's trailing series, a little less than the set's ${Math.abs(X.SET_FACTOR)}%.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Do the tailwinds reach Tata Consumer? Premiumisation, health foods and new channels do; GST and lower tea costs mostly went to consumers',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Does it reach TCPL?', 'Evidence (to 30-Sep-2026)', 'Verdict'], wide: [2], rows: [
      ['Packaged staples replacing loose (pulses, spices, dry fruits, oils)', 'Yes', 'Sampann +46% in FY26 and +58% in Q1FY27; operating margin from −5% (2020) to ~12%', 'Strongly positive for growth; margins still below the core'],
      ['Health and wellness, premiumisation', 'Yes', 'Value-added salts +13% volume; Organic India +28% (FY26); Copper+ water +26%; protein snacks, low-sodium salt; 80 launches in FY26, innovation 4.5% of sales', 'Positive for mix and gross margin'],
      ['Quick commerce and e-commerce', 'Yes', 'E-commerce and quick commerce grew ~62% in FY26; general trade now 56% of India sales, modern trade 16%', 'Positive for premium lines; trade terms are a watch-point'],
      ['GST 2.0 rate cuts (22-Sep-2025)', 'Mostly passed on', 'Packaged foods moved to 5%; benefit passed to consumers across the industry', 'Neutral for profit; helps volumes'],
      ['Lower tea costs (FY26)', 'Passed on', 'Tea revenue −4% on +2% volume in Q1FY27; tea is inflationary again from Jul-2026', 'Margin rebuilt in FY26; now reversing'],
      ['Falling coffee prices (2026)', 'Net positive', 'US coffee margins recover; plantations/solubles revenue −7% in Q1FY27', 'Positive at group level (US branded > non-branded)'],
    ], source: 'Q4FY26 deck (8-May-2026); Q1FY27 deck and call (24-Jul-2026); AR FY26' } },
    { callout: `**Verdict:** the structural tailwinds (packaged staples, health foods, new channels) reach Tata Consumer directly through the growth businesses, which is why its revenue grows faster than most FMCG peers. The cyclical tailwinds (lower tea costs, GST) were mostly passed to consumers. We model EPS growth of ~${n1(X.epsCagrFwd)}% a year for FY26-29E, a large part of it from operating leverage and mix rather than price.` },
  ],
};

module.exports = { business, history, industry, tailwind };
