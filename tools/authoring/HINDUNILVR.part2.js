// HUL report, part 2: what the company does, history & corporate actions, industry, tailwind test.
const X = require('./HINDUNILVR.ctx');
const { C, D, F, n0, n1, fy26, fy25, fy24, SK, SNAME, segShare, Q1 } = X;
const share = k => Math.round(fy26[`${k}Rev`] / fy26.totRev * 1000) / 10;
const ebitM = k => Math.round(fy26[`${k}Ebit`] / fy26[`${k}Rev`] * 1000) / 10;

const business = {
  id: 'business', nav: 'What HUL does', kicker: 'The business', title: 'India\'s largest consumer-goods company: detergents, soaps, shampoos, tea and Horlicks in nine of ten homes, with Unilever as a 61.9% parent',
  blocks: [
    { p: `Hindustan Unilever (HUL) makes and sells everyday products: Surf Excel, Rin and Wheel detergents and Vim dishwash (Home Care); Dove, Sunsilk, Clinic Plus, Glow & Lovely, Pond's, Vaseline, Lakme and the newly bought Minimalist and OZiva (Beauty & Wellbeing); Lux, Lifebuoy, Pears and Dove soaps, Close-up and Pepsodent toothpaste (Personal Care); Brooke Bond and Lipton tea, Bru coffee, Horlicks, Boost, Kissan and Knorr (Foods). FY26 revenue was ₹${n0(fy26.totRev)} cr from continuing operations; 21 brands sell more than ₹1,000 cr a year; nine in ten Indian households use at least one; HUL ranks #1 in categories that make up more than 90% of its turnover. Products reach 9 mn+ outlets through general trade, modern trade, e-commerce and quick commerce. Unilever PLC's group owns 61.9% and licenses the brands and technology in return for royalties and central-services fees (3.2% of turnover in FY26).` },
    { pair: [
      { type: 'hbar', title: 'FY26 revenue by segment: Home Care is the biggest; Beauty earns the most per rupee', unit: '% of FY26 revenue (bars); EBIT margin in labels', x: SK.map(k => `${SNAME[k]} (EBIT ${ebitM(k)}%)`), series: [{ name: 'Share of revenue', values: SK.map(share), fmt: 'pct' }], labels: 'all', source: 'AR FY26 note 48' },
      { type: 'hbar', title: 'FY26 segment profit (EBIT): Beauty & Wellbeing ≈ Home Care', unit: '₹ crore, segment result before other income, finance costs and exceptional items', x: SK.map(k => SNAME[k]), series: [{ name: 'EBIT', values: SK.map(k => fy26[`${k}Ebit`]), fmt: 'num' }], labels: 'all', source: 'AR FY26 note 48' },
    ] },
    { exhibit: { type: 'table', title: 'The four segments at a glance', head: ['Segment', 'FY26 revenue (₹ cr)', 'EBIT margin FY25 → FY26', 'Main brands', 'Q1FY27 USG / volume'], wide: [3], rows: [
      ['Home Care', n0(fy26.hcRev), `${Math.round(fy25.hcEbit / fy25.hcRev * 1000) / 10}% → ${ebitM('hc')}%`, 'Surf Excel, Rin, Wheel, Vim, Comfort', `${Q1.segments.hc.usgPct}% / ${Q1.segments.hc.uvg}`],
      ['Beauty & Wellbeing', n0(fy26.bwRev), `${Math.round(fy25.bwEbit / fy25.bwRev * 1000) / 10}% → ${ebitM('bw')}%`, 'Dove, Sunsilk, Clinic Plus, TRESemmé, Glow & Lovely, Pond\'s, Vaseline, Lakme, Simple, Minimalist, OZiva', `${Q1.segments.bw.usgPct}% / ${Q1.segments.bw.uvg}`],
      ['Personal Care', n0(fy26.pcRev), `${Math.round(fy25.pcEbit / fy25.pcRev * 1000) / 10}% → ${ebitM('pc')}%`, 'Lux, Lifebuoy, Pears, Dove bars, bodywash, Close-up, Pepsodent', `${Q1.segments.pc.usgPct}% / ${Q1.segments.pc.uvg}`],
      ['Foods', n0(fy26.fdRev), `${Math.round(fy25.fdEbit / fy25.fdRev * 1000) / 10}% → ${ebitM('fd')}%`, 'Brooke Bond, Lipton, Bru, Horlicks, Boost, Kissan, Knorr, Unilever Food Solutions', `${Q1.segments.fd.usgPct}% / ${Q1.segments.fd.uvg}`],
      ['Others', n0(fy26.otRev), `${Math.round(fy25.otEbit / fy25.otRev * 1000) / 10}% → ${ebitM('ot')}%`, 'Exports, consignment, Lakme salons', '–'],
    ], source: 'AR FY25-26 note 48 (FY25 restated, ex ice cream); JQ\'26 results deck (28-Jul-2026)' } },
    { callout: '**So what:** HUL is a portfolio, not a single bet. Home Care (37% of revenue) is the volume engine but has the thinnest margin and the most competition in liquids; Beauty & Wellbeing (23%) earns the highest margin and is where HUL is spending its acquisition money; Personal Care (soaps) is hostage to palm oil; Foods is tea plus a Horlicks turnaround. Growth depends on all four moving at once, which happened in Q1FY27 for the first time in three years.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: a decade of portfolio moves; the last 18 months reshaped HUL more than the previous ten years',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions that change the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['Apr-2020', 'Merger with GlaxoSmithKline Consumer Healthcare India (Horlicks, Boost) for shares', 'Shares rose from 216 cr to 235 cr; ~₹45,000 cr of brands and goodwill added; Foods doubled in size'],
      ['Jan-2023', 'Royalty and central-services fees to Unilever raised from ~2.65% to 3.45% of turnover in three steps (2023-25), five-year agreement to Jan-2028', 'About 0.8pp of margin over three years; renewal due inside our forecast window'],
      ['Jan-2023', '51% of OZiva (health supplements) bought; segments reorganised into five from FY24', 'Beauty & Wellbeing and Personal Care reported separately from FY24'],
      ['FY25', 'Pureit water purifiers sold to A.O. Smith India', '₹595 cr exceptional gain in FY25'],
      ['21-Apr-2025', '90.5% of Uprising Science (Minimalist, digital-first skin care) bought for ₹2,665 cr', '₹652 cr of FY26 revenue (outside USG); remaining 9.5% via a ₹618 cr put/call liability'],
      ['1-Aug-2025', 'Priya Nair becomes MD & CEO (five-year term), succeeding Rohit Jawa; Niranjan Gupta CFO from 1-Nov-2025', 'Strategy reset to "volume-led growth", unified India organisation, quick-commerce unit'],
      ['22-Sep-2025', 'GST 2.0: ~40% of HUL\'s portfolio moves to the 5% slab; benefit passed fully to consumers', 'Up to ~2% hit to Q2FY26 growth from trade destocking; lower consumer prices from Q3'],
      ['1-Dec-2025', 'Ice cream (Kwality Wall\'s, Magnum) demerged into Kwality Wall\'s (India) Ltd; 1:1 shares, record date 5-Dec-2025, listed 16-Feb-2026', '₹1,793 cr of revenue removed; ₹4,611 cr non-cash gain in FY26 discontinued operations; HUL\'s price fell ₹38 a share on the record date'],
      ['Feb-Mar 2026', 'Balance 49% of OZiva bought for ₹824 cr; 19.8% of Nutritionalab sold for ₹307 cr', '₹502 cr fair-value charge on acquisition liabilities (FY26 exceptional); ₹256 cr gain'],
      ['Apr-Sep 2026', '₹2,000 cr capex for liquids and premium formats; investor day (4-Sep): margin band 22-24%, capex ~3% of turnover', 'Capex to ~₹1,900-2,500 cr a year in our model'],
    ], source: 'AR FY21, FY25 and FY26; HUL press releases and results; Business Standard (19-Jan-2023); Business Today (5-Dec-2025, 7-Sep-2026)' } },
    { callout: '**Why it matters for valuation:** the share price before 5-Dec-2025 included ice cream (worth ₹38 a share at the special pre-open session, 1.6% of the price); Screener has since rescaled all earlier prices by 0.957, which is more than the ice-cream value. Our P/E history therefore restates pre-demerger prices to an ex-ice-cream basis (actual close × 0.9845) and uses EPS before exceptional items, so FY26\'s demerger gain and FY25\'s Pureit gain do not distort it. Ice cream earned almost nothing (₹43 cr of segment profit in FY25), so EPS needs no restatement.' },
  ],
};

const PS = X.SET.map(s => X.P[s]).filter(p => p && p.revenue).sort((a, c) => c.mcapCr - a.mcapCr);
const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian FMCG: two lost years of low single-digit growth, a policy-led recovery in FY26, then an oil shock in 2026; the sector trades ~29% below its five-year P/E',
  blocks: [
    { p: `Indian fast-moving consumer goods grew fast in value in FY22-FY23 because of price, then stalled: food inflation squeezed poorer households, urban demand slowed and companies cut prices as palm oil and crude fell. HUL's USG was ~2% in FY24 and FY25. FY26 brought a policy push: income-tax cuts from Apr-2025, four repo cuts in calendar 2025 (to 5.25%), benign headline inflation and GST 2.0 from 22-Sep-2025, which moved soaps, shampoos, toothpaste, talc and most packaged foods from 12-18% to 5%. Demand improved through the year; HUL called rural and urban "more or less equal" in Apr-2026. Then the Middle East war (from Mar-2026) pushed Brent to $110-120 at times and the rupee past ₹95/$: FMCG companies faced 8-10% input inflation in Q1FY27 and raised prices only partly. A below-normal monsoon forecast (92% of normal, El Nino) is the next test for rural demand.` },
    { p: `Channels are changing faster than categories. Quick commerce (10-30 minute delivery) is growing 40-50% for HUL and is expected to reach ~€20.5 bn of sales by FY28 (HUL deck); e-commerce grew 25%+ for HUL in FY26; modern trade gains share; general trade is still the largest channel. Lower barriers to entry let digital-first (D2C) brands launch quickly, especially in skin care, nutrition and liquids, but few scale beyond ~₹500 cr. Incumbents respond by buying them (HUL: Minimalist, OZiva) and by building channel-specific packs and teams.` },
    { exhibit: { type: 'table', title: `Listed FMCG peers at the ${X.ASOF_TXT} close (trailing)`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr median P/E', 'ROE'], rows: [
      ['**HUL**', n0(X.P.HINDUNILVR.mcapCr), n0(X.P.HINDUNILVR.revenue), X.P.HINDUNILVR.ebitdaMargin + '%', `${n1(X.P.HINDUNILVR.pe)} (Screener)`, X.pc(X.derate.HINDUNILVR), X.P.HINDUNILVR.roe + '%'],
      ...PS.map(p => [X.shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), X.pc(X.derate[p.symbol]), p.roe + '%']),
      [`${X.shortName('NESTLEIND')} (excluded from the set)`, n0(X.P.NESTLEIND.mcapCr), n0(X.P.NESTLEIND.revenue), X.P.NESTLEIND.ebitdaMargin + '%', n1(X.P.NESTLEIND.pe), '–', X.P.NESTLEIND.roe + '%'],
    ], source: `Screener.in, trailing multiples scaled to the NSE close on ${X.ASOF_TXT} (asof-peers.js); five-year medians Sep-2021 to Sep-2026 (sector-factor.js). HUL's Screener P/E uses a trailing EPS that mixes in one-offs; on EPS before one-offs HUL trades at ${n1(X.peTtm)}x trailing` } },
    { callout: `**So what:** the whole sector de-rated. The median FMCG-set company trades ${Math.abs(X.SET_FACTOR)}% below its own five-year median P/E; HUL is ${Math.abs(Math.round(X.ownDrScr))}% below on Screener's series and ${Math.abs(Math.round(X.ownDr))}% below its forward median on our consistent basis. Investors stopped paying 55-60x for 2-5% growth. A re-rating needs evidence that the FY26-27 volume recovery lasts through an oil shock.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Do the tailwinds reach HUL? GST and rural income help volumes, quick commerce helps premium, but most of the benefit is passed on or reinvested',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Does it reach HUL?', 'Evidence (to 30-Sep-2026)', 'Verdict'], wide: [2], rows: [
      ['GST 2.0 rate cuts (22-Sep-2025)', 'Volumes yes, margins no', '~40% of the portfolio moved to 5%; HUL passed the full cut through 1,200+ SKUs; Q2FY26 lost up to ~2% to destocking; "elasticity gains are being reinvested for faster growth" (Apr-2026)', 'Positive for volume from Q3FY26; neutral for profit'],
      ['Rural recovery and state cash transfers', 'Yes', 'Rural growth "stepped up" over the last few quarters and is now about equal to urban; MSPs +5-6%, reservoirs above normal, record grain stocks', 'Positive, but a below-normal monsoon (El Nino) is a risk for H2FY27'],
      ['Quick commerce and e-commerce', 'Yes, at the premium end', 'Q-com +40-50% for HUL; dedicated organisation, channel-specific packs; e-commerce +25% in FY26; customer availability +1,400bp', 'Positive for mix; channel margins and trade terms are a watch-point'],
      ['Premiumisation', 'Yes', 'Premium skin care, Dove/Pears, bodywash, liquids and coffee grow double digit; premium portfolio to grow 1.5x the rest (investor day)', 'Positive; mass soaps and mass skin care lag'],
      ['Falling commodity costs (FY24-25)', 'Passed on', 'HUL cut prices in Home Care and soaps; USG fell to ~2%', 'Was a headwind to growth; now reversed by the 2026 oil shock'],
      ['Lower interest rates', 'Small negative', 'HUL is cash-rich: lower yields cut other income (FY26 ₹751 cr vs ₹1,017 cr)', 'Negative for EPS at the margin'],
    ], source: 'Q2FY26 (23-Oct-2025), Q4FY26 (30-Apr-2026) and Q1FY27 (28-Jul-2026) calls; investor day (4-Sep-2026); AR FY26' } },
    { callout: `**Verdict:** the tailwinds are real but they reach HUL mainly through volume. HUL chose to pass on GST and commodity benefits and reinvest elasticity gains, so the improvement shows up in UVG (4-6% for three quarters) rather than margins. That is the right long-term choice for a market leader, but it means EPS growth follows revenue growth: we model ~${n1(X.epsCagrFwd)}% a year for FY26-29E.` },
  ],
};

module.exports = { business, history, industry, tailwind };
